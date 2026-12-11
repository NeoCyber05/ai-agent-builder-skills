#!/usr/bin/env python3
"""Compute unbiased pass@k and consistency pass^k from JSONL agent eval results.

Accepts JSONL rows in either format:
  1. Per-trial: {"task_id": "t1", "passed": true}
  2. Aggregated: {"task_id": "t1", "n": 4, "c": 2}

Standard library only.
"""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path


def unbiased_pass_at_k(n: int, c: int, k: int) -> float | None:
    """Compute exact unbiased estimator: 1 - C(n - c, k) / C(n, k)."""
    if n < k or k <= 0:
        return None
    if c <= 0:
        return 0.0
    if n - c < k:
        return 1.0
    return 1.0 - (math.comb(n - c, k) / math.comb(n, k))


def consistency_pass_power_k(n: int, c: int, k: int) -> float | None:
    """Estimate tau-bench pass^k as C(c, k) / C(n, k)."""
    if n < k or k <= 0:
        return None
    return math.comb(c, k) / math.comb(n, k)


def load_task_counts(input_path: Path) -> dict[str, dict[str, int]]:
    """Aggregate per-task total trials (n) and passing trials (c) from JSONL."""
    if not input_path.exists():
        raise FileNotFoundError(f"Input file not found: {input_path}")
    counts: dict[str, dict[str, int]] = {}
    for lineno, raw in enumerate(input_path.read_text(encoding="utf-8").splitlines(), start=1):
        line = raw.strip()
        if not line:
            continue
        try:
            row = json.loads(line)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON at line {lineno}: {exc}") from exc
        if "task_id" not in row:
            raise ValueError(f"Missing 'task_id' at line {lineno}")
        task_id = str(row["task_id"])
        entry = counts.setdefault(task_id, {"n": 0, "c": 0})
        if "n" in row and "c" in row:
            n_val = int(row["n"])
            c_val = int(row["c"])
            if n_val <= 0 or c_val < 0 or c_val > n_val:
                raise ValueError(f"Invalid n/c values at line {lineno}: n={n_val}, c={c_val}")
            entry["n"] += n_val
            entry["c"] += c_val
        elif "passed" in row:
            if not isinstance(row["passed"], bool):
                raise ValueError(f"'passed' must be a JSON boolean at line {lineno}")
            entry["n"] += 1
            if row["passed"]:
                entry["c"] += 1
        else:
            raise ValueError(f"Line {lineno} must specify 'passed' or ('n' and 'c')")
    return counts


def evaluate_metrics(input_path: Path, ks: list[int]) -> dict:
    """Compute per-task and macro-average pass@k and pass^k metrics."""
    counts = load_task_counts(input_path)
    per_task: dict[str, dict] = {}
    pass_at_sums: dict[int, list[float]] = {k: [] for k in ks}
    pass_pow_sums: dict[int, list[float]] = {k: [] for k in ks}

    for task_id in sorted(counts):
        n = counts[task_id]["n"]
        c = counts[task_id]["c"]
        pass_at_k = {}
        pass_pow_k = {}
        for k in ks:
            pak = unbiased_pass_at_k(n, c, k)
            ppk = consistency_pass_power_k(n, c, k)
            pass_at_k[str(k)] = round(pak, 6) if pak is not None else None
            pass_pow_k[str(k)] = round(ppk, 6) if ppk is not None else None
            if pak is not None:
                pass_at_sums[k].append(pak)
            if ppk is not None:
                pass_pow_sums[k].append(ppk)
        per_task[task_id] = {
            "n": n,
            "c": c,
            "single_trial_rate": round(c / n, 6) if n > 0 else 0.0,
            "pass_at_k": pass_at_k,
            "pass_pow_k": pass_pow_k,
        }

    macro_pass_at = {
        str(k): round(sum(vals) / len(vals), 6) if vals else None
        for k, vals in pass_at_sums.items()
    }
    macro_pass_pow = {
        str(k): round(sum(vals) / len(vals), 6) if vals else None
        for k, vals in pass_pow_sums.items()
    }

    return {
        "tasks_count": len(per_task),
        "k_values": ks,
        "macro_average": {
            "pass_at_k": macro_pass_at,
            "pass_pow_k": macro_pass_pow,
        },
        "per_task": per_task,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Compute unbiased pass@k and consistency pass^k metrics from eval JSONL."
    )
    parser.add_argument(
        "--input",
        required=True,
        help="Path to JSONL file with {'task_id', 'passed'} or {'task_id', 'n', 'c'} rows.",
    )
    parser.add_argument(
        "--k",
        nargs="+",
        type=int,
        default=[1, 3],
        help="Space-separated k values to compute (default: 1 3).",
    )
    args = parser.parse_args(argv)
    try:
        result = evaluate_metrics(Path(args.input), sorted(set(args.k)))
    except (FileNotFoundError, ValueError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
