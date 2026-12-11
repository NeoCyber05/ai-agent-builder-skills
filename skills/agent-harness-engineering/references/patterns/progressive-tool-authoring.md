# Progressive Disclosure for Tool Authoring

Use this when writing tools that the agent system will expose to its model. Inspect the existing provider adapter and catalog first. Reuse one clear tool for an existing action. Group tools by task or resource when their catalog starts crowding the request. A small, frequently used tool set can load eagerly.

## Write each layer for its decision

| Layer | What to write | Orders example |
|---|---|---|
| Catalog or namespace | Name the task or resource, useful actions, and whether writes are possible. Include language users use to ask for them. | `orders` finds orders by reference, checks delivery, and requests eligible cancellations. |
| Tool | Name one action. State what it does, when to select it, what it returns, and whether it can change state. Explain the distinction from a similar tool when it affects selection. | `get_order_status` reads order and delivery status by reference. Returns current status and the last update time. |
| Argument schema | Put types, required fields, enums, and bounds in the schema. Use field descriptions for ambiguous identifiers, units, defaults, or formats. Add an example when it resolves likely confusion. | `order_ref` is the customer-facing reference printed on a receipt, such as `ORD-1234`. The runtime supplies account identity. |
| Result and detail | Return the fields needed for the next decision, explicit error codes, and a cursor or stable handle when the agent can request details. | Return status and update time first. A separate lookup can return delivery history by order reference when requested. |

Keep essential selection cues visible before discovery. Keep validation, permissions, and approval in the [tool contract](../contracts/harness-tools.md). A retrieved schema is a definition, and runtime code still authorizes each call. Keep separate read and write actions when they differ in permissions or effects.

## Choose and test the loading strategy

- With native tool search, verify which metadata is visible before discovery. OpenAI deferred functions can still expose their name and description. A grouped namespace can keep individual definitions out of the initial context. Claude tool search can defer selected definitions.
- With a provider-neutral registry, select approved groups in runtime code or expose a bounded discovery tool over the authorized catalog. Send the selected function declarations to the model for the execution step. This also works with Gemini function calling. Preserve the existing tool-call and response protocol.
- Test representative prompts, similar actions that should select different tools, requests requiring no tool, malformed arguments, and unavailable permissions. Compare initial tool-definition tokens, call count, latency, and task success with the eager baseline before keeping an extra discovery step.

## References

- [Writing effective tools for AI agents](https://www.anthropic.com/research/writing-tools-for-agents)
- [OpenAI tool search](https://developers.openai.com/api/docs/guides/tools-tool-search)
- [Claude tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- [Gemini function calling](https://ai.google.dev/gemini-api/docs/function-calling)
