# Anti-Pattern: Raw Micro-API Wrapping & Unbounded Tool Dumps (`raw-api-dump`)

> **Severity:** `medium` | **Domain:** `tools` | **Standards:** Anthropic Writing Effective Tools
> **Fix Patterns:** `workflow-consolidation`, `typed-tool-contracts`

**Summary:** Exposing fine-grained CRUD endpoints verbatim and returning unpaginated raw payloads that bloat context and waste turns.

**Symptoms:**
- 1-to-1 wrapping of 40+ low-level REST endpoints forcing 6+ hops per user task
- Tools dump unpaginated multi-kilobyte JSON blobs or raw UUIDs straight into context

## Why It Fails

Models waste attention deciphering bloated payloads and chaining redundant ID lookups, accelerating context rot and inflating token bills while raising selection errors across overlapping schemas.

## Detection Signals in Audits

- Tool definitions exceed ~20 similar CRUD endpoints without domain grouping or workflow consolidation.
- Tool handlers call `json.dumps(rows)` without `limit`, field projection, or byte truncation.

## Remediation

Consolidate common multi-step lookups into coarse-grained workflow tools and enforce concise semantic outputs with pagination (`workflow-consolidation`).
