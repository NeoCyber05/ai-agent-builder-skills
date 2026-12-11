# Schema-Validated Tool Contracts & Runtime DI (`typed-tool-contracts`)

> **Role:** `tool` | **Domain:** `tools` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Strict Tool Schemas, Dependency-Injected Tool Context | **Requires:** none | **Pairs with:** workflow-consolidation, tool-authz-zero-trust | **Conflicts with:** none

**Summary:** Validate LLM tool inputs against strict schemas and inject auth, tenant, and infrastructure dependencies solely from runtime code.

**Use when:**
- Any LLM tool accepts structured parameters or touches tenant-scoped data, credentials, or filesystems
- Preventing prompt-injected parameter tampering (tenant ID spoofing, path traversal, unbounded limits)

**Avoid when:**
- Pure text-only single-turn chat with zero callable tools

## Problem & Forces

Allowing an LLM to pass `user_id`, `tenant_id`, raw file paths, or unconstrained parameters directly into backend logic turns prompt injection into privilege escalation.
- **Model Ergonomics vs. Strict Bounds:** Schemas must guide valid arguments (`enum`, `min/max`, `additionalProperties: false`) without exposing internal secrets.
- **Trust Boundary vs. Convenience:** Identity and policy limits must come from the deterministic caller session, never from model-generated JSON.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Fills only safe business-intent parameters defined in the stripped public JSON Schema.
- **Deterministic Code Enforces:** Parses and validates inputs via typed schema (Pydantic / Zod / JSON Schema) *before* invocation; injects `RunContext(tenant_id, user_id, auth_scope, db)` internally from verified runtime state; returns compact field errors on validation failure.

## Implementation Invariants

- Exclude `tenant_id`, `user_id`, `api_key`, `role`, and server-enforced price/refund caps from the LLM-visible parameter schema.
- Set `additionalProperties: false` and explicit upper bounds (`maxLength`, `maximum`) on every tool schema.
- Validate return payloads before forwarding back to callers or persisting state.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Tenant ID spoofing via prompt | Attacker instructs model to call `get_orders(user_id=999)` | Remove `user_id` from LLM schema; inject verified session `user_id` via DI |
| Unhandled malformed tool JSON | Harness crashes on `KeyError` / `TypeError` | Wrap schema validation and return compact `error_compaction` message |

## Trade-offs

- **Latency / Cost:** Negligible CPU validation (<1ms); prevents wasted failed executions.
- **Complexity:** Low; standard typed schemas in Python/TypeScript.
- **Reliability / Security:** Eliminates an entire class of parameter injection and authorization bypass vulnerabilities.

## Verification Signals

- Negative unit tests confirm unknown fields, out-of-range numbers, and attempts to override injected context keys are rejected deterministically.

## References

- https://ai.pydantic.dev/
- https://github.com/humanlayer/12-factor-agents
