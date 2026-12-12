# Knowledge Graph Retrieval (`knowledge-graph-retrieval`)

> **Role:** `indexing` | **Domain:** `rag` | **Maturity:** `emerging` | **Min Tier:** `Tier 2`
> **Aliases:** Graph RAG, GraphRAG, LightRAG, HippoRAG | **Requires:** document-ingestion | **Pairs with:** summary-tree-index, hybrid-search | **Conflicts with:** none

**Summary:** Extract entities and relations into a graph when answers depend on connections that chunk similarity cannot find.

**Use when:**
- The golden set has relation questions (who owns what, which components depend on which) or corpus-wide sensemaking questions that fail at the candidate stage
- The budget covers model-based extraction over the corpus and its updates

**Avoid when:**
- Lookups of facts stated in one passage dominate the query mix
- A structured source of the relations already exists: query it directly

## Problem & Forces

Similarity search finds passages that look like the question. It does not join facts spread across documents.
- **Relational Recall vs. Extraction Cost:** Building the graph takes model calls over every chunk, repeated as the corpus changes.
- **Extraction Errors vs. Coverage:** Wrong entity merges or missed relations silently change answers.
- **Update Cost:** Some designs rebuild community summaries on change; incremental designs trade completeness for cost.

## Core Mechanism & Responsibility Split

GraphRAG uses a model to extract an entity graph from the corpus, groups closely related entities into communities, and pregenerates a summary for each community. Corpus-wide questions are answered by combining partial answers from community summaries. LightRAG combines the graph with vector retrieval at two levels, specific entities and broader themes, and supports incremental updates. HippoRAG builds the graph with model-based open information extraction and ranks nodes with Personalized PageRank seeded by the entities in the query; HippoRAG 2 adds passage nodes to the same graph so the walk returns passages directly.

- **LLM Proposes:** Entities, relations, and community summaries during indexing; at query time, the entities or themes to look up.
- **Deterministic Code Enforces:** The entity schema, entity resolution rules, provenance links from every node and edge to source chunks, permission filtering on nodes and edges, traversal depth limits, and update scheduling.

## Implementation Invariants

- Every node, edge, and community summary keeps the source chunk ids it came from; answers cite those chunks.
- Permission filtering applies to graph elements the same way it applies to chunks.
- Measure extraction quality on a labeled sample before trusting graph answers.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Wrong entity merge | Facts about two people or products combined | Resolution rules with ids, review of high-degree merges |
| Unsourced graph facts | Answer states a relation no document contains | Require provenance on every edge; drop edges without it |
| Extraction cost overrun | Updates lag or budget exhausted | Incremental updates; restrict extraction to changed documents |

## Trade-offs

- **Latency / Cost:** High index-time and update cost; query latency depends on traversal depth.
- **Complexity:** High; schema, resolution, graph store, provenance.
- **Reliability / Security:** Strong for relation and sensemaking questions when provenance is enforced; adds a second store to secure.

## Verification Signals

- Accuracy on relation and global questions versus the baseline, extraction precision on a labeled sample, and extraction tokens per document.

## References

- https://arxiv.org/abs/2404.16130
- https://arxiv.org/abs/2410.05779
- https://arxiv.org/abs/2502.14802
