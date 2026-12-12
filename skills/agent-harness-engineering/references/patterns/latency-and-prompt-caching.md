# Latency & Prompt Caching

Use when changing a slow or costly agent path or investigating low provider prefix-cache reuse.

- **Find the critical path.** Start with an affected journey and a trace. Distinguish queue time, first useful response, model generation, tool waits, retries, human wait, and total completion. Use a run deadline and allocate per-stage time from the remaining budget. Parallelize independent work only when it shortens the critical path and fits service limits.
- **Reduce work first.** Remove redundant model calls, tool hops, and irrelevant prompt payloads. Keep output limits tied to the work needed. Apply context compaction for real context pressure and measure its extra inference and cache impact.
- **Stabilize eligible prefixes.** In providers that reuse exact prefixes, keep reusable instructions and the already-authorized tool list stable, including order and schemas. Place request-specific context after the reusable boundary when the API supports it. If permissions change, rebuild the tool surface. Check the installed provider and model for minimum length, breakpoint behavior, retention, and usage fields.
- **Start tools early when the guess is cheap.** While the model is still generating, start read-only tool calls it is likely to make, such as the lookup the user just named, and discard results it does not request. Never speculate on writes or on calls that cost money. Run independent read-only calls from one model turn in parallel.
- **Semantic caching needs a strict match.** A cache that returns a stored answer for a similar question saves a whole model call but can return a wrong answer for a near-miss. Key it by tenant, user permissions, and source version. Use a high similarity threshold, measured on a labeled set of near-miss pairs, and give entries a TTL. Skip it for personal or time-sensitive answers.
- **Keep cache semantics separate.** A provider prompt cache reuses inference work. Application-level result caches need their own authorization, tenant scope, invalidation, and freshness rules. Provider reuse does not authorize tool results or writes. Apply retention policy to sensitive prompt content.
- **Verify the result.** Compare warm and cold runs on the same tasks. Inspect cache-read and cache-write tokens when available, time to first useful response, completion tail latency, cost per successful task, and outcome quality. Report the observed gain and its workload. Preserve required safety checks.

## References

- [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- [OpenAI latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)
- [GPTCache: semantic cache for LLM applications](https://github.com/zilliztech/GPTCache)
