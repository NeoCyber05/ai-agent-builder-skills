# Scheduled and Background Runs

Use when an agent job must survive browser disconnect, process restart, or delayed triggers. Reuse the existing scheduler or queue for simple jobs. The background run still follows the [backend lifecycle](../contracts/runtime-backend.md) and [effect reconciliation](idempotent-effects.md) contracts.

- **Deduplicate triggers.** Persist a scoped identity from the scheduler event or logical schedule occurrence. Give each job a durable owner and deadline. Choose overlap and missed-run behavior according to the task. For exact interval processing, record which intervals ran. For state reconciliation, coalesce obsolete intervals when safe.
- **Assign execution ownership.** Use the queue's visibility timeout or lease semantics. Reclaim expired work and fence stale workers at the durable commit boundary when takeover can overlap. Renew leases within the job's deadline. Reconcile remote writes by operation ID since a local lease cannot undo an external effect.
- **Record liveness independently.** Distinguish accepted, running, paused, failed, and completed jobs. Use an external heartbeat or missed-schedule check when scheduler failure itself must be detectable. Attribute normal pause and human wait separately from a stuck worker.
- **Keep control explicit.** A closed client can detach from a background job. Stop or pause through the durable job identity and report confirmed effects. Apply budget and authorization at dispatch, including after recovery.
- **Verify crash recovery.** Test duplicate trigger delivery, expired lease while work is in flight, a missed schedule, and a stop versus completion race. Include daylight saving or downtime catch-up only when the product schedules by local calendar time.
