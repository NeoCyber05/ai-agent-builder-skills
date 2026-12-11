# Anti-Pattern: Context-Starved Multi-Agent Decomposition (`context-starved-subagents`)

> **Severity:** `high` | **Domain:** `orchestration` | **Standards:** Cognition Don't Build Multi-Agents, MAST FC1-FC2
> **Fix Patterns:** `react-loop`, `orchestrator-workers`, `subagent-isolation`, `context-compaction`

**Summary:** Splitting tightly coupled write tasks across isolated agents or passing vague briefs that strip essential context.

**Symptoms:**
- Parallel subagents edit shared code or state without seeing each other's implicit design decisions
- Subagents duplicate work or lose parent intent (`MAST FM-2.3` task derailment)

## Why It Fails

Every action encodes implicit assumptions. When two isolated agents modify coupled artifacts in parallel without shared full context, they emit incompatible schemas, interfaces, or duplicate searches (~15x tokens with worse coherence).

## Detection Signals in Audits

- Multiple subagents sharing write access to the same codebase directory or DB rows simultaneously.
- Orchestrator prompts lacking non-overlapping scopes, output contracts, and stopping rules.

## Remediation

Default to a single-threaded agent with `context-compaction` for coupled write work; reserve `orchestrator-workers` strictly for read-heavy parallel exploration with explicit non-overlapping briefs.
