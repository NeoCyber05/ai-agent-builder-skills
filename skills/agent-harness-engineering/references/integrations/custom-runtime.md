# Choosing a Custom Runtime or Framework

A thin loop fits a small set of tools and a straightforward lifecycle. Reuse a runtime or SDK when it already provides the state, scheduling, or recovery the product needs. Compare the installed API, deployment requirements, and operational cost.

Keep the decision loop small. Preserve the backend's [lifecycle contract](../contracts/runtime-backend.md) and [tool contract](../contracts/harness-tools.md) at side-effect boundaries.

```text
load authorized run and remaining budget
while the run is active and within budget:
    request a proposal under the remaining deadline
    handle completion, refusal, truncation, and provider failure
    for each proposed action:
        validate exact arguments and check current authorization
        if approval is required and unresolved:
            persist the pending action and return awaiting_human
        check cancellation and record the operation identity before dispatch
        execute within the remaining deadline and record the confirmed outcome
        reconcile uncertain writes before any retry
    checkpoint before continuing when the run must be recoverable
record a terminal outcome when the run ends
```

Use the provider's current request and tool-result formats. An SDK checkpoint can preserve progress. Exact operation identities and downstream reconciliation protect external effects when a worker crashes between a remote write and its local commit record.
