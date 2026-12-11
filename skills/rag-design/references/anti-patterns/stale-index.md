# Anti-Pattern: Stale Index (`stale-index`)

> **Severity:** `high` | **Domain:** `rag` | **Standards:** OWASP LLM08:2025 Vector and Embedding Weaknesses
> **Fix Patterns:** `document-ingestion`, `retrieval-evaluation`

**Summary:** Letting the index drift from the source of record through missed deletions, missed edits, or mixed embedding versions.

**Symptoms:**
- Deleted or superseded documents still appear in answers and citations
- Answers differ between replicas or regions of the same index
- Quality drops after an embedding model upgrade because old and new vectors share one index
- Nobody can tell which index version served a given answer

## Why It Fails

Retrieval returns whatever the index holds. Without deletion propagation, withdrawn content keeps being served, including content removed for legal or access reasons. Vectors from different embedding models live in different spaces; mixing them makes similarity scores meaningless for part of the corpus.

## Detection Signals in Audits

- Batch re-index jobs with no deletion handling or tombstones.
- No index version in query logs.
- Embedding model changed in configuration without a new index build.

## Remediation

Sync incrementally with tombstones applied to every index and cache. Build a new index version for any embedding model change and switch atomically after the golden-set eval passes (`document-ingestion`). Log the index version per query, and rerun the golden set on each version (`retrieval-evaluation`).
