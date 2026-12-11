# Pattern & Anti-Pattern Index (`agent-harness-engineering`)

Scan this index first and load only the 1–4 leaf cards relevant to your task.

## Design Patterns

| Pattern ID | Name | Role | Tier | Mode | Summary | Leaf File |
|---|---|---|---|---|---|---|
| `latency-and-prompt-caching` | Latency Budgets and Prompt Caching | `runtime` | `T0` | owned/full | Diagnose the critical path, stabilize eligible prefixes, and measure cache reuse and tail latency. | [latency-and-prompt-caching.md](patterns/latency-and-prompt-caching.md) |
| `context-compaction` | Context Compaction & Tool-Result Clearing | `context` | `T1` | owned/full | Prune stale raw tool outputs first and apply structured summarization near context limits while preserving pinned invariants. | [context-compaction.md](patterns/context-compaction.md) |
| `error-compaction` | Compact Errors into Context | `context` | `T0` | owned/full | Normalize raw stack traces and validation failures into concise, actionable error summaries so the model can self-correct without bloating context. | [error-compaction.md](patterns/error-compaction.md) |
| `approval-interrupt` | Interrupt-Driven Approval Gate | `hitl` | `T1` | owned/full | Durably pause execution between tool selection and tool invocation, surfacing exact side-effect previews for structured human approval. | [approval-interrupt.md](patterns/approval-interrupt.md) |
| `otel-agent-tracing` | OpenTelemetry GenAI Span Tracing & Failure Tagging | `observability` | `T1` | owned/full | Emit hierarchical OpenTelemetry GenAI spans across plans, model calls, tools, and subagents with PII-safe opt-in payloads and failure tags. | [otel-agent-tracing.md](patterns/otel-agent-tracing.md) |
| `bounded-fallback` | Bounded Execution, Circuit Breakers & Graceful Degradation | `reliability` | `T0` | owned/full | Enforce hard step, time, token, and repetition caps in deterministic code and return partial safe results on exhaustion. | [bounded-fallback.md](patterns/bounded-fallback.md) |
| `durable-execution` | Durable Execution & Super-Step Checkpointing | `reliability` | `T1` | owned/full | Persist atomic step checkpoints or deterministic workflow histories so agents survive worker crashes and long human pauses cleanly. | [durable-execution.md](patterns/durable-execution.md) |
| `background-runs` | Scheduled, Event-Driven, and Background Runs | `runtime` | `T1` | owned/full | Deduplicate triggers, recover expired leases, detect silent job failure, and filter events before proactive action. | [background-runs.md](patterns/background-runs.md) |
| `idempotent-effects` | Idempotent Side Effects & Compensating Rollback | `reliability` | `T1` | owned/full | Attach deterministic idempotency keys to write tools and define compensating actions so retries or crashes never duplicate mutations. | [idempotent-effects.md](patterns/idempotent-effects.md) |
| `decoupled-agent-harness` | Decoupled Agent Harness | `harness` | `T0` | owned/full | Separate deterministic harness orchestration, durable session logs, and isolated tool execution sandboxes around the model. | [decoupled-agent-harness.md](patterns/decoupled-agent-harness.md) |
| `break-lethal-trifecta` | Lethal Trifecta Mitigation & Least Agency | `security` | `T1` | owned/full | Audit and structurally sever at least one leg of the Lethal Trifecta: private data access, untrusted input exposure, and external egress. | [break-lethal-trifecta.md](patterns/break-lethal-trifecta.md) |
| `plan-then-execute-cfi` | Plan-Then-Execute (Control Flow Integrity) | `security` | `T2` | owned/full | Lock the allowed tool-call sequence from trusted user intent BEFORE ingesting untrusted data so external payloads cannot hijack control flow. | [plan-then-execute-cfi.md](patterns/plan-then-execute-cfi.md) |
| `tool-authz-zero-trust` | Zero-Trust Tool AuthZ, Server Bounds & Sandboxing | `security` | `T1` | owned/full | Enforce scoped OAuth 2.1 tokens, server-side policy bounds, SSRF guards, pinned MCP manifests, and isolated sandboxes in code. | [tool-authz-zero-trust.md](patterns/tool-authz-zero-trust.md) |
| `delegated-identity` | Delegated Agent Identity | `security` | `T1` | owned/full | Exchange per-call, single-audience tokens that name both the user and the agent, with consent, revocation, and dual-identity logs. | [delegated-identity.md](patterns/delegated-identity.md) |
| `io-guardrails` | Input and Output Guardrails | `security` | `T1` | owned/full | Layer input, PII, untrusted-content, and output checks whose decisions policy code owns, separate from authorization. | [io-guardrails.md](patterns/io-guardrails.md) |
| `protocol-interop-mcp` | Standardized Protocol Interop (MCP & A2A) | `tool` | `T1` | owned/full | Connect external tools via MCP and cross-system agents via A2A using explicit namespacing, pinned versions, and lazy discovery. | [protocol-interop-mcp.md](patterns/protocol-interop-mcp.md) |
| `typed-tool-contracts` | Schema-Validated Tool Contracts & Runtime DI | `tool` | `T0` | owned/full | Validate LLM tool inputs against strict schemas and inject auth, tenant, and infrastructure dependencies solely from runtime code. | [typed-tool-contracts.md](patterns/typed-tool-contracts.md) |
| `progressive-tool-authoring` | Progressive Disclosure for Tool Authoring | `tool` | `T0` | owned/full | Write catalog summaries, tool descriptions, targeted schemas, and compact results for eager or on-demand loading. | [progressive-tool-authoring.md](patterns/progressive-tool-authoring.md) |
| `code-as-action` | Code as Action (Programmatic Tool Calling) | `tool` | `T1` | owned/full | Let the model write a sandboxed program that calls tools through the authorized bridge and returns only final results. | [code-as-action.md](patterns/code-as-action.md) |
| `state-machine-graph` | Explicit State-Machine Control Flow | `control-flow` | `T1` | consumed/summary_only | Model transitions, branching, retries, and pause points as an explicit typed state graph controlled by deterministic code. | summary only (`agent-architecture`) |
| `react-loop` | ReAct (Reason-Act-Observe Loop) | `execution` | `T0` | consumed/summary_only | Alternate model reasoning, typed tool execution, and environment observation inside a tightly bounded harness loop until completion. | summary only (`agent-architecture`) |
| `tiered-memory` | Tiered Memory & External Structured Notes | `memory` | `T1` | consumed/summary_only | Separate ephemeral turn context, per-thread checkpoints, and tenant-isolated long-term memory records with provenance and TTL. | summary only (`agent-architecture`) |
| `workflow-consolidation` | Coarse-Grained Workflow Tools & Token-Efficient IO | `tool` | `T0` | owned/full | Consolidate low-level API endpoints into task-aligned workflow tools returning concise, paginated, human-readable context. | [workflow-consolidation.md](patterns/workflow-consolidation.md) |

