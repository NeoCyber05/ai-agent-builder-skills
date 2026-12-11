# Agent Component Spec Standard

Apply this standard to every agent-facing component, whether it has a card in the [component index](index.md) or not. A component is done when each section below has a concrete answer for it and the [Verify](#verify) checks pass.

## 1. Bind to runtime data, never to prose

- Drive every status, step, tool row, approval, and cost from typed events or snapshots in the [runtime/client contract](../contracts/runtime-ui.md). Model text may label a step. It never decides that a step ran, succeeded, or was approved.
- Give every rendered entity a stable `id` from the runtime (run, step, tool call, interrupt, agent, change). Animations, focus, timers, and live-region messages track the `id`, not the array index.
- Pass the whole current tree or list on each update and let the component diff by `id`. New ids enter, missing ids leave, known ids move or update in place.
- Keep failed and superseded items. A retried call, a rejected gate, or a rewound attempt is a new entity with its own `id`. The old one stays visible, marked as failed or superseded, because it explains the outcome.
- Take times as `startedAt`/`endedAt` from events and tick locally. Take token counts and costs from the provider or backend. Components display numbers; they do not count tokens, price calls, or infer status from elapsed time.
- Treat model and tool strings as untrusted. Render as text, cap payload size, redact secrets before data reaches the client, and render unknown types through a plain fallback.

## 2. Name the states explicitly

Every component documents the states it can show and what moves it between them. The baseline for anything tied to a run:

| State | Shown when | Must not be confused with |
|---|---|---|
| `idle` / `pending` | Entity exists, work not started | running |
| `running` | Start event received, no terminal event yet | stalled (show stale after a reconnect gap) |
| `awaiting_human` | Open interrupt or question | paused by the user |
| `cancelling` | Stop requested, not yet confirmed | cancelled |
| `succeeded` / `failed` / `cancelled` | Terminal event or snapshot confirms it | a closed stream |
| `stale` | Connection lost; showing last confirmed state | failure |

Write status labels as words. One short present-tense verb phrase while running ("Searching docs") and a past-tense summary when done ("Searched docs · 3 results"). Color and icons reinforce the word; they never replace it.

## 3. Keep layout stable

- Content grows in one direction. A streamed answer, a log, or a list appends downward; nothing above it changes size.
- Fix row heights for live lists (steps, tasks, tool rows, ledger entries) so a changing status, timer, or badge never moves another row. Truncate with an ellipsis and expose the full text on hover and focus.
- Reserve space for things that arrive late (source row, action bar, status line), or add them below the content they follow.
- Follow new content only while the reader is at the end. Once they scroll away, stop following and offer "Jump to latest".
- Let a box glide to its new height when content is swapped (regenerated answer, expanded detail) instead of snapping.
- Fold detail behind a disclosure: one readable line first, raw arguments, payloads, and reasoning on demand.

## 4. Motion budget

Motion explains a change; it is not decoration. Use one attention-drawing motion per component, on the thing that changed, usually the active step, the new row, or the decision.

| Use | Duration (guide) | Notes |
|---|---|---|
| Hover, press, color change | ≤120 ms | No movement |
| Fades, chevrons, tooltips | ~150–180 ms | |
| Menus, popovers, highlight glide, fold/unfold | ~200–250 ms | Open toward the side with room |
| Layout morphs (card to new slot, row resolving into a summary) | ~300 ms | Use position-diff (FLIP) animation keyed by `id` |
| Staggered entrance of a list | 30–60 ms per item | Cap the total; long lists appear at once |

- Anything a person waits on finishes in under ~250 ms. Exits run faster than entrances.
- Entering content rises a few pixels and fades in. A chosen item may pop with a small overshoot. Never overshoot movement across the screen.
- Loading uses a soft sheen or shimmer on the label or placeholder, not a full-screen spinner. Rolling numbers are for values that change, never for every token.
- Under `prefers-reduced-motion: reduce`, transitions become instant, loops stop, and every state change still happens. Test that nothing depends on an animation finishing.

## 5. Accessibility and keyboard

- Use native elements first: buttons are `<button>`, lists are lists, inputs are inputs. Follow the matching [WAI-ARIA APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) for trees, listboxes, menus, radio groups, disclosures, and dialogs.
- Announce status changes once through a polite live region ("fetch_orders finished", "Approved: Email price change", "1 task waiting on you"). Never announce streamed tokens. Mark a streaming region `aria-busy` and announce in whole sentences or at completion.
- Every icon-only control has an accessible name that includes its target ("Forget memory: Works in CET timezone", "Pause Nightly sync"). Hide decorative timers, sparkles, and shortcut glyphs from assistive tech and describe countdowns once with `aria-describedby`.
- Closed disclosures and folded rows are `inert`, so keyboard and screen readers skip hidden content.
- Focus never drops to the page. After a decision, removal, or fold, move focus to the next actionable item, the resolved summary row, or the control that opened it. Use `aria-disabled` rather than `disabled` on a button that is busy but must keep focus.
- Show focus rings for keyboard focus only (`:focus-visible`). Text fields show focus by a firmer border, not a ring.
- Baseline keys: Tab moves between stops, Enter or Space activates, Escape closes, cancels, or dismisses and returns focus. Composite widgets (lists of steps, chips, options) use one tab stop with arrow keys inside. Shortcuts for frequent decisions (Approve, Deny, Y/N, 1–5) are listed with `aria-keyshortcuts` and hidden on touch screens.

## 6. Responsive and theming

- Size against the container, not the viewport. Use [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries) so the same component works in a chat column, a side panel, and a dashboard tile.
- State a maximum width and a minimum supported width (typically 300–320 px). Document what steps aside at each threshold: shortcut hints first, then secondary labels, then icons keep only their glyph while their accessible name stays complete.
- On touch screens, raise hit areas to at least 24×24 CSS px ([WCAG 2.2 target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) and aim for 40–44 px rows. Always show actions that desktop reveals on hover, and drop hover-only tooltips.
- Popovers and menus stay inside the visible frame (width capped at viewport minus a margin) and open toward the side with more room.
- Long words, URLs, and names wrap or truncate; code scrolls horizontally inside its own box. The component never widens its container.
- Support dark mode through tokens switched by an ancestor class or attribute, and mirror for right-to-left without flipping numbers or durations.

## 7. Placement and scale limits

Document where the component lives (in the chat turn, above the composer, in a side panel, on a dashboard, in a header pill) and the scale it is built for. When the data outgrows it, name the next view: a handful of sources becomes "+N"; a few dozen tasks become a paged table; ten agents in lanes become a tree with folding; hundreds of tasks become a grid.

## Verify

- Drive the component from recorded event fixtures: normal run, failure plus retry, cancellation, duplicate and late events, reconnect with a snapshot, and an open interrupt restored on reload.
- Check states: every state in section 2 is reachable and labelled in words.
- Check layout: no shift above streamed content; fixed rows do not move when a neighbor changes; scroll-follow stops when the reader scrolls up.
- Check keyboard: complete the main task without a pointer; focus lands somewhere sensible after every decision or removal.
- Check screen reader: one announcement per status change, none per token.
- Check reduced motion, the minimum width, a touch viewport, dark mode, and RTL in the rendered client.

## References

- [WAI-ARIA Authoring Practices: patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [MDN: ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)
- [WCAG 2.2: target size (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [affectUI accessibility notes](https://www.affectui.com/docs/accessibility) and [motion tokens](https://www.affectui.com/design-system/motion), a commercial catalog of agent components surveyed for this standard
