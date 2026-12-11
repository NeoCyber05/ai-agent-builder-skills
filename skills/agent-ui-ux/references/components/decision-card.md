# Component: Decision Card (`decision-card`)

> **Surface:** directly above the chat composer, same column | **Binds to:** `interrupt_emitted` of kind question or choice; resolution via the interrupt endpoint
> **Pairs with:** [chat-composer](chat-composer.md), [approval-card](approval-card.md), [review-queue](review-queue.md)

**Job:** Ask the person one question the agent cannot settle alone (which option, which variant, how to proceed), with a few concrete options, the consequences of each, and room for the person's own words.

**Use when:**
- A conversational agent is blocked on a single choice from the person.
- The agent hits a fork with real trade-offs. Show each option's consequence and mark the one the agent recommends, while the person decides.
- Several runs each wait on one quick answer; page through them in one card.

**Avoid when:**
- Approving an exact action with a diff or arguments; use [approval-card](approval-card.md).
- Many open decisions worked through as a list; use [review-queue](review-queue.md).
- Steering a run that is still working; use [agent-plan](agent-plan.md) steering.

## Data contract

- `{ interrupt_id, question, options: [{ id, label, summary, consequences?, risk?, recommended? }], allow_free_text, task_ref }`. Keep three to five options with one-line summaries and mark at most one as recommended.
- Answer: `{ interrupt_id, option_id | free_text, idempotency_key }`. Remove the decision from the list only after the server acknowledges it.
- "Later" defers without answering. The run stays `awaiting_human` and the decision must remain reachable (badge, inbox).

## States

`open (n of m)` → `submitting` → next decision, or the card folds away after the last one. `deferred` folds the card to one line with "Show".

## Interaction and keyboard

Number keys 1–5 answer immediately; Up/Down (or Left/Right on tiles) move; Enter answers with the focused option; Down from the last option enters the free-text field and Up from an empty field returns; Escape defers. Options form a listbox with one tab stop.

## Accessibility

Label the card's group with the question text; options carry `aria-keyshortcuts`. Announce answers and deferrals with the remaining count. After an answer, focus goes to the next decision; after the last, the host moves focus back to the composer. Focus never falls to the page, even if the host removes the focused decision.

## Motion

Each following decision fades in; once none remain, the card collapses. Recalling a deferred card pulses it once. Reduced motion: instant.

## Responsive

Takes the composer's width. Titles and fact values wrap to two lines then truncate; nothing overflows on phones. Option tiles become rows below ~420 px. Touch rows are ~44 px tall.

## Variants

- **Option tree:** for a fork with branching consequences (data cleanup, rollout, refund policy), lay options out as branches with their effects, risky branches marked, and the agent's pick highlighted. Use it when the consequences are the content.
- **Quick binary set:** a handful of yes/no questions with two answers each that confirm and fold away.

## Pitfalls

- Asking open questions in plain chat text that cannot be restored, deferred, or counted.
- More than five options, or options without consequences, which makes people guess.
- Leaving focus stranded after the card folds.

## Verify

Answer with a number key → one acknowledged submission → focus on the next decision. Defer → run still `awaiting_human` and visible in the inbox. Reload → open decisions restored from the snapshot.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [WAI-ARIA APG: listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/)
- [affectUI: Decision Card](https://www.affectui.com/components/decision-card) and [Decision Tree](https://www.affectui.com/components/decision-tree)
