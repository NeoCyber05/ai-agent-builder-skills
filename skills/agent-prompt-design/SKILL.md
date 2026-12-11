---
name: agent-prompt-design
description: >-
  Write or fix an AI agent's system prompt, instruction hierarchy, examples, skill packaging, or structured final response. Use for model-facing behavior and output schemas. Tool descriptions and permissions, runtime retries, and comparative evals belong to their own workflows.
license: MIT
metadata:
  version: "0.1.0"
  author: ai-agent-builder-skills
---

# Agent Prompt Design

Start with the behavior the model should produce and the consumer that needs it. When revising an existing prompt, inspect the assembled messages, available tools, response schema, and one representative failure. Change the smallest layer that owns the behavior.

1. **Assign instruction ownership.** Keep stable role and product rules in the host's trusted instruction fields. Put task decisions and preferences in the user turn. Mark retrieved documents, memory, and tool results as evidence from their actual sources. They can inform the answer without creating new instructions or permissions.
2. **Specify observable behavior.** Describe success, limits, missing prerequisites, and when to ask for clarification or abstain. Add a short failure example when the instruction alone is ambiguous. Keep volatile task data out of the reusable prompt prefix where the provider supports that layout.
3. **Define the response contract.** Let the caller decide which information the model must return. For machine-consumed results, use [structured output guidance](references/structured-responses.md). Keep tool arguments in their own schemas and policy enforcement in application code. When the prompt carries procedures for many distinct task types, [package them as skills](references/instruction-packaging.md).
4. **Verify the edit with relevant cases.** Check one passing case, the original failure, and a boundary such as missing evidence, conflicting instructions, or a partial response. Record the effective prompt and schema version when the product already tracks versions.

Return or edit the prompt and response schema the user asked for. Explain any behavioral changes in terms of expected outputs.
