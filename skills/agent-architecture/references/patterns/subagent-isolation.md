# Subagent Context Isolation (`subagent-isolation`)

> **Role:** `context` | **Domain:** `context-memory` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Context Compression via Subagents, Clean-Window Delegation | **Requires:** none | **Pairs with:** orchestrator-workers | **Conflicts with:** none

**Summary:** Offload heavy search or document-reading exploration to isolated child context windows that return only compact cited summaries.

**Use when:**
- Exploring broad files, logs, or web sources would pollute the primary reasoning context with raw noise
- Subtasks are predominantly read/analysis work whose intermediate search traces are not needed by the parent

**Avoid when:**
- The child task needs the parent's full nuanced conversational history or modifies tightly coupled shared state
- Task complexity is small enough that 2–3 direct tool calls in the main window suffice

## Problem & Forces

Heavy exploratory reading fills a single context window with dead ends and raw snippets, starving the final synthesis turn.
- **Clean Parent Attention vs. Context Fragmentation:** The parent agent receives distilled conclusions, yet loses visibility into intermediate clues if the summary is weak.
- **Read Isolation vs. Total Token Spend:** Each subagent builds its own KV prefix and consumes additional tokens.
- **Untrusted Input Quarantine:** Exploratory subagents can be restricted to read-only tools while touching untrusted text.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Parent issues a bounded exploration prompt with explicit output schema (`{findings, citations, gaps}`); subagent searches in a clean window and returns the condensed payload.
- **Deterministic Code Enforces:** Instantiates an isolated message list (no parent clutter), strips write/egress tools from read-only explorer subagents, enforces `max_subagent_turns`, and attaches `subagentRunId` to trace/UI events.

## Implementation Invariants

- Do not forward the parent's full raw history unless strictly required; pass only the task brief and relevant constraints.
- Force structured return contracts containing verifiable references (URLs, `file:line`, quotes) so the parent does not hallucinate missing evidence.
- Strip write/exfiltration capabilities from subagents reading untrusted external content (`break-lethal-trifecta`).

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Over-compressed subagent report | Parent lacks key caveat or exact file path | Require structured citation/evidence fields in subagent output schema |
| Spawning subagent for trivial lookup | 2x latency & cold cache overhead for 1 grep | Keep simple 1–2 hop reads in main context |

## Trade-offs

- **Latency / Cost:** Adds cold-start prompt cost per subagent; saves parent window tokens on massive reads.
- **Complexity:** Medium (child trace correlation, output schema enforcement).
- **Reliability / Security:** Excellent quarantine boundary for untrusted read operations.

## Verification Signals

- Parent context token count remains bounded (< 50% window) while preserving 100% of verified citation provenance.

## References

- https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- https://www.anthropic.com/research/multi-agent-research-system
