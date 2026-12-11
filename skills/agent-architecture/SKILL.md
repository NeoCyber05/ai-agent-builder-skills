---
name: agent-architecture
description: >-
  Decide whether to use an AI agent or a simpler workflow, and design agent orchestration, model routing, RAG, context, memory, or capability boundaries. Use for design decisions and topology changes. Tool authoring, runtime controls, audit-only findings, client UX, and benchmarks have separate workflows.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# Agent Architecture

Choose the simplest architecture that meets the task's requirements, error tolerance, latency, and cost. Preserve the product's existing interfaces and constraints when redesigning it.

1. **Test the need for autonomy.** Use deterministic code when the decision rules are known. For fixed classification or extraction that needs a model, start with [one structured call](references/patterns/augmented-llm.md). Use a fixed chain or graph when the steps are enumerable. Consider an adaptive loop when the next action depends on tool observations.
2. **Choose the decision boundaries.** Read the [pattern index](references/pattern-index.md) for the specific decision and open only the relevant cards. Use the [glossary](references/glossary.md) when sources name one concept differently. For existing systems, inspect the current decision path and locate the bottleneck before changing topology.
3. **Keep shared writes single-owner.** Prefer one agent for coupled state. Use parallel tasks when their inputs and effects are independent. Give each worker a focused task, required context, allowed tools, and a clear output contract. Choose any [multi-agent topology](references/patterns/multi-agent-topologies.md) by who owns control. Compare latency, total tokens, and task quality on representative work before adding workers or stronger models.
4. **Make context deliberate.** Decide what the model needs from the current turn, retrieval, and durable memory. Keep conversation state separate from [long-term memory](references/contracts/runtime-memory.md). Decide which task-level capabilities the agent needs. The harness workflow writes their tool descriptions, schemas, and result shapes. Use [model routing](references/patterns/intent-routing.md) only when distinct work classes justify measured quality and cost differences.
5. **Define the runtime handoff.** The model proposes actions. The [harness contract](references/contracts/agent-harness.md) assigns validation, authorization, and side effects to application code. Use [production tiers](references/standards/production-tiers.md) when operational risk drives the design. Inspect the [untrusted input and egress boundary](references/patterns/break-lethal-trifecta.md) when private data, untrusted input, and outbound actions coexist.

Return the selected architecture, responsibility split, key risks, and evidence that would justify added complexity. Include the [client event boundary](references/contracts/runtime-ui.md) when the product requires streaming or interactive controls. Write a design file when the requested deliverable calls for one. Carry existing decisions into any requested implementation or benchmark.
