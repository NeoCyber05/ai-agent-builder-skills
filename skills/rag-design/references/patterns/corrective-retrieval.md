# Corrective Retrieval (`corrective-retrieval`)

> **Role:** `ranking` | **Domain:** `rag` | **Maturity:** `emerging` | **Min Tier:** `Tier 2`
> **Aliases:** Corrective RAG (CRAG), Retrieval Grading | **Requires:** reranking-and-compression | **Pairs with:** grounded-answers, adaptive-retrieval | **Conflicts with:** none

**Summary:** Grade the retrieved set and, when it is weak, retry another source, ask a clarifying question, or abstain.

**Use when:**
- No-answer and low-quality queries produce confident answers from irrelevant passages
- A second source (another index, a structured system, or permitted web search) can fill gaps

**Avoid when:**
- The golden set shows retrieval is already strong and abstention is already correct
- The latency budget cannot absorb a grading step

## Problem & Forces

A generator answers from whatever it is given. Weak retrieval turns into fluent, wrong answers.
- **Robustness vs. Latency:** Grading every retrieved set adds a model or classifier call.
- **Grader Errors:** A grader that rejects good evidence causes false abstentions; one that accepts bad evidence adds cost without protection.
- **Egress Risk:** Falling back to web search sends the query outside and brings untrusted text in.

## Core Mechanism & Responsibility Split

CRAG uses a lightweight retrieval evaluator to label the retrieved set as correct, incorrect, or ambiguous. Correct: refine the passages to their relevant parts. Incorrect: discard them and use another source, web search in the paper. Ambiguous: combine both. In private deployments the fallback is usually another index, a clarifying question, or abstention; use web search only when policy allows egress.

Self-RAG performs the same passage-relevance check with model-generated critique; its primary card is `grounded-answers`.

- **LLM Proposes:** The relevance grade (or a small trained evaluator does).
- **Deterministic Code Enforces:** Grade thresholds, the fallback order, egress policy, permission filters on fallback sources, and the abstain or clarify response.

## Implementation Invariants

- Fallback sources apply the same permission filters as the primary index.
- Web fallback is off unless policy allows egress for this data; fetched text is treated as untrusted.
- Log the grade and the path taken per query.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Over-strict grader | Answerable questions abstain | Track the false abstention rate; calibrate thresholds |
| Lenient grader | Irrelevant passages still answered from | Calibrate on labeled no-answer cases |
| Unsafe fallback | Private query text sent to a public search engine | Egress policy check before any external fallback |

## Trade-offs

- **Latency / Cost:** One grading call per query; fallbacks add more.
- **Complexity:** Medium.
- **Reliability / Security:** Raises correct abstention and robustness when calibrated; fallbacks widen the attack surface.

## Verification Signals

- Correct abstention rate on no-answer cases and false abstention rate on answerable cases, with and without grading; accuracy on the low-retrieval-quality subset.

## References

- https://arxiv.org/abs/2401.15884
- https://arxiv.org/abs/2310.11511
