# Evaluator-Optimizer (Maker-Checker Loop) (`evaluator-optimizer`)

> **Role:** `quality-refinement` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Generator-Critic Loop, Maker-Checker, Independent Iterative Refinement | **Requires:** none | **Pairs with:** bounded-fallback, multi-grader-eval-harness | **Conflicts with:** none

**Summary:** Pair a generator step with a separated rubric-driven evaluator (code or independent model) in a bounded revision loop.

**Use when:**
- Clear deterministic checks or explicit quality rubrics exist and first-pass outputs show measurable gaps
- Separating generation context from verification context reduces self-confirmation bias

**Avoid when:**
- No objective pass/fail or rubric criteria exist to tell whether a revision improved the output
- Strict real-time latency prohibits multi-turn generation + critique

## Problem & Forces

Asking the same model turn to both write and self-approve often yields superficial self-reflection due to shared-context confirmation bias.
- **Quality Gain vs. Latency & Cost:** Extra critique/revise cycles multiply inference cost (`2x–4x`) and latency.
- **Deterministic Checks vs. Model Critique:** Code validators (tests, schema, URL presence) are exact and free; LLM critics handle semantic nuance but risk nitpicking loops.
- **Convergence vs. Endless Polishing:** Without hard stop criteria and bounded rounds, generator and critic oscillate forever.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Generator produces candidate artifact; when code checks pass, an independent Evaluator (ideally clean context with locked rubric) returns `{passed, defects: [{location, rule, fix_hint}]}`.
- **Deterministic Code Enforces:** Runs cheap programmatic checks *before* invoking an LLM critic, limits `max_refinement_rounds` (typically `1–3`), rejects critic score inflation by keeping rubrics immutable, and returns best candidate + unresolved defect flags on cap.

## Implementation Invariants

- Always run deterministic checks (schema, compilers, unit tests, citation existence) before paying for an LLM evaluator pass.
- For high-stakes outputs, use a critic from a different model family. It returns numbered issues with severity and suggested fixes, not a rewrite. The generator makes one refinement pass that resolves every high-severity issue or explains the rejection, and unresolved high-severity issues go to a person.
- Give the evaluator a **fresh context** containing only the candidate artifact, grounded evidence, and locked rubric (not the generator's rationalizations).
- Enforce `max_rounds <= 3` and stop early if two consecutive rounds leave the same defect unresolved.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Polishing oscillation | Round 2 fixes Bug A while breaking Bug B repeatedly | Track defect checklist delta; cap at 2–3 rounds |
| Sycophantic self-approval | Same context model rubber-stamps flawed draft | Use clean evaluator context and deterministic verification first |

## Trade-offs

- **Latency / Cost:** Increases cost and latency linearly with rounds; cheapest when gated by code validators first.
- **Complexity:** Low-to-medium.
- **Reliability / Security:** High defect catch rate before returning artifacts to users or downstream write tools.

## Verification Signals

- Paired eval compares Round-1 output vs. post-Evaluator-Optimizer pass rate, confirming measurable lift within <= 3 iterations.

## References

- https://www.anthropic.com/research/building-effective-agents
- https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns
