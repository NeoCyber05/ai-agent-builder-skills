# Anti-Pattern: Unmitigated Lethal Trifecta (`lethal-trifecta`)

> **Severity:** `critical` | **Domain:** `security` | **Standards:** Willison Lethal Trifecta, OWASP ASI01, OWASP ASI02
> **Fix Patterns:** `break-lethal-trifecta`, `plan-then-execute-cfi`, `approval-interrupt`, `tool-authz-zero-trust`

**Summary:** Combining private data access, untrusted input exposure, and unguarded external egress in the same agent execution context.

**Symptoms:**
- Single agent simultaneously accesses private DB/files, fetches untrusted external content, and holds outbound email/HTTP/webhook tools
- Untrusted web/email payload triggers exfiltration of private records

## Why It Fails

Indirect prompt injections hidden in fetched pages, tickets, or documents hijack model reasoning and abuse outbound tools (or markdown image beacons) to leak sensitive data—probabilistic prompt instructions cannot stop this reliably.

## Detection Signals in Audits

- Tool registry grants read access to internal data + untrusted web/email ingestion + outbound send/post tool without structural separation or HITL/CFI gating.

## Remediation

Sever at least one trifecta leg in code (`break-lethal-trifecta`), isolate untrusted readers, lock plans upfront (`plan-then-execute-cfi`), or enforce pre-execution approval (`approval-interrupt`).
