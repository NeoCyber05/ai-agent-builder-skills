# Pattern & Anti-Pattern Index (`agent-evaluation`)

Scan this index first and load only the 1–4 leaf cards relevant to your task.

## Design Patterns

| Pattern ID | Name | Role | Tier | Mode | Summary | Leaf File |
|---|---|---|---|---|---|---|
| `performance-regression` | Performance Regression Checks | `evaluation` | `T0` | owned/full | Compare latency, cost, cache, and quality with fixed cases and explicit measurement boundaries. | [performance-regression.md](patterns/performance-regression.md) |
| `multi-grader-eval-harness` | Multi-Grader Eval Harness | `evaluation` | `T1` | owned/full | Combine code, calibrated cross-family LLM, and human graders across outcome and trajectory, tracking pass@k and pass^k. | [multi-grader-eval-harness.md](patterns/multi-grader-eval-harness.md) |
| `judge-calibration` | LLM Judge Calibration | `evaluation` | `T1` | owned/full | Check agreement, ordering bias, and critical false passes before using model scores as a gate. | [judge-calibration.md](patterns/judge-calibration.md) |
| `incident-regression` | Regression Cases from Incidents | `evaluation` | `T0` | owned/full | Turn observed failures into minimal, repeatable regression fixtures with negative controls. | [incident-regression.md](patterns/incident-regression.md) |
| `simulated-user-eval` | Simulated User Evals | `evaluation` | `T1` | owned/full | Drive multi-turn scenarios with a pinned user simulator holding a hidden goal, grade final state, and report pass^k. | [simulated-user-eval.md](patterns/simulated-user-eval.md) |
| `production-rollout` | Shadow & Canary Rollout | `evaluation` | `T2` | owned/full | Version policies, canary with predeclared rollback triggers, and promote agent autonomy per input class from shadow match rates. | [production-rollout.md](patterns/production-rollout.md) |
| `otel-agent-tracing` | OpenTelemetry Agent Tracing | `observability` | `T1` | consumed/full | Emit hierarchical OpenTelemetry GenAI spans across plans, model calls, tools, and subagents with PII-safe opt-in payloads and failure tags. | [otel-agent-tracing.md](patterns/otel-agent-tracing.md) |
| `evaluator-optimizer` | Evaluator-Optimizer Loop | `quality-refinement` | `T1` | consumed/summary_only | Pair a generator step with a separated rubric-driven evaluator (code or independent model) in a bounded revision loop. | summary only (`agent-architecture`) |
| `agentic-search` | Hybrid Retrieval with Citations | `retrieval` | `T1` | consumed/summary_only | Retrieve knowledge dynamically using hybrid lexical-semantic search with reranking and enforce traceable source citations. | summary only (`agent-architecture`) |
| `break-lethal-trifecta` | Breaking the Lethal Trifecta | `security` | `T1` | consumed/summary_only | Audit and structurally sever at least one leg of the Lethal Trifecta: private data access, untrusted input exposure, and external egress. | summary only (`agent-harness-engineering`) |

## Anti-Patterns

| Anti-Pattern ID | Name | Severity | Fix Patterns | Leaf File |
|---|---|---|---|---|
| `mock-only-happy-path` | Happy-Path-Only Evals | `high` | `multi-grader-eval-harness`, `otel-agent-tracing` | [mock-only-happy-path.md](anti-patterns/mock-only-happy-path.md) |
