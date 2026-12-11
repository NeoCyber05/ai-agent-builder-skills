# Component: Message Actions (`message-actions`)

> **Surface:** under each finished assistant message | **Binds to:** `run_finished` for that message; regeneration starts a new run with its own `run_id`
> **Pairs with:** [streamed-answer](streamed-answer.md)

**Job:** Give a quiet row of after-the-answer actions (copy, regenerate with versions, rate with a reason, read aloud) that never competes with the answer.

**Use when:**
- Under every assistant message whose answer is complete.
- Answers can be regenerated and people want to compare earlier versions.
- You collect feedback and want a reason, not only a thumb.

**Avoid when:**
- While the answer streams; offer Stop, and show the row after the terminal event.
- On the user's own messages, where edit and delete are the relevant actions.
- You need more than about four actions; put the rest in an overflow menu.

## Data contract

- Per message: `versions[]` (each with its own `run_id` and text), `current_version`, `feedback { vote, reason?, comment? }`, `speaking: boolean`.
- Feedback writes are upserts keyed by `(message_id, version)`. A thumbs-down followed by a reason is one record, not two.
- Read aloud is driven by the host (speech synthesis or TTS); the bar only reflects `speaking`.

## States

Copy: `idle → copied` (reverts after ~1.5 s). Regenerate: `idle → regenerating → new version selected`. Vote: `none → up | down → reason requested → thanks`. Read aloud: `off → speaking`.

## Anatomy

Copy · Regenerate (with an inline "‹ 2 / 3 ›" switcher once versions exist) · Thumbs up · Thumbs down (opens a reason row: preset reasons plus "Other" text) · Read aloud.

## Interaction and keyboard

- Tab through actions; Enter or Space activates. Escape closes the reason row and returns focus to thumbs down.
- Version arrows are disabled at the ends. Switching versions crossfades the message and eases its height.

## Accessibility

- The vote buttons and Read aloud expose pressed state (`aria-pressed`); the down-vote also exposes `aria-expanded` for its reason row. The closed reason row is `inert`.
- The version count reads "Version 2 of 3". Announce "Copied", version switches, and "Thanks" politely.
- Tooltips repeat visible names, so hide them from assistive tech and also show them on keyboard focus.

## Motion

Copy morphs into a check, regenerate spins once (or while regenerating), a vote pops briefly, and the reason row expands under the bar and collapses once feedback is sent. Reduced motion swaps states without movement.

## Responsive

About 220 px with the switcher. On touch screens buttons are ≥36 px, the bar is always fully visible (no hover fade), and only "Copied" uses a tooltip. Below ~320 px the reason row's Send takes its own line.

## Pitfalls

- Regenerate overwriting the previous answer instead of adding a version.
- Showing the bar on an answer that failed or was cancelled as if it were complete; offer Retry instead.
- Inserting a new feedback row on every click, which inflates negative-feedback metrics.

## Verify

Regenerate twice → three versions, switcher works at both ends; thumbs-down plus reason → one stored record; bar hidden while streaming.

## References

- [Component spec standard](spec-standard.md)
- [affectUI: Message Actions](https://www.affectui.com/components/message-actions)
