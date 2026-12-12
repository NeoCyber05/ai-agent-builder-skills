# Codebase Retrieval (`codebase-retrieval`)

> **Role:** `retrieval` | **Domain:** `rag` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** Repo Map, Structure-Aware Code Retrieval, Code RAG, Symbol Graph Retrieval | **Requires:** none | **Pairs with:** adaptive-retrieval, hybrid-search | **Conflicts with:** none

**Summary:** Retrieve code by its structure, symbols, definitions, and references, and let the agent search and open files, instead of embedding fixed-size text chunks.

**Use when:**
- The corpus is a code repository and questions name functions, types, files, or error messages
- The agent edits code and must find every caller or definition a change touches

**Avoid when:**
- The repository is small enough to fit in context with room to spare
- Questions are about prose documentation only; standard document retrieval fits better

## Problem & Forces

Code is not prose. A fixed-size chunk splits a function from its signature, and embedding similarity misses the exact identifier the user typed. What answers a code question is usually a chain: a symbol, its definition, and its callers.
- **Exact Names vs. Meaning:** Identifiers need exact or lexical match; intent ("where do we retry payments") needs semantic search.
- **Overview vs. Detail:** The model needs a map of the repository to plan, and full function bodies only for the few it will change.
- **Freshness vs. Index Cost:** Code changes on every commit; a stale index points to lines that no longer exist.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Chooses what to search: a symbol lookup, a text search, a semantic query, or opening a file range. It reads the repository map to decide where to look next.
- **Deterministic Code Enforces:** Parses files with a syntax parser (for example tree-sitter) into symbols, definitions, and references; builds a compact repository map ranked by how often symbols are referenced; chunks along function and class boundaries; serves exact search, symbol lookup, and vector search as tools; and reindexes changed files on each commit.

## Implementation Invariants

- Chunk on syntax boundaries (function, class, method) and keep the file path, symbol name, and signature with every chunk.
- Offer exact text search (ripgrep-style) and symbol lookup as tools; do not rely on vectors alone for identifiers.
- Fit the repository map to a token budget and rank its entries, for example by reference count or a graph centrality score.
- Tie the index to a commit id and reindex changed files; return line numbers that match the working tree the agent edits.
- Respect repository access rules and skip secrets, build outputs, and vendored code.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| Split function chunks | Retrieved chunk has the body but not the signature or class | Syntax-aware chunking with parent symbol context |
| Missed callers | Change breaks a caller the agent never saw | Reference lookup from the symbol graph before editing |
| Stale line numbers | Agent edits the wrong lines after a recent commit | Index keyed by commit; reindex on change; re-read the file before editing |

## Trade-offs

- **Latency / Cost:** Parsing and graph build at index time; cheap lookups at query time.
- **Complexity:** Medium (parser per language, symbol graph, incremental reindex).
- **Reliability / Security:** Much better recall on identifier questions; keep secret files out of the index.

## Verification Signals

- On a set of real code questions and edit tasks, measure whether the needed definition and every affected caller appear in the retrieved set, and compare against plain chunk embedding.

## References

- https://aider.chat/docs/repomap.html
- https://arxiv.org/abs/2405.15793
- https://arxiv.org/abs/2407.01489
- https://arxiv.org/abs/2406.14497
