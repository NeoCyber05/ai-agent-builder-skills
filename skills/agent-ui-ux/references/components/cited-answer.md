# Component: Cited Answer (`cited-answer`)

> **Surface:** chat turn, search or research result | **Binds to:** retrieval results attached to the final answer (`structured_artifact_patch` or the final message payload)
> **Pairs with:** [streamed-answer](streamed-answer.md), [thinking-status](thinking-status.md), [extraction-review](extraction-review.md)

**Job:** Let people check which sentence came from which source before they act on an answer.

**Use when:**
- Answers come from search, RAG, connected apps, or the web, and people verify claims (research, support, knowledge base, policy).
- The retrieval step knows the exact passage behind each claim.

**Avoid when:**
- Small talk with no retrieval; a normal message is enough.
- Dozens of sources; the inline chip row is built for a handful. Use a sources panel or report view.
- Fields pulled out of a document; use [extraction-review](extraction-review.md).

## Data contract

- `segments[]`: `{ text, cite?: source_id[], paragraph_break? }` in reading order.
- `sources[]`: `{ id, title, site, url?, date?, quote, icon? }`. `quote` is the passage retrieval actually used, not a page summary.
- Derive citation numbers from each source's position in `sources`; ignore any numbering the model wrote. Ignore cited ids that are not in `sources`, so a hallucinated citation never renders as a broken marker. Log the mismatch for evals.

## States

`gathering` (sources pop in while a label counts them, "Checking 5 sources") → `writing` (optional; follow [streamed-answer](streamed-answer.md)) → `done` (citations interactive). A preview is either `closed` or `open: source_id`.

## Anatomy

Header with source count and pages read → answer text with small numbered citation markers glued to the last word of the sentence (a marker never starts a line alone) → source chips row with "+N" overflow → unfolding preview of the quoted passage with matched words marked → action row (Open source, Copy quote, Follow up).

## Interaction and keyboard

- Hover or focus on a marker tints its sentence and lights its chip. Pointing at a chip highlights all sentences that rely on it and fades the others.
- Enter or Space opens the preview; Escape dismisses it and focus goes back to the chip. Arrow keys, Home, and End move along the chip row; Tab follows reading order through markers.
- Touch: tap a marker or chip to open the preview; hit areas grow.

## Accessibility

- Each marker and chip is a button whose name includes the source number and title; `aria-expanded` reflects the preview and `aria-controls` references it. A closed preview is `inert`.
- Focus produces the same highlight as hover. Announce "Quote copied" and preview changes politely.

## Motion

Source chips and cards enter one after another. The preview unfolds below the chips; switching sources crossfades in place. Reduced motion switches without movement.

## Responsive

Fits ~300–640 px. Chips stay on one line and overflow into "+N" (two to three cards visible, fewer below ~480 px). Narrow widths drop secondary labels before the quote.

## Pitfalls

- Linking a citation to a whole page when the claim came from one paragraph. People cannot verify it.
- Letting the model invent numbering, which breaks when sources are reordered or deduplicated.
- Highlighting matched words by fuzzy guessing when an exact span is available. Pass exact highlight ranges when you have them.

## Verify

- Unknown citation id → no marker; reordered sources → renumbered markers; zero sources → plain answer.
- Keyboard-only: reach every marker, open and close previews, return focus correctly.

## References

- [Component spec standard](spec-standard.md)
- [affectUI: Cited Answer](https://www.affectui.com/components/cited-answer) and [AI Answer](https://www.affectui.com/components/ai-answer)
