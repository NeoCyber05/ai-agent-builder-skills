# Conceptual Contract: Runtime <-> Memory & Retrieval

Defines strict lifecycle, isolation, and provenance boundaries between short-term execution state and long-term persistent memory / RAG stores.

## Hard Separation: Session/Thread State vs. Long-Term Memory Store

| Property | Session / Thread State | Long-Term Memory Store |
|---|---|---|
| **Scope** | Single `thread_id` / run execution | Cross-session (`tenant_id`, `user_id`, or `project_id`) |
| **Mutability** | Append-only event log + super-step checkpoints | Curated records with upsert, version, TTL, and deletion |
| **Purpose** | Crash recovery, time travel, HITL pause/resume | Episodic history, user preferences, verified domain facts |
| **Failure Risk if Merged** | Unbounded context bloat; cross-turn stale scratchpad | Cross-tenant data leak; persistent memory poisoning (`ASI06`) |

## Required Record Attributes

1. **`SessionCheckpoint`:**
   - `thread_id`, `run_id`, `step_seq` (monotonically increasing), `status`, `serialized_state`, `pending_interrupt_id`, `created_at`
2. **`MemoryRecord`:**
   - `record_id`, `tenant_id` (mandatory isolation key), `owner_id`, `memory_type` (`semantic | episodic | procedural`)
   - `provenance`: `{ source_type: user_explicit | tool_verified | agent_inferred | external_untrusted, source_ref, created_at }`
   - `trust_level`: `trusted | untrusted_data`
   - `ttl_expires_at` plus validity or supersession fields when source facts can change

## Safety & Retrieval Invariants

- **Mandatory Tenant Filtering at Query Layer:** Enforce `tenant_id` / ACL predicates inside the vector/SQL index filter *before* similarity ranking—never rely on LLM post-filtering.
- **Quarantine Untrusted Inferred Memories:** Information extracted from external web pages/emails (`external_untrusted`) MUST NOT overwrite high-privilege behavioral rules or preferences without verification (`OWASP ASI06`).
- **Compaction and Retention:** Compact the model's input projection separately from checkpoint retention. Apply authorized expiration or deletion to the store and its indexes. Rebuild from retained records on recovery and surface a missing prerequisite when deleted state is required.
