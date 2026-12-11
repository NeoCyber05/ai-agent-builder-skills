# Anti-Pattern: Unnecessary Autonomous Agent (`unnecessary-agent`)

> **Severity:** `high` | **Domain:** `orchestration` | **Standards:** Anthropic Building Effective Agents
> **Fix Patterns:** `augmented-llm`, `prompt-chaining`, `intent-routing`

**Summary:** Deploying an autonomous multi-step loop or multi-agent graph where plain code or a single structured LLM call works better.

**Symptoms:**
- Using ReAct loops or multi-agent frameworks for fixed classification, routing, or single-turn JSON extraction
- Paying for repeated inference and variable latency on deterministic pipelines

## Why It Fails

Wrapping simple fixed-path problems in autonomous loops introduces stochastic failure modes (`MAST FM-1.3`, `FM-1.5`), inflates token cost and latency, and makes testing fragile without adding business flexibility.

## Detection Signals in Audits

- Agent loop configured with 0–2 trivial tools on a fixed-label classification or single-schema extraction problem.
- Heavy orchestration graph edges with no conditional looping or dynamic exploration needed.

## Remediation

Replace the loop with deterministic code pre-filters + a single structured output call (`augmented-llm`) or gated sequence (`prompt-chaining`).
