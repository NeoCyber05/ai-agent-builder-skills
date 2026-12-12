# Adaptive Retrieval Depth (`adaptive-retrieval`)

> **Role:** `retrieval` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Adaptive RAG, Agentic RAG, Multi-hop RAG, Active Retrieval (FLARE) | **Requires:** none | **Pairs with:** query-transformation, corrective-retrieval, grounded-answers | **Conflicts with:** none

**Summary:** Choose per query between no retrieval, one pass, or a bounded multi-step search loop.

**Use when:**
- The query mix spans simple questions and questions that chain facts across documents
- The evidence trace shows each hop's passage is findable alone but not from the original query

**Avoid when:**
- Nearly all queries are single-hop: one pass is cheaper and more predictable
- Strict latency budgets cannot absorb extra hops

## Problem & Forces

Always retrieving once under-serves multi-step questions; always looping over-spends on simple ones.
- **Depth vs. Latency:** Each hop adds a model call and a retrieval.
- **Autonomy vs. Predictability:** A model choosing its next search handles open questions but is harder to test and bound.
- **Cost:** Loops without limits repeat searches and burn tokens.

## Core Mechanism & Responsibility Split

A router classifies query complexity, with a prompted model or simple rules, and sends each query to no retrieval, single-step, or multi-step retrieval. Agentic RAG exposes search as a tool inside a bounded loop, so the model decides when and what to search. Multi-hop methods such as IRCoT interleave retrieval with reasoning steps, using each step to form the next query. FLARE retrieves during long answers: the model drafts the next sentence, and when any token falls below a confidence threshold, code uses the draft as a query, retrieves, and regenerates that sentence. It needs token log-probabilities from the model API.

- **LLM Proposes:** The route or the next query, and when evidence is sufficient.
- **Deterministic Code Enforces:** Maximum hops, token and time budgets, deduplication of retrieved evidence, a stop when a hop returns only known chunks, the same filters on every hop, and per-hop logs.

## Implementation Invariants

- Bound hops, tokens, and time in code; the model cannot extend them.
- Stop when a hop adds no new chunk ids.
- Log every hop's query and chunk ids for the evidence trace.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Re-fetch loop | Same passages retrieved on every hop | Stop on no new chunk ids |
| Over-retrieval on simple questions | Latency high for one-line answers | Route simple queries to single pass; measure by route |
| Lost thread across hops | Final answer ignores early evidence | Carry a compact evidence list between hops |

## Trade-offs

- **Latency / Cost:** Variable; multi-hop routes cost several times a single pass.
- **Complexity:** Medium; routing and loop control.
- **Reliability / Security:** Better multi-hop accuracy when bounded; every hop is another place filters must apply.

## Verification Signals

- Accuracy on the multi-hop subset and latency distribution per route, versus always single-pass and versus always multi-hop.

## References

- https://arxiv.org/abs/2212.10509
- https://arxiv.org/abs/2305.06983
