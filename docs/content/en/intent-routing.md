# Intent & Complexity-Aware Routing (`intent-routing`)

> **Role:** `routing` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Semantic Router, Model Tiering Dispatch, Risk-Tiered Routing | **Requires:** none | **Pairs with:** augmented-llm, typed-tool-contracts | **Conflicts with:** none

**Summary:** Classify incoming requests once to dispatch across specialized prompts, workflows, model tiers, or escalation paths.

**Use when:**
- Requests span distinct categories needing separate tools, system prompts, risk tiers, or model sizes
- A measured slice of queries meets its quality floor on a cheaper model and harder queries have a bounded escalation route

**Avoid when:**
- Requests routinely blend multiple domains requiring continuous joint reasoning across tools
- Simple deterministic rules can route requests accurately enough for the task

## Problem & Forces

One-size-fits-all prompts degrade accuracy across unrelated tasks and waste frontier model spend on trivial requests.
- **Specialization vs. Maintenance:** Separate downstream prompts stay focused, though overly fine-grained routes amplify misclassification errors.
- **Cost & Latency vs. Accuracy:** Routing simple traffic to compact models saves latency/USD unless misrouted hard cases fail silently.
- **Deterministic vs. Semantic Classification:** Rules cost $0; LLM/embedding routers handle ambiguity.

## Core Mechanism & Responsibility Split

- **LLM / Classifier Proposes:** Emits a constrained route label (`route_id`, `risk_tier`, `confidence`) from a fixed enum without executing side effects.
- **Deterministic Code Enforces:** Runs cheap deterministic rules first, maps `route_id` to the authorized tool subset and model tier, and routes low-confidence cases (`confidence < threshold`) to a safe clarification or human queue.

## Implementation Invariants

- Restrict router output to a strict enum plus confidence score and include an explicit `unknown / clarify` fallback route.
- Bind each route to a minimal least-privilege tool allowlist (do not pass all tools to every specialist branch).
- Track per-route misclassification, latency, outcome quality, and full cost including escalations. A route label cannot grant permissions or extend the run budget.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Missing fallback route | Ambiguous input forced into wrong high-privilege branch | Require `clarify`/`escalate` route when confidence < threshold |
| Cascading router latency | Frontier model used just to route to another frontier call | Use deterministic rules -> small fast model/classifier for routing |

## Trade-offs

- **Latency / Cost:** Model tiering can reduce inference spend. A classifier hop and a wrong-route retry can erase the saving.
- **Complexity:** Low; straightforward switch table in code.
- **Reliability / Security:** Strengthens least-privilege isolation by scoping tools per route.

## Verification Signals

- Confusion matrix and false-escalation / false-allow metrics on held-out multi-category test inputs.

## References

- https://www.anthropic.com/research/building-effective-agents
- https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html
