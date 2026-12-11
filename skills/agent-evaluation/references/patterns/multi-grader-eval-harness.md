# Multi-Grader Evaluation & Reliability Suite (pass@k / pass^k) (`multi-grader-eval-harness`)

> **Role:** `evaluation` | **Domain:** `eval-observability` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Outcome-First Agent Evals, Capability vs Regression Evals, Calibrated LLM Judge | **Requires:** none | **Pairs with:** otel-agent-tracing, evaluator-optimizer | **Conflicts with:** none

**Summary:** Combine code, calibrated cross-family LLM, and human graders across outcome and trajectory, tracking pass@k and pass^k.

**Use when:**
- Validating whether an agent meets business requirements, comparing prompt/model changes, or gating production releases
- Measuring stochastic reliability where single-shot passing masks frequent multi-run failures

**Avoid when:**
- Testing purely deterministic code functions where standard unit tests suffice at zero LLM cost
- Grading strict exact tool-call ordering when multiple valid agent paths achieve the exact right world state

## Problem & Forces

Stochastic multi-turn agents defeat traditional unit tests: one passing run hides high failure variance, while brittle trajectory assertions punish valid alternate solutions.
- **Outcome vs. Trajectory Grading:** Grade **end-world-state** (DB rows, file diffs, passing test suite) for correctness; grade **transcripts** only for cost, safety invariants, and policy compliance.
- **Capability vs. Regression Suites:** Separate *Capability Evals* (hard hill-climbing tasks) from *Regression Evals* (near-100% CI gates mined from real bugs).
- **Judge Bias vs. Calibration:** Uncalibrated LLM judges suffer position, verbosity, and self-enhancement biases (`Zheng et al., 2023`).

## Core Mechanism & Responsibility Split

- **LLM Proposes (Optional Grader):** Use a calibrated model judge for semantic criteria such as faithfulness and report coverage when deterministic checks cannot score them.
- **Deterministic Code Enforces:** Runs code graders first, resets the environment per trial, and computes **`pass@k`** (at least 1 success in $k$) and **`pass^k`** (all $k$ trials succeed). For comparative judging, use the evaluation harness to control candidate order and record judge agreement.

## Implementation Invariants

- Seed datasets with representative failures and negative controls. Expand coverage when task diversity or deployment risk warrants it.
- For a task with `c` successes in `n` independent trials, estimate **`pass^k`** with `C(c,k) / C(n,k)` and **`pass@k`** with `1 - C(n-c,k) / C(n,k)`. A task with `n < k` is ineligible for both. Report how many tasks contribute to each macro-average and compare the same cohort between variants.
- Keep changes to graders and rubrics distinguishable from agent changes. Follow [semantic judge calibration](judge-calibration.md) if model scores influence the decision.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Brittle trajectory overfitting | Eval fails valid agent that used `grep` before `read` | Grade end-world-state outcome + policy invariants, not exact call order |
| Verbosity / self-preference judge bias | Verbose wrong answer beats concise correct answer | Use binary per-criterion rubrics, position swapping, and cross-family judge |

## Trade-offs

- **Latency / Cost:** Multi-trial ($k=3..5$) evals cost $k\times$ run tokens; offset by running cheap deterministic regression suites on PRs and full suites nightly.
- **Complexity:** Medium (isolated resettable environments, multi-trial stats, calibrated rubrics).
- **Reliability / Security:** Only rigorous way to prove changes actually improved agent behavior.

## Verification Signals

- Eval harness distinguishes a known-good agent from a subtly broken variant (e.g., missing safety gate) with reproducible `pass@k` and `pass^k` JSON output.
- For example, 3 successes in 4 trials give `pass^3 = 1/4` and `pass@3 = 1`.

## References

- https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- https://arxiv.org/abs/2406.12045
- https://arxiv.org/abs/2306.05685
