# Component: Memory Panel (`memory-panel`)

> **Surface:** settings page, or a panel beside the conversation | **Binds to:** long-term memory records from the memory store (`{ id, text, category, source, created_at, paused }`) and their write APIs
> **Pairs with:** [context-window](context-window.md)

**Job:** Show what the assistant remembers across chats, where each memory came from, and let people correct, pause, or forget it, with an off switch for personalization that does not destroy what was saved.

**Use when:**
- Any assistant that keeps information between conversations.
- A person spots an incorrect memory in an answer and wants to correct it right there.
- Products that need a clear, reversible personalization switch.

**Avoid when:**
- What is in the model's context right now; use [context-window](context-window.md).
- Large memory stores that need sorting and bulk edits; a data table scales better.
- Account settings unrelated to what the assistant learned.

## Data contract

- Memory: `{ id, text, category, source (chat, file, email, connector) with link, created_at, paused, use_count? }`. Pass source and date already formatted.
- Forget is a soft delete with an undo window. The backend restores it on Undo, or the client holds the item until the window passes. Paused memories stay listed and counted; the backend excludes them from prompts.
- The master switch turns memory use off without deleting records. State clearly what it does.
- Memories derived from feedback ("always use the formal greeting") can arrive as proposals people Keep or Forget before the agent uses them.

## Interaction and keyboard

Master switch, then category chips (radio group, arrow keys), search, and per-memory Edit, Pause, and Forget. Enter saves an edit (Shift+Enter adds a new line); Escape cancels editing or closes search. Actions also appear on keyboard focus, not only on hover.

## Accessibility

Expose the panel as a labelled group. The switch has `aria-checked`. Each category group is a labelled section. Every action names its memory ("Forget 'Works in CET timezone'"). Filtered or folding rows are `inert`. The status line announces counts, the forgotten item with Undo, and editing hints.

## Motion

Filtering collapses hidden rows where they stand rather than sliding the list. A forgotten row folds out; Undo restores it at its original position and brings it into view. Paused rows dim and gain a "Paused" label. Counts roll. Reduced motion: instant.

## Responsive

Up to ~400 px, works from ~300 px. Chips drop their counts and scroll sideways with an edge fade when they do not fit. On touch, actions are always visible with taller hit areas.

## Pitfalls

- Hard-deleting on click with no undo.
- Showing memories without their source, which makes people distrust or ignore them.
- Paused memories still sent to the model.

## Verify

Forget then Undo → the record is restored server-side. Pause → excluded from the next prompt (check the request payload). Master switch off → no memory in prompts, and records are intact.

## References

- [Component spec standard](spec-standard.md)
- [affectUI: Memory Panel](https://www.affectui.com/components/memory-panel) and [Feedback Memory](https://www.affectui.com/components/feedback-memory)
