# Multi-Agent Topology Selection

Use when one agent with good tools, or [orchestrator-workers](orchestrator-workers.md), does not fit the task. Every extra agent adds context transfer, coordination failures, and cost. Name the problem the topology solves and compare it with a single-agent baseline on the same cases.

| Topology | Who holds control | Fits | Avoid when |
|---|---|---|---|
| Peer handoff | The active agent, which passes control to a peer | Conversations that change domain midway, such as sales to billing, where each domain has its own prompt and tools | Work needs several agents at once, or one place must see the whole flow |
| Hierarchical supervisor | A tree: supervisor, domain leads, specialists | Tasks spanning several domains that would give one orchestrator more than about 5–7 workers | A flat orchestrator works, latency matters, or domains depend on each other constantly |
| Debate | A judge that did not take part | High-stakes judgment calls with real trade-offs and writable decision criteria | The answer can be checked directly, or the decision is routine |
| Model council | A judge that maps agreement | Judgment questions where the reader needs to see uncertainty | The answer can be verified, or readers will ignore disagreement |
| Blackboard | A light controller that picks the next contributor and stops the run | Investigations where each finding unlocks the next in an order nobody can plan | Steps are known in advance, or few agents run in a fixed order |

## Guard each topology in code

- **Handoff.** Give each agent a handoff tool listing the peers it may transfer to, with clear scope descriptions. Each transfer carries a structured summary plus the conversation history so the user does not repeat facts. Enforce a hop limit per conversation and escalate to a human when it is reached. Log every transfer. Keep permissions bound to the receiving agent and the user's identity.
- **Supervisor.** Keep each supervisor to a handful of direct reports and add a level only when one exceeds that span. Pass results upward as structured data with links to evidence, not prose summaries alone. Leads escalate cross-branch conflicts instead of guessing, and every output names the agent and lead that produced it.
- **Debate.** Assign distinct viewpoints, such as proposer, skeptic, and a security critic. Require evidence or a concrete scenario for each objection. Fix the number of rounds and stop early when no new points appear. The judge scores against explicit criteria and reports its pick, its confidence, and the strongest unresolved objection. Seat different model families to reduce shared blind spots.
- **Model council.** Run three or more models, preferably from different families, in parallel with no shared context. The judge reports shared conclusions, divergences with their reasons, and points raised by only one model for verification. Do not collapse the result into a vote.
- **Blackboard.** Store typed entries: facts, hypotheses, open questions, and decisions, each with author, evidence, and confidence. Make entries append-only with versions so writers cannot overwrite each other. Agents coordinate only through the board. The controller prunes stale entries, posts targeted questions when the board stalls, and applies explicit stop criteria.

Use the [glossary](../glossary.md) to keep handoff, which transfers ownership, separate from delegation, which keeps it with the caller.

## Verify

Test a handoff loop that hits the hop limit, a transfer that drops a required fact, a cross-branch conflict, debaters converging by round two, a council whose members share one mistake, and a stalled board. Check that every hop and contribution appears in one trace with the acting agent's identity.

## References

- [Agentic pattern library: Handoff, Hierarchical Supervisor, Debate, Model Council, Blackboard](https://vikasgoyal.github.io/agentic/patterns/)
- [OpenAI Agents SDK handoffs](https://openai.github.io/openai-agents-python/handoffs/)
- [Anthropic multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system)
- [Improving factuality through multiagent debate](https://arxiv.org/abs/2305.14325)
- [MAST failure taxonomy](https://arxiv.org/abs/2503.13657)
