# Explicit State-Machine Control Flow (`state-machine-graph`)

> **Role:** `control-flow` | **Domain:** `orchestration` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Typed State Graph, Deterministic Agent Control Loop | **Requires:** none | **Pairs with:** durable-execution, approval-interrupt | **Conflicts with:** none

**Summary:** Model transitions, branching, retries, and pause points as an explicit typed state graph controlled by deterministic code.

**Use when:**
- An agent workflow mixes deterministic business rules, conditional loops, retries, and human approval pauses
- Debugging, visualization, or checkpoint replay requires explicit state transitions between nodes

**Avoid when:**
- A simple single-turn LLM call or linear 2-step script suffices
- Transitions are few enough that a 30-line explicit loop is clearer than a graph abstraction

## Problem & Forces

Letting an unstructured `while True` prompt decide every transition makes edge cases (max retries, human interruption, conditional escalation) fragile and hard to inspect.
- **Predictability vs. Flexibility:** Code governs allowed edges and termination conditions while nodes invoke LLMs only where judgment is needed.
- **Inspectability vs. Ceremony:** Explicit typed states make transitions auditable and checkpointable, though excessive tiny nodes add boilerplate.
- **Durability vs. Ephemeral Memory:** Super-step boundaries naturally align with database persistence.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Inside an LLM node, the model proposes an action, classification, or candidate response using the current state slice.
- **Deterministic Code Enforces:** Evaluates edge predicates, enforces `max_iterations`, routes invalid proposals to bounded repair edges, and checkpoints typed state after every super-step.

## Implementation Invariants

- Represent state with a strict typed schema (e.g., Pydantic model / TypedDict / TypeScript interface) rather than untyped prompt strings.
- Require every cycle in the graph to carry a monotonic counter and deterministic exit edge (`step >= max_steps -> fallback`).
- Separate short-lived UI/routing flags from durable persisted domain state.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Unbounded graph cycle | Agent bounces between `plan` and `tool` nodes endlessly (`MAST FM-1.3`) | Monotonic `step_count` edge guard + explicit fallback terminal node |
| Over-granular graph spaghetti | 25 micro-nodes make simple changes opaque | Keep cohesive deterministic logic inside single nodes; split only at persistence/branch boundaries |

## Trade-offs

- **Latency / Cost:** Minimal overhead; avoids wasted LLM calls on deterministic routing.
- **Complexity:** Medium; requires typed state design upfront.
- **Reliability / Security:** High; enables super-step checkpointing and strict capability gating per state.

## Verification Signals

- Graph invariant tests verifying all terminal states are reachable and cycles terminate at `max_steps`.

## References

- https://docs.langchain.com/oss/python/langgraph/persistence
- https://github.com/humanlayer/12-factor-agents
