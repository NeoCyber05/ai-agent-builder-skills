# Compact Errors into Context (`error-compaction`)

> **Role:** `context` | **Domain:** `context-memory` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Actionable Error Formatting, Self-Healing Observation Conditioning | **Requires:** none | **Pairs with:** react-loop, bounded-fallback | **Conflicts with:** none

**Summary:** Normalize raw stack traces and validation failures into concise, actionable error summaries so the model can self-correct without bloating context.

**Use when:**
- Any tool-calling agent executes code, DB queries, shell commands, or strict JSON Schema tools
- Raw exceptions risk leaking secrets or wasting thousands of context tokens

**Avoid when:**
- Security policy explicitly forbids returning internal failure diagnostics (e.g., auth denials must stay opaque)
- The loop has already hit consecutive identical failure caps (escalate instead of retrying)

## Problem & Forces

Crashing the whole agent run on one bad tool parameter wastes progress, whereas dumping huge raw stack traces pollutes context and leaks credentials.
- **Self-Recovery vs. Infinite Error Loops:** Feeding clear hints enables recovery on the next turn; repeating blind retries burns budget.
- **Diagnostic Signal vs. Context & Secret Hygiene:** Models need the exact field or syntax failure, not 150 lines of framework internals or env secrets.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Reads compact error summary (`error_code`, `invalid_field`, `expected_format`, `retryable`) and adjusts parameters or strategy.
- **Deterministic Code Enforces:** Catches tool/validation exceptions cleanly, redacts credentials/tokens, compresses tracebacks to <= 500–1,000 chars with actionable schema feedback, increments consecutive-failure counter, and trips circuit breaker after `N` repeats.

## Implementation Invariants

- Never expose secrets, raw connection strings, or authorization tokens in tool error observations.
- Distinguish `retryable_validation_error` (bad arg format) from `non_retryable_permission_or_infra_error`.
- Pair with a consecutive-error counter (`max_consecutive_errors <= 3`) so the model cannot spin indefinitely.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Uncaught exception kills run | Single bad enum arg aborts entire multi-step workflow | Catch & serialize typed tool errors back as observation |
| Secret leakage in stack trace | Traceback echoes API key into LLM context | Scrub env secrets & cap error message length deterministically |

## Trade-offs

- **Latency / Cost:** Saves massive context tokens; adds 1 recovery turn when fixable.
- **Complexity:** Very low (one wrapper around tool execution).
- **Reliability / Security:** Essential defense against crash loops and credential leakage.

## Verification Signals

- Unit test confirms malformed tool arguments return concise field-level hint without secrets and trigger circuit breaker after consecutive cap.

## References

- https://github.com/humanlayer/12-factor-agents
- https://www.anthropic.com/research/writing-effective-tools
