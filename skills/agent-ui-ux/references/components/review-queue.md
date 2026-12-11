# Component: Review Queue (`review-queue`)

> **Surface:** dedicated review workspace or run panel | **Binds to:** open interrupts across runs (`interrupt_emitted`, `tool_approval_resolved`), sorted server-side or client-side by risk and age
> **Pairs with:** [approval-card](approval-card.md), [inline-diff](inline-diff.md), [agent-inbox](agent-inbox.md), [change-ledger](change-ledger.md)

**Job:** Let a person sign off what agents want to do at volume, one item at a time, with the riskiest and oldest first, the agent's uncertain spans flagged, and single-key Approve, Edit, Reject, and Skip.

**Use when:**
- High-volume sign-off: code changes, schema migrations, outbound messages, refunds, contract clauses.
- A run pauses on several approvals and people review them in sequence, then see what was approved, edited, or rejected.
- Review has a service level, so old items and items near a deadline must stand out.

**Avoid when:**
- A single action inside a chat; use [approval-card](approval-card.md).
- A board of background tasks with status; use [agent-inbox](agent-inbox.md).
- Occasional quick yes/no questions; use a [decision-card](decision-card.md).

## Two layouts

| Layout | Shape | Fits |
|---|---|---|
| Gate stack | The item to decide now on top of a short stack; decided items drop into a history list below | Approvals inside one run, a handful at a time |
| Review workspace | Queue on the left (title, type, waiting time), item on the right with diff or preview, flagged spans, and the agent's reason | Many items across runs, sorted by risk |

## Data contract

- Item: `{ interrupt_id, title, kind, risk, confidence?, created_at (when it started waiting), deadline?, reason, preview | files[{ path, unified_diff }], flags[{ span, note, source? }] }`.
- Restrict flags to spans where the agent is actually uncertain, each with a short explanation, anchored to the exact expression rather than the whole line.
- Decisions: approve, `edit → new preview and approval`, reject with a reason code, skip (no decision). Undo is supported only while the server has not acted, or through a compensating action recorded in the [change-ledger](change-ledger.md).
- Never delete decided items. A rejection remains visible as the place where the run halted.

## Interaction and keyboard

Single keys while focus is inside: A approve, E edit (modifier+Enter approves with edits, Escape cancels), R reject (1–4 picks a reason), S skip, J/K next and previous, F jump to the next flag, Z undo. Every key has a visible button with `aria-keyshortcuts`. In a gate stack, Left/Right move between open requests.

## Accessibility

Each queue row is a button whose name covers title, kind, risk, confidence, and age; `aria-current` marks the open item. Flagged spans take focus and reference their note through `aria-describedby`. Diff lines announce "added" and "removed". Status is always a word. Each decision is announced with the remaining count. When the current item leaves, focus moves to the next item.

## Motion

Keep it brisk: a decided row briefly shows its outcome mark, fades, and closes the gap (~300 ms). The next item follows a beat later. A rejected gate shakes once before dropping. A new item opens at its sorted position with a brief highlight. Reserve the height of the tallest pending card so the history list under the stack stays put. Reduced motion: instant.

## Responsive

Use container queries: side-by-side when wide; below ~640 px the queue sits on top (about three rows) with the item below; below ~420 px secondary labels wrap or hide, and diffs scroll horizontally inside their box.

## Pitfalls

- Sorting by arrival only, so a risky item waits behind trivia.
- Flagging whole files, which trains reviewers to ignore flags.
- Batch "approve all" for heterogeneous risk. Allow it only for items of the same kind and risk.

## Verify

Seed mixed-risk items → order is risk then age. Approve, reject, and undo by keyboard alone. An edit produces a new interrupt. Removing the current item from the data moves focus to the next.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Review Center](https://www.affectui.com/components/review-center) and [Approval Gates](https://www.affectui.com/components/approval-gates)
