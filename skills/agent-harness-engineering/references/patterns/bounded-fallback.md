# Bounded Execution, Retries, and Failover

Use for agent loops and multi-step runs that can repeat tool calls, stall, or exhaust the shared budget.

## Bound the run

- Set one parent wall-clock deadline and budget across model calls, tools, retries, and workers. Check remaining limits before dispatch. Reserve or charge concurrent work against the same ledger. Use conservative cost estimates where usage arrives after dispatch and provider-side controls when a hard monetary cap is required.
- Set the budget by request type and priority, and split it across stages with a fixed share reserved for the final answer. Show the agent its remaining budget at each step. As the budget runs low, switch to finishing: open no new branches, summarize confirmed results, and label what is missing.
- Count consecutive equivalent failed calls by normalized arguments and classify why they failed. Allow a bounded correction when data can change, and halt or choose another strategy when it cannot. Keep any final synthesis inside a pre-reserved budget. Return the confirmed partial result directly when no model-call budget remains.
- Separate model failure from effect uncertainty. Retry transient provider failures within the deadline with jitter or route to a compatible fallback. Reject terminal or policy failures without attempting another model to clear them. A timeout after a tool write needs reconciliation by operation ID before retry.

## Check compatibility before model fallback

Use a prequalified alternate only if it can honor the active context, required tools, output contract, permissions, tenant constraints, and budget. Pin effective model identity on each call. If a provider's native continuation state cannot be carried over, rebuild from authorized durable records. If safe continuation is unavailable, stop at the last confirmed state. Invalidate a partial response before showing replacement output.

Verify exhaustion with zero synthesis budget, shared budgets under concurrent children, a transient provider outage with one incompatible alternative, and a timed-out write with an already committed effect. Use the cases relevant to the changed path.

## References

- [Anthropic Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [MAST failure taxonomy](https://arxiv.org/abs/2503.13657)
