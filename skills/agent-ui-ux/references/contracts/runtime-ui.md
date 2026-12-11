# Runtime and Client Event Contract

Use these conceptual events to agree on semantics across the backend and client. Map them to the project's existing wire protocol and implement the families needed by the feature.

| Surface | Example events |
|---|---|
| Run lifecycle | `run_started`, `run_finished`, `run_error`, `run_cancelled` |
| Content | `text_delta`, `structured_artifact_patch` |
| Observable activity | `step_started`, `step_finished`, `activity_snapshot` |
| Tool activity | `tool_selected`, `tool_invoked`, `tool_result` |
| State sync | `state_snapshot`, `state_json_patch_delta` |
| Human decision | `interrupt_emitted`, `tool_approval_resolved` |
| User steering, if supported | `steering_applied` |

- Use stable thread, run, and event identifiers. Give a replayable run stream a monotonic sequence and each snapshot the sequence it covers. Apply later events in order, discard duplicates, and resync from an authoritative snapshot when a gap cannot be replayed.
- Preserve pending approvals in the snapshot using an `interrupt_id` and exact action preview. Treat `awaiting_human` as a resumable state even when the transport closes. Render a run as complete only after a terminal event or snapshot confirms it.
- Submit decisions with the interrupt identity and an idempotency key. The runtime verifies the actor and the current action, makes the decision single-use, and returns the authoritative outcome. Substantive edits require a fresh preview and approval. Client-side state cannot authorize a tool.
- On disconnect, retain an already confirmed terminal outcome. For an active or paused run, show the last confirmed state as stale until reconciliation. An explicit stop request can move to `cancelling` while awaiting server confirmation. A cancelled run may still have committed effects. Render the backend's known effect status.
- Render approved public fields and verified activity. Keep private reasoning, credentials, and raw tool payloads outside the client projection. Validate declarative widgets against a finite catalog or use a sandboxed host integration with explicit permissions.
