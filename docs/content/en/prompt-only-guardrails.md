# Anti-Pattern: Prompt-Only Authorization & Policy Limits (`prompt-only-guardrails`)

> **Severity:** `critical` | **Domain:** `security` | **Standards:** OWASP ASI02, OWASP ASI03, MCP Security Best Practices
> **Fix Patterns:** `tool-authz-zero-trust`, `typed-tool-contracts`, `approval-interrupt`

**Summary:** Relying on system prompt wording instead of deterministic server code to enforce permissions, tenant scope, and spending limits.

**Symptoms:**
- Monetary limits (`refund <= $50`), tenant IDs, or access controls enforced solely inside system prompt text
- LLM-editable JSON schema exposes `user_id`, `tenant_id`, or raw SQL/shell strings

## Why It Fails

System prompts are probabilistic steering hints, not security boundaries. Any jailbreak or indirect injection can coax the model into overriding textual caps or tampering with `tenant_id` parameters.

## Detection Signals in Audits

- Security constraints present only in prompt strings with no matching assertion in Python/TS tool handlers.
- LLM schema includes `user_id`, `role`, `tenant_id`, or arbitrary file paths/commands without sandbox or DI injection.

## Remediation

Move all identity, tenant scoping, path/SSRF checks, and numeric policy thresholds into deterministic harness/tool code (`typed-tool-contracts`, `tool-authz-zero-trust`).
