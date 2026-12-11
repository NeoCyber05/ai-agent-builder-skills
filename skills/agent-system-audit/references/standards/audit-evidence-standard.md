# Audit Evidence Standard (`agent-system-audit`)

An agent system audit MUST be **strictly non-destructive** and **evidence-driven**.

## Core Rules

1. **Read-Only Default:** Never edit, refactor, or patch production files when the user asks only for an audit. Emit findings and wait for explicit user approval to hand off remediation.
2. **Direct Evidence Required for Verified Findings:** Every verified finding MUST cite concrete `path/to/file:line_start-line_end` (or exact config key / trace ID / test output directly observed in the session).
3. **Absence of Evidence != Evidence of Absence:** NEVER declare that a control (e.g., rate limiting, WAF, auth middleware, sandboxing) "does not exist" merely because it was not seen inside the subset of files inspected. Record uninspected infrastructure or external boundaries under **Unknowns / Out of Scope**.
4. **Calibrate to Target Tier:** Evaluate gaps against the system's intended operational tier (`standards/production-tiers.md`). Do not flag missing distributed Temporal orchestration as a P0 defect on a Tier 0 local read-only CLI tool.

## Required Finding Schema

Every finding in `audit-report.md` MUST contain these fields:

- **ID:** Sequential identifier (`AUD-001`, `AUD-002`, ...)
- **Title:** Crisp defect summary
- **Severity:** `Critical (P0)` | `High (P1)` | `Medium (P2)` | `Low (P3)`
- **Confidence:** `High` (directly observed in code/config/trace) | `Medium` (strong structural indicator, requires runtime confirmation) | `Low` (heuristic lead)
- **Affected Component:** Exact file paths and line ranges or module names
- **Evidence:** Verbatim symbol/behavior observed at `file:line`
- **Technical Explanation & Impact:** Why this fails under production conditions (map to `MAST FM-*` or `OWASP ASI*` when applicable)
- **Recommended Remediation:** Specific pattern/contract fix (citing files in `references/patterns/` or `references/contracts/`)
- **Verification Criteria:** Concrete deterministic test or inspection condition proving the finding is closed

## Epistemic Separation in Report Output

Every audit report MUST explicitly separate four sections:
1. **Verified Findings** (backed by direct `file:line` or runtime evidence)
2. **Potential Risks** (inferred from partial code or missing boundaries)
3. **Assumptions** (e.g., assumed Tier 1 deployment, assumed untrusted user/web input)
4. **Unknowns & Out-of-Scope Files** (directories, infra configs, or runtime logs not inspected)
