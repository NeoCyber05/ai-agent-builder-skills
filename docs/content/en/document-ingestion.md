# Document Ingestion & Freshness (`document-ingestion`)

> **Role:** `ingestion` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Index Sync, Document Parsing Pipeline, Re-embedding Migration | **Requires:** none | **Pairs with:** chunking-strategy, hybrid-search, retrieval-evaluation | **Conflicts with:** none

**Summary:** Parse sources with structure, attach metadata and permissions, and keep the index in sync with edits, deletions, and embedding versions.

**Use when:**
- Sources change after the first index build, or documents carry per-user or per-tenant access rules
- Documents include tables, scans, slides, or nested sections that plain text extraction flattens

**Avoid when:**
- The corpus is a one-time, static, public snapshot: a single scripted build with a recorded version is enough

## Problem & Forces

Retrieval quality and safety are capped by what ingestion produces. A chunk without its permissions, version, or structure cannot be filtered, cited, or refreshed correctly.
- **Freshness vs. Cost:** Re-indexing on every change keeps answers current but costs parsing and embedding calls; batch syncs are cheaper but serve stale text.
- **Parse Fidelity vs. Speed:** Layout-aware parsing and OCR keep tables and headings but are slower than raw text extraction.
- **Atomic Switch vs. Storage:** Building a new versioned index before switching avoids mixed states but doubles storage during migration.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Optional enrichments, such as a document summary, a chunk context sentence, or a figure caption, each stored with the model version that produced it.
- **Deterministic Code Enforces:** Parsing, deduplication, metadata and permission capture, change detection, deletion propagation, index versioning, and the atomic switch after evals pass.

## Implementation Invariants

- Every chunk carries source id, source version or checksum, timestamp, section path, and the access principals copied from the source system.
- Sync incrementally from change events or checksums. A deleted source writes a tombstone that removes its chunks from every index, including the lexical index and caches.
- Re-embedding with a new model builds a new index version; switch atomically after the golden-set eval passes. Never mix vectors from two embedding models in one index.
- Log the index version with every query so the evidence trace can find what was searchable at the time.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Deletion not propagated | Removed policy still quoted | Tombstones applied to every index and cache, plus a deletion test |
| Missing permissions on chunks | Restricted text reachable by any user | Reject chunks without access metadata at ingestion |
| Flattened tables | Numbers from tables answered wrongly | Layout-aware parsing or table-to-markdown conversion |
| Near-duplicate documents | Top-k filled with copies of one page | Deduplicate by checksum or near-duplicate hashing |

## Trade-offs

- **Latency / Cost:** Ingestion cost scales with change rate; query latency unaffected.
- **Complexity:** Medium to high; sync, versioning, and permission mapping need ownership.
- **Reliability / Security:** Required for correct access control and for answers that reflect current sources.

## Verification Signals

- Deletion propagation test: a deleted source returns zero chunks from every index within the agreed delay.
- Permission coverage: 100% of chunks carry access metadata.
- Golden-set rerun on each new index version before the switch, with the version recorded.

## References

- https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- https://arxiv.org/abs/2312.10997
