# Coarse-Grained Workflow Tools & Token-Efficient IO (`workflow-consolidation`)

> **Role:** `tool` | **Domain:** `tools` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Task-Aligned Tool Design, Semantic Tool Outputs | **Requires:** none | **Pairs with:** typed-tool-contracts, react-loop | **Conflicts with:** none

**Summary:** Consolidate low-level API endpoints into task-aligned workflow tools returning concise, paginated, human-readable context.

**Use when:**
- Wrapping REST/SQL APIs or building MCP servers for LLM agents
- Agents waste turns chaining 5 trivial CRUD calls or drowning in raw 50KB JSON payloads

**Avoid when:**
- An internal thin wrapper is specifically requested as a generic programmatic SDK rather than an agent tool
- Merging unrelated write side effects hides dangerous privilege boundaries (keep high-risk mutations distinct)

## Problem & Forces

Generating 1-to-1 tools for every microservice endpoint forces models to orchestrate brittle multi-hop joins in natural language and parse opaque UUIDs/bloat.
- **Agent Ergonomics vs. API Parity:** Coarse workflow tools (e.g., `lookup_customer_summary` instead of `get_id` + `get_profile` + `list_orders`) halve turn count and errors.
- **Token Efficiency vs. Completeness:** Returning concise semantic fields saves thousands of tokens; supporting `response_format: concise | detailed` + pagination handles edge cases.
- **Consolidation vs. Least Privilege:** Never merge read lookups and irreversible writes into one ambiguous tool.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Calls high-level task-oriented tools using meaningful domain parameters and optional `response_format` / filter fields.
- **Deterministic Code Enforces:** Joins multi-step internal calls atomically in deterministic code, resolves opaque UUIDs into human-meaningful names/statuses, paginates results, and caps maximum output bytes with explicit continuation hints.

## Implementation Invariants

- Namespace tool names by domain/server (`orders.get_summary`, `git.search_code`) to eliminate ambiguity across tools.
- Cap every list/search response (`limit` + `next_cursor` + `truncated: true` notice) and strip null/internal metadata fields.
- Document parameter edge cases, units, and mutually exclusive options directly inside JSON Schema field descriptions.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Context blowout from unpaginated tool | `list_tickets` returns 400KB JSON crashing turn | Mandatory server-side `limit`, field projection, and truncation hint |
| Tool confusion / wrong tool picked | 35 overlapping `get_*` / `fetch_*` tools | Consolidate into <= 10–15 orthogonal domain tools + clear namespacing |

## Trade-offs

- **Latency / Cost:** Sharp reduction in LLM turns, latency, and input token spend.
- **Complexity:** Low (thin aggregation layer in deterministic code).
- **Reliability / Security:** Separates safe read workflows from narrow write tools cleanly.

## Verification Signals

- Eval trajectory shows reduced average tool calls per task and zero oversized observation crashes.

## References

- https://www.anthropic.com/research/writing-effective-tools
