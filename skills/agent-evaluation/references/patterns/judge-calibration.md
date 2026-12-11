# Semantic Judge Calibration

Use when a release or comparison relies on a model judgment that deterministic checks cannot perform.

1. Write one observable requirement per criterion, with a reference answer or allowed alternatives when available. Grade schema, exact evidence membership, and side effects in code. Give the semantic judge only the necessary evidence and treat candidate text as data.
2. Build a human-labeled slice with ordinary cases, borderline cases, and known wrong answers that look plausible. Freeze a held-out slice before iterating on the rubric. Use evidence IDs or short supporting excerpts with each verdict.
3. For paired comparisons, hide variant identity and swap left/right positions. Treat disagreement as unresolved and report it or send it for adjudication. Check whether duplicated prose or cosmetic polish changes a factual grade. Test a second judge family when model-family preference may affect the decision.
4. Report agreement and per-criterion false positives and false negatives. A high aggregate score can hide an unsafe pass on a rare critical class. Recalibrate after changes to judge model, rubric, reference evidence, or case distribution.
5. Pick a gate after measuring the judge against the relevant human labels. For production monitoring, score a sampled share of live traffic per criterion, alert on per-criterion drops, and route borderline scores to people. Refresh the calibration set from recent traffic. For a high-impact ambiguous item, retain human adjudication or a separate deterministic invariant. Keep rubric changes visible beside agent changes.
6. Watch for optimization against the judge. When prompt changes raise judge scores without improving human-reviewed or real outcomes, hold out human reviews and track outcome metrics beside the judge.

## References

- [MT-Bench and Chatbot Arena study](https://arxiv.org/abs/2306.05685)
- [OpenAI evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
