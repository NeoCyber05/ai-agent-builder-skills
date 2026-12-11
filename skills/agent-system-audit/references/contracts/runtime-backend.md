# Runtime and Application Backend Contract

The runtime owns authoritative run state. An app can start, observe, resume, and cancel a run through its existing transport.

- **Lifecycle.** A queued run can become running, then finish, fail, or pause at `awaiting_human`. An accepted approval can move it back to running. A stop request can move an active run to `cancelling` until the runtime records the outcome.
- **Start.** Scope the idempotency key to the caller and operation. Repeated submissions for the same intent return the original run. A key reused with different input is a conflict.
- **Pause.** Persist the pending `interrupt_id`, actor scope, and exact proposed effect between tool selection and invocation. A paused run can release workers and transport connections.
- **Resume.** Validate the actor and the current action. Atomically resolve the pending interrupt, then apply the approved effect under the tool's own authorization and idempotency checks. Decline skips the effect. Substantive edits must pass validation and produce a new preview and approval before dispatch.
- **Steer.** If the product supports mid-run redirection, record each instruction durably and apply it at the next checkpoint, never mid-step. Finish or roll back the current step, revise the remaining plan, publish the revised plan, and log the plan change caused by each instruction.
- **Cancel.** Persist the request where recovery requires it, propagate cancellation into active work, and prevent new dispatch after cancellation is recorded. Reconcile in-flight external effects and show their known status.
- **Recover.** Resume from the last committed checkpoint. Reconcile uncertain writes by operation identity before retrying. Persist recovery and pending decisions durably when they must survive process restarts.
