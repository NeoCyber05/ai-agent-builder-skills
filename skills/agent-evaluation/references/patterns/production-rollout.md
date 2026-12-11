# Shadow and Canary Rollout

Use when shipping a change to a prompt, model, tool, routing rule, or policy that offline evals cannot fully cover. Pass the offline regression suite first. Production rollout measures behavior on real traffic and limits the blast radius.

1. **Shadow before exposure.** Run the candidate on mirrored requests with external effects disabled. Write tools return dry-run results and never reach real systems. Grade candidate and baseline outputs on the same requests. Shadow results cannot show user reactions or downstream effects, so treat them as a filter.
2. **Canary with sticky assignment.** Assign a small share of users or tenants by a stable key. Pin the version for a whole run, including resumed and background runs. Tag every trace and stored result with the version.
3. **Declare gates before starting.** Pick metrics with thresholds and minimum sample sizes: task success or a grounded proxy, escalation and approval-decline rates, tool and validation error rates, cost per successful task, and p95 latency. Include policy violations that should trigger rollback immediately.
4. **Grade a sample online.** Run deterministic checks on all canary runs and a [calibrated judge](judge-calibration.md) on a scrubbed sample. Turn confirmed failures into [regression cases](incident-regression.md).
5. **Make rollback automatic and tested.** A breached gate moves new runs to the baseline. Runs already in progress keep their pinned version or stop at a safe state.

## Verify

Run a rollback drill on a deliberately degraded candidate. Confirm that version tags appear on every trace, shadow runs produce no external effects, and gate decisions use only canary traffic.

## References

- [Google SRE Workbook: Canarying releases](https://sre.google/workbook/canarying-releases/)
- [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- [OpenTelemetry GenAI conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
