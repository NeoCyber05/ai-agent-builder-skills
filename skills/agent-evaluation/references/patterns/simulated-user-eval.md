# Simulated User Evals

Use when the agent holds multi-turn conversations and single-turn test cases cannot show whether it follows policy, asks the right questions, and finishes the task.

1. Write scenarios as a hidden user goal plus facts the user knows, such as an order number, a preference, or a constraint they reveal only when asked. Add the domain policy and the database state the agent starts from. Include cases where the right outcome is a refusal or a handoff.
2. Drive each conversation with a user simulator: a model prompted with the scenario, told to reveal facts only when asked, and to stop when the goal is met or clearly blocked. Pin its model, prompt, and temperature so runs compare across agent versions.
3. Grade from final state, not from the transcript's tone. Compare the database or tool-call record after the run to the expected end state, and check policy rules in code. Use a calibrated judge only for criteria code cannot read, such as whether the agent explained a refusal.
4. Run each scenario several times. Report pass^k, the share of scenarios that succeed on all k runs, beside the average success rate. A drop in pass^k at the same average shows an agent that is right only some of the time.
5. Check the simulator itself. Read a sample of transcripts for simulator errors: revealing the hidden goal at once, inventing facts, or giving up early. Mark scenarios where the simulator broke and exclude them from the score instead of blaming the agent.
6. Feed real conversations back. Turn production failures into new scenarios with the same hidden-goal format, and keep a frozen held-out slice for release gates.

## References

- [τ-bench: tool-agent-user interaction benchmark](https://arxiv.org/abs/2406.12045)
- [τ²-bench: dual-control conversational agents](https://arxiv.org/abs/2506.07982)
