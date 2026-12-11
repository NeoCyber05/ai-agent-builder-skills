# Durable Execution & Super-Step Checkpointing (`durable-execution`)

> **Role:** `reliability` | **Domain:** `harness-runtime` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Checkpointed Execution, Crash-Safe Agent Persistence, Replayable Workflow | **Requires:** idempotent-effects | **Pairs with:** approval-interrupt, state-machine-graph | **Conflicts with:** none

**Summary:** Persist atomic step checkpoints or deterministic workflow histories so agents survive worker crashes and long human pauses cleanly.

**Use when:**
- Tasks span multiple turns/minutes or suspend indefinitely awaiting human approval (`awaiting_human`)
- Container restarts or worker timeouts must resume from the last completed step without re-running costly LLM/write steps

**Avoid when:**
- Fast single-request stateless endpoints (< 15s) where full-request retry is safe and trivial
- Tier 0 local scripts where a persistent checkpoint database adds needless setup

## Problem & Forces

Agents mix slow external LLM calls, stateful tool mutations, and multi-minute/multi-day human pauses—keeping that state in process RAM guarantees data loss on deploy or crash.
- **Fault Tolerance vs. Infrastructure Weight:** Lightweight DB super-step checkpoints (Postgres/SQLite) cover most apps; Temporal adds distributed replay for multi-day/critical workflows.
- **Replay Safety vs. Side Effects:** Resuming a crashed step without idempotency keys causes duplicate payments or emails (`requires: idempotent-effects`).
- **Cancellation Responsiveness vs. Durability:** Pending runs paused on disk must check cancellation state cleanly before resuming.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Generates step outputs and tool proposals unaware of worker process restarts.
- **Deterministic Code Enforces:** Assigns monotonic `step_seq` per `thread_id`, commits `SessionCheckpoint` atomically to durable storage after each LLM turn or tool step, checks `cancel_requested_at` before advancing, and restores exact state on resume (`contracts/runtime-backend.md`).

## Implementation Invariants

- Never keep active multi-step agent state or pending human interrupts solely in in-memory variables (`dict`/`Map`).
- Commit checkpoint *before* surfacing an `awaiting_human` interrupt, and verify `pending_interrupt_id` atomically on resume.
- Separate deterministic workflow state from non-deterministic LLM/tool activities so replay never duplicates side effects.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Re-executing completed write step on crash recovery | Customer receives duplicate charge or email after restart | Commit `step_seq` atomically with `idempotent-effects` |
| Race between double resume / late cancel | Concurrent HTTP calls resume the same interrupted run twice | Optimistic lock / unique constraint on `(thread_id, interrupt_id, resolved_at)` |

## Trade-offs

- **Latency / Cost:** Small DB write (~2–10ms) per super-step; avoids repeating expensive LLM turns on transient faults.
- **Complexity:** Medium (checkpoint schema, serialization versioning, resume locking).
- **Reliability / Security:** Essential for Tier 1/2 long-running and HITL systems.

## Verification Signals

- Integration test kills worker mid-run between step 2 and step 3, restarts worker, and verifies step 3 completes without re-executing steps 1–2.

## References

- https://docs.langchain.com/oss/python/langgraph/persistence
- https://docs.temporal.io/
