# Agent Component Index

Scan this index, pick the smallest component that answers the user's question, and load only its card (one to three cards per task). Build every component to the [component spec standard](spec-standard.md) and bind it to the [runtime/client contract](../contracts/runtime-ui.md).

Choose by the question a person is asking at that moment, not by how impressive the view is. One answer usually needs one view at the right size.

The cards define behavior: data binding, states, keyboard, accessibility, and checks. For visuals and code, the Agent UI MCP (`ui-mcp/` in the source repository) has a runnable React example for every card and every specialized view below. Find it with `search_ui` and read it with `get_source`, then adapt it to the card's rules and the project's own components.

## Component cards

| Question the person has | Component | Surface | Card |
|---|---|---|---|
| What is the answer, and is it still being written? | Streamed answer | Chat turn | [streamed-answer.md](streamed-answer.md) |
| Which source backs this sentence? | Cited answer | Chat turn, search | [cited-answer.md](cited-answer.md) |
| Can I copy, retry, rate, or listen to this answer? | Message actions | Under a message | [message-actions.md](message-actions.md) |
| How do I ask, stop, redirect, or queue the next request? Which model and permissions apply? | Chat composer and run controls | Thread bottom | [chat-composer.md](chat-composer.md) |
| Is it working, and on what? | Thinking status (pill, panel, summary) | Answer slot | [thinking-status.md](thinking-status.md) |
| What did it call, with what, and what came back? | Tool call card and group | Chat turn, run log | [tool-call-card.md](tool-call-card.md) |
| What will it do, where is it now, and can I change course? | Agent plan, trail, and steering | Turn, task card, panel | [agent-plan.md](agent-plan.md) |
| Should this one action happen? | Approval card | Next to the work | [approval-card.md](approval-card.md) |
| Should it get this right, and for how long? How much may it do alone? | Permission request and autonomy level | Inline; settings | [permission-request.md](permission-request.md) |
| Which way should it go? | Decision card (with option tree variant) | Above the composer | [decision-card.md](decision-card.md) |
| What do I need to sign off, riskiest first? | Review queue (gate stack or workspace) | Review workspace | [review-queue.md](review-queue.md) |
| Which word-level edits do I accept? | Inline diff | Editor, preview | [inline-diff.md](inline-diff.md) |
| What did it change, and can I undo it? | Change ledger | Side panel, audit | [change-ledger.md](change-ledger.md) |
| What happened while I was away, and what needs me? | Agent inbox, running pill, away summary | Home, header, thread | [agent-inbox.md](agent-inbox.md) |
| Who started whom, who is busy, and what was handed over? | Agent tree, lanes, handoffs | Run overview | [agent-tree.md](agent-tree.md) |
| Which call made this run slow or costly? | Trace and cost waterfall | Run detail, debug | [trace-waterfall.md](trace-waterfall.md) |
| Why is it slow or forgetful, and what fills its context? | Context window and compaction | Near composer, panel | [context-window.md](context-window.md) |
| What does it remember about me, and where from? | Memory panel | Settings, panel | [memory-panel.md](memory-panel.md) |
| Where in the document did each extracted value come from? | Extraction review | Review step | [extraction-review.md](extraction-review.md) |
| Who is speaking, and how fast does the agent answer? | Voice session | Call view | [voice-session.md](voice-session.md) |

## Specialized views without a card

Build these from the spec standard when the cards above do not answer the question. Each one is narrower than it looks. Check "use instead" first.

| View | Use when | Use instead when |
|---|---|---|
| Agent lanes (timeline per agent) | Up to ~10 agents in parallel; find who everyone waits on | Hierarchy matters → agent tree |
| Sequence diagram (lifelines for user, agents, tools) | Debugging who called whom, in order, with parallel and retry frames | Durations matter → trace waterfall |
| State machine diagram | One agent moving between known states, with transition counts and a current state | Fixed step order → agent plan |
| Flame graph | Where a large multi-agent run spent time or tokens at every level, with zoom | Per-call input and output → trace waterfall |
| Critical path | Which spans decided the end time; what-if on speeding one up | All spans with cost → trace waterfall |
| Call network table (dev-tools style) | Filtering and sorting every LLM and tool call by error, retry, size, or time | One call in a chat → tool call card |
| Fan-out grid | One job split into hundreds of worker tasks; retries, failures, and time left | A handful of agents → agent tree |
| Parallel attempts / best-of-N | Same task tried several ways at once, scored, best picked with human say | Sequential fallback → fallback chain |
| Pairwise judge bracket | An LLM judge compares answers two at a time; show both and the reason | No judge, just scores → parallel attempts |
| Consensus view | Several agents answer one question over rounds; show agreement and dissent | One agent's evolving verdict → belief trail |
| Self-review loop | Draft → critique → rewrite rounds with a score and a round limit | Many attempts at once → parallel attempts |
| Belief trail | A yes/no research verdict moved source by source, with final confidence | Sentence-level provenance → cited answer |
| Deep research progress | Sources found on one side, report sections forming on the other, linked | Finished report → cited answer |
| Fallback chain | Which model, provider, or region answered, and why others failed | Comparing outputs → parallel attempts |
| Model router / traffic split | How a gateway splits traffic by cost or quality policy before deploying a change | One model per chat → model picker in the composer |
| Rerank list | What retrieval found vs. what the reranker kept, with the prompt cut-off line | Citations under an answer → cited answer |
| Guardrail funnel | How many requests each deterministic check (input, PII, tool allowlist, output) stopped, with examples | One action needing consent → approval card |
| Data-flow threat model | Where agent data goes across trust boundaries; flag unredacted personal data leaving | Runtime traffic → guardrail funnel |
| Tool access map | Which tools an agent can reach, which it used, replay one call | Calls in order → trace waterfall |
| Agent queue | Backlog depth, worker slots, backpressure from rate limits; pause or reorder | Per-task status → agent inbox |
| Delegation board | People drag tasks onto agents and see each agent's "busy until" | Watching work → agent lanes |
| Scheduled runs / run window | Fit queued work into usage-limited sessions or allowed time windows | Live queue → agent queue |
| Rate-limit planner | Spread scheduled runs under one API limit; show overflow | Live metrics → a metrics chart |
| Checkpoints and rewind | Rewind a long run to a checkpoint and branch a new attempt; keep the old one faded | Plan editing before a run → agent plan |
| Prompt history branches | Edit an earlier prompt and branch the conversation, keeping old versions | Agent run checkpoints → checkpoints and rewind |
| Root cause tree | How an agent diagnosed a failure: hypotheses ruled out, cause confirmed with evidence | Plain list of findings → findings feed |
| Findings feed | A swarm of checkers with one quiet row each and findings sliding into a short feed | Causality → root cause tree |
| Conflict and overlap map | Several agents or people's agents touching the same files or decisions | Live co-editing → multiplayer cursors view |
| Multiplayer agent cursors | Agents editing a document live as named cursors with suggestions | One rewrite → inline diff |
| Decision table / decision loop | Show the rule row or the code guard between a model's typed choice and the action | Human choice → decision card |
| Collaboration stream | The actual messages agents send each other, with questions for the person tagged | Structure only → agent tree |
| Usage, latency, and token tiles | Dashboard tiles: tokens per run vs. limit, p50–p95 latency by hour, tool use by day, time split working/waiting/idle | One run → trace waterfall |
| Recap of the night | A timeline of overnight activity plus a board sorted into waiting on you, failed, and done | Inline catch-up in a thread → away summary |

## Composition recipes

- **Assistant chat:** composer → thinking status → tool call group → streamed answer (cited when sources exist) → message actions; an approval card or decision card appears in the turn when the runtime interrupts.
- **Autonomous run page:** agent plan (trail mode) + tool call cards in the main column; approval cards inline; agent tree and trace waterfall in a side panel; change ledger after effects land.
- **Agent control room:** running pill in the header; agent inbox on the home view; review queue for sign-offs; agent tree or lanes on run open; cost and latency tiles on the dashboard.
- **Generative UI:** map validated tool results to an allowlist of these components; unknown types fall back to text ([protocol adapters](../protocol-adapters.md)).

## Sources

The catalog was surveyed from [affectUI](https://www.affectui.com/components), a commercial React library of agent components, and its [guides](https://www.affectui.com/guides). The cards are original syntheses for this skill; no code or prose is copied.
