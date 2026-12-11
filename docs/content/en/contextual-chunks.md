# Contextual & Parent-Child Chunks (`contextual-chunks`)

> **Role:** `indexing` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Contextual Retrieval, Parent-Child Retrieval, Small-to-Big, Hierarchical RAG | **Requires:** chunking-strategy | **Pairs with:** hybrid-search, reranking-and-compression | **Conflicts with:** none

**Summary:** Search small chunks enriched with document context, then return the larger parent section to the model.

**Use when:**
- Chunks lose meaning out of their document, for example "revenue grew 3%" without the company or quarter
- The matching sentence is found but the answer needs the surrounding section

**Avoid when:**
- Chunks are already self-contained records
- The context budget cannot fit parent sections for the needed top-k

## Problem & Forces

A chunk that matches well is often too small to answer from, and a chunk large enough to answer from often matches poorly.
- **Precision of Small vs. Completeness of Large:** Searching small units finds the exact sentence; answering needs the section around it.
- **Index-Time Cost vs. Query-Time Quality:** Generating a context sentence per chunk costs one model call per chunk at index time.
- **Context Budget:** Returning parents multiplies tokens per retrieved hit.

## Two moves

1. **Contextual retrieval.** Before embedding and lexical indexing, prepend a short model-written note that situates the chunk in its document (which entity, which period, which section). Anthropic reports the top-20 retrieval failure rate falling from 5.7% to 3.7% with contextual embeddings, to 2.9% when contextual BM25 is added, and to 1.9% when reranking is added too. Caching the document prompt reduces the index-time cost.
2. **Parent-child retrieval (small-to-big).** Index child chunks, keep a map to the parent section, and pass the parent (or a window around the hit) to the model. Hierarchical RAG applies the same idea in levels: find the section, then the passage inside it.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** The context note for each chunk, from the full document.
- **Deterministic Code Enforces:** Child-to-parent mapping, deduplication when several children share a parent, the token budget for parents, and storing the context note's model version.

## Implementation Invariants

- Index the context note with the chunk for both vector and lexical retrieval, but cite the original chunk text, not the generated note.
- Deduplicate parents before building the context; count tokens after expansion.
- Regenerate context notes when the document changes, using the same sync path as ingestion.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Repeated parents | Context holds the same section several times | Deduplicate by parent id before assembly |
| Hallucinated context note | Chunk retrieved for the wrong entity | Generate notes from the full document; spot-check a sample |
| Parent overflow | Context budget exceeded, later evidence cut | Cap parent size or return a window around the hit |

## Trade-offs

- **Latency / Cost:** Index-time model calls for context notes; more tokens per query for parents.
- **Complexity:** Medium; parent maps and note regeneration.
- **Reliability / Security:** Improves recall and faithfulness when measured; notes must inherit the chunk's permissions.

## Verification Signals

- Recall@k and citation support with versus without context notes, and with versus without parent expansion, plus tokens per answer.

## References

- https://www.anthropic.com/news/contextual-retrieval
- https://arxiv.org/abs/2312.10997
