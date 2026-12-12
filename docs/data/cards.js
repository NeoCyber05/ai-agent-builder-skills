// Card index (name, kw = former names kept searchable, metadata, summary). Full text lives in docs/content/{en,vi}/<slug>.md.
// content/en is a copy of skills/*/references; copy again when a card changes.
window.CARDS = [
 {
  "slug": "context-starved-subagents",
  "kind": "anti",
  "name": "Context-Starved Subagents",
  "kw": "Context-Starved Multi-Agent Decomposition",
  "skill": "agent-architecture",
  "meta": {
   "Severity": "high",
   "Domain": "orchestration",
   "Standards": "Cognition Don't Build Multi-Agents, MAST FC1-FC2",
   "Fix Patterns": "react-loop, orchestrator-workers, subagent-isolation, context-compaction"
  },
  "summary": "Splitting tightly coupled write tasks across isolated agents or passing vague briefs that strip essential context.",
  "skills": [
   "agent-architecture",
   "agent-system-audit"
  ]
 },
 {
  "slug": "cot-as-status",
  "kind": "anti",
  "name": "CoT as Status & Chat-Based Approvals",
  "kw": "Hidden CoT Spoofing & Ephemeral Approval UI",
  "skill": "agent-harness-engineering",
  "meta": {
   "Severity": "high",
   "Domain": "hitl-ui",
   "Standards": "AG-UI Interrupts, Microsoft HAX Guidelines, OWASP ASI09",
   "Fix Patterns": "otel-agent-tracing, approval-interrupt"
  },
  "summary": "Conflating private chain-of-thought with observable runtime events or handling approvals as fragile chat messages.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ]
 },
 {
  "slug": "lethal-trifecta",
  "kind": "anti",
  "name": "Unmitigated Lethal Trifecta",
  "skill": "agent-architecture",
  "meta": {
   "Severity": "critical",
   "Domain": "security",
   "Standards": "Willison Lethal Trifecta, OWASP ASI01, OWASP ASI02",
   "Fix Patterns": "break-lethal-trifecta, plan-then-execute-cfi, approval-interrupt, tool-authz-zero-trust"
  },
  "summary": "Combining private data access, untrusted input exposure, and unguarded external egress in the same agent execution context.",
  "skills": [
   "agent-architecture",
   "agent-harness-engineering",
   "agent-system-audit"
  ]
 },
 {
  "slug": "mock-only-happy-path",
  "kind": "anti",
  "name": "Happy-Path-Only Evals",
  "kw": "Mock-Only Happy-Path Evals & Uncalibrated Judges",
  "skill": "agent-evaluation",
  "meta": {
   "Severity": "high",
   "Domain": "eval-observability",
   "Standards": "Anthropic Demystifying Evals, tau-bench, MT-Bench Judge Biases",
   "Fix Patterns": "multi-grader-eval-harness, otel-agent-tracing"
  },
  "summary": "Claiming production readiness from mocked single-shot happy-path tests or biased uncalibrated LLM judges.",
  "skills": [
   "agent-evaluation",
   "agent-system-audit"
  ]
 },
 {
  "slug": "prompt-only-guardrails",
  "kind": "anti",
  "name": "Prompt-Only Guardrails",
  "kw": "Prompt-Only Authorization & Policy Limits",
  "skill": "agent-harness-engineering",
  "meta": {
   "Severity": "critical",
   "Domain": "security",
   "Standards": "OWASP ASI02, OWASP ASI03, MCP Security Best Practices",
   "Fix Patterns": "tool-authz-zero-trust, typed-tool-contracts, approval-interrupt"
  },
  "summary": "Relying on system prompt wording instead of deterministic server code to enforce permissions, tenant scope, and spending limits.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ]
 },
 {
  "slug": "raw-api-dump",
  "kind": "anti",
  "name": "Raw API Wrappers as Tools",
  "kw": "Raw Micro-API Wrapping & Unbounded Tool Dumps",
  "skill": "agent-architecture",
  "meta": {
   "Severity": "medium",
   "Domain": "tools",
   "Standards": "Anthropic Writing Effective Tools",
   "Fix Patterns": "workflow-consolidation, typed-tool-contracts"
  },
  "summary": "Exposing fine-grained CRUD endpoints verbatim and returning unpaginated raw payloads that bloat context and waste turns.",
  "skills": [
   "agent-architecture",
   "agent-harness-engineering",
   "agent-system-audit"
  ]
 },
 {
  "slug": "unbounded-loop",
  "kind": "anti",
  "name": "Unbounded Loop",
  "kw": "Unbounded Loop & Missing Halt Semantics",
  "skill": "agent-harness-engineering",
  "meta": {
   "Severity": "critical",
   "Domain": "harness-runtime",
   "Standards": "MAST FM-1.3, MAST FM-1.5, OWASP ASI08",
   "Fix Patterns": "bounded-fallback, error-compaction, state-machine-graph"
  },
  "summary": "Running agent turns in an unbounded loop lacking step caps, deadlines, duplicate-call detection, or clean terminal branching.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ]
 },
 {
  "slug": "unnecessary-agent",
  "kind": "anti",
  "name": "Unnecessary Agent",
  "kw": "Unnecessary Autonomous Agent",
  "skill": "agent-architecture",
  "meta": {
   "Severity": "high",
   "Domain": "orchestration",
   "Standards": "Anthropic Building Effective Agents",
   "Fix Patterns": "augmented-llm, prompt-chaining, intent-routing"
  },
  "summary": "Deploying an autonomous multi-step loop or multi-agent graph where plain code or a single structured LLM call works better.",
  "skills": [
   "agent-architecture",
   "agent-system-audit"
  ]
 },
 {
  "slug": "instruction-packaging",
  "kind": "guide",
  "name": "Packaging Instructions as Skills",
  "kw": "Agent Skills, Context Engineering",
  "skill": "agent-prompt-design",
  "meta": {},
  "summary": "",
  "skills": [
   "agent-prompt-design"
  ]
 },
 {
  "slug": "structured-responses",
  "kind": "guide",
  "name": "Structured Responses",
  "kw": "Structured Final Responses, Structured Outputs, JSON Schema",
  "skill": "agent-prompt-design",
  "meta": {},
  "summary": "",
  "skills": [
   "agent-prompt-design"
  ]
 },
 {
  "slug": "agentic-search",
  "kind": "pattern",
  "name": "Hybrid Retrieval with Citations",
  "kw": "Agentic / Hybrid Retrieval & Citation Grounding",
  "skill": "agent-architecture",
  "meta": {
   "Role": "retrieval",
   "Domain": "context-memory",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Just-in-Time Retrieval, Hybrid Search + Rerank, Evidence Grounding",
   "Requires": "none",
   "Pairs with": "augmented-llm, multi-grader-eval-harness",
   "Conflicts with": "none"
  },
  "summary": "Choose how knowledge enters context, from inline references to bounded adaptive search, and verify source citations.",
  "skills": [
   "agent-architecture"
  ],
  "role": "retrieval",
  "tier": "T1"
 },
 {
  "slug": "approval-interrupt",
  "kind": "pattern",
  "name": "Interrupt for Human Approval",
  "kw": "Interrupt-Driven Approval Gate, Human-in-the-Loop, HITL, Approval Queues, Escalation Chains, Blast-Radius Containment, Kill Switch",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "hitl",
   "Domain": "hitl-ui",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Durable HITL Interrupt, Breakpoint Between Selection and Execution",
   "Requires": "none",
   "Pairs with": "durable-execution, idempotent-effects",
   "Conflicts with": "none"
  },
  "summary": "Durably pause execution between tool selection and tool invocation, surfacing exact side-effect previews for structured human approval.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "hitl",
  "tier": "T1"
 },
 {
  "slug": "augmented-llm",
  "kind": "pattern",
  "name": "Augmented LLM",
  "skill": "agent-architecture",
  "meta": {
   "Role": "control-flow",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Retrieval-and-Tool-Augmented Model, Single-Turn Structured LLM",
   "Requires": "none",
   "Pairs with": "typed-tool-contracts, agentic-search",
   "Conflicts with": "none"
  },
  "summary": "Compose a single LLM call with tailored retrieval, typed tool schemas, and scoped memory before adding multi-step autonomy.",
  "skills": [
   "agent-architecture"
  ],
  "role": "control-flow",
  "tier": "T0"
 },
 {
  "slug": "background-runs",
  "kind": "pattern",
  "name": "Background & Scheduled Runs",
  "kw": "Scheduled, Event-Driven, and Background Runs, Ambient Agents, Event-Driven Orchestration",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Deduplicate triggers, recover expired leases, detect silent job failure, and filter events before proactive action.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "runtime",
  "tier": "T1"
 },
 {
  "slug": "bounded-fallback",
  "kind": "pattern",
  "name": "Execution Limits & Fallback",
  "kw": "Bounded Execution, Circuit Breakers & Graceful Degradation · Bounded Execution, Retries, and Failover, Budget-Guarded Autonomy, Execution Limits, Circuit Breaker",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Enforce hard step, time, token, and repetition caps in deterministic code and return partial safe results on exhaustion.",
  "skills": [
   "agent-architecture",
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "reliability",
  "tier": "T0"
 },
 {
  "slug": "break-lethal-trifecta",
  "kind": "pattern",
  "name": "Breaking the Lethal Trifecta",
  "kw": "Lethal Trifecta Mitigation & Least Agency, Prompt Injection Defense, Egress Lockdown",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "security",
   "Domain": "security",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Prompt-Injection Exfiltration Prevention, Trifecta Breaking, OWASP ASI Least Agency",
   "Requires": "none",
   "Pairs with": "tool-authz-zero-trust, approval-interrupt, plan-then-execute-cfi",
   "Conflicts with": "none"
  },
  "summary": "Audit and structurally sever at least one leg of the Lethal Trifecta: private data access, untrusted input exposure, and external egress.",
  "skills": [
   "agent-architecture",
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "security",
  "tier": "T1"
 },
 {
  "slug": "code-as-action",
  "kind": "pattern",
  "name": "Code as Action",
  "kw": "Code as Action (Programmatic Tool Calling), CodeAct, Code Execution, Agent Sandboxing",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Let the model write a sandboxed program that calls tools through the authorized bridge and returns only final results.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "tool",
  "tier": "T1"
 },
 {
  "slug": "computer-use",
  "kind": "pattern",
  "name": "Computer Use",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "tool",
   "Domain": "tool-execution",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "GUI Agent, Browser Agent, Computer-Using Agent (CUA), Screen Control",
   "Requires": "decoupled-agent-harness",
   "Pairs with": "approval-interrupt, io-guardrails, bounded-fallback",
   "Conflicts with": "none"
  },
  "summary": "Let the model operate a screen through screenshots, clicks, and keystrokes inside a disposable sandbox when no API exists.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "tool",
  "tier": "T2"
 },
 {
  "slug": "context-compaction",
  "kind": "pattern",
  "name": "Context Compaction",
  "kw": "Context Compaction & Tool-Result Clearing · Context Compaction and Tool-Result Clearing, Context Compression, Sliding Window, Context Editing, Tool-Result Clearing, Filesystem as Context, Context Offloading",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Prune stale raw tool outputs first and apply structured summarization near context limits while preserving pinned invariants.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "context",
  "tier": "T1"
 },
 {
  "slug": "decoupled-agent-harness",
  "kind": "pattern",
  "name": "Decoupled Agent Harness",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "harness",
   "Domain": "harness-runtime",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Control-Plane Harness, Session-Loop-Sandbox Separation",
   "Requires": "none",
   "Pairs with": "bounded-fallback, typed-tool-contracts, otel-agent-tracing",
   "Conflicts with": "none"
  },
  "summary": "Separate deterministic harness orchestration, durable session logs, and isolated tool execution sandboxes around the model.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "harness",
  "tier": "T0"
 },
 {
  "slug": "delegated-identity",
  "kind": "pattern",
  "name": "Delegated Agent Identity",
  "kw": "Authenticated Delegation, Agent Identity, Identity and Access Management, Web Bot Auth",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Exchange per-call, single-audience tokens that name both the user and the agent, with consent, revocation, and dual-identity logs.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "security",
  "tier": "T1"
 },
 {
  "slug": "durable-execution",
  "kind": "pattern",
  "name": "Durable Execution",
  "kw": "Durable Execution & Super-Step Checkpointing, Checkpointing, Checkpoint Recovery, Context Preservation and Recovery",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "reliability",
   "Domain": "harness-runtime",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Checkpointed Execution, Crash-Safe Agent Persistence, Replayable Workflow",
   "Requires": "idempotent-effects",
   "Pairs with": "approval-interrupt, state-machine-graph",
   "Conflicts with": "none"
  },
  "summary": "Persist atomic step checkpoints or deterministic workflow histories so agents survive worker crashes and long human pauses cleanly.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "reliability",
  "tier": "T1"
 },
 {
  "slug": "error-compaction",
  "kind": "pattern",
  "name": "Compact Errors into Context",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "context",
   "Domain": "context-memory",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Actionable Error Formatting, Self-Healing Observation Conditioning",
   "Requires": "none",
   "Pairs with": "react-loop, bounded-fallback",
   "Conflicts with": "none"
  },
  "summary": "Normalize raw stack traces and validation failures into concise, actionable error summaries so the model can self-correct without bloating context.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "context",
  "tier": "T0"
 },
 {
  "slug": "evaluator-optimizer",
  "kind": "pattern",
  "name": "Evaluator-Optimizer Loop",
  "kw": "Evaluator-Optimizer (Maker-Checker Loop), Self-Critique, Producer-Critic, Reflection, Feedback Chaining, Iterative Refinement",
  "skill": "agent-architecture",
  "meta": {
   "Role": "quality-refinement",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Generator-Critic Loop, Maker-Checker, Independent Iterative Refinement",
   "Requires": "none",
   "Pairs with": "bounded-fallback, multi-grader-eval-harness",
   "Conflicts with": "none"
  },
  "summary": "Pair a generator step with a separated rubric-driven evaluator (code or independent model) in a bounded revision loop.",
  "skills": [
   "agent-architecture"
  ],
  "role": "quality-refinement",
  "tier": "T1"
 },
 {
  "slug": "test-time-compute",
  "kind": "pattern",
  "name": "Test-Time Compute",
  "skill": "agent-architecture",
  "meta": {
   "Role": "quality-refinement",
   "Domain": "reasoning",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Self-Consistency, Best-of-N with Verifier, Chain-of-Verification (CoVe), Tree of Thoughts (ToT), Inference-Time Scaling",
   "Requires": "none",
   "Pairs with": "parallelization, evaluator-optimizer, judge-calibration",
   "Conflicts with": "none"
  },
  "summary": "Spend extra model calls on hard requests by sampling several answers, checking them, and keeping the best, within a fixed budget.",
  "skills": [
   "agent-architecture"
  ],
  "role": "quality-refinement",
  "tier": "T1"
 },
 {
  "slug": "idempotent-effects",
  "kind": "pattern",
  "name": "Idempotent Side Effects",
  "kw": "Idempotent Side Effects & Compensating Rollback, Saga, Compensation, Reversible Actions",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "reliability",
   "Domain": "harness-runtime",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Idempotency Keys, Safe Tool Retries, Compensating Transactions",
   "Requires": "none",
   "Pairs with": "durable-execution, typed-tool-contracts",
   "Conflicts with": "none"
  },
  "summary": "Attach deterministic idempotency keys to write tools and define compensating actions so retries or crashes never duplicate mutations.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "reliability",
  "tier": "T1"
 },
 {
  "slug": "incident-regression",
  "kind": "pattern",
  "name": "Regression Cases from Incidents",
  "kw": "Incident-Derived Regression Cases",
  "skill": "agent-evaluation",
  "meta": {},
  "summary": "Turn observed failures into minimal, repeatable regression fixtures with negative controls.",
  "skills": [
   "agent-evaluation"
  ],
  "role": "evaluation",
  "tier": "T0"
 },
 {
  "slug": "intent-routing",
  "kind": "pattern",
  "name": "Intent Routing",
  "kw": "Intent & Complexity-Aware Routing, LLM-based Routing, Embedding-based Routing, Rule-based Routing, Content-Based Routing, Capability Routing, Cost-Aware Model Selection",
  "skill": "agent-architecture",
  "meta": {
   "Role": "routing",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Semantic Router, Model Tiering Dispatch, Risk-Tiered Routing",
   "Requires": "none",
   "Pairs with": "augmented-llm, typed-tool-contracts",
   "Conflicts with": "none"
  },
  "summary": "Classify incoming requests once to dispatch across specialized prompts, workflows, model tiers, or escalation paths.",
  "skills": [
   "agent-architecture"
  ],
  "role": "routing",
  "tier": "T0"
 },
 {
  "slug": "clarify-before-acting",
  "kind": "pattern",
  "name": "Clarify Before Acting",
  "skill": "agent-architecture",
  "meta": {
   "Role": "hitl",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Proactive Clarification, Active Disambiguation, Ask-or-Act Gate",
   "Requires": "none",
   "Pairs with": "intent-routing, approval-interrupt",
   "Conflicts with": "none"
  },
  "summary": "Before acting on an underspecified request, check which required inputs are missing and ask one targeted question instead of guessing.",
  "skills": [
   "agent-architecture"
  ],
  "role": "hitl",
  "tier": "T0"
 },
 {
  "slug": "io-guardrails",
  "kind": "pattern",
  "name": "Input & Output Guardrails",
  "kw": "Input and Output Guardrails, Layered Defense, Contextual Guardrailing, GuardAgent, Spotlighting, Data Marking, Dual LLM, PII Tokenization, Constitutional Classifiers, System Prompt Protection",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Layer input, PII, untrusted-content, and output checks whose decisions policy code owns, separate from authorization.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "security",
  "tier": "T1"
 },
 {
  "slug": "judge-calibration",
  "kind": "pattern",
  "name": "LLM Judge Calibration",
  "kw": "Semantic Judge Calibration, LLM as Judge",
  "skill": "agent-evaluation",
  "meta": {},
  "summary": "Check agreement, ordering bias, and critical false passes before using model scores as a gate.",
  "skills": [
   "agent-evaluation"
  ],
  "role": "evaluation",
  "tier": "T1"
 },
 {
  "slug": "simulated-user-eval",
  "kind": "pattern",
  "name": "Simulated User Evals",
  "kw": "tau-bench, User Simulation, Synthetic User Simulation, Mystery Shopper Eval",
  "skill": "agent-evaluation",
  "meta": {},
  "summary": "Drive multi-turn scenarios with a pinned user simulator holding a hidden goal, grade final state, and report pass^k.",
  "skills": [
   "agent-evaluation"
  ],
  "role": "evaluation",
  "tier": "T1"
 },
 {
  "slug": "latency-and-prompt-caching",
  "kind": "pattern",
  "name": "Latency & Prompt Caching",
  "kw": "Latency Budgets and Prompt Caching, Semantic Caching, Speculative Tool Execution, Parallel Tool Execution, Latency Optimization",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Diagnose the critical path, stabilize eligible prefixes, and measure cache reuse and tail latency.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "runtime",
  "tier": "T0"
 },
 {
  "slug": "multi-agent-topologies",
  "kind": "pattern",
  "name": "Multi-Agent Topologies",
  "kw": "Multi-Agent Topology Selection, Handoff Orchestration, Peer Collaboration, Blackboard, Shared Scratchpad, Chain of Debates, Mixture of Agents, Sequential Pipeline Agents, Concurrent Orchestration, Role-Based Teamwork",
  "skill": "agent-architecture",
  "meta": {},
  "summary": "Choose orchestrator-workers, peer handoff, supervisor, debate, or blackboard by who owns control, and guard each in code.",
  "skills": [
   "agent-architecture"
  ],
  "role": "coordination",
  "tier": "T1"
 },
 {
  "slug": "multi-grader-eval-harness",
  "kind": "pattern",
  "name": "Multi-Grader Eval Harness",
  "kw": "Multi-Grader Evaluation & Reliability Suite (pass@k / pass^k), Eval-Driven Development, Agent CI",
  "skill": "agent-evaluation",
  "meta": {
   "Role": "evaluation",
   "Domain": "eval-observability",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Outcome-First Agent Evals, Capability vs Regression Evals, Calibrated LLM Judge",
   "Requires": "none",
   "Pairs with": "otel-agent-tracing, evaluator-optimizer",
   "Conflicts with": "none"
  },
  "summary": "Combine code, calibrated cross-family LLM, and human graders across outcome and trajectory, tracking pass@k and pass^k.",
  "skills": [
   "agent-evaluation"
  ],
  "role": "evaluation",
  "tier": "T1"
 },
 {
  "slug": "orchestrator-workers",
  "kind": "pattern",
  "name": "Orchestrator-Workers",
  "kw": "Supervisor-Worker, Hierarchical Coordination, Ledger Orchestration, Magentic-One",
  "skill": "agent-architecture",
  "meta": {
   "Role": "coordination",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Manager Pattern, Agents-as-Tools, Coordinator-Subagents",
   "Requires": "none",
   "Pairs with": "subagent-isolation, bounded-fallback",
   "Conflicts with": "none"
  },
  "summary": "Central orchestrator decomposes open tasks, dispatches independent subagents with isolated contexts, and synthesizes verified findings.",
  "skills": [
   "agent-architecture"
  ],
  "role": "coordination",
  "tier": "T1"
 },
 {
  "slug": "otel-agent-tracing",
  "kind": "pattern",
  "name": "OpenTelemetry Agent Tracing",
  "kw": "OpenTelemetry GenAI Span Tracing & Failure Tagging, Agent Observability, Agent Tracing",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "observability",
   "Domain": "eval-observability",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "OTel Agent Telemetry, Distributed Agent Trace Correlation, MAST Failure Tagging",
   "Requires": "none",
   "Pairs with": "multi-grader-eval-harness, decoupled-agent-harness",
   "Conflicts with": "none"
  },
  "summary": "Emit hierarchical OpenTelemetry GenAI spans across plans, model calls, tools, and subagents with PII-safe opt-in payloads and failure tags.",
  "skills": [
   "agent-harness-engineering",
   "agent-evaluation",
   "agent-system-audit"
  ],
  "role": "observability",
  "tier": "T1"
 },
 {
  "slug": "parallelization",
  "kind": "pattern",
  "name": "Parallelization",
  "kw": "Parallelization (Sectioning & Voting), Map-Reduce, Scatter-Gather, Fork-Join, Async-Await, Sectioning, Voting",
  "skill": "agent-architecture",
  "meta": {
   "Role": "control-flow",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Concurrent Subtasks, Multi-Sample Voting",
   "Requires": "none",
   "Pairs with": "bounded-fallback, subagent-isolation",
   "Conflicts with": "none"
  },
  "summary": "Run independent subtasks concurrently (sectioning) or sample multiple evaluators in parallel (voting) then aggregate deterministically.",
  "skills": [
   "agent-architecture"
  ],
  "role": "control-flow",
  "tier": "T0"
 },
 {
  "slug": "performance-regression",
  "kind": "pattern",
  "name": "Performance Regression Checks",
  "skill": "agent-evaluation",
  "meta": {},
  "summary": "Compare latency, cost, cache, and quality with fixed cases and explicit measurement boundaries.",
  "skills": [
   "agent-evaluation"
  ],
  "role": "evaluation",
  "tier": "T0"
 },
 {
  "slug": "plan-and-execute",
  "kind": "pattern",
  "name": "Plan-and-Execute",
  "kw": "Plan-and-Execute (Adaptive), HTN Planning, Goal Decomposition, Plan Recitation, To-do Recitation, Task Management",
  "skill": "agent-architecture",
  "meta": {
   "Role": "planning",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Planner-Executor with Replanning, Dynamic Task Decomposition",
   "Requires": "none",
   "Pairs with": "bounded-fallback, tiered-memory",
   "Conflicts with": "plan-then-execute-cfi"
  },
  "summary": "Explicitly separate multi-step plan creation from step execution, allowing bounded replanning when observations invalidate assumptions.",
  "skills": [
   "agent-architecture"
  ],
  "role": "planning",
  "tier": "T1"
 },
 {
  "slug": "plan-then-execute-cfi",
  "kind": "pattern",
  "name": "Plan-Then-Execute (Locked Plan)",
  "kw": "Plan-Then-Execute (Control Flow Integrity), ReWOO, LLMCompiler, Plan-Execute Decoupling, CaMeL",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "security",
   "Domain": "security",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "Fixed-Plan CFI, Untrusted-Data Control Flow Isolation",
   "Requires": "none",
   "Pairs with": "break-lethal-trifecta, approval-interrupt",
   "Conflicts with": "plan-and-execute"
  },
  "summary": "Lock the allowed tool-call sequence from trusted user intent BEFORE ingesting untrusted data so external payloads cannot hijack control flow.",
  "skills": [
   "agent-architecture",
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "security",
  "tier": "T2"
 },
 {
  "slug": "production-rollout",
  "kind": "pattern",
  "name": "Shadow & Canary Rollout",
  "kw": "Shadow, Canary, and Earned Autonomy, Shadow Mode, Progressive Rollout, Canary Release",
  "skill": "agent-evaluation",
  "meta": {},
  "summary": "Version policies, canary with predeclared rollback triggers, and promote agent autonomy per input class from shadow match rates.",
  "skills": [
   "agent-evaluation"
  ],
  "role": "evaluation",
  "tier": "T2"
 },
 {
  "slug": "progressive-tool-authoring",
  "kind": "pattern",
  "name": "Progressive Tool Disclosure",
  "kw": "Progressive Disclosure for Tool Authoring, Tool Retrieval, Tool RAG, Tool Search, Agent Skills",
  "skill": "agent-harness-engineering",
  "meta": {},
  "summary": "Write catalog summaries, tool descriptions, targeted schemas, and compact results for eager or on-demand loading.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "tool",
  "tier": "T0"
 },
 {
  "slug": "prompt-chaining",
  "kind": "pattern",
  "name": "Prompt Chaining",
  "kw": "Sequential Chaining, Conditional Chaining, Hierarchical Chaining",
  "skill": "agent-architecture",
  "meta": {
   "Role": "control-flow",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Sequential LLM Pipeline, Gated Workflow Chain",
   "Requires": "none",
   "Pairs with": "augmented-llm, typed-tool-contracts",
   "Conflicts with": "none"
  },
  "summary": "Decompose a predictable task into sequential LLM steps separated by deterministic programmatic validation gates.",
  "skills": [
   "agent-architecture"
  ],
  "role": "control-flow",
  "tier": "T0"
 },
 {
  "slug": "protocol-interop-mcp",
  "kind": "pattern",
  "name": "Protocol Interop (MCP & A2A)",
  "kw": "Standardized Protocol Interop (MCP & A2A), Model Context Protocol, A2A, Agent2Agent, MCP Gateway, Tool Federation",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "tool",
   "Domain": "tools",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "MCP Tool Server Integration, Standardized Agent Protocol",
   "Requires": "none",
   "Pairs with": "tool-authz-zero-trust, typed-tool-contracts",
   "Conflicts with": "none"
  },
  "summary": "Connect external tools via MCP and cross-system agents via A2A using explicit namespacing, pinned versions, and lazy discovery.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "tool",
  "tier": "T1"
 },
 {
  "slug": "react-loop",
  "kind": "pattern",
  "name": "ReAct Loop",
  "kw": "ReAct (Reason-Act-Observe Loop), ReAct, Reason and Act, Function Calling Loop",
  "skill": "agent-architecture",
  "meta": {
   "Role": "execution",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Tool-Calling Agent Loop, Dynamic Single-Agent Loop",
   "Requires": "bounded-fallback",
   "Pairs with": "decoupled-agent-harness, error-compaction, workflow-consolidation",
   "Conflicts with": "none"
  },
  "summary": "Alternate model reasoning, typed tool execution, and environment observation inside a tightly bounded harness loop until completion.",
  "skills": [
   "agent-architecture"
  ],
  "role": "execution",
  "tier": "T0"
 },
 {
  "slug": "state-machine-graph",
  "kind": "pattern",
  "name": "Explicit State Machine",
  "kw": "Explicit State-Machine Control Flow, Graph State Machines, Stateful Graph Workflows",
  "skill": "agent-architecture",
  "meta": {
   "Role": "control-flow",
   "Domain": "orchestration",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Typed State Graph, Deterministic Agent Control Loop",
   "Requires": "none",
   "Pairs with": "durable-execution, approval-interrupt",
   "Conflicts with": "none"
  },
  "summary": "Model transitions, branching, retries, and pause points as an explicit typed state graph controlled by deterministic code.",
  "skills": [
   "agent-architecture"
  ],
  "role": "control-flow",
  "tier": "T1"
 },
 {
  "slug": "subagent-isolation",
  "kind": "pattern",
  "name": "Subagent Isolation",
  "kw": "Subagent Context Isolation, Context Isolation, Chain of Agents",
  "skill": "agent-architecture",
  "meta": {
   "Role": "context",
   "Domain": "context-memory",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Context Compression via Subagents, Clean-Window Delegation",
   "Requires": "none",
   "Pairs with": "orchestrator-workers",
   "Conflicts with": "none"
  },
  "summary": "Offload heavy search or document-reading exploration to isolated child context windows that return only compact cited summaries.",
  "skills": [
   "agent-architecture"
  ],
  "role": "context",
  "tier": "T1"
 },
 {
  "slug": "tiered-memory",
  "kind": "pattern",
  "name": "Tiered Memory",
  "kw": "Tiered Memory & External Structured Notes, Episodic Memory, Semantic Memory, Working Memory, Hierarchical Memory, Generative Agents Memory, Temporal Knowledge Graph Memory, Memory Decay, Forgetting Policies, Memory Consolidation, Sleep-Time Compute",
  "skill": "agent-architecture",
  "meta": {
   "Role": "memory",
   "Domain": "context-memory",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Working-Episodic-Semantic Memory, Scratchpad Persistence, LangGraph Store Separation",
   "Requires": "none",
   "Pairs with": "durable-execution, context-compaction",
   "Conflicts with": "none"
  },
  "summary": "Separate ephemeral turn context, per-thread checkpoints, and tenant-isolated long-term memory records with provenance and TTL.",
  "skills": [
   "agent-architecture"
  ],
  "role": "memory",
  "tier": "T1"
 },
 {
  "slug": "self-improvement-loop",
  "kind": "pattern",
  "name": "Self-Improvement Loop",
  "skill": "agent-architecture",
  "meta": {
   "Role": "learning",
   "Domain": "context-memory",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "Reflexion, Evolving Playbook, Skill Library, Automatic Prompt Optimization, Agentic Context Engineering",
   "Requires": "multi-grader-eval-harness",
   "Pairs with": "tiered-memory, incident-regression",
   "Conflicts with": "none"
  },
  "summary": "Turn past runs into proposed lessons, reusable skills, or prompt edits, and keep a change only after it passes held-out evals.",
  "skills": [
   "agent-architecture"
  ],
  "role": "learning",
  "tier": "T2"
 },
 {
  "slug": "tool-authz-zero-trust",
  "kind": "pattern",
  "name": "Zero-Trust Tool Access",
  "kw": "Zero-Trust Tool AuthZ, Server Bounds & Sandboxing, Zero-Trust Agent Architecture, Privilege Compromise Mitigation, Tool Misuse Prevention",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "security",
   "Domain": "security",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Zero-Trust MCP Security, Sandboxed Execution, Server-Side Policy Enforcement",
   "Requires": "none",
   "Pairs with": "typed-tool-contracts, break-lethal-trifecta",
   "Conflicts with": "none"
  },
  "summary": "Enforce scoped OAuth 2.1 tokens, server-side policy bounds, SSRF guards, pinned MCP manifests, and isolated sandboxes in code.",
  "skills": [
   "agent-harness-engineering",
   "agent-system-audit"
  ],
  "role": "security",
  "tier": "T1"
 },
 {
  "slug": "typed-tool-contracts",
  "kind": "pattern",
  "name": "Typed Tool Contracts",
  "kw": "Schema-Validated Tool Contracts & Runtime DI, Function Calling, Structured Outputs",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "tool",
   "Domain": "tools",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Strict Tool Schemas, Dependency-Injected Tool Context",
   "Requires": "none",
   "Pairs with": "workflow-consolidation, tool-authz-zero-trust",
   "Conflicts with": "none"
  },
  "summary": "Validate LLM tool inputs against strict schemas and inject auth, tenant, and infrastructure dependencies solely from runtime code.",
  "skills": [
   "agent-harness-engineering"
  ],
  "role": "tool",
  "tier": "T0"
 },
 {
  "slug": "workflow-consolidation",
  "kind": "pattern",
  "name": "Task-Level Workflow Tools",
  "kw": "Coarse-Grained Workflow Tools & Token-Efficient IO, Control Plane as a Tool",
  "skill": "agent-harness-engineering",
  "meta": {
   "Role": "tool",
   "Domain": "tools",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Task-Aligned Tool Design, Semantic Tool Outputs",
   "Requires": "none",
   "Pairs with": "typed-tool-contracts, react-loop",
   "Conflicts with": "none"
  },
  "summary": "Consolidate low-level API endpoints into task-aligned workflow tools returning concise, paginated, human-readable context.",
  "skills": [
   "agent-architecture",
   "agent-harness-engineering"
  ],
  "role": "tool",
  "tier": "T0"
 },
 {
  "slug": "rag-baseline",
  "kind": "pattern",
  "name": "RAG Baseline",
  "skill": "rag-design",
  "meta": {
   "Role": "foundation",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Naive RAG, Advanced RAG, Modular RAG, Cache-Augmented Generation (CAG)",
   "Requires": "none",
   "Pairs with": "retrieval-evaluation, hybrid-search, grounded-answers",
   "Conflicts with": "none"
  },
  "summary": "Decide whether retrieval is needed, then build the smallest measurable pipeline before adding any technique.",
  "skills": [
   "rag-design"
  ],
  "role": "foundation",
  "tier": "T0"
 },
 {
  "slug": "document-ingestion",
  "kind": "pattern",
  "name": "Document Ingestion & Freshness",
  "skill": "rag-design",
  "meta": {
   "Role": "ingestion",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Index Sync, Document Parsing Pipeline, Re-embedding Migration",
   "Requires": "none",
   "Pairs with": "chunking-strategy, hybrid-search, retrieval-evaluation",
   "Conflicts with": "none"
  },
  "summary": "Parse sources with structure, attach metadata and permissions, and keep the index in sync with edits, deletions, and embedding versions.",
  "skills": [
   "rag-design"
  ],
  "role": "ingestion",
  "tier": "T1"
 },
 {
  "slug": "chunking-strategy",
  "kind": "pattern",
  "name": "Chunking Strategy",
  "skill": "rag-design",
  "meta": {
   "Role": "indexing",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "Semantic Chunking, Late Chunking, Proposition Retrieval",
   "Requires": "none",
   "Pairs with": "contextual-chunks, retrieval-evaluation",
   "Conflicts with": "none"
  },
  "summary": "Split documents along their structure first, and use semantic or late chunking only when measured recall improves.",
  "skills": [
   "rag-design"
  ],
  "role": "indexing",
  "tier": "T0"
 },
 {
  "slug": "contextual-chunks",
  "kind": "pattern",
  "name": "Contextual & Parent-Child Chunks",
  "skill": "rag-design",
  "meta": {
   "Role": "indexing",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Contextual Retrieval, Parent-Child Retrieval, Small-to-Big, Hierarchical RAG",
   "Requires": "chunking-strategy",
   "Pairs with": "hybrid-search, reranking-and-compression",
   "Conflicts with": "none"
  },
  "summary": "Search small chunks enriched with document context, then return the larger parent section to the model.",
  "skills": [
   "rag-design"
  ],
  "role": "indexing",
  "tier": "T1"
 },
 {
  "slug": "summary-tree-index",
  "kind": "pattern",
  "name": "Summary Tree Index",
  "kw": "Hierarchical Index Retrieval",
  "skill": "rag-design",
  "meta": {
   "Role": "indexing",
   "Domain": "rag",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "RAPTOR, Recursive Summary Tree",
   "Requires": "chunking-strategy",
   "Pairs with": "knowledge-graph-retrieval, grounded-answers",
   "Conflicts with": "none"
  },
  "summary": "Build recursive cluster summaries so thematic questions can retrieve synthesized nodes instead of scattered chunks.",
  "skills": [
   "rag-design"
  ],
  "role": "indexing",
  "tier": "T2"
 },
 {
  "slug": "knowledge-graph-retrieval",
  "kind": "pattern",
  "name": "Knowledge Graph Retrieval",
  "kw": "Knowledge Graph Construction",
  "skill": "rag-design",
  "meta": {
   "Role": "indexing",
   "Domain": "rag",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "Graph RAG, GraphRAG, LightRAG, HippoRAG",
   "Requires": "document-ingestion",
   "Pairs with": "summary-tree-index, hybrid-search",
   "Conflicts with": "none"
  },
  "summary": "Extract entities and relations into a graph when answers depend on connections that chunk similarity cannot find.",
  "skills": [
   "rag-design"
  ],
  "role": "indexing",
  "tier": "T2"
 },
 {
  "slug": "multimodal-retrieval",
  "kind": "pattern",
  "name": "Multimodal Retrieval",
  "skill": "rag-design",
  "meta": {
   "Role": "indexing",
   "Domain": "rag",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "Multimodal RAG, Visual Document Retrieval",
   "Requires": "document-ingestion",
   "Pairs with": "chunking-strategy, grounded-answers",
   "Conflicts with": "none"
  },
  "summary": "Retrieve tables, figures, and page images by converting them to text or by embedding the page image directly.",
  "skills": [
   "rag-design"
  ],
  "role": "indexing",
  "tier": "T2"
 },
 {
  "slug": "query-transformation",
  "kind": "pattern",
  "name": "Query Transformation",
  "kw": "Step-Back Prompting",
  "skill": "rag-design",
  "meta": {
   "Role": "query",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Query Rewriting, Query Decomposition, HyDE, Multi-Query, RAG-Fusion",
   "Requires": "none",
   "Pairs with": "hybrid-search, adaptive-retrieval, reranking-and-compression",
   "Conflicts with": "none"
  },
  "summary": "Rewrite, expand, or decompose the user query when its wording or scope does not match how documents are written.",
  "skills": [
   "rag-design"
  ],
  "role": "query",
  "tier": "T1"
 },
 {
  "slug": "hybrid-search",
  "kind": "pattern",
  "name": "Hybrid Search & Filtering",
  "skill": "rag-design",
  "meta": {
   "Role": "retrieval",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Hybrid RAG, Hybrid Search, Reciprocal Rank Fusion (RRF), Metadata Filtering",
   "Requires": "document-ingestion",
   "Pairs with": "reranking-and-compression, query-transformation, grounded-answers",
   "Conflicts with": "none"
  },
  "summary": "Combine lexical and vector retrieval with rank fusion, applying access and metadata filters before scoring.",
  "skills": [
   "rag-design"
  ],
  "role": "retrieval",
  "tier": "T1"
 },
 {
  "slug": "codebase-retrieval",
  "kind": "pattern",
  "name": "Codebase Retrieval",
  "skill": "rag-design",
  "meta": {
   "Role": "retrieval",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Repo Map, Structure-Aware Code Retrieval, Code RAG, Symbol Graph Retrieval",
   "Requires": "none",
   "Pairs with": "adaptive-retrieval, hybrid-search",
   "Conflicts with": "none"
  },
  "summary": "Retrieve code by its structure, symbols, definitions, and references, and let the agent search and open files, instead of embedding fixed-size text chunks.",
  "skills": [
   "rag-design"
  ],
  "role": "retrieval",
  "tier": "T1"
 },
 {
  "slug": "adaptive-retrieval",
  "kind": "pattern",
  "name": "Adaptive Retrieval Depth",
  "kw": "Deep Research Agent, FLARE",
  "skill": "rag-design",
  "meta": {
   "Role": "retrieval",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Adaptive RAG, Agentic RAG, Multi-hop RAG, Active Retrieval (FLARE)",
   "Requires": "none",
   "Pairs with": "query-transformation, corrective-retrieval, grounded-answers",
   "Conflicts with": "none"
  },
  "summary": "Choose per query between no retrieval, one pass, or a bounded multi-step search loop.",
  "skills": [
   "rag-design"
  ],
  "role": "retrieval",
  "tier": "T1"
 },
 {
  "slug": "reranking-and-compression",
  "kind": "pattern",
  "name": "Reranking & Context Compression",
  "skill": "rag-design",
  "meta": {
   "Role": "ranking",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Reranking, Cross-Encoder Reranking, Contextual Compression",
   "Requires": "hybrid-search",
   "Pairs with": "contextual-chunks, grounded-answers",
   "Conflicts with": "none"
  },
  "summary": "Rerank a wide candidate set with a stronger scorer and pass only the passages that fit the context budget.",
  "skills": [
   "rag-design"
  ],
  "role": "ranking",
  "tier": "T1"
 },
 {
  "slug": "corrective-retrieval",
  "kind": "pattern",
  "name": "Corrective Retrieval",
  "skill": "rag-design",
  "meta": {
   "Role": "ranking",
   "Domain": "rag",
   "Maturity": "emerging",
   "Min Tier": "Tier 2",
   "Aliases": "Retrieval Grading",
   "Requires": "reranking-and-compression",
   "Pairs with": "grounded-answers, adaptive-retrieval",
   "Conflicts with": "none"
  },
  "summary": "Grade the retrieved set and, when it is weak, retry another source, ask a clarifying question, or abstain.",
  "skills": [
   "rag-design"
  ],
  "role": "ranking",
  "tier": "T2"
 },
 {
  "slug": "grounded-answers",
  "kind": "pattern",
  "name": "Grounded Answers",
  "skill": "rag-design",
  "meta": {
   "Role": "generation",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 1",
   "Aliases": "Citation Grounding, Answer Verification, Reflection",
   "Requires": "none",
   "Pairs with": "corrective-retrieval, reranking-and-compression, retrieval-evaluation",
   "Conflicts with": "none"
  },
  "summary": "Bind each claim to a retrieved passage, verify citations in code, and abstain when evidence is insufficient.",
  "skills": [
   "rag-design"
  ],
  "role": "generation",
  "tier": "T1"
 },
 {
  "slug": "retrieval-evaluation",
  "kind": "pattern",
  "name": "Retrieval Evaluation",
  "skill": "rag-design",
  "meta": {
   "Role": "evaluation",
   "Domain": "rag",
   "Maturity": "established",
   "Min Tier": "Tier 0",
   "Aliases": "RAG evaluation, RAGAS, Golden Set",
   "Requires": "none",
   "Pairs with": "rag-baseline, grounded-answers, hybrid-search",
   "Conflicts with": "none"
  },
  "summary": "Measure ranking quality and pipeline gates on a golden set, attribute failures to a stage, and rerun on index changes.",
  "skills": [
   "rag-design"
  ],
  "role": "evaluation",
  "tier": "T0"
 },
 {
  "slug": "chunk-stuffing",
  "kind": "anti",
  "name": "Chunk Stuffing",
  "skill": "rag-design",
  "meta": {
   "Severity": "medium",
   "Domain": "rag",
   "Standards": "Lost in the Middle (Liu et al. 2023)",
   "Fix Patterns": "reranking-and-compression, retrieval-evaluation"
  },
  "summary": "Passing many raw retrieved chunks to the model without reranking or a budget, hoping the answer is somewhere in them.",
  "skills": [
   "rag-design"
  ]
 },
 {
  "slug": "technique-stacking",
  "kind": "anti",
  "name": "Technique Stacking",
  "skill": "rag-design",
  "meta": {
   "Severity": "medium",
   "Domain": "rag",
   "Standards": "RAG survey taxonomy (Gao et al. 2023)",
   "Fix Patterns": "rag-baseline, retrieval-evaluation"
  },
  "summary": "Enabling many advanced RAG techniques at once without a baseline or a per-technique measurement of what each one adds.",
  "skills": [
   "rag-design"
  ]
 },
 {
  "slug": "acl-post-filter",
  "kind": "anti",
  "name": "Permission Filtering After Retrieval",
  "skill": "rag-design",
  "meta": {
   "Severity": "critical",
   "Domain": "rag",
   "Standards": "OWASP LLM08:2025 Vector and Embedding Weaknesses, Indirect Prompt Injection (Greshake et al. 2023)",
   "Fix Patterns": "hybrid-search, document-ingestion, retrieval-evaluation"
  },
  "summary": "Searching the whole corpus and enforcing access afterwards, or treating retrieved text as trusted instructions.",
  "skills": [
   "rag-design"
  ]
 },
 {
  "slug": "stale-index",
  "kind": "anti",
  "name": "Stale Index",
  "skill": "rag-design",
  "meta": {
   "Severity": "high",
   "Domain": "rag",
   "Standards": "OWASP LLM08:2025 Vector and Embedding Weaknesses",
   "Fix Patterns": "document-ingestion, retrieval-evaluation"
  },
  "summary": "Letting the index drift from the source of record through missed deletions, missed edits, or mixed embedding versions.",
  "skills": [
   "rag-design"
  ]
 }
];
