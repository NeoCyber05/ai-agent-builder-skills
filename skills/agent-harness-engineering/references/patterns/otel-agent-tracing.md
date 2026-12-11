# OpenTelemetry GenAI Span Tracing & Failure Tagging (`otel-agent-tracing`)

> **Role:** `observability` | **Domain:** `eval-observability` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** OTel Agent Telemetry, Distributed Agent Trace Correlation, MAST Failure Tagging | **Requires:** none | **Pairs with:** multi-grader-eval-harness, decoupled-agent-harness | **Conflicts with:** none

**Summary:** Emit hierarchical OpenTelemetry GenAI spans across plans, model calls, tools, and subagents with PII-safe opt-in payloads and failure tags.

**Use when:**
- Debugging multi-step latency/cost bottlenecks, subagent fan-out, or production agent failures
- Connecting runtime telemetry directly to regression dataset creation (`contracts/runtime-obs-eval.md`)

**Avoid when:**
- Logging raw unredacted customer PII or credentials directly into public telemetry backends

## Problem & Forces

Agent runs fan out across multiple LLM calls, tools, retries, and child subagents; flat text logs cannot reconstruct causality, token cost attribution, or silent failure modes.
- **Full Diagnostics vs. Privacy Compliance:** Capturing prompts/tool payloads helps debugging yet leaks PII/secrets unless gated opt-in and scrubbed.
- **Standard Interoperability vs. Vendor Lock-In:** Emitting OpenTelemetry GenAI semantic conventions works across LangSmith, Datadog, Grafana, Jaeger, and custom pipelines.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Operates normally without manually formatting trace IDs.
- **Deterministic Code Enforces:** Wraps every run, planning step, model inference, tool call, and child subagent in nested spans (`invoke_agent -> [plan, chat, execute_tool, child invoke_agent]`), propagates `trace_id` + `thread_id` + `subagent_run_id`, records token/USD/cache-hit metrics, and attaches standardized termination/failure codes.

## Implementation Invariants

- Propagate `traceparent`, `thread_id`, `run_id`, and `subagent_run_id` across async queues and subagent boundaries.
- Keep message content capture (`gen_ai.input.messages`, `gen_ai.output.messages`) **opt-in / PII-scrubbed** by default in production (`contracts/runtime-obs-eval.md`).
- Record explicit terminal tags (`end_turn`, `max_steps_reached`, `timeout`, `loop_detected`, `approval_denied`, `policy_tripwire`) plus token & prompt-cache hit ratios per span.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Orphaned subagent spans | Cannot attribute 80% of run tokens to specific child worker | Propagate OTel context explicitly across `asyncio` tasks / queues |
| Unredacted secret/PII logging | Tool args dump bearer tokens or SSNs into trace SaaS | Default-off payload logging + deterministic redaction filter on span attributes |

## Trade-offs

- **Latency / Cost:** Sub-millisecond async span export overhead; saves massive troubleshooting hours and token waste.
- **Complexity:** Low (standard OTel instrumentation wrapper around harness boundaries).
- **Reliability / Security:** Enables data-driven optimization, incident replay, and compliance auditing.

## Verification Signals

- Sample run produces a single connected trace tree showing root `invoke_agent`, child `chat` + `execute_tool` spans, cached token counts, and zero raw secrets.

## References

- https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/index.md
- https://arxiv.org/html/2503.13657v3
