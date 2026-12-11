# Component: Inline Diff for AI Edits (`inline-diff`)

> **Surface:** editor, draft review, or approval preview | **Binds to:** an original text and a model rewrite (often the `action_preview` of an interrupt or a `structured_artifact_patch`)
> **Pairs with:** [approval-card](approval-card.md), [review-queue](review-queue.md)

**Job:** Show an AI rewrite of prose as struck and added words inside the original text, so people accept or reject each change and only explicit yeses change the result.

**Use when:**
- Rewrite commands (shorten, change tone, correct grammar) that produce many small, scattered edits.
- Agent workflows where a document, email, or description may change only with consent.

**Avoid when:**
- Source code or line-oriented files; a line diff with numbered gutters suits them.
- Near-total rewrites; compare the two versions side by side.
- Inline autocomplete while typing; this component reviews a completed rewrite.

## Data contract

- Inputs: `original`, `suggested`. Diff at word level and merge a neighboring deletion and insertion into a single change. Doing it on the server too lets you count edits for evals.
- Output: the merged text, in which undecided changes keep the original words.
- Ask the model to keep unchanged sentences verbatim. Fewer stray edits make the review faster and more trustworthy.

## States

Per change: `pending` → `accepted` / `rejected` (undoable). Whole text: `reviewing (n left)` → `all reviewed`, with Accept all, Reject all, and Undo.

## Interaction and keyboard

Tab and Shift+Tab move between pending changes. Y or Enter accepts and moves on; N or Backspace rejects and moves on. Toolbar previous/next arrows highlight and open a change's popover without stealing focus. Escape clears the highlight. When nothing is left to decide, put focus on Undo.

## Accessibility

Each change is a focusable button labelled "Change 3 of 5: 'soon' becomes 'on Friday'. Press Y or N". Removed words are `<del>` and added words are `<ins>`; once decided, the dropped side is hidden from screen readers. Struck-through text and tints carry meaning beyond color. Each decision is announced with the count left.

## Motion

Accepting shrinks the struck words away and settles the new words; rejecting does the reverse. The popover steps from change to change. Scroll only when the next change is off-screen. The toolbar crossfades to "All changes reviewed". Reduced motion: instant.

## Responsive

Paragraphs reflow normally, and a change can span a line break with its tint intact. The popover stays inside the card down to ~320 px. Narrow cards hide the previous/next arrows; touch enlarges popover buttons and drops key hints.

## Pitfalls

- Character-level diffs that shred words.
- Applying unreviewed changes when the person leaves.
- Diffing against an original that changed since the suggestion was made. Re-diff or mark the suggestion stale.

## Verify

Accept two, reject one, leave one → the output keeps the original for the undecided one. Undo restores the prior state. Keyboard-only review finishes with focus on Undo.

## References

- [Component spec standard](spec-standard.md)
- [affectUI: Inline Diff](https://www.affectui.com/components/inline-diff)
