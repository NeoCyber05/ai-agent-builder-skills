# Component: Trace and Cost Waterfall (`trace-waterfall`)

> **Surface:** run detail page or debug panel next to a chat | **Binds to:** span data (OpenTelemetry GenAI spans or equivalent): LLM calls, tool calls, sub-agents, with times, tokens, and cost
> **Pairs with:** [agent-tree](agent-tree.md), [tool-call-card](tool-call-card.md), [context-window](context-window.md)

**Job:** Answer "why did this take four minutes?" and "which step made it expensive?" by laying model calls, tool calls, and sub-agents along a shared time axis with their duration, tokens, and spend, so the widest bar points at the problem.

**Use when:**
- Debugging an agent run: slow calls, retries, idle waits, and the most expensive step.
- A live run where people watch spans start, grow, and finish.
- A cost view of a run, sorted by spend instead of time.

**Avoid when:**
- Hierarchy only, without timing; use [agent-tree](agent-tree.md).
- A single agent's step checklist; use [agent-plan](agent-plan.md).
- Spend over days or weeks against a budget; use a usage meter.

## Variants

| Variant | Axis | Answers |
|---|---|---|
| Timeline waterfall | Time; nested span rows | Where did the time go; what ran in parallel |
| Cost waterfall | Cost or tokens; largest first, bars stepping to the total | Where did the money go |
| Token flow | Prompt parts → models → outcomes (answered, retried, cancelled) | How much was wasted on retries and cancellations |
| Critical path | Spans that decided the end time | What to optimize first |

## Data contract

- Span: `{ id, parent_id?, kind: llm|tool|agent, name, start_ms, end_ms?, status, tokens_in?, tokens_out?, cost?, model?, error? }`. Times are milliseconds from the run start, not wall-clock timestamps.
- Each span reports only its own tokens and spend; the view aggregates descendants. Retries are separate spans, and the failed attempt remains.
- Pass the whole tree on each update; ids keep rows in place. Payloads (prompts, responses) load on demand with redaction, not inside the span list.

## Interaction and keyboard

Rows form a tree with roving focus (one tab stop): Up/Down move, Home/End jump, Right opens or enters children, Left folds or goes to the parent, Enter opens the detail dialog (Escape returns to the row). Filters for errors, retries, and kind; search highlights matching spans.

## Accessibility

Expose rows as `treeitem`s whose names combine span name, kind, outcome, duration, and spend. Hide axis ticks, gridlines, and the current-time marker from assistive tech. The run state (live, done, failed) is announced when it changes. The detail view is a labelled dialog.

## Motion

Spans enter as rows whose bars extend from their start offset; an in-progress span keeps extending with a subtle leading highlight while a current-time marker advances. If the run exceeds the axis, rescale smoothly to the next round interval rather than jumping. Folded parents show their children as tick marks on their own bar. With reduced motion, changes apply without animation.

## Responsive

Container query: wide containers place the span hierarchy beside the time axis. Below ~560 px each row stacks (name and numbers on one line, bar full-width below). Narrower still, muted detail drops so names keep their room.

## Pitfalls

- Mixing timestamps and offsets, so bars drift.
- Pre-summed parent costs that double count.
- Shipping raw prompts and tool payloads to every viewer. Gate them by role and redact them.

## Verify

Replay a recorded trace and check totals against the backend: per-span cost sums to the run total, and the slowest span is marked. Keyboard navigation through nested spans works. The live fixture keeps the axis stable.

## References

- [OpenTelemetry GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) and [component spec standard](spec-standard.md)
- [affectUI: Trace Waterfall](https://www.affectui.com/components/trace-waterfall), [Cost Waterfall](https://www.affectui.com/components/cost-waterfall), [costs and token usage guide](https://www.affectui.com/guides/ai-agent-costs-token-usage-ui)
