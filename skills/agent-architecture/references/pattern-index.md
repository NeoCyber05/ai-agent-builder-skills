# Pattern & Anti-Pattern Index (`agent-architecture`)

Scan this index first and load only the 1–4 leaf cards relevant to your task.

## Design Patterns

| Pattern ID | Name | Role | Tier | Mode | Summary | Leaf File |
|---|---|---|---|---|---|---|
| `augmented-llm` | Augmented LLM | `control-flow` | `T0` | owned/full | Compose a single LLM call with tailored retrieval, typed tool schemas, and scoped memory before adding multi-step autonomy. | [augmented-llm.md](patterns/augmented-llm.md) |
| `parallelization` | Parallelization | `control-flow` | `T0` | owned/full | Run independent subtasks concurrently (sectioning) or sample multiple evaluators in parallel (voting) then aggregate deterministically. | [parallelization.md](patterns/parallelization.md) |
| `prompt-chaining` | Prompt Chaining | `control-flow` | `T0` | owned/full | Decompose a predictable task into sequential LLM steps separated by deterministic programmatic validation gates. | [prompt-chaining.md](patterns/prompt-chaining.md) |
| `state-machine-graph` | Explicit State Machine | `control-flow` | `T1` | owned/full | Model transitions, branching, retries, and pause points as an explicit typed state graph controlled by deterministic code. | [state-machine-graph.md](patterns/state-machine-graph.md) |
| `subagent-isolation` | Subagent Isolation | `context` | `T1` | owned/full | Offload heavy search or document-reading exploration to isolated child context windows that return only compact cited summaries. | [subagent-isolation.md](patterns/subagent-isolation.md) |
| `react-loop` | ReAct Loop | `execution` | `T0` | owned/full | Alternate model reasoning, typed tool execution, and environment observation inside a tightly bounded harness loop until completion. | [react-loop.md](patterns/react-loop.md) |
| `tiered-memory` | Tiered Memory | `memory` | `T1` | owned/full | Separate ephemeral turn context, per-thread checkpoints, and tenant-isolated long-term memory records with provenance and TTL. | [tiered-memory.md](patterns/tiered-memory.md) |
| `orchestrator-workers` | Orchestrator-Workers | `coordination` | `T1` | owned/full | Central orchestrator decomposes open tasks, dispatches independent subagents with isolated contexts, and synthesizes verified findings. | [orchestrator-workers.md](patterns/orchestrator-workers.md) |
| `multi-agent-topologies` | Multi-Agent Topologies | `coordination` | `T1` | owned/full | Choose orchestrator-workers, peer handoff, supervisor, debate, or blackboard by who owns control, and guard each in code. | [multi-agent-topologies.md](patterns/multi-agent-topologies.md) |
| `plan-and-execute` | Plan-and-Execute | `planning` | `T1` | owned/full | Explicitly separate multi-step plan creation from step execution, allowing bounded replanning when observations invalidate assumptions. | [plan-and-execute.md](patterns/plan-and-execute.md) |
| `evaluator-optimizer` | Evaluator-Optimizer Loop | `quality-refinement` | `T1` | owned/full | Pair a generator step with a separated rubric-driven evaluator (code or independent model) in a bounded revision loop. | [evaluator-optimizer.md](patterns/evaluator-optimizer.md) |
| `test-time-compute` | Test-Time Compute | `quality-refinement` | `T1` | owned/full | Spend extra model calls on hard requests by sampling several answers, checking them, and keeping the best, within a fixed budget. | [test-time-compute.md](patterns/test-time-compute.md) |
| `self-improvement-loop` | Self-Improvement Loop | `learning` | `T2` | owned/full | Turn past runs into proposed lessons, reusable skills, or prompt edits, and keep a change only after it passes held-out evals. | [self-improvement-loop.md](patterns/self-improvement-loop.md) |
| `agentic-search` | Hybrid Retrieval with Citations | `retrieval` | `T1` | owned/full | Retrieve knowledge dynamically using hybrid lexical-semantic search with reranking and enforce traceable source citations. | [agentic-search.md](patterns/agentic-search.md) |
| `intent-routing` | Intent Routing | `routing` | `T0` | owned/full | Classify incoming requests once to dispatch across specialized prompts, workflows, model tiers, or escalation paths. | [intent-routing.md](patterns/intent-routing.md) |
| `clarify-before-acting` | Clarify Before Acting | `hitl` | `T0` | owned/full | Before acting on an underspecified request, check which required inputs are missing and ask one targeted question instead of guessing. | [clarify-before-acting.md](patterns/clarify-before-acting.md) |
| `workflow-consolidation` | Task-Level Workflow Tools | `tool` | `T0` | consumed/full | Consolidate low-level API endpoints into task-aligned workflow tools returning concise, paginated, human-readable context. | [workflow-consolidation.md](patterns/workflow-consolidation.md) |
| `context-compaction` | Context Compaction | `context` | `T1` | consumed/summary_only | Prune stale raw tool outputs first and apply structured summarization near context limits while preserving pinned invariants. | summary only (`agent-harness-engineering`) |
| `approval-interrupt` | Interrupt for Human Approval | `hitl` | `T1` | consumed/summary_only | Durably pause execution between tool selection and tool invocation, surfacing exact side-effect previews for structured human approval. | summary only (`agent-harness-engineering`) |
| `bounded-fallback` | Execution Limits & Fallback | `reliability` | `T0` | consumed/full | Enforce hard step, time, token, and repetition caps in deterministic code and return partial safe results on exhaustion. | [bounded-fallback.md](patterns/bounded-fallback.md) |
| `durable-execution` | Durable Execution | `reliability` | `T1` | consumed/summary_only | Persist atomic step checkpoints or deterministic workflow histories so agents survive worker crashes and long human pauses cleanly. | summary only (`agent-harness-engineering`) |
| `decoupled-agent-harness` | Decoupled Agent Harness | `harness` | `T0` | consumed/summary_only | Separate deterministic harness orchestration, durable session logs, and isolated tool execution sandboxes around the model. | summary only (`agent-harness-engineering`) |
| `break-lethal-trifecta` | Breaking the Lethal Trifecta | `security` | `T1` | consumed/full | Audit and structurally sever at least one leg of the Lethal Trifecta: private data access, untrusted input exposure, and external egress. | [break-lethal-trifecta.md](patterns/break-lethal-trifecta.md) |
| `plan-then-execute-cfi` | Plan-Then-Execute (Locked Plan) | `security` | `T2` | consumed/full | Lock the allowed tool-call sequence from trusted user intent BEFORE ingesting untrusted data so external payloads cannot hijack control flow. | [plan-then-execute-cfi.md](patterns/plan-then-execute-cfi.md) |
| `computer-use` | Computer Use | `tool` | `T2` | consumed/summary_only | Let the model operate a screen through screenshots, clicks, and keystrokes inside a disposable sandbox when no API exists. | summary only (`agent-harness-engineering`) |
| `typed-tool-contracts` | Typed Tool Contracts | `tool` | `T0` | consumed/summary_only | Validate LLM tool inputs against strict schemas and inject auth, tenant, and infrastructure dependencies solely from runtime code. | summary only (`agent-harness-engineering`) |

## Anti-Patterns

| Anti-Pattern ID | Name | Severity | Fix Patterns | Leaf File |
|---|---|---|---|---|
| `unnecessary-agent` | Unnecessary Agent | `high` | `augmented-llm`, `prompt-chaining`, `intent-routing` | [unnecessary-agent.md](anti-patterns/unnecessary-agent.md) |
| `context-starved-subagents` | Context-Starved Subagents | `high` | `react-loop`, `orchestrator-workers`, `subagent-isolation`, `context-compaction` | [context-starved-subagents.md](anti-patterns/context-starved-subagents.md) |
| `lethal-trifecta` | Unmitigated Lethal Trifecta | `critical` | `break-lethal-trifecta`, `plan-then-execute-cfi`, `approval-interrupt`, `tool-authz-zero-trust` | [lethal-trifecta.md](anti-patterns/lethal-trifecta.md) |
| `raw-api-dump` | Raw API Wrappers as Tools | `medium` | `workflow-consolidation`, `typed-tool-contracts` | [raw-api-dump.md](anti-patterns/raw-api-dump.md) |
