# Component: Permission Request and Autonomy Level (`permission-request`)

> **Surface:** inline where the agent is blocked; autonomy level in settings or onboarding | **Binds to:** `interrupt_emitted` with a permission scope; server-stored grants and autonomy policy
> **Pairs with:** [approval-card](approval-card.md), [chat-composer](chat-composer.md)

**Job:** Let an agent ask for one specific right (who, why, exactly what it unlocks) and let people grant it for a bounded scope. Separately, let people set in advance which kinds of action run on their own and which always ask.

**Use when:**
- An agent reaches an action it is not yet allowed to take: push to main, send email, spend up to an amount, write to a folder.
- Access should be granted for a while (once, an hour, this session) rather than forever.
- Settings or first-run setup, where people set an agent's trust level up front.

**Avoid when:**
- Approving one concrete action with a preview; use [approval-card](approval-card.md).
- Connecting an integration for the first time; that is the provider's OAuth consent screen.
- Unrelated toggles that do not form levels; a list of switches communicates better.

## Permission request: data contract

- Request: `{ interrupt_id, agent, right, reason, preview: { files | recipients | amount | target }, scopes: [once, timed, always], destructive }`.
- Decision: `{ interrupt_id, allow, scope, until? }`. The client only asks. The server stores the grant and checks it where the agent acts (including `now < until` for timed grants).
- Destructive rights never offer "always", even if the request lists it.
- Revoking, changing, or re-asking each clears the stored grant on the server; treat the cleared state as "not allowed, ask next time".

## Autonomy level: data contract

- Levels (for example: always ask, ask for risky actions, fully automatic) map to a concrete, visible list of the agent's real actions and where each lands at the chosen level.
- Locked actions (delete, spend, change access) always ask, whatever the level. Show the lock and the reason.
- The setting is stored and enforced server-side; the client never derives permissions from it.

## States

Request: `waiting` → `allowed (once | until time | always)` / `denied` → folded one-line summary with Revoke; a timed grant drains a thin bar until it expires. Autonomy: `level n`, with each action shown as "automatic" or "needs approval" for that level.

## Interaction and keyboard

Request: Enter allows with the selected scope, Escape denies, Left/Right picks the duration. The Allow button names the choice ("Allow for 1 hour"). Autonomy: a radio group (arrow keys, one tab stop); each listed action states its outcome in words.

## Accessibility

While waiting, the request is a labelled dialog or group ("Release bot requests write access to production config") described by the reason. Duration is a radio group. The decided line is a status ("Allowed for 1 hour", "Denied"). Locked actions announce why they are locked.

## Motion

Preview rows rise in sequence; the Allow button's label updates with the chosen duration; a decision collapses the card into a single summary line with a check or cross. Changing the autonomy level glides affected actions between the two groups. Reduced motion: instant.

## Responsive

Request fills up to ~400 px; below ~340 px buttons share the width and key hints hide. On touch, choices and buttons are taller. The autonomy list wraps action names rather than shrinking type.

## Pitfalls

- Treating the client-side decision as the authorization.
- Offering "always" for destructive rights, or a level that silently unlocks them.
- Abstract levels with no list of what they actually allow.

## Verify

Grant for 1 hour → the server rejects the action after expiry and the request reappears. Revoke → the next attempt asks again. A destructive request shows no "always" option. The autonomy level change is reflected in server policy, not only in UI state.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Permission Request](https://www.affectui.com/components/permission-request), [Autonomy Dial](https://www.affectui.com/components/autonomy-dial), [human-in-the-loop guide](https://www.affectui.com/guides/human-in-the-loop-ui)
