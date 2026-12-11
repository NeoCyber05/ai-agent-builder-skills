# Anti-Pattern: Hidden CoT Spoofing & Ephemeral Approval UI (`cot-as-status`)

> **Severity:** `high` | **Domain:** `hitl-ui` | **Standards:** AG-UI Interrupts, Microsoft HAX Guidelines, OWASP ASI09
> **Fix Patterns:** `otel-agent-tracing`, `approval-interrupt`

**Summary:** Conflating private chain-of-thought with observable runtime events or handling approvals as fragile chat messages.

**Symptoms:**
- UI fabricates internal reasoning narratives or renders unverified model text as guaranteed runtime status
- Approval prompts live only as plain chat text without durable `interrupt_id` or side-effect previews

## Why It Fails

Users trust fabricated reasoning cues (`ASI09`) when actual tool executions fail or run with different parameters; plain-text approvals break across page reloads and double-clicks and fail to pause execution cleanly.

## Detection Signals in Audits

- UI progress components parse model prose heuristics instead of typed runtime events (`contracts/runtime-ui.md`).
- Approval buttons re-submit conversational `"yes"` messages instead of resolving a durable `interrupt_id`.

## Remediation

Bind UI status strictly to typed runtime events (`step_started`, `tool_*`, `activity_delta`) and durable HITL interrupts (`approval-interrupt`, `contracts/runtime-ui.md`).
