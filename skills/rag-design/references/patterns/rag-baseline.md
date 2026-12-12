# RAG Baseline (`rag-baseline`)

> **Role:** `foundation` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Naive RAG, Advanced RAG, Modular RAG, Cache-Augmented Generation (CAG) | **Requires:** none | **Pairs with:** retrieval-evaluation, hybrid-search, grounded-answers | **Conflicts with:** none

**Summary:** Decide whether retrieval is needed, then build the smallest measurable pipeline before adding any technique.

**Use when:**
- A model must answer from documents that exceed the measured context budget, change often, or carry per-user access rules
- An existing RAG system has no recorded baseline to compare upgrades against

**Avoid when:**
- A small, stable, non-restricted reference fits in the prompt and is useful on most requests: inline it and measure instead
- The answer comes from a database or API with an exact query: call that instead of retrieving text

## Problem & Forces

Teams pick advanced techniques before they know where the simple pipeline fails, so they cannot tell which addition helped.
- **Simplicity vs. Recall:** One retriever and a small top-k is cheap and debuggable but misses identifiers or paraphrases that a second retriever would catch.
- **Prompt Tokens vs. Retrieval Latency:** Inlining a whole reference avoids retrieval but costs tokens on every call, and models use information in the middle of long contexts less reliably.
- **Freshness vs. Build Cost:** Retrieval follows source changes; a prompt-embedded reference must be redeployed.

The survey taxonomy names three stages. **Naive RAG** retrieves top-k chunks and generates. **Advanced RAG** adds tuning before retrieval (chunking, query rewriting) and after it (reranking, compression). **Modular RAG** treats each stage as a swappable module. This skill's pattern index is organized the modular way: pick a module per stage only when a measured gap calls for it.

**Cache-Augmented Generation (CAG)** is the no-retrieval end of this choice: load the whole knowledge base into a long-context model once, precompute its KV cache, and reuse the cache for every query. It fits only when the corpus fits the context window, changes rarely, and has no per-user access rules, because every user reads the same cache.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** The answer, written only from the passages it is given, with a citation per claim.
- **Deterministic Code Enforces:** Parsing and structure-aware chunking, access filters, the retriever call, the top-k cap and token budget, citation existence checks, and the abstain path when nothing relevant is retrieved.

## Implementation Invariants

- Baseline pipeline: structure-aware chunks, lexical plus vector retrieval with access filters applied before scoring, a reranked top-k of 3–8, and grounded generation with citation checks.
- Build the golden set before the first upgrade: real queries with labeled relevant chunks, no-answer cases, and restricted-access cases.
- Record baseline metrics together with the index version, embedder, chunker, and prompt version.
- Add techniques one at a time, each with a before-and-after comparison on the same golden set.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| No baseline | Nobody can say whether a new technique helped | Record baseline metrics and gates before any change |
| Inlining a growing reference | Prompt tokens rise and answers miss facts in the middle | Move to retrieval once the reference outgrows the measured budget |
| Vector-only baseline | Identifier queries fail from day one | Include a lexical retriever in the baseline |

## Trade-offs

- **Latency / Cost:** Lowest of any RAG design; one retrieval and one generation call.
- **Complexity:** Low; one index, one ranking step, one prompt.
- **Reliability / Security:** Good when citations are checked and access filters run before scoring.

## Verification Signals

- Recall@k, MRR, and nDCG@k on answerable golden queries, plus the three pipeline gates (no-answer abstention, citation support, zero restricted chunks in context), recorded with the index version.

## References

- https://arxiv.org/abs/2005.11401
- https://arxiv.org/abs/2312.10997
- https://arxiv.org/abs/2307.03172
- https://arxiv.org/abs/2412.15605
