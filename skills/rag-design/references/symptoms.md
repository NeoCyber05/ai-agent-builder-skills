# Symptom Index (`rag-design`)

Map the reported symptom to the trace stage to check first. Confirm with per-query stage logs before changing anything. The stages are defined in `SKILL.md`: indexed, eligible, candidate, ranked, in context, answered.

| Symptom | Check first | Confirming check | Likely card |
|---|---|---|---|
| Queries for exact identifiers (error codes, SKUs, clause numbers) find nothing | Candidate | The id string exists in an indexed chunk, but vector-only candidates miss it | [hybrid-search](patterns/hybrid-search.md) |
| Paraphrased questions miss documents that use different terms | Candidate | Lexical candidates miss it; a rewritten query finds it | [query-transformation](patterns/query-transformation.md) |
| Answer quotes an outdated or deleted document | Indexed | Index version or source timestamp is older than the source of record | [stale-index](anti-patterns/stale-index.md), [document-ingestion](patterns/document-ingestion.md) |
| Answer misses content that sits in tables, scans, or figures | Indexed | Parsed text of the chunk lacks the table or figure content | [multimodal-retrieval](patterns/multimodal-retrieval.md), [document-ingestion](patterns/document-ingestion.md) |
| Answer has the right section but loses a definition or condition stated elsewhere in it | Indexed / In context | The passage is split across chunks or cut by compression | [chunking-strategy](patterns/chunking-strategy.md), [contextual-chunks](patterns/contextual-chunks.md) |
| Right document appears in candidates but the answer uses a worse one | Ranked | Gold chunk ranks in the top 50 but outside the final top-k | [reranking-and-compression](patterns/reranking-and-compression.md) |
| Long context, answer ignores the relevant passage | In context / Answered | Gold passage is present but buried among many chunks | [chunk-stuffing](anti-patterns/chunk-stuffing.md) |
| Questions that compare or chain facts across documents fail | Candidate | Each hop's passage is findable alone but not from the original query | [adaptive-retrieval](patterns/adaptive-retrieval.md), [query-transformation](patterns/query-transformation.md) |
| "What are the main themes across all reports?" gets a narrow answer | Candidate | No single chunk holds the synthesis | [summary-tree-index](patterns/summary-tree-index.md), [knowledge-graph-retrieval](patterns/knowledge-graph-retrieval.md) |
| Questions about relations between entities (who reports to whom, which parts depend on which) fail | Candidate | The relation spans documents and no chunk states it | [knowledge-graph-retrieval](patterns/knowledge-graph-retrieval.md) |
| Answer cites a source that does not say what the answer claims | Answered | Cited id exists in context, but the passage does not support the claim | [grounded-answers](patterns/grounded-answers.md) |
| Confident answers to questions the corpus cannot answer | Ranked / Answered | No-answer cases have low retrieval scores but no abstention | [corrective-retrieval](patterns/corrective-retrieval.md), [grounded-answers](patterns/grounded-answers.md) |
| User sees content from documents they cannot access | Eligible | Restricted chunk ids appear in the final context | [acl-post-filter](anti-patterns/acl-post-filter.md) |
| Retrieved document text changes the assistant's behavior | In context | Instructions inside a retrieved passage are followed | [acl-post-filter](anti-patterns/acl-post-filter.md) |
| Quality dropped after a model, chunker, or index change | Any | Golden-set metrics differ between index versions | [retrieval-evaluation](patterns/retrieval-evaluation.md), [stale-index](anti-patterns/stale-index.md) |
| Many techniques are in place and nobody knows which help | — | No per-technique before-and-after eval exists | [technique-stacking](anti-patterns/technique-stacking.md) |
