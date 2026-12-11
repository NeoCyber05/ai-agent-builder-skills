# Query Transformation (`query-transformation`)

> **Role:** `query` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Query Rewriting, Query Decomposition, HyDE, Multi-Query, RAG-Fusion | **Requires:** none | **Pairs with:** hybrid-search, adaptive-retrieval, reranking-and-compression | **Conflicts with:** none

**Summary:** Rewrite, expand, or decompose the user query when its wording or scope does not match how documents are written.

**Use when:**
- The evidence trace shows the answering chunk is indexed and eligible but the raw query does not reach it
- Queries depend on earlier conversation turns ("what about the second one?")
- One question bundles several sub-questions

**Avoid when:**
- Identifier lookups fail: add lexical retrieval (`hybrid-search`) first
- The latency budget cannot absorb an extra model call before retrieval

## Problem & Forces

Users ask in their own words, often with references to the conversation; documents use formal terms.
- **Recall vs. Latency and Cost:** Each rewrite or variant adds a model call and retrievals.
- **Drift vs. Coverage:** A rewrite can change what the user asked; more variants widen coverage and also noise.
- **Determinism:** Model-generated queries vary between runs, which makes failures harder to reproduce.

## Techniques

- **Rewriting.** Resolve conversation references and normalize wording into a standalone query.
- **Decomposition.** Split a compound question into sub-queries, retrieve for each, and combine the evidence.
- **HyDE.** Generate a hypothetical answer and embed it instead of the query, so the vector looks like a document. It can pull retrieval toward the model's prior when the hypothetical answer is wrong.
- **Multi-query and RAG-Fusion.** Generate several query variants, retrieve for each, and fuse the ranked lists with reciprocal rank fusion. Costs one retrieval per variant.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Rewritten queries, sub-queries, hypothetical answers, or variants.
- **Deterministic Code Enforces:** A cap on variants and sub-queries, keeping the original query in the fused set, the same permission filters on every variant, logging every generated query, and a timeout.

## Implementation Invariants

- Always include the original query among the retrieved variants.
- Apply identical access filters to every generated query.
- Log generated queries per request so the evidence trace can reproduce retrieval.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Intent drift | Answer addresses a different question | Keep the original query; compare rewrite on the paraphrase subset |
| HyDE retrieves the hallucination | Evidence matches the generated answer, not the truth | Fuse HyDE with the raw query; measure separately |
| Variant explosion | p95 latency and cost spike | Cap variants (for example 3–5) and parallelize retrievals |

## Trade-offs

- **Latency / Cost:** One extra model call plus N retrievals.
- **Complexity:** Low to medium.
- **Reliability / Security:** Raises recall on paraphrase and compound questions when measured; generated queries must not bypass filters.

## Verification Signals

- Recall@k on the paraphrase, conversational, and compound subsets versus the raw query, and added p95 latency per technique.

## References

- https://arxiv.org/abs/2212.10496
- https://arxiv.org/abs/2402.03367
- http://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
