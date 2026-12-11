# Anti-Pattern: Permission Filtering After Retrieval (`acl-post-filter`)

> **Severity:** `critical` | **Domain:** `rag` | **Standards:** OWASP LLM08:2025 Vector and Embedding Weaknesses, Indirect Prompt Injection (Greshake et al. 2023)
> **Fix Patterns:** `hybrid-search`, `document-ingestion`, `retrieval-evaluation`

**Summary:** Searching the whole corpus and enforcing access afterwards, or treating retrieved text as trusted instructions.

**Symptoms:**
- Retrieval runs over every tenant's or user's documents, and permissions are checked after top-k or after generation
- Restricted snippets appear in answers, citations, logs, caches, or suggested follow-up questions
- Chunks lack access metadata, so filters cannot be applied at query time
- Text inside a retrieved document changes the assistant's behavior

## Why It Fails

Once restricted text enters the candidate set or the context, it can surface in the answer, in citations, in traces, or in caches, even if a later filter hides the final result. Post-filtering also returns too few results when most top-k hits are removed. Retrieved documents can carry injected instructions; if they are concatenated with system instructions, the model may follow them.

## Detection Signals in Audits

- Permission checks located after the retriever call or in the UI layer.
- Shared caches or embeddings keyed without tenant or user scope.
- No restricted-access cases in the golden set.
- Retrieved text inserted into the prompt without delimiters or a data-only instruction.

## Remediation

Copy access principals onto every chunk at ingestion (`document-ingestion`). Apply filters inside each retriever before scoring, so restricted chunks never become candidates (`hybrid-search`). Scope caches by user or tenant. Delimit retrieved text and treat it as data. Add restricted-access cases run as a low-privilege user, with the ACL leakage gate set to zero (`retrieval-evaluation`). For a read-only security review, use the `agent-system-audit` skill.
