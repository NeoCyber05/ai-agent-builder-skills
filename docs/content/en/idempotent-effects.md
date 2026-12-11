# Idempotent Side Effects & Compensating Rollback (`idempotent-effects`)

> **Role:** `reliability` | **Domain:** `harness-runtime` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Idempotency Keys, Safe Tool Retries, Compensating Transactions | **Requires:** none | **Pairs with:** durable-execution, typed-tool-contracts | **Conflicts with:** none

**Summary:** Attach deterministic idempotency keys to write tools and define compensating actions so retries or crashes never duplicate mutations.

**Use when:**
- Any agent tool mutates external systems (payments, emails, tickets, DB inserts, deployments)
- Combining retries, durable execution crash-recovery, or human resumption

**Avoid when:**
- Pure read-only lookup tools (`GET`, `SELECT`, search) that have no external side effects

## Problem & Forces

In agent systems, retries happen at three layers: HTTP/network transport, durable worker crash recovery, and the LLM itself re-calling a tool whose response timed out.
- **Retry Safety vs. Side-Effect Duplication:** Blindly retrying non-idempotent mutations corrupts external state.
- **Harness-Owned Keys vs. LLM-Generated Keys:** LLMs generate non-deterministic keys or invent new UUIDs on retry—keys MUST come deterministically from runtime state.
- **Irreversible Actions vs. Saga Compensation:** Emails or external webhooks cannot be rolled back automatically; they require gating (`approval-interrupt`) or explicit compensating tools.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Requests the business mutation without supplying internal idempotency keys.
- **Deterministic Code Enforces:** Synthesizes `idempotency_key = hash(thread_id, step_seq, tool_call_id)` (or business natural key like `refund:{order_id}`), persists execution ledger / forwards key to downstream API, and returns cached outcome on duplicate replay.

## Implementation Invariants

- Compute idempotency keys deterministically inside the harness—never let the LLM author or regenerate them.
- Classify every tool explicitly in its contract (`read_only | write_reversible | irreversible_external`).
- For multi-step writes that fail mid-way, register explicit compensating handlers (e.g., `release_reservation`) or elevate irreversible calls behind HITL approval.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| LLM retries timed-out write with slightly altered wording | Downstream creates 2 records because call ID changed | Derive key from business natural entity (`ticket:{incident_id}`) + unique constraint |
| Missing dedup store on local handler | Downstream API lacks native `Idempotency-Key` support | Wrap handler with local `tool_idempotency_ledger` table in same DB transaction |

## Trade-offs

- **Latency / Cost:** Minimal local DB lookup or header pass-through.
- **Complexity:** Low-to-medium; requires classifying write tools and storing dedup keys.
- **Reliability / Security:** Non-negotiable companion to durable execution and retries.

## Verification Signals

- Replay test fires the identical step twice after simulated network drop and asserts exactly 1 downstream write occurred.

## References

- https://docs.temporal.io/
- https://stripe.com/docs/api/idempotent_requests
