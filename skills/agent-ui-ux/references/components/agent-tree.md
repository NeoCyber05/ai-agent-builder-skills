# Component: Agent Tree, Lanes, and Handoffs (`agent-tree`)

> **Surface:** beside a run's chat or log; ops dashboard | **Binds to:** sub-agent lifecycle events (`step_started`/`step_finished` with `parent_id`), handoff events, open interrupts, cost and token totals per agent
> **Pairs with:** [trace-waterfall](trace-waterfall.md), [agent-inbox](agent-inbox.md), [approval-card](approval-card.md)

**Job:** Make multi-agent work legible. A tree shows who started whom, lanes show who was busy when, and handoffs show what context moved between agents. Each agent shows status, time, and cost, rolled up per branch.

**Use when:**
- An orchestrator delegates subtasks to sub-agents, which can delegate further.
- People need to spot the branch that is still running, waits on them, failed, or is expensive.
- Work passes along a pipeline (research → write → review) and weak results must be traced to where context was lost.

**Avoid when:**
- One agent's steps; use [agent-plan](agent-plan.md).
- Durations and costs of every call; use [trace-waterfall](trace-waterfall.md).
- People hand tasks to agents themselves; that is a delegation board.
- Hundreds of identical workers; use a fan-out grid (one cell per task).

## Pick the view by the question

| Question | View | Scale it is built for |
|---|---|---|
| Who started whom? What does each branch cost? | Tree with folding branches | A few dozen agents when branches fold |
| Who is busy when? Who is everyone waiting on? | Lanes on a shared timeline, tasks growing into "now" | Up to about ten agents at once |
| What context crossed each handoff, and what was lost? | Handoff chain with passed and lost items | A linear pipeline |
| Where do agents collide on files or decisions? | Conflict map (file × agent) | A handful of agents on one repo or doc |
| How do agents and shared tools connect, and where is traffic heavy? | Graph | Small systems (under ~6 agents, ~12 tools) |

## Data contract

Agent node: `{ id, parent_id?, name, role, task, status, startedAt, endedAt?, cost, tokens, needs?: interrupt_id }`. Each node carries only its own `cost`; branch totals are computed by the view, so never pre-sum. A retry appears as a new node with a fresh `id`, and the failed node remains. Handoff: `{ from, to, at, passed[], dropped[] }`.

## Interaction and keyboard

The tree follows the APG tree pattern: one tab stop, Up/Down move, Right opens or enters children, Left folds or goes to the parent, Enter selects a node (opens its detail). "Needs you" and "failed" badges are buttons that open the decision or error in a dialog; Escape returns focus.

## Accessibility

Each agent is a `treeitem` labelled with name and status, with `aria-expanded` on branches. Fold buttons say what they do ("Show 2 sub-agents of Researcher"). Totals (agents, running, need you, failed, cost) are announced when they change, not on every tick.

## Motion

A new agent's connector draws from its parent, then the card rises. When the tree changes, cards glide to new positions and connectors follow. Leaving agents fade out bottom-first while connectors retract. Costs that are still climbing carry a light shimmer. In lanes, running tasks grow toward a moving "now" line. With reduced motion, changes apply without animation.

## Responsive

Wide containers lay the first generation out horizontally beneath the root and stack deeper generations under their parents. Narrow containers switch to an indented outline with connectors on the leading edge and scale card width uniformly so the deepest generation stays visible. Compute connector geometry from measured card boxes so it survives resizing and zoom. Lanes scroll horizontally in time, never in agents.

## Pitfalls

- One interleaved log for an orchestrator and five sub-agents.
- Showing the full tree by default to end users. Show the orchestrator's progress and summary, with the tree one click away.
- Pre-summed costs that double count.

## Verify

Replay a fixture with nested sub-agents, a failure plus retry, and an open interrupt in a leaf. Check branch cost roll-ups, that the "needs you" count matches the snapshot, keyboard tree navigation, and the narrow layout at ~320 px.

## References

- [WAI-ARIA APG: tree view](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) and [component spec standard](spec-standard.md)
- [affectUI: Agent Tree](https://www.affectui.com/components/agent-tree), [Agent Lanes](https://www.affectui.com/components/agent-lanes), [Agent Handoff](https://www.affectui.com/components/agent-handoff), [multi-agent UI guide](https://www.affectui.com/guides/multi-agent-ui-react)
