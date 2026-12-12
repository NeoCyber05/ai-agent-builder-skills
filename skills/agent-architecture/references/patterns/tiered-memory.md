# Tiered Memory (`tiered-memory`)

> **Role:** `memory` | **Domain:** `context-memory` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Working-Episodic-Semantic Memory, Scratchpad Persistence, LangGraph Store Separation | **Requires:** none | **Pairs with:** durable-execution, context-compaction | **Conflicts with:** none

**Summary:** Separate ephemeral turn context, per-thread checkpoints, and tenant-isolated long-term memory records with provenance and TTL.

**Use when:**
- Agents span multiple sessions or hours of work and must recall verified facts, decisions, or progress cleanly
- Multi-tenant systems must prevent cross-user leakage or persistent memory poisoning

**Avoid when:**
- Stateless single-turn tasks needing no persistence beyond one HTTP request
- Storing raw conversation logs forever in long-term vector memory without curation or TTL

## Problem & Forces

Dumping everything into a vector DB or cramming all past sessions into chat history degrades relevance, breaks multi-tenant boundaries, and enables persistent injection (`ASI06`).
- **Continuity vs. Context Rot:** External structured notes (`progress`, `decisions`) survive compaction and restarts without bloating every prompt.
- **Personalization vs. Tenant Isolation:** Long-term recall requires strict hard-key isolation (`tenant_id`, `user_id`) enforced outside the LLM.
- **Adaptivity vs. Memory Poisoning:** Writing unverified external inputs straight into long-term memory creates permanent prompt-injection backdoors.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Writes concise structured notes (progress checklist, explicit verified preferences) or queries scoped memory tools.
- **Deterministic Code Enforces:** Enforces 3 tiers (`Turn Window`, `Thread Checkpointer`, `Tenant-Scoped Store` per `contracts/runtime-memory.md`), applies DB-level `tenant_id` predicates *before* retrieval, stamps `provenance` + `trust_level` + `ttl`, and blocks untrusted text from mutating policy memory.

## Implementation Invariants

- Never merge short-term `thread_id` checkpoints with cross-session `Store` memory in one unstructured table.
- Always enforce `tenant_id` / ACL filters in database query predicates before similarity ranking.
- Tag every persisted memory with `source_type` (`user_explicit | tool_verified | external_untrusted`) and TTL expiration.
- Use provenance and effective time when facts disagree. Record observation time separately if late-arriving corrections are possible. Let newer reports supersede earlier facts only when their authority and scope support the change.
- Resolve active recall against that validity record. Remove deleted or expired entries from retrieval indexes and derived caches under the same retention policy. Historical validity never grants permission to retain erased data.
- Consolidate off the hot path. A background job merges duplicate notes, resolves superseded facts, and drops expired ones between sessions, so the live turn only reads. Consolidation writes go through the same provenance and trust checks as live writes.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Cross-tenant memory leak | User A retrieves User B facts from shared vector index | Mandatory DB-layer metadata filter on `tenant_id` |
| Persistent memory poisoning (`ASI06`) | Untrusted webpage plants persistent rule in memory | Quarantine external-sourced facts; block policy writes without verification |

## Trade-offs

- **Latency / Cost:** Low lookup cost when bounded; saves huge tokens over replaying stale histories.
- **Complexity:** Medium (3-tier storage schema, provenance metadata, TTL cleanup).
- **Reliability / Security:** Crucial protection against multi-tenant leaks and persistent injection.

## Verification Signals

- Exercise cross-tenant retrieval, an explicit user correction, an expired item, and deletion followed by a new session. Compare recall quality with and without durable memory.

## References

- https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
- https://docs.langchain.com/oss/python/langgraph/persistence
