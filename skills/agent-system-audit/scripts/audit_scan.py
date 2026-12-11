#!/usr/bin/env python3
"""Read-only static heuristic scanner for AI agent codebase audits.

Produces heuristic leads (NOT verified findings) for manual inspection by
the `agent-system-audit` skill. Standard library only.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

SKIP_DIRS = {
    ".git",
    "node_modules",
    "__pycache__",
    ".venv",
    "venv",
    "dist",
    "build",
    ".pytest_cache",
}
SCAN_EXTS = {".py", ".ts", ".tsx", ".js", ".jsx", ".mjs"}

LINE_RULES = [
    (
        "unbounded_loop_hint",
        "high",
        re.compile(r"\bwhile\s+(True|true)\b|stop_reason\s*!=\s*[\"']end_turn[\"']"),
        "Potential unbounded agent loop; inspect for max_steps, deadline, and max_tokens handling.",
    ),
    (
        "unsafe_exec_hint",
        "critical",
        re.compile(r"shell\s*=\s*True|\b(eval|exec)\s*\(|create_subprocess_shell|child_process\.exec\("),
        "Potential unsandboxed shell/code execution (`OWASP ASI05`); verify sandboxing and input sanitization.",
    ),
    (
        "in_memory_session_hint",
        "medium",
        re.compile(r"\b(SESSIONS|THREADS|CONVERSATIONS|MEMORY_STORE)\s*[:=]\s*(\{\}|new\s+Map)"),
        "Potential in-memory-only session store; verify durability if running Tier 1/2 workloads.",
    ),
    (
        "http_without_timeout_hint",
        "medium",
        re.compile(r"\b(requests\.(get|post|put|delete)|httpx\.(get|post))\([^)]*\)\s*$"),
        "Verify explicit HTTP timeout= argument to avoid stalled tool calls.",
    ),
]

TRIFECTA_GROUPS = {
    "private_data_signals": re.compile(r"(customer|user_?db|postgres|sqlite|select\s+.+\s+from|read_file|secret)", re.I),
    "untrusted_input_signals": re.compile(r"(fetch_url|web_fetch|scrape|html|incoming_email|ticket_body|rss)", re.I),
    "external_egress_signals": re.compile(r"(send_email|smtp|webhook|slack_post|http_post|requests\.post)", re.I),
}


def scan_directory(target_dir: Path, max_files: int = 1000) -> dict:
    """Scan source files read-only and return structured heuristic leads."""
    if not target_dir.exists() or not target_dir.is_dir():
        raise FileNotFoundError(f"Target directory does not exist: {target_dir}")

    leads: list[dict] = []
    trifecta_hits: dict[str, list[str]] = {k: [] for k in TRIFECTA_GROUPS}
    scanned_files = 0

    for root, dirs, files in os.walk(target_dir):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
        for fname in sorted(files):
            path = Path(root) / fname
            if path.suffix.lower() not in SCAN_EXTS:
                continue
            scanned_files += 1
            if scanned_files > max_files:
                break
            rel = path.relative_to(target_dir).as_posix()
            try:
                text = path.read_text(encoding="utf-8", errors="replace")
            except OSError:
                continue

            for lineno, line in enumerate(text.splitlines(), start=1):
                for rule_id, severity, regex, note in LINE_RULES:
                    if regex.search(line):
                        if rule_id == "http_without_timeout_hint" and "timeout" in line:
                            continue
                        leads.append(
                            {
                                "rule_id": rule_id,
                                "severity_hint": severity,
                                "location": f"{rel}:{lineno}",
                                "snippet": line.strip()[:160],
                                "note": note,
                            }
                        )

            for group_name, regex in TRIFECTA_GROUPS.items():
                if regex.search(text):
                    trifecta_hits[group_name].append(rel)

    trifecta_active = all(bool(v) for v in trifecta_hits.values())
    return {
        "heuristic_only": True,
        "disclaimer": "Heuristic pattern hits ONLY. Inspect exact file:line context before reporting Verified Findings.",
        "target_path": str(target_dir.resolve()),
        "files_scanned": scanned_files,
        "line_leads_count": len(leads),
        "line_leads": leads[:200],
        "lethal_trifecta_surface_hint": {
            "all_three_signal_groups_present": trifecta_active,
            "groups": {k: sorted(v)[:20] for k, v in trifecta_hits.items()},
        },
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Read-only static heuristic scanner for AI agent codebase audits."
    )
    parser.add_argument(
        "--path",
        required=True,
        help="Path to the target repository or directory to inspect (read-only).",
    )
    parser.add_argument(
        "--max-files",
        type=int,
        default=1000,
        help="Maximum number of source files to scan (default: 1000).",
    )
    args = parser.parse_args(argv)
    try:
        report = scan_directory(Path(args.path), max_files=args.max_files)
    except FileNotFoundError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
