# Anti-Pattern: Chunk Stuffing (`chunk-stuffing`)

> **Severity:** `medium` | **Domain:** `rag` | **Standards:** Lost in the Middle (Liu et al. 2023)
> **Fix Patterns:** `reranking-and-compression`, `retrieval-evaluation`

**Summary:** Passing many raw retrieved chunks to the model without reranking or a budget, hoping the answer is somewhere in them.

**Symptoms:**
- Every prompt carries the top 20 or more raw chunks regardless of relevance
- The gold passage is in the context but the answer ignores or contradicts it
- Tokens per answer grow with k while answer quality stays flat

## Why It Fails

Models use information at the start and end of long contexts more reliably than in the middle. Irrelevant chunks act as distractors and dilute the relevant passage. Cost and latency rise with every chunk while precision falls.

## Detection Signals in Audits

- A fixed large top-k passed straight from the retriever into the prompt, with no reranker or relevance floor.
- Evidence trace failures cluster at the "answered" stage with the gold passage present in context.

## Remediation

Retrieve a wide candidate set, rerank it, and keep a small top-k sized to the measured context budget (`reranking-and-compression`). Tune k on the golden set and compare tokens per answer and citation support before and after (`retrieval-evaluation`).
