"""Automated repository verification tests for ai-agent-builder-skills."""

from __future__ import annotations

import json
import math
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


RAG_METRICS = REPO_ROOT / "skills" / "rag-design" / "scripts" / "retrieval_metrics.py"


def _run_rag_metrics(tmp_path: Path, rows: list[dict], *ks: str) -> subprocess.CompletedProcess:
    runs = tmp_path / "runs.jsonl"
    runs.write_text("\n".join(json.dumps(r) for r in rows) + "\n", encoding="utf-8")
    return subprocess.run(
        [sys.executable, str(RAG_METRICS), "--input", str(runs), "--k", *ks],
        capture_output=True,
        text=True,
        check=False,
    )


def test_retrieval_metrics_ranking(tmp_path: Path) -> None:
    """Recall, MRR, and graded nDCG on hand-computed data; no-relevant rows are excluded and counted."""
    rows = [
        {"query_id": "q1", "retrieved": ["d3", "d1", "d2"], "relevant": ["d1", "d2"]},
        {"query_id": "q2", "retrieved": ["d9", "d8"], "relevant": {"d8": 2, "d7": 1}},
        {"query_id": "q3", "retrieved": ["d4"], "relevant": []},
    ]
    proc = _run_rag_metrics(tmp_path, rows, "1", "5")
    assert proc.returncode == 0, proc.stderr
    out = json.loads(proc.stdout)
    assert out["queries"] == 3
    assert out["ranked_queries"] == 2
    assert out["no_relevant_queries"] == ["q3"]
    r = out["ranking"]
    # q1: recall@1 = 0, recall@5 = 1; q2: recall@1 = 0, recall@5 = 1/2
    assert r["recall@1"] == pytest.approx(0.0)
    assert r["recall@5"] == pytest.approx(0.75)
    # q1 first relevant at rank 2, q2 at rank 2
    assert r["mrr"] == pytest.approx(0.5)
    # q1 nDCG@5: DCG = 1/log2(3) + 1/log2(4); IDCG = 1 + 1/log2(3)
    q1 = (1 / math.log2(3) + 1 / math.log2(4)) / (1 + 1 / math.log2(3))
    # q2 nDCG@5: gains 2^g - 1; DCG = 3/log2(3); IDCG = 3 + 1/log2(3)
    q2 = (3 / math.log2(3)) / (3 + 1 / math.log2(3))
    assert r["ndcg@5"] == pytest.approx((q1 + q2) / 2)
    assert "gates" not in out


def test_retrieval_metrics_k_beyond_list_and_duplicates(tmp_path: Path) -> None:
    rows = [{"query_id": "q1", "retrieved": ["d1", "d1"], "relevant": ["d1", "d2"]}]
    out = json.loads(_run_rag_metrics(tmp_path, rows, "10").stdout)
    assert out["ranking"]["recall@10"] == pytest.approx(0.5)
    assert out["ranking"]["ndcg@10"] == pytest.approx(1 / (1 + 1 / math.log2(3)))


def test_retrieval_metrics_gates(tmp_path: Path) -> None:
    """No-answer, citation support, and ACL gates are reported apart from ranking; a leak exits 2."""
    rows = [
        {"query_id": "a1", "retrieved": ["d1"], "relevant": ["d1"], "abstained": False,
         "context": ["d1"], "forbidden": ["s1"],
         "citations": [{"id": "d1", "supported": True}, {"id": "d1", "supported": False}]},
        {"query_id": "a2", "retrieved": ["d2"], "relevant": ["d2"], "abstained": True},
        {"query_id": "n1", "retrieved": ["d5"], "answerable": False, "abstained": True},
        {"query_id": "n2", "retrieved": ["d6"], "answerable": False, "abstained": False},
    ]
    proc = _run_rag_metrics(tmp_path, rows, "5")
    assert proc.returncode == 0, proc.stderr
    g = json.loads(proc.stdout)["gates"]
    assert g["no_answer"] == {"no_answer_cases": 2, "correct_abstention_rate": 0.5,
                              "answerable_cases": 2, "false_abstention_rate": 0.5}
    assert g["citation_support"] == {"citations": 2, "supported_rate": 0.5}
    assert g["acl_leakage"] == {"checked_queries": 1, "leaked_ids": 0, "leaking_queries": []}

    rows[0]["context"] = ["d1", "s1"]
    leak = _run_rag_metrics(tmp_path, rows, "5")
    assert leak.returncode == 2
    assert json.loads(leak.stdout)["gates"]["acl_leakage"]["leaking_queries"] == ["a1"]


def test_retrieval_metrics_rejects_bad_rows(tmp_path: Path) -> None:
    bad = _run_rag_metrics(tmp_path, [{"query_id": "q", "retrieved": "d1"}], "5")
    assert bad.returncode == 1
    assert "'retrieved' must be a list" in bad.stderr
    bad = _run_rag_metrics(tmp_path, [{"query_id": "q", "retrieved": [], "abstained": "yes"}], "5")
    assert bad.returncode == 1
    assert "'abstained' must be a JSON boolean" in bad.stderr
