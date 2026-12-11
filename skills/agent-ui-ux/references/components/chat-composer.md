# Component: Chat Composer and Run Controls (`chat-composer`)

> **Surface:** bottom of a chat or agent thread | **Binds to:** run lifecycle events plus commands (`send`, `stop`, `steer`, `queue`) sent to authenticated endpoints; `steering_applied`, `run_cancelled` confirm them
> **Pairs with:** [streamed-answer](streamed-answer.md), [permission-request](permission-request.md), [decision-card](decision-card.md), [context-window](context-window.md)

**Job:** One input that starts work and controls a running agent. It sends, stops, steers mid-answer, or queues the next ask, and it shows the model, the permission mode, and connected apps that will apply.

**Use when:**
- The primary input of an assistant that can take actions through connected tools.
- Responses are slow enough that people want to halt, correct course, or prepare the next request.

**Avoid when:**
- Plain chat between people; a text field and Send are enough.
- Steering a multi-step plan; use [agent-plan](agent-plan.md), which shows where a note lands.
- Very narrow spaces (below ~280 px), where toolbar labels become unreadable.

## Data contract

- Composer state: `draft`, `attachments[]`, `model { id, thinking?, effort? }`, `permission_mode` (e.g. ask first, ask on risky, auto), `connected_apps[]`, `run_status`.
- While a run is active, Enter sends `steer` (applies now) and a modifier sends `queue` (becomes the next turn). The UI shows a steer or queued item as pending until the runtime confirms it.
- Stop sends a cancel request and moves to `cancelling`; only `run_cancelled` or a terminal snapshot ends it. Show any committed effects the backend reports.
- The permission mode shown here is a preference sent to the server. The server enforces it; the composer never authorizes a tool.

## States

`ready` → `sending` → `running` (Send becomes Stop, queue and steer are available) → `cancelling` → back to `ready`. Disabled-with-reason when offline, over quota, or the context is full.

## Anatomy

Attachments row → text field → toolbar: add menu (files, apps, plan mode), permission-mode button, model picker, voice input, Send/Stop. Queued messages sit in a small tray above the field (show up to ~4, then scroll inside the tray).

## Model picker inside the composer

- Show 3–6 models with what people choose by: speed, quality, and relative cost as simple bars or labels. Group the rest under "More models", or use a searchable combobox for long catalogs.
- Put thinking or effort settings directly under the model that supports them, and show the resulting first-token time and price when available.
- Show which model actually answered when a fallback happened.

## Interaction and keyboard

Enter sends; Shift+Enter adds a new line. While running, Enter steers and Alt/Option+Enter queues (document the keys via `aria-describedby`). Escape stops the run (after closing any open menu). Menus open on Enter, Space, or Down Arrow; arrows, Home, and End move; Escape returns focus to the trigger.

## Accessibility

- Menus are menus, listboxes, or radio groups with `aria-expanded` on their trigger and `aria-activedescendant` for the highlight. An icon-only button keeps its full name ("Permission mode: ask before acting").
- Announce status changes (Writing, Stopped, Queued 2), not streamed words. The field's label changes while an agent runs.

## Motion

Controls change in place (Send becomes Stop while running). An applied steer shows as a marker at the point in the answer where it took effect; queued items rise into the tray. Menus open from their trigger's corner toward the side with room. A dangerous mode (full access) changes color as well as label.

## Responsive

Fills its container up to ~560 px. Below ~400–420 px the permission and context controls keep only their icon or ring, and long folder or app names truncate first. The composer never grows past its tray limit while queued items accumulate. Mirror for RTL.

## Pitfalls

- Disabling the input while a run streams, which blocks steering and queueing.
- Showing "Stopped" on click before the runtime confirms cancellation.
- Clipping the model menu with `overflow: hidden` on the composer; open the menu upward when the composer is at the bottom.

## Verify

Fixtures for steer during streaming, queue two messages, stop then confirm, stop with an already-committed tool effect, and a model fallback. Keyboard-only send, steer, queue, and stop.

## References

- [Runtime/client contract](../contracts/runtime-ui.md) and [component spec standard](spec-standard.md)
- [affectUI: Chat Composer](https://www.affectui.com/components/chat-composer), [Run Controls](https://www.affectui.com/components/run-controls), [Model Picker](https://www.affectui.com/components/model-picker)
