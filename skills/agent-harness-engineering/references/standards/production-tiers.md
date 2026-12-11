# Production Engineering Tiers

Use tiers as starting points for decisions. Calibrate controls to exposed data, side effects, recovery needs, and the consequences of failure.

| Tier | Typical scope | Starting controls |
|---|---|---|
| 0 | Prototype or low-risk internal read-only workflow | Bound runtime, validate tool inputs, keep credentials outside model input, and smoke-test user-visible failures. |
| 1 | Customer-facing or write-capable agent | Add durable recovery where progress or writes must survive failure. Use idempotency or reconciliation for retryable writes, scoped tool authorization, risk-based approval, and reliable outcome and policy checks. Add correlated traces for important runtime boundaries. |
| 2 | High-impact operations or sensitive multi-tenant data | Add isolation across identity, state, caches, and tools. Verify the relevant risk controls and incident behavior. Pick the durability, sandboxing, oversight, monitoring, and rollout mechanisms that meet the system's actual requirements. |

Escalate controls for irreversible writes, payments, sensitive data, or access to production infrastructure. For a deployed system that combines private data, untrusted external content, and outbound actions, require a concrete isolation or egress control. Evaluate mandatory controls against the user's deployment and policy requirements.
