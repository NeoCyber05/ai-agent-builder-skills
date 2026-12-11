# Component: Approval Card (`approval-card`)

> **Surface:** chat turn or run log, next to the work | **Binds to:** `interrupt_emitted { interrupt_id, action_preview }`, `tool_approval_resolved`
> **Pairs with:** [tool-call-card](tool-call-card.md), [permission-request](permission-request.md), [review-queue](review-queue.md), [change-ledger](change-ledger.md)

**Job:** Ask a person before one consequential action, showing exactly what will happen, then lock until the runtime confirms the outcome and collapse into a resolved row.

**Use when:**
- The next action is hard to reverse or affects other people: sending, paying, deleting, publishing, deploying, or changing access.
- Each pending interrupt in a chat or run log gets its own card.
- Requests that should expire on a defined policy when nobody answers.

**Avoid when:**
- Many pending requests triaged in bulk; use [review-queue](review-queue.md).
- Harmless, reversible actions; do them and offer undo in the [change-ledger](change-ledger.md).
- A destructive action the user triggered directly; a regular confirm dialog fits.
- The agent asks for a standing right rather than one action; use [permission-request](permission-request.md).

## What the card must show, in order

1. The action as an imperative sentence: "Email the March price change to 412 customers".
2. The decisive parameters: who receives it, how much, which files, which system and environment.
3. What the outcome will look like: the rendered message, the diff, or the resulting record.
4. Risk and reversibility in words. Derive risk from the action (external, paid, irreversible ≥ medium), never from model confidence.
5. Approve and Deny, plus Edit when the server supports re-validating an edited action.

## Data contract

- `interrupt_id`, `action_preview` (server-built), `risk`, `reversible`, `expires_at?`, `on_timeout` policy (remind, safe default, cancel).
- Submit `{ interrupt_id, decision, idempotency_key, edited_args? }`. The card stays locked (busy) until the server acknowledges. An edit returns a new preview and a new interrupt; never execute edited args under the old approval.
- "Always allow this action" is a server-side policy change scoped to a tool and target. Destructive actions never offer it.
- Restore unresolved cards from the server snapshot on reload; dedupe by `interrupt_id`.

## States

`pending` → `submitting` (buttons `aria-disabled`, focus kept) → `approved` / `denied` / `edited → new pending` / `expired` → resolved row showing who decided and when. A stale preview (target changed) re-fetches before allowing Approve.

## Interaction and keyboard

Modifier+Enter approves while focus is inside the card; Escape denies. Tab order is option checkbox → Edit → Deny → Approve. Never pre-focus Approve on destructive actions. Hide key hints on touch devices. Once decided, place focus on the resolved summary row.

## Accessibility

`role="group"` named by the action title, with the details and the countdown as its description. Buttons carry `aria-keyshortcuts`; visual key hints are `aria-hidden`. Describe the countdown once in text ("Declines automatically in 30 seconds"), hide the ticking digits, and stop the clock while the pointer or focus is on the card. Announce the decision ("Approved: Email price change").

## Motion

The countdown ticks without animation and changes tone near expiry. On a decision the card blurs out, its height glides down into a compact resolved row, and a check or cross draws in. Reduced motion switches instantly; only a slow busy spinner remains.

## Responsive

Fills its container down to ~320 px. Below ~400 px the two buttons split one full-width row and hints hide; secondary words in the risk badge and the resolved time drop out. Titles and values truncate with full text on hover and focus.

## Pitfalls

- Approval as a chat reply ("yes"), so the card disappears on reload ([anti-pattern](../anti-patterns/cot-as-status.md)).
- Unlocking on click instead of on server acknowledgement, so a double-click runs the action twice.
- Vague cards ("The agent wants to continue") that train people to click Approve blindly.

## Verify

Reload with an open interrupt → the card is restored once. Double-click Approve → one submission (idempotency key). Edit → new preview and interrupt. Expiry applies the stated policy. Keyboard-only approve and deny work, and focus lands on the resolved row.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [Microsoft HAX guidelines](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)
- [affectUI: Approval Card](https://www.affectui.com/components/approval-card) and [approval UI guide](https://www.affectui.com/guides/approval-ui-ai-agents)
