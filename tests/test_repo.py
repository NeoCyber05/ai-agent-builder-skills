"""Automated repository verification tests for ai-agent-builder-skills."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = REPO_ROOT / "scripts"
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import validate_repo  # noqa: E402


def test_validate_repo_passes() -> None:
    """Full repository validator must pass with 0 errors and 0 warnings."""
    errors, warnings = validate_repo.run_validation(REPO_ROOT)
    assert errors == [], f"Validation errors: {errors}"
    assert warnings == [], f"Unexpected warnings: {warnings}"


def test_isolated_single_skill_install(tmp_path: Path) -> None:
    """Each skill directory must remain 100% self-contained when copied standalone."""
    skills_root = REPO_ROOT / "skills"
    skill_dirs = sorted(p for p in skills_root.iterdir() if p.is_dir() and p.name != ".legacy")
    assert skill_dirs

    for src_skill in skill_dirs:
        isolated_dir = tmp_path / src_skill.name
        shutil.copytree(src_skill, isolated_dir)

        skill_md = isolated_dir / "SKILL.md"
        meta, _ = validate_repo.parse_frontmatter(skill_md.read_text(encoding="utf-8"), str(skill_md))
        fm_errors = validate_repo.validate_skill_frontmatter(meta, isolated_dir.name, str(skill_md))
        assert fm_errors == [], f"Frontmatter errors in {src_skill.name}: {fm_errors}"

        link_errors = validate_repo.validate_skill_dir_links(isolated_dir)
        assert link_errors == [], f"Link/isolation errors in {src_skill.name}: {link_errors}"

        scripts_dir = isolated_dir / "scripts"
        if scripts_dir.exists():
            for script in sorted(scripts_dir.glob("*.py")):
                proc = subprocess.run(
                    [sys.executable, str(script), "--help"],
                    cwd=isolated_dir,
                    capture_output=True,
                    text=True,
                    check=False,
                )
                assert proc.returncode == 0, f"{script.name} --help failed: {proc.stderr}"


def test_shared_references_stay_in_sync() -> None:
    mirrored: dict[str, Path] = {}
    for folder in sorted((REPO_ROOT / "skills").glob("*/references")):
        for path in sorted(folder.rglob("*.md")):
            relative = path.relative_to(folder).as_posix()
            if relative == "pattern-index.md":
                continue  # Each index describes its own skill's coverage and ownership.
            canonical = mirrored.setdefault(relative, path)
            assert path.read_text(encoding="utf-8") == canonical.read_text(encoding="utf-8"), (
                f"Shared reference differs between {path} and {canonical}"
            )


def test_trigger_cases_cover_installed_skills() -> None:
    cases = [
        json.loads(line)
        for line in (REPO_ROOT / "evals" / "triggers.jsonl").read_text(encoding="utf-8").splitlines()
    ]
    expected = {case["expected_skill"] for case in cases}
    installed = {path.parent.name for path in (REPO_ROOT / "skills").glob("*/SKILL.md")}
    assert expected == installed | {None}
    assert len({case["id"] for case in cases}) == len(cases)
    assert all(case["query"].strip() for case in cases)


def test_audit_scan_detects_signals(tmp_path: Path) -> None:
    """Bundled audit_scan.py must detect heuristic loop, shell=True, timeout, and trifecta leads."""
    target = tmp_path / "sample_agent"
    target.mkdir()
    buggy = target / "agent.py"
    buggy.write_text(
        "\n".join(
            [
                "import subprocess, requests",
                "SESSIONS = {}",
                "def read_customer_db(): return 'secret'",
                "def fetch_url(u): return requests.get(u)",
                "def send_email(to, body): return True",
                "def run_loop():",
                "    while True:",
                "        subprocess.run('echo hi', shell=True)",
            ]
        )
        + "\n",
        encoding="utf-8",
    )
    scanner = REPO_ROOT / "skills" / "agent-system-audit" / "scripts" / "audit_scan.py"
    proc = subprocess.run(
        [sys.executable, str(scanner), "--path", str(target)],
        capture_output=True,
        text=True,
        check=True,
    )
    data = json.loads(proc.stdout)
    assert data["heuristic_only"] is True
    rule_ids = {item["rule_id"] for item in data["line_leads"]}
    assert {"unbounded_loop_hint", "unsafe_exec_hint", "in_memory_session_hint", "http_without_timeout_hint"} <= rule_ids
    assert data["lethal_trifecta_surface_hint"]["all_three_signal_groups_present"] is True


def test_calc_pass_k_math(tmp_path: Path) -> None:
    """Bundled calc_pass_k.py must compute exact unbiased pass@k and tau-bench pass^k."""
    results = tmp_path / "results.jsonl"
    rows = [
        {"task_id": "task_a", "passed": True},
        {"task_id": "task_a", "passed": True},
        {"task_id": "task_a", "passed": False},
        {"task_id": "task_a", "passed": False},
        {"task_id": "task_b", "n": 4, "c": 4},
    ]
    results.write_text("\n".join(json.dumps(r) for r in rows) + "\n", encoding="utf-8")

    calc = REPO_ROOT / "skills" / "agent-evaluation" / "scripts" / "calc_pass_k.py"
    proc = subprocess.run(
        [sys.executable, str(calc), "--input", str(results), "--k", "1", "2", "3", "5"],
        capture_output=True,
        text=True,
        check=True,
    )
    out = json.loads(proc.stdout)
    assert out["tasks_count"] == 2
    assert out["per_task"]["task_a"]["pass_at_k"]["1"] == pytest.approx(0.5)
    assert out["per_task"]["task_a"]["pass_pow_k"]["2"] == pytest.approx(1 / 6, abs=1e-6)
    assert out["per_task"]["task_a"]["pass_pow_k"]["3"] == pytest.approx(0.0)
    assert out["per_task"]["task_a"]["pass_pow_k"]["5"] is None
    assert out["per_task"]["task_b"]["pass_at_k"]["1"] == pytest.approx(1.0)
    assert out["per_task"]["task_b"]["pass_pow_k"]["3"] == pytest.approx(1.0)
    assert out["macro_average"]["pass_at_k"]["1"] == pytest.approx(0.75)
    assert out["macro_average"]["pass_pow_k"]["3"] == pytest.approx(0.5)
    assert out["macro_average"]["pass_pow_k"]["5"] is None

    results.write_text('{"task_id": "t", "passed": "false"}\n', encoding="utf-8")
    invalid = subprocess.run(
        [sys.executable, str(calc), "--input", str(results)],
        capture_output=True,
        text=True,
        check=False,
    )
    assert invalid.returncode == 1
    assert "must be a JSON boolean" in invalid.stderr


def test_reference_checkouts_do_not_hide_stray_project_skills(tmp_path: Path) -> None:
    (tmp_path / "skills").mkdir()
    upstream = tmp_path / "repo_refer" / "upstream"
    upstream.mkdir(parents=True)
    (upstream / "SKILL.md").touch()
    stray = tmp_path / "examples"
    stray.mkdir()
    (stray / "SKILL.md").touch()

    errors, _, _ = validate_repo.validate_skills(tmp_path)

    assert errors == ["Stray SKILL.md outside skills/<name>/: examples/SKILL.md"]


def test_catalog_rejects_description_drift_and_missing_skill(tmp_path: Path) -> None:
    for path in ("skills.sh.json", ".claude-plugin", ".codex-plugin", ".cursor-plugin", "skills"):
        source = REPO_ROOT / path
        if source.is_dir():
            shutil.copytree(source, tmp_path / path)
        else:
            shutil.copy2(source, tmp_path / path)
    catalog = tmp_path / "skills.sh.json"
    data = json.loads(catalog.read_text(encoding="utf-8"))
    data["skills"][0]["description"] = "Stale description"
    omitted = data["skills"].pop()["name"]
    catalog.write_text(json.dumps(data), encoding="utf-8")

    _, _, versions = validate_repo.validate_skills(tmp_path)
    errors = validate_repo.validate_manifests(tmp_path, versions)

    assert any("description mismatch" in error for error in errors)
    assert any(f"missing skill '{omitted}'" in error for error in errors)


def test_validator_rejects_bad_frontmatter() -> None:
    """Validator helper must catch extra frontmatter keys and oversized descriptions."""
    bad_meta = {
        "name": "agent-architecture",
        "description": "x" * 960,
        "context": "fork",
    }
    errs = validate_repo.validate_skill_frontmatter(bad_meta, "agent-architecture", "dummy/SKILL.md")
    assert any("disallowed frontmatter" in e for e in errs)
    assert any("UTF-16 units" in e for e in errs)
