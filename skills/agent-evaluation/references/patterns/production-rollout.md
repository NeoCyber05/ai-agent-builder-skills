# Shadow, Canary, and Earned Autonomy

Use when a change to a prompt, model, tool policy, routing rule, memory policy, or evaluator threshold can alter production behavior, or when an agent is about to take over work that people or an existing system do today. Pass the offline regression suite first.

## Ship policy changes as releases

1. **Version every policy.** Store prompts, tool policies, routing rules, and thresholds under immutable version IDs. Pin the version for a whole run, including resumed and background runs, and tag every trace with it.
2. **Shadow for stability.** Run the candidate on mirrored requests with writes disabled, using read-only credentials or dry-run tools. Compare outputs with the baseline. Shadow runs cannot show user reactions or downstream effects.
3. **Canary in stages.** Route a small share of traffic by a stable user or tenant key, then widen it in stages. Tune stage sizes and observation windows to traffic volume and risk.
4. **Declare rollback triggers before starting.** Monitor quality, task success, failure rate, safety flags, spend, latency, and loop detection on canary traffic. Each trigger has a threshold, a minimum sample, and an observation window long enough to avoid noise.
5. **Roll back automatically.** A breached trigger restores the last known-good version for new runs. Runs in progress keep their pinned version or stop at a safe state. Store artifacts so the incident can be reproduced.

## Earn autonomy per class of input

When an agent will take over a repeatable decision, run it in shadow beside the current process.

- Log both results and compare them with an agreed match rule, tracked separately for each input class.
- Review disagreements in both directions. Some are agent errors and some show inconsistent human decisions.
- Promote one class and one step at a time, for example from shadow to acting with approval, then to acting alone on the low-risk class, once its match rate holds above the agreed bar for the agreed period.
- Keep sampling after promotion. Demote to shadow automatically on a model or prompt change or when the match rate drops.

Skip shadow when people disagree too often to serve as a reference. Fix the rubric first.

## Online grading

Run deterministic checks on all canary runs and a [calibrated judge](judge-calibration.md) on a scrubbed sample. Turn confirmed failures into [regression cases](incident-regression.md).

## Verify

Run a rollback drill with a deliberately degraded candidate. Confirm that version tags appear on every trace, shadow runs produce no external effects, gate decisions use only canary traffic, and a model change demotes promoted classes.

## References

- [Agentic Patterns: Canary Rollout and Automatic Rollback for Agent Policy Changes](https://www.agentic-patterns.com/patterns/canary-rollout-and-automatic-rollback-for-agent-policy-changes)
- [Agentic pattern library: Shadow-Mode Autonomy](https://vikasgoyal.github.io/agentic/patterns/shadow-mode-autonomy/)
- [Martin Fowler: Canary Release](https://martinfowler.com/bliki/CanaryRelease.html)
- [Google SRE Workbook: Canarying releases](https://sre.google/workbook/canarying-releases/)
