# Interrupt for Human Approval (`approval-interrupt`)

> **Role:** `hitl` | **Domain:** `hitl-ui` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Durable HITL Interrupt, Breakpoint Between Selection and Execution | **Requires:** none | **Pairs with:** durable-execution, idempotent-effects | **Conflicts with:** none

**Summary:** Durably pause execution between tool selection and tool invocation, surfacing exact side-effect previews for structured human approval.

**Use when:**
- An agent proposes irreversible, costly, external-facing, or policy-threshold mutations (writes, refunds, emails, deploys)
- Human approvals may take minutes or days without holding worker RAM or open HTTP streams

**Avoid when:**
- Pure read-only operations where approval friction destroys UX without reducing risk (`alarm fatigue`)
- Prompting for confirmation inside conversational text *after* the tool already executed

## Problem & Forces

Conversational "Are you sure?" prompts keep server workers blocked and break when users refresh, while rubber-stamp approvals cause trust exploitation (`OWASP ASI09`).
- **Safety vs. Friction Fatigue:** Gate only high-impact/threshold mutations; requiring approval for every read induces blind clicking.
- **Process Suspension vs. Stateless Scalability:** Pausing *between `tool_selected` and `tool_invoked`* and persisting `interrupt_id` releases all compute until the human responds.
- **Informed Consent vs. Opaque Tool Calls:** Humans need an exact preview of recipient, diff, cost, and reversibility (`Microsoft HAX` intentional friction).

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Emits a high-risk tool call with proposed arguments; does NOT assume approval occurred until resumed.
- **Deterministic Code Enforces:** Intercepts an authorized tool action before execution when it crosses the policy's approval threshold, checkpoints state ([backend contract](../contracts/runtime-backend.md)), emits `interrupt_emitted(interrupt_id, action_preview)` ([client contract](../contracts/runtime-ui.md)), and resumes idempotently only upon verified approval of the exact action.

## Implementation Invariants

- Always intercept **deterministically in harness code** before tool execution—never rely solely on prompt instructions asking the model to ask permission.
- Show clear side-effect preview (`action`, `target`, `amount/diff`, `reversible: false`) and enforce idempotency on the approval endpoint so double-clicks cannot trigger double execution.
- Reject actions that exceed hard policy limits. Approval only satisfies a confirmation requirement for an otherwise allowed action.
- Validate substantive edits and issue a new preview and interrupt before acting. Declines resolve the pending decision without invoking the tool.
- Record `approver_id`, `timestamp`, `original_args`, and `edited_args` for Tier 1/2 auditability.
- Set the gate by blast radius, not by tool name: auto-run reversible, low-value actions; require approval for irreversible, external, or over-threshold ones; forbid the rest. Widen autonomy only after measured approval rates on real traffic. Keep a kill switch that pauses all runs of an agent and revokes its pending interrupts.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Approval bypass via tool alias | Low-risk tool wrapper executes mutation without hitting gate | Classify side-effect risk on *every* tool handler in harness registry |
| Approval queue fatigue | Approvers accept most requests within seconds | Raise the threshold for low-risk actions, batch similar ones, and sample approved actions for review |
| Double-click / stale retry executes twice | Two `resume` POSTs run the approved write twice | Bind unique `interrupt_id` + single-use resolved state in DB transaction |

## Trade-offs

- **Latency / Cost:** Zero extra LLM tokens while waiting; human wait time handled cleanly offline.
- **Complexity:** Medium (checkpointing, typed interrupt payload, idempotent resume endpoint).
- **Reliability / Security:** Crucial safety gate against irreversible mistakes and indirect prompt injection.

## Verification Signals

- Integration test triggers protected tool -> confirms 0 executions before resume -> double-submits approve -> asserts exactly 1 execution.

## References

- https://docs.langchain.com/oss/python/langgraph/persistence
- https://raw.githubusercontent.com/ag-ui-protocol/ag-ui/main/docs/concepts/interrupts.mdx
- https://github.com/humanlayer/12-factor-agents
