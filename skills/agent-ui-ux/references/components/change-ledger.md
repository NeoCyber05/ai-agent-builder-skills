# Component: Change Ledger with Undo (`change-ledger`)

> **Surface:** side panel next to a run, or an audit page | **Binds to:** confirmed tool effects (`tool_result` with an effect record), compensating-action results
> **Pairs with:** [approval-card](approval-card.md), [review-queue](review-queue.md)

**Job:** List everything an agent changed in real systems, newest first, each with before and after and an honest Undo that shows what depends on it and what cannot be taken back.

**Use when:**
- An agent writes to code, payments, CRM, docs, or chat, and people need to see and reverse what it changed.
- A run-side audit trail.
- After approval: a wrong approval should be reversible where the system allows it.

**Avoid when:**
- Approving before the change happens; use [approval-card](approval-card.md) or [review-queue](review-queue.md).
- Where time or money went; use [trace-waterfall](trace-waterfall.md).

## Data contract

- Entry: `{ id, at, system, actor (agent and on behalf of whom), summary, before, after, reversible, depends_on[], undo_state }`. Only effects the server confirmed belong here.
- Undo sends the ids to revert to an authorized endpoint. The backend runs the compensating actions and reports per-entry results. The ledger never assumes success.
- Mark irreversible effects with `reversible: false` (a sent email, a settled payment). Undo for them is absent or replaced by the available compensation ("Send correction").

## States

Per entry: `applied` → `undoing` → `undone` / `undo_failed (reason)`; `redo` where supported; `locked` (irreversible). The header shows counts per system.

## Interaction and keyboard

Tab moves through Undo and Redo. Focusing or hovering Undo previews the chain: entries that would also be undone, and entries that cannot be. Enter or Space performs it.

## Accessibility

An ordered list, newest first, labelled by the run or scope. Undo is named with the change and the number of dependents ("Undo: Update deal stage, also undoes 2 changes"). Before → after is plain text with the arrow read as "to". Results are announced politely.

## Motion

New entries open their row at the top, then fade in. Previewing Undo highlights dependents in one tone and irreversible ones in another. Undoing draws a strike across rows down the chain, one after another. Row heights never change. Reduced motion: instant.

## Responsive

Container query: below ~480 px numbers move to their own line, the system name drops from the time, and Undo/Redo become icon buttons with full accessible names. On touch, Undo/Redo show on every row.

## Pitfalls

- An Undo that silently fails or partially applies.
- Hiding irreversible effects, which makes the ledger dishonest.
- Recording intended actions instead of confirmed effects.

## Verify

Undo an entry with two dependents → three reverts and three results. Undo an irreversible entry → not offered, compensation shown. A failure in the compensating action renders `undo_failed` with its reason.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Agent Ledger](https://www.affectui.com/components/agent-ledger)
