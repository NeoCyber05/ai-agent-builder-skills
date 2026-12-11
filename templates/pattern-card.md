# <Canonical Pattern Name> (`<pattern-slug>`)

> **Role:** `<role>` | **Domain:** `<domain>` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** none | **Requires:** none | **Pairs with:** none | **Conflicts with:** none

**Summary:** <One crisp sentence <= 22 words stating what problem this solves and how.>

**Use when:**
- <Concrete architectural condition where this pattern is warranted>
- <Second applicability condition>

**Avoid when:**
- <Condition where a simpler approach suffices or this pattern causes harm>
- <Second exclusion condition>

## Problem & Forces

State the concrete problem and 3 competing engineering tensions.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** What decisions the model makes probabilistically.
- **Deterministic Code Enforces:** What constraints, bounds, schemas, or side effects software controls.

## Implementation Invariants

- List 3–5 non-negotiable engineering invariants required in production.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| `<Failure 1>` | `<Observable behavior>` | `<Concrete code or design guard>` |

## Trade-offs

- **Latency / Cost:** ...
- **Complexity:** ...
- **Reliability / Security:** ...

## Verification Signals

- `<Deterministic test, invariant assertion, or metric>`

## References

- https://example.org/primary-source
