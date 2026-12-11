#!/usr/bin/env python3
"""Deterministic repository validator for ai-agent-builder-skills.

Checks:
  1. Strict 6-field agentskills.io frontmatter compliance & <=950 UTF-16 descriptions.
  2. Zero stray SKILL.md files outside skills/<name>/SKILL.md.
  3. Zero broken links, zero symlinks, and zero '../' escapes inside skills/.
  4. Zero unfilled placeholders, stale/hallucinated model IDs, or unsafe curl|sh commands.
  5. Python AST syntax across scripts/, skills/, tests/.
  6. Manifest JSON validity and path/version alignment across plugin manifests.
"""

from __future__ import annotations

import ast
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

import yaml

REPO_ROOT = Path(__file__).resolve().parent.parent

ALLOWED_SKILL_FRONTMATTER_KEYS = {
    "name",
    "description",
    "license",
    "compatibility",
    "metadata",
    "allowed-tools",
}
SKILL_NAME_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
MAX_DESC_UTF16 = 950
WARN_SKILL_LINES = 350
BLOCK_SKILL_LINES = 450

MD_LINK_RE = re.compile(r"\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
BACKTICK_LOCAL_PATH_RE = re.compile(r"`((?:references|scripts|assets)/[^`\s'\")]+)`")
PLACEHOLDER_RE = re.compile(r"\b(?:TODO|TBD|FIXME)\b|\[link to|\[CUSTOMIZE", re.I)
STALE_OR_UNSAFE_RE = re.compile(
    r"claude-sonnet-4-6-20250514|claude-3-5-sonnet-20240620|gpt-4-0314|curl\s+[^\n|]*\|\s*(?:ba)?sh",
    re.I,
)


def parse_frontmatter(text: str, source_label: str = "<string>") -> tuple[dict[str, Any], str]:
    """Split YAML frontmatter and markdown body cleanly."""
    normalized = text.replace("\r\n", "\n").replace("\r", "\n")
    if not normalized.startswith("---\n"):
        raise ValueError(f"{source_label}: missing opening YAML frontmatter '---'")
    rest = normalized[4:]
    end_idx = rest.find("\n---\n")
    if end_idx == -1:
        if rest.endswith("\n---"):
            end_idx = len(rest) - 4
            body = ""
        else:
            raise ValueError(f"{source_label}: missing closing YAML frontmatter '---'")
    else:
        body = rest[end_idx + 5 :]
    meta = yaml.safe_load(rest[:end_idx])
    if not isinstance(meta, dict):
        raise ValueError(f"{source_label}: frontmatter must parse to a YAML mapping")
    return meta, body.lstrip("\n")


def utf16_len(text: str) -> int:
    """Return exact UTF-16 code-unit length (checked by Copilot CLI / JS hosts)."""
    return len(text.encode("utf-16-le")) // 2


def validate_skill_frontmatter(meta: dict[str, Any], expected_name: str, label: str) -> list[str]:
    """Validate strict 6-field agentskills.io SKILL.md frontmatter."""
    errors: list[str] = []
    extra = set(meta.keys()) - ALLOWED_SKILL_FRONTMATTER_KEYS
    if extra:
        errors.append(f"{label}: disallowed frontmatter key(s): {sorted(map(str, extra))}")

    name = meta.get("name")
    if not isinstance(name, str) or not SKILL_NAME_RE.match(name) or len(name) > 64:
        errors.append(f"{label}: invalid 'name' ({name!r}); must match ^[a-z0-9]+(?:-[a-z0-9]+)*$ and <=64 chars")
    elif name != expected_name:
        errors.append(f"{label}: 'name' ({name!r}) must match parent directory ({expected_name!r})")

    desc = meta.get("description")
    if not isinstance(desc, str) or not desc.strip():
        errors.append(f"{label}: non-empty string 'description' is required")
    else:
        u16 = utf16_len(desc.strip())
        if u16 > MAX_DESC_UTF16:
            errors.append(f"{label}: description is {u16} UTF-16 units (max {MAX_DESC_UTF16})")

    compat = meta.get("compatibility")
    if compat is not None and (not isinstance(compat, str) or not (1 <= len(compat) <= 500)):
        errors.append(f"{label}: 'compatibility' must be a 1..500 char string if set")

    md = meta.get("metadata")
    if md is not None:
        if not isinstance(md, dict) or not all(isinstance(k, str) and isinstance(v, str) for k, v in md.items()):
            errors.append(f"{label}: 'metadata' must be a string->string map")

    return errors


def validate_skill_dir_links(skill_dir: Path) -> list[str]:
    """Validate internal links, zero '../' escapes, and zero symlinks inside one skill dir."""
    errors: list[str] = []
    skill_resolved = skill_dir.resolve()

    for path in sorted(skill_dir.rglob("*")):
        if path.is_symlink():
            errors.append(f"{path}: symlinks are forbidden inside self-contained skill packages")

    md_files = [skill_dir / "SKILL.md"] + sorted((skill_dir / "references").rglob("*.md"))
    for md in md_files:
        if not md.exists():
            continue
        text = md.read_text(encoding="utf-8")
        is_root_skill = md.name == "SKILL.md"

        for match in MD_LINK_RE.finditer(text):
            raw_target = match.group(1).strip()
            if raw_target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            target_no_anchor = raw_target.split("#", 1)[0]
            if not target_no_anchor:
                continue
            if is_root_skill and not target_no_anchor.startswith(("references/", "scripts/", "assets/")):
                errors.append(
                    f"{md}: link '{raw_target}' must stay inside references/, scripts/, or assets/"
                )
            resolved = (md.parent / target_no_anchor).resolve()
            if not resolved.is_relative_to(skill_resolved):
                errors.append(f"{md}: link '{raw_target}' escapes skill directory boundary")
            elif not resolved.exists():
                errors.append(f"{md}: broken link '{raw_target}' (file not found)")

        for match in BACKTICK_LOCAL_PATH_RE.finditer(text):
            raw_target = match.group(1).strip()
            target_no_anchor = raw_target.split("#", 1)[0]
            if ".." in Path(target_no_anchor).parts:
                errors.append(f"{md}: '..' not allowed in skill resource path '{raw_target}'")
                continue
            resolved = (skill_dir / target_no_anchor).resolve()
            if not resolved.is_relative_to(skill_resolved):
                errors.append(f"{md}: resource path '{raw_target}' escapes skill directory")
            elif not resolved.exists():
                errors.append(f"{md}: missing resource referenced in backticks '{raw_target}'")

    return errors


def validate_skills(repo_root: Path) -> tuple[list[str], list[str], dict[str, str]]:
    """Validate all skills under `skills/` and check for stray SKILL.md files."""
    errors: list[str] = []
    warnings: list[str] = []
    versions: dict[str, str] = {}

    skills_root = repo_root / "skills"
    allowed_skill_mds: set[Path] = set()

    if not skills_root.exists():
        return ["Missing skills/ directory"], warnings, versions

    for skill_dir in sorted(p for p in skills_root.iterdir() if p.is_dir() and p.name != ".legacy"):
        if skill_dir.is_symlink():
            errors.append(f"{skill_dir}: skill directory must not be a symlink")
            continue
        skill_md = skill_dir / "SKILL.md"
        if not skill_md.exists():
            errors.append(f"{skill_dir}: missing SKILL.md")
            continue
        allowed_skill_mds.add(skill_md.resolve())
        text = skill_md.read_text(encoding="utf-8")
        line_count = len(text.splitlines())
        if line_count > BLOCK_SKILL_LINES:
            errors.append(f"{skill_md}: {line_count} lines exceeds hard cap {BLOCK_SKILL_LINES}")
        elif line_count > WARN_SKILL_LINES:
            warnings.append(f"{skill_md}: {line_count} lines exceeds soft target {WARN_SKILL_LINES}")
        try:
            meta, _ = parse_frontmatter(text, str(skill_md))
            errors.extend(validate_skill_frontmatter(meta, skill_dir.name, str(skill_md)))
            metadata = meta.get("metadata")
            version = metadata.get("version", "") if isinstance(metadata, dict) else ""
            versions[skill_dir.name] = str(version)
        except (ValueError, yaml.YAMLError) as exc:
            errors.append(str(exc))

        errors.extend(validate_skill_dir_links(skill_dir))

    legacy_root = skills_root / ".legacy"
    if legacy_root.exists():
        for stub_dir in sorted(p for p in legacy_root.iterdir() if p.is_dir()):
            stub_md = stub_dir / "SKILL.md"
            if stub_md.exists():
                allowed_skill_mds.add(stub_md.resolve())

    for directory, subdirs, filenames in os.walk(repo_root):
        current = Path(directory)
        ignored = {".git", ".venv", "venv", "node_modules"}
        if current == repo_root:
            ignored.add("repo_refer")
        subdirs[:] = sorted(name for name in subdirs if name not in ignored)
        if "SKILL.md" in filenames and (found := current / "SKILL.md").resolve() not in allowed_skill_mds:
            errors.append(f"Stray SKILL.md outside skills/<name>/: {found.relative_to(repo_root).as_posix()}")

    return errors, warnings, versions


def validate_hygiene_and_python(repo_root: Path) -> list[str]:
    """Check unfilled placeholders, stale/unsafe strings, and Python AST syntax."""
    errors: list[str] = []
    scan_roots = [repo_root / "skills", repo_root / "README.md", repo_root / "FAILURES.md"]

    md_targets: list[Path] = []
    for root in scan_roots:
        if root.is_file():
            md_targets.append(root)
        elif root.is_dir():
            md_targets.extend(sorted(root.rglob("*.md")))

    for path in md_targets:
        text = path.read_text(encoding="utf-8")
        if PLACEHOLDER_RE.search(text):
            errors.append(f"{path.relative_to(repo_root).as_posix()}: contains unfilled placeholder")
        if STALE_OR_UNSAFE_RE.search(text):
            errors.append(
                f"{path.relative_to(repo_root).as_posix()}: contains stale model ID or unsafe curl|sh pattern"
            )

    for py_dir in ("scripts", "skills", "tests"):
        base = repo_root / py_dir
        if not base.exists():
            continue
        for py_file in sorted(base.rglob("*.py")):
            try:
                ast.parse(py_file.read_text(encoding="utf-8"), filename=str(py_file))
            except SyntaxError as exc:
                errors.append(f"{py_file.relative_to(repo_root).as_posix()}: Python SyntaxError: {exc}")

    return errors


def validate_manifests(repo_root: Path, skill_versions: dict[str, str]) -> list[str]:
    """Validate JSON plugin manifests and path/version alignment."""
    errors: list[str] = []
    manifest_paths = [
        repo_root / "skills.sh.json",
        repo_root / ".claude-plugin" / "marketplace.json",
        repo_root / ".codex-plugin" / "plugin.json",
        repo_root / ".cursor-plugin" / "plugin.json",
        repo_root / ".cursor-plugin" / "marketplace.json",
    ]
    parsed: dict[str, dict[str, Any]] = {}
    for path in manifest_paths:
        rel = path.relative_to(repo_root).as_posix()
        if not path.exists():
            errors.append(f"Missing manifest: {rel}")
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if not isinstance(data, dict):
                errors.append(f"{rel}: manifest must be a JSON object")
                continue
            parsed[rel] = data
        except json.JSONDecodeError as exc:
            errors.append(f"{rel}: invalid JSON: {exc}")

    if "skills.sh.json" in parsed:
        listed: set[str] = set()
        for entry in parsed["skills.sh.json"].get("skills", []):
            name = entry.get("name")
            if name in listed:
                errors.append(f"skills.sh.json repeats skill '{name}'")
            listed.add(name)
            if name not in skill_versions:
                errors.append(f"skills.sh.json references unknown skill '{name}'")
                continue
            if entry.get("version") != skill_versions[name]:
                errors.append(f"skills.sh.json version mismatch for '{name}'")
            if entry.get("path") != f"skills/{name}":
                errors.append(f"skills.sh.json wrong skill path for '{name}'")
            skill_md = repo_root / "skills" / name / "SKILL.md"
            try:
                meta, _ = parse_frontmatter(skill_md.read_text(encoding="utf-8"))
            except (ValueError, yaml.YAMLError):
                continue  # Reported by validate_skills.
            if entry.get("description") != meta.get("description"):
                errors.append(f"skills.sh.json description mismatch for '{name}'")
        for name in sorted(set(skill_versions) - listed):
            errors.append(f"skills.sh.json missing skill '{name}'")

    claude_rel = ".claude-plugin/marketplace.json"
    if claude_rel in parsed:
        expected = {f"./skills/{name}" for name in skill_versions}
        bundles = {
            plugin.get("name"): plugin.get("skills", [])
            for plugin in parsed[claude_rel].get("plugins", [])
        }
        groups = [path for name, paths in bundles.items() if name != "agent-builder-all" for path in paths]
        for paths in (bundles.get("agent-builder-all", []), groups):
            if len(paths) != len(expected) or set(paths) != expected:
                errors.append(f"{claude_rel}: all-in-one and split bundles must each cover all skills once")

    for rel in (".codex-plugin/plugin.json", ".cursor-plugin/plugin.json"):
        if rel in parsed and parsed[rel].get("skills") != "./skills/":
            errors.append(f"{rel}: skills must point to './skills/'")

    cursor = parsed.get(".cursor-plugin/plugin.json")
    cursor_market = parsed.get(".cursor-plugin/marketplace.json")
    if cursor and cursor_market:
        entries = cursor_market.get("plugins")
        if not isinstance(entries, list) or len(entries) != 1:
            errors.append(".cursor-plugin/marketplace.json must list the root plugin once")
        elif entries[0].get("source") != "./" or entries[0].get("name") != cursor.get("name"):
            errors.append(".cursor-plugin/marketplace.json must point to the root Cursor plugin")

    return errors


def run_validation(repo_root: Path) -> tuple[list[str], list[str]]:
    """Run all repository checks and return (errors, warnings)."""
    errors: list[str] = []
    warnings: list[str] = []

    s_errors, s_warnings, skill_versions = validate_skills(repo_root)
    errors.extend(s_errors)
    warnings.extend(s_warnings)

    errors.extend(validate_hygiene_and_python(repo_root))
    errors.extend(validate_manifests(repo_root, skill_versions))
    return errors, warnings


def main() -> int:
    errors, warnings = run_validation(REPO_ROOT)
    for w in warnings:
        print(f"WARN: {w}", file=sys.stderr)
    if errors:
        print(f"Validation FAILED with {len(errors)} error(s):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(f"OK: Repository validation passed (0 errors, {len(warnings)} warning(s)).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
