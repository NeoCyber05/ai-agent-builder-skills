# Plan-and-Execute (`plan-and-execute`)

> **Role:** `planning` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Planner-Executor with Replanning, Dynamic Task Decomposition | **Requires:** none | **Pairs with:** bounded-fallback, tiered-memory | **Conflicts with:** plan-then-execute-cfi

**Summary:** Explicitly separate multi-step plan creation from step execution, allowing bounded replanning when observations invalidate assumptions.

**Use when:**
- Long-horizon tasks require coherent global structure across 5+ steps before executing tools
- Environment observations legitimately change downstream steps (adaptive coding, multi-source research)

**Avoid when:**
- Processing untrusted external content with privileged write/exfiltration tools (use CFI Plan-Then-Execute instead)
- A simple 1-3 step ReAct loop or fixed prompt chain already completes the task reliably

## Problem & Forces

Pure step-by-step reactive loops drift from original goals on long tasks, whereas rigid static workflows fail when early lookups alter what work remains.
- **Global Coherence vs. Adaptivity:** Maintaining an explicit plan stabilizes multi-step progress while permitting controlled replanning.
- **Planning Overhead vs. Trajectory Efficiency:** Upfront planning adds latency, yet prevents dead-end tool loops (`MAST FM-1.3`, `FM-2.3`).
- **Adaptivity vs. Control Flow Integrity (CFI):** **Warning:** Adaptive replanning after reading untrusted inputs opens indirect prompt-injection hijack vectors (`OWASP ASI01`).

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Emits a structured task ledger (`steps: [{id, goal, status, done_criteria}]`) and updates remaining steps when a step returns unexpected observations.
- **Deterministic Code Enforces:** Persists the plan outside ephemeral scratch chat, caps `max_replans` (e.g., `<= 3`), tracks step completion transitions, and strips or gates privileged tools if untrusted data triggers replanning.

## Implementation Invariants

- Persist the plan as structured state (`id`, `status`, `exit_criteria`) rather than letting it scroll out of context.
- Enforce explicit `max_replans` and `max_steps` counters in harness code.
- On long runs, re-inject the current plan with step statuses near the end of the context each turn (plan recitation) so the goal stays in recent attention after compaction. The harness owns the status fields; the model may only propose edits.
- **Security invariant:** Never combine adaptive post-observation replanning with unguarded write/egress tools when ingesting untrusted text; switch to `plan-then-execute-cfi`.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Infinite replanning thrash | Planner regenerates variations of failing step repeatedly | Cap `max_replans`; force escalation/partial return on exhaustion |
| Goal hijack via replanning | Untrusted web/email text rewrites plan toward malicious tool call | Do not use adaptive replanning on untrusted data with write tools |

## Trade-offs

- **Latency / Cost:** Higher upfront planning tokens; saves wasted intermediate loops on multi-step tasks.
- **Complexity:** Medium (plan state schema, replan limits, step ledger updates).
- **Reliability / Security:** Strong goal coherence; incompatible with strict CFI guarantees under untrusted inputs.

## Verification Signals

- Trajectory logs verify plan state transitions and termination within `max_replans` under simulated step failures.

## References

- https://arxiv.org/html/2405.10467v4
- https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns
