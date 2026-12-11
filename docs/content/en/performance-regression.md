# Performance Regression Checks

Use for before/after measurements of agent costs, prompt-cache changes, model routes, or latency. Keep the benchmark pinned while changing the agent.

1. Define the user journey and measure observable endpoints. Useful cut points are time to first useful response, tool or decision latency, and end-to-end completion. Keep timeout and failure counts visible. Report p50 and p95 with sample sizes when the sample supports those percentiles.
2. Pin task data, tool fixtures, concurrency, model version, and cache policy. Report cold and warm cohorts separately. Compare cost per successful task and include spend on failed trials. Use actual reported usage and prices when available.
3. Replay recorded provider exchanges only in an isolated, resettable fixture when diagnosing harness overhead or deterministic bugs. Preserve streamed events when they affect behavior. Use scrubbed fixtures, block live fallback and external effects, and flag missing or mismatched exchanges. Measure end-to-end model quality and provider latency with live trials.
4. Set an acceptance threshold that accounts for repeated-run variation. Compare against outcome and policy gates on the same cases. More cache hits, fewer calls, or faster local tests count as proxies until the intended journey improves.

A result should identify versions, sample and coverage, measured deltas, and controls that remained effective.

For cost modeling, sum uncached input, cache reads and writes, output, tool fees, retries, and background work over the cohort. Use provider usage and unit prices for disjoint charge categories. Report cost per attempt, cost per successful task, and failure rate by relevant route. An all-failed cohort has no defined cost per successful task.

## References

- [OpenTelemetry GenAI conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- [VCR replay documentation](https://vcr.github.io/vcr/)
