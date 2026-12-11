#!/usr/bin/env python3
"""Compute retrieval ranking metrics and RAG pipeline gates from JSONL runs.

One JSON row per query:
  {"query_id": "q1", "retrieved": ["d3", "d1"], "relevant": ["d1"]}
  {"query_id": "q2", "retrieved": ["d2"], "relevant": {"d2": 2, "d5": 1}}

A relevant list means binary relevance (grade 1). An object gives graded
relevance, used by nDCG; recall and MRR treat any grade > 0 as relevant.
Rows without relevant ids are excluded from ranking means and listed.

Optional gate fields per row:
  answerable  bool, default true
  abstained   bool, whether the pipeline declined to answer
  context     ids in the final model context
  forbidden   ids this user must not see
  citations   [{"id": ..., "supported": bool}] from a grader

Exit codes: 0 ok, 1 invalid input, 2 a forbidden id reached the context.
Standard library only.
"""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path


def _grades(relevant: object, lineno: int) -> dict[str, float]:
    if isinstance(relevant, dict):
        return {str(k): float(v) for k, v in relevant.items() if float(v) > 0}
    if isinstance(relevant, list):
        return {str(k): 1.0 for k in relevant}
    raise ValueError(f"'relevant' must be a list or an object at line {lineno}")


def _id_list(row: dict, key: str, lineno: int) -> list[str]:
    value = row.get(key, [])
    if not isinstance(value, list):
        raise ValueError(f"'{key}' must be a list at line {lineno}")
    return [str(v) for v in value]


def _bool(row: dict, key: str, lineno: int, default: bool | None = None) -> bool | None:
    value = row.get(key, default)
    if value is not None and not isinstance(value, bool):
        raise ValueError(f"'{key}' must be a JSON boolean at line {lineno}")
    return value


def load_rows(input_path: Path) -> list[dict]:
    if not input_path.exists():
        raise FileNotFoundError(f"Input file not found: {input_path}")
    rows = []
    for lineno, raw in enumerate(input_path.read_text(encoding="utf-8").splitlines(), start=1):
        if not raw.strip():
            continue
        try:
            row = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON at line {lineno}: {exc}") from exc
        if "query_id" not in row:
            raise ValueError(f"Missing 'query_id' at line {lineno}")
        if "retrieved" not in row:
            raise ValueError(f"Missing 'retrieved' at line {lineno}")
        citations = row.get("citations")
        if citations is not None and not (
            isinstance(citations, list)
            and all(isinstance(c, dict) and isinstance(c.get("supported"), bool) for c in citations)
        ):
            raise ValueError(f"'citations' must be a list of {{id, supported: bool}} at line {lineno}")
        rows.append({
            "query_id": str(row["query_id"]),
            "retrieved": _id_list(row, "retrieved", lineno),
            "grades": _grades(row.get("relevant", []), lineno),
            "answerable": _bool(row, "answerable", lineno, True),
            "abstained": _bool(row, "abstained", lineno),
            "context": _id_list(row, "context", lineno) if "context" in row else None,
            "forbidden": _id_list(row, "forbidden", lineno) if "forbidden" in row else None,
            "citations": citations,
        })
    return rows


def _unique(ids: list[str]) -> list[str]:
    return list(dict.fromkeys(ids))  # a repeated id counts once, at its first rank


def recall_at_k(retrieved: list[str], grades: dict[str, float], k: int) -> float:
    return len(set(_unique(retrieved)[:k]) & set(grades)) / len(grades)


def reciprocal_rank(retrieved: list[str], grades: dict[str, float]) -> float:
    for rank, doc in enumerate(_unique(retrieved), start=1):
        if doc in grades:
            return 1.0 / rank
    return 0.0


def ndcg_at_k(retrieved: list[str], grades: dict[str, float], k: int) -> float:
    dcg = sum((2 ** grades[d] - 1) / math.log2(i + 2)
              for i, d in enumerate(_unique(retrieved)[:k]) if d in grades)
    ideal = sorted(grades.values(), reverse=True)[:k]
    idcg = sum((2 ** g - 1) / math.log2(i + 2) for i, g in enumerate(ideal))
    return dcg / idcg


def _mean(values: list[float]) -> float | None:
    return round(sum(values) / len(values), 6) if values else None


def evaluate(rows: list[dict], ks: list[int]) -> dict:
    ranked = [r for r in rows if r["grades"]]
    ranking: dict[str, float | None] = {}
    for k in ks:
        ranking[f"recall@{k}"] = _mean([recall_at_k(r["retrieved"], r["grades"], k) for r in ranked])
        ranking[f"ndcg@{k}"] = _mean([ndcg_at_k(r["retrieved"], r["grades"], k) for r in ranked])
    ranking["mrr"] = _mean([reciprocal_rank(r["retrieved"], r["grades"]) for r in ranked])
    result: dict = {
        "queries": len(rows),
        "ranked_queries": len(ranked),
        "no_relevant_queries": [r["query_id"] for r in rows if not r["grades"]],
        "k_values": ks,
        "ranking": ranking,
    }

    gates: dict = {}
    judged = [r for r in rows if r["abstained"] is not None]
    if judged:
        no_answer = [r["abstained"] for r in judged if not r["answerable"]]
        answerable = [r["abstained"] for r in judged if r["answerable"]]
        gates["no_answer"] = {
            "no_answer_cases": len(no_answer),
            "correct_abstention_rate": _mean([float(a) for a in no_answer]),
            "answerable_cases": len(answerable),
            "false_abstention_rate": _mean([float(a) for a in answerable]),
        }
    cites = [c for r in rows if r["citations"] for c in r["citations"]]
    if cites:
        gates["citation_support"] = {
            "citations": len(cites),
            "supported_rate": _mean([float(c["supported"]) for c in cites]),
        }
    checked = [r for r in rows if r["context"] is not None and r["forbidden"] is not None]
    if checked:
        leaks = {r["query_id"]: set(r["context"]) & set(r["forbidden"]) for r in checked}
        gates["acl_leakage"] = {
            "checked_queries": len(checked),
            "leaked_ids": sum(len(v) for v in leaks.values()),
            "leaking_queries": sorted(q for q, v in leaks.items() if v),
        }
    if gates:
        result["gates"] = gates
    return result


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Compute recall@k, MRR, nDCG@k and RAG pipeline gates from retrieval-run JSONL."
    )
    parser.add_argument("--input", required=True,
                        help="JSONL with {'query_id', 'retrieved', 'relevant'} rows and optional gate fields.")
    parser.add_argument("--k", nargs="+", type=int, default=[5, 20],
                        help="Space-separated cutoffs (default: 5 20).")
    args = parser.parse_args(argv)
    if any(k <= 0 for k in args.k):
        print("Error: k values must be positive", file=sys.stderr)
        return 1
    try:
        result = evaluate(load_rows(Path(args.input)), sorted(set(args.k)))
    except (FileNotFoundError, ValueError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    print(json.dumps(result, indent=2))
    leak = result.get("gates", {}).get("acl_leakage", {})
    return 2 if leak.get("leaked_ids") else 0


if __name__ == "__main__":
    raise SystemExit(main())
