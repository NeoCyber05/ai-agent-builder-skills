# Orchestrator-Workers (`orchestrator-workers`)

> **Role:** `coordination` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Manager Pattern, Agents-as-Tools, Coordinator-Subagents | **Requires:** none | **Pairs with:** subagent-isolation, bounded-fallback | **Conflicts with:** none

**Summary:** Central orchestrator decomposes open tasks, dispatches independent subagents with isolated contexts, and synthesizes verified findings.

**Use when:**
- Tasks are read-heavy and branch dynamically across independent sources that would exceed a single context window
- High task value justifies ~15x chat token usage in exchange for parallel breadth and isolated contexts

**Avoid when:**
- Subtasks tightly share mutable write state (e.g., editing coupled code modules where implicit decisions collide)
- A single-threaded agent with compaction or a fixed parallelization workflow solves the problem

## Problem & Forces

A single context window bottlenecks wide, exploratory research, yet naive multi-agent frameworks fail frequently from misaligned assumptions, duplicated effort, and runaway token spend.
- **Context Capacity vs. Token Cost:** Parallel workers can handle more independent evidence per run and duplicate context, inference, and synthesis. Anthropic reported roughly 15x chat tokens for its multi-agent research workload and roughly 4x for agents in that setting. Measure on your own tasks.
- **Parallel Isolation vs. Shared Write Coherence:** Read-heavy fan-out thrives on isolated subagent windows; coupled write tasks suffer conflicting implicit decisions (Cognition 2025).
- **Dynamic Delegation vs. Coordination Failure (`MAST FC1–FC3`):** Vague subagent briefs cause step repetition, duplicate searches, and premature stopping.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Lead orchestrator decomposes the objective into non-overlapping subagent briefs (objective, output format, tool scope, explicit stopping boundary) and synthesizes returned summaries.
- **Deterministic Code Enforces:** Bounds `max_subagents`, `max_turns_per_worker`, and total token/USD budget; isolates subagent tool permissions (read-only where possible); tags telemetry with `subagentRunId`; and tracks partial failures.

## Implementation Invariants

- Require each delegated brief to specify **scope boundaries, expected output schema, and what NOT to duplicate**.
- Restrict workers on exploratory tasks to read-only or partitioned write scopes so two workers never clobber shared artifacts.
- Return concise synthesized artifacts (plus citations/paths) rather than raw worker transcripts (`subagent-isolation`).

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Conflicting implicit assumptions | Two coding workers produce incompatible interfaces | Keep tightly coupled write tasks in one linear agent + compaction |
| Duplicate parallel work / runaway cost | 5 workers search the same queries burning 15x+ tokens | Explicit non-overlapping subagent briefs + hard global token/fan-out cap |

## Trade-offs

- **Latency / Cost:** Very high token cost (~15x baseline chat); wall-clock latency improves via parallel worker execution.
- **Complexity:** High (coordination specs, budget attribution, partial synthesis, tracing).
- **Reliability / Security:** Must isolate untrusted-data reader workers from privileged write tools (`break-lethal-trifecta`).

## Verification Signals

- Multi-agent eval checks both end-result accuracy and worker duplication rate / total USD per run against single-agent baseline.

## References

- https://www.anthropic.com/research/multi-agent-research-system
- https://cognition.com/blog/dont-build-multi-agents
- https://arxiv.org/html/2503.13657v3
