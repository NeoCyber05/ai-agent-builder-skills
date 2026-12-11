# Hybrid Search & Filtering (`hybrid-search`)

> **Role:** `retrieval` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Hybrid RAG, Hybrid Search, Reciprocal Rank Fusion (RRF), Metadata Filtering | **Requires:** document-ingestion | **Pairs with:** reranking-and-compression, query-transformation, grounded-answers | **Conflicts with:** none

**Summary:** Combine lexical and vector retrieval with rank fusion, applying access and metadata filters before scoring.

**Use when:**
- Queries mix exact identifiers (error codes, SKUs, clause numbers, function names) with paraphrased descriptions
- Documents have per-user access rules or useful metadata such as product, date, or language

**Avoid when:**
- A single retriever already meets the recall target on both identifier and paraphrase subsets

## Problem & Forces

Dense vectors match meaning and miss rare exact strings; lexical search matches exact strings and misses synonyms.
- **Precision vs. Recall:** Each retriever fails on queries the other handles.
- **Two Indexes vs. Operations Cost:** Lexical and vector indexes must stay in sync through the same ingestion path.
- **Filter Selectivity vs. ANN Recall:** Very selective filters can starve approximate nearest-neighbor search of candidates.

## Core Mechanism & Responsibility Split

Run both retrievers with the same filters, then fuse. Reciprocal rank fusion scores each document as the sum over result lists of 1 / (k + rank), with k = 60 in the original paper, where k was near-optimal but not critical. It needs no score calibration between retrievers. A weighted sum of normalized scores is an alternative when tuned on the golden set.

- **LLM Proposes:** The query text only (raw or transformed).
- **Deterministic Code Enforces:** Both retrievers, access and metadata filters inside each retriever before scoring, fusion, the candidate count passed to reranking, and stable chunk ids with source metadata.

## Implementation Invariants

- Apply access filters inside the retriever, before scoring and top-k. Restricted chunks never become candidates.
- Use the same chunk ids in both indexes so fusion and citations agree.
- Test identifier queries and paraphrase queries as separate golden subsets.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Post-retrieval permission filter | Restricted text in context, or too few results after filtering | Filter inside each retriever before scoring |
| Indexes out of sync | A chunk found lexically has no vector, or the reverse | One ingestion path writes both, with the same index version |
| Selective filter starves ANN | Few or no candidates for narrow metadata | Pre-filtered search support, partitioned indexes, or exact search for small partitions |

## Trade-offs

- **Latency / Cost:** Two retrievals per query, usually run in parallel.
- **Complexity:** Medium; two indexes and fusion.
- **Reliability / Security:** Large recall gains on mixed query sets; the main place where access control is enforced.

## Verification Signals

- Recall@k on identifier and paraphrase subsets for lexical only, vector only, and fused.
- ACL leakage gate: zero restricted chunks in context for restricted-access cases.

## References

- http://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
- https://arxiv.org/abs/2104.08663
- https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
