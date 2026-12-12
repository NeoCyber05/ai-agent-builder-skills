# Self-Improvement Loop (`self-improvement-loop`)

> **Role:** `learning` | **Domain:** `context-memory` | **Maturity:** `emerging` | **Min Tier:** `Tier 2`
> **Aliases:** Reflexion, Evolving Playbook, Skill Library, Automatic Prompt Optimization, Agentic Context Engineering | **Requires:** multi-grader-eval-harness | **Pairs with:** tiered-memory, incident-regression | **Conflicts with:** none

**Summary:** Turn past runs into proposed lessons, reusable skills, or prompt edits, and keep a change only after it passes held-out evals.

**Use when:**
- The agent repeats the same task family often enough that its mistakes recur
- An eval set exists that can tell whether a change helped, without the agent grading itself

**Avoid when:**
- No held-out eval exists; changes would be judged by the same model that proposed them
- Inputs from untrusted users could steer what the agent learns

## Problem & Forces

Agents forget their mistakes between runs. Writing lessons back into the prompt or memory fixes that, but an unchecked loop also learns wrong lessons, bloats its instructions, and can be poisoned.
- **Adaptation vs. Drift:** Each change helps the cases that triggered it and may hurt others.
- **Detail vs. Brevity:** Rewriting the whole playbook each time loses hard-won detail; appending forever bloats context.
- **Speed vs. Safety:** Learning online is fast; learning through a gated release is slower and auditable.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Reflects on failed or slow trajectories and proposes a candidate change: a short lesson for a playbook, a reusable code skill, or an edited instruction. An optimizer (for example DSPy or GEPA) can propose prompt variants against a metric.
- **Deterministic Code Enforces:** Stores each candidate as a versioned diff with its source runs, applies only itemized edits (add, update, retire), runs the full eval set plus the triggering cases, and promotes the change only when it clears thresholds without regressions. It caps playbook size, records lineage, and supports rollback.

## Implementation Invariants

- Separate proposal from acceptance: the evaluator is independent of the model that proposed the change.
- Keep learned content in a versioned store (playbook, skill library, prompt registry), never as untracked edits to the live prompt.
- Accept lessons only from trusted, verified outcomes; quarantine anything derived from untrusted input.
- Test each new skill in a sandbox before it enters the library, and retire entries that stop being used or start failing.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Overfitting to recent failures | New lesson fixes three cases and breaks twenty | Gate on the full held-out set, not only the triggering cases |
| Context collapse | Playbook rewrite drops earlier specific rules | Itemized delta edits with stable ids instead of full rewrites |
| Learned poisoning | Attacker input becomes a stored rule | Learn only from verified outcomes; review rules that touch tools or policy |

## Trade-offs

- **Latency / Cost:** Offline reflection and eval runs cost tokens; the live path cost stays flat if the playbook is capped.
- **Complexity:** High (versioned store, eval gate, lineage, rollback).
- **Reliability / Security:** Compounding gains when gated; compounding damage when not.

## Verification Signals

- Each promoted change shows a before/after eval delta with no regression on protected cases; playbook size and per-rule usage are tracked over time.

## References

- https://arxiv.org/abs/2303.11366
- https://arxiv.org/abs/2305.16291
- https://arxiv.org/abs/2510.04618
- https://arxiv.org/abs/2310.03714
- https://arxiv.org/abs/2507.19457
