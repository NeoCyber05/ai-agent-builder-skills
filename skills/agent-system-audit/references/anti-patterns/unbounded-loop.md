# Anti-Pattern: Unbounded Loop & Missing Halt Semantics (`unbounded-loop`)

> **Severity:** `critical` | **Domain:** `harness-runtime` | **Standards:** MAST FM-1.3, MAST FM-1.5, OWASP ASI08
> **Fix Patterns:** `bounded-fallback`, `error-compaction`, `state-machine-graph`

**Summary:** Running agent turns in an unbounded loop lacking step caps, deadlines, duplicate-call detection, or clean terminal branching.

**Symptoms:**
- `while True` or `while stop_reason != 'end_turn'` loop with no `max_steps`, token cap, or loop detector
- Unhandled `max_tokens` / `content_filter` stop reason causes empty tool-result API 400 crashes

## Why It Fails

A transient tool error or stubborn model behavior turns into infinite bill runaway (`FM-1.3` step repetition) or API protocol errors when truncation stops tool emission mid-turn.

## Detection Signals in Audits

- Unbounded `while True` / `while stop_reason != "end_turn"` around model calls without step counter, wall timeout, or token/USD cap.
- Missing duplicate `(tool_name, args)` check or missing `max_tokens` branch.

## Remediation

Enforce `max_steps`, wall-clock deadlines, token budgets, explicit `stop_reason` branching, and duplicate-call circuit breakers via `bounded-fallback`.
