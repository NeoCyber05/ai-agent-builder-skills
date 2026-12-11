# Component: Extraction Review (`extraction-review`)

> **Surface:** review step after document or message extraction | **Binds to:** structured output with per-field provenance (`structured_artifact_patch` or the final payload)
> **Pairs with:** [cited-answer](cited-answer.md), [review-queue](review-queue.md)

**Job:** Pair every typed field extracted from a source document with the exact words it came from, or the system it was looked up in, and make "not in input" visible instead of a guessed value. Let reviewers correct a field and record the correction as a failure case.

**Use when:**
- Invoices, orders, contracts, emails, or chats where extracted values must be trusted before they go anywhere.
- Some fields come from the text and others from a lookup (CRM, ERP). Each must say which.
- Wrong values should become regression cases for evaluation.

**Avoid when:**
- Citing sources under a prose answer; use [cited-answer](cited-answer.md).
- Approving actions; use [approval-card](approval-card.md).
- Benchmarking extraction accuracy across a dataset; that belongs in an eval view.

## Data contract

- Field: `{ key, value | null, type, quote?, quote_range?, from?: { system, call_id }, status: found|looked_up|not_in_input, confidence? }`.
- `quote` is the exact source text so the UI can locate and mark it. Leave `value` null with `not_in_input` rather than filling a guess. The output schema must make the field nullable and the prompt must allow a null.
- A correction records `{ key, old, new, reason }` and can be exported as an eval case.

## Interaction and keyboard

Fields are buttons; focusing or hovering one highlights its words and draws the link, and scrolls long documents into view. Edit opens an inline field editor. Multi-document review can pause on a document and step with previous/next.

## Accessibility

Each field's accessible name states key, value, and origin ("invoice_total: 1,920.00, from the text"; "customer_id: C-7781, looked up in billing"; "po_number: not in input"). The document text is a focusable scroll region. Announce per-document results ("4 of 7 fields located in the text").

## Motion

Fields fill one by one as the model reads: the source words take the field's color, a line draws to the field, and the value fades in. Pointing at a field dims the rest. Reduced motion shows all fields at once with no lines animating.

## Responsive

Side by side when wide; below ~640 px document and fields stack and the connecting lines give way to paired colors and labels. Long values truncate with full text on hover and focus. Keep fields in reading order so lines cross less.

## Pitfalls

- Filling every field, which hides hallucinated values.
- Fuzzy quote matching that highlights the wrong occurrence. Pass a range when duplicates exist.
- Treating looked-up values as extracted from the text.

## Verify

Fixture with one missing field → rendered as "not in input" with a null value. A duplicate phrase in the text → the correct occurrence is highlighted via range. A correction → an exported eval case.

## References

- [Component spec standard](spec-standard.md)
- [affectUI: Source Map](https://www.affectui.com/components/source-map) and [Extraction Review](https://www.affectui.com/components/extraction-review)
