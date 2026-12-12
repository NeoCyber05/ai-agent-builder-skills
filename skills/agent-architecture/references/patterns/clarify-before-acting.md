# Clarify Before Acting (`clarify-before-acting`)

> **Role:** `hitl` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Proactive Clarification, Active Disambiguation, Ask-or-Act Gate | **Requires:** none | **Pairs with:** intent-routing, approval-interrupt | **Conflicts with:** none

**Summary:** Before acting on an underspecified request, check which required inputs are missing and ask one targeted question instead of guessing.

**Use when:**
- Requests often omit a value that changes the outcome, such as which account, which environment, a date range, or a recipient
- A wrong guess costs more than one round-trip with the user, such as a write, a long run, or an expensive search

**Avoid when:**
- A safe default exists and the result is cheap to redo
- The run is unattended and nobody can answer; record the assumption and continue, or stop with a partial result

## Problem & Forces

Models fill gaps with plausible guesses and carry on. A guessed account or date then flows into tool calls, and the user finds out only after the work is done.
- **Helpfulness vs. Correctness:** Asking slows the user down; guessing produces confident work on the wrong target.
- **One Question vs. Interrogation:** A list of questions feels like a form; most requests need at most one.
- **Model Judgment vs. Rule:** The model is good at noticing ambiguity in language, but whether a field is required belongs to the task schema.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Extracts the task's slots from the request and conversation, marks each as `given`, `inferred`, or `missing`, and drafts one question for the most important gap.
- **Deterministic Code Enforces:** Holds the task schema with required slots and their safe defaults. If a required slot is missing, or an inferred slot drives an irreversible action, it returns the question instead of calling tools. It caps clarification turns and, when the cap is reached, proceeds only with explicit defaults or stops.

## Implementation Invariants

- Define required slots per task type in code; the model cannot mark a required slot optional.
- Ask one question at a time and offer concrete choices when the set is small.
- Never re-ask for a value already given in the conversation or available from a lookup the agent is allowed to run.
- Log the slot states and the question so ambiguous request types can be fixed in the product or the prompt.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Silent guessing | Tool call uses an inferred account or date the user never gave | Treat `inferred` as `missing` for slots that drive writes |
| Over-asking | Users get questions for values that have obvious defaults | Declare defaults in the schema and measure clarification rate per task type |
| Loop of questions | Agent keeps asking after vague answers | Cap clarification turns, then use stated defaults or hand off |

## Trade-offs

- **Latency / Cost:** One extra turn on ambiguous requests; saves the rework of wrong runs.
- **Complexity:** Low (a slot schema and a gate before tool execution).
- **Reliability / Security:** Fewer wrong-target actions; it complements, but does not replace, approval for risky actions.

## Verification Signals

- On a labeled set of complete and underspecified requests, measure the rate of needed questions asked, unneeded questions asked, and actions taken on a guessed required slot.

## References

- https://arxiv.org/abs/1907.06554
- https://arxiv.org/abs/2409.00557
