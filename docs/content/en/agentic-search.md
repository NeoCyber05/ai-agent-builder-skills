# Hybrid Retrieval with Citations (`agentic-search`)

> **Role:** `retrieval` | **Domain:** `context-memory` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Just-in-Time Retrieval, Hybrid Search + Rerank, Evidence Grounding | **Requires:** none | **Pairs with:** augmented-llm, multi-grader-eval-harness | **Conflicts with:** none

**Summary:** Choose how knowledge enters context, from inline references to bounded adaptive search, and verify source citations.

**Use when:**
- Corpus exceeds prompt budget or freshness/exact identifiers (symbols, error codes, legal clauses) matter
- Answers must be grounded in verifiable sources with low hallucination tolerance

**Avoid when:**
- Small, stable, authorized reference material fits the measured request budget and is useful on most turns
- Blindly stuffing top-20 raw vector chunks into prompt without reranking or relevance filtering

## Choose the simplest retrieval path

1. Include a compact, stable reference directly when most tasks need it and it fits alongside history, tools, and output.
2. Use an exact lookup or an ordinary retrieval pipeline when sources are known and the query can be resolved in one pass. Add lexical search for identifiers and semantic search for paraphrases when either alone misses held-out cases.
3. Add bounded query reformulation or search hops when subsequent evidence is needed to choose the next lookup. Stop when coverage is sufficient, the search budget is exhausted, or another hop repeats the same evidence.

## Pipeline design

For the corpus pipeline itself, use the `rag-design` skill. It covers ingestion and freshness, chunking, hybrid search with permission filters, query rewriting, reranking, grounded answers, and the retrieval evals that justify each technique.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Formulates targeted search queries (or refines missed queries), selects relevant passages, and binds every factual claim to retrieved source IDs.
- **Deterministic Code Enforces:** Executes hybrid query (BM25 + dense vector) within tenant ACL bounds, applies reranker + top-$K$ token cap, returns stable chunk/URL metadata, and verifies that cited IDs actually appeared in retrieved tool outputs.

## Verification Signals

- Compare held-out retrieval recall, citation existence, answer faithfulness, and prompt tokens or latency against the simpler retrieval path.

## References

- https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- https://docs.ragas.io/
