# Multimodal Retrieval (`multimodal-retrieval`)

> **Role:** `indexing` | **Domain:** `rag` | **Maturity:** `emerging` | **Min Tier:** `Tier 2`
> **Aliases:** Multimodal RAG, Visual Document Retrieval | **Requires:** document-ingestion | **Pairs with:** chunking-strategy, grounded-answers | **Conflicts with:** none

**Summary:** Retrieve tables, figures, and page images by converting them to text or by embedding the page image directly.

**Use when:**
- Answers live in tables, charts, scanned forms, slides, or diagrams that text extraction loses
- Audio or video recordings must be searchable by what was said

**Avoid when:**
- Text extraction already keeps the needed content: verify with the evidence trace first

## Problem & Forces

Text pipelines drop what is not text. A revenue table becomes a run of numbers; a diagram becomes nothing.
- **Fidelity vs. Cost:** Vision models keep layout and visual content but cost more per page at index or answer time.
- **Storage:** Page-image retrieval stores many vectors per page.
- **Answer Model Capability:** Page-image retrieval needs a model that can read the retrieved images.

## Two routes

1. **Convert to text.** OCR scans, convert tables to markdown with headers, caption figures with a vision model, and transcribe audio and video with timestamps. Then use the text pipeline. Cheap at query time; loses layout.
2. **Embed page images.** Late-interaction vision retrievers such as ColPali embed page images directly and match query tokens against image patches. The answer model reads the retrieved page images. Keeps layout; needs a vision-capable answer model.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Captions, table transcriptions, and, in route 2, the answer read from page images.
- **Deterministic Code Enforces:** Page and timestamp mapping back to the source, conversion versioning, permission metadata on every page or segment, and citations by page number or time range.

## Implementation Invariants

- Every converted element keeps its source page or time range for citation.
- Store which model produced each caption or transcription, and regenerate on model change.
- Evaluate numeric answers from tables separately from prose answers.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Misread table numbers | Wrong figures in answers | Validate parsed tables against row and column totals where present |
| Invented caption content | Answer describes a chart detail that is not there | Cite the page image; spot-check captions |
| Lost timestamps | Video answer cannot be traced | Keep segment start and end times in metadata |

## Trade-offs

- **Latency / Cost:** Conversion adds index-time cost; page-image answering adds query-time cost.
- **Complexity:** Medium to high.
- **Reliability / Security:** Closes gaps text pipelines cannot; images and transcripts need the same permission controls as text.

## Verification Signals

- Accuracy on the table, figure, and audio subsets of the golden set per route, with index and query cost per page.

## References

- https://arxiv.org/abs/2407.01449
- https://arxiv.org/abs/2312.10997
