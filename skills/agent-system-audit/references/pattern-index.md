# Pattern & Anti-Pattern Index (`agent-system-audit`)

Scan this index first and load only the 1–4 leaf cards relevant to your task.

## Design Patterns

| Pattern ID | Name | Role | Tier | Mode | Summary | Leaf File |
|---|---|---|---|---|---|---|
| `context-compaction` | Context Compaction & Tool-Result Clearing | `context` | `T1` | consumed/summary_only | Prune stale raw tool outputs first and apply structured summarization near context limits while preserving pinned invariants. | summary only (`agent-harness-engineering`) |
| `multi-grader-eval-harness` | Multi-Grader Evaluation & Reliability Suite (pass@k / pass^k) | `evaluation` | `T1` | consumed/summary_only | Combine code, calibrated cross-family LLM, and human graders across outcome and trajectory, tracking pass@k and pass^k. | summary only (`agent-evaluation`) |
| `approval-interrupt` | Interrupt-Driven Approval Gate | `hitl` | `T1` | consumed/full | Durably pause execution between tool selection and tool invocation, surfacing exact side-effect previews for structured human approval. | [approval-interrupt.md](patterns/approval-interrupt.md) |
| `orchestrator-workers` | Orchestrator-Workers | `coordination` | `T1` | consumed/summary_only | Central orchestrator decomposes open tasks, dispatches independent subagents with isolated contexts, and synthesizes verified findings. | summary only (`agent-architecture`) |
| `multi-agent-topologies` | Multi-Agent Topology Selection | `coordination` | `T1` | consumed/summary_only | Choose orchestrator-workers, peer handoff, supervisor, debate, or blackboard by who owns control, and guard each in code. | summary only (`agent-architecture`) |
| `otel-agent-tracing` | OpenTelemetry GenAI Span Tracing & Failure Tagging | `observability` | `T1` | consumed/full | Emit hierarchical OpenTelemetry GenAI spans across plans, model calls, tools, and subagents with PII-safe opt-in payloads and failure tags. | [otel-agent-tracing.md](patterns/otel-agent-tracing.md) |
| `bounded-fallback` | Bounded Execution, Circuit Breakers & Graceful Degradation | `reliability` | `T0` | consumed/full | Enforce hard step, time, token, and repetition caps in deterministic code and return partial safe results on exhaustion. | [bounded-fallback.md](patterns/bounded-fallback.md) |
| `durable-execution` | Durable Execution & Super-Step Checkpointing | `reliability` | `T1` | consumed/full | Persist atomic step checkpoints or deterministic workflow histories so agents survive worker crashes and long human pauses cleanly. | [durable-execution.md](patterns/durable-execution.md) |
| `idempotent-effects` | Idempotent Side Effects & Compensating Rollback | `reliability` | `T1` | consumed/full | Attach deterministic idempotency keys to write tools and define compensating actions so retries or crashes never duplicate mutations. | [idempotent-effects.md](patterns/idempotent-effects.md) |
| `decoupled-agent-harness` | Decoupled Agent Harness | `harness` | `T0` | consumed/full | Separate deterministic harness orchestration, durable session logs, and isolated tool execution sandboxes around the model. | [decoupled-agent-harness.md](patterns/decoupled-agent-harness.md) |
| `break-lethal-trifecta` | Lethal Trifecta Mitigation & Least Agency | `security` | `T1` | consumed/full | Audit and structurally sever at least one leg of the Lethal Trifecta: private data access, untrusted input exposure, and external egress. | [break-lethal-trifecta.md](patterns/break-lethal-trifecta.md) |
| `plan-then-execute-cfi` | Plan-Then-Execute (Control Flow Integrity) | `security` | `T2` | consumed/full | Lock the allowed tool-call sequence from trusted user intent BEFORE ingesting untrusted data so external payloads cannot hijack control flow. | [plan-then-execute-cfi.md](patterns/plan-then-execute-cfi.md) |
| `tool-authz-zero-trust` | Zero-Trust Tool AuthZ, Server Bounds & Sandboxing | `security` | `T1` | consumed/full | Enforce scoped OAuth 2.1 tokens, server-side policy bounds, SSRF guards, pinned MCP manifests, and isolated sandboxes in code. | [tool-authz-zero-trust.md](patterns/tool-authz-zero-trust.md) |
| `delegated-identity` | Delegated Agent Identity | `security` | `T1` | consumed/summary_only | Exchange per-call, single-audience tokens that name both the user and the agent, with consent, revocation, and dual-identity logs. | summary only (`agent-harness-engineering`) |
| `io-guardrails` | Input and Output Guardrails | `security` | `T1` | consumed/summary_only | Layer input, PII, untrusted-content, and output checks whose decisions policy code owns, separate from authorization. | summary only (`agent-harness-engineering`) |
| `typed-tool-contracts` | Schema-Validated Tool Contracts & Runtime DI | `tool` | `T0` | consumed/summary_only | Validate LLM tool inputs against strict schemas and inject auth, tenant, and infrastructure dependencies solely from runtime code. | summary only (`agent-harness-engineering`) |
| `workflow-consolidation` | Coarse-Grained Workflow Tools & Token-Efficient IO | `tool` | `T0` | consumed/summary_only | Consolidate low-level API endpoints into task-aligned workflow tools returning concise, paginated, human-readable context. | summary only (`agent-harness-engineering`) |

## Anti-Patterns

| Anti-Pattern ID | Name | Severity | Fix Patterns | Leaf File |
|---|---|---|---|---|
| `unnecessary-agent` | Unnecessary Autonomous Agent | `high` | `augmented-llm`, `prompt-chaining`, `intent-routing` | [unnecessary-agent.md](anti-patterns/unnecessary-agent.md) |
| `mock-only-happy-path` | Mock-Only Happy-Path Evals & Uncalibrated Judges | `high` | `multi-grader-eval-harness`, `otel-agent-tracing` | [mock-only-happy-path.md](anti-patterns/mock-only-happy-path.md) |
| `context-starved-subagents` | Context-Starved Multi-Agent Decomposition | `high` | `react-loop`, `orchestrator-workers`, `subagent-isolation`, `context-compaction` | [context-starved-subagents.md](anti-patterns/context-starved-subagents.md) |
| `unbounded-loop` | Unbounded Loop & Missing Halt Semantics | `critical` | `bounded-fallback`, `error-compaction`, `state-machine-graph` | [unbounded-loop.md](anti-patterns/unbounded-loop.md) |
| `lethal-trifecta` | Unmitigated Lethal Trifecta | `critical` | `break-lethal-trifecta`, `plan-then-execute-cfi`, `approval-interrupt`, `tool-authz-zero-trust` | [lethal-trifecta.md](anti-patterns/lethal-trifecta.md) |
| `prompt-only-guardrails` | Prompt-Only Authorization & Policy Limits | `critical` | `tool-authz-zero-trust`, `typed-tool-contracts`, `approval-interrupt` | [prompt-only-guardrails.md](anti-patterns/prompt-only-guardrails.md) |
| `raw-api-dump` | Raw Micro-API Wrapping & Unbounded Tool Dumps | `medium` | `workflow-consolidation`, `typed-tool-contracts` | [raw-api-dump.md](anti-patterns/raw-api-dump.md) |
| `cot-as-status` | Hidden CoT Spoofing & Ephemeral Approval UI | `high` | `otel-agent-tracing`, `approval-interrupt` | [cot-as-status.md](anti-patterns/cot-as-status.md) |
