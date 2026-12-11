# Augmented LLM (`augmented-llm`)

> **Role:** `control-flow` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Retrieval-and-Tool-Augmented Model, Single-Turn Structured LLM | **Requires:** none | **Pairs with:** typed-tool-contracts, agentic-search | **Conflicts with:** none

**Summary:** Compose a single LLM call with tailored retrieval, typed tool schemas, and scoped memory before adding multi-step autonomy.

**Use when:**
- Fixed single-turn tasks (classification, extraction, summarization, single lookup) can be solved deterministically
- You need a predictable baseline before deciding whether an autonomous loop is justified

**Avoid when:**
- Tasks require unbounded iterative exploration across unknown intermediate results
- Multi-step state transitions need crash-safe checkpointing across long pauses

## Problem & Forces

Teams routinely reach for autonomous agent loops when a single constrained model call wrapped in deterministic code would be faster, cheaper, and easier to test.
- **Simplicity vs. Flexibility:** Fewer LLM hops eliminate loop-divergence risks (`FM-1.3`), though they cannot adapt mid-flight to unknown multi-hop dependencies.
- **Cost & Latency vs. Autonomy:** One inference call avoids repeated tool schemas, history, and outputs across a loop. Measure the difference on the actual workload.
- **Determinism vs. Exploration:** Structured outputs and explicit pre-fetched context give deterministic code full control over downstream execution.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Returns structured JSON (`enum`, extracted fields, or a single tool proposal) strictly grounded in the assembled prompt context.
- **Deterministic Code Enforces:** Pre-fetches verified context, validates output JSON against schema, invokes any downstream API deterministically, and routes low-confidence outputs to fallback queues.

## Implementation Invariants

- Pre-compute deterministic filters (regex/rules/DB lookup) in plain code *before* calling the LLM.
- Enforce strict JSON Schema / enum output constraints rather than parsing free-form prose.
- Route below-threshold confidence (`confidence < threshold`) or schema failures to a deterministic retry or human review queue.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Prompt-only schema parsing | Markdown fences or prose break `json.loads()` | Use provider structured outputs + schema validation retry |
| Missing deterministic pre-filter | Paying LLM tokens on trivial spam/known rules | Run cheap deterministic rules first |

## Trade-offs

- **Latency / Cost:** Lowest possible (1 inference hop; sub-second with compact models).
- **Complexity:** Minimal; trivial to unit-test with fixed fixtures.
- **Reliability / Security:** Highest predictability; eliminates loop runaway and reduces prompt injection surface.

## Verification Signals

- Confusion matrix / Macro-F1 or exact-match field accuracy measured deterministically on a labeled fixture set.
- Zero multi-step agent framework dependencies required to serve requests.

## References

- https://www.anthropic.com/research/building-effective-agents
