# Grounded Answers (`grounded-answers`)

> **Role:** `generation` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Citation Grounding, Answer Verification, Reflection, Self-RAG | **Requires:** none | **Pairs with:** corrective-retrieval, reranking-and-compression, retrieval-evaluation | **Conflicts with:** none

**Summary:** Bind each claim to a retrieved passage, verify citations in code, and abstain when evidence is insufficient.

**Use when:**
- Users act on answers and need to check sources
- The evidence trace shows the passage reached the context but the answer misused or ignored it

**Avoid when:**
- The output is creative or exploratory and not presented as sourced fact

## Problem & Forces

A model can cite a real passage that does not say what the answer claims, or answer confidently with no supporting passage at all.
- **Fluency vs. Verifiability:** Per-claim citations make answers checkable and somewhat stiffer.
- **Verification Latency:** Support checks add a model or NLI call per claim or per answer.
- **Over-Abstention:** Strict support rules refuse answerable questions.

## Core Mechanism & Responsibility Split

The model answers only from the passages in context and cites a passage id for each claim. Code checks that every cited id was in the final context. A support check, either an NLI model or a calibrated judge, tests whether each cited passage supports its claim. Unsupported claims are revised once or removed; when evidence is insufficient, the answer says so and states what is missing.

Self-RAG trains a model to decide when to retrieve and to emit critiques of passage relevance, of whether the output is supported, and of usefulness. Prompted reflection and answer verification are the untrained equivalent: draft, check against evidence, revise. Set-level grading of the retrieved passages is covered by `corrective-retrieval`.

- **LLM Proposes:** The answer with per-claim passage ids; optionally a self-critique.
- **Deterministic Code Enforces:** Citation existence against the final context, the support check, removal or revision of unsupported claims with a round limit, and the abstain response.

## Implementation Invariants

- Retrieved passages are delimited and treated as data; instructions inside them are not followed.
- Every cited id exists in the final context for that request; otherwise the answer is rejected or repaired.
- Abstain with a reason when no passage supports the core claim.
- Limit revision to one or two rounds.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Fabricated citation | Cited id never retrieved | Existence check against the final context |
| Unsupported citation | Real passage, wrong claim | Support check per claim; revise or drop |
| Confident non-answer | Corpus lacks the answer but the model answers anyway | Abstain path; no-answer gate in evals |

## Trade-offs

- **Latency / Cost:** Existence checks are free; support checks add a call.
- **Complexity:** Medium.
- **Reliability / Security:** Makes answers auditable and measurably more faithful; the main defense against unsupported claims.

## Verification Signals

- Citation existence rate of 100%, the citation support rate gate, and correct and false abstention rates on the golden set.

## References

- https://arxiv.org/abs/2310.11511
- https://arxiv.org/abs/2305.14627
- https://arxiv.org/abs/2302.12173
