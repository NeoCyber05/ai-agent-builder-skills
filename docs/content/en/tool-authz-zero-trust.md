# Zero-Trust Tool AuthZ, Server Bounds & Sandboxing (`tool-authz-zero-trust`)

> **Role:** `security` | **Domain:** `security` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Zero-Trust MCP Security, Sandboxed Execution, Server-Side Policy Enforcement | **Requires:** none | **Pairs with:** typed-tool-contracts, break-lethal-trifecta | **Conflicts with:** none

**Summary:** Enforce scoped OAuth 2.1 tokens, server-side policy bounds, SSRF guards, pinned MCP manifests, and isolated sandboxes in code.

**Use when:**
- Tools execute code/shell commands, fetch arbitrary URLs, query multi-tenant DBs, or connect external MCP servers
- Protecting against `OWASP ASI02` (Tool Misuse), `ASI03` (Privilege Abuse), `ASI04` (Supply Chain), and `ASI05` (RCE)

**Avoid when:**
- Pure in-memory read-only math/formatting utilities with zero filesystem, DB, or network access

## Problem & Forces

Prompt instructions like *"never access internal IPs"* or *"refunds must stay under $50"* are advisory hints, not security boundaries.
- **Deterministic Enforcement vs. Prompt Rules:** Authorization, monetary limits, path jails, and network egress rules MUST live in deterministic server/harness code.
- **Credential Hygiene vs. Seamless Auth:** Forwarding upstream user tokens blindly (`token passthrough`) breaks OAuth audience boundaries and enables confused-deputy attacks.
- **Dynamic Code Utility vs. Host Safety:** Code/shell tools require MicroVM/container sandboxing to prevent host compromise (`ASI05`).

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Submits typed tool arguments within schema without touching credentials or policy engines.
- **Deterministic Code Enforces:** Evaluates RBAC/ABAC & numerical thresholds (`amount <= 50_00`), blocks private/metadata IP ranges (SSRF guard), validates OAuth 2.1 audience-scoped tokens, executes shell/code inside ephemeral network-restricted sandboxes, and pins approved MCP versions.

## Implementation Invariants

- **Never rely on system prompt rules alone** for monetary caps, path confinement, SQL scoping, or permission checks.
- **Prohibit Token Passthrough:** Validate and exchange tokens per service audience (`OAuth 2.1`); never forward client bearer tokens verbatim to unrelated downstream MCP servers.
- **Sandbox Any Code/Shell Execution:** Drop capabilities, restrict filesystem mounts, disable arbitrary outbound network by default, and enforce CPU/memory/time ulimits.
- **Block SSRF on Fetch Tools:** Resolve DNS and reject loopback, RFC1918 private networks, and cloud metadata (`169.254.169.254`) before connecting.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Prompt-enforced spending limit bypassed | Jailbroken prompt passes `refund(amount=5000)` | Deterministic server check rejects `amount > auto_cap` or routes to HITL interrupt |
| `shell=True` / raw filesystem access (`ASI05`) | Agent reads `.env` or runs destructive host command | Parameterized APIs + container/MicroVM sandbox + secrets kept outside sandbox |

## Trade-offs

- **Latency / Cost:** Negligible for AuthZ/SSRF checks; moderate for container/MicroVM sandbox provisioning.
- **Complexity:** Medium; essential engineering hygiene for Tier 1/2 systems.
- **Reliability / Security:** Neutralizes OWASP `ASI02`–`ASI05` at the infrastructure layer.

## Verification Signals

- Security unit tests confirm SSRF IPs, path traversal (`../`), over-limit writes, and wrong-tenant tokens fail with deterministic `403/denied` responses.

## References

- https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices
- https://genai.owasp.org/
