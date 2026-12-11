# Client Protocol Adapters and Interactive Output

Read this only when selecting a protocol or rendering generated or embedded UI. Keep the application's [runtime/client contract](contracts/runtime-ui.md) independent of any provider wire shape.

| Need | Starting point |
|---|---|
| The existing app already streams typed events | Extend its adapter and reducer. Preserve its resume and event ordering semantics. |
| Connect an agent framework to different client renderers | Map lifecycle, tool calls, and state events from [AG-UI](https://docs.ag-ui.com/concepts/events). |
| Stream messages, tool parts, and custom data in an existing AI SDK UI app | Use the [AI SDK stream protocol](https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol) for the installed version. |
| Let an agent assemble supported native components | Use a typed, allowlisted component catalog such as [A2UI](https://a2ui.org/). Validate component props and action identities. |
| Embed interactive content served by an MCP tool | Use [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview) in a host that supports it, with sandboxing and scoped permissions. Provide a text fallback. |

An adapter may expose only part of the conceptual event contract. Check whether the feature needs an authoritative snapshot, replay cursor, or separate command endpoint. Treat model and tool strings as untrusted presentation data. Render unknown widget types as a safe fallback and send user actions through the existing authenticated endpoints.
