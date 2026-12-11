# Component: Agent Plan, Trail, and Steering (`agent-plan`)

> **Surface:** chat turn, task card, or side panel | **Binds to:** plan snapshot, `step_started`, `step_finished`, `interrupt_emitted`, `steering_applied`
> **Pairs with:** [approval-card](approval-card.md), [tool-call-card](tool-call-card.md), [chat-composer](chat-composer.md)

**Job:** Show an agent's steps before, during, and after a run. People review and edit the plan before it starts, follow the current step while it runs, steer with notes the agent picks up at the next step, and retry from a failed step.

**Use when:**
- A multi-step run where a misordered or unnecessary step wastes time, money, or external side effects.
- A long run where people need "done, now, next" without reading a full trace.
- People notice mid-run that something should change and a correction at the next step is cheaper than a restart.

**Avoid when:**
- A single yes/no before one action; use [approval-card](approval-card.md).
- Reasoning without editable steps; use [thinking-status](thinking-status.md).
- Timing and cost of every call; use [trace-waterfall](trace-waterfall.md).
- Several agents; use [agent-tree](agent-tree.md).

## Modes

| Mode | What people do | Key rule |
|---|---|---|
| Review (before run) | Rename, reorder, remove, add steps, then Run | Run the edited steps the UI hands back, not the original proposal |
| Trail (during run) | Watch done, current, and upcoming steps; open sub-steps; answer a step that waits for approval | Exactly one running step; waiting steps show a distinct "Needs you" marker |
| Steering (during run) | Leave a note the agent applies at its next step, or interrupt immediately; pause and resume | A note is pending until `steering_applied` shows which step took it |
| Result (after run) | See durations, failures, and retry from a failed step | Retry returns the failed step and all later steps to pending |

Optionally compare against the plan: draw each step's planned duration as a ghost bar and mark overruns. Move the expected finish as steps run late.

## Data contract

`steps[]`: `{ id, title, detail?, tools?[], status: pending|running|awaiting_human|succeeded|failed|skipped, startedAt?, endedAt?, plannedMs?, substeps?[], notes?[] }`. Sub-step titles state what happened ("Located the null currency field"). Steering notes carry an `id` and move from the queue into the step that applied them, as one update.

## Interaction and keyboard

- Review: the steps form an ordered list; Up and Down move focus, Alt+Up/Down reorders, Enter renames (Enter saves, Escape cancels), Delete removes. Drag handles are pointer-only extras.
- Trail: Enter or Space opens sub-steps; a "Needs you" step opens Approve and Decline with focus on the safer default for risky actions.
- Steering: Enter queues for the next step; a modifier plus Enter applies now; Escape clears the field.

## Accessibility

Use an ordered list labelled by the task. Mark the active step with `aria-current="step"`. Each step's accessible name combines title, state, and duration ("Fetch invoices, done, 12 s"). The header reads progress in words ("3 of 5 steps done"). Moves, renames, removals, notes picked up, and step completion or failure are announced politely. Folded sub-steps are `inert`.

## Motion

Reordering uses a position-diff glide keyed by step `id` (also for keyboard moves). In the trail, only the active step moves (a ring or soft light); done steps draw a check; the progress line fills segment by segment. When the runtime applies a note, it moves from the queue into the step that used it. Reduced motion: instant changes.

## Responsive

Fixed row heights (e.g. ~32 px steps and ~24 px sub-steps; ~40/28 px on touch) so timers and badges never shift rows. Long sub-step lists fold to a window around the current one ("+N earlier", "+N more"). Container ~300–460 px. Grips and remove buttons are always visible on touch.

## Pitfalls

- Keying animations and timers by index, so reorders scramble timers.
- Showing a steering note as applied when it is only queued.
- Restarting the whole run after one step fails.

## Verify

Edit the plan, run it, and assert the runtime received the edited steps. Fail step 3 and retry, so steps 3–5 reset and 1–2 keep their results. A note queued during step 2 renders inside step 3 only after `steering_applied`.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Agent Plan](https://www.affectui.com/components/agent-plan), [Agent Trail](https://www.affectui.com/components/agent-trail), [Agent Steering](https://www.affectui.com/components/agent-steering), [Plan vs Actual](https://www.affectui.com/components/plan-vs-actual)
