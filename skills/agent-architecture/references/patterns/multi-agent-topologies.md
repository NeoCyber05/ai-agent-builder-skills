# Multi-Agent Topology Selection

Use when one agent with good tools, or [orchestrator-workers](orchestrator-workers.md), does not fit the task. Each extra agent adds context transfer, coordination failure modes, and token cost. Name the problem the topology solves before choosing it.

## Choose by who owns control

| Topology | Control owner | Fits | Main risk | Guard in code |
|---|---|---|---|---|
| Orchestrator-workers | Caller keeps control and waits for summaries | Independent read-heavy subtasks | Duplicate work, lost intent | Scoped briefs, fan-out and budget caps |
| Peer handoff | The receiving agent takes over the conversation | Distinct domains with different tools or policies, such as billing and technical support | Context loss at transfer, handoff loops | Typed handoff payload, allowed-target list, hop limit |
| Hierarchical supervisor | Supervisors delegate to teams of workers | Large catalogs where one router cannot hold every specialist | Latency and cost per level, blurred accountability | Keep depth at two levels unless measured otherwise, one trace across levels |
| Debate or model council | A deterministic aggregator or judge | High-stakes answers where independent samples catch errors | Shared blind spots, judge bias, multiplied cost | Independent contexts, calibrated judge, disagreement surfaced to the caller |
| Shared blackboard | No single owner; agents read and write a shared store | Opportunistic problem solving where contributors are not known in advance | Write conflicts, unclear termination | Single-writer fields, versioned records, explicit stop condition |

- Handoff transfers ownership. Delegation keeps it. Use the [glossary](../glossary.md) terms in the design so the runtime implements the intended one.
- Pass a handoff a typed summary of the task, collected facts, and pending obligations. Keep permissions bound to the receiving agent's role and the user's identity, never to text in the payload.
- Keep coupled writes with one agent. Split agents along tool and permission boundaries before splitting along personas.
- Compare against a single-agent baseline on the same cases. Report task success, cost per successful task, and latency before adopting the topology.

## Verify

Test a handoff loop, a transfer that drops a required fact, a worker failure mid-run, and disagreeing council members. Check that every hop appears in one trace with the active agent identity.

## References

- [OpenAI Agents SDK handoffs](https://openai.github.io/openai-agents-python/handoffs/)
- [Anthropic multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system)
- [Cognition: Don't build multi-agents](https://cognition.com/blog/dont-build-multi-agents)
- [Improving factuality through multiagent debate](https://arxiv.org/abs/2305.14325)
- [MAST failure taxonomy](https://arxiv.org/abs/2503.13657)
