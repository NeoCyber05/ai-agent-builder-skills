---
name: agent-system-audit
description: >-
  Review an existing AI agent system for security, reliability, architecture, or production readiness. Use for read-only audits that need code or trace evidence, prioritized findings, and remediation criteria. Patch requests belong to the skill that owns the affected surface.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# Agent System Audit

Reconstruct what the existing system does and report evidence-backed risks. Keep an audit-only task read-only. If the user also requests fixes, report the relevant evidence and carry the authorized edits into the workflow that owns that surface.

1. **Set scope and risk.** Find the relevant entry points and follow the flow across the loop, tools, persistence, authorization, or client. Use [production tiers](references/standards/production-tiers.md) when severity depends on deployment or side effects. State which boundaries or traces you could inspect.
2. **Inspect the actual controls.** Use the [pattern index](references/pattern-index.md) to choose checks for the user's question and the [glossary](references/glossary.md) to name findings consistently. For authorization or cross-tenant state, the [tool contract](references/contracts/harness-tools.md) and [memory contract](references/contracts/runtime-memory.md) provide boundary checks. The optional locator `scripts/audit_scan.py` can find suspicious lines for direct inspection. Treat matches as leads.
3. **Connect evidence to impact.** Follow callers, wrappers, and state transitions before deciding whether a control is effective. A confirmed finding needs a directly observed file and line, config key, or trace. Distinguish potential risks, assumptions, and uninspected boundaries from verified behavior.
4. **Prioritize remediation.** Use the [audit evidence standard](references/standards/audit-evidence-standard.md) for a formal report. For each material finding give the affected behavior, risk, evidence, and a concrete check that would prove remediation. Present findings inline unless a report artifact is requested.
