# Prompt Chaining (`prompt-chaining`)

> **Role:** `control-flow` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Sequential LLM Pipeline, Gated Workflow Chain | **Requires:** none | **Pairs with:** augmented-llm, typed-tool-contracts | **Conflicts with:** none

**Summary:** Decompose a predictable task into sequential LLM steps separated by deterministic programmatic validation gates.

**Use when:**
- The task naturally decomposes into fixed ordered subtasks (e.g., outline -> validate -> draft -> translate)
- Trading slightly higher latency for higher per-step accuracy and clean deterministic checks between steps

**Avoid when:**
- The number or order of steps cannot be known until runtime observations arrive
- Latency budget allows only a single LLM round-trip

## Problem & Forces

Stuffing multi-stage instructions (extract, transform, check policy, format) into one prompt degrades adherence, while giving an agent an open loop introduces unpredictable branching.
- **Accuracy vs. Latency:** Focused step prompts improve instruction fidelity at the cost of sequential round-trips.
- **Deterministic Control vs. Adaptivity:** Code owns every transition edge; models only fill bounded step contracts.
- **Early Failure Detection vs. Waste:** Programmatic gates stop bad intermediate artifacts before downstream steps amplify errors.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Executes one focused transformation per stage and emits a typed intermediate artifact.
- **Deterministic Code Enforces:** Evaluates programmatic assertions (schema, word count, policy checks, code compilation) at each gate and short-circuits, retries, or halts on gate failure.

## Implementation Invariants

- Define an explicit typed contract (`StageNOutput`) between every pair of steps.
- Insert at least one deterministic check between LLM calls rather than blindly piping raw prose forward.
- Cap per-step retries (`max_retries <= 2`) so a failing gate fails cleanly instead of stalling.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Ungated cascading errors | Step 1 hallucination corrupts Steps 2 and 3 | Enforce schema + invariant gates after every step |
| Over-fragmented chain | 8 tiny LLM calls inflate latency without quality gain | Merge adjacent steps unless an intermediate gate adds real verification |

## Trade-offs

- **Latency / Cost:** Linear with step count ($O(N)$ round-trips); lower wasted tokens than open loops.
- **Complexity:** Low; easy to trace, test, and replay step-by-step.
- **Reliability / Security:** Strong predictability; deterministic code governs every state transition.

## Verification Signals

- Per-step gate pass rates and end-to-end pipeline completion rate verified on golden inputs.

## References

- https://www.anthropic.com/research/building-effective-agents
- https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system
