# Technique Index (`rag-design`)

Find a named RAG technique, open its primary card, and use "see also" only for the related behavior listed. Each name has one primary card.

| Technique | What it is | Primary card | See also |
|---|---|---|---|
| Naive RAG | Retrieve top-k, then generate | [rag-baseline](patterns/rag-baseline.md) | — |
| Advanced RAG | Naive RAG plus pre- and post-retrieval tuning | [rag-baseline](patterns/rag-baseline.md) | [pattern index](pattern-index.md) |
| Modular RAG | Pipeline built from swappable stages | [rag-baseline](patterns/rag-baseline.md) | — |
| Hybrid RAG, Hybrid Search | Lexical plus vector retrieval | [hybrid-search](patterns/hybrid-search.md) | — |
| Reciprocal Rank Fusion (RRF) | Merge ranked lists by reciprocal rank | [hybrid-search](patterns/hybrid-search.md) | [query-transformation](patterns/query-transformation.md) |
| Metadata Filtering | Restrict candidates by fields and permissions | [hybrid-search](patterns/hybrid-search.md) | [acl-post-filter](anti-patterns/acl-post-filter.md) |
| Graph RAG, GraphRAG | Entity graph with community summaries | [knowledge-graph-retrieval](patterns/knowledge-graph-retrieval.md) | [summary-tree-index](patterns/summary-tree-index.md) |
| LightRAG | Graph plus vector retrieval at entity and theme levels | [knowledge-graph-retrieval](patterns/knowledge-graph-retrieval.md) | — |
| Agentic RAG | Model decides when and where to search | [adaptive-retrieval](patterns/adaptive-retrieval.md) | — |
| Adaptive RAG | Retrieval depth chosen by query complexity | [adaptive-retrieval](patterns/adaptive-retrieval.md) | — |
| Multi-hop RAG | Iterative retrieval where each hop informs the next | [adaptive-retrieval](patterns/adaptive-retrieval.md) | [query-transformation](patterns/query-transformation.md) |
| Self-RAG | Model decides when to retrieve and critiques relevance and support | [grounded-answers](patterns/grounded-answers.md) | [corrective-retrieval](patterns/corrective-retrieval.md) for passage relevance grading |
| Corrective RAG (CRAG) | Grade retrieval, then correct or fall back | [corrective-retrieval](patterns/corrective-retrieval.md) | — |
| Hierarchical RAG | Retrieve across document structure levels | [contextual-chunks](patterns/contextual-chunks.md) | [summary-tree-index](patterns/summary-tree-index.md) |
| Parent-Child Retrieval, Small-to-Big | Search small chunks, return the parent section | [contextual-chunks](patterns/contextual-chunks.md) | — |
| Contextual Retrieval | Prepend document context to each chunk before indexing | [contextual-chunks](patterns/contextual-chunks.md) | — |
| RAPTOR | Recursive clustering and summarization tree | [summary-tree-index](patterns/summary-tree-index.md) | — |
| Multimodal RAG | Retrieval over images, tables, audio, or video | [multimodal-retrieval](patterns/multimodal-retrieval.md) | — |
| Semantic Chunking | Split where embedding similarity drops | [chunking-strategy](patterns/chunking-strategy.md) | — |
| Late Chunking | Embed the whole document, then pool per chunk | [chunking-strategy](patterns/chunking-strategy.md) | — |
| Query Rewriting | Reformulate the query for retrieval | [query-transformation](patterns/query-transformation.md) | — |
| Query Decomposition | Split a compound question into sub-queries | [query-transformation](patterns/query-transformation.md) | [adaptive-retrieval](patterns/adaptive-retrieval.md) |
| HyDE | Embed a hypothetical answer instead of the query | [query-transformation](patterns/query-transformation.md) | — |
| Multi-Query, RAG-Fusion | Several query variants fused by rank | [query-transformation](patterns/query-transformation.md) | [hybrid-search](patterns/hybrid-search.md) |
| Reranking | Rescore candidates with a cross-encoder or model | [reranking-and-compression](patterns/reranking-and-compression.md) | — |
| Contextual Compression | Trim passages to the query-relevant part | [reranking-and-compression](patterns/reranking-and-compression.md) | — |
| Citation Grounding | Bind claims to retrieved source ids | [grounded-answers](patterns/grounded-answers.md) | — |
| Answer Verification, Reflection | Check the draft answer against evidence | [grounded-answers](patterns/grounded-answers.md) | — |
| RAG evaluation, RAGAS | Retrieval and answer metrics | [retrieval-evaluation](patterns/retrieval-evaluation.md) | — |
