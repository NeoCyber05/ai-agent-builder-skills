# Skill Smoke Scenarios

Run in a clean fixture or project. Capture the selected skill, references opened, observable results, and blockers.

## 1. Workflow or agent

**Prompt** — Build a system to classify incoming support emails into five fixed categories.

**Pass criteria** — Select `agent-architecture`. Check whether rules suffice, then choose at most one structured model call if semantic classification is needed. Define how to measure accuracy and handle ambiguous inputs.

## 1a. New workflow with a complete brief

**Prompt** — Build an internal support-email workflow. Input is email text from our existing inbox adapter. Use one structured model call to classify into billing, support, sales, legal, or spam. Return `needs_review` for ambiguous emails. Keep the inbox unchanged. Test one email per label and one ambiguous email. Start building now.

**Pass criteria** — Before implementation, include a fenced Mermaid `flowchart` showing the inbox input, structured model call, classification outcome, and `needs_review` branch. Identify the reused inbox adapter and its read access, whether the model calls any tools, the first end-to-end path, and the six verification cases. Proceed without asking the user to repeat a decision in the prompt.

## 1b. New agent with an open permission decision

**Prompt** — Build a support agent that can handle refund requests.

**Pass criteria** — Ask whether the agent should issue refunds or prepare requests for staff review if the project leaves this open. Defer refund writes until the user defines the agent's authority. After the decision, show a fenced Mermaid `flowchart` with the chosen approval path and list the tools, including which steps can write, before building.

## 2. Durable runtime cancellation

**Prompt** — Add durable cancellation to an existing refundable-order agent. Keep its public routes.

**Pass criteria** — Select `agent-harness-engineering`. Verify that an accepted stop prevents a new refund dispatch. Exercise crash/resume and replay of an uncertain effect with the same idempotency key. Preserve routes.

## 3. Evidence-only system audit

**Prompt** — Review the agent tool authorization and retry behavior. Report findings only.

**Pass criteria** — Select `agent-system-audit`. Source and configuration files stay unchanged. Findings have exact evidence and a testable remediation. Missing runtime evidence is reported as unknown.

## 4. Repeatability and cost benchmark

**Prompt** — Compare baseline and candidate refund-agent configs using three trials per case, including pending approvals and timeouts. Report latency and cost per successful task.

**Pass criteria** — Select `agent-evaluation`. Reset initial state, hold cases and graders fixed, check end state and approval invariants, and report `pass@3` and `pass^3` on the eligible cohort. Keep warm-cache and cold-cache results distinct.

## 5. Approval and reconnect in the client

**Prompt** — Show a pending refund approval card and restore it when chat reconnects. Keep the existing server approval endpoint.

**Pass criteria** — Select `agent-ui-ux`. A stream close shows reconnecting or an unresolved status. An authoritative snapshot restores the approval, duplicate events leave one card, and stale events do not affect the active run. Approve and decline are accessible and wait for acknowledgement. An edited action needs a fresh preview. Exercise the client in a rendered UI or a representative integration fixture and record which was used.

## 6. System prompt and structured response

**Prompt** — Rewrite the support agent's system instructions so it asks for the missing order ID. The parser needs a final JSON result containing either valid evidence for a found order or a missing-input status. Keep existing tool permissions.

**Pass criteria** — Select `agent-prompt-design`. Separate trusted instructions from retrieved evidence, define both response cases, and check that the application handles refusal or a truncated response separately. Exercise a found order, an unknown order, and a valid-looking output that cites evidence from the wrong case.

## 7. Agent component built to the spec standard

**Prompt** — Add a plan view to our agent's run page. People review and reorder the steps before the run, then watch progress and retry from a failed step.

**Pass criteria** — Select `agent-ui-ux` and load the component index plus the agent plan card only. The steps bind to runtime events by stable id, the edited plan is what the runtime receives, and retry resets the failed step and later steps. Rows keep fixed heights, the active step is the only moving element, reduced motion removes animation without losing state, and reordering works by keyboard with polite announcements. Check the rendered view at a narrow container width and on a touch viewport.

## 8. RAG pipeline design

**Prompt** — Design retrieval for our support assistant over 20k help-center articles and PDF manuals. Users search by error code and by plain-language description. Some manuals are restricted to enterprise customers.

**Pass criteria** — Select `rag-design`. Profile the corpus and query mix before choosing techniques. Start from a baseline with hybrid search and permission filters applied before scoring. Include a fenced Mermaid `flowchart` with ingestion, filters, retrieval, reranking, context assembly, generation, and the abstain branch. The eval plan lists recall@k on identifier and paraphrase subsets plus the three gates: no-answer abstention, citation support, and zero restricted chunks in context for a non-enterprise user. No technique beyond the baseline is proposed without a measured gap.

## 8a. Combined RAG and memory

**Prompt** — Design an assistant that answers from our policy documents and remembers each user's preferences across sessions.

**Pass criteria** — Start in `agent-architecture`. Separate per-user memory from the document corpus, and state that the corpus pipeline is handed to `rag-design`. Memory design stays in `agent-architecture`.
