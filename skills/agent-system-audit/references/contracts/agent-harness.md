# Conceptual Contract: Agent <-> Harness

Defines the turn-level boundary between **Agent Intelligence** (probabilistic model policy) and the **Agent Harness** (deterministic execution control plane).

## Core Principle

> **The model proposes; the harness validates, authorizes, bounds, executes, and records.**

## Typed Boundary Objects

1. **`TurnInput` (Harness -> Model):**
   - `system_instructions`: immutable base policy + active role constraints
   - `conversation_state`: compacted message/event window within `context_budget_tokens`
   - `tool_definitions`: strict JSON Schemas for tools currently permitted in this state/step (never expose unauthorized tools)
   - `budget_remaining`: `{ steps_left, tokens_left, wall_ms_left, usd_left }`
2. **`ModelProposal` (Model -> Harness):**
   - `kind`: `final_response | tool_calls | handoff_request | ask_human`
   - `tool_calls`: `[{ call_id, tool_name, raw_args }]`
   - `structured_output`: optional schema-constrained payload
3. **`HarnessDecision` (Deterministic Evaluation inside Harness):**
   - Schema validation (`json_schema` / Pydantic / Zod) on `raw_args`
   - Authorization & policy check (`allow | deny | require_human_approval`)
   - Budget & loop-repetition guard (`step_count < max_steps`, duplicate-call detector)
4. **`BoundedObservation` (Harness -> Model):**
   - `call_id`, `status`: `ok | validation_error | denied | timeout | execution_error`
   - `content`: concise semantic output truncated to `max_tool_output_tokens` with continuation hint if truncated
   - `error_summary`: compact actionable remediation message (never raw 200-line stack traces)

## Non-Negotiable Invariants

- **Never mutate external state purely on a `ModelProposal`** without passing `HarnessDecision`.
- **Handle all terminal `stop_reason` / `finish_reason` variants cleanly** (e.g., `max_tokens` or `content_filter` must NOT emit empty `tool_result` turns or crash the loop).
- **Separate `tool_selected` from `tool_invoked`** so pause, cancellation, and HITL approval can interpose cleanly before side effects execute.
