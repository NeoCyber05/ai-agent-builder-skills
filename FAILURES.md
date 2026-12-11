# Failure & Symptom Index (`FAILURES.md`)

Quick triage table mapping real production symptoms to the right skill and pattern.

| Symptom / Failure Signal | Primary Skill | Fix Pattern(s) | Anti-Pattern |
|---|---|---|---|
| Using ReAct loops or multi-agent frameworks for fixed classification, routing, or single-turn JSON extraction | `agent-architecture` | `augmented-llm`, `prompt-chaining`, `intent-routing` | `unnecessary-agent` |
| Paying for repeated inference and variable latency on deterministic pipelines | `agent-architecture` | `augmented-llm`, `prompt-chaining`, `intent-routing` | `unnecessary-agent` |
| Unit tests mock out every tool and LLM response, or eval runs only 1 trial on happy-path prompts | `agent-evaluation` | `multi-grader-eval-harness`, `otel-agent-tracing` | `mock-only-happy-path` |
| Same-family LLM judge scores verbose drafts blindly without binary rubrics or human calibration | `agent-evaluation` | `multi-grader-eval-harness`, `otel-agent-tracing` | `mock-only-happy-path` |
| Parallel subagents write overlapping files or state without a shared design | `agent-architecture` | `subagent-isolation`, single writer | `context-starved-subagents` |
| Subagents duplicate work or lose parent intent | `agent-architecture` | `orchestrator-workers`, `subagent-isolation` | `context-starved-subagents` |
| `while True` or `while stop_reason != 'end_turn'` loop with no `max_steps`, token cap, or loop detector | `agent-harness-engineering` | `bounded-fallback`, `error-compaction`, `state-machine-graph` | `unbounded-loop` |
| Unhandled `max_tokens` / `content_filter` stop reason causes empty tool-result API 400 crashes | `agent-harness-engineering` | `bounded-fallback`, `error-compaction`, `state-machine-graph` | `unbounded-loop` |
| Single agent simultaneously accesses private DB/files, fetches untrusted external content, and holds outbound email/HTTP/webhook tools | `agent-harness-engineering` | `break-lethal-trifecta`, `plan-then-execute-cfi`, `approval-interrupt`, `tool-authz-zero-trust` | `lethal-trifecta` |
| Untrusted web/email payload triggers exfiltration of private records | `agent-harness-engineering` | `break-lethal-trifecta`, `plan-then-execute-cfi`, `approval-interrupt`, `tool-authz-zero-trust` | `lethal-trifecta` |
| Monetary limits (`refund <= $50`), tenant IDs, or access controls enforced solely inside system prompt text | `agent-harness-engineering` | `tool-authz-zero-trust`, `typed-tool-contracts`, `approval-interrupt` | `prompt-only-guardrails` |
| LLM-editable JSON schema exposes `user_id`, `tenant_id`, or raw SQL/shell strings | `agent-harness-engineering` | `tool-authz-zero-trust`, `typed-tool-contracts`, `approval-interrupt` | `prompt-only-guardrails` |
| 1-to-1 wrapping of 40+ low-level REST endpoints forcing 6+ hops per user task | `agent-harness-engineering` | `workflow-consolidation`, `typed-tool-contracts` | `raw-api-dump` |
| Tools dump unpaginated multi-kilobyte JSON blobs or raw UUIDs straight into context | `agent-harness-engineering` | `workflow-consolidation`, `typed-tool-contracts` | `raw-api-dump` |
| Client shows success when the stream merely disconnects, or presents model text as verified runtime status | `agent-ui-ux` | [Runtime and client event contract](skills/agent-ui-ux/references/contracts/runtime-ui.md) | `cot-as-status` |
| Pending approval card vanishes on refresh, or a stale acknowledgement overwrites the active run | `agent-ui-ux` | [Runtime and client event contract](skills/agent-ui-ux/references/contracts/runtime-ui.md) | — |
| Approval prompts live only as plain chat text without durable `interrupt_id` or side-effect previews | `agent-harness-engineering` | `otel-agent-tracing`, `approval-interrupt` | `cot-as-status` |
| Over-engineered multi-step loop used for simple email classification or single-turn JSON extraction | `agent-architecture` | `augmented-llm` | — |
| Sequential execution of independent checks/searches creates multi-second wall-clock bottlenecks | `agent-architecture` | `parallelization` | — |
| Single giant prompt fails complex multi-stage rules that deterministic intermediate gates could catch | `agent-architecture` | `prompt-chaining` | — |
| Hidden control flow buried inside prompt prose causes unpredictable state skipping or lost approvals | `agent-architecture` | `state-machine-graph` | — |
| Agent forgets early user constraints or degrades abruptly after 10+ tool calls (context rot) | `agent-harness-engineering` | `context-compaction` | — |
| 300-line Python/Node stack traces flood context or cause agent to repeat identical invalid tool calls | `agent-harness-engineering` | `error-compaction` | — |
| Main agent reads many results to extract a few relevant facts | `agent-architecture` | `agentic-search`, `workflow-consolidation` | — |
| Agent passes 1 happy-path demo locally yet fails 40% of real multi-turn production runs (`pass^3` collapse) | `agent-evaluation` | `multi-grader-eval-harness` | — |
| Fixed pipeline breaks because user requests require variable multi-hop tool queries | `agent-architecture` | `react-loop` | — |
| Agent asks 'Should I send this?' only in text, or executes irreversible action immediately without pausing | `agent-harness-engineering` | `approval-interrupt` | — |
| Agent confuses past tenant preferences, forgets progress between sessions, or retains poisoned facts | `agent-architecture` | `tiered-memory` | — |
| Independent research tasks exceed one context window even after narrowing sources and results | `agent-architecture` | `orchestrator-workers`, `subagent-isolation` | — |
| No visibility into which tool, subagent, or retry caused a $5 run or 45-second timeout | `agent-harness-engineering` | `otel-agent-tracing` | — |
| Runtime changes tool definitions per request and loses provider prefix-cache reuse | `agent-harness-engineering` | `latency-and-prompt-caching` | — |
| Cache hit rate improved but user latency or successful-task cost was never compared | `agent-evaluation` | `performance-regression` | — |
| Agent loses global direction mid-run or repeats completed steps without a persisted task ledger | `agent-architecture` | `plan-and-execute` | — |
| Single-pass reports cite missing evidence or generated code fails schema/lint checks | `agent-architecture` | `evaluator-optimizer` | — |
| Dense-vector-only RAG misses exact product IDs/symbols or generates unsupported claims without citations | `agent-architecture` | `agentic-search` | — |
| Agent enters `while True` loop repeating identical failing tool calls until bill spikes or request times out | `agent-harness-engineering` | `bounded-fallback` | — |
| In-memory session dict (`SESSIONS = {}`) loses all run progress and pending approvals on server restart | `agent-harness-engineering` | `durable-execution` | — |
| Network timeout retry causes agent to create duplicate Jira tickets, duplicate refunds, or send email twice | `agent-harness-engineering` | `idempotent-effects` | — |
| Single bloated system prompt handles billing, legal, and tech support poorly while burning frontier model tokens | `agent-architecture` | `intent-routing` | — |
| Business logic, raw API loops, DB writes, and permission checks tangled together in one brittle script | `agent-harness-engineering` | `decoupled-agent-harness` | — |
| Single agent loop has DB read tool + web/email fetch tool + outbound email/HTTP/webhook tool simultaneously | `agent-harness-engineering` | `break-lethal-trifecta` | — |
| Untrusted document/message causes agent to add unrequested tool calls (`delete_file`, `send_email`) during adaptive replanning | `agent-harness-engineering` | `plan-then-execute-cfi` | — |
| Agent passes SSRF internal URLs (`169.254.169.254`), exceeds refund caps, or executes unsandboxed `subprocess(shell=True)` | `agent-harness-engineering` | `tool-authz-zero-trust` | — |
| Mounting multiple MCP servers floods prompt budget with hundreds of tool definitions or causes name collisions | `agent-harness-engineering` | `protocol-interop-mcp` | — |
| LLM invents nonexistent fields, passes spoofed user_id, or breaks tool parsers with malformed JSON | `agent-harness-engineering` | `typed-tool-contracts` | — |
| Final-answer JSON parses but its enum, required evidence, or missing-data behavior is inconsistent | `agent-prompt-design` | [Structured final responses](skills/agent-prompt-design/references/structured-responses.md) | — |
| A scheduled agent silently misses runs or runs the same job twice after restart | `agent-harness-engineering` | `background-runs`, `idempotent-effects` | — |
| A voice assistant keeps playing old queued audio after the user interrupts | `agent-ui-ux` | [Realtime voice turn taking](skills/agent-ui-ux/references/realtime-voice.md) | — |
| Agent spends 6 turns assembling IDs across micro-tools or hits context limits on raw API dumps | `agent-harness-engineering` | `workflow-consolidation` | — |
| Handoffs between agents lose required facts, bounce in loops, or blur who owns the conversation | `agent-architecture` | `multi-agent-topologies` | `context-starved-subagents` |
| Agent makes dozens of sequential tool calls and pastes every intermediate result into context | `agent-harness-engineering` | `code-as-action`, `workflow-consolidation` | `raw-api-dump` |
| Customer PII or secrets reach the model, logs, or a rendered output link | `agent-harness-engineering` | `io-guardrails`, `break-lethal-trifecta` | `prompt-only-guardrails` |
| A prompt or model change passes offline evals but degrades real traffic with no fast rollback | `agent-evaluation` | `production-rollout`, `incident-regression` | — |
| Agent calls APIs with a shared admin key or forwards the user's token, so logs cannot tell who acted for whom | `agent-harness-engineering` | `delegated-identity`, `tool-authz-zero-trust` | `prompt-only-guardrails` |
| System prompt grows with procedures for every task type, or the wrong playbook loads on unrelated requests | `agent-prompt-design` | [Packaging instructions as skills](skills/agent-prompt-design/references/instruction-packaging.md) | — |
| An unattended agent job stops running and nobody notices until a user complains | `agent-harness-engineering` | `background-runs` | — |
| Streamed answer jumps while it writes, auto-scroll drags the reader down, or a loader keeps saying "Thinking" after a failure | `agent-ui-ux` | [Streamed answer](skills/agent-ui-ux/references/components/streamed-answer.md), [thinking status](skills/agent-ui-ux/references/components/thinking-status.md) | `cot-as-status` |
| Every tool call is dumped as raw JSON in the chat, or failed calls disappear and leave a wrong answer unexplained | `agent-ui-ux` | [Tool call card](skills/agent-ui-ux/references/components/tool-call-card.md) | — |
| A multi-agent run is one interleaved log, so nobody can tell which sub-agent is stuck, waiting, or expensive | `agent-ui-ux` | [Agent tree, lanes, and handoffs](skills/agent-ui-ux/references/components/agent-tree.md), [trace waterfall](skills/agent-ui-ux/references/components/trace-waterfall.md) | — |
| Agent UI components shift rows on every status tick, lose keyboard focus after a decision, or ignore reduced motion | `agent-ui-ux` | [Component spec standard](skills/agent-ui-ux/references/components/spec-standard.md) | — |
| Exact identifiers (error codes, SKUs) return nothing from a vector-only retriever | `rag-design` | `hybrid-search` | — |
| RAG answers cite passages that do not support the claim, or answer questions the corpus cannot answer | `rag-design` | `grounded-answers`, `corrective-retrieval` | — |
| Retrieval searches the whole corpus and filters permissions afterwards; restricted text reaches answers | `rag-design` | `hybrid-search`, `document-ingestion` | `acl-post-filter` |
| Deleted or edited documents still appear in answers; vectors from two embedding models share one index | `rag-design` | `document-ingestion` | `stale-index` |
| Top-20 raw chunks stuffed into every prompt; answer ignores the relevant passage | `rag-design` | `reranking-and-compression` | `chunk-stuffing` |
| GraphRAG, HyDE, and RAPTOR enabled with no baseline or per-technique eval | `rag-design` | `rag-baseline`, `retrieval-evaluation` | `technique-stacking` |
