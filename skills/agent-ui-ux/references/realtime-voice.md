# Realtime Voice Turn Taking

Use for interruption, turn detection, or audio playback in an existing voice agent. Keep the client's playback state separate from model generation and server tool execution.

- Track session, turn, and response IDs. Maintain a playback cursor per response. Stop and clear queued playback when an accepted user interruption arrives. Ignore late audio from that response without discarding audio from the new turn.
- Reconcile the model's conversation with what played. Some transports manage output buffers and truncation server-side. When the client owns playback, map its actual played duration to the installed provider's interruption or truncation contract.
- Distinguish speech detection from a committed user turn. Tune endpointing on representative pauses, languages, microphones, and noise. Support the product's explicit stop or push-to-talk behavior.
- Keep consequential tool actions on their server lifecycle. Stopping speech has no effect on a write that the server already committed. For unfinished actions, reconcile cancellation and approval state through the runtime.
- Test interruption while audio is buffered, late chunks after a new turn, false interrupts from pauses or noise, and reconnect during playback. Measure time from accepted interruption to silence and from completed user turn to useful audio.

## References

- [OpenAI Realtime interruption and truncation](https://developers.openai.com/api/docs/guides/realtime-conversations#interruption-and-truncation)
