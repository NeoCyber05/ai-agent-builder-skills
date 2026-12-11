# Component: Tool Call Card and Group (`tool-call-card`)

> **Surface:** chat turn or run log | **Binds to:** `tool_selected`, `tool_invoked`, `tool_result` (success or error)
> **Pairs with:** [thinking-status](thinking-status.md), [approval-card](approval-card.md), [trace-waterfall](trace-waterfall.md)

**Job:** Show each tool call as one readable line (tool, human summary, status, time) with the exact inputs and outputs a click away, and fold a turn's calls into a group so the answer is not buried.

**Use when:**
- An agent chat or run log that includes function or tool invocations.
- Several calls per turn; wrap them in a group ("Ran 5 tools · 3.1s").
- Developer or power-user views where people copy exact arguments or results to debug.

**Avoid when:**
- No tool calls, only reasoning; use [thinking-status](thinking-status.md).
- End users who never need arguments; show a one-line status and keep details in a log.
- Dozens of calls across several agents; use a [trace waterfall](trace-waterfall.md) or a call-network view.
- Multi-megabyte payloads; trim or paginate on the server first.

## Data contract

- Map events one-to-one: `{ id, tool, summary, args, result?, error?, status: running|succeeded|failed, startedAt, endedAt? }`.
- `summary` is a human sentence: present progressive while running ("Querying orders for refunds") and past tense when done ("Queried orders · 9 refunds").
- Pass `args` and `result` as structured data and redact secrets and tokens before they reach the client. Cap displayed size and offer "Show all" for capped blocks.
- A retry is a new call with its own `id`, rendered right after the failed one, which stays visible.

## States

`selected` (optional, waiting for approval; hand off to [approval-card](approval-card.md)) → `running` (live timer) → `succeeded` or `failed` (reason in words plus Retry when the runtime allows it). Group state: "Using tools…" while any child runs, then "Ran N tools · total time", with a failure count when any failed.

## Anatomy

Header row: tool icon or logo · summary · status · duration · chevron. Body (folded): highlighted arguments and result with Copy buttons; error message with Retry. Group: stacked tool icons, aggregate summary, children as direct descendants.

## Interaction and keyboard

The header is a button (`aria-expanded`, `aria-controls`); Enter or Space toggles. Tab reaches headers, Copy, Show all, and Retry. Content of a closed card is skipped.

## Accessibility

Closed bodies are `inert`. A polite live region announces each call starting, finishing, or failing with its reason, and the group announces its aggregate once. Failures are conveyed by wording and an icon in addition to color. Copy buttons are named "Copy arguments" and "Copy result" and switch to "Copied".

## Motion

The body unfolds by animating its row height from 0 to auto (grid row `0fr → 1fr`) with a fade; the chevron turns. The status blurs to its new value and a check draws in on success. New tool icons pop into the group's stack. Reduced motion turns all of this into instant switches.

## Responsive

Fills its container down to ~320 px. Tool name and summary truncate; status never wraps. Code wraps long lines in narrow containers rather than scrolling the page. Headers are taller on touch screens.

## Pitfalls

- Hiding failed calls, which leaves a wrong answer unexplained.
- Rendering raw JSON inline in the chat for every call.
- Starting the timer when the card mounts instead of at `startedAt`, so reloads reset elapsed time.

## Verify

Fixture: three calls with one failure and a retry → group reads "Ran 4 tools, 1 failed", the failed card stays, and timers survive reload. Secrets in args are redacted in the client payload.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Tool Call Card](https://www.affectui.com/components/tool-call-card) and [tool call display guide](https://www.affectui.com/guides/tool-calls-agent-ui)
