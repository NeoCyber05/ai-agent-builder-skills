---
name: agent-architecture
description: >-
  Use when starting a new AI agent or AI workflow, or when an existing system needs a substantial change to its architecture, orchestration, model routing, memory, or capability boundaries, including whether it needs retrieval. RAG pipeline design, tool authoring, runtime controls, audit-only findings, client UX, and benchmarks have separate workflows.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# Agent Architecture

Choose the simplest architecture that meets the task's requirements, error tolerance, latency, and cost. Preserve the product's existing interfaces and constraints when redesigning it.

## Establish the scope

For a new system or substantial architecture change, read the brief, relevant code, and prior decisions first. Identify who uses it, the first task it must complete end to end, its input and expected outcome, and what it is allowed to read or change.

If a missing answer would change the first release, pipeline, or permissions, ask the most consequential question first and explain what it changes. Wait for the answer before building the affected path. Reuse answers already in the request or project, and state reasonable defaults for reversible technical choices. A focused architecture question can go straight to the relevant decision.

## Choose the architecture

1. **Test the need for autonomy.** Use deterministic code when the decision rules are known. For fixed classification or extraction that needs a model, start with [one structured call](references/patterns/augmented-llm.md). Use a fixed chain or graph when the steps are enumerable. Consider an adaptive loop when the next action depends on tool observations.
2. **Choose the decision boundaries.** Read the [pattern index](references/pattern-index.md) for the specific decision and open only the relevant cards. Use the [glossary](references/glossary.md) when sources name one concept differently. For existing systems, inspect the current decision path and locate the bottleneck before changing topology.
3. **Keep shared writes single-owner.** Prefer one agent for coupled state. Use parallel tasks when their inputs and effects are independent. Give each worker a focused task, required context, allowed tools, and a clear output contract. Choose any [multi-agent topology](references/patterns/multi-agent-topologies.md) by who owns control. Compare latency, total tokens, and task quality on representative work before adding workers or stronger models.
4. **Make context deliberate.** Decide what the model needs from the current turn, retrieval, and durable memory. Keep conversation state separate from [long-term memory](references/contracts/runtime-memory.md). Decide which task-level capabilities the agent needs. The harness workflow writes their tool descriptions, schemas, and result shapes. Use [model routing](references/patterns/intent-routing.md) only when distinct work classes justify measured quality and cost differences. When the design needs a document corpus, decide what comes from memory versus the corpus here, and hand the corpus pipeline (ingestion, indexing, retrieval, grounding, and retrieval evals) to the `rag-design` workflow.
5. **Define the runtime handoff.** The model proposes actions. The [harness contract](references/contracts/agent-harness.md) assigns validation, authorization, and side effects to application code. Use [production tiers](references/standards/production-tiers.md) when operational risk drives the design. Inspect the [untrusted input and egress boundary](references/patterns/break-lethal-trifecta.md) when private data, untrusted input, and outbound actions coexist.

## Summarize before building

For a new system or substantial architecture change, present a short summary to the user before writing implementation code or scaffolding. Include these five parts:

1. **First release.** Name the user, first end-to-end task, input, and expected result.
2. **Pipeline.** Include a fenced `mermaid` block containing a `flowchart` in every pipeline summary, including linear workflows. Draw the ordered steps from input to outcome and label deterministic code, model calls, named tools, and human decisions where they occur. Show missing-input and failure branches that change the outcome.
3. **Tools and data.** List the workflow's tools, the step that uses each one, its data source or destination, and its read or write access and approval needs. Mark existing versus new tools. If the workflow needs no tools, say so explicitly.
4. **Build order.** Name the selected architecture and why it fits. Identify the first end-to-end path to build and what it depends on. Include retrieval, memory, multiple agents, or the [client event boundary](references/contracts/runtime-ui.md) when the design needs them.
5. **Verification and open decisions.** Give observable pass criteria for the main path and relevant failure paths. State material assumptions, risks, and any decisions that still need the user's input.

When implementation is requested and the decisions it depends on are resolved, continue after sharing the summary. Build the first end-to-end path and verify it against those criteria. Consult the specialized skills as their deliverables begin. For design-only work, return the design and write a file when requested. For a focused architecture decision, return the choice, rationale, and evidence that would justify added complexity.
