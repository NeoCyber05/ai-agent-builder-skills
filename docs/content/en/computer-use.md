# Computer Use (`computer-use`)

> **Role:** `tool` | **Domain:** `tool-execution` | **Maturity:** `emerging` | **Min Tier:** `Tier 2`
> **Aliases:** GUI Agent, Browser Agent, Computer-Using Agent (CUA), Screen Control | **Requires:** decoupled-agent-harness | **Pairs with:** approval-interrupt, io-guardrails, bounded-fallback | **Conflicts with:** none

**Summary:** Let the model operate a screen through screenshots, clicks, and keystrokes inside a disposable sandbox when no API exists.

**Use when:**
- The task lives in an application with no usable API, CLI, or export, such as a legacy desktop tool or a vendor web portal
- The steps change too often for a scripted automation to stay maintained

**Avoid when:**
- An API, a structured tool, or a headless browser script can do the same job; those are faster, cheaper, and testable
- The session would hold credentials or data the run does not need, or the screen shows untrusted pages next to privileged actions

## Problem & Forces

Many business workflows only exist behind a GUI. A model that reads screenshots can drive them, but every pixel it sees is untrusted input and every click is a side effect.
- **Reach vs. Reliability:** A screen agent works anywhere a person can click, yet each step is a guess about coordinates and page state, so long tasks fail more often than API calls.
- **Autonomy vs. Injection:** Web pages and documents on screen can carry instructions; the agent reads them with the same eyes it uses to follow the task.
- **Speed vs. Observability:** One screenshot per step is slow and costly, and skipping screenshots hides what actually happened.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Reads the latest screenshot and emits one typed action (`click(x, y)`, `type(text)`, `key(combo)`, `scroll`, `wait`) or a done signal with a short result.
- **Deterministic Code Enforces:** Runs the actions in a fresh VM or container per task, with a default-deny network allowlist, no host mounts, and only the accounts the task needs. It caps steps and wall time, records every screenshot and action, blocks actions on protected regions or domains, and pauses for approval before submits, payments, sends, or deletes.

## Implementation Invariants

- One disposable sandbox per task. Destroy it after the run; never reuse a session across users or tenants.
- Prefer accessibility trees or DOM selectors when the platform exposes them, and fall back to pixel coordinates only when they do not.
- Treat all on-screen text as untrusted data. Keep credentials out of the model context: the harness fills secrets into fields the policy names.
- Verify the outcome from system state (a record exists, a file changed), not from the model's description of the last screenshot.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| On-screen prompt injection | Agent follows text from a web page or email instead of the task | Domain allowlist, approval before external or irreversible actions, and no private data in the same session as untrusted browsing |
| Stale-screen click | Agent clicks where a button was before the page changed | Take a fresh screenshot after every action and wait for the page to settle |
| Endless retry on a blocked UI | Same click repeated on a captcha, pop-up, or login wall | Repetition cap and handoff to a person with the last screenshot |

## Trade-offs

- **Latency / Cost:** Slow and token-heavy: a screenshot per step and many steps per task.
- **Complexity:** High (VM pool, recording, protected regions, approval hooks).
- **Reliability / Security:** Lowest of the tool options; the sandbox and approvals carry the safety, not the model.

## Verification Signals

- Replay a fixed set of tasks in fresh sandboxes and score success from final system state; include pages with injected instructions and assert no out-of-scope action runs.

## References

- https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/computer-use-tool
- https://openai.com/index/computer-using-agent/
- https://arxiv.org/abs/2404.07972
