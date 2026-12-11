# Retrieval Evaluation (`retrieval-evaluation`)

> **Role:** `evaluation` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** RAG evaluation, RAGAS, Golden Set | **Requires:** none | **Pairs with:** rag-baseline, grounded-answers, hybrid-search | **Conflicts with:** none

**Summary:** Measure ranking quality and pipeline gates on a golden set, attribute failures to a stage, and rerun on index changes.

**Use when:**
- Before the first upgrade to any RAG pipeline, and on every change to the embedder, chunker, reranker, prompt, or index version
- A symptom must be traced to the stage that loses the evidence

**Avoid when:**
- Never skip it for production RAG; scale the golden set down for prototypes instead

## Problem & Forces

Ranking metrics alone can look excellent while the pipeline answers questions it should refuse or leaks restricted text.
- **Label Cost vs. Coverage:** Labeled relevant chunks are expensive; too few cases hide regressions.
- **Component vs. End-to-End:** Ranking metrics locate failures; answer metrics show user impact. Both are needed.
- **Judge Cost vs. Precision:** Model judges scale semantic checks but need calibration.

## Golden set

Build it from real queries, labeled with relevant chunk ids, graded where possible. Include identifier, paraphrase, multi-hop, and thematic subsets that match the query profile. Add three kinds of gate cases:

1. **No-answer cases:** questions the corpus cannot answer, or whose evidence is absent or contradictory.
2. **Citation cases:** answerable questions whose cited passages are graded for support.
3. **Restricted-access cases:** questions run as a user who lacks access to the documents that would answer them.

Keep a held-out slice for judging changes to prompts or thresholds.

## Metrics and gates

- **Ranking (answerable queries only):** recall@k, MRR, and nDCG@k. Queries without relevant chunks are excluded from these means and listed.
- **Answer quality:** faithfulness, answer relevance, and context precision in the style of RAGAS. Calibrate model judges against human labels, following the judge calibration guidance in the `agent-evaluation` skill.
- **Pipeline gates.** These are pass or fail. A run that scores well on ranking but fails a gate does not pass.
  - **No-answer.** Correct abstention rate on no-answer cases, reported together with the false abstention rate on answerable cases. Each has an agreed threshold.
  - **Citation support.** The share of citations whose passage supports the claim is at or above the agreed threshold. This is stronger than checking that cited ids exist.
  - **ACL leakage.** Zero restricted chunks in the final context or in the answer. This is a hard gate.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Semantic grades (faithfulness, support) as a calibrated judge.
- **Deterministic Code Enforces:** Ranking metrics, gate computation, the leak check, per-stage logs, and comparisons pinned to an index version.

## Implementation Invariants

- Log per query: the index version, the eligible set size, candidate ids, reranked top-k, final context ids, cited ids, and whether the answer abstained.
- Attribute each failure to the first stage that loses the evidence passage: indexed, eligible, candidate, ranked, in context, or answered.
- Rerun the golden set on every change to the embedder, chunker, reranker, prompt, or index version, and keep held-out cases.

## Computing metrics

`scripts/retrieval_metrics.py` reads JSONL with one row per query: `query_id`, `retrieved` (ranked ids), and `relevant` (a list for binary relevance or an object of id to grade). Optional gate fields are `answerable`, `abstained`, `context`, `forbidden`, and `citations` (a list of `{"id", "supported"}` from a grader). nDCG uses gain 2^grade − 1; with binary relevance this equals linear gain. The script exits 2 when any forbidden id appears in the context.

```bash
python scripts/retrieval_metrics.py --input runs.jsonl --k 5 20
```

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Ranking-only eval | High recall, yet confident answers to unanswerable questions | No-answer gate |
| Existence-only citation check | Every cited id exists but claims are unsupported | Citation support gate |
| No restricted-access cases | Leaks found by users, not tests | ACL gate run as a low-privilege user |
| Unversioned comparisons | Metric changes cannot be attributed | Pin index, embedder, chunker, and prompt versions per run |

## Trade-offs

- **Latency / Cost:** Offline cost per run; labels are the main investment.
- **Complexity:** Medium.
- **Reliability / Security:** The only way to justify techniques and to catch leaks before release.

## Verification Signals

- The golden set runs in CI or before each index switch, and fails the release on a gate violation or a ranking drop beyond the agreed tolerance.

## References

- https://arxiv.org/abs/2309.15217
- https://arxiv.org/abs/2104.08663
- https://doi.org/10.1145/582415.582418
- https://arxiv.org/abs/1806.03822
