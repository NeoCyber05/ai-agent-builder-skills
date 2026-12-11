# Agentic / Hybrid Retrieval & Citation Grounding (`agentic-search`)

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

## Problem & Forces

Pre-loading static chunks wastes tokens and misses exact symbol matches, while ungrounded generation invents plausible facts.
- **Precision vs. Recall:** Dense embeddings miss exact IDs/function names; lexical search (`BM25`/`grep`) misses synonyms—hybrid search + reranking solves both.
- **Just-in-Time Fetch vs. Hop Latency:** Agentic query rewriting finds deep answers across multi-hop docs, adding tool round-trips.
- **Verifiability vs. Fluency:** Requiring explicit chunk IDs / URLs enables deterministic citation checking.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Formulates targeted search queries (or refines missed queries), selects relevant passages, and binds every factual claim to retrieved source IDs.
- **Deterministic Code Enforces:** Executes hybrid query (BM25 + dense vector) within tenant ACL bounds, applies reranker + top-$K$ token cap, returns stable chunk/URL metadata, and verifies that cited IDs actually appeared in retrieved tool outputs.

## Implementation Invariants

- Test exact identifiers and paraphrases separately. Combine lexical and semantic search when both improve measured retrieval on the corpus.
- Enforce metadata/ACL filtering *before* retrieval scoring.
- Verify programmatically that every citation ID/URL emitted in the final response exists in the session's retrieved tool observations.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Fabricated citations | Answer cites plausible URL or doc ID never fetched | Deterministic post-check matching emitted citations against retrieval logs |
| Chunk-stuffing context rot | Top-25 raw paragraphs bury the answer | Rerank and cap to top 3–6 chunks with surrounding section titles |

## Trade-offs

- **Latency / Cost:** Moderate (retrieval + optional rerank latency; saves prompt tokens vs. full-corpus injection).
- **Complexity:** Medium (hybrid index + metadata ACLs + citation verification).
- **Reliability / Security:** Drastically lowers hallucination and enables component-level retrieval evals.

## Verification Signals

- Compare held-out retrieval recall, citation existence, answer faithfulness, and prompt tokens or latency against the simpler retrieval path.

## References

- https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- https://docs.ragas.io/
