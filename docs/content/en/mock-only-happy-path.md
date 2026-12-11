# Anti-Pattern: Mock-Only Happy-Path Evals & Uncalibrated Judges (`mock-only-happy-path`)

> **Severity:** `high` | **Domain:** `eval-observability` | **Standards:** Anthropic Demystifying Evals, tau-bench, MT-Bench Judge Biases
> **Fix Patterns:** `multi-grader-eval-harness`, `otel-agent-tracing`

**Summary:** Claiming production readiness from mocked single-shot happy-path tests or biased uncalibrated LLM judges.

**Symptoms:**
- Unit tests mock out every tool and LLM response, or eval runs only 1 trial on happy-path prompts
- Same-family LLM judge scores verbose drafts blindly without binary rubrics or human calibration

## Why It Fails

Mocking away real tool failures hides schema mismatches, loops, and timeouts; single-shot scoring hides reliability collapse (`pass^3` drops steeply when single-run accuracy is 75%); uncalibrated judges amplify verbosity and self-preference bias.

## Detection Signals in Audits

- Test suite replaces LLM and tool clients with static dummy stubs while asserting zero reliability or failure-recovery metrics.
- Eval reports only single-run average without `pass^k`, negative controls, or adversarial cases.

## Remediation

Adopt multi-trial outcome + trajectory evals tracking `pass^k`, failure-mined cases, and cross-family calibrated judges (`multi-grader-eval-harness`).
