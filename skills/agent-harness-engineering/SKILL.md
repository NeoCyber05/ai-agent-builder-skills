---
name: agent-harness-engineering
description: >-
  Build or debug AI agent runtimes and the tools they expose to models. Use for tool descriptions, schemas, on-demand tool discovery, authorization, guardrails, code-mode tool calls, bounded loops, scheduled jobs, approvals, compaction, caching, or tracing.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# Agent Harness Engineering

The model proposes actions. Application code validates, authorizes, bounds, executes, and records them. Inspect the existing loop, provider adapter, and touched boundary before choosing a change. Preserve caller contracts unless the requested fix requires changing them.

## Read for the affected boundary

| Change | Resource |
|---|---|
| Loop termination, retry, timeout, budget, or repeated calls | [Bounded fallback](references/patterns/bounded-fallback.md) |
| Durable run state, pause/resume, or cancellation | [Runtime lifecycle](references/contracts/runtime-backend.md) |
| Scheduled or event-driven work, duplicate triggers, silent job failure, or worker lease recovery | [Background runs](references/patterns/background-runs.md) |
| External write recovery after a timeout or crash | [Idempotent effects](references/patterns/idempotent-effects.md) |
| Write or simplify tool descriptions, schemas, and discovery | [Progressive disclosure for tool authoring](references/patterns/progressive-tool-authoring.md) or [workflow consolidation](references/patterns/workflow-consolidation.md) |
| Tool schemas, approval, or external discovery | [Tool contract](references/contracts/harness-tools.md), [approval interrupts](references/patterns/approval-interrupt.md), or [MCP integration](references/patterns/protocol-interop-mcp.md) |
| Many chained calls or large intermediate results | [Code as action](references/patterns/code-as-action.md) |
| Driving a GUI or browser that has no API | [Computer use](references/patterns/computer-use.md) |
| Acting for a signed-in user, agent credentials, or consent | [Delegated identity](references/patterns/delegated-identity.md) |
| Content policy, PII redaction, or output screening | [Input and output guardrails](references/patterns/io-guardrails.md) |
| History grows too large or loses required state | [Context compaction](references/patterns/context-compaction.md) |
| Session checkpoints, long-term memory writes, or tenant-scoped retrieval | [Memory contract](references/contracts/runtime-memory.md) |
| Latency, token spend, or cache misses | [Latency and prompt caching](references/patterns/latency-and-prompt-caching.md) |
| Trace instrumentation or client event publication | [Observability contract](references/contracts/runtime-obs-eval.md) or [UI event contract](references/contracts/runtime-ui.md) |

Use the [pattern index](references/pattern-index.md) for other cases and the [glossary](references/glossary.md) when sources name one concept differently. Read [tier guidance](references/standards/production-tiers.md) when choosing production controls or the [framework comparison](references/integrations/custom-runtime.md) when choosing runtime ownership. Verify framework calls against the version the project actually uses.

## Implement and verify

- Enforce limits and identity outside model prompts. Handle provider terminal reasons explicitly so truncation, refusal, and timeout preserve valid runtime state.
- Authorize before dispatch. For gated mutations, pause before invocation and bind the decision to the current action. Check cancellation again before dispatch. Preserve the effective permission boundary across retries and resume.
- Make writes recoverable when the outcome is uncertain. A retry or replay needs the original operation identity and a way to reconcile a committed effect.
- Keep logs and model-visible errors free of credentials and unnecessary user data.
- Run a check that reproduces the affected failure in a controlled environment and verify the changed boundary. For checkpointing, approval, or cancellation, include a crash, stale decision, duplicate request, or cancel race as applicable. Report which behavior ran and which depends on an untested service.
