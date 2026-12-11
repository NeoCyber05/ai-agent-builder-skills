# Summary Tree Index (`summary-tree-index`)

> **Role:** `indexing` | **Domain:** `rag` | **Maturity:** `emerging` | **Min Tier:** `Tier 2`
> **Aliases:** RAPTOR, Recursive Summary Tree | **Requires:** chunking-strategy | **Pairs with:** knowledge-graph-retrieval, grounded-answers | **Conflicts with:** none

**Summary:** Build recursive cluster summaries so thematic questions can retrieve synthesized nodes instead of scattered chunks.

**Use when:**
- The golden set has thematic or whole-document questions that fail at the candidate stage because no single chunk holds the answer
- The corpus changes slowly enough that periodic rebuilds are affordable

**Avoid when:**
- Queries are mostly lookups of specific facts or identifiers
- Sources change daily and each change would force re-clustering

## Problem & Forces

Questions such as "what are the recurring risks across these reports?" need synthesis that no retrieved chunk contains.
- **Synthesis vs. Build Cost:** Summaries at several levels answer broad questions but need many model calls per rebuild.
- **Summary Drift vs. Coverage:** Each level of summarization can lose or distort details.
- **Refresh:** A changed leaf invalidates the summaries above it.

## Core Mechanism & Responsibility Split

RAPTOR embeds leaf chunks, clusters them, summarizes each cluster, and repeats on the summaries until one level remains. At query time it searches all levels together, so a broad question can match a high-level summary and a narrow one a leaf.

- **LLM Proposes:** The cluster summaries.
- **Deterministic Code Enforces:** Clustering, tree storage with links from each summary to its leaf chunks, rebuild triggers, permission inheritance (a summary is visible only to users who can see all its leaves), and citation back to leaves.

## Implementation Invariants

- Answers cite leaf chunks; a summary node is a way to find evidence, not evidence.
- A summary's permissions are the intersection of its leaves' permissions.
- Record the tree version with the index version and rebuild on a schedule or change threshold.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Summary-only answers | Claims cannot be traced to a source | Expand to leaves before generation; cite leaves |
| Permission leak through summaries | Restricted facts appear in a shared summary | Build summaries per access group or intersect permissions |
| Stale tree | Themes ignore new documents | Rebuild trigger on change volume |

## Trade-offs

- **Latency / Cost:** High index-time cost; query cost close to the baseline.
- **Complexity:** High; clustering, tree storage, rebuilds.
- **Reliability / Security:** Helps thematic questions; summaries add a distortion and permission surface.

## Verification Signals

- Answer quality on the thematic subset of the golden set versus the baseline, rebuild cost per update, and citation support measured on leaf citations.

## References

- https://arxiv.org/abs/2401.18059
