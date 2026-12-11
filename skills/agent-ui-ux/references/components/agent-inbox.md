# Component: Agent Inbox, Running Pill, and Away Summary (`agent-inbox`)

> **Surface:** home view or dashboard (inbox), app header or sidebar (running pill), chat thread (away summary) | **Binds to:** run snapshots across threads: status, current step, open interrupts, terminal outcomes
> **Pairs with:** [approval-card](approval-card.md), [decision-card](decision-card.md), [review-queue](review-queue.md), [agent-plan](agent-plan.md)

**Job:** Give background agent work one calm place to land: what needs you, what is running, what failed, and what is done, each with one next action. Repeat it at three sizes.

**Use when:**
- Agents run work in the background and people return later to check results, failures, and anything blocked on them.
- The app needs a persistent indicator of background agent activity and of anything blocked on the person.
- A person returns to a thread where an agent kept working and needs a short catch-up.

**Avoid when:**
- One approval inside a chat; use [approval-card](approval-card.md).
- Following a single run's steps; use [agent-plan](agent-plan.md) or [trace-waterfall](trace-waterfall.md).
- Hundreds of jobs; page or search them in a data table.

## Three sizes

| Size | Content | Lives |
|---|---|---|
| Inbox | Columns or list grouped Needs you (waiting + failed) → Running → Done; rows expand to recent steps plus the one available action (Approve, Reject, Retry, Open) | Home or dashboard |
| Running pill | "4 running · 1 waiting on you" with a progress ring; opens a popover of tasks with current step, Pause/Resume, and Open | Header or sidebar, always visible |
| Away summary | "While you were away (3 h)": needs you first, then failed, then done, one action per row; "Got it" folds it to a divider | Inserted in the thread where the person's absence began |

## Data contract

- Task: `{ id, title, status: running|awaiting_human|failed|succeeded|paused, step?, done_steps, total_steps, startedAt|elapsed, needs?: { interrupt_id, what }, last_steps[] }`.
- Keep `step` brief and in the present tense ("Indexing 40 PDFs"). For a blocked task, name what it needs ("Needs a target region").
- With handlers attached, the component never changes a status itself: it emits the action, the server changes state, and the next snapshot moves the row. Paused tasks do not count as running.
- An answered "needs you" row in the away summary becomes done with the answer as its detail, and stays in place.

## Interaction and keyboard

Inbox: rows are disclosure buttons (Enter/Space), Escape closes and returns focus, the board/list switch is a radio group. Pill: the trigger opens the popover (Enter, Space, or Down), arrows move between tasks, Tab reaches each task's buttons, Escape returns to the trigger. Away summary: Got it folds it to a divider and moves focus to the divider; reopening returns focus to the previous action.

## Accessibility

The pill's name is the full summary ("Agent tasks: 4 running, 1 waiting on you") with `aria-haspopup` and `aria-expanded`. Each row reads title, state, and step. Icon buttons name their task ("Pause Nightly sync"). Announce only meaningful changes, such as a task starting to wait or finishing. Keep busy buttons focusable (`aria-disabled`). When a row leaves, move focus to the nearest row.

## Motion

Running rows tick a clock and spin a small ring; the pill's ring fills by steps. A status change updates the row in place first, then glides it to its new group. Step text crossfades in place. In the away summary only the "needs you" marker breathes. Reduced motion: instant.

## Responsive

Fixed row heights in every state (e.g. ~52 px; ~56 px on touch). The inbox shows columns from ~620 px and a list below. The pill popover is ~340 px but never wider than the viewport minus a margin, and it scrolls after about 5.5 rows (the half row hints at more). On small phones the trigger keeps only the counts while its accessible name stays complete.

## Pitfalls

- One modal per agent asking for attention instead of one inbox.
- Counting paused or stale tasks as running.
- Moving a row to Done before the terminal event arrives.

## Verify

A snapshot with mixed statuses gives the right grouping and counts. A task that starts waiting is announced once and shown in the pill. Removing the focused row moves focus to the nearest row. Reload restores the same state from the server.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Agent Inbox](https://www.affectui.com/components/agent-inbox), [Running Now](https://www.affectui.com/components/running-now), [Away Summary](https://www.affectui.com/components/away-summary), [Agent Recap](https://www.affectui.com/components/agent-recap)
