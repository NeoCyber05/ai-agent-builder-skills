# Code as Action (Programmatic Tool Calling)

Use when a task loops over many items, joins results from several tools, or needs exact filtering and math over large intermediate data. The model writes a short program against typed tool functions. The program runs in a sandbox, and only its printed result returns to the model's context.

Avoid it when one or two calls do the job, when the flow is open-ended and each step depends on reading the last result, when the model must reason about each item inside the loop, or when no safe sandbox exists.

## Keep the harness in charge

- **Typed bindings.** Generate typed functions with doc comments from the existing tool schemas. Each binding forwards to the same harness path as a direct tool call, which validates arguments, injects identity, authorizes, records the call, and charges the run budget. Credentials stay behind the bindings and never enter the sandbox.
- **Sandbox limits.** Use an ephemeral isolate, container, or VM with CPU, memory, wall-clock, call-count, and output-size limits. Deny network and filesystem access except the bindings and an explicit scratch area. Pick the isolation level by risk: lightweight isolates for read-only orchestration, full VMs for destructive operations.
- **Visible writes.** Keep approval-gated tools behind their [approval interrupt](approval-interrupt.md) even when called from code, or exclude them from code mode. Attach [idempotency keys](idempotent-effects.md) to bridged writes so a re-run does not repeat committed effects.
- **Honest results.** Require the program to report call counts and failures next to its result, so a partly failed run cannot print a clean-looking answer. Compact script errors with [error compaction](error-compaction.md) before the model retries.
- **Auditability.** Log the program text and every tool call it made under the run's trace.

For security-sensitive flows, check the program before running it. Reject flows where a value derived from untrusted data reaches a sensitive argument, such as a recipient or payment target. See [plan-then-execute CFI](plan-then-execute-cfi.md).

## Verify

Compare model turns, context tokens, latency, and task success against direct tool calls on the same cases. Test a script that tries network access, one that exceeds the call budget, a gated write inside a loop, a partial API failure, and a crash after a committed write.

## References

- [Agentic pattern library: Code-as-Action](https://vikasgoyal.github.io/agentic/patterns/code-as-action/)
- [Agentic Patterns: Code-Over-API (Code Mode)](https://www.agentic-patterns.com/patterns/code-over-api-pattern)
- [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- [Cloudflare Code Mode](https://blog.cloudflare.com/code-mode/)
- [Executable code actions elicit better LLM agents (CodeAct)](https://arxiv.org/abs/2402.01030)
