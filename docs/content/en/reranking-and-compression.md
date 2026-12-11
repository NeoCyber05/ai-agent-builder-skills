# Reranking & Context Compression (`reranking-and-compression`)

> **Role:** `ranking` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Reranking, Cross-Encoder Reranking, Contextual Compression | **Requires:** hybrid-search | **Pairs with:** contextual-chunks, grounded-answers | **Conflicts with:** none

**Summary:** Rerank a wide candidate set with a stronger scorer and pass only the passages that fit the context budget.

**Use when:**
- The evidence trace shows the gold chunk among candidates (for example the top 50) but outside the final top-k
- Prompts carry many chunks and answers ignore the relevant one

**Avoid when:**
- The first-stage ranking already puts the gold chunk in the top-k on the golden set and the latency budget is tight

## Problem & Forces

First-stage retrievers score fast and coarsely. The model reads best from a few relevant passages, and long contexts bury evidence.
- **Quality vs. Reranker Latency:** Cross-encoders and model rerankers score query and passage together, which is more accurate and slower.
- **Compression vs. Lost Conditions:** Trimming passages saves tokens but can drop a negation or an exception.
- **Context Budget:** Every extra passage costs tokens and competes for attention.

## Core Mechanism & Responsibility Split

Retrieve a wide candidate set (for example 50–100), rerank with a cross-encoder or a model reranker, and keep a small top-k (for example 3–8) sized to the context budget. Contextual compression then keeps only the sentences relevant to the query, by extraction or by summarization, as in RECOMP.

- **LLM Proposes:** Relevance scores (model reranker) or compressed passage text.
- **Deterministic Code Enforces:** Candidate count, final top-k, the token budget, a relevance floor below which passages are dropped, and the source chunk id carried through reranking and compression.

## Implementation Invariants

- Compressed text keeps the source chunk id and is cited by that id; citations point to the original passage.
- Set the top-k and budget from golden-set measurements, not defaults.
- If every candidate falls below the relevance floor, pass that signal to the abstain path instead of filling the context.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Cutoff drops gold chunk | Gold ranked 9th with top-k 8 | Tune k and the candidate count on the golden set |
| Compression removes a qualifier | Answer omits "except" or "not" | Prefer sentence extraction; check citation support on compressed passages |
| Reranker latency spike | p95 over budget under load | Smaller reranker, fewer candidates, or batching |

## Trade-offs

- **Latency / Cost:** One reranking pass per query; compression may add a model call.
- **Complexity:** Low to medium.
- **Reliability / Security:** Usually the largest precision gain per unit of effort; fewer tokens per answer.

## Verification Signals

- nDCG@k and recall@k before and after reranking, losses at the ranked and in-context stages of the evidence trace, tokens per answer, and p95 latency.

## References

- https://arxiv.org/abs/1901.04085
- https://arxiv.org/abs/2310.04408
- https://arxiv.org/abs/2307.03172