## Anti-Patterns

| Anti-Pattern ID | Name | Severity | Fix Patterns | Leaf File |
|---|---|---|---|---|
| `unbounded-loop` | Unbounded Loop & Missing Halt Semantics | `critical` | `bounded-fallback`, `error-compaction`, `state-machine-graph` | [unbounded-loop.md](anti-patterns/unbounded-loop.md) |
| `lethal-trifecta` | Unmitigated Lethal Trifecta | `critical` | `break-lethal-trifecta`, `plan-then-execute-cfi`, `approval-interrupt`, `tool-authz-zero-trust` | [lethal-trifecta.md](anti-patterns/lethal-trifecta.md) |
| `prompt-only-guardrails` | Prompt-Only Authorization & Policy Limits | `critical` | `tool-authz-zero-trust`, `typed-tool-contracts`, `approval-interrupt` | [prompt-only-guardrails.md](anti-patterns/prompt-only-guardrails.md) |
| `raw-api-dump` | Raw Micro-API Wrapping & Unbounded Tool Dumps | `medium` | `workflow-consolidation`, `typed-tool-contracts` | [raw-api-dump.md](anti-patterns/raw-api-dump.md) |
| `cot-as-status` | Hidden CoT Spoofing & Ephemeral Approval UI | `high` | `otel-agent-tracing`, `approval-interrupt` | [cot-as-status.md](anti-patterns/cot-as-status.md) |
