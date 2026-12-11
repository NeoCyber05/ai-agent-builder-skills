# Decoupled Agent Harness (`decoupled-agent-harness`)

> **Role:** `harness` | **Domain:** `harness-runtime` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Control-Plane Harness, Session-Loop-Sandbox Separation | **Requires:** none | **Pairs with:** bounded-fallback, typed-tool-contracts, otel-agent-tracing | **Conflicts with:** none

**Summary:** Separate deterministic harness orchestration, durable session logs, and isolated tool execution sandboxes around the model.

**Use when:**
- Building or hardening any multi-turn tool-using agent beyond a trivial one-shot API call
- Separating model upgrades/prompts from durable runtime state, permission gates, and sandboxed code execution

**Avoid when:**
- Pure stateless structured output tasks with no tools or multi-step runtime lifecycle
- Rebuilding a bespoke framework when an established SDK/runtime already provides the required primitives cleanly

## Problem & Forces

Prompt engineering alone cannot enforce runtime invariants, handle process crashes, contain shell execution, or enforce authorization.
- **Model Agility vs. Runtime Stability:** Decoupling the harness lets you swap models without rewriting state storage, retries, or permission enforcement.
- **Safety Isolation vs. Developer Speed:** Executing code or file tools inside a sandboxed boundary adds setup overhead while preventing RCE (`ASI05`).
- **Build vs. Reuse:** Custom minimal loops work great for simple Tier 0/1 flows; complex distributed graphs justify Temporal or LangGraph.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Receives `TurnInput`, proposes text or structured tool calls (`contracts/agent-harness.md`).
- **Deterministic Code Enforces:** Manages three cleanly separated layers: (1) **Loop Harness** (context assembly, budgets, validation, permissions), (2) **Append-Only Session Store** (`thread_id`, checkpoints), and (3) **Sandboxed Tool Executor** (timeouts, isolation, redaction).

## Implementation Invariants

- Never trust model prose to respect step caps, cost budgets, permission scopes, or sandbox boundaries—enforce every check in harness code.
- Handle every provider `stop_reason` / `finish_reason` explicitly (especially `max_tokens` and `refusal`) so the loop never sends malformed turns.
- Keep shell/code execution inside network- and filesystem-scoped containers/sandboxes for Tier 1/2 workloads.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Missing `max_tokens` branch | Truncated tool call sends empty `tool_results` -> API 400 error | Explicitly branch on every non-tool-use `stop_reason` |
| Framework-coupled intelligence | Domain logic tied to ephemeral vendor chat arrays | Use canonical `contracts/agent-harness.md` boundary |

## Trade-offs

- **Latency / Cost:** Near-zero CPU overhead for harness code; sandbox cold-starts add sub-second startup when isolated.
- **Complexity:** Medium; pays back immediately during debugging, audits, and framework migrations.
- **Reliability / Security:** Foundational layer for production reliability and Least Agency (`OWASP ASI`).

## Verification Signals

- Harness unit + failure-injection suite verifies step caps, `max_tokens` handling, unauthorized tool rejection, and clean error serialization.

## References

- https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
- https://openai.github.io/openai-agents-python/
