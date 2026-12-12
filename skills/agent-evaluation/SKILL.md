---
name: agent-evaluation
description: >-
  Build or run AI agent benchmarks and regression evals. Use for golden cases, outcome and trajectory graders, LLM judge calibration, pass@k or pass^k, comparisons of agent quality, latency, or cost, and shadow or canary rollout gates. Owns measurement and scoring.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# Agent Evaluation

Measure the outcome the user cares about. Read the [pattern index](references/pattern-index.md) to pick cards for the task and the [glossary](references/glossary.md) for outcome versus trajectory terms. Use the [evaluation pattern](references/patterns/multi-grader-eval-harness.md) when designing a suite. For cache, cost, or latency comparisons, open [performance regression checks](references/patterns/performance-regression.md) only for that task.

1. **Choose the failure to measure.** Start with a small, representative set of real tasks. Keep capability exploration and regression gates distinct. Use [incident-derived regressions](references/patterns/incident-regression.md) to turn recurring failures into resettable cases. Cover negative controls where taking no action or asking for a prerequisite is correct. For multi-turn conversations, use [simulated user evals](references/patterns/simulated-user-eval.md).
2. **Grade outcomes and policy.** Check final files, database state, grounded citations, and other observable outcomes with deterministic graders first. Add trajectory predicates for requirements an end state cannot prove, such as valid approval before a write. Accept alternate valid paths.
3. **Calibrate semantic graders.** Compare concrete criteria against labeled examples. Read [judge calibration](references/patterns/judge-calibration.md) when model scores will affect the decision. Confirm that an empty run or known degraded variant fails the assertions it should fail.
4. **Repeat with isolation.** Reset state per trial and report task counts, trial counts, model/config versions, and failures. Use `pass@k` for at least one successful attempt and `pass^k` for consistent success. Use at least `k` independent trials per task for either estimate. Replays can validate deterministic runtime behavior. Use live model trials to measure model quality.
5. **Compare like for like.** Freeze the dataset, rubric, and initial state when comparing variants. Report measurement limits and keep rubric changes distinguishable from agent changes. Gate live traffic with a [shadow and canary rollout](references/patterns/production-rollout.md).

Run the bundled calculator when trial results exist. Either use per-trial rows with `task_id` and Boolean `passed`, or one aggregate per task with `n` trials and `c` successes. Both metrics return null for tasks with insufficient trials at the requested `k`.

```bash
python scripts/calc_pass_k.py --input evals/results.jsonl --k 1 3
```

For production coverage use the [tier guidance](references/standards/production-tiers.md). For run export integrations use the [telemetry contract](references/contracts/runtime-obs-eval.md). Produce datasets, runnable graders, or a comparison report according to the requested deliverable.
