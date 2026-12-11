# Code as Action (Programmatic Tool Calling)

Use when a task chains many tool calls, loops over results, or filters large intermediate data. The model writes a short program that calls tools inside a sandbox. Intermediate results stay in the sandbox, and only the program's final output returns to the model's context.

Avoid it when a task needs a few calls, when no isolated sandbox is available, or when most calls need a human decision before each one.

## Keep the harness in charge

- Run generated code in an isolated sandbox with CPU, memory, wall-clock, and output-size limits. Deny network and filesystem access except the tool bridge and an explicit scratch directory.
- Route every tool call through the same bridge as direct calls. The bridge validates arguments, injects identity, authorizes, records the call, and charges the shared run budget. Generated code never holds credentials.
- Keep gated writes visible. Either exclude approval-gated tools from code mode, or make the bridge pause the run at that call with the same [approval interrupt](approval-interrupt.md). Never let a script batch writes past an approval.
- Attach idempotency keys to bridged writes so a re-executed script does not repeat a committed effect. See [idempotent effects](idempotent-effects.md).
- Return a bounded, structured result. Compact stack traces from failed scripts with [error compaction](error-compaction.md) before the model retries.

## Verify

Compare tool-definition and result tokens, call count, latency, and task success against direct tool calling on the same cases. Test a script that tries network access, a script that loops past the call budget, a gated write inside a loop, and a crash after a committed write.

## References

- [Executable code actions elicit better LLM agents (CodeAct)](https://arxiv.org/abs/2402.01030)
- [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- [Claude programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling)
- [Cloudflare Code Mode](https://blog.cloudflare.com/code-mode/)
