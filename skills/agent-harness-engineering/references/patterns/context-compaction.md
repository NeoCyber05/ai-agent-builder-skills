# Context Compaction and Tool-Result Clearing

Use when long runs exhaust their effective input budget or old observations obscure active constraints. Own compaction in the harness projection. Keep durable state and raw evidence in their authorized stores.

1. **Budget the full next request.** Count fixed instructions, active history, tool schemas and results, and reserve room for the next output. Use the provider's counting method where possible. Trigger near a measured high-water mark and trim to a lower mark to avoid repeating work every turn.
2. **Trim or offload old results first.** Keep the current tool exchange intact, including call/result pairing and provider-required continuation items. Replace stale payloads with scoped references, a brief summary, and enough provenance to retrieve the original when needed.
3. **Summarize remaining history only if needed.** Pin current instructions, active approvals and writes, exact IDs, unresolved constraints, and the next action in structured state. Preserve source and trust labels in summaries. Rebuild the prompt from authoritative state and keep approved evidence accessible.
4. **Verify the trade-off.** Exercise several fill/compact cycles and a resume after compaction. Confirm that a pinned requirement and an in-flight tool exchange survive, and that stale tool details can be retrieved when needed. Measure cache churn, tokens, and latency. Keep short runs on the simpler path when they fit the budget.

## References

- [Anthropic context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [OpenAI provider continuation and prefix stability](https://developers.openai.com/api/docs/guides/keep-prefix-unchanged)
