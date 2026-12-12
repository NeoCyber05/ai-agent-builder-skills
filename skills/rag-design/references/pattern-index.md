# Pattern & Anti-Pattern Index (`rag-design`)

Scan this index first and load only the 1–4 leaf cards relevant to your task. Named techniques: see the [technique index](technique-index.md). Symptoms: see the [symptom index](symptoms.md).

## Design Patterns

| Pattern ID | Name | Role | Tier | Mode | Summary | Leaf File |
|---|---|---|---|---|---|---|
| `rag-baseline` | RAG Baseline | `foundation` | `T0` | owned/full | Decide whether retrieval is needed, then build the smallest measurable pipeline before adding techniques. | [rag-baseline.md](patterns/rag-baseline.md) |
| `document-ingestion` | Document Ingestion & Freshness | `ingestion` | `T1` | owned/full | Parse sources with structure, attach metadata and ACLs, and keep the index in sync with edits, deletions, and embedding versions. | [document-ingestion.md](patterns/document-ingestion.md) |
| `chunking-strategy` | Chunking Strategy | `indexing` | `T0` | owned/full | Split documents along their structure first, and use semantic or late chunking only when measured recall improves. | [chunking-strategy.md](patterns/chunking-strategy.md) |
| `contextual-chunks` | Contextual & Parent-Child Chunks | `indexing` | `T1` | owned/full | Search small chunks enriched with document context, then return the larger parent section to the model. | [contextual-chunks.md](patterns/contextual-chunks.md) |
| `summary-tree-index` | Summary Tree Index | `indexing` | `T2` | owned/full | Build recursive cluster summaries so thematic questions can retrieve synthesized nodes instead of scattered chunks. | [summary-tree-index.md](patterns/summary-tree-index.md) |
| `knowledge-graph-retrieval` | Knowledge Graph Retrieval | `indexing` | `T2` | owned/full | Extract entities and relations into a graph when answers depend on connections that chunk similarity cannot find. | [knowledge-graph-retrieval.md](patterns/knowledge-graph-retrieval.md) |
| `multimodal-retrieval` | Multimodal Retrieval | `indexing` | `T2` | owned/full | Retrieve tables, figures, and page images by converting them to text or embedding the page image directly. | [multimodal-retrieval.md](patterns/multimodal-retrieval.md) |
| `query-transformation` | Query Transformation | `query` | `T1` | owned/full | Rewrite, expand, or decompose the user query when its wording or scope does not match how documents are written. | [query-transformation.md](patterns/query-transformation.md) |
| `hybrid-search` | Hybrid Search & Filtering | `retrieval` | `T1` | owned/full | Combine lexical and vector retrieval with rank fusion, applying access and metadata filters before scoring. | [hybrid-search.md](patterns/hybrid-search.md) |
| `adaptive-retrieval` | Adaptive Retrieval Depth | `retrieval` | `T1` | owned/full | Choose per query between no retrieval, one pass, or a bounded multi-step search loop. | [adaptive-retrieval.md](patterns/adaptive-retrieval.md) |
| `reranking-and-compression` | Reranking & Context Compression | `ranking` | `T1` | owned/full | Rerank a wide candidate set with a stronger scorer and pass only the passages that fit the context budget. | [reranking-and-compression.md](patterns/reranking-and-compression.md) |
| `corrective-retrieval` | Corrective Retrieval | `ranking` | `T2` | owned/full | Grade the retrieved set and, when it is weak, retry another source, ask a clarifying question, or abstain. | [corrective-retrieval.md](patterns/corrective-retrieval.md) |
| `grounded-answers` | Grounded Answers | `generation` | `T1` | owned/full | Bind each claim to a retrieved passage, verify citations in code, and abstain when evidence is insufficient. | [grounded-answers.md](patterns/grounded-answers.md) |
| `codebase-retrieval` | Codebase Retrieval | `retrieval` | `T1` | owned/full | Retrieve code by its structure, symbols, definitions, and references, and let the agent search and open files, instead of embedding fixed-size text chunks. | [codebase-retrieval.md](patterns/codebase-retrieval.md) |
| `retrieval-evaluation` | Retrieval Evaluation | `evaluation` | `T0` | owned/full | Measure ranking quality and pipeline gates on a golden set, attribute failures to a stage, and rerun on index changes. | [retrieval-evaluation.md](patterns/retrieval-evaluation.md) |

## Anti-Patterns

| Anti-Pattern ID | Name | Severity | Fix Patterns | Leaf File |
|---|---|---|---|---|
| `chunk-stuffing` | Chunk Stuffing | `medium` | `reranking-and-compression`, `retrieval-evaluation` | [chunk-stuffing.md](anti-patterns/chunk-stuffing.md) |
| `technique-stacking` | Technique Stacking | `medium` | `rag-baseline`, `retrieval-evaluation` | [technique-stacking.md](anti-patterns/technique-stacking.md) |
| `acl-post-filter` | Permission Filtering After Retrieval | `critical` | `hybrid-search`, `document-ingestion`, `retrieval-evaluation` | [acl-post-filter.md](anti-patterns/acl-post-filter.md) |
| `stale-index` | Stale Index | `high` | `document-ingestion`, `retrieval-evaluation` | [stale-index.md](anti-patterns/stale-index.md) |
