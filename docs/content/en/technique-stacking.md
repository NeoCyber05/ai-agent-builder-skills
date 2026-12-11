# Anti-Pattern: Technique Stacking (`technique-stacking`)

> **Severity:** `medium` | **Domain:** `rag` | **Standards:** RAG survey taxonomy (Gao et al. 2023)
> **Fix Patterns:** `rag-baseline`, `retrieval-evaluation`

**Summary:** Enabling many advanced RAG techniques at once without a baseline or a per-technique measurement of what each one adds.

**Symptoms:**
- HyDE, multi-query, GraphRAG, RAPTOR, and corrective retrieval all switched on in the first release
- Latency and cost creep up with each release while nobody can say which component fails
- Failures cannot be attributed to a stage because no per-stage logs or golden set exist

## Why It Fails

Each technique adds latency, cost, and failure modes of its own, and gains do not add up: query expansion can undo a reranker's precision, and graph extraction errors can override correct chunks. Without a baseline, a regression from one technique hides behind a gain from another.

## Detection Signals in Audits

- Pipeline configuration lists several query, indexing, and post-retrieval techniques with no recorded eval per technique.
- No golden set, or a golden set without no-answer and restricted-access cases.

## Remediation

Return to the smallest pipeline that passes the gates (`rag-baseline`). Re-add techniques one at a time, each justified by a measured gap at a specific stage of the evidence trace and kept only if its before-and-after delta on the golden set clears the threshold at acceptable latency and cost (`retrieval-evaluation`).
