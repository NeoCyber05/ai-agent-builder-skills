# Test-Time Compute (`test-time-compute`)

> **Role:** `quality-refinement` | **Domain:** `reasoning` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Self-Consistency, Best-of-N with Verifier, Chain-of-Verification (CoVe), Tree of Thoughts (ToT), Inference-Time Scaling | **Requires:** none | **Pairs with:** parallelization, evaluator-optimizer, judge-calibration | **Conflicts with:** none

**Summary:** Spend extra model calls on hard requests by sampling several answers, checking them, and keeping the best, within a fixed budget.

**Use when:**
- A single call is often wrong on a measurable class of hard requests and a check can tell good answers from bad ones
- Accuracy on those requests is worth several times the cost and latency

**Avoid when:**
- No reliable check exists; voting among equally wrong samples only adds cost
- A reasoning model with a larger thinking budget, better retrieval, or a tool would fix the error more cheaply

## Problem & Forces

A single sample from a model is one draw from a distribution. On hard requests a few extra draws plus a selection step raise accuracy, but each technique has its own cost and its own way of fooling you.
- **Accuracy vs. Cost:** Gains flatten after a few samples, while cost grows linearly.
- **Verifier Quality vs. Sample Count:** More samples help only when the selector is better than chance at picking the right one.
- **Breadth vs. Depth:** Independent samples explore widely; step-wise search (tree search) explores deeply but needs a step scorer.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Generates `N` candidate answers or reasoning paths, drafts verification questions for its own answer (CoVe), or scores partial steps when acting as a judge.
- **Deterministic Code Enforces:** Decides per request whether to spend extra compute (difficulty router, confidence, or task class), fixes `N` and the token budget, runs samples in parallel, selects by majority vote on a normalized final answer, by a code check (tests, schema, execution), or by a calibrated judge, and stops early when samples agree.

## Implementation Invariants

- Choose the selector first: exact-match vote for short answers, executable checks for code and math, calibrated judge for open text.
- Normalize answers before voting so formatting differences do not split votes.
- Run CoVe verification questions in a fresh context without the draft, so the check does not copy the draft's mistake.
- Report accuracy and cost per request class against a single-call baseline; turn the technique off for classes where it does not help.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Correlated wrong majority | All samples share the same misconception and the vote is confidently wrong | Add an independent check (tool, test, retrieval) rather than more samples |
| Judge favors style | Best-of-N picks the longest or most polished answer | Calibrate the judge against human labels and check length bias |
| Spend on easy requests | Cost rises on requests a single call already solved | Gate extra compute by difficulty and stop early on agreement |

## Trade-offs

- **Latency / Cost:** `N` times the tokens; parallel sampling keeps latency close to one call, tree search does not.
- **Complexity:** Low for voting, medium for verifiers, high for tree search.
- **Reliability / Security:** Raises accuracy where a check exists; does not fix missing knowledge or unsafe actions.

## Verification Signals

- Accuracy-versus-N curve and cost per correct answer on held-out hard requests, compared with a single call and with a stronger single model.

## References

- https://arxiv.org/abs/2203.11171
- https://arxiv.org/abs/2309.11495
- https://arxiv.org/abs/2305.10601
- https://arxiv.org/abs/2408.03314
