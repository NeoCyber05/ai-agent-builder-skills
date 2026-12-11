## Agent engineering skills

For work on an AI agent system, match the requested deliverable to one primary skill.

| Deliverable | Skill |
|---|---|
| Start a new AI agent or AI workflow, decide whether it needs an agent, or redesign topology, model routing, memory, or capability boundaries, including whether it needs retrieval | `agent-architecture` |
| Design, extend, or debug a RAG pipeline (ingestion, chunking, retrieval, reranking, grounded answers, retrieval evals), or judge a named RAG technique | `rag-design` |
| Write agent instructions or design the structured final response and missing-data behavior | `agent-prompt-design` |
| Write tool descriptions and schemas, or change runtime behavior, tool authorization, server approval, compaction, prompt caching, or tracing | `agent-harness-engineering` |
| Change the client stream, progress, approval controls, reconnect, or voice playback, or build agent UI components such as tool call cards, plans, inboxes, agent trees, traces, or context meters | `agent-ui-ux` |
| Report evidence and remediation criteria for an existing system in a read-only review | `agent-system-audit` |
| Measure quality, reliability, latency, or cost with a benchmark and graders | `agent-evaluation` |

Read the selected skill and the files needed for the task. For a combined request, reuse what you already learned and consult a second skill when its deliverable begins. A request to fix a specific defect can start with the implementation skill that owns it. A request that combines a document corpus with agent memory or topology starts in `agent-architecture`, which hands the corpus pipeline to `rag-design` when that design begins.
