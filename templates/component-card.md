# Component: <Component Name> (`<component-slug>`)

> **Surface:** <where it lives: chat turn, above composer, side panel, dashboard tile, header> | **Binds to:** <runtime events or snapshots from contracts/runtime-ui.md>
> **Pairs with:** <neighboring component cards>

**Job:** <One sentence: the question this component answers for a person, and the outcome.>

**Use when:**
- <Concrete product situation>
- <Second situation>

**Avoid when:**
- <Situation where another component fits better> — name that component.
- <Scale limit: what happens when the data outgrows it>

## Data contract

Entity shape with stable `id`, status, times from events, and who computes totals. State what the component never does (count tokens, authorize, infer status).

## States

Named states and the events that move between them. Include failure, cancellation, stale or reconnecting, and awaiting a person where relevant.

## Anatomy

Parts in reading order.

## Interaction and keyboard

Keys per state. One tab stop for composite widgets. Where focus goes after each decision or removal.

## Accessibility

Roles and names, what is announced once (never per token), what is inert or decorative.

## Motion

The one moving thing, entrances and exits, layout morphs, and reduced-motion behavior.

## Responsive

Max and min width, what steps aside at each container threshold, touch targets, RTL.

## Pitfalls

Two or three real failure modes.

## Verify

Fixture-driven checks for the states above, plus keyboard, screen reader, reduced motion, and narrow width.

## References

- Primary specs (WAI-ARIA APG pattern, protocol docs) and the component spec standard.
