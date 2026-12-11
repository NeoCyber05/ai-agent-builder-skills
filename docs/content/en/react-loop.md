# ReAct (Reason-Act-Observe Loop) (`react-loop`)

> **Role:** `execution` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Tool-Calling Agent Loop, Dynamic Single-Agent Loop | **Requires:** bounded-fallback | **Pairs with:** decoupled-agent-harness, error-compaction, workflow-consolidation | **Conflicts with:** none

**Summary:** Alternate model reasoning, typed tool execution, and environment observation inside a tightly bounded harness loop until completion.

**Use when:**
- The required sequence of tool calls depends dynamically on intermediate search or environment outputs
- A single focused agent with clean tools can solve the problem without multi-agent overhead

**Avoid when:**
- The workflow path is known ahead of time (use Prompt Chaining or Augmented LLM)
- Read-heavy wide parallel exploration would overflow one context window (consider Orchestrator-Workers)

## Problem & Forces

Static scripts cannot anticipate every branching diagnostic or lookup sequence, yet unbridled model autonomy burns tokens and loops endlessly on repeated errors.
- **Adaptivity vs. Predictability:** Dynamic tool selection solves open-ended exploration while making cost/latency variable.
- **Context Growth vs. Signal Quality:** Appending raw tool responses every iteration induces context rot unless bounded and compacted.
- **Model Autonomy vs. Runtime Control:** The model picks tools; the harness must own termination, validation, and authorization.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Reasons about missing facts, emits zero or more structured tool calls, or produces a grounded final answer when stopping criteria are met.
- **Deterministic Code Enforces:** Counts steps (`max_steps`), checks budgets, validates arguments, executes authorized tools, truncates oversized observations, detects duplicate failing calls, and terminates cleanly.

## Implementation Invariants

- Always pair with `bounded-fallback`: enforce `max_steps`, wall-clock deadline, token budget, and repeated-call circuit breaker.
- Handle every `stop_reason` / `finish_reason` (`end_turn`, `tool_use`, `max_tokens`, `refusal`) explicitly without leaving dangling empty tool-result turns.
- Keep tool count small and cohesive; merge multi-step boilerplate into coarse-grained workflow tools.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Repeated identical failing tool call (`MAST FM-1.3`) | Loop exhausts `max_steps` calling `search("foo")` 10 times | Hash `(tool_name, normalized_args)` and block/inject hint after 2 failures |
| Context overflow from raw observations | Tool dumps 50KB JSON and degrades later reasoning | Truncate + paginate tool output (`contracts/harness-tools.md`) |

## Trade-offs

- **Latency / Cost:** Multiple serial model and tool calls can increase token use and latency. Measure them on representative tasks.
- **Complexity:** Low-to-medium if backed by a clean bounded harness.
- **Reliability / Security:** Requires explicit step limits, tool authZ, and error compaction to prevent runaway behavior.

## Verification Signals

- Tests verify loop stops at `max_steps`, handles `max_tokens` gracefully, and breaks duplicate-tool cycles.

## References

- https://www.anthropic.com/research/building-effective-agents
- https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
