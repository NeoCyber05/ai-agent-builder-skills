# Component: Thinking Status (`thinking-status`)

> **Surface:** answer slot before and while an agent works; small summary card after | **Binds to:** `step_started`, `step_finished`, `activity_snapshot`, `tool_invoked`, first `text_delta`
> **Pairs with:** [streamed-answer](streamed-answer.md), [tool-call-card](tool-call-card.md), [agent-plan](agent-plan.md)

**Job:** Show that the agent is working and on what, using labels backed by runtime events, at three sizes: a one-line pill, an expandable panel of steps and sources, and a post-answer summary.

**Use when:**
- The wait between sending and the first token, or between steps of a run.
- Searching, reading, and drafting phases where a visible trail builds trust in a long wait.
- After an answer, to say how long it took, which models took part, and which sources were searched.

**Avoid when:**
- Waits under ~0.5 s; the indicator would only flash.
- Progress is measurable (bytes, items); use a progress bar with a value.
- Loading a page or data without distinct phases; use a skeleton.
- People need every call with arguments; use [tool-call-card](tool-call-card.md) or a [trace](trace-waterfall.md).

## Three sizes

| Size | Content | Lives |
|---|---|---|
| Pill | Spinner + one label rolling through phases ("Searching", "Checking 5 sources", "Drafting") → check | Inline in the answer slot or next to a button |
| Panel | Header with live timer → steps appearing one by one → source chips ("+N more") → "Worked for 42s" | Above the answer, collapsible |
| Summary | Bar segmented by step kind, time per kind, models used, sources searched | Above or below a finished answer |

## Data contract

- Phases and steps come from events: `{ id, kind, label, startedAt, endedAt?, status }`. Labels are two to four words, present tense while running and past tense when done.
- Use a timer-only fallback ("Working… 12s") when the runtime provides no step events. Do not synthesize steps from model prose ([anti-pattern](../anti-patterns/cot-as-status.md)).
- Private reasoning stays private. If the product exposes a reasoning summary, show it folded and labelled as a model summary, not as runtime status.

## States

`waiting` → `phase n` (label swaps in place) → `done` (settles on a check and becomes "Worked for …") or `failed`/`cancelled` in words. Swap to the streamed answer shortly after the first token arrives.

## Interaction and keyboard

The panel header is a button (`aria-expanded`) that folds the steps; the header stays visible. Source chips are links with tooltips on hover and focus; "+N more" reveals the rest.

## Accessibility

The pill is `role="status"` (polite): each new phase and the final label are read once. Spinner, shimmer, and timer digits are hidden from assistive tech. New panel steps are announced politely.

## Motion

Use one moving thing: the active label shimmers, or a small mark pulses. The outgoing label slides up while the incoming one replaces it, and the pill eases to its new width. On completion the spinner shrinks and a check draws in. Reduced motion stops the shimmer and spinner and switches labels instantly.

## Responsive

The pill sizes to its label and stays one line, which is why labels must be short. The panel works from ~300 px with no card chrome. On touch screens, tap targets are taller.

## Pitfalls

- A label that keeps saying "Thinking…" after the run failed or disconnected.
- Rolling through canned phases on a timer, which presents fake progress as runtime status.
- Leaving the panel expanded by default on every message; fold it once the answer arrives.

## Verify

Fixture with no step events → timer fallback only; with steps → labels match events one-to-one; failure mid-run → failure label, not a check; screen reader hears each phase once.

## References

- [Anti-pattern: model prose as runtime status](../anti-patterns/cot-as-status.md) and [component spec standard](spec-standard.md)
- [affectUI: Thinking Loader](https://www.affectui.com/components/thinking-loader), [Thinking State](https://www.affectui.com/components/thinking-state), [Reasoning Summary](https://www.affectui.com/components/reasoning-summary)
