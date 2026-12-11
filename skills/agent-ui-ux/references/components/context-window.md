# Component: Context Window and Compaction (`context-window`)

> **Surface:** next to the composer or in a session panel; debug and admin views | **Binds to:** per-part token counts from the provider or tokenizer; compaction events from the runtime
> **Pairs with:** [chat-composer](chat-composer.md), [memory-panel](memory-panel.md), [trace-waterfall](trace-waterfall.md)

**Job:** Show how full the model's context is and what occupies it (instructions, tool definitions, memory, attachments, conversation history), warn before it overflows, and put the fixes next to the problem: remove a file or compact the conversation.

**Use when:**
- Chat and agent products where answers get slow, costly, or forgetful as sessions grow.
- Freeing space ahead of the limit by removing attachments or compacting history.
- Debug views that explain a request's token split.

**Avoid when:**
- Billing or plan usage over a month; use a usage meter.
- A single percentage with nothing to act on; a simple meter is enough.
- Many small categories; merge minor ones into "Other" so colors stay distinct (roughly six at most).
- What the assistant remembers across sessions; use [memory-panel](memory-panel.md).

## Data contract

- `{ limit, model, parts: [{ id, kind, label, tokens | items[{ id, label, tokens, removable }] }] }`. A part with items takes its total from the sum of its items. Counts come from the provider's usage fields or a token-counting endpoint; the component never estimates them.
- Compaction is a runtime operation. The UI requests it, shows `compacting`, then renders what was summarized and how many tokens it saved, from the runtime's result.
- Raise the warning when the projected next request would exceed the limit, not after the model silently dropped content.

## States

`ok` → `warning` (approaching the limit; color plus words) → `full` (sending blocked or auto-compaction announced) · `compacting` → `compacted (saved N)`.

## Anatomy

Total as a share of the limit ("118k of 200k") → bar, cells, or treemap split by part → part list with expandable items and remove buttons → Compact action → caption ("Compacting…", "Saved 41k tokens").

## Interaction and keyboard

Parts with items are disclosure buttons; items have named remove buttons ("Remove file: report.pdf"). Hovering or focusing a part highlights its share. Tab reaches Compact.

## Accessibility

Expose it as a labelled group. Rolling numbers are hidden from assistive tech; screen readers get one sentence ("118 thousand of 200 thousand tokens used"). The visual field is decorative because every number is also in the list. The caption is a polite live region.

## Motion

Changes sweep through the cells in order, so removing an attachment visibly releases its share and later parts close the gap. Compaction shimmers the affected part, then clears it while numbers roll down. Hovering a part dims the others. Reduced motion: instant.

## Responsive

Fits up to ~360 px and works from ~300 px. Narrow widths use fewer cells per row, a shorter model tag, and an icon-only Compact with a full name. Rows are taller on touch.

## Pitfalls

- Showing raw token counts without a share of the limit.
- Compacting silently, which makes the assistant feel forgetful. Always show what was summarized.
- Client-side token estimates that disagree with billing.

## Verify

Fixture near the limit → warning before overflow. Remove a file → the total drops by its count. Compaction result → the caption shows the saved tokens from the runtime, and the screen reader hears it once.

## References

- [Component spec standard](spec-standard.md)
- [affectUI: Context Window](https://www.affectui.com/components/context-window), [Context Compaction](https://www.affectui.com/components/context-compaction), [context window UI guide](https://www.affectui.com/guides/context-window-ui)
