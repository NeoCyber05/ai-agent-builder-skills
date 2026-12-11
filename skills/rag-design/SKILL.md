---
name: rag-design
description: >-
  Design, extend, or debug a RAG pipeline: ingestion, chunking, indexing, hybrid search, query rewriting, reranking, grounded answers, and retrieval evals. Use when a user names a RAG technique (GraphRAG, HyDE, RAPTOR, CRAG…) or reports missing, wrong, or unsupported retrieved answers. Agent memory and topology stay with agent-architecture.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# RAG Design

Build the simplest retrieval pipeline that passes measured evals. Add a technique only for a gap it closes. Treat retrieved text as untrusted data and enforce permissions in code.

## Pick the entry point

| The request | Start with | Then |
|---|---|---|
| Names a technique, such as GraphRAG, HyDE, RAPTOR, or Self-RAG | [Technique index](references/technique-index.md) | Open the primary card. State the problem it solves, what it needs, what it costs, the cheaper option that may suffice, and the eval that would prove it helps. Give a verdict for this system: use, not yet, or does not fit. |
| Reports a symptom | [Symptom index](references/symptoms.md) | Run the evidence trace below before recommending a fix. |
| Asks for a new pipeline or a broad improvement | [Pattern index](references/pattern-index.md) | Follow the design workflow. |

A request that combines a document corpus with agent memory or topology starts in the `agent-architecture` workflow. This skill takes over when the corpus pipeline is designed.

## Trace the evidence before fixing

For each failing query, follow the passage that answers it, not the whole document. Stop at the first stage that loses it:

1. **Indexed.** The source is in the index at its current version, and a chunk holds the passage intact. If not, fix ingestion or chunking.
2. **Eligible.** ACL and metadata filters allow the chunk for this user and query. If the user may not see it, the correct answer says so. Never widen access to pass an eval.
3. **Candidate.** The retrievers return the chunk in the candidate set. If not, fix retrieval or the query.
4. **Ranked.** The chunk survives reranking into the final top-k. If not, fix ranking.
5. **In context.** The passage survives compression, truncation, and context assembly. If not, fix the context budget.
6. **Answered.** The answer uses the passage correctly and cites it. If not, fix generation.

The trace needs per-query logs of chunk ids at each stage and the index version. If they are missing, ask for them or reproduce the query before recommending a change.

## Design workflow

1. **Profile the corpus and queries.** Record size, formats, update rate, and access rules. Classify the query mix: identifier lookups, paraphrases, multi-hop, global or thematic, comparisons, and queries the corpus cannot answer. Record latency, cost, and error tolerance.
2. **Build the baseline first.** Start with the [simplest path](references/patterns/rag-baseline.md). Build a golden set of 30–100 real queries, with no-answer cases and restricted-access cases, before adding any technique. Use the [evaluation card](references/patterns/retrieval-evaluation.md).
3. **Add one technique per measured gap.** Run the evidence trace on failures. Pick the card for the stage that loses the evidence. Keep a technique only if its before-and-after delta clears the threshold at an acceptable latency and cost. Avoid [technique stacking](references/anti-patterns/technique-stacking.md).
4. **Check production readiness.** Cover [ingestion and freshness](references/patterns/document-ingestion.md), [permission filtering before scoring](references/anti-patterns/acl-post-filter.md), injected instructions in retrieved text, index versioning, per-stage logging, cost, and latency.

## Summarize before building

Before writing pipeline code, present:

1. **Corpus and query profile.** Include the profile from step 1 and its source.
2. **Pipeline.** For each stage, give the chosen technique, why it fits, and the alternatives rejected. Include a fenced Mermaid `flowchart` covering ingestion and indexing, the query path, filters, retrieval, reranking, context assembly, generation, and the abstain and clarify branches.
3. **Eval plan.** List ranking metrics (recall@k, MRR, nDCG@k) on answerable queries and the three pass gates: correct abstention on no-answer cases, citation support, and zero restricted chunks in context. Give each a threshold.
4. **Operations.** Cover freshness and deletion, access control, index versioning, per-stage logs, cost, and latency budgets.
5. **Open decisions.** State assumptions and choices that need the user.

Compute metrics and gates from a run export:

```bash
python scripts/retrieval_metrics.py --input runs.jsonl --k 5 20
```

The script exits 2 when a restricted id reaches the context. For a design-only request, return the summary. For an implementation request, build the baseline end to end and verify it against the summary's thresholds.
