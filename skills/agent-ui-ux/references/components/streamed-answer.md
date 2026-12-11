# Component: Streamed Answer (`streamed-answer`)

> **Surface:** chat turn | **Binds to:** `run_started`, `text_delta`, `steering_applied`, `run_finished`, `run_error`, `run_cancelled`
> **Pairs with:** [thinking-status](thinking-status.md), [cited-answer](cited-answer.md), [message-actions](message-actions.md), [chat-composer](chat-composer.md)

**Job:** Show one assistant answer through its whole life (waiting, writing, stopped, failed, done) without moving the page and without claiming completion the runtime has not confirmed.

**Use when:**
- An assistant or agent answers in text that arrives over time.
- People need to stop an answer, continue it from where it stopped, or retry after an error without losing what was written.

**Avoid when:**
- Only the waiting phase matters; use [thinking-status](thinking-status.md).
- The answer is a finished, source-checked result; render it as a [cited answer](cited-answer.md).
- The output is a long document or large code; stream into an editor or artifact view instead of a chat bubble.

## Data contract

- `message_id`, `run_id`, ordered `text_delta` chunks with a sequence number, and a terminal event. Content without a terminal event is partial, even when the stream closes.
- Optional markers inside the answer: `steering_applied { note, at_offset }` for a mid-answer steer, and queued user messages that become the next turn.
- Error payload: a short public reason and whether it is retryable. Never render raw provider errors or stack traces.

## States

`waiting` (before the first token; show [thinking-status](thinking-status.md) in the answer's slot) → `writing` → one of `stopped` (user stop confirmed, text kept, Continue offered), `failed` (reason on its own line, Retry continues from the last confirmed text), `done`. While a connection is lost, show the partial text with a `reconnecting`/`stale` marker, not an error.

## Anatomy

Agent mark and name → answer body → in-place markers (steer divider, queued message chips) → footer row with a fixed height (status while writing; [message actions](message-actions.md) once done; Continue/Retry/Dismiss when stopped or failed).

## Interaction and keyboard

- Escape stops a writing answer (only while focus is in the turn or composer). Continue resumes from the exact word; Retry re-requests from the last confirmed offset.
- Do not move focus into the answer while it streams. The person may be typing the next message.

## Accessibility

- Mark the body `aria-busy="true"` while writing and announce it once when complete, or in whole sentences for long answers. Never announce per token.
- Announce each status change once: "Stopped after 41 words", "Failed: rate limited, retry available", "Done".
- Count words with a locale-aware segmenter (`Intl.Segmenter`) so counts are right for languages without spaces.

## Motion

- The newest words fade in from a slight blur in under ~200 ms. A thin caret marks the growing edge. Both are static under reduced motion.
- A regenerated or expanded answer glides to its new height; nothing above it moves.

## Responsive

- The body grows only downward; the footer keeps one height and never shifts sideways.
- Long words and URLs wrap; code blocks scroll horizontally inside their own box. Below ~360 px drop indents and let the footer wrap.

## Pitfalls

- Re-parsing markdown on every delta flips the shape of open code fences and tables. Keep unfinished blocks in a plain form until they close.
- Treating stream close as done. Wait for the terminal event or snapshot ([runtime contract](../contracts/runtime-ui.md)).
- Auto-scroll that drags a reader back down while they read earlier text.

## Verify

- Fixture: deltas → disconnect → snapshot resume. The partial text stays, no duplicate words, and done appears only after the terminal event.
- Stop, then Continue, gives a seamless answer; Retry after an error keeps the confirmed prefix.
- Measure layout shift above the answer during streaming (expect zero) and check reduced motion.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [AI SDK stream protocol](https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol)
- [affectUI: streaming responses without layout shift](https://www.affectui.com/guides/streaming-ai-responses-react)
