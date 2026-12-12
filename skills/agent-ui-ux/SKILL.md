---
name: agent-ui-ux
description: >-
  Design or implement the client experience for an AI agent. Use for streamed answers, tool call and progress views, approval and permission UI, multi-agent, trace, and context views, reconnect, generative UI, and voice playback. The server owns durable state, approval enforcement, and execution.
license: MIT
metadata:
  version: "0.2.0"
  author: ai-agent-builder-skills
---

# Agent UI UX

Start from the existing client state and server events. Use the [runtime UI contract](references/contracts/runtime-ui.md) for new event boundaries or when adapting an existing stream.

1. **Render what the server can confirm.** Keep streamed text separate from runtime state. Use activity that a user can verify, such as sources checked, pending approval, or confirmed tool results. Preserve the distinction between partial output, disconnection, failure, cancellation, and success. Avoid [model prose posing as runtime status](references/anti-patterns/cot-as-status.md).
2. **Handle reconnects and stale events.** Scope events to the active thread and run. Deduplicate replayed events, resync gaps from a snapshot, and ignore stale events from superseded runs. Keep partial content readable while showing connection state. Restore unresolved approval cards from server state on reload.
3. **Make approval concrete.** Show the pending action, target, and material consequences from the server preview. Include approve and decline, keep the decision pending until acknowledged, and refresh stale previews. An edited action needs the server to issue a new approval. A stop button requests cancellation. Wait for the runtime to confirm its outcome.
4. **Keep the UI responsive and accessible.** Batch high-frequency deltas into renders, preserve the user's scroll position, and announce important state changes with accessible status messages. Keep approvals and cancellation reachable by keyboard and avoid announcing every token.
5. **Pick and build components to one standard.** Choose by the question the person is asking, such as whether it is working, what it called, what needs a decision, or where time and money went. Use the [component index](references/components/index.md), load only the one to three cards you need, and build to the [component spec standard](references/components/spec-standard.md). When the Agent UI MCP (`ui-mcp/` in the source repository) is connected, take the look and a starting React implementation from it (`search_ui`, then `get_source`) and keep the card's behavior rules. The standard covers data binding by stable id, named states, layout stability, motion budget and reduced motion, keyboard and live regions, and container-based responsive limits.
6. **Verify the affected client lifecycle.** Use stream fixtures for reconnect, duplicate or late events, and race conditions. For visible UI changes, inspect the resulting interface with the normal client. Test slow and interrupted progress and the touched controls. Use [adapter guidance](references/protocol-adapters.md) for event protocols and widgets, or [voice turn taking](references/realtime-voice.md) for audio playback and interruption.

Plain chat layout and styling use the project's existing frontend workflow. A missing server-side event or enforcement guarantee is a runtime dependency to resolve within the user's scope.
