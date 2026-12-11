# Packaging Instructions as Skills

Use when an agent's system prompt keeps growing with procedures for distinct task types, such as a proposal style, an expense workflow, or a questionnaire procedure. Every request then pays for instructions it does not use, and the relevant ones get lost. Keep one narrow job in the system prompt. Split into skills only when the agent handles several distinct procedures.

## Load in three levels

1. **Always loaded:** a short name and one-line description per skill. Write the description in the words users use and state what the skill owns.
2. **On match:** the skill's main instruction file with the procedure, rules, and approval steps.
3. **When needed:** reference files, templates, and scripts that the instructions point to.

- Keep each skill in its own folder with an owner and a version, so a team can update one skill without editing the shared prompt.
- Keep stable product rules and permissions in the trusted system prompt and runtime. A skill adds procedure. It does not grant tools or permissions.
- Merge skills whose descriptions overlap. Retire skills nobody uses.

## Measure activation as classification

Skill choice is a routing decision, and it fails silently in two directions. Under-triggering leaves the agent improvising. Over-triggering loads a playbook into an unrelated task and is harder to notice because the output still looks like an answer.

- Label a prompt set with the skills that should engage, including multi-skill tasks and a large share of prompts where none should engage.
- Score every row against every skill and report per-skill precision and recall with a confusion view.
- Rerun the whole set after any description change, new skill, or merge, because one edit can reroute prompts owned by other skills. Gate on per-skill aggregates. Set the precision bar at or above the recall bar.

## Verify

Compare base-context tokens and task success with the single-prompt baseline. Check activation precision and recall, then run each skill's own behavior cases.

## References

- [Agentic pattern library: Skills / Progressive Disclosure](https://vikasgoyal.github.io/agentic/patterns/skills/)
- [Agentic Patterns: Skill Activation as a Precision/Recall Measurement](https://www.agentic-patterns.com/patterns/skill-activation-as-precision-recall)
- [Agent Skills specification](https://agentskills.io/specification)
