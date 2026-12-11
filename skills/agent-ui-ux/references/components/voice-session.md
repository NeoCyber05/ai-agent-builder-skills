# Component: Voice Session (`voice-session`)

> **Surface:** live call view in an app, or a support or phone-agent console | **Binds to:** session, turn, and response ids; speech-detected and turn-committed events; transcript deltas; playback position; per-turn latency marks
> **Pairs with:** [realtime voice turn taking](../realtime-voice.md), [streamed-answer](streamed-answer.md)

**Job:** Show a live voice conversation with an agent: who is speaking, the words as they are spoken, how long the agent took to answer, and where that time went against a latency budget. Pause and barge-in are first-class controls.

**Use when:**
- Real-time spoken conversations: phone support, call-center agents, voice features inside an app.
- Tuning or monitoring voice-to-voice latency per turn.

**Avoid when:**
- Text chat; use [streamed-answer](streamed-answer.md) and [chat-composer](chat-composer.md).
- Monitoring many calls at once; build a table of calls and open one into this view.

## Data contract

- Turn: `{ turn_id, speaker, transcript (interim → final), started_at, ended_at, latency: { endpointing, model, tts, network } }`.
- Interim transcript words render faint and settle when final. Agent words settle as they are actually played (playback cursor), not as they are generated.
- Barge-in sends an interrupt and stops local playback immediately. The transcript keeps only what was played ([turn-taking rules](../realtime-voice.md)).

## States

`connecting` → `listening` → `user speaking` → `agent thinking` (latency counter runs) → `agent speaking` → back to `listening`; `paused`; `reconnecting`; `ended`.

## Anatomy

Two audio lanes (user and agent) as scrolling level bars with the gap between turns measured → live transcript (last two lines per speaker) → latency bar split by stage against a budget, with P50 for the call → Pause and Barge-in controls.

## Interaction and keyboard

Tab reaches settings, each measured pause (opens its latency breakdown), Pause (toggle), and Barge-in. Arrow keys move through the settings menu; Escape closes it.

## Accessibility

Read each turn once when it is final, never word by word. The status badge announces state changes. Pause is a toggle (`aria-pressed`). Audio lanes are decorative; latency figures are exposed as text. Provide a full transcript view for review.

## Motion

Level bars grow in at a steady cadence and lanes glide left. A soft shimmer runs on the agent lane while it thinks. Transcript words go from faint to solid once played. With reduced motion, levels render static and lanes advance in steps.

## Responsive

The card keeps one height: transcripts show only the latest lines per speaker. Below ~380 px names move above their lanes and the legend wraps.

## Pitfalls

- Transcript showing generated text that was never played after a barge-in.
- Measuring latency from request send instead of from the end of the user's speech.
- Announcing every interim word to screen readers.

## Verify

Barge-in while audio is buffered → playback stops, and the transcript ends at the played offset. Late audio from the interrupted response is ignored. Latency per turn matches server marks.

## References

- [Realtime voice turn taking](../realtime-voice.md) and [component spec standard](spec-standard.md)
- [affectUI: Voice Session](https://www.affectui.com/components/voice-session)
