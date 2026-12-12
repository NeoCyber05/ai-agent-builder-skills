# Chunking Strategy (`chunking-strategy`)

> **Role:** `indexing` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 0`
> **Aliases:** Semantic Chunking, Late Chunking, Proposition Retrieval | **Requires:** none | **Pairs with:** contextual-chunks, retrieval-evaluation | **Conflicts with:** none

**Summary:** Split documents along their structure first, and use semantic or late chunking only when measured recall improves.

**Use when:**
- Building or rebuilding an index, or when the evidence trace shows the answering passage split across chunks
- Documents mix long prose, tables, lists, and code that a fixed character window cuts badly

**Avoid when:**
- Each source is already a short, self-contained record such as a FAQ entry or a ticket: index it whole

## Problem & Forces

The chunk is the unit that gets scored. Too large and it dilutes the match; too small and it loses the definition or condition the answer needs.
- **Chunk Size vs. Precision:** Small chunks match precisely but lose surrounding context; large chunks keep context but rank lower and cost more tokens.
- **Context Retention vs. Index Cost:** Semantic and late chunking keep more meaning per chunk but need embedding work at index time or a long-context embedder.
- **Uniform Rules vs. Document Types:** One splitter is simple; contracts, code, and slides each need their own boundaries.

## Options

1. **Structure-aware splitting.** Split on headings, paragraphs, list items, table boundaries, and code blocks, then pack to a target size with modest overlap. Keep the heading path with each chunk. Start here.
2. **Semantic chunking.** Embed sentences and split where similarity between neighbors drops. Helps long unstructured prose; costs an embedding pass at index time and can produce uneven sizes.
3. **Late chunking.** Run a long-context embedding model over the whole document, then pool token embeddings per chunk span. Each chunk vector reflects references elsewhere in the document, such as "it" or "the company". Requires a long-context embedder and documents within its window. Maturity: `emerging`.
4. **Propositions.** Prompt a model to rewrite each passage into short, self-contained statements that each carry one fact, and index those. Finer units raised retrieval recall in the Dense X Retrieval study and shorten the context, at the cost of one model call per passage at index time and the risk that a rewrite drops a qualifier. Keep a link from each proposition to its source passage. Maturity: `emerging`.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Nothing by default. Optionally a title or summary per section, or propositions, stored with its model version.
- **Deterministic Code Enforces:** Boundaries, target size and overlap, keeping tables and code blocks whole, the heading path in chunk metadata, and the link from each proposition to its source passage.

## Implementation Invariants

- Never split inside a table row, a code block, or a numbered clause.
- Store the heading path and source offsets with every chunk so the parent section can be recovered.
- Choose size and overlap from golden-set recall, not from defaults.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Definition split from its use | Answer misses a condition stated one paragraph earlier | Structure-aware boundaries or parent-child retrieval (`contextual-chunks`) |
| Table split mid-row | Numbers paired with the wrong labels | Keep tables whole or convert to one chunk per row with headers |
| Over-large chunks | Correct chunk ranks low; tokens per answer high | Reduce target size and compare recall@k |

## Trade-offs

- **Latency / Cost:** Structure-aware is cheapest; semantic and late chunking add index-time compute.
- **Complexity:** Low for structure-aware; medium for the others.
- **Reliability / Security:** Chunking errors surface as missing evidence at the first stage of the trace.

## Verification Signals

- Recall@k and nDCG@k per chunking variant on the same golden set and embedder, plus chunk count and index build cost.

## References

- https://www.trychroma.com/research/evaluating-chunking
- https://arxiv.org/abs/2409.04701
- https://arxiv.org/abs/2312.06648
