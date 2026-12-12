System.register([],(function(e,n){"use strict";return{execute:(function(){e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useId, useLayoutEffect, useRef, type ComponentPropsWithoutRef, type ReactNode, type Ref, type RefObject } from "react";

/*
 * Popover – a single self-contained file, clean style.
 * A small floating card attached to its trigger: a short form, a few settings, an explanation. It opens on the side
 * you ask for and flips to the other side (or edge) when there is no room, so it is always fully reachable; it lives
 * in the top layer, so no card's overflow cuts it. A press outside, Escape or tabbing away closes it, and the focus
 * goes back to the trigger. It fades and scales in from the side it is attached to.
 * The styles are injected below, so no extra files are needed.
 */

export type PopoverProps = Omit<ComponentPropsWithoutRef<"div">, "title" | "children"> & {
  open: boolean;
  /** Called on a press outside, Escape, or when the focus leaves – set open to false here */
  onClose: () => void;
  children?: ReactNode;
  /** Where it opens; it flips to the other side when there is no room */
  side?: "bottom" | "top" | "right" | "left";
  /** Which edges line up: start (left, or top beside it) · center · end */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px */
  offset?: number;
  /** The element it is attached to – by default its parent element (wrap trigger and Popover in one element) */
  anchor?: RefObject<HTMLElement | null>;
  /** A heading at the top – it also names the popover */
  title?: ReactNode;
  /** A quiet line under the title – read out with it */
  description?: ReactNode;
  /** The card's width – by default it fits its content */
  width?: number | string;
  /** Moves the focus to the first control inside when it opens (or onto the card when there is none) */
  focusOnOpen?: boolean;
  /** Only the placing and the open/close: no card, padding or type of its own – your className draws it */
  unstyled?: boolean;
  ref?: Ref<HTMLDivElement>;
};

export function Popover({
  open,
  onClose,
  children,
  side = "bottom",
  align = "start",
  offset = 6,
  anchor,
  title,
  description,
  width,
  focusOnOpen = true,
  unstyled,
  className,
  style,
  role = "dialog",
  ref,
  ...rest
}: PopoverProps) {
  const uid = useId();
  const titleId = \`\${uid}-title\`;
  const descId = \`\${uid}-desc\`;
  const panel = useRef<HTMLDivElement | null>(null);
  const close = useRef(onClose);
  close.current = onClose;
  // Open from the start (a demo, a restored view) leaves the focus where it is – only an opening moves it
  const wasClosed = useRef(!open);
  if (!open) wasClosed.current = true;

  const anchorEl = () => anchor?.current ?? panel.current?.parentElement ?? null;
  const inside = (n: Node | null) => !!n && (!!panel.current?.contains(n) || !!anchorEl()?.contains(n));

  // Into the top layer and next to the anchor, before paint; it follows on scroll and resize
  useLayoutEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => {
      const a = anchorEl();
      if (a) place(el, a.getBoundingClientRect(), side, align, offset);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      ro?.disconnect();
      hideLayer(el);
    };
  }, [open, side, align, offset]); // eslint-disable-line react-hooks/exhaustive-deps

  // The focus moves in; however it closes, if the focus was inside, the trigger gets it back
  useEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    if (focusOnOpen && wasClosed.current && !el.contains(document.activeElement)) (firstControl(el) ?? el).focus({ preventScroll: true });
    const trigger = triggerOf(anchorEl(), el);
    let within = el.contains(document.activeElement);
    const into = () => (within = true);
    const away = (e: FocusEvent) => (within = !!e.relatedTarget && el.contains(e.relatedTarget as Node));
    el.addEventListener("focusin", into);
    el.addEventListener("focusout", away);
    return () => {
      el.removeEventListener("focusin", into);
      el.removeEventListener("focusout", away);
      if (within) refocus(trigger);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      if (!inside(e.target as Node)) close.current();
    };
    // Caught first (window, capture), so a page's own Escape – e.g. closing a detail view – doesn't fire as well
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      // A menu or another popover opened from inside this one closes first
      const layer = (e.target as Element | null)?.closest?.("[popover]");
      if (layer && layer !== panel.current && panel.current?.contains(layer)) return;
      e.preventDefault();
      e.stopPropagation();
      const back = inside(document.activeElement);
      const trigger = triggerOf(anchorEl(), panel.current);
      close.current();
      if (back) trigger?.focus({ preventScroll: true });
    };
    // Tabbing out of the trigger and the popover closes it
    const out = (e: FocusEvent) => {
      const to = e.relatedTarget as Node | null;
      if (inside(e.target as Node) && to && !inside(to)) close.current();
    };
    document.addEventListener("pointerdown", down, true);
    window.addEventListener("keydown", key, true);
    document.addEventListener("focusout", out);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      window.removeEventListener("keydown", key, true);
      document.removeEventListener("focusout", out);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;
  const hasHead = shows(title) || shows(description);
  return (
    <div
      {...rest}
      ref={(el) => {
        panel.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      className={["ui-popc", className].filter(Boolean).join(" ")}
      data-unstyled={unstyled || undefined}
      role={role}
      aria-labelledby={shows(title) ? titleId : rest["aria-labelledby"]}
      aria-describedby={shows(description) ? descId : rest["aria-describedby"]}
      tabIndex={-1}
      popover="manual"
      data-side={side}
      data-align={align}
      style={width != null ? { ...style, width, maxWidth: "calc(100vw - 16px)" } : style}
    >
      {/* React 19 hoists this into <head> once, no matter how many popovers render */}
      <style href="ui-popover-clean" precedence="default">
        {css}
      </style>
      {hasHead && (
        <div className="ui-popc__head">
          {shows(title) && (
            <p className="ui-popc__title" id={titleId}>
              {title}
            </p>
          )}
          {shows(description) && (
            <p className="ui-popc__desc" id={descId}>
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

/* ---------- Helpers ---------- */

/** Text or an element – not true, false, null or an empty string */
const shows = (v: ReactNode) => v != null && typeof v !== "boolean" && v !== "";

/** The first control inside that is shown and reachable by Tab */
const firstControl = (root: Element) =>
  [...root.querySelectorAll<HTMLElement>("input, textarea, select, button, [href], [tabindex]")].find(
    (el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0,
  );

/** The trigger: the anchor itself when it is a control, or its first control that isn't inside the popover */
function triggerOf(anchor: HTMLElement | null, panel: HTMLElement | null) {
  if (!anchor) return null;
  if (anchor.matches("button, [href], input, [tabindex]")) return anchor;
  for (const el of anchor.querySelectorAll<HTMLElement>("button, [href], input, [tabindex]")) if (!panel?.contains(el)) return el;
  return null;
}

/** Back to the trigger – unless something inside moved the focus somewhere on purpose */
const refocus = (trigger: HTMLElement | null) =>
  window.setTimeout(() => {
    const at = document.activeElement;
    if (trigger?.isConnected && (!at || at === document.body)) trigger.focus({ preventScroll: true });
  });

/** The top layer, so no overflow cuts it and no z-index fights it */
function showLayer(el: HTMLElement) {
  if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
}
function hideLayer(el: HTMLElement) {
  if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
}

/**
 * Puts the fixed card next to a rectangle: on the preferred side, or the other one when that has more room; the edge
 * it lines up with switches when it would stick out, and it is pushed inside the window as a last resort. Too tall
 * for the room it gets: it scrolls.
 */
function place(el: HTMLElement, r: DOMRect, side: "top" | "bottom" | "left" | "right", align: "start" | "center" | "end", gap: number) {
  const pad = 8;
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  el.style.maxHeight = "";
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" } as const;
  let s: keyof typeof room = side;
  let a = align;
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  // Beside it but no room either way (a phone): under it instead
  if ((s === "left" || s === "right") && room[s] < w) s = room.bottom >= room.top ? "bottom" : "top";
  let top: number;
  let left: number;
  if (s === "top" || s === "bottom") {
    const fit = Math.min(h, Math.max(120, room[s]));
    top = s === "bottom" ? r.bottom + gap : r.top - gap - fit;
    left = a === "start" ? r.left : a === "end" ? r.right - w : r.left + r.width / 2 - w / 2;
    if (a === "start" && left + w > vw - pad && r.right - w >= pad) (a = "end"), (left = r.right - w);
    else if (a === "end" && left < pad && r.left + w <= vw - pad) (a = "start"), (left = r.left);
    left = Math.min(Math.max(pad, left), vw - pad - w);
    if (h > fit) el.style.maxHeight = \`\${fit}px\`;
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : a === "end" ? r.bottom - h : r.top + r.height / 2 - h / 2;
    if (a === "start" && top + h > vh - pad && r.bottom - h >= pad) (a = "end"), (top = r.bottom - h);
    else if (a === "end" && top < pad && r.top + h <= vh - pad) (a = "start"), (top = r.top);
    top = Math.min(Math.max(pad, top), Math.max(pad, vh - pad - h));
    if (h > vh - 2 * pad) el.style.maxHeight = \`\${vh - 2 * pad}px\`;
  }
  el.style.top = \`\${Math.round(top)}px\`;
  el.style.left = \`\${Math.round(left)}px\`;
  el.dataset.side = s;
  el.dataset.align = a;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-popc (see Theming in the docs) */
.ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-popc-strong: var(--aui-ink, #000000);
  --ui-popc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-popc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-popc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-popc-in 220ms var(--ui-popc-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-popc) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself – left out with unstyled, so your own classes draw it */
.ui-popc:not([data-unstyled]) {
  /* Fits its content up to 360px – a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 14px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-popc-surface);
  box-shadow: var(--ui-popc-shadow);
  color: var(--ui-popc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-popc::backdrop { display: none; }
.ui-popc:focus { outline: none; }
.ui-popc *, .ui-popc *::before, .ui-popc *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-popc[data-align="end"] { transform-origin: top right; }
.ui-popc[data-align="center"] { transform-origin: top center; }
.ui-popc[data-side="top"] { transform-origin: bottom left; animation-name: ui-popc-in-up; }
.ui-popc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-popc[data-side="right"] { transform-origin: top left; animation-name: ui-popc-in-right; }
.ui-popc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-popc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-popc[data-side="left"] { transform-origin: top right; animation-name: ui-popc-in-left; }
.ui-popc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-popc__head { display: grid; gap: 2px; min-width: 0; }
.ui-popc__head:not(:last-child) { margin-bottom: 12px; }
.ui-popc__title { margin: 0; font-weight: 500; color: var(--ui-popc-strong); overflow-wrap: anywhere; }
.ui-popc__desc { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-popc-muted); overflow-wrap: anywhere; }

@keyframes ui-popc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-popc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-popc-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-popc-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-popc { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-popc__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-popc { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-popc-strong: var(--aui-ink, #ffffff);
  --ui-popc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-popc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useId, useLayoutEffect, useRef, type ComponentPropsWithoutRef, type ReactNode, type Ref, type RefObject } from "react";

/*
 * Popover – a single self-contained file.
 * A small floating card attached to its trigger: a short form, a few settings, an explanation. It opens on the side
 * you ask for and flips to the other side (or edge) when there is no room, so it is always fully reachable; it lives
 * in the top layer, so no card's overflow cuts it. A press outside, Escape or tabbing away closes it, and the focus
 * goes back to the trigger. It fades and scales in from the side it is attached to.
 * The styles are injected below, so no extra files are needed.
 */

export type PopoverProps = Omit<ComponentPropsWithoutRef<"div">, "title" | "children"> & {
  open: boolean;
  /** Called on a press outside, Escape, or when the focus leaves – set open to false here */
  onClose: () => void;
  children?: ReactNode;
  /** Where it opens; it flips to the other side when there is no room */
  side?: "bottom" | "top" | "right" | "left";
  /** Which edges line up: start (left, or top beside it) · center · end */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px */
  offset?: number;
  /** The element it is attached to – by default its parent element (wrap trigger and Popover in one element) */
  anchor?: RefObject<HTMLElement | null>;
  /** A heading at the top – it also names the popover */
  title?: ReactNode;
  /** A quiet line under the title – read out with it */
  description?: ReactNode;
  /** The card's width – by default it fits its content */
  width?: number | string;
  /** Moves the focus to the first control inside when it opens (or onto the card when there is none) */
  focusOnOpen?: boolean;
  /** Only the placing and the open/close: no card, padding or type of its own – your className draws it */
  unstyled?: boolean;
  ref?: Ref<HTMLDivElement>;
};

export function Popover({
  open,
  onClose,
  children,
  side = "bottom",
  align = "start",
  offset = 6,
  anchor,
  title,
  description,
  width,
  focusOnOpen = true,
  unstyled,
  className,
  style,
  role = "dialog",
  ref,
  ...rest
}: PopoverProps) {
  const uid = useId();
  const titleId = \`\${uid}-title\`;
  const descId = \`\${uid}-desc\`;
  const panel = useRef<HTMLDivElement | null>(null);
  const close = useRef(onClose);
  close.current = onClose;
  // Open from the start (a demo, a restored view) leaves the focus where it is – only an opening moves it
  const wasClosed = useRef(!open);
  if (!open) wasClosed.current = true;

  const anchorEl = () => anchor?.current ?? panel.current?.parentElement ?? null;
  const inside = (n: Node | null) => !!n && (!!panel.current?.contains(n) || !!anchorEl()?.contains(n));

  // Into the top layer and next to the anchor, before paint; it follows on scroll and resize
  useLayoutEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => {
      const a = anchorEl();
      if (a) place(el, a.getBoundingClientRect(), side, align, offset);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      ro?.disconnect();
      hideLayer(el);
    };
  }, [open, side, align, offset]); // eslint-disable-line react-hooks/exhaustive-deps

  // The focus moves in; however it closes, if the focus was inside, the trigger gets it back
  useEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    if (focusOnOpen && wasClosed.current && !el.contains(document.activeElement)) (firstControl(el) ?? el).focus({ preventScroll: true });
    const trigger = triggerOf(anchorEl(), el);
    let within = el.contains(document.activeElement);
    const into = () => (within = true);
    const away = (e: FocusEvent) => (within = !!e.relatedTarget && el.contains(e.relatedTarget as Node));
    el.addEventListener("focusin", into);
    el.addEventListener("focusout", away);
    return () => {
      el.removeEventListener("focusin", into);
      el.removeEventListener("focusout", away);
      if (within) refocus(trigger);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      if (!inside(e.target as Node)) close.current();
    };
    // Caught first (window, capture), so a page's own Escape – e.g. closing a detail view – doesn't fire as well
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      // A menu or another popover opened from inside this one closes first
      const layer = (e.target as Element | null)?.closest?.("[popover]");
      if (layer && layer !== panel.current && panel.current?.contains(layer)) return;
      e.preventDefault();
      e.stopPropagation();
      const back = inside(document.activeElement);
      const trigger = triggerOf(anchorEl(), panel.current);
      close.current();
      if (back) trigger?.focus({ preventScroll: true });
    };
    // Tabbing out of the trigger and the popover closes it
    const out = (e: FocusEvent) => {
      const to = e.relatedTarget as Node | null;
      if (inside(e.target as Node) && to && !inside(to)) close.current();
    };
    document.addEventListener("pointerdown", down, true);
    window.addEventListener("keydown", key, true);
    document.addEventListener("focusout", out);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      window.removeEventListener("keydown", key, true);
      document.removeEventListener("focusout", out);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;
  const hasHead = shows(title) || shows(description);
  return (
    <div
      {...rest}
      ref={(el) => {
        panel.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      className={["ui-pop", className].filter(Boolean).join(" ")}
      data-unstyled={unstyled || undefined}
      role={role}
      aria-labelledby={shows(title) ? titleId : rest["aria-labelledby"]}
      aria-describedby={shows(description) ? descId : rest["aria-describedby"]}
      tabIndex={-1}
      popover="manual"
      data-side={side}
      data-align={align}
      style={width != null ? { ...style, width, maxWidth: "calc(100vw - 16px)" } : style}
    >
      {/* React 19 hoists this into <head> once, no matter how many popovers render */}
      <style href="ui-popover" precedence="default">
        {css}
      </style>
      {hasHead && (
        <div className="ui-pop__head">
          {shows(title) && (
            <p className="ui-pop__title" id={titleId}>
              {title}
            </p>
          )}
          {shows(description) && (
            <p className="ui-pop__desc" id={descId}>
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

/* ---------- Helpers ---------- */

/** Text or an element – not true, false, null or an empty string */
const shows = (v: ReactNode) => v != null && typeof v !== "boolean" && v !== "";

/** The first control inside that is shown and reachable by Tab */
const firstControl = (root: Element) =>
  [...root.querySelectorAll<HTMLElement>("input, textarea, select, button, [href], [tabindex]")].find(
    (el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0,
  );

/** The trigger: the anchor itself when it is a control, or its first control that isn't inside the popover */
function triggerOf(anchor: HTMLElement | null, panel: HTMLElement | null) {
  if (!anchor) return null;
  if (anchor.matches("button, [href], input, [tabindex]")) return anchor;
  for (const el of anchor.querySelectorAll<HTMLElement>("button, [href], input, [tabindex]")) if (!panel?.contains(el)) return el;
  return null;
}

/** Back to the trigger – unless something inside moved the focus somewhere on purpose */
const refocus = (trigger: HTMLElement | null) =>
  window.setTimeout(() => {
    const at = document.activeElement;
    if (trigger?.isConnected && (!at || at === document.body)) trigger.focus({ preventScroll: true });
  });

/** The top layer, so no overflow cuts it and no z-index fights it */
function showLayer(el: HTMLElement) {
  if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
}
function hideLayer(el: HTMLElement) {
  if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
}

/**
 * Puts the fixed card next to a rectangle: on the preferred side, or the other one when that has more room; the edge
 * it lines up with switches when it would stick out, and it is pushed inside the window as a last resort. Too tall
 * for the room it gets: it scrolls.
 */
function place(el: HTMLElement, r: DOMRect, side: "top" | "bottom" | "left" | "right", align: "start" | "center" | "end", gap: number) {
  const pad = 8;
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  el.style.maxHeight = "";
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" } as const;
  let s: keyof typeof room = side;
  let a = align;
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  // Beside it but no room either way (a phone): under it instead
  if ((s === "left" || s === "right") && room[s] < w) s = room.bottom >= room.top ? "bottom" : "top";
  let top: number;
  let left: number;
  if (s === "top" || s === "bottom") {
    const fit = Math.min(h, Math.max(120, room[s]));
    top = s === "bottom" ? r.bottom + gap : r.top - gap - fit;
    left = a === "start" ? r.left : a === "end" ? r.right - w : r.left + r.width / 2 - w / 2;
    if (a === "start" && left + w > vw - pad && r.right - w >= pad) (a = "end"), (left = r.right - w);
    else if (a === "end" && left < pad && r.left + w <= vw - pad) (a = "start"), (left = r.left);
    left = Math.min(Math.max(pad, left), vw - pad - w);
    if (h > fit) el.style.maxHeight = \`\${fit}px\`;
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : a === "end" ? r.bottom - h : r.top + r.height / 2 - h / 2;
    if (a === "start" && top + h > vh - pad && r.bottom - h >= pad) (a = "end"), (top = r.bottom - h);
    else if (a === "end" && top < pad && r.top + h <= vh - pad) (a = "start"), (top = r.top);
    top = Math.min(Math.max(pad, top), Math.max(pad, vh - pad - h));
    if (h > vh - 2 * pad) el.style.maxHeight = \`\${vh - 2 * pad}px\`;
  }
  el.style.top = \`\${Math.round(top)}px\`;
  el.style.left = \`\${Math.round(left)}px\`;
  el.dataset.side = s;
  el.dataset.align = a;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-pop (see Theming in the docs) */
.ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-pop-strong: var(--aui-ink, #171717);
  --ui-pop-ink: var(--aui-ink, #171717);
  --ui-pop-muted: var(--aui-muted, #8f8f8f);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-pop-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-pop-in 220ms var(--ui-pop-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-pop) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself – left out with unstyled, so your own classes draw it */
.ui-pop:not([data-unstyled]) {
  /* Fits its content up to 360px – a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 16px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-pop-surface);
  box-shadow: var(--ui-pop-shadow);
  color: var(--ui-pop-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-pop::backdrop { display: none; }
.ui-pop:focus { outline: none; }
.ui-pop *, .ui-pop *::before, .ui-pop *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-pop[data-align="end"] { transform-origin: top right; }
.ui-pop[data-align="center"] { transform-origin: top center; }
.ui-pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-pop-in-up; }
.ui-pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-pop[data-side="right"] { transform-origin: top left; animation-name: ui-pop-in-right; }
.ui-pop[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-pop[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-pop[data-side="left"] { transform-origin: top right; animation-name: ui-pop-in-left; }
.ui-pop[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-pop__head { display: grid; gap: 2px; min-width: 0; }
.ui-pop__head:not(:last-child) { margin-bottom: 14px; }
.ui-pop__title { margin: 0; font-weight: 500; color: var(--ui-pop-strong); overflow-wrap: anywhere; }
.ui-pop__desc { margin: 0; font-size: 12.5px; line-height: 17px; color: var(--ui-pop-muted); overflow-wrap: anywhere; }

@keyframes ui-pop-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-pop-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-pop-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-pop-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-pop { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-pop__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pop { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-pop-strong: var(--aui-ink, #ededed);
  --ui-pop-ink: var(--aui-ink, #ededed);
  --ui-pop-muted: var(--aui-muted, #8b8b92);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/*
 * Profile Menu (Clean) – an account card with the signed-in user, menu actions and profile setup progress, in a single self-contained file.
 * Clean style: no tray – one white menu card with hairline shadows; the setup progress is its last row under a hairline.
 * The styles are injected below, so no extra files are needed.
 */

export type ProfileMenuItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Small pill on the right, e.g. "New" */
  badge?: string;
  onSelect?: () => void;
};

export type ProfileSetup = {
  /** Steps finished so far */
  done: number;
  total: number;
  /** The next open step, shown as a shortcut under the bar */
  next?: string;
  onContinue?: () => void;
};

export type ProfileMenuProps = {
  name: string;
  email: string;
  /** Replaces the default avatar */
  avatar?: ReactNode;
  items?: ProfileMenuItem[];
  /** Profile setup progress under the actions – leave empty to hide */
  setup?: ProfileSetup;
  className?: string;
};

// Counts get separators; anything that isn't a finite number reads as 0
const count = new Intl.NumberFormat("en");
const finite = (n: unknown) => (typeof n === "number" && Number.isFinite(n) ? n : 0);

export function ProfileMenu({
  name,
  email,
  avatar,
  items = defaultItems,
  setup,
  className,
}: ProfileMenuProps) {
  const listRef = useRef<HTMLDivElement>(null);
  // Gaps in the list are skipped, an image that fails to load falls back to the default avatar
  const list = (Array.isArray(items) ? items : []).filter((item): item is ProfileMenuItem => !!item && typeof item === "object");
  const [broken, setBroken] = useState(false);
  const shownName = typeof name === "string" ? name.trim() : "";
  // The progress bar fills up once the card is on screen
  const [filled, setFilled] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setFilled(true), io.disconnect()), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Arrow keys move between the actions, like in a native menu
  const onKey = (e: KeyboardEvent) => {
    const buttons = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      e.key === "ArrowDown" ? (i + 1) % buttons.length
      : e.key === "ArrowUp" ? (i - 1 + buttons.length) % buttons.length
      : e.key === "Home" ? 0
      : e.key === "End" ? buttons.length - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    buttons[next]?.focus();
  };

  return (
    <>
      <style href="ui-profile-menu-clean" precedence="default">
        {css}
      </style>
      <section ref={rootRef} className={["ui-pmc", className].filter(Boolean).join(" ")} data-filled={filled || undefined}>
        <div className="ui-pmc__card">
        <header className="ui-pmc__user">
          <span className="ui-pmc__avatar" onErrorCapture={() => setBroken(true)}>
            {avatar && !broken ? avatar : <DefaultAvatar />}
          </span>
          <span className="ui-pmc__who">
            {shownName && (
              <span className="ui-pmc__name" dir="auto" title={shownName}>
                {shownName}
              </span>
            )}
            <span className="ui-pmc__email" dir="auto" title={email}>
              {email}
            </span>
          </span>
        </header>

        <div ref={listRef} className="ui-pmc__items" role="menu" aria-label="Account" onKeyDown={onKey}>
          {list.map((item, i) => (
            <button key={\`\${item.id}-\${i}\`} type="button" role="menuitem" className="ui-pmc__item" onClick={item.onSelect}>
              <span className="ui-pmc__icon">{item.icon}</span>
              <span className="ui-pmc__label" dir="auto" title={item.label}>
                {item.label}
              </span>
              {item.badge && (
                <span className="ui-pmc__badge" dir="auto" title={item.badge}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {setup && <SetupProgress {...setup} />}
        </div>
      </section>
    </>
  );
}

/** Compact setup progress as the last row of the card: count, bar and the next step on one line */
function SetupProgress({ done: rawDone, total: rawTotal, next, onContinue }: ProfileSetup) {
  const total = Math.max(0, finite(rawTotal));
  const done = Math.min(total, Math.max(0, finite(rawDone)));
  const ratio = total > 0 ? done / total : 0;
  const percent = Math.round(ratio * 100);
  const open = next && done < total;
  return (
    <div className="ui-pmc__setup">
      <div className="ui-pmc__setup-head">
        <span className="ui-pmc__setup-title">Profile setup</span>
        <span className="ui-pmc__setup-count">
          {count.format(done)}/{count.format(total)}
        </span>
      </div>
      <span
        className="ui-pmc__track"
        role="progressbar"
        aria-label="Profile setup"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span className="ui-pmc__fill" style={{ transform: \`scaleX(\${ratio})\` }} />
      </span>
      {open && (
        <button type="button" className="ui-pmc__next" onClick={onContinue}>
          <span className="ui-pmc__next-label" dir="auto" title={next}>
            <span className="ui-pmc__next-hint">Next:</span> {next}
          </span>
          <ArrowIcon />
        </button>
      )}
    </div>
  );
}

/* ---------- Icons ---------- */

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const SettingsIcon = () => (
  <Svg>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

export const LanguageIcon = () => (
  <Svg>
    <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
  </Svg>
);

export const DocsIcon = () => (
  <Svg>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8" />
  </Svg>
);

export const AppsIcon = () => (
  <Svg>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
    <path d="M17.5 3v7M14 6.5h7" />
  </Svg>
);

export const LogoutIcon = () => (
  <Svg>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  </Svg>
);

/** Default avatar: a person icon centered on a soft blue disc */
const DefaultAvatar = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="currentColor" opacity="0.1" />
    <circle cx="20" cy="16" r="4.75" fill="currentColor" />
    <path d="M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z" fill="currentColor" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const defaultItems: ProfileMenuItem[] = [
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
  { id: "docs", label: "Docs", icon: <DocsIcon /> },
  { id: "apps", label: "Apps", icon: <AppsIcon />, badge: "New" },
  { id: "logout", label: "Logout", icon: <LogoutIcon /> },
];

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-pmc */
.ui-pmc {
  --ui-pmc-card: var(--aui-overlay, #ffffff);
  --ui-pmc-strong: var(--aui-ink, #000000);
  --ui-pmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-pmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-pmc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pmc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-pmc-track: rgba(0, 0, 0, 0.06);
  --ui-pmc-accent: rgba(0, 96, 226, 0.765);
  --ui-pmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pmc-badge: #e12a1d;
  --ui-pmc-badge-wash: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift, like a popover */
  --ui-pmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 260px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-pmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-pmc *, .ui-pmc *::before, .ui-pmc *::after { box-sizing: border-box; }
:where(.ui-pmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; }
:where(.ui-pmc) svg { display: block; flex: none; }

/* One white menu card – the edge is a shadow, not a border */
.ui-pmc__card {
  padding: 4px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-pmc-card);
  box-shadow: var(--ui-pmc-shadow);
}

/* The signed-in user, separated from the actions by a hairline */
.ui-pmc__user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 -4px 4px;
  padding: 8px 12px 10px;
  border-bottom: 0.5px solid var(--ui-pmc-line);
}
.ui-pmc__avatar {
  flex: none;
  width: 32px;
  height: 32px;
  overflow: hidden;
  border-radius: 50%;
  color: var(--ui-pmc-accent);
}
.ui-pmc__avatar > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.ui-pmc__who { display: grid; min-width: 0; }
.ui-pmc__name {
  overflow: hidden;
  font-weight: 500;
  color: var(--ui-pmc-strong);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__email {
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pmc-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Actions: quiet rows, a subtle fill on hover that fades out again */
/* The column may shrink, so long labels shorten instead of widening the card; a long list scrolls */
.ui-pmc__items { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; max-height: 320px; overflow-y: auto; overscroll-behavior: contain; }
.ui-pmc__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-pmc-ink);
  transition: background-color 140ms ease;
}
.ui-pmc__item:hover { background: var(--ui-pmc-hover); transition-duration: 60ms; }
.ui-pmc__item:focus-visible { background: var(--ui-pmc-hover); outline: none; }
.ui-pmc__item:active { background: rgba(0, 0, 0, 0.08); }

.ui-pmc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-pmc-icon);
  transition: color 140ms ease;
}
.ui-pmc__icon svg { width: 16px; height: 16px; }
.ui-pmc__icon svg * { vector-effect: non-scaling-stroke; }
.ui-pmc__item:hover .ui-pmc__icon,
.ui-pmc__item:focus-visible .ui-pmc__icon { color: var(--ui-pmc-ink); }

.ui-pmc__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__badge {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-pmc-badge-wash);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-pmc-badge);
}

/* Profile setup: the last row of the card, under a hairline */
.ui-pmc__setup {
  margin: 4px -4px -4px;
  padding: 10px 12px 12px;
  border-top: 0.5px solid var(--ui-pmc-line);
}
.ui-pmc__setup:has(.ui-pmc__next) { padding-bottom: 6px; }
.ui-pmc__setup-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
}
.ui-pmc__setup-title { color: var(--ui-pmc-text); font-weight: 500; }
.ui-pmc__setup-count { font-variant-numeric: tabular-nums; color: var(--ui-pmc-muted); }
.ui-pmc__track {
  display: block;
  height: 4px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--ui-pmc-track);
}
.ui-pmc__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-pmc-accent);
  transform-origin: left center;
  scale: 0 1;
  transition: scale 900ms var(--ui-pmc-ease) 150ms;
}
.ui-pmc[data-filled] .ui-pmc__fill { scale: 1 1; }
.ui-pmc__next {
  display: flex;
  align-items: center;
  gap: 8px;
  width: calc(100% + 16px);
  height: 28px;
  margin: 6px -8px 0;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-pmc-ink);
  transition: background-color 140ms ease;
}
.ui-pmc__next:hover { background: var(--ui-pmc-wash); }
.ui-pmc__next:focus-visible { outline: 2px solid var(--ui-pmc-focus); outline-offset: 2px; }
.ui-pmc__next-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__next-hint { color: var(--ui-pmc-muted); }
.ui-pmc__next svg {
  width: 16px;
  height: 16px;
  color: var(--ui-pmc-icon);
  transition: transform 200ms var(--ui-pmc-ease), color 140ms ease;
}
.ui-pmc__next svg * { vector-effect: non-scaling-stroke; }
.ui-pmc__next:hover svg { transform: translateX(2px); color: var(--ui-pmc-ink); }

/* Touch screens: taller rows */
@media (hover: none) and (pointer: coarse) {
  .ui-pmc__item { height: 40px; }
  .ui-pmc__next { height: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-pmc__item, .ui-pmc__icon, .ui-pmc__fill, .ui-pmc__next, .ui-pmc__next svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pmc {
  --ui-pmc-card: var(--aui-overlay, #1c1c1e);
  --ui-pmc-strong: var(--aui-ink, #ffffff);
  --ui-pmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-pmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pmc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pmc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-pmc-track: rgba(255, 255, 255, 0.1);
  --ui-pmc-accent: var(--aui-blue, #4fb0fe);
  --ui-pmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pmc-badge: var(--aui-danger, #ff8a7a);
  --ui-pmc-badge-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-pmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-pmc__item:active { background: rgba(255, 255, 255, 0.1); }
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/*
 * Profile Menu – an account card with the signed-in user, menu actions and profile setup progress, in a single self-contained file.
 * The styles are injected below, so no extra files are needed.
 */

export type ProfileMenuItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Small pill on the right, e.g. "New" */
  badge?: string;
  onSelect?: () => void;
};

export type ProfileSetup = {
  /** Steps finished so far */
  done: number;
  total: number;
  /** The next open step, shown as a shortcut under the bar */
  next?: string;
  onContinue?: () => void;
};

export type ProfileMenuProps = {
  name: string;
  email: string;
  /** Replaces the default avatar */
  avatar?: ReactNode;
  items?: ProfileMenuItem[];
  /** Profile setup progress under the actions – leave empty to hide */
  setup?: ProfileSetup;
  className?: string;
};

// Counts get separators; anything that isn't a finite number reads as 0
const count = new Intl.NumberFormat("en");
const finite = (n: unknown) => (typeof n === "number" && Number.isFinite(n) ? n : 0);

export function ProfileMenu({
  name,
  email,
  avatar,
  items = defaultItems,
  setup,
  className,
}: ProfileMenuProps) {
  const listRef = useRef<HTMLDivElement>(null);
  // Gaps in the list are skipped, an image that fails to load falls back to the default avatar
  const list = (Array.isArray(items) ? items : []).filter((item): item is ProfileMenuItem => !!item && typeof item === "object");
  const [broken, setBroken] = useState(false);
  const shownName = typeof name === "string" ? name.trim() : "";
  // The progress bar fills up once the card is on screen
  const [filled, setFilled] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setFilled(true), io.disconnect()), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Arrow keys move between the actions, like in a native menu
  const onKey = (e: KeyboardEvent) => {
    const buttons = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      e.key === "ArrowDown" ? (i + 1) % buttons.length
      : e.key === "ArrowUp" ? (i - 1 + buttons.length) % buttons.length
      : e.key === "Home" ? 0
      : e.key === "End" ? buttons.length - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    buttons[next]?.focus();
  };

  return (
    <>
      <style href="ui-profile-menu" precedence="default">
        {css}
      </style>
      <section ref={rootRef} className={["ui-pm", className].filter(Boolean).join(" ")} data-filled={filled || undefined}>
        <div className="ui-pm__card">
        <header className="ui-pm__user">
          <span className="ui-pm__avatar" onErrorCapture={() => setBroken(true)}>
            {avatar && !broken ? avatar : <DefaultAvatar />}
          </span>
          <span className="ui-pm__who">
            {shownName && (
              <span className="ui-pm__name" dir="auto" title={shownName}>
                {shownName}
              </span>
            )}
            <span className="ui-pm__email" dir="auto" title={email}>
              {email}
            </span>
          </span>
        </header>

        <div ref={listRef} className="ui-pm__items" role="menu" aria-label="Account" onKeyDown={onKey}>
          {list.map((item, i) => (
            <button key={\`\${item.id}-\${i}\`} type="button" role="menuitem" className="ui-pm__item" onClick={item.onSelect}>
              <span className="ui-pm__icon">{item.icon}</span>
              <span className="ui-pm__label" dir="auto" title={item.label}>
                {item.label}
              </span>
              {item.badge && (
                <span className="ui-pm__badge" dir="auto" title={item.badge}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        </div>
        {setup && <SetupProgress {...setup} />}
      </section>
    </>
  );
}

/** Compact setup progress in the gray extension: count, bar and the next step on one line */
function SetupProgress({ done: rawDone, total: rawTotal, next, onContinue }: ProfileSetup) {
  const total = Math.max(0, finite(rawTotal));
  const done = Math.min(total, Math.max(0, finite(rawDone)));
  const ratio = total > 0 ? done / total : 0;
  const percent = Math.round(ratio * 100);
  const open = next && done < total;
  return (
    <div className="ui-pm__setup">
      <div className="ui-pm__setup-head">
        <span className="ui-pm__setup-title">Profile setup</span>
        <span className="ui-pm__setup-count">
          {count.format(done)}/{count.format(total)}
        </span>
      </div>
      <span
        className="ui-pm__track"
        role="progressbar"
        aria-label="Profile setup"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span className="ui-pm__fill" style={{ transform: \`scaleX(\${ratio})\` }} />
      </span>
      {open && (
        <button type="button" className="ui-pm__next" onClick={onContinue}>
          <span className="ui-pm__next-label" dir="auto" title={next}>
            <span className="ui-pm__next-hint">Next:</span> {next}
          </span>
          <ArrowIcon />
        </button>
      )}
    </div>
  );
}

/* ---------- Icons ---------- */

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const SettingsIcon = () => (
  <Svg>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

export const LanguageIcon = () => (
  <Svg>
    <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
  </Svg>
);

export const DocsIcon = () => (
  <Svg>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8" />
  </Svg>
);

export const AppsIcon = () => (
  <Svg>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
    <path d="M17.5 3v7M14 6.5h7" />
  </Svg>
);

export const LogoutIcon = () => (
  <Svg>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  </Svg>
);

/** Default avatar: a person icon centered on a soft blue disc */
const DefaultAvatar = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="currentColor" opacity="0.1" />
    <circle cx="20" cy="16" r="4.75" fill="currentColor" />
    <path d="M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z" fill="currentColor" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const defaultItems: ProfileMenuItem[] = [
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
  { id: "docs", label: "Docs", icon: <DocsIcon /> },
  { id: "apps", label: "Apps", icon: <AppsIcon />, badge: "New" },
  { id: "logout", label: "Logout", icon: <LogoutIcon /> },
];

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-pm {
  --ui-pm-card: var(--aui-overlay, #ffffff);
  --ui-pm-line: var(--aui-border, #ececec);
  --ui-pm-ink: var(--aui-ink, #171717);
  --ui-pm-text: var(--aui-ink, #404040);
  --ui-pm-muted: var(--aui-muted, #8f8f8f);
  --ui-pm-icon: var(--aui-muted, #737373);
  --ui-pm-hover: var(--aui-subtle, #f5f5f5);
  --ui-pm-off: #f0f0f0;
  --ui-pm-fill: var(--aui-blue, #4fb0fe);
  --ui-pm-badge: #e12a1d;
  --ui-pm-badge-wash: #fff0f3;
  --ui-pm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-pm-tray: #f0f0f0;
  box-sizing: border-box;
  width: 100%;
  max-width: 320px;
  /* Like the Chat Composer: the white menu card sits on a gray tray, the setup progress lives in the tray below */
  background: var(--ui-pm-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-pm-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-pm *, .ui-pm *::before, .ui-pm *::after { box-sizing: border-box; }
.ui-pm__card {
  padding: 16px 8px 8px;
  background: var(--ui-pm-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.ui-pm__user {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 10px 12px;
}
.ui-pm__avatar {
  flex: none;
  width: 42px;
  height: 42px;
  overflow: hidden;
  border-radius: 50%;
  color: var(--ui-pm-fill);
}
.ui-pm__avatar > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.ui-pm__who {
  display: grid;
  min-width: 0;
}
.ui-pm__name {
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
}
.ui-pm__email {
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-pm-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* The column may shrink, so long labels shorten instead of widening the card; a long list scrolls */
.ui-pm__items {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  max-height: 380px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.ui-pm__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 5px);
}
.ui-pm__item {
  margin: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  color: var(--ui-pm-text);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-pm__item:hover,
.ui-pm__item:focus-visible {
  background: var(--ui-pm-hover);
  color: var(--ui-pm-ink);
  outline: none;
}
.ui-pm__item:active { background: #efefef; }

.ui-pm__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--ui-pm-icon);
  transition: color 160ms ease;
}
.ui-pm__icon svg { width: 20px; height: 20px; }
.ui-pm__item:hover .ui-pm__icon,
.ui-pm__item:focus-visible .ui-pm__icon { color: var(--ui-pm-ink); }

.ui-pm__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pm__badge {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-pm-badge-wash);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-pm-badge);
}

/* Profile setup in the gray extension – kept to two short lines and a bar */
.ui-pm__setup {
  padding: 10px 18px 12px;
}
.ui-pm__setup-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 13px;
  line-height: 18px;
}
.ui-pm__setup-title { color: var(--ui-pm-text); font-weight: 500; }
.ui-pm__setup-count {
  font-variant-numeric: tabular-nums;
  color: var(--ui-pm-muted);
}
.ui-pm__track {
  display: block;
  height: 4px;
  margin-top: 7px;
  overflow: hidden;
  border-radius: 2px;
  background: rgba(0, 0, 0, 0.07);
}
.ui-pm__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-pm-fill);
  transform-origin: left center;
  scale: 0 1;
  transition: scale 900ms var(--ui-pm-ease) 150ms;
}
.ui-pm[data-filled] .ui-pm__fill { scale: 1 1; }
.ui-pm__next {
  display: flex;
  align-items: center;
  gap: 8px;
  width: calc(100% + 16px);
  margin: 6px -8px 0;
  padding: 3px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  font: inherit;
  text-align: left;
  color: var(--ui-pm-ink);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-pm__next:hover,
.ui-pm__next:focus-visible {
  background: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  outline: none;
}
.ui-pm__next-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pm__next-hint { color: var(--ui-pm-muted); }
.ui-pm__next svg {
  flex: none;
  width: 14px;
  height: 14px;
  color: var(--ui-pm-icon);
  transition: transform 200ms var(--ui-pm-ease), color 160ms ease;
}
.ui-pm__next:hover svg { transform: translateX(2px); color: var(--ui-pm-ink); }

@media (prefers-reduced-motion: reduce) {
  .ui-pm__item, .ui-pm__icon, .ui-pm__fill, .ui-pm__next, .ui-pm__next svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pm {
  --ui-pm-card: var(--aui-overlay, #232326);
  --ui-pm-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pm-ink: var(--aui-ink, #ededed);
  --ui-pm-text: var(--aui-ink, #c4c4c4);
  --ui-pm-muted: var(--aui-muted, #8f8f8f);
  --ui-pm-icon: var(--aui-muted, #8f8f8f);
  --ui-pm-hover: var(--aui-subtle, #2a2a2d);
  --ui-pm-off: #161618;
  --ui-pm-badge: var(--aui-danger, #ff8a7a);
  --ui-pm-badge-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent);
  --ui-pm-tray: #161618;
}
:where(.dark, [data-theme="dark"]) .ui-pm__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-pm__avatar { color: var(--aui-info, #4fb0fe); }
:where(.dark, [data-theme="dark"]) .ui-pm__item:active { background: #313135; }
:where(.dark, [data-theme="dark"]) .ui-pm__track { background: rgba(255, 255, 255, 0.1); }
:where(.dark, [data-theme="dark"]) .ui-pm__next:hover,
:where(.dark, [data-theme="dark"]) .ui-pm__next:focus-visible { background: var(--aui-subtle, rgba(255, 255, 255, 0.06)); }
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Progress Tracker – a checklist with a progress bar, in a single self-contained file.
 * The styles are injected below, so no extra files are needed.
 * Clean style: one white card with hairline shadows, quiet gray type, a thin blue bar
 * and blue checks.
 */

export type ProgressStep = {
  id: string;
  label: string;
  done?: boolean;
  /** Small icon on the right, e.g. the app the step belongs to */
  icon?: ReactNode;
};

export type ProgressTrackerProps = {
  title?: string;
  steps: ProgressStep[];
  /** Ticks the open steps one after another, then starts over – stops as soon as someone interacts */
  autoPlay?: boolean;
  /** Pause between two automatic steps, in ms */
  interval?: number;
  onChange?: (steps: ProgressStep[]) => void;
  className?: string;
};

export function ProgressTracker({
  title = "Getting started",
  steps: initial,
  autoPlay = false,
  interval = 2200,
  onChange,
  className,
}: ProgressTrackerProps) {
  const [done, setDone] = useState(() => new Set(initial.filter((s) => s.done).map((s) => s.id)));
  const [playing, setPlaying] = useState(autoPlay);

  // Steps added later bring their own done state; steps that go away no longer count
  const seen = useRef(new Set(initial.map((s) => s.id)));
  const ids = initial.map((s) => s.id).join("|");
  useEffect(() => {
    const fresh = initial.filter((s) => !seen.current.has(s.id));
    fresh.forEach((s) => seen.current.add(s.id));
    if (fresh.some((s) => s.done)) setDone((prev) => new Set([...prev, ...fresh.filter((s) => s.done).map((s) => s.id)]));
  }, [ids]); // eslint-disable-line react-hooks/exhaustive-deps

  const total = initial.length;
  const count = initial.filter((s) => done.has(s.id)).length;
  const progress = total ? count / total : 0;

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setDone(next);
    onChange?.(initial.map((s) => ({ ...s, done: next.has(s.id) })));
  };

  // Auto play: tick the next open step; when all are done, start over
  useEffect(() => {
    if (!playing) return;
    const open = initial.find((s) => !done.has(s.id));
    const t = window.setTimeout(
      () => {
        if (open) toggle(open.id);
        else setDone(new Set(initial.filter((s) => s.done).map((s) => s.id)));
      },
      open ? interval : interval * 2,
    );
    return () => clearTimeout(t);
  }, [playing, done]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className={["ui-progressc", className].filter(Boolean).join(" ")}
      data-complete={count === total || undefined}
      onPointerDown={() => setPlaying(false)}
      onKeyDown={() => setPlaying(false)}
    >
      {/* React 19 hoists this into <head> once, no matter how many trackers render */}
      <style href="ui-progress-tracker-clean" precedence="default">
        {css}
      </style>

      <div className="ui-progressc__head">
        <h3 className="ui-progressc__title" dir="auto" title={title}>
          {title}
        </h3>
        <span className="ui-progressc__count" aria-hidden="true">
          <span className="ui-progressc__digit" key={count}>
            {num.format(count)}
          </span>
          /{num.format(total)}
        </span>
      </div>

      <div
        className="ui-progressc__bar"
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={count}
        aria-valuetext={\`\${num.format(count)} of \${num.format(total)} done\`}
      >
        <span className="ui-progressc__fill" style={{ transform: \`scaleX(\${progress})\` }}>
          {/* A new key replays the shine each time progress grows */}
          <span className="ui-progressc__shine" key={count} />
        </span>
      </div>

      <ul className="ui-progressc__list">
        {initial.map((step, index) => {
          const checked = done.has(step.id);
          return (
            <li key={step.id} style={{ animationDelay: \`\${180 + Math.min(index, 12) * 90}ms\` }}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                className="ui-progressc__step"
                onClick={() => toggle(step.id)}
              >
                <span className="ui-progressc__check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6.5 12.5l3.5 3.5 7.5-8" pathLength={1} />
                  </svg>
                </span>
                <span className="ui-progressc__label" title={step.label || undefined}>
                  {/* An empty label keeps the row's height */}
                  <span dir="auto">{step.label || "\\u00a0"}</span>
                </span>
                {step.icon && (
                  <span className="ui-progressc__icon" aria-hidden="true">
                    {step.icon}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// 1284 → "1,284"
const num = new Intl.NumberFormat("en");

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-progressc (see Theming in the docs) */
.ui-progressc {
  --ui-pgc-card: var(--aui-surface, #ffffff);
  --ui-pgc-strong: var(--aui-ink, #000000);
  --ui-pgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pgc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pgc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pgc-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.2));
  --ui-pgc-track: rgba(0, 0, 0, 0.06);
  --ui-pgc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pgc-accent: rgba(0, 96, 226, 0.765);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: rgba(255, 255, 255, 0.82);
  --ui-pgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  container-type: inline-size;
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding: 14px 6px 6px;
  background: var(--ui-pgc-card);
  border-radius: var(--aui-radius-lg, 10px);
  box-shadow: var(--ui-pgc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-pgc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-progressc *,
.ui-progressc *::before,
.ui-progressc *::after {
  box-sizing: border-box;
}
:where(.ui-progressc) button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  cursor: pointer;
}

/* Header: the title and a quiet counter */
.ui-progressc__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 10px;
}
.ui-progressc__title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ui-pgc-strong);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
}
.ui-progressc__count {
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pgc-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progressc__digit {
  display: inline-block;
  color: var(--ui-pgc-ink);
  animation: ui-progressc-roll 560ms var(--ui-pgc-ease);
}

/* A thin blue bar on a gray track */
.ui-progressc__bar {
  position: relative;
  height: 4px;
  margin: 10px 10px 8px;
  border-radius: 2px;
  background: var(--ui-pgc-track);
  overflow: hidden;
}
.ui-progressc__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pgc-accent);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pgc-ease);
}
/* A light band – always lighter than the bar – sweeps across */
.ui-progressc__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, var(--ui-pgc-shine) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progressc-shine 1400ms ease-out both;
}

.ui-progressc__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progressc {
  animation: ui-progressc-in 520ms var(--ui-pgc-ease) both;
}
.ui-progressc__list > li {
  position: relative;
  animation: ui-progressc-row-in 640ms var(--ui-pgc-ease) both;
}

.ui-progressc__step {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: transparent;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  transition: background-color 90ms ease-out;
}
.ui-progressc__step:hover {
  background: var(--ui-pgc-hover);
}
.ui-progressc__step:focus-visible {
  outline: 2px solid var(--ui-pgc-focus);
  outline-offset: -2px;
}

/* Checkbox: a hairline ring that fills blue and pops, then the tick draws itself */
.ui-progressc__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-pgc-ring);
  transition:
    background-color 220ms var(--ui-pgc-ease),
    box-shadow 220ms var(--ui-pgc-ease);
}
.ui-progressc__check svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-pgc-on-accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check {
  background: var(--ui-pgc-accent);
  box-shadow: inset 0 0 0 1px transparent;
  animation: ui-progressc-pop 560ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pgc-ease) 160ms;
}

/* Label: grays out while a thin line strikes through it */
.ui-progressc__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progressc__label > span {
  background: linear-gradient(var(--ui-pgc-faint), var(--ui-pgc-faint)) 0 60% / 0% 1px no-repeat;
  transition: background-size 380ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label {
  color: var(--ui-pgc-muted);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label > span {
  background-size: 100% 1px;
  transition: background-size 620ms var(--ui-pgc-ease) 220ms;
}

.ui-progressc__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ui-pgc-icon);
  transition: opacity 300ms ease;
}
/* Any icon – an svg or an image of any shape – fits its 16px tile */
.ui-progressc__icon {
  overflow: hidden;
}
.ui-progressc__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__icon {
  opacity: 0.45;
}

/* Touch screens: taller rows */
@media (pointer: coarse) {
  .ui-progressc__step {
    padding-top: 10px;
    padding-bottom: 10px;
  }
}
/* Narrow cards: a little less inset */
@container (max-width: 300px) {
  .ui-progressc__head { padding: 0 8px; }
  .ui-progressc__bar { margin-left: 8px; margin-right: 8px; }
  .ui-progressc__step { padding-left: 8px; padding-right: 8px; }
}

@keyframes ui-progressc-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
@keyframes ui-progressc-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progressc-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progressc,
  .ui-progressc *,
  .ui-progressc *::before,
  .ui-progressc *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progressc {
  --ui-pgc-card: var(--aui-surface, #1c1c1e);
  --ui-pgc-strong: var(--aui-ink, #ffffff);
  --ui-pgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pgc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pgc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-pgc-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.24));
  --ui-pgc-track: rgba(255, 255, 255, 0.08);
  --ui-pgc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pgc-accent: var(--aui-blue, #4fb0fe);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: #ffffff;
  --ui-pgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Progress Tracker – a checklist with a progress bar, in a single self-contained file.
 * The styles are injected below, so no extra files are needed.
 */

export type ProgressStep = {
  id: string;
  label: string;
  done?: boolean;
  /** Small icon on the right, e.g. the app the step belongs to */
  icon?: ReactNode;
};

export type ProgressTrackerProps = {
  title?: string;
  steps: ProgressStep[];
  /** Ticks the open steps one after another, then starts over – stops as soon as someone interacts */
  autoPlay?: boolean;
  /** Pause between two automatic steps, in ms */
  interval?: number;
  onChange?: (steps: ProgressStep[]) => void;
  className?: string;
};

export function ProgressTracker({
  title = "Getting started",
  steps: initial,
  autoPlay = false,
  interval = 2200,
  onChange,
  className,
}: ProgressTrackerProps) {
  const [done, setDone] = useState(() => new Set(initial.filter((s) => s.done).map((s) => s.id)));
  const [playing, setPlaying] = useState(autoPlay);

  // Steps added later bring their own done state; steps that go away no longer count
  const seen = useRef(new Set(initial.map((s) => s.id)));
  const ids = initial.map((s) => s.id).join("|");
  useEffect(() => {
    const fresh = initial.filter((s) => !seen.current.has(s.id));
    fresh.forEach((s) => seen.current.add(s.id));
    if (fresh.some((s) => s.done)) setDone((prev) => new Set([...prev, ...fresh.filter((s) => s.done).map((s) => s.id)]));
  }, [ids]); // eslint-disable-line react-hooks/exhaustive-deps

  const total = initial.length;
  const count = initial.filter((s) => done.has(s.id)).length;
  const progress = total ? count / total : 0;

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setDone(next);
    onChange?.(initial.map((s) => ({ ...s, done: next.has(s.id) })));
  };

  // Auto play: tick the next open step; when all are done, start over
  useEffect(() => {
    if (!playing) return;
    const open = initial.find((s) => !done.has(s.id));
    const t = window.setTimeout(
      () => {
        if (open) toggle(open.id);
        else setDone(new Set(initial.filter((s) => s.done).map((s) => s.id)));
      },
      open ? interval : interval * 2,
    );
    return () => clearTimeout(t);
  }, [playing, done]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className={["ui-progress", className].filter(Boolean).join(" ")}
      data-complete={count === total || undefined}
      onPointerDown={() => setPlaying(false)}
      onKeyDown={() => setPlaying(false)}
    >
      {/* React 19 hoists this into <head> once, no matter how many trackers render */}
      <style href="ui-progress-tracker" precedence="default">
        {css}
      </style>

      <div className="ui-progress__head">
        <h3 className="ui-progress__title" dir="auto" title={title}>
          {title}
        </h3>
        <span className="ui-progress__count" aria-hidden="true">
          <span className="ui-progress__digit" key={count}>
            {num.format(count)}
          </span>
          /{num.format(total)}
        </span>
      </div>

      <div
        className="ui-progress__bar"
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={count}
        aria-valuetext={\`\${num.format(count)} of \${num.format(total)} done\`}
      >
        <span className="ui-progress__fill" style={{ transform: \`scaleX(\${progress})\` }}>
          {/* A new key replays the shine each time progress grows */}
          <span className="ui-progress__shine" key={count} />
        </span>
      </div>

      <ul className="ui-progress__list">
        {initial.map((step, index) => {
          const checked = done.has(step.id);
          return (
            <li key={step.id} style={{ animationDelay: \`\${180 + Math.min(index, 12) * 90}ms\` }}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                className="ui-progress__step"
                onClick={() => toggle(step.id)}
              >
                <span className="ui-progress__check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6.5 12.5l3.5 3.5 7.5-8" pathLength={1} />
                  </svg>
                </span>
                <span className="ui-progress__label" title={step.label || undefined}>
                  {/* An empty label keeps the row's height */}
                  <span dir="auto">{step.label || "\\u00a0"}</span>
                </span>
                {step.icon && (
                  <span className="ui-progress__icon" aria-hidden="true">
                    {step.icon}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// 1284 → "1,284"
const num = new Intl.NumberFormat("en");

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-progress (see Theming in the docs) */
.ui-progress {
  --ui-pg-card: var(--aui-surface, #ffffff);
  --ui-pg-line: var(--aui-border, #e5e5e5);
  --ui-pg-ink: var(--aui-ink, #171717);
  --ui-pg-muted: var(--aui-muted, #a3a3a3);
  --ui-pg-ring: var(--aui-border-strong, #8f8f8f);
  --ui-pg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pg-track: #f0f0f0;
  --ui-pg-hover: var(--aui-subtle, #f7f7f7);
  --ui-pg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-pg-pop: cubic-bezier(0.34, 1.56, 0.64, 1);

  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  padding: 22px 16px 14px;
  background: var(--ui-pg-card);
  border: 1px solid var(--ui-pg-line);
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.03),
    0 8px 24px rgba(0, 0, 0, 0.035);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-pg-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-progress *,
.ui-progress *::before,
.ui-progress *::after {
  box-sizing: border-box;
}

.ui-progress__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 6px;
}
.ui-progress__title {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.ui-progress__count {
  font-size: 14px;
  color: var(--ui-pg-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progress__digit {
  display: inline-block;
  animation: ui-progress-roll 560ms var(--ui-pg-ease);
}

.ui-progress__bar {
  position: relative;
  height: 8px;
  margin: 16px 6px 12px;
  border-radius: 999px;
  background: var(--ui-pg-track);
  overflow: hidden;
}
.ui-progress__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pg-ink);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pg-ease);
}
.ui-progress__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progress-shine 1400ms ease-out both;
}

.ui-progress__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progress {
  animation: ui-progress-in 520ms var(--ui-pg-ease) both;
}
.ui-progress__list > li {
  position: relative;
  animation: ui-progress-row-in 640ms var(--ui-pg-ease) both;
}

.ui-progress__step {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 9px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 5px);
  background: transparent;
  font: inherit;
  font-size: 15px;
  line-height: 1.45;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-progress__step:hover {
  background: var(--ui-pg-hover);
}
.ui-progress__step:focus-visible {
  outline: 2px solid var(--ui-pg-focus);
  outline-offset: -2px;
}

/* Checkbox: the ring fills and pops, then the tick draws itself */
.ui-progress__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--ui-pg-ring);
  border-radius: 50%;
  background: transparent;
  transition:
    background-color 220ms var(--ui-pg-ease),
    border-color 220ms var(--ui-pg-ease);
}
.ui-progress__check svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--aui-on-primary, #ffffff);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progress__step[aria-checked="true"] .ui-progress__check {
  background: var(--aui-primary, var(--ui-pg-ink));
  border-color: var(--aui-primary, var(--ui-pg-ink));
  animation: ui-progress-pop 560ms var(--ui-pg-ease);
}
.ui-progress__step[aria-checked="true"] .ui-progress__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pg-ease) 160ms;
}

/* Label: grays out while a line strikes through it, line by line */
.ui-progress__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progress__label > span {
  background: linear-gradient(currentColor, currentColor) 0 58% / 0% 1.5px no-repeat;
  transition: background-size 380ms var(--ui-pg-ease);
}
.ui-progress__step[aria-checked="true"] .ui-progress__label {
  color: var(--ui-pg-muted);
}
.ui-progress__step[aria-checked="true"] .ui-progress__label > span {
  background-size: 100% 1.5px;
  transition: background-size 620ms var(--ui-pg-ease) 220ms;
}

.ui-progress__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  transition: opacity 300ms ease;
}
/* Any icon – an svg or an image of any shape – fits its 16px tile */
.ui-progress__icon {
  overflow: hidden;
}
.ui-progress__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progress__step[aria-checked="true"] .ui-progress__icon {
  opacity: 0.45;
}

@keyframes ui-progress-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.06); }
  100% { transform: scale(1); }
}
@keyframes ui-progress-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progress-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progress-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progress-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progress,
  .ui-progress *,
  .ui-progress *::before,
  .ui-progress *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progress {
  --ui-pg-card: var(--aui-surface, #232326);
  --ui-pg-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pg-ink: var(--aui-ink, #ededed);
  --ui-pg-muted: var(--aui-muted, #8f8f8f);
  --ui-pg-ring: var(--aui-border-strong, #6b6b70);
  --ui-pg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pg-track: rgba(255, 255, 255, 0.1);
  --ui-pg-hover: var(--aui-subtle, #2a2a2d);
  box-shadow:
    var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4),
    0 8px 24px rgba(0, 0, 0, 0.35));
}
/* The filled check is light in dark mode, so the tick turns dark */
:where(.dark, [data-theme="dark"]) .ui-progress__check svg { stroke: var(--aui-on-primary, #121213); }
:where(.dark, [data-theme="dark"]) .ui-progress__shine {
  background-image: linear-gradient(90deg, transparent 30%, rgba(255, 255, 255, 0.7) 50%, transparent 70%);
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useState, type ComponentPropsWithRef, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

/*
 * Rating – a single self-contained file, clean style.
 * Stars from 1 to 5 (or any max), or thumbs up and down for rating an AI answer. Hovering previews, a press sets it,
 * pressing the chosen one again clears it. It is a radio group: one tab stop, the arrows move and choose. Read-only
 * it shows halves too ("4.5 out of 5") and is read out as one picture. A choice fills with a short pop.
 * The styles are injected below, so no extra files are needed.
 */

type Base = Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange" | "children"> & {
  /** Only shows the value – no buttons, read out as one picture ("4.5 out of 5"); stars show halves */
  readOnly?: boolean;
  disabled?: boolean;
  /** Stars 14 · 18 · 24 px, thumbs 24 · 28 · 32 px buttons */
  size?: "sm" | "md" | "lg";
  /** Pressing the chosen one again (or Delete) clears it */
  allowClear?: boolean;
  /** Sends the value with a form ("" when nothing is chosen) */
  name?: string;
};

export type StarRatingProps = Base & {
  variant?: "stars";
  /** 1 to max, or null for none. Read-only it may be a fraction – shown to the nearest half */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  /** How many stars */
  max?: number;
  /** How a value is read out – "3 out of 5" by default */
  getValueLabel?: (value: number, max: number) => string;
};

export type ThumbsRatingProps = Base & {
  variant: "thumbs";
  value?: "up" | "down" | null;
  defaultValue?: "up" | "down" | null;
  onValueChange?: (value: "up" | "down" | null) => void;
  /** The two buttons' names – "Good response" and "Bad response" by default */
  labels?: { up?: string; down?: string };
};

export type RatingProps = StarRatingProps | ThumbsRatingProps;

export function Rating(props: RatingProps) {
  return (
    <>
      {/* React 19 hoists this into <head> once, no matter how many ratings render */}
      <style href="ui-rating-clean" precedence="default">
        {css}
      </style>
      {props.variant === "thumbs" ? <Thumbs {...props} /> : <Stars {...props} />}
    </>
  );
}

/* ---------- Stars ---------- */

const num = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const outOf = (value: number, max: number) => \`\${num.format(value)} out of \${max}\`;

function Stars({
  variant: _variant,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  max: maxProp = 5,
  readOnly,
  disabled,
  size = "md",
  allowClear = true,
  getValueLabel = outOf,
  name,
  className,
  ...rest
}: StarRatingProps) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
  const [hover, setHover] = useState<number | null>(null);
  const [burst, setBurst] = useState({ upTo: 0, n: 0 });
  const max = Math.min(50, Math.max(1, Math.floor(Number(maxProp) || 5)));
  const items = Array.from({ length: max }, (_, i) => i + 1);
  const cls = ["ui-rtgc", className].filter(Boolean).join(" ");
  const sz = size === "sm" || size === "lg" ? size : "md";

  if (readOnly) {
    const v = typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : null;
    const shown = v == null ? 0 : Math.round(v * 2) / 2;
    return (
      <div {...rest} role="img" aria-label={rest["aria-label"] ?? (v == null ? "No rating" : getValueLabel(v, max))} className={cls} data-size={sz} data-readonly="">
        {items.map((i) => (
          <span key={i} className="ui-rtgc__star">
            <StarGlyph fill={Math.min(1, Math.max(0, shown - (i - 1)))} />
          </span>
        ))}
      </div>
    );
  }

  const chosen = typeof value === "number" ? Math.min(max, Math.max(1, Math.round(value))) : null;
  const shown = hover ?? chosen ?? 0;
  const choose = (i: number | null) => {
    setValue(i);
    if (i != null) setBurst((b) => ({ upTo: i, n: b.n + 1 }));
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === "Delete" || e.key === "Backspace") && allowClear) {
      e.preventDefault();
      choose(null);
      return;
    }
    const back = getComputedStyle(e.currentTarget).direction === "rtl";
    const now = chosen ?? 0;
    const to =
      e.key === "Home" ? 1 : e.key === "End" ? max : e.key === "ArrowUp" || e.key === (back ? "ArrowLeft" : "ArrowRight") ? now + 1 : e.key === "ArrowDown" || e.key === (back ? "ArrowRight" : "ArrowLeft") ? now - 1 : null;
    if (to == null) return;
    e.preventDefault();
    const next = Math.min(max, Math.max(1, to));
    setHover(null);
    choose(next);
    (e.currentTarget.parentElement?.children[next - 1] as HTMLElement | undefined)?.focus();
  };

  return (
    <div
      {...rest}
      role="radiogroup"
      aria-label={rest["aria-label"] ?? (rest["aria-labelledby"] ? undefined : "Rating")}
      aria-disabled={disabled || undefined}
      className={cls}
      data-size={sz}
      data-disabled={disabled || undefined}
      onPointerLeave={(e) => {
        setHover(null);
        rest.onPointerLeave?.(e);
      }}
    >
      {items.map((i) => {
        const pop = burst.n > 0 && i <= burst.upTo && i <= (chosen ?? 0);
        return (
          <button
            key={i}
            type="button"
            role="radio"
            className="ui-rtgc__star"
            aria-checked={chosen === i}
            aria-label={getValueLabel(i, max)}
            tabIndex={i === (chosen ?? 1) ? 0 : -1}
            disabled={disabled}
            data-hover={hover === i || undefined}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(i);
            }}
            onClick={() => choose(chosen === i && allowClear ? null : i)}
            onKeyDown={onKeyDown}
          >
            <StarGlyph key={pop ? \`pop-\${burst.n}\` : "rest"} fill={i <= shown ? 1 : 0} pop={pop} delay={(i - 1) * 40} preview={hover != null} />
          </button>
        );
      })}
      {name && <input type="hidden" name={name} value={chosen ?? ""} />}
    </div>
  );
}

/* Star: Hugeicons Free (MIT, © Hugeicons, hugeicons.com) – drawn solid, a second copy clipped on top for the fill */
const STAR =
  "M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";

function StarGlyph({ fill, pop, delay = 0, preview }: { fill: number; pop?: boolean; delay?: number; preview?: boolean }) {
  return (
    <span
      className="ui-rtgc__glyph"
      data-pop={pop || undefined}
      data-preview={preview || undefined}
      style={{ "--ui-rtgc-f": fill, animationDelay: \`\${delay}ms\` } as CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="ui-rtgc__empty" focusable="false">
        <path d={STAR} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {fill > 0 && (
        <svg viewBox="0 0 24 24" className="ui-rtgc__fill" focusable="false">
          <path d={STAR} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/* ---------- Thumbs ---------- */

function Thumbs({
  variant: _variant,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  labels,
  readOnly,
  disabled,
  size = "md",
  allowClear = true,
  name,
  className,
  ...rest
}: ThumbsRatingProps) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
  const [burst, setBurst] = useState(0);
  const cls = ["ui-rtgc", "ui-rtgc--thumbs", className].filter(Boolean).join(" ");
  const sz = size === "sm" || size === "lg" ? size : "md";
  const names = { up: labels?.up ?? "Good response", down: labels?.down ?? "Bad response" };
  const chosen = value === "up" || value === "down" ? value : null;
  const choose = (v: "up" | "down" | null) => {
    setValue(v);
    if (v) setBurst((n) => n + 1);
  };

  if (readOnly) {
    return (
      <div {...rest} role="img" aria-label={rest["aria-label"] ?? (chosen ? \`Rated: \${names[chosen]}\` : "Not rated")} className={cls} data-size={sz} data-readonly="">
        {(["up", "down"] as const).map((k) => (
          <span key={k} className="ui-rtgc__thumb" data-on={chosen === k || undefined}>
            <ThumbGlyph down={k === "down"} solid={chosen === k} />
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      {...rest}
      role="radiogroup"
      aria-label={rest["aria-label"] ?? (rest["aria-labelledby"] ? undefined : "Rate this response")}
      aria-disabled={disabled || undefined}
      className={cls}
      data-size={sz}
      data-disabled={disabled || undefined}
    >
      {(["up", "down"] as const).map((k) => (
        <button
          key={k}
          type="button"
          role="radio"
          className="ui-rtgc__thumb"
          aria-checked={chosen === k}
          aria-label={names[k]}
          title={names[k]}
          tabIndex={k === (chosen ?? "up") ? 0 : -1}
          disabled={disabled}
          data-on={chosen === k || undefined}
          onClick={() => choose(chosen === k && allowClear ? null : k)}
          onKeyDown={(e) => {
            if ((e.key === "Delete" || e.key === "Backspace") && allowClear) {
              e.preventDefault();
              choose(null);
              return;
            }
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            const other = e.key === "Home" ? "up" : e.key === "End" ? "down" : k === "up" ? "down" : "up";
            choose(other);
            (e.currentTarget.parentElement?.children[other === "up" ? 0 : 1] as HTMLElement | undefined)?.focus();
          }}
        >
          <ThumbGlyph key={chosen === k ? \`pop-\${burst}\` : "rest"} down={k === "down"} solid={chosen === k} pop={chosen === k && burst > 0} />
        </button>
      ))}
      {name && <input type="hidden" name={name} value={chosen ?? ""} />}
    </div>
  );
}

/* Thumbs up / down: Hugeicons Free (MIT, © Hugeicons, hugeicons.com) – rounded 1.5px strokes, filled when chosen */
const THUMB_UP = [
  "M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z",
  "M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z",
];
const THUMB_DOWN = [
  "M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z",
  "M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z",
];

function ThumbGlyph({ down, solid, pop }: { down?: boolean; solid?: boolean; pop?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="ui-rtgc__icon" data-down={down || undefined} data-pop={pop || undefined} focusable="false" aria-hidden="true">
      {(down ? THUMB_DOWN : THUMB_UP).map((d, i) => (
        <path key={i} d={d} fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/* ---------- Helpers ---------- */

function useControllable<T>(value: T | undefined, initial: T, onChange?: (v: T) => void) {
  const [own, setOwn] = useState(initial);
  const controlled = value !== undefined;
  const set = (v: T) => {
    if (!controlled) setOwn(v);
    onChange?.(v);
  };
  return [controlled ? value : own, set] as const;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-rtgc (see Theming in the docs) */
.ui-rtgc {
  --ui-rtgc-star: #e8b000;
  --ui-rtgc-empty: rgba(0, 0, 0, 0.1);
  --ui-rtgc-empty-hover: rgba(0, 0, 0, 0.16);
  --ui-rtgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-rtgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-rtgc-wash: rgba(0, 0, 0, 0.04);
  --ui-rtgc-wash-on: rgba(0, 0, 0, 0.06);
  --ui-rtgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rtgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A star's size, the space around it (its hit area) and a thumb button's size */
  --s: 18px;
  --pad: 3px;
  --b: 28px;
  --i: 16px;

  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  flex-wrap: wrap;
  vertical-align: middle;
  -webkit-tap-highlight-color: transparent;
}
.ui-rtgc[data-size="sm"] { --s: 14px; --pad: 2px; --b: 24px; --i: 14px; gap: 1px; }
.ui-rtgc[data-size="lg"] { --s: 24px; --pad: 3px; --b: 32px; --i: 18px; }
.ui-rtgc[data-readonly] { gap: 2px; }
.ui-rtgc[data-readonly][data-size="sm"] { gap: 1px; }
.ui-rtgc[data-disabled] { opacity: 0.5; }

/* A star: its button is the glyph plus a little room, so the hit area is bigger than the star */
.ui-rtgc__star {
  display: grid;
  flex: none;
  place-items: center;
  margin: 0;
  padding: var(--pad);
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.ui-rtgc[data-readonly] .ui-rtgc__star { padding: 0; cursor: default; }
.ui-rtgc__star:disabled { cursor: not-allowed; }
.ui-rtgc__star:focus-visible { outline: 2px solid var(--ui-rtgc-focus); outline-offset: 2px; }

.ui-rtgc__glyph { position: relative; display: block; width: var(--s); height: var(--s); transition: transform 160ms var(--ui-rtgc-ease); }
.ui-rtgc__glyph svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; }
.ui-rtgc__empty { color: var(--ui-rtgc-empty); transition: color 140ms ease; }
/* The fill is a second star on top, clipped from the start side – whole, or half for a read-only 4.5 */
.ui-rtgc__fill { color: var(--ui-rtgc-star); clip-path: inset(0 calc((1 - var(--ui-rtgc-f)) * 100%) 0 0); }
.ui-rtgc:dir(rtl) .ui-rtgc__fill { clip-path: inset(0 0 0 calc((1 - var(--ui-rtgc-f)) * 100%)); }
.ui-rtgc__star:not(:disabled):hover .ui-rtgc__empty { color: var(--ui-rtgc-empty-hover); }
.ui-rtgc__star[data-hover] .ui-rtgc__glyph { transform: scale(1.12); }
.ui-rtgc__star:not(:disabled):active .ui-rtgc__glyph { transform: scale(0.9); }
/* A choice: the stars up to it pop one after the other */
.ui-rtgc__glyph[data-pop] { animation: ui-rtgc-pop 420ms var(--ui-rtgc-ease) both; }

/* Thumbs: two quiet icon buttons; the chosen one fills in ink and sits on a soft wash */
.ui-rtgc__thumb {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--b);
  height: var(--b);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--ui-rtgc-icon);
  font: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-rtgc[data-readonly] .ui-rtgc__thumb { width: auto; height: auto; cursor: default; }
.ui-rtgc[data-readonly] .ui-rtgc__thumb:not([data-on]) { opacity: 0.45; }
.ui-rtgc__thumb:not(:disabled):hover { background: var(--ui-rtgc-wash); color: var(--ui-rtgc-ink); }
.ui-rtgc__thumb[data-on] { color: var(--ui-rtgc-ink); }
.ui-rtgc:not([data-readonly]) .ui-rtgc__thumb[data-on] { background: var(--ui-rtgc-wash-on); }
.ui-rtgc__thumb:disabled { cursor: not-allowed; }
.ui-rtgc__thumb:focus-visible { outline: 2px solid var(--ui-rtgc-focus); outline-offset: 2px; }
.ui-rtgc__icon { display: block; width: var(--i); height: var(--i); }
.ui-rtgc__icon[data-pop] { animation: ui-rtgc-thumb 460ms var(--ui-rtgc-ease); transform-origin: 30% 70%; }
.ui-rtgc__icon[data-pop][data-down] { animation-name: ui-rtgc-thumb-down; transform-origin: 30% 30%; }

@keyframes ui-rtgc-pop { 0% { transform: scale(0.6); } 55% { transform: scale(1.22); } 100% { transform: scale(1); } }
@keyframes ui-rtgc-thumb { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(-12deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes ui-rtgc-thumb-down { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(12deg); } 100% { transform: scale(1) rotate(0); } }

/* Touch screens: a hit area of at least 32px per star and 36px per thumb */
@media (pointer: coarse) {
  .ui-rtgc { --pad: 7px; --b: 36px; }
  .ui-rtgc[data-size="sm"] { --pad: 9px; --b: 32px; }
  .ui-rtgc[data-size="lg"] { --pad: 6px; --b: 40px; }
  .ui-rtgc:not([data-readonly]) { gap: 0; }
  .ui-rtgc__star[data-hover] .ui-rtgc__glyph { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rtgc__glyph, .ui-rtgc__empty, .ui-rtgc__thumb { transition: none; }
  .ui-rtgc__glyph[data-pop], .ui-rtgc__icon[data-pop] { animation: none; }
  .ui-rtgc__star[data-hover] .ui-rtgc__glyph, .ui-rtgc__star:active .ui-rtgc__glyph { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rtgc {
  --ui-rtgc-star: #f0bd1a;
  --ui-rtgc-empty: rgba(255, 255, 255, 0.14);
  --ui-rtgc-empty-hover: rgba(255, 255, 255, 0.22);
  --ui-rtgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-rtgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-rtgc-wash: rgba(255, 255, 255, 0.06);
  --ui-rtgc-wash-on: rgba(255, 255, 255, 0.09);
  --ui-rtgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useState, type ComponentPropsWithRef, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

/*
 * Rating – a single self-contained file.
 * Stars from 1 to 5 (or any max), or thumbs up and down for rating an AI answer. Hovering previews, a press sets it,
 * pressing the chosen one again clears it. It is a radio group: one tab stop, the arrows move and choose. Read-only
 * it shows halves too ("4.5 out of 5") and is read out as one picture. A choice fills with a short pop.
 * The styles are injected below, so no extra files are needed.
 */

type Base = Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange" | "children"> & {
  /** Only shows the value – no buttons, read out as one picture ("4.5 out of 5"); stars show halves */
  readOnly?: boolean;
  disabled?: boolean;
  /** Stars 16 · 20 · 26 px, thumbs 28 · 32 · 36 px buttons */
  size?: "sm" | "md" | "lg";
  /** Pressing the chosen one again (or Delete) clears it */
  allowClear?: boolean;
  /** Sends the value with a form ("" when nothing is chosen) */
  name?: string;
};

export type StarRatingProps = Base & {
  variant?: "stars";
  /** 1 to max, or null for none. Read-only it may be a fraction – shown to the nearest half */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  /** How many stars */
  max?: number;
  /** How a value is read out – "3 out of 5" by default */
  getValueLabel?: (value: number, max: number) => string;
};

export type ThumbsRatingProps = Base & {
  variant: "thumbs";
  value?: "up" | "down" | null;
  defaultValue?: "up" | "down" | null;
  onValueChange?: (value: "up" | "down" | null) => void;
  /** The two buttons' names – "Good response" and "Bad response" by default */
  labels?: { up?: string; down?: string };
};

export type RatingProps = StarRatingProps | ThumbsRatingProps;

export function Rating(props: RatingProps) {
  return (
    <>
      {/* React 19 hoists this into <head> once, no matter how many ratings render */}
      <style href="ui-rating" precedence="default">
        {css}
      </style>
      {props.variant === "thumbs" ? <Thumbs {...props} /> : <Stars {...props} />}
    </>
  );
}

/* ---------- Stars ---------- */

const num = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const outOf = (value: number, max: number) => \`\${num.format(value)} out of \${max}\`;

function Stars({
  variant: _variant,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  max: maxProp = 5,
  readOnly,
  disabled,
  size = "md",
  allowClear = true,
  getValueLabel = outOf,
  name,
  className,
  ...rest
}: StarRatingProps) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
  const [hover, setHover] = useState<number | null>(null);
  const [burst, setBurst] = useState({ upTo: 0, n: 0 });
  const max = Math.min(50, Math.max(1, Math.floor(Number(maxProp) || 5)));
  const items = Array.from({ length: max }, (_, i) => i + 1);
  const cls = ["ui-rtg", className].filter(Boolean).join(" ");
  const sz = size === "sm" || size === "lg" ? size : "md";

  if (readOnly) {
    const v = typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : null;
    const shown = v == null ? 0 : Math.round(v * 2) / 2;
    return (
      <div {...rest} role="img" aria-label={rest["aria-label"] ?? (v == null ? "No rating" : getValueLabel(v, max))} className={cls} data-size={sz} data-readonly="">
        {items.map((i) => (
          <span key={i} className="ui-rtg__star">
            <StarGlyph fill={Math.min(1, Math.max(0, shown - (i - 1)))} />
          </span>
        ))}
      </div>
    );
  }

  const chosen = typeof value === "number" ? Math.min(max, Math.max(1, Math.round(value))) : null;
  const shown = hover ?? chosen ?? 0;
  const choose = (i: number | null) => {
    setValue(i);
    if (i != null) setBurst((b) => ({ upTo: i, n: b.n + 1 }));
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === "Delete" || e.key === "Backspace") && allowClear) {
      e.preventDefault();
      choose(null);
      return;
    }
    const back = getComputedStyle(e.currentTarget).direction === "rtl";
    const now = chosen ?? 0;
    const to =
      e.key === "Home" ? 1 : e.key === "End" ? max : e.key === "ArrowUp" || e.key === (back ? "ArrowLeft" : "ArrowRight") ? now + 1 : e.key === "ArrowDown" || e.key === (back ? "ArrowRight" : "ArrowLeft") ? now - 1 : null;
    if (to == null) return;
    e.preventDefault();
    const next = Math.min(max, Math.max(1, to));
    setHover(null);
    choose(next);
    (e.currentTarget.parentElement?.children[next - 1] as HTMLElement | undefined)?.focus();
  };

  return (
    <div
      {...rest}
      role="radiogroup"
      aria-label={rest["aria-label"] ?? (rest["aria-labelledby"] ? undefined : "Rating")}
      aria-disabled={disabled || undefined}
      className={cls}
      data-size={sz}
      data-disabled={disabled || undefined}
      onPointerLeave={(e) => {
        setHover(null);
        rest.onPointerLeave?.(e);
      }}
    >
      {items.map((i) => {
        const pop = burst.n > 0 && i <= burst.upTo && i <= (chosen ?? 0);
        return (
          <button
            key={i}
            type="button"
            role="radio"
            className="ui-rtg__star"
            aria-checked={chosen === i}
            aria-label={getValueLabel(i, max)}
            tabIndex={i === (chosen ?? 1) ? 0 : -1}
            disabled={disabled}
            data-hover={hover === i || undefined}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(i);
            }}
            onClick={() => choose(chosen === i && allowClear ? null : i)}
            onKeyDown={onKeyDown}
          >
            <StarGlyph key={pop ? \`pop-\${burst.n}\` : "rest"} fill={i <= shown ? 1 : 0} pop={pop} delay={(i - 1) * 40} preview={hover != null} />
          </button>
        );
      })}
      {name && <input type="hidden" name={name} value={chosen ?? ""} />}
    </div>
  );
}

/* Star: Hugeicons Free (MIT, © Hugeicons, hugeicons.com) – drawn solid, a second copy clipped on top for the fill */
const STAR =
  "M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";

function StarGlyph({ fill, pop, delay = 0, preview }: { fill: number; pop?: boolean; delay?: number; preview?: boolean }) {
  return (
    <span
      className="ui-rtg__glyph"
      data-pop={pop || undefined}
      data-preview={preview || undefined}
      style={{ "--ui-rtg-f": fill, animationDelay: \`\${delay}ms\` } as CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="ui-rtg__empty" focusable="false">
        <path d={STAR} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {fill > 0 && (
        <svg viewBox="0 0 24 24" className="ui-rtg__fill" focusable="false">
          <path d={STAR} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/* ---------- Thumbs ---------- */

function Thumbs({
  variant: _variant,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  labels,
  readOnly,
  disabled,
  size = "md",
  allowClear = true,
  name,
  className,
  ...rest
}: ThumbsRatingProps) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
  const [burst, setBurst] = useState(0);
  const cls = ["ui-rtg", "ui-rtg--thumbs", className].filter(Boolean).join(" ");
  const sz = size === "sm" || size === "lg" ? size : "md";
  const names = { up: labels?.up ?? "Good response", down: labels?.down ?? "Bad response" };
  const chosen = value === "up" || value === "down" ? value : null;
  const choose = (v: "up" | "down" | null) => {
    setValue(v);
    if (v) setBurst((n) => n + 1);
  };

  if (readOnly) {
    return (
      <div {...rest} role="img" aria-label={rest["aria-label"] ?? (chosen ? \`Rated: \${names[chosen]}\` : "Not rated")} className={cls} data-size={sz} data-readonly="">
        {(["up", "down"] as const).map((k) => (
          <span key={k} className="ui-rtg__thumb" data-on={chosen === k || undefined}>
            <ThumbGlyph down={k === "down"} solid={chosen === k} />
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      {...rest}
      role="radiogroup"
      aria-label={rest["aria-label"] ?? (rest["aria-labelledby"] ? undefined : "Rate this response")}
      aria-disabled={disabled || undefined}
      className={cls}
      data-size={sz}
      data-disabled={disabled || undefined}
    >
      {(["up", "down"] as const).map((k) => (
        <button
          key={k}
          type="button"
          role="radio"
          className="ui-rtg__thumb"
          aria-checked={chosen === k}
          aria-label={names[k]}
          title={names[k]}
          tabIndex={k === (chosen ?? "up") ? 0 : -1}
          disabled={disabled}
          data-on={chosen === k || undefined}
          onClick={() => choose(chosen === k && allowClear ? null : k)}
          onKeyDown={(e) => {
            if ((e.key === "Delete" || e.key === "Backspace") && allowClear) {
              e.preventDefault();
              choose(null);
              return;
            }
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            const other = e.key === "Home" ? "up" : e.key === "End" ? "down" : k === "up" ? "down" : "up";
            choose(other);
            (e.currentTarget.parentElement?.children[other === "up" ? 0 : 1] as HTMLElement | undefined)?.focus();
          }}
        >
          <ThumbGlyph key={chosen === k ? \`pop-\${burst}\` : "rest"} down={k === "down"} solid={chosen === k} pop={chosen === k && burst > 0} />
        </button>
      ))}
      {name && <input type="hidden" name={name} value={chosen ?? ""} />}
    </div>
  );
}

/* Thumbs up / down: Hugeicons Free (MIT, © Hugeicons, hugeicons.com) – rounded 1.5px strokes, filled when chosen */
const THUMB_UP = [
  "M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z",
  "M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z",
];
const THUMB_DOWN = [
  "M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z",
  "M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z",
];

function ThumbGlyph({ down, solid, pop }: { down?: boolean; solid?: boolean; pop?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="ui-rtg__icon" data-down={down || undefined} data-pop={pop || undefined} focusable="false" aria-hidden="true">
      {(down ? THUMB_DOWN : THUMB_UP).map((d, i) => (
        <path key={i} d={d} fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/* ---------- Helpers ---------- */

function useControllable<T>(value: T | undefined, initial: T, onChange?: (v: T) => void) {
  const [own, setOwn] = useState(initial);
  const controlled = value !== undefined;
  const set = (v: T) => {
    if (!controlled) setOwn(v);
    onChange?.(v);
  };
  return [controlled ? value : own, set] as const;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-rtg (see Theming in the docs) */
.ui-rtg {
  --ui-rtg-star: #f5b000;
  --ui-rtg-empty: #e4e4e7;
  --ui-rtg-empty-hover: #d4d4d8;
  --ui-rtg-icon: var(--aui-muted, #8f8f8f);
  --ui-rtg-ink: var(--aui-ink, #171717);
  --ui-rtg-wash: #f4f4f5;
  --ui-rtg-wash-on: #ececee;
  --ui-rtg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rtg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A star's size, the space around it (its hit area) and a thumb button's size */
  --s: 20px;
  --pad: 3px;
  --b: 32px;
  --i: 18px;

  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  flex-wrap: wrap;
  vertical-align: middle;
  -webkit-tap-highlight-color: transparent;
}
.ui-rtg[data-size="sm"] { --s: 16px; --pad: 2px; --b: 28px; --i: 16px; gap: 1px; }
.ui-rtg[data-size="lg"] { --s: 26px; --pad: 3px; --b: 36px; --i: 20px; }
.ui-rtg[data-readonly] { gap: 2px; }
.ui-rtg[data-readonly][data-size="sm"] { gap: 1px; }
.ui-rtg[data-disabled] { opacity: 0.5; }

/* A star: its button is the glyph plus a little room, so the hit area is bigger than the star */
.ui-rtg__star {
  display: grid;
  flex: none;
  place-items: center;
  margin: 0;
  padding: var(--pad);
  border: 0;
  border-radius: 8px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.ui-rtg[data-readonly] .ui-rtg__star { padding: 0; cursor: default; }
.ui-rtg__star:disabled { cursor: not-allowed; }
.ui-rtg__star:focus-visible { outline: 2px solid var(--ui-rtg-focus); outline-offset: 2px; }

.ui-rtg__glyph { position: relative; display: block; width: var(--s); height: var(--s); transition: transform 160ms var(--ui-rtg-ease); }
.ui-rtg__glyph svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; }
.ui-rtg__empty { color: var(--ui-rtg-empty); transition: color 140ms ease; }
/* The fill is a second star on top, clipped from the start side – whole, or half for a read-only 4.5 */
.ui-rtg__fill { color: var(--ui-rtg-star); clip-path: inset(0 calc((1 - var(--ui-rtg-f)) * 100%) 0 0); }
.ui-rtg:dir(rtl) .ui-rtg__fill { clip-path: inset(0 0 0 calc((1 - var(--ui-rtg-f)) * 100%)); }
.ui-rtg__star:not(:disabled):hover .ui-rtg__empty { color: var(--ui-rtg-empty-hover); }
.ui-rtg__star[data-hover] .ui-rtg__glyph { transform: scale(1.12); }
.ui-rtg__star:not(:disabled):active .ui-rtg__glyph { transform: scale(0.9); }
/* A choice: the stars up to it pop one after the other */
.ui-rtg__glyph[data-pop] { animation: ui-rtg-pop 420ms var(--ui-rtg-ease) both; }

/* Thumbs: two icon buttons; the chosen one fills in ink and sits on a gray wash */
.ui-rtg__thumb {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--b);
  height: var(--b);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: none;
  color: var(--ui-rtg-icon);
  font: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-rtg[data-readonly] .ui-rtg__thumb { width: auto; height: auto; cursor: default; }
.ui-rtg[data-readonly] .ui-rtg__thumb:not([data-on]) { opacity: 0.45; }
.ui-rtg__thumb:not(:disabled):hover { background: var(--ui-rtg-wash); color: var(--ui-rtg-ink); }
.ui-rtg__thumb[data-on] { color: var(--ui-rtg-ink); }
.ui-rtg:not([data-readonly]) .ui-rtg__thumb[data-on] { background: var(--ui-rtg-wash-on); }
.ui-rtg__thumb:disabled { cursor: not-allowed; }
.ui-rtg__thumb:focus-visible { outline: 2px solid var(--ui-rtg-focus); outline-offset: 2px; }
.ui-rtg__icon { display: block; width: var(--i); height: var(--i); }
.ui-rtg__icon[data-pop] { animation: ui-rtg-thumb 460ms var(--ui-rtg-ease); transform-origin: 30% 70%; }
.ui-rtg__icon[data-pop][data-down] { animation-name: ui-rtg-thumb-down; transform-origin: 30% 30%; }

@keyframes ui-rtg-pop { 0% { transform: scale(0.6); } 55% { transform: scale(1.22); } 100% { transform: scale(1); } }
@keyframes ui-rtg-thumb { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(-12deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes ui-rtg-thumb-down { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(12deg); } 100% { transform: scale(1) rotate(0); } }

/* Touch screens: a hit area of at least 32px per star and 36px per thumb */
@media (pointer: coarse) {
  .ui-rtg { --pad: 6px; --b: 40px; }
  .ui-rtg[data-size="sm"] { --pad: 8px; --b: 36px; }
  .ui-rtg[data-size="lg"] { --pad: 5px; --b: 44px; }
  .ui-rtg:not([data-readonly]) { gap: 0; }
  .ui-rtg__star[data-hover] .ui-rtg__glyph { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rtg__glyph, .ui-rtg__empty, .ui-rtg__thumb { transition: none; }
  .ui-rtg__glyph[data-pop], .ui-rtg__icon[data-pop] { animation: none; }
  .ui-rtg__star[data-hover] .ui-rtg__glyph, .ui-rtg__star:active .ui-rtg__glyph { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rtg {
  --ui-rtg-star: #f0bd1a;
  --ui-rtg-empty: #2e2e33;
  --ui-rtg-empty-hover: #3a3a40;
  --ui-rtg-icon: var(--aui-muted, #8b8b92);
  --ui-rtg-ink: var(--aui-ink, #ededed);
  --ui-rtg-wash: #232326;
  --ui-rtg-wash-on: #2a2a2e;
  --ui-rtg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * Reaction Bar (clean style) – like, comment, repost and share as a row of quiet chips, in a single self-contained file.
 * Tapping an action marks the chip as yours with a light blue tint, its icon pops, and the count rolls in digit by
 * digit while the chip glides to its new width. The styles are injected below, so no extra files are needed.
 */

export type ReactionKey = "like" | "comment" | "repost" | "share";

export type ReactionState = { count: number; active?: boolean };

export type ReactionBarProps = {
  /** Starting counts and whether each action is already taken */
  reactions?: Partial<Record<ReactionKey, ReactionState>>;
  /** Called after an action was toggled, with its new state */
  onReact?: (key: ReactionKey, state: Required<ReactionState>) => void;
  /** Hide actions you don't need */
  actions?: ReactionKey[];
  className?: string;
};

const labels: Record<ReactionKey, [string, string]> = {
  like: ["Like", "likes"],
  comment: ["Comment", "comments"],
  repost: ["Repost", "reposts"],
  share: ["Share", "shares"],
};

/** 1234 → "1.2K", like social apps – rounded so 999,950 reads "1M", not "1000K" */
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const exact = new Intl.NumberFormat("en");
const short = (n: number) => (n >= 10_000 && n < 1_000_000 ? compact.format(Math.round(n / 1000) * 1000) : compact.format(n));
/** Counts are whole, never negative – NaN, Infinity and the like count as 0 */
const clean = (n: unknown) => (typeof n === "number" && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

export function ReactionBar({ reactions = {}, onReact, actions: actionsProp = ["like", "comment", "repost", "share"], className }: ReactionBarProps) {
  // Only known actions, each once
  const actions = (Array.isArray(actionsProp) ? actionsProp : []).filter((k, i, all) => k in labels && all.indexOf(k) === i);
  const [state, setState] = useState(() =>
    Object.fromEntries(
      (Object.keys(labels) as ReactionKey[]).map((k) => [k, { count: clean(reactions?.[k]?.count), active: reactions?.[k]?.active === true }]),
    ) as Record<ReactionKey, Required<ReactionState>>,
  );
  const [popped, setPopped] = useState<Record<string, number>>({});

  const toggle = (key: ReactionKey) => {
    const cur = state[key];
    const next = { active: !cur.active, count: Math.max(0, cur.count + (cur.active ? -1 : 1)) };
    setState((s) => ({ ...s, [key]: next }));
    // A new key restarts the pop animation on every tap
    setPopped((p) => ({ ...p, [key]: (p[key] ?? 0) + 1 }));
    onReact?.(key, next);
  };

  if (!actions.length) return null;

  return (
    <>
      <style href="ui-reaction-bar-clean" precedence="default">
        {css}
      </style>
      <div className={["ui-rbc", className].filter(Boolean).join(" ")} role="group" aria-label="Reactions">
        {actions.map((key) => {
          const { count, active } = state[key];
          const [verb, noun] = labels[key];
          return (
            <button
              key={key}
              type="button"
              className="ui-rbc__btn"
              data-kind={key}
              aria-pressed={active}
              aria-label={\`\${verb}\${count ? \`, \${exact.format(count)} \${count === 1 ? noun.slice(0, -1) : noun}\` : ""}\`}
              title={count >= 1000 ? \`\${exact.format(count)} \${noun}\` : undefined}
              onClick={() => toggle(key)}
            >
              <span className="ui-rbc__icon" key={popped[key] ?? 0} data-pop={popped[key] ? true : undefined}>
                {icons[key]}
              </span>
              <Count value={count} />
            </button>
          );
        })}
      </div>
    </>
  );
}

/** The count glides to its new width; each changed digit rolls in from below */
function Count({ value }: { value: number }) {
  const text = value > 0 ? short(value) : "";
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    o.style.width = \`\${i.offsetWidth}px\`;
    if (first.current) {
      first.current = false;
      requestAnimationFrame(() => o.setAttribute("data-smooth", ""));
    }
  }, [text]);

  return (
    <span className="ui-rbc__count" ref={outer} aria-hidden="true">
      <span className="ui-rbc__digits" ref={inner}>
        {text.split("").map((d, i) => (
          <span key={\`\${text.length - i}-\${d}\`} className="ui-rbc__digit">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------- Icons (stroke, rounded) ---------- */

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const icons: Record<ReactionKey, ReactNode> = {
  like: (
    <Svg>
      <path className="ui-rbc__fill" d="M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z" />
    </Svg>
  ),
  comment: (
    <Svg>
      <path className="ui-rbc__fill" d="M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z" />
    </Svg>
  ),
  repost: (
    <Svg>
      <path d="M16.5 3.5 19 6l-2.5 2.5" />
      <path d="M19 6H8a4 4 0 0 0-4 4v1" />
      <path d="M7.5 20.5 5 18l2.5-2.5" />
      <path d="M5 18h11a4 4 0 0 0 4-4v-1" />
    </Svg>
  ),
  share: (
    <Svg>
      <path d="M21 3 10.5 13.5" />
      <path d="M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z" />
    </Svg>
  ),
};

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-rbc {
  --ui-rbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-rbc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-rbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-rbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rbc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-rbc-accent: rgba(0, 96, 226, 0.765);
  --ui-rbc-mine: rgba(0, 96, 226, 0.05);
  --ui-rbc-mine-line: rgba(0, 96, 226, 0.35);
  --ui-rbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rbc-ease: cubic-bezier(0.85, 0, 0.15, 1);
  --ui-rbc-h: 28px;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  max-width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-rbc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-rbc *, .ui-rbc *::before, .ui-rbc *::after { box-sizing: border-box; }
:where(.ui-rbc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-rbc) svg { display: block; flex: none; }

/* A chip: the tab-chip look – inset hairline, radius 6. Without a count it is a square-ish icon chip */
.ui-rbc__btn {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  height: var(--ui-rbc-h);
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-rbc-line);
  color: var(--ui-rbc-text);
  transition: background-color 90ms ease, box-shadow 160ms ease, color 160ms ease;
  -webkit-tap-highlight-color: transparent;
}
.ui-rbc__btn:focus-visible { outline: 2px solid var(--ui-rbc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-rbc__btn:hover { background-color: var(--ui-rbc-wash); color: var(--ui-rbc-ink); }
  .ui-rbc__btn:hover .ui-rbc__icon { color: var(--ui-rbc-ink); }
}
/* Your own reaction: a minimal blue tint with a light blue hairline */
.ui-rbc__btn[aria-pressed="true"],
.ui-rbc__btn[aria-pressed="true"]:hover {
  background-color: var(--ui-rbc-mine);
  box-shadow: inset 0 0 0 0.5px var(--ui-rbc-mine-line);
  color: var(--ui-rbc-accent);
}

.ui-rbc__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; color: var(--ui-rbc-icon); transition: color 160ms ease; }
.ui-rbc__fill { fill: transparent; transition: fill 160ms ease; }
.ui-rbc__btn[aria-pressed="true"] .ui-rbc__icon { color: var(--ui-rbc-accent); }
.ui-rbc__btn[aria-pressed="true"] .ui-rbc__fill { fill: currentColor; }
/* Press pop: shrinks, springs past full size, settles */
.ui-rbc__icon[data-pop] { animation: ui-rbc-pop 320ms cubic-bezier(0.65, 0, 0.35, 1); }

/* Count: the width glides, digits roll */
.ui-rbc__count {
  display: inline-block;
  overflow: hidden;
  width: 0;
  height: 20px;
}
.ui-rbc__count[data-smooth] { transition: width 400ms var(--ui-rbc-ease); }
.ui-rbc__digits {
  display: inline-flex;
  padding: 0 2px 0 6px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-rbc__digits:empty { padding: 0; }
.ui-rbc__digit { display: inline-block; animation: ui-rbc-roll 400ms var(--ui-rbc-ease) both; }

@keyframes ui-rbc-pop {
  0% { transform: scale(1); }
  35% { transform: scale(0.75); }
  70% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
@keyframes ui-rbc-roll {
  from { opacity: 0; transform: translateY(70%); }
}

/* Touch screens: taller chips */
@media (hover: none) and (pointer: coarse) {
  .ui-rbc { --ui-rbc-h: 36px; gap: 6px; }
  .ui-rbc__btn { padding: 0 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-rbc__icon[data-pop], .ui-rbc__digit { animation: none; }
  .ui-rbc__count[data-smooth] { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rbc {
  --ui-rbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-rbc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-rbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-rbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rbc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-rbc-accent: var(--aui-blue, #4fb0fe);
  --ui-rbc-mine: rgba(77, 141, 255, 0.14);
  --ui-rbc-mine-line: rgba(77, 141, 255, 0.4);
  --ui-rbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * Reaction Bar – like, comment, repost and share in one pill, in a single self-contained file.
 * Tapping an action colors its icon with a small pop, and its count rolls in digit by digit while the pill
 * glides to its new width. The styles are injected below, so no extra files are needed.
 */

export type ReactionKey = "like" | "comment" | "repost" | "share";

export type ReactionState = { count: number; active?: boolean };

export type ReactionBarProps = {
  /** Starting counts and whether each action is already taken */
  reactions?: Partial<Record<ReactionKey, ReactionState>>;
  /** Called after an action was toggled, with its new state */
  onReact?: (key: ReactionKey, state: Required<ReactionState>) => void;
  /** Hide actions you don't need */
  actions?: ReactionKey[];
  className?: string;
};

const labels: Record<ReactionKey, [string, string]> = {
  like: ["Like", "likes"],
  comment: ["Comment", "comments"],
  repost: ["Repost", "reposts"],
  share: ["Share", "shares"],
};

/** 1234 → "1.2K", like social apps – rounded so 999,950 reads "1M", not "1000K" */
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const exact = new Intl.NumberFormat("en");
const short = (n: number) => (n >= 10_000 && n < 1_000_000 ? compact.format(Math.round(n / 1000) * 1000) : compact.format(n));
/** Counts are whole, never negative – NaN, Infinity and the like count as 0 */
const clean = (n: unknown) => (typeof n === "number" && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

export function ReactionBar({ reactions = {}, onReact, actions: actionsProp = ["like", "comment", "repost", "share"], className }: ReactionBarProps) {
  // Only known actions, each once
  const actions = (Array.isArray(actionsProp) ? actionsProp : []).filter((k, i, all) => k in labels && all.indexOf(k) === i);
  const [state, setState] = useState(() =>
    Object.fromEntries(
      (Object.keys(labels) as ReactionKey[]).map((k) => [k, { count: clean(reactions?.[k]?.count), active: reactions?.[k]?.active === true }]),
    ) as Record<ReactionKey, Required<ReactionState>>,
  );
  const [popped, setPopped] = useState<Record<string, number>>({});

  const toggle = (key: ReactionKey) => {
    const cur = state[key];
    const next = { active: !cur.active, count: Math.max(0, cur.count + (cur.active ? -1 : 1)) };
    setState((s) => ({ ...s, [key]: next }));
    // A new key restarts the pop animation on every tap
    setPopped((p) => ({ ...p, [key]: (p[key] ?? 0) + 1 }));
    onReact?.(key, next);
  };

  if (!actions.length) return null;

  return (
    <>
      <style href="ui-reaction-bar" precedence="default">
        {css}
      </style>
      <div className={["ui-rb", className].filter(Boolean).join(" ")} role="group" aria-label="Reactions">
        {actions.map((key) => {
          const { count, active } = state[key];
          const [verb, noun] = labels[key];
          return (
            <button
              key={key}
              type="button"
              className="ui-rb__btn"
              data-kind={key}
              aria-pressed={active}
              aria-label={\`\${verb}\${count ? \`, \${exact.format(count)} \${count === 1 ? noun.slice(0, -1) : noun}\` : ""}\`}
              title={count >= 1000 ? \`\${exact.format(count)} \${noun}\` : undefined}
              onClick={() => toggle(key)}
            >
              <span className="ui-rb__icon" key={popped[key] ?? 0} data-pop={popped[key] ? true : undefined}>
                {icons[key]}
              </span>
              <Count value={count} />
            </button>
          );
        })}
      </div>
    </>
  );
}

/** The count glides to its new width; each changed digit rolls in from below */
function Count({ value }: { value: number }) {
  const text = value > 0 ? short(value) : "";
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    o.style.width = \`\${i.offsetWidth}px\`;
    if (first.current) {
      first.current = false;
      requestAnimationFrame(() => o.setAttribute("data-smooth", ""));
    }
  }, [text]);

  return (
    <span className="ui-rb__count" ref={outer} aria-hidden="true">
      <span className="ui-rb__digits" ref={inner}>
        {text.split("").map((d, i) => (
          <span key={\`\${text.length - i}-\${d}\`} className="ui-rb__digit">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------- Icons (stroke, rounded) ---------- */

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const icons: Record<ReactionKey, ReactNode> = {
  like: (
    <Svg>
      <path className="ui-rb__fill" d="M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z" />
    </Svg>
  ),
  comment: (
    <Svg>
      <path className="ui-rb__fill" d="M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z" />
    </Svg>
  ),
  repost: (
    <Svg>
      <path d="M16.5 3.5 19 6l-2.5 2.5" />
      <path d="M19 6H8a4 4 0 0 0-4 4v1" />
      <path d="M7.5 20.5 5 18l2.5-2.5" />
      <path d="M5 18h11a4 4 0 0 0 4-4v-1" />
    </Svg>
  ),
  share: (
    <Svg>
      <path d="M21 3 10.5 13.5" />
      <path d="M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z" />
    </Svg>
  ),
};

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-rb {
  --ui-rb-ink: var(--aui-ink, #404040);
  --ui-rb-like: var(--aui-pink, #ee3e9e);
  --ui-rb-comment: var(--aui-blue, #4fb0fe);
  --ui-rb-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rb-repost: var(--aui-purple, #a651f0);
  --ui-rb-share: var(--aui-ink, #171717);
  --ui-rb-ease: cubic-bezier(0.85, 0, 0.15, 1);
  --ui-rb-soft: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
  max-width: 100%;
  padding: 4px 10px;
  /* Half its one-row height – a pill; if huge counts wrap it to a second row it stays a rounded card */
  border-radius: 25px;
  background: var(--aui-surface, #fff);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, #ececec), 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.03));
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}
.ui-rb *, .ui-rb *::before, .ui-rb *::after { box-sizing: border-box; }

.ui-rb__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 42px;
  height: 42px;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: inherit;
  color: var(--ui-rb-ink);
  cursor: pointer;
  transition: background-color 160ms ease;
  -webkit-tap-highlight-color: transparent;
}
.ui-rb__btn:hover { background: var(--aui-subtle, #f5f5f5); }
.ui-rb__btn:focus-visible { outline: 2px solid var(--ui-rb-focus); outline-offset: 2px; }
.ui-rb__btn[data-kind="like"] { --ui-rb-tone: var(--ui-rb-like); }
.ui-rb__btn[data-kind="comment"] { --ui-rb-tone: var(--ui-rb-comment); }
.ui-rb__btn[data-kind="repost"] { --ui-rb-tone: var(--ui-rb-repost); }
.ui-rb__btn[data-kind="share"] { --ui-rb-tone: var(--ui-rb-share); }

.ui-rb__icon { display: grid; place-items: center; flex: none; }
.ui-rb__icon svg { transition: color 200ms ease; }
.ui-rb__fill { fill: transparent; transition: fill 200ms ease; }
.ui-rb__btn[aria-pressed="true"] { color: var(--ui-rb-tone); }
.ui-rb__btn[aria-pressed="true"] .ui-rb__fill { fill: currentColor; }
/* Press pop: shrinks, springs past full size, settles */
.ui-rb__icon[data-pop] { animation: ui-rb-pop 320ms cubic-bezier(0.65, 0, 0.35, 1); }

/* Count: the width glides, digits roll */
.ui-rb__count {
  display: inline-block;
  overflow: hidden;
  width: 0;
  height: 20px;
}
.ui-rb__count[data-smooth] { transition: width 400ms var(--ui-rb-ease); }
.ui-rb__digits {
  display: inline-flex;
  padding-left: 6px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-rb__digits:empty { padding-left: 0; }
.ui-rb__digit { display: inline-block; animation: ui-rb-roll 400ms var(--ui-rb-ease) both; }

@keyframes ui-rb-pop {
  0% { transform: scale(1); }
  35% { transform: scale(0.75); }
  70% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
@keyframes ui-rb-roll {
  from { opacity: 0; transform: translateY(70%); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-rb__icon[data-pop], .ui-rb__digit { animation: none; }
  .ui-rb__count[data-smooth] { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rb {
  --ui-rb-ink: var(--aui-ink, #c4c4c4);
  --ui-rb-like: var(--aui-pink, #f06db5);
  --ui-rb-comment: var(--aui-blue, #4fb0fe);
  --ui-rb-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-rb-repost: var(--aui-purple, #b98af0);
  --ui-rb-share: var(--aui-ink, #ededed);
  background: var(--aui-surface, #232326);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.08)), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.35));
}
:where(.dark, [data-theme="dark"]) .ui-rb__btn:hover { background: var(--aui-subtle, rgba(255, 255, 255, 0.06)); }
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from "react";

/*
 * Resizable – a single self-contained file, clean style.
 * Panes side by side or stacked, with a hairline between them you can drag: a sidebar and a work area, a list and its
 * detail, an editor over its output. Sizes are in percent, so the layout fits any width; each pane can have a
 * smallest and a largest size, and a collapsible one snaps shut when dragged past half its minimum. The handle is a
 * real separator: arrow keys move it, Home and End go to the limits, Enter folds a pane away and back, a double-click
 * puts it back where it started.
 * The styles are injected below, so no extra files are needed.
 */

export type ResizablePanelGroupProps = ComponentPropsWithRef<"div"> & {
  /** horizontal: panes side by side · vertical: stacked */
  direction?: "horizontal" | "vertical";
  /** Called with every pane's size in % (in order) after the user resizes – store it to bring the layout back */
  onLayout?: (sizes: number[]) => void;
  /** How far an arrow key moves a handle, in % (Shift: 2 ×) */
  keyboardStep?: number;
};

export type ResizablePanelProps = ComponentPropsWithRef<"div"> & {
  /** The size it starts at, in % of the group; panes without one share what is left */
  defaultSize?: number;
  /** The smallest it gets, in % */
  minSize?: number;
  /** The largest it gets, in % */
  maxSize?: number;
  /** Snaps to collapsedSize when dragged past half its minimum – Enter on its handle folds it and brings it back */
  collapsible?: boolean;
  /** Its size when folded, in % – 0 hides it; a little more keeps an icon rail */
  collapsedSize?: number;
};

export type ResizableHandleProps = ComponentPropsWithRef<"div"> & {
  /** A small grip on the line, so it reads as draggable */
  withHandle?: boolean;
};

type Config = { min: number; max: number; collapsible: boolean; collapsed: number; initial?: number };
type Group = {
  direction: "horizontal" | "vertical";
  sizes: Record<string, number>;
  configs: Map<string, Config>;
  register: () => () => void;
  /** The panes' sizes in order, right now */
  read: () => number[];
  /** Changes the sizes around a handle – change gets them in order, the panes' limits and the index of the pane before it */
  resize: (handle: HTMLElement, change: (sizes: number[], cfg: Config[], at: number) => number[] | null, animate?: boolean) => void;
  dragging: (on: boolean) => void;
  step: number;
};

const Ctx = createContext<Group | null>(null);
const EPS = 0.01;
const PANEL = "data-rszc-panel";

/* ---------- Group ---------- */

export function ResizablePanelGroup({ direction = "horizontal", onLayout, keyboardStep = 5, className, style, children, ref, ...rest }: ResizablePanelGroupProps) {
  const el = useRef<HTMLDivElement | null>(null);
  const configs = useRef(new Map<string, Config>()).current;
  const [sizes, setSizes] = useState<Record<string, number>>({});
  const sizesRef = useRef(sizes);
  sizesRef.current = sizes;
  const [panes, setPanes] = useState(0);
  const layout = useRef(onLayout);
  layout.current = onLayout;
  const snap = useRef(0);

  /** The panes in the order they are on screen – only the group's own, not those of a group inside */
  const order = useCallback(() => (el.current ? [...el.current.children].filter((c) => c.hasAttribute(PANEL)).map((c) => c.getAttribute(PANEL)!) : []), []);

  // Every pane gets a size before paint: its defaultSize, or a share of what is left; then all of them add up to 100
  useLayoutEffect(() => {
    const ids = order();
    const cur = sizesRef.current;
    if (!ids.length) return;
    // Limits of panes that are gone
    for (const id of [...configs.keys()]) if (!ids.includes(id)) configs.delete(id);
    const known = ids.filter((id) => cur[id] != null || configs.get(id)?.initial != null);
    const given = known.reduce((s, id) => s + (cur[id] ?? configs.get(id)!.initial!), 0);
    const share = ids.length > known.length ? Math.max(0, 100 - given) / (ids.length - known.length) : 0;
    let next = ids.map((id) => cur[id] ?? configs.get(id)?.initial ?? share);
    const total = next.reduce((a, b) => a + b, 0) || 1;
    next = next.map((s) => (s * 100) / total);
    const same = ids.length === Object.keys(cur).length && ids.every((id, i) => Math.abs((cur[id] ?? -1) - next[i]) < EPS);
    if (!same) setSizes(Object.fromEntries(ids.map((id, i) => [id, next[i]])));
  }, [panes, order, configs]);

  // A pane coming or going: the sizes are worked out again (one that's gone hands its share to the others)
  const register = useCallback(() => {
    setPanes((n) => n + 1);
    return () => setPanes((n) => n + 1);
  }, []);

  const group = useMemo<Group>(
    () => ({
      direction,
      sizes,
      configs,
      step: keyboardStep,
      register,
      read: () => order().map((id) => sizesRef.current[id] ?? 0),
      dragging: (on) => el.current?.toggleAttribute("data-resizing", on),
      resize: (handle, change, animate) => {
        const ids = order();
        const before = prevPanel(handle);
        const at = before ? ids.indexOf(before) : -1;
        if (at < 0 || at >= ids.length - 1) return;
        const cur = ids.map((id) => sizesRef.current[id] ?? 0);
        const next = change(cur, ids.map((id) => configs.get(id) ?? { min: 0, max: 100, collapsible: false, collapsed: 0 }), at);
        if (!next || next.every((s, i) => Math.abs(s - cur[i]) < EPS)) return;
        // Keys, Enter and double-click glide; a drag follows the pointer exactly
        const g = el.current;
        if (g && animate) {
          g.setAttribute("data-snap", "");
          window.clearTimeout(snap.current);
          snap.current = window.setTimeout(() => g.removeAttribute("data-snap"), 240);
        }
        const out = Object.fromEntries(ids.map((id, i) => [id, next[i]]));
        sizesRef.current = out;
        setSizes(out);
        layout.current?.(next.map((s) => Math.round(s * 100) / 100));
      },
    }),
    [direction, sizes, configs, keyboardStep, register, order],
  );

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      el.current = node;
      assign(ref, node);
    },
    [ref],
  );

  return (
    <Ctx.Provider value={group}>
      {/* React 19 hoists this into <head> once, no matter how many groups render */}
      <style href="ui-resizable-clean" precedence="default">
        {css}
      </style>
      <div ref={setRef} className={["ui-rszc", className].filter(Boolean).join(" ")} data-direction={direction} style={style} {...rest}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

/* ---------- Panel ---------- */

export function ResizablePanel({ defaultSize, minSize = 0, maxSize = 100, collapsible = false, collapsedSize = 0, id, className, style, children, ...rest }: ResizablePanelProps) {
  const group = useContext(Ctx);
  const auto = useId();
  const key = id ?? auto;
  const min = clamp(minSize, 0, 100);
  // Written during render, so the group reads this render's limits on the next drag
  group?.configs.set(key, { min, max: clamp(maxSize, min, 100), collapsible, collapsed: clamp(collapsedSize, 0, min), initial: defaultSize });

  useLayoutEffect(() => {
    if (!group) return;
    return group.register();
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const size = group?.sizes[key] ?? defaultSize;
  const cfg = group?.configs.get(key);
  const folded = !!cfg?.collapsible && size != null && size <= cfg.collapsed + EPS;
  // Folded all the way: out of the Tab order and away from screen readers too
  const hidden = folded && size! <= EPS;

  return (
    <div
      id={key}
      className={["ui-rszc__panel", className].filter(Boolean).join(" ")}
      {...{ [PANEL]: key }}
      data-collapsed={folded ? "" : undefined}
      inert={hidden || undefined}
      style={{ flex: \`\${size ?? 1} 1 0px\`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ---------- Handle ---------- */

export function ResizableHandle({ withHandle = false, className, "aria-label": ariaLabel, ...rest }: ResizableHandleProps) {
  const group = useContext(Ctx);
  const self = useRef<HTMLDivElement | null>(null);
  const start = useRef<{ pos: number; px: number; sizes: number[]; sign: number } | null>(null);
  // Sizes to come back to after Enter folded a pane, by pane id
  const restore = useRef<Record<string, number>>({});
  const [near, setNear] = useState<{ before?: string; after?: string }>({});
  const [active, setActive] = useState(false);
  const horizontal = (group?.direction ?? "horizontal") === "horizontal";

  // Which panes it sits between – read from the page, so conditional panes are fine
  useLayoutEffect(() => {
    const el = self.current;
    if (!el) return;
    const before = prevPanel(el) ?? undefined;
    const after = nextPanel(el) ?? undefined;
    if (before !== near.before || after !== near.after) setNear({ before, after });
  });

  if (!group) return null;
  const cfg = near.before ? group.configs.get(near.before) : undefined;
  const now = near.before ? group.sizes[near.before] : undefined;

  const rtl = () => horizontal && !!self.current && getComputedStyle(self.current).direction === "rtl";

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = self.current;
    const g = el?.parentElement;
    if (e.button !== 0 || !el || !g) return;
    e.preventDefault();
    el.focus({ preventScroll: true });
    // The panes' own pixels (without the handles), corrected for a zoomed or scaled card
    const rect = g.getBoundingClientRect();
    const scale = horizontal ? rect.width / (g.offsetWidth || 1) : rect.height / (g.offsetHeight || 1);
    const px = [...g.children].filter((c) => c.hasAttribute(PANEL)).reduce((s, c) => s + (horizontal ? (c as HTMLElement).offsetWidth : (c as HTMLElement).offsetHeight), 0) * (scale || 1);
    start.current = { pos: horizontal ? e.clientX : e.clientY, px: Math.max(1, px), sizes: group.read(), sign: rtl() ? -1 : 1 };
    el.setPointerCapture(e.pointerId);
    setActive(true);
    group.dragging(true);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = start.current;
    if (!s || !self.current || !s.sizes.length) return;
    const delta = (((horizontal ? e.clientX : e.clientY) - s.pos) / s.px) * 100 * s.sign;
    group.resize(self.current, (_, cfg, at) => shift(s.sizes, cfg, at, delta));
  };
  const up = () => {
    if (!start.current) return;
    start.current = null;
    setActive(false);
    group.dragging(false);
  };

  /** Folds the collapsible pane next to it, or brings it back to where it was */
  const toggle = () => {
    const el = self.current;
    if (!el) return;
    group.resize(
      el,
      (sizes, cfg, at) => {
        // The pane before the handle first, else the one after it
        const side = cfg[at].collapsible ? at : cfg[at + 1].collapsible ? at + 1 : -1;
        if (side < 0) return null;
        const c = cfg[side];
        const id = side === at ? near.before : near.after;
        const sign = side === at ? 1 : -1;
        if (sizes[side] <= c.collapsed + EPS) {
          const back = clamp(restore.current[id ?? ""] ?? c.initial ?? c.min, c.min, c.max);
          return shift(sizes, cfg, at, (back - sizes[side]) * sign, true);
        }
        if (id) restore.current[id] = sizes[side];
        return shift(sizes, cfg, at, (c.collapsed - sizes[side]) * sign);
      },
      true,
    );
  };

  const key = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const el = self.current;
    if (!el) return;
    const step = group.step * (e.shiftKey ? 2 : 1);
    const back = horizontal ? (rtl() ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
    const fwd = horizontal ? (rtl() ? "ArrowLeft" : "ArrowRight") : "ArrowDown";
    if (e.key === back || e.key === fwd) {
      e.preventDefault();
      group.resize(el, (sizes, cfg, at) => shift(sizes, cfg, at, e.key === fwd ? step : -step, true), true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      group.resize(el, (sizes, cfg, at) => shift(sizes, cfg, at, (e.key === "Home" ? cfg[at].min : cfg[at].max) - sizes[at], true), true);
    } else if (e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };

  // Back to where it started: the pane before it at its defaultSize
  const reset = () => {
    const el = self.current;
    if (!el) return;
    group.resize(el, (sizes, cfg, at) => (cfg[at].initial == null ? null : shift(sizes, cfg, at, cfg[at].initial - sizes[at], true)), true);
  };

  return (
    <div
      ref={self}
      className={["ui-rszc__handle", className].filter(Boolean).join(" ")}
      role="separator"
      tabIndex={0}
      // Panes side by side are split by an upright line
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-label={ariaLabel ?? "Resize"}
      aria-controls={near.before}
      aria-valuenow={now != null ? Math.round(now) : undefined}
      aria-valuemin={cfg ? Math.round(cfg.collapsible ? cfg.collapsed : cfg.min) : 0}
      aria-valuemax={cfg ? Math.round(cfg.max) : 100}
      data-dragging={active || undefined}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      onDoubleClick={reset}
      onKeyDown={key}
      {...rest}
    >
      {withHandle && <span className="ui-rszc__grip" aria-hidden="true" />}
    </div>
  );
}

/* ---------- Helpers ---------- */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The pane right before / after a handle, by its id */
function prevPanel(el: Element) {
  let n = el.previousElementSibling;
  while (n && !n.hasAttribute(PANEL)) n = n.previousElementSibling;
  return n?.getAttribute(PANEL) ?? null;
}
function nextPanel(el: Element) {
  let n = el.nextElementSibling;
  while (n && !n.hasAttribute(PANEL)) n = n.nextElementSibling;
  return n?.getAttribute(PANEL) ?? null;
}

/**
 * Moves the handle after pane \`at\` by \`delta\` % (positive: toward the end). The pane on the side it moves away from
 * grows up to its max; the panes on the other side give way in turn, each down to its min – the one next to the
 * handle snaps shut when it is collapsible and pushed past half its min. A folded pane opens straight to its min once
 * it is pulled past half of it (by the keyboard at once).
 */
function shift(start: number[], cfg: Config[], at: number, delta: number, keyboard = false): number[] {
  const next = start.slice();
  if (Math.abs(delta) < EPS) return next;
  const grow = delta > 0 ? at : at + 1;
  const order: number[] = [];
  if (delta > 0) for (let i = at + 1; i < start.length; i++) order.push(i);
  else for (let i = at; i >= 0; i--) order.push(i);
  const g = cfg[grow];
  let want = Math.abs(delta);
  const opening = g.collapsible && start[grow] <= g.collapsed + EPS && g.min > g.collapsed;
  if (opening) {
    if (!keyboard && want < (g.min - g.collapsed) / 2) return next;
    want = Math.max(want, g.min - g.collapsed);
  }
  want = Math.min(want, g.max - start[grow]);
  if (want <= EPS) return next;
  let taken = 0;
  for (const i of order) {
    const c = cfg[i];
    const need = want - taken;
    if (need <= EPS) break;
    const room = Math.max(0, start[i] - c.min);
    const open = !(c.collapsible && start[i] <= c.collapsed + EPS);
    // Next to the handle and pushed well past its min: it folds and hands over all of its room at once
    if (i === order[0] && c.collapsible && open && need > room + (c.min - c.collapsed) / 2 && start[grow] + (start[i] - c.collapsed) <= g.max + EPS) {
      taken += start[i] - c.collapsed;
      next[i] = c.collapsed;
      break;
    }
    if (!open) continue;
    const take = Math.min(room, need);
    next[i] = start[i] - take;
    taken += take;
  }
  // A folded pane opens to at least its min, or not at all
  if (opening && taken < g.min - g.collapsed - EPS) return start.slice();
  next[grow] = start[grow] + taken;
  return next;
}

/** Hands an element to a ref of yours, a function or an object */
function assign<T>(ref: Ref<T> | undefined, el: T | null) {
  if (typeof ref === "function") ref(el);
  else if (ref) (ref as { current: T | null }).current = el;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors as variables – override them on .ui-rszc (see Theming in the docs) */
.ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rszc-line-active: rgba(0, 0, 0, 0.22);
  --ui-rszc-grip: var(--aui-surface, #ffffff);
  --ui-rszc-grip-edge: rgba(0, 0, 0, 0.1);
  --ui-rszc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rszc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rszc[data-direction="vertical"] { flex-direction: column; }
.ui-rszc *, .ui-rszc *::before, .ui-rszc *::after { box-sizing: border-box; }
.ui-rszc[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rszc[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rszc[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rszc[data-resizing] > .ui-rszc__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rszc__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rszc[data-snap] > .ui-rszc__panel { transition: flex-grow 220ms var(--ui-rszc-ease); }

/* The handle: a 0.5px hairline in the layout, a 12px grab strip over it */
.ui-rszc__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rszc-line);
  transition: border-color 150ms ease;
}
/* A border, so it stays one crisp device pixel on any screen */
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle { width: 0; border-inline-start-width: 0.5px; cursor: col-resize; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle { height: 0; border-top-width: 0.5px; cursor: row-resize; }
.ui-rszc__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rszc__handle:hover { border-color: var(--ui-rszc-line-active); transition-delay: 120ms; }
.ui-rszc__handle[data-dragging], .ui-rszc__handle:focus-visible { border-color: var(--ui-rszc-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rszc__handle:focus-visible::after { outline: 2px solid var(--ui-rszc-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line */
.ui-rszc__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rszc-grip);
  box-shadow: 0 0 0 0.5px var(--ui-rszc-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 6px; height: 24px; }
.ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 24px; height: 6px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { left: -12px; right: -12px; }
  .ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { top: -12px; bottom: -12px; }
  .ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 8px; height: 32px; }
  .ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 32px; height: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rszc[data-snap] > .ui-rszc__panel { transition: none; }
  .ui-rszc__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rszc__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rszc-line-active: rgba(255, 255, 255, 0.3);
  --ui-rszc-grip: var(--aui-surface, #1f1f22);
  --ui-rszc-grip-edge: rgba(255, 255, 255, 0.16);
  --ui-rszc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("j",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from "react";

/*
 * Resizable – a single self-contained file, classic style.
 * Panes side by side or stacked, with a hairline between them you can drag: a sidebar and a work area, a list and its
 * detail, an editor over its output. Sizes are in percent, so the layout fits any width; each pane can have a
 * smallest and a largest size, and a collapsible one snaps shut when dragged past half its minimum. The handle is a
 * real separator: arrow keys move it, Home and End go to the limits, Enter folds a pane away and back, a double-click
 * puts it back where it started.
 * The styles are injected below, so no extra files are needed.
 */

export type ResizablePanelGroupProps = ComponentPropsWithRef<"div"> & {
  /** horizontal: panes side by side · vertical: stacked */
  direction?: "horizontal" | "vertical";
  /** Called with every pane's size in % (in order) after the user resizes – store it to bring the layout back */
  onLayout?: (sizes: number[]) => void;
  /** How far an arrow key moves a handle, in % (Shift: 2 ×) */
  keyboardStep?: number;
};

export type ResizablePanelProps = ComponentPropsWithRef<"div"> & {
  /** The size it starts at, in % of the group; panes without one share what is left */
  defaultSize?: number;
  /** The smallest it gets, in % */
  minSize?: number;
  /** The largest it gets, in % */
  maxSize?: number;
  /** Snaps to collapsedSize when dragged past half its minimum – Enter on its handle folds it and brings it back */
  collapsible?: boolean;
  /** Its size when folded, in % – 0 hides it; a little more keeps an icon rail */
  collapsedSize?: number;
};

export type ResizableHandleProps = ComponentPropsWithRef<"div"> & {
  /** A small grip on the line, so it reads as draggable */
  withHandle?: boolean;
};

type Config = { min: number; max: number; collapsible: boolean; collapsed: number; initial?: number };
type Group = {
  direction: "horizontal" | "vertical";
  sizes: Record<string, number>;
  configs: Map<string, Config>;
  register: () => () => void;
  /** The panes' sizes in order, right now */
  read: () => number[];
  /** Changes the sizes around a handle – change gets them in order, the panes' limits and the index of the pane before it */
  resize: (handle: HTMLElement, change: (sizes: number[], cfg: Config[], at: number) => number[] | null, animate?: boolean) => void;
  dragging: (on: boolean) => void;
  step: number;
};

const Ctx = createContext<Group | null>(null);
const EPS = 0.01;
const PANEL = "data-rsz-panel";

/* ---------- Group ---------- */

export function ResizablePanelGroup({ direction = "horizontal", onLayout, keyboardStep = 5, className, style, children, ref, ...rest }: ResizablePanelGroupProps) {
  const el = useRef<HTMLDivElement | null>(null);
  const configs = useRef(new Map<string, Config>()).current;
  const [sizes, setSizes] = useState<Record<string, number>>({});
  const sizesRef = useRef(sizes);
  sizesRef.current = sizes;
  const [panes, setPanes] = useState(0);
  const layout = useRef(onLayout);
  layout.current = onLayout;
  const snap = useRef(0);

  /** The panes in the order they are on screen – only the group's own, not those of a group inside */
  const order = useCallback(() => (el.current ? [...el.current.children].filter((c) => c.hasAttribute(PANEL)).map((c) => c.getAttribute(PANEL)!) : []), []);

  // Every pane gets a size before paint: its defaultSize, or a share of what is left; then all of them add up to 100
  useLayoutEffect(() => {
    const ids = order();
    const cur = sizesRef.current;
    if (!ids.length) return;
    // Limits of panes that are gone
    for (const id of [...configs.keys()]) if (!ids.includes(id)) configs.delete(id);
    const known = ids.filter((id) => cur[id] != null || configs.get(id)?.initial != null);
    const given = known.reduce((s, id) => s + (cur[id] ?? configs.get(id)!.initial!), 0);
    const share = ids.length > known.length ? Math.max(0, 100 - given) / (ids.length - known.length) : 0;
    let next = ids.map((id) => cur[id] ?? configs.get(id)?.initial ?? share);
    const total = next.reduce((a, b) => a + b, 0) || 1;
    next = next.map((s) => (s * 100) / total);
    const same = ids.length === Object.keys(cur).length && ids.every((id, i) => Math.abs((cur[id] ?? -1) - next[i]) < EPS);
    if (!same) setSizes(Object.fromEntries(ids.map((id, i) => [id, next[i]])));
  }, [panes, order, configs]);

  // A pane coming or going: the sizes are worked out again (one that's gone hands its share to the others)
  const register = useCallback(() => {
    setPanes((n) => n + 1);
    return () => setPanes((n) => n + 1);
  }, []);

  const group = useMemo<Group>(
    () => ({
      direction,
      sizes,
      configs,
      step: keyboardStep,
      register,
      read: () => order().map((id) => sizesRef.current[id] ?? 0),
      dragging: (on) => el.current?.toggleAttribute("data-resizing", on),
      resize: (handle, change, animate) => {
        const ids = order();
        const before = prevPanel(handle);
        const at = before ? ids.indexOf(before) : -1;
        if (at < 0 || at >= ids.length - 1) return;
        const cur = ids.map((id) => sizesRef.current[id] ?? 0);
        const next = change(cur, ids.map((id) => configs.get(id) ?? { min: 0, max: 100, collapsible: false, collapsed: 0 }), at);
        if (!next || next.every((s, i) => Math.abs(s - cur[i]) < EPS)) return;
        // Keys, Enter and double-click glide; a drag follows the pointer exactly
        const g = el.current;
        if (g && animate) {
          g.setAttribute("data-snap", "");
          window.clearTimeout(snap.current);
          snap.current = window.setTimeout(() => g.removeAttribute("data-snap"), 240);
        }
        const out = Object.fromEntries(ids.map((id, i) => [id, next[i]]));
        sizesRef.current = out;
        setSizes(out);
        layout.current?.(next.map((s) => Math.round(s * 100) / 100));
      },
    }),
    [direction, sizes, configs, keyboardStep, register, order],
  );

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      el.current = node;
      assign(ref, node);
    },
    [ref],
  );

  return (
    <Ctx.Provider value={group}>
      {/* React 19 hoists this into <head> once, no matter how many groups render */}
      <style href="ui-resizable" precedence="default">
        {css}
      </style>
      <div ref={setRef} className={["ui-rsz", className].filter(Boolean).join(" ")} data-direction={direction} style={style} {...rest}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

/* ---------- Panel ---------- */

export function ResizablePanel({ defaultSize, minSize = 0, maxSize = 100, collapsible = false, collapsedSize = 0, id, className, style, children, ...rest }: ResizablePanelProps) {
  const group = useContext(Ctx);
  const auto = useId();
  const key = id ?? auto;
  const min = clamp(minSize, 0, 100);
  // Written during render, so the group reads this render's limits on the next drag
  group?.configs.set(key, { min, max: clamp(maxSize, min, 100), collapsible, collapsed: clamp(collapsedSize, 0, min), initial: defaultSize });

  useLayoutEffect(() => {
    if (!group) return;
    return group.register();
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const size = group?.sizes[key] ?? defaultSize;
  const cfg = group?.configs.get(key);
  const folded = !!cfg?.collapsible && size != null && size <= cfg.collapsed + EPS;
  // Folded all the way: out of the Tab order and away from screen readers too
  const hidden = folded && size! <= EPS;

  return (
    <div
      id={key}
      className={["ui-rsz__panel", className].filter(Boolean).join(" ")}
      {...{ [PANEL]: key }}
      data-collapsed={folded ? "" : undefined}
      inert={hidden || undefined}
      style={{ flex: \`\${size ?? 1} 1 0px\`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ---------- Handle ---------- */

export function ResizableHandle({ withHandle = false, className, "aria-label": ariaLabel, ...rest }: ResizableHandleProps) {
  const group = useContext(Ctx);
  const self = useRef<HTMLDivElement | null>(null);
  const start = useRef<{ pos: number; px: number; sizes: number[]; sign: number } | null>(null);
  // Sizes to come back to after Enter folded a pane, by pane id
  const restore = useRef<Record<string, number>>({});
  const [near, setNear] = useState<{ before?: string; after?: string }>({});
  const [active, setActive] = useState(false);
  const horizontal = (group?.direction ?? "horizontal") === "horizontal";

  // Which panes it sits between – read from the page, so conditional panes are fine
  useLayoutEffect(() => {
    const el = self.current;
    if (!el) return;
    const before = prevPanel(el) ?? undefined;
    const after = nextPanel(el) ?? undefined;
    if (before !== near.before || after !== near.after) setNear({ before, after });
  });

  if (!group) return null;
  const cfg = near.before ? group.configs.get(near.before) : undefined;
  const now = near.before ? group.sizes[near.before] : undefined;

  const rtl = () => horizontal && !!self.current && getComputedStyle(self.current).direction === "rtl";

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = self.current;
    const g = el?.parentElement;
    if (e.button !== 0 || !el || !g) return;
    e.preventDefault();
    el.focus({ preventScroll: true });
    // The panes' own pixels (without the handles), corrected for a zoomed or scaled card
    const rect = g.getBoundingClientRect();
    const scale = horizontal ? rect.width / (g.offsetWidth || 1) : rect.height / (g.offsetHeight || 1);
    const px = [...g.children].filter((c) => c.hasAttribute(PANEL)).reduce((s, c) => s + (horizontal ? (c as HTMLElement).offsetWidth : (c as HTMLElement).offsetHeight), 0) * (scale || 1);
    start.current = { pos: horizontal ? e.clientX : e.clientY, px: Math.max(1, px), sizes: group.read(), sign: rtl() ? -1 : 1 };
    el.setPointerCapture(e.pointerId);
    setActive(true);
    group.dragging(true);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = start.current;
    if (!s || !self.current || !s.sizes.length) return;
    const delta = (((horizontal ? e.clientX : e.clientY) - s.pos) / s.px) * 100 * s.sign;
    group.resize(self.current, (_, cfg, at) => shift(s.sizes, cfg, at, delta));
  };
  const up = () => {
    if (!start.current) return;
    start.current = null;
    setActive(false);
    group.dragging(false);
  };

  /** Folds the collapsible pane next to it, or brings it back to where it was */
  const toggle = () => {
    const el = self.current;
    if (!el) return;
    group.resize(
      el,
      (sizes, cfg, at) => {
        // The pane before the handle first, else the one after it
        const side = cfg[at].collapsible ? at : cfg[at + 1].collapsible ? at + 1 : -1;
        if (side < 0) return null;
        const c = cfg[side];
        const id = side === at ? near.before : near.after;
        const sign = side === at ? 1 : -1;
        if (sizes[side] <= c.collapsed + EPS) {
          const back = clamp(restore.current[id ?? ""] ?? c.initial ?? c.min, c.min, c.max);
          return shift(sizes, cfg, at, (back - sizes[side]) * sign, true);
        }
        if (id) restore.current[id] = sizes[side];
        return shift(sizes, cfg, at, (c.collapsed - sizes[side]) * sign);
      },
      true,
    );
  };

  const key = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const el = self.current;
    if (!el) return;
    const step = group.step * (e.shiftKey ? 2 : 1);
    const back = horizontal ? (rtl() ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
    const fwd = horizontal ? (rtl() ? "ArrowLeft" : "ArrowRight") : "ArrowDown";
    if (e.key === back || e.key === fwd) {
      e.preventDefault();
      group.resize(el, (sizes, cfg, at) => shift(sizes, cfg, at, e.key === fwd ? step : -step, true), true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      group.resize(el, (sizes, cfg, at) => shift(sizes, cfg, at, (e.key === "Home" ? cfg[at].min : cfg[at].max) - sizes[at], true), true);
    } else if (e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };

  // Back to where it started: the pane before it at its defaultSize
  const reset = () => {
    const el = self.current;
    if (!el) return;
    group.resize(el, (sizes, cfg, at) => (cfg[at].initial == null ? null : shift(sizes, cfg, at, cfg[at].initial - sizes[at], true)), true);
  };

  return (
    <div
      ref={self}
      className={["ui-rsz__handle", className].filter(Boolean).join(" ")}
      role="separator"
      tabIndex={0}
      // Panes side by side are split by an upright line
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-label={ariaLabel ?? "Resize"}
      aria-controls={near.before}
      aria-valuenow={now != null ? Math.round(now) : undefined}
      aria-valuemin={cfg ? Math.round(cfg.collapsible ? cfg.collapsed : cfg.min) : 0}
      aria-valuemax={cfg ? Math.round(cfg.max) : 100}
      data-dragging={active || undefined}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      onDoubleClick={reset}
      onKeyDown={key}
      {...rest}
    >
      {withHandle && <span className="ui-rsz__grip" aria-hidden="true" />}
    </div>
  );
}

/* ---------- Helpers ---------- */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The pane right before / after a handle, by its id */
function prevPanel(el: Element) {
  let n = el.previousElementSibling;
  while (n && !n.hasAttribute(PANEL)) n = n.previousElementSibling;
  return n?.getAttribute(PANEL) ?? null;
}
function nextPanel(el: Element) {
  let n = el.nextElementSibling;
  while (n && !n.hasAttribute(PANEL)) n = n.nextElementSibling;
  return n?.getAttribute(PANEL) ?? null;
}

/**
 * Moves the handle after pane \`at\` by \`delta\` % (positive: toward the end). The pane on the side it moves away from
 * grows up to its max; the panes on the other side give way in turn, each down to its min – the one next to the
 * handle snaps shut when it is collapsible and pushed past half its min. A folded pane opens straight to its min once
 * it is pulled past half of it (by the keyboard at once).
 */
function shift(start: number[], cfg: Config[], at: number, delta: number, keyboard = false): number[] {
  const next = start.slice();
  if (Math.abs(delta) < EPS) return next;
  const grow = delta > 0 ? at : at + 1;
  const order: number[] = [];
  if (delta > 0) for (let i = at + 1; i < start.length; i++) order.push(i);
  else for (let i = at; i >= 0; i--) order.push(i);
  const g = cfg[grow];
  let want = Math.abs(delta);
  const opening = g.collapsible && start[grow] <= g.collapsed + EPS && g.min > g.collapsed;
  if (opening) {
    if (!keyboard && want < (g.min - g.collapsed) / 2) return next;
    want = Math.max(want, g.min - g.collapsed);
  }
  want = Math.min(want, g.max - start[grow]);
  if (want <= EPS) return next;
  let taken = 0;
  for (const i of order) {
    const c = cfg[i];
    const need = want - taken;
    if (need <= EPS) break;
    const room = Math.max(0, start[i] - c.min);
    const open = !(c.collapsible && start[i] <= c.collapsed + EPS);
    // Next to the handle and pushed well past its min: it folds and hands over all of its room at once
    if (i === order[0] && c.collapsible && open && need > room + (c.min - c.collapsed) / 2 && start[grow] + (start[i] - c.collapsed) <= g.max + EPS) {
      taken += start[i] - c.collapsed;
      next[i] = c.collapsed;
      break;
    }
    if (!open) continue;
    const take = Math.min(room, need);
    next[i] = start[i] - take;
    taken += take;
  }
  // A folded pane opens to at least its min, or not at all
  if (opening && taken < g.min - g.collapsed - EPS) return start.slice();
  next[grow] = start[grow] + taken;
  return next;
}

/** Hands an element to a ref of yours, a function or an object */
function assign<T>(ref: Ref<T> | undefined, el: T | null) {
  if (typeof ref === "function") ref(el);
  else if (ref) (ref as { current: T | null }).current = el;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors as variables – override them on .ui-rsz (see Theming in the docs) */
.ui-rsz {
  --ui-rsz-line: var(--aui-border, #ececec);
  --ui-rsz-line-active: #c4c4c8;
  --ui-rsz-grip: var(--aui-surface, #ffffff);
  --ui-rsz-grip-edge: #e1e1e4;
  --ui-rsz-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rsz-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rsz[data-direction="vertical"] { flex-direction: column; }
.ui-rsz *, .ui-rsz *::before, .ui-rsz *::after { box-sizing: border-box; }
.ui-rsz[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rsz[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rsz[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rsz[data-resizing] > .ui-rsz__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rsz__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rsz[data-snap] > .ui-rsz__panel { transition: flex-grow 220ms var(--ui-rsz-ease); }

/* The handle: a 1px line in the layout, a 12px grab strip over it */
.ui-rsz__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rsz-line);
  transition: border-color 150ms ease;
}
.ui-rsz[data-direction="horizontal"] > .ui-rsz__handle { width: 0; border-inline-start-width: 1px; cursor: col-resize; }
.ui-rsz[data-direction="vertical"] > .ui-rsz__handle { height: 0; border-top-width: 1px; cursor: row-resize; }
.ui-rsz__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rsz[data-direction="horizontal"] > .ui-rsz__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rsz[data-direction="vertical"] > .ui-rsz__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rsz__handle:hover { border-color: var(--ui-rsz-line-active); transition-delay: 120ms; }
.ui-rsz__handle[data-dragging], .ui-rsz__handle:focus-visible { border-color: var(--ui-rsz-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rsz__handle:focus-visible::after { outline: 2px solid var(--ui-rsz-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line, a 1px edge */
.ui-rsz__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rsz-grip);
  box-shadow: 0 0 0 1px var(--ui-rsz-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rsz[data-direction="horizontal"] .ui-rsz__grip { width: 8px; height: 28px; }
.ui-rsz[data-direction="vertical"] .ui-rsz__grip { width: 28px; height: 8px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rsz[data-direction="horizontal"] > .ui-rsz__handle::after { left: -12px; right: -12px; }
  .ui-rsz[data-direction="vertical"] > .ui-rsz__handle::after { top: -12px; bottom: -12px; }
  .ui-rsz[data-direction="horizontal"] .ui-rsz__grip { width: 10px; height: 36px; }
  .ui-rsz[data-direction="vertical"] .ui-rsz__grip { width: 36px; height: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rsz[data-snap] > .ui-rsz__panel { transition: none; }
  .ui-rsz__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rsz__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rsz {
  --ui-rsz-line: var(--aui-border, #26262a);
  --ui-rsz-line-active: #4a4a50;
  --ui-rsz-grip: var(--aui-surface, #1c1c1e);
  --ui-rsz-grip-edge: #34343a;
  --ui-rsz-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type Ref, type UIEventHandler } from "react";

/*
 * Scroll Area – a single self-contained file, clean style.
 * A box that scrolls the browser's own way – wheel, trackpad, touch, keyboard, find-in-page – with a slim scrollbar
 * of its own drawn over the content: it shows while you hover or scroll and fades out after, its thumb can be dragged
 * and a press on the track pages. Soft fades at the edges can hint that there is more. The box is a Tab stop only
 * while it actually scrolls, so the arrow keys and Page Up / Down reach it.
 * The styles are injected below, so no extra files are needed.
 */

export type ScrollAreaProps = Omit<ComponentPropsWithRef<"div">, "onScroll"> & {
  /** Which way it scrolls – vertical, horizontal or both */
  orientation?: "vertical" | "horizontal" | "both";
  /** When the scrollbar shows: on hover and while scrolling · only while scrolling · always (when there is more) */
  type?: "hover" | "scroll" | "always";
  /** Soft fades at the edges where there is more to scroll */
  fade?: boolean;
  /** The most it grows before it scrolls – or give it a height with className / style */
  maxHeight?: number | string;
  /** The element that scrolls – for scrollTo, scrollTop or an observer */
  viewportRef?: Ref<HTMLDivElement>;
  /** Fires on the element that scrolls */
  onScroll?: UIEventHandler<HTMLDivElement>;
};

type Axis = "y" | "x";

export function ScrollArea({
  orientation = "vertical",
  type = "hover",
  fade = false,
  maxHeight,
  viewportRef,
  onScroll,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ref,
  ...rest
}: ScrollAreaProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const view = useRef<HTMLDivElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);
  const thumbs = useRef<Record<Axis, HTMLDivElement | null>>({ y: null, x: null });
  const idle = useRef(0);
  const drag = useRef<{ axis: Axis; from: number; start: number; per: number } | null>(null);
  // Whether it overflows – the only thing that re-renders: the box becomes a Tab stop only then
  const [scrolls, setScrolls] = useState(false);
  const wantY = orientation !== "horizontal";
  const wantX = orientation !== "vertical";

  /** Sizes and moves the thumbs, sets the fades – straight on the elements, no re-render */
  const update = useCallback(() => {
    const v = view.current;
    const r = root.current;
    if (!v || !r) return;
    const cs = getComputedStyle(r);
    const rtl = cs.direction === "rtl";
    const cap = parseFloat(cs.getPropertyValue("--ui-sac-fade")) || 24;
    const has = { y: wantY && v.scrollHeight - v.clientHeight > 1, x: wantX && v.scrollWidth - v.clientWidth > 1 };
    for (const axis of ["y", "x"] as const) {
      r.toggleAttribute(\`data-scroll-\${axis}\`, has[axis]);
      const t = thumbs.current[axis];
      const bar = t?.parentElement;
      if (!has[axis] || !t || !bar) continue;
      const size = axis === "y" ? v.clientHeight : v.clientWidth;
      const full = axis === "y" ? v.scrollHeight : v.scrollWidth;
      const pos = Math.abs(axis === "y" ? v.scrollTop : v.scrollLeft);
      const track = axis === "y" ? bar.clientHeight : bar.clientWidth;
      const len = Math.max(Math.min(24, track), Math.round((track * size) / full));
      const at = full - size > 0 ? ((track - len) * Math.min(pos, full - size)) / (full - size) : 0;
      if (axis === "y") {
        t.style.height = \`\${len}px\`;
        t.style.transform = \`translate3d(0, \${at}px, 0)\`;
      } else {
        t.style.width = \`\${len}px\`;
        t.style.transform = \`translate3d(\${rtl ? -at : at}px, 0, 0)\`;
      }
      // How far from each end, capped – the fades shrink as you reach an end
      const end = full - size - pos;
      r.style.setProperty(\`--ui-sac-\${axis}-start\`, \`\${Math.min(pos, cap)}px\`);
      r.style.setProperty(\`--ui-sac-\${axis}-end\`, \`\${Math.min(Math.max(end, 0), cap)}px\`);
    }
    if (!has.y) r.style.setProperty("--ui-sac-y-start", "0px"), r.style.setProperty("--ui-sac-y-end", "0px");
    if (!has.x) r.style.setProperty("--ui-sac-x-start", "0px"), r.style.setProperty("--ui-sac-x-end", "0px");
    setScrolls(has.x || has.y);
  }, [wantX, wantY]);

  // Follows the box and its content as either changes size – new rows, a wider window, fonts loading
  useLayoutEffect(() => {
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => update());
    if (view.current) ro.observe(view.current);
    if (content.current) ro.observe(content.current);
    return () => ro.disconnect();
  }, [update]);

  useEffect(() => () => window.clearTimeout(idle.current), []);

  const scrolled: UIEventHandler<HTMLDivElement> = (e) => {
    update();
    // Shown while it moves, then it fades out a moment after the last scroll
    const r = root.current;
    if (r) {
      r.setAttribute("data-scrolling", "");
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => r.removeAttribute("data-scrolling"), 800);
    }
    onScroll?.(e);
  };

  // Dragging the thumb: the pointer's way along the track, turned into the content's way
  const grab = (axis: Axis) => (e: ReactPointerEvent<HTMLDivElement>) => {
    const v = view.current;
    const t = thumbs.current[axis];
    const bar = t?.parentElement;
    if (e.button !== 0 || !v || !t || !bar) return;
    e.preventDefault();
    e.stopPropagation();
    // A zoomed or scaled card: pointer pixels vs. layout pixels
    const rect = bar.getBoundingClientRect();
    const scale = axis === "y" ? rect.height / (bar.offsetHeight || 1) : rect.width / (bar.offsetWidth || 1);
    const track = axis === "y" ? bar.clientHeight : bar.clientWidth;
    const len = axis === "y" ? t.offsetHeight : t.offsetWidth;
    const room = axis === "y" ? v.scrollHeight - v.clientHeight : v.scrollWidth - v.clientWidth;
    drag.current = { axis, from: axis === "y" ? e.clientY : e.clientX, start: axis === "y" ? v.scrollTop : v.scrollLeft, per: room / Math.max(1, track - len) / (scale || 1) };
    t.setPointerCapture(e.pointerId);
    root.current?.setAttribute("data-dragging", "");
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const v = view.current;
    if (!d || !v) return;
    const by = ((d.axis === "y" ? e.clientY : e.clientX) - d.from) * d.per;
    if (d.axis === "y") v.scrollTop = d.start + by;
    else v.scrollLeft = d.start + by;
  };
  const drop = () => {
    drag.current = null;
    root.current?.removeAttribute("data-dragging");
  };

  // A press on the track pages towards it, like the browser's own bar
  const page = (axis: Axis) => (e: ReactPointerEvent<HTMLDivElement>) => {
    const v = view.current;
    const t = thumbs.current[axis];
    if (e.button !== 0 || !v || !t || e.target === t) return;
    e.preventDefault();
    const tr = t.getBoundingClientRect();
    const before = axis === "y" ? e.clientY < tr.top : getComputedStyle(v).direction === "rtl" ? e.clientX > tr.right : e.clientX < tr.left;
    const step = (axis === "y" ? v.clientHeight : v.clientWidth) * 0.9 * (before ? -1 : 1);
    const rtl = axis === "x" && getComputedStyle(v).direction === "rtl" ? -1 : 1;
    const smooth = !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    v.scrollBy({ [axis === "y" ? "top" : "left"]: step * rtl, behavior: smooth ? "smooth" : "auto" });
  };

  // Stable, so your ref functions run once per element and not on every render
  const setView = useCallback((el: HTMLDivElement | null) => {
    view.current = el;
    assign(viewportRef, el);
  }, [viewportRef]);
  const setRoot = useCallback((el: HTMLDivElement | null) => {
    root.current = el;
    assign(ref, el);
  }, [ref]);

  const bar = (axis: Axis) => (
    <div className="ui-sac__bar" data-axis={axis} aria-hidden="true" onPointerDown={page(axis)}>
      <div
        className="ui-sac__thumb"
        ref={(el) => {
          thumbs.current[axis] = el;
        }}
        onPointerDown={grab(axis)}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={drop}
        onLostPointerCapture={drop}
      />
    </div>
  );

  return (
    <div
      ref={setRoot}
      className={["ui-sac", className].filter(Boolean).join(" ")}
      data-orientation={orientation}
      data-type={type}
      data-fade={fade ? "" : undefined}
      style={maxHeight != null ? ({ maxHeight, ...style } as CSSProperties) : style}
      {...rest}
    >
      {/* React 19 hoists this into <head> once, no matter how many scroll areas render */}
      <style href="ui-scroll-area-clean" precedence="default">
        {css}
      </style>
      <div
        ref={setView}
        className="ui-sac__viewport"
        // A Tab stop only while there is something to scroll – the arrow keys and Page Up / Down then move it
        tabIndex={scrolls ? 0 : undefined}
        role={ariaLabel || ariaLabelledby ? "region" : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        onScroll={scrolled}
      >
        <div ref={content} className="ui-sac__content">
          {children}
        </div>
      </div>
      {wantY && bar("y")}
      {wantX && bar("x")}
    </div>
  );
}

/* ---------- Helpers ---------- */

/** Hands an element to a ref of yours, a function or an object */
function assign<T>(ref: Ref<T> | undefined, el: T | null) {
  if (typeof ref === "function") ref(el);
  else if (ref) (ref as { current: T | null }).current = el;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* The fades' lengths animate as you near an end */
@property --ui-sac-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables – override them on .ui-sac (see Theming in the docs) */
.ui-sac {
  --ui-sac-thumb: rgba(0, 0, 0, 0.2);
  --ui-sac-thumb-hover: rgba(0, 0, 0, 0.34);
  --ui-sac-thumb-active: rgba(0, 0, 0, 0.45);
  --ui-sac-size: 5px;
  --ui-sac-size-hover: 7px;
  --ui-sac-inset: 2px;
  --ui-sac-fade: 24px;
  --ui-sac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sac *, .ui-sac *::before, .ui-sac *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden – ours is drawn on top */
.ui-sac__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sac__viewport::-webkit-scrollbar { display: none; }
.ui-sac[data-orientation="vertical"] > .ui-sac__viewport { overflow-y: auto; }
.ui-sac[data-orientation="horizontal"] > .ui-sac__viewport { overflow-x: auto; }
.ui-sac[data-orientation="both"] > .ui-sac__viewport { overflow: auto; }
.ui-sac__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sac__viewport:focus-visible { outline: 2px solid var(--ui-sac-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sac:not([data-orientation="vertical"]) .ui-sac__content { min-width: fit-content; }

/* Soft fades where there is more – a mask, so it works on any background */
.ui-sac[data-fade][data-scroll-y] > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
}
.ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport,
[dir="rtl"] .ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade] {
  transition: --ui-sac-y-start 160ms ease, --ui-sac-y-end 160ms ease, --ui-sac-x-start 160ms ease, --ui-sac-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it – hidden until there is something to scroll */
.ui-sac__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sac-ease);
}
.ui-sac__bar[data-axis="y"] { top: var(--ui-sac-inset); bottom: var(--ui-sac-inset); inset-inline-end: 0; width: 10px; }
.ui-sac__bar[data-axis="x"] { left: var(--ui-sac-inset); right: var(--ui-sac-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="y"] { bottom: 10px; }
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sac[data-scroll-y] > .ui-sac__bar[data-axis="y"], .ui-sac[data-scroll-x] > .ui-sac__bar[data-axis="x"] { display: block; }

.ui-sac__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sac-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sac-ease), height 150ms var(--ui-sac-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sac__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sac__bar[data-axis="y"] > .ui-sac__thumb { top: 0; inset-inline-end: var(--ui-sac-inset); width: var(--ui-sac-size); }
.ui-sac__bar[data-axis="x"] > .ui-sac__thumb { inset-inline-start: 0; bottom: var(--ui-sac-inset); height: var(--ui-sac-size); }
.ui-sac__bar[data-axis="y"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="y"] > .ui-sac__thumb { width: var(--ui-sac-size-hover); }
.ui-sac__bar[data-axis="x"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="x"] > .ui-sac__thumb { height: var(--ui-sac-size-hover); }
.ui-sac__bar:hover > .ui-sac__thumb { background: var(--ui-sac-thumb-hover); }
.ui-sac[data-dragging] .ui-sac__thumb { background: var(--ui-sac-thumb-active); }
.ui-sac[data-dragging] { user-select: none; }

/* When it shows: hover – while the pointer is over the box or it scrolls · scroll – only while it scrolls · always */
.ui-sac[data-type="always"] > .ui-sac__bar,
.ui-sac[data-scrolling] > .ui-sac__bar,
.ui-sac[data-dragging] > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sac > .ui-sac__bar { pointer-events: none; }
.ui-sac:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sac__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content – the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sac { --ui-sac-size: 4px; --ui-sac-size-hover: 4px; }
  .ui-sac > .ui-sac__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sac__bar, .ui-sac__thumb, .ui-sac[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sac__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sac {
  --ui-sac-thumb: rgba(255, 255, 255, 0.2);
  --ui-sac-thumb-hover: rgba(255, 255, 255, 0.34);
  --ui-sac-thumb-active: rgba(255, 255, 255, 0.46);
  --ui-sac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("k",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type Ref, type UIEventHandler } from "react";

/*
 * Scroll Area – a single self-contained file, classic style.
 * A box that scrolls the browser's own way – wheel, trackpad, touch, keyboard, find-in-page – with a slim scrollbar
 * of its own drawn over the content: it shows while you hover or scroll and fades out after, its thumb can be dragged
 * and a press on the track pages. Soft fades at the edges can hint that there is more. The box is a Tab stop only
 * while it actually scrolls, so the arrow keys and Page Up / Down reach it.
 * The styles are injected below, so no extra files are needed.
 */

export type ScrollAreaProps = Omit<ComponentPropsWithRef<"div">, "onScroll"> & {
  /** Which way it scrolls – vertical, horizontal or both */
  orientation?: "vertical" | "horizontal" | "both";
  /** When the scrollbar shows: on hover and while scrolling · only while scrolling · always (when there is more) */
  type?: "hover" | "scroll" | "always";
  /** Soft fades at the edges where there is more to scroll */
  fade?: boolean;
  /** The most it grows before it scrolls – or give it a height with className / style */
  maxHeight?: number | string;
  /** The element that scrolls – for scrollTo, scrollTop or an observer */
  viewportRef?: Ref<HTMLDivElement>;
  /** Fires on the element that scrolls */
  onScroll?: UIEventHandler<HTMLDivElement>;
};

type Axis = "y" | "x";

export function ScrollArea({
  orientation = "vertical",
  type = "hover",
  fade = false,
  maxHeight,
  viewportRef,
  onScroll,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ref,
  ...rest
}: ScrollAreaProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const view = useRef<HTMLDivElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);
  const thumbs = useRef<Record<Axis, HTMLDivElement | null>>({ y: null, x: null });
  const idle = useRef(0);
  const drag = useRef<{ axis: Axis; from: number; start: number; per: number } | null>(null);
  // Whether it overflows – the only thing that re-renders: the box becomes a Tab stop only then
  const [scrolls, setScrolls] = useState(false);
  const wantY = orientation !== "horizontal";
  const wantX = orientation !== "vertical";

  /** Sizes and moves the thumbs, sets the fades – straight on the elements, no re-render */
  const update = useCallback(() => {
    const v = view.current;
    const r = root.current;
    if (!v || !r) return;
    const cs = getComputedStyle(r);
    const rtl = cs.direction === "rtl";
    const cap = parseFloat(cs.getPropertyValue("--ui-sa-fade")) || 28;
    const has = { y: wantY && v.scrollHeight - v.clientHeight > 1, x: wantX && v.scrollWidth - v.clientWidth > 1 };
    for (const axis of ["y", "x"] as const) {
      r.toggleAttribute(\`data-scroll-\${axis}\`, has[axis]);
      const t = thumbs.current[axis];
      const bar = t?.parentElement;
      if (!has[axis] || !t || !bar) continue;
      const size = axis === "y" ? v.clientHeight : v.clientWidth;
      const full = axis === "y" ? v.scrollHeight : v.scrollWidth;
      const pos = Math.abs(axis === "y" ? v.scrollTop : v.scrollLeft);
      const track = axis === "y" ? bar.clientHeight : bar.clientWidth;
      const len = Math.max(Math.min(24, track), Math.round((track * size) / full));
      const at = full - size > 0 ? ((track - len) * Math.min(pos, full - size)) / (full - size) : 0;
      if (axis === "y") {
        t.style.height = \`\${len}px\`;
        t.style.transform = \`translate3d(0, \${at}px, 0)\`;
      } else {
        t.style.width = \`\${len}px\`;
        t.style.transform = \`translate3d(\${rtl ? -at : at}px, 0, 0)\`;
      }
      // How far from each end, capped – the fades shrink as you reach an end
      const end = full - size - pos;
      r.style.setProperty(\`--ui-sa-\${axis}-start\`, \`\${Math.min(pos, cap)}px\`);
      r.style.setProperty(\`--ui-sa-\${axis}-end\`, \`\${Math.min(Math.max(end, 0), cap)}px\`);
    }
    if (!has.y) r.style.setProperty("--ui-sa-y-start", "0px"), r.style.setProperty("--ui-sa-y-end", "0px");
    if (!has.x) r.style.setProperty("--ui-sa-x-start", "0px"), r.style.setProperty("--ui-sa-x-end", "0px");
    setScrolls(has.x || has.y);
  }, [wantX, wantY]);

  // Follows the box and its content as either changes size – new rows, a wider window, fonts loading
  useLayoutEffect(() => {
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => update());
    if (view.current) ro.observe(view.current);
    if (content.current) ro.observe(content.current);
    return () => ro.disconnect();
  }, [update]);

  useEffect(() => () => window.clearTimeout(idle.current), []);

  const scrolled: UIEventHandler<HTMLDivElement> = (e) => {
    update();
    // Shown while it moves, then it fades out a moment after the last scroll
    const r = root.current;
    if (r) {
      r.setAttribute("data-scrolling", "");
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => r.removeAttribute("data-scrolling"), 800);
    }
    onScroll?.(e);
  };

  // Dragging the thumb: the pointer's way along the track, turned into the content's way
  const grab = (axis: Axis) => (e: ReactPointerEvent<HTMLDivElement>) => {
    const v = view.current;
    const t = thumbs.current[axis];
    const bar = t?.parentElement;
    if (e.button !== 0 || !v || !t || !bar) return;
    e.preventDefault();
    e.stopPropagation();
    // A zoomed or scaled card: pointer pixels vs. layout pixels
    const rect = bar.getBoundingClientRect();
    const scale = axis === "y" ? rect.height / (bar.offsetHeight || 1) : rect.width / (bar.offsetWidth || 1);
    const track = axis === "y" ? bar.clientHeight : bar.clientWidth;
    const len = axis === "y" ? t.offsetHeight : t.offsetWidth;
    const room = axis === "y" ? v.scrollHeight - v.clientHeight : v.scrollWidth - v.clientWidth;
    drag.current = { axis, from: axis === "y" ? e.clientY : e.clientX, start: axis === "y" ? v.scrollTop : v.scrollLeft, per: room / Math.max(1, track - len) / (scale || 1) };
    t.setPointerCapture(e.pointerId);
    root.current?.setAttribute("data-dragging", "");
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const v = view.current;
    if (!d || !v) return;
    const by = ((d.axis === "y" ? e.clientY : e.clientX) - d.from) * d.per;
    if (d.axis === "y") v.scrollTop = d.start + by;
    else v.scrollLeft = d.start + by;
  };
  const drop = () => {
    drag.current = null;
    root.current?.removeAttribute("data-dragging");
  };

  // A press on the track pages towards it, like the browser's own bar
  const page = (axis: Axis) => (e: ReactPointerEvent<HTMLDivElement>) => {
    const v = view.current;
    const t = thumbs.current[axis];
    if (e.button !== 0 || !v || !t || e.target === t) return;
    e.preventDefault();
    const tr = t.getBoundingClientRect();
    const before = axis === "y" ? e.clientY < tr.top : getComputedStyle(v).direction === "rtl" ? e.clientX > tr.right : e.clientX < tr.left;
    const step = (axis === "y" ? v.clientHeight : v.clientWidth) * 0.9 * (before ? -1 : 1);
    const rtl = axis === "x" && getComputedStyle(v).direction === "rtl" ? -1 : 1;
    const smooth = !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    v.scrollBy({ [axis === "y" ? "top" : "left"]: step * rtl, behavior: smooth ? "smooth" : "auto" });
  };

  // Stable, so your ref functions run once per element and not on every render
  const setView = useCallback((el: HTMLDivElement | null) => {
    view.current = el;
    assign(viewportRef, el);
  }, [viewportRef]);
  const setRoot = useCallback((el: HTMLDivElement | null) => {
    root.current = el;
    assign(ref, el);
  }, [ref]);

  const bar = (axis: Axis) => (
    <div className="ui-sa__bar" data-axis={axis} aria-hidden="true" onPointerDown={page(axis)}>
      <div
        className="ui-sa__thumb"
        ref={(el) => {
          thumbs.current[axis] = el;
        }}
        onPointerDown={grab(axis)}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={drop}
        onLostPointerCapture={drop}
      />
    </div>
  );

  return (
    <div
      ref={setRoot}
      className={["ui-sa", className].filter(Boolean).join(" ")}
      data-orientation={orientation}
      data-type={type}
      data-fade={fade ? "" : undefined}
      style={maxHeight != null ? ({ maxHeight, ...style } as CSSProperties) : style}
      {...rest}
    >
      {/* React 19 hoists this into <head> once, no matter how many scroll areas render */}
      <style href="ui-scroll-area" precedence="default">
        {css}
      </style>
      <div
        ref={setView}
        className="ui-sa__viewport"
        // A Tab stop only while there is something to scroll – the arrow keys and Page Up / Down then move it
        tabIndex={scrolls ? 0 : undefined}
        role={ariaLabel || ariaLabelledby ? "region" : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        onScroll={scrolled}
      >
        <div ref={content} className="ui-sa__content">
          {children}
        </div>
      </div>
      {wantY && bar("y")}
      {wantX && bar("x")}
    </div>
  );
}

/* ---------- Helpers ---------- */

/** Hands an element to a ref of yours, a function or an object */
function assign<T>(ref: Ref<T> | undefined, el: T | null) {
  if (typeof ref === "function") ref(el);
  else if (ref) (ref as { current: T | null }).current = el;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* The fades' lengths animate as you near an end */
@property --ui-sa-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables – override them on .ui-sa (see Theming in the docs) */
.ui-sa {
  --ui-sa-thumb: rgba(0, 0, 0, 0.22);
  --ui-sa-thumb-hover: rgba(0, 0, 0, 0.36);
  --ui-sa-thumb-active: rgba(0, 0, 0, 0.48);
  --ui-sa-size: 6px;
  --ui-sa-size-hover: 8px;
  --ui-sa-inset: 2px;
  --ui-sa-fade: 28px;
  --ui-sa-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sa-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sa *, .ui-sa *::before, .ui-sa *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden – ours is drawn on top */
.ui-sa__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sa__viewport::-webkit-scrollbar { display: none; }
.ui-sa[data-orientation="vertical"] > .ui-sa__viewport { overflow-y: auto; }
.ui-sa[data-orientation="horizontal"] > .ui-sa__viewport { overflow-x: auto; }
.ui-sa[data-orientation="both"] > .ui-sa__viewport { overflow: auto; }
.ui-sa__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sa__viewport:focus-visible { outline: 2px solid var(--ui-sa-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sa:not([data-orientation="vertical"]) .ui-sa__content { min-width: fit-content; }

/* Soft fades where there is more – a mask, so it works on any background */
.ui-sa[data-fade][data-scroll-y] > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
}
.ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport,
[dir="rtl"] .ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade] {
  transition: --ui-sa-y-start 160ms ease, --ui-sa-y-end 160ms ease, --ui-sa-x-start 160ms ease, --ui-sa-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it – hidden until there is something to scroll */
.ui-sa__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sa-ease);
}
.ui-sa__bar[data-axis="y"] { top: var(--ui-sa-inset); bottom: var(--ui-sa-inset); inset-inline-end: 0; width: 10px; }
.ui-sa__bar[data-axis="x"] { left: var(--ui-sa-inset); right: var(--ui-sa-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="y"] { bottom: 10px; }
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sa[data-scroll-y] > .ui-sa__bar[data-axis="y"], .ui-sa[data-scroll-x] > .ui-sa__bar[data-axis="x"] { display: block; }

.ui-sa__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sa-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sa-ease), height 150ms var(--ui-sa-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sa__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sa__bar[data-axis="y"] > .ui-sa__thumb { top: 0; inset-inline-end: var(--ui-sa-inset); width: var(--ui-sa-size); }
.ui-sa__bar[data-axis="x"] > .ui-sa__thumb { inset-inline-start: 0; bottom: var(--ui-sa-inset); height: var(--ui-sa-size); }
.ui-sa__bar[data-axis="y"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="y"] > .ui-sa__thumb { width: var(--ui-sa-size-hover); }
.ui-sa__bar[data-axis="x"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="x"] > .ui-sa__thumb { height: var(--ui-sa-size-hover); }
.ui-sa__bar:hover > .ui-sa__thumb { background: var(--ui-sa-thumb-hover); }
.ui-sa[data-dragging] .ui-sa__thumb { background: var(--ui-sa-thumb-active); }
.ui-sa[data-dragging] { user-select: none; }

/* When it shows: hover – while the pointer is over the box or it scrolls · scroll – only while it scrolls · always */
.ui-sa[data-type="always"] > .ui-sa__bar,
.ui-sa[data-scrolling] > .ui-sa__bar,
.ui-sa[data-dragging] > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sa > .ui-sa__bar { pointer-events: none; }
.ui-sa:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sa__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content – the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sa { --ui-sa-size: 4px; --ui-sa-size-hover: 4px; }
  .ui-sa > .ui-sa__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sa__bar, .ui-sa__thumb, .ui-sa[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sa__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sa {
  --ui-sa-thumb: rgba(255, 255, 255, 0.22);
  --ui-sa-thumb-hover: rgba(255, 255, 255, 0.36);
  --ui-sa-thumb-active: rgba(255, 255, 255, 0.5);
  --ui-sa-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/*
 * Segmented Control (Clean) – switch between two to six options, in a single self-contained file.
 * Clean style: "buttons" (the default): separate quiet chips with a hairline, the active one filled light gray;
 * "tray": a compact light-gray track with a white raised pill; "underline": text tabs with a sliding line.
 * The indicator slides to the picked option, short and crisp – its leading edge runs a touch ahead.
 * Labels keep one weight, so nothing shifts; when a label or count changes the control morphs to its new size.
 * Arrow keys, Home and End move and select; press the pill and drag it across the options to pick as you go.
 * If it doesn't fit (phones), it scrolls sideways with soft edges and keeps the active option in view.
 * The styles are injected below, so no extra files are needed.
 */

export type SegmentOption<T extends string = string> = {
  value: T;
  label?: ReactNode;
  icon?: ReactNode;
  /** A small gray number after the label, e.g. unread items */
  count?: number | string;
  /** A small tinted tag after the label, e.g. "Save 20%" */
  badge?: ReactNode;
  disabled?: boolean;
  /** Accessible name – needed when the option only shows an icon */
  ariaLabel?: string;
  /** With kind="tabs": the id of the panel this tab shows */
  controls?: string;
};

export type SegmentedControlProps<T extends string = string> = {
  options: SegmentOption<T>[];
  /** Controlled value */
  value?: T;
  /** Starting value when uncontrolled – defaults to the first enabled option */
  defaultValue?: T;
  onChange?: (value: T) => void;
  size?: "sm" | "md" | "lg";
  /** "buttons" = separate chips, the active one filled; "tray" = light track with a raised pill; "underline" = text tabs with a sliding line */
  variant?: "buttons" | "tray" | "underline";
  /** Fill the container with equal segments */
  fullWidth?: boolean;
  /** "radio" (a radiogroup, the default) or "tabs" (a tablist that switches panels) */
  kind?: "radio" | "tabs";
  disabled?: boolean;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
};

export function SegmentedControl<T extends string = string>({
  options: rawOptions,
  value,
  defaultValue,
  onChange,
  size: sizeProp = "md",
  variant: variantProp = "buttons",
  fullWidth = false,
  kind = "radio",
  disabled = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  className,
}: SegmentedControlProps<T>) {
  // Gaps and repeated values are dropped – one value, one option
  const options = useMemo(() => {
    const seen = new Set<string>();
    return (Array.isArray(rawOptions) ? rawOptions : []).filter((o): o is SegmentOption<T> => {
      if (!o || o.value == null || seen.has(String(o.value))) return false;
      seen.add(String(o.value));
      return true;
    });
  }, [rawOptions]);
  // Unknown sizes and variants fall back to the defaults
  const size = sizeProp === "sm" || sizeProp === "lg" ? sizeProp : "md";
  const variant = variantProp === "tray" || variantProp === "underline" ? variantProp : "buttons";
  const [inner, setInner] = useState<T | undefined>(() => defaultValue ?? options.find((o) => !o.disabled)?.value);
  const current = value !== undefined ? value : inner;

  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  // Latest value without waiting for a render – dragging picks several options in one frame
  const latest = useRef(current);
  latest.current = current;
  const gliding = useRef(false);
  const glideTimer = useRef(0);
  const placed = useRef<T | undefined>(undefined);
  const press = useRef<{ id: number; touch: boolean; drag: boolean; x: number; moved: boolean } | null>(null);

  const buttons = () => Array.from(track.current?.querySelectorAll<HTMLElement>(":scope > .ui-segc__opt") ?? []);
  const activeIndex = options.findIndex((o) => o.value === current);
  const tabbable = activeIndex >= 0 ? activeIndex : options.findIndex((o) => !o.disabled);

  const select = (v: T) => {
    const opt = options.find((o) => o.value === v);
    if (!opt || opt.disabled || disabled || v === latest.current) return;
    latest.current = v;
    if (value === undefined) setInner(v);
    onChange?.(v);
  };

  /** Buttons get the width of their content, so a changed label or count makes them – and the control – glide to the new size */
  const measure = () => {
    const els = buttons();
    if (!els.length || !track.current) return;
    const cs = getComputedStyle(els[0]);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const widths = els.map((b) => (b.firstElementChild as HTMLElement).offsetWidth + pad);
    if (fullWidth) {
      track.current.style.setProperty("--ui-segc-min", \`\${Math.max(...widths)}px\`);
      els.forEach((b) => (b.style.width = ""));
    } else els.forEach((b, i) => (b.style.width = \`\${widths[i]}px\`));
  };

  /** Moves the pill (or line) under the active option. Without \`animate\` it follows at once – unless a glide is still running */
  const place = (animate: boolean) => {
    const t = track.current;
    const p = pill.current;
    if (!t || !p) return;
    const btn = t.querySelector<HTMLElement>(":scope > .ui-segc__opt[data-active]");
    if (!btn || !btn.offsetWidth) {
      p.style.opacity = "0";
      return;
    }
    let x = btn.offsetLeft;
    let w = btn.offsetWidth;
    // The line sits under the text only, not under the whole button
    if (variant === "underline") {
      const content = btn.firstElementChild as HTMLElement;
      x += content.offsetLeft;
      w = content.offsetWidth;
    }
    const instant = !p.dataset.ready || (!animate && !gliding.current);
    const prev = parseFloat(p.style.left) || 0;
    // The edge facing the target leads, the other one trails – the stretch
    if (!instant && x !== prev) p.dataset.dir = x > prev ? "right" : "left";
    if (instant) p.style.transition = "none";
    p.style.opacity = "1";
    p.style.left = \`\${x}px\`;
    p.style.right = \`\${t.clientWidth - x - w}px\`;
    if (instant) {
      p.dataset.ready = "1";
      void p.offsetWidth;
      p.style.transition = "";
    }
  };

  /** Soft edges only on the sides that can scroll */
  const fades = () => {
    const s = scroller.current;
    if (!s) return;
    const max = s.scrollWidth - s.clientWidth;
    root.current?.toggleAttribute("data-overflow", max > 1);
    s.style.setProperty("--ui-segc-fade-l", s.scrollLeft > 1 ? "24px" : "0px");
    s.style.setProperty("--ui-segc-fade-r", s.scrollLeft < max - 1 ? "24px" : "0px");
  };

  /** Keeps the active option in view when the control scrolls */
  const reveal = (smooth: boolean) => {
    const s = scroller.current;
    const t = track.current;
    const btn = t?.querySelector<HTMLElement>(":scope > .ui-segc__opt[data-active]");
    if (!s || !t || !btn || s.scrollWidth <= s.clientWidth + 1) return;
    const left = t.offsetLeft + btn.offsetLeft - (s.clientWidth - btn.offsetWidth) / 2;
    s.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };

  // Sizes: measured on mount and whenever a label, the container or the font changes
  useLayoutEffect(() => {
    const t = track.current;
    const s = scroller.current;
    if (!t || !s) return;
    const sync = () => {
      measure();
      place(false);
      fades();
    };
    sync();
    // Width transitions only after the first measure, so nothing grows in on load
    const ready = requestAnimationFrame(() => root.current?.setAttribute("data-ready", ""));
    // One frame later, so setting widths inside the observer never loops
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    });
    ro.observe(s);
    ro.observe(t);
    t.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach((el) => ro.observe(el));
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(ready);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.length, fullWidth, variant, size]);

  // A new value: the pill glides there, focus follows if it was inside, and a scrolling control brings it into view
  useLayoutEffect(() => {
    if (placed.current === current) return;
    const first = placed.current === undefined;
    placed.current = current;
    if (!first) {
      gliding.current = true;
      clearTimeout(glideTimer.current);
      glideTimer.current = window.setTimeout(() => (gliding.current = false), 240);
    }
    place(!first);
    reveal(!first);
    const t = track.current;
    if (!first && t && t.contains(document.activeElement)) buttons()[activeIndex]?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  useEffect(() => () => clearTimeout(glideTimer.current), []);

  /* ---------- Keyboard ---------- */

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = options.filter((o) => !o.disabled);
    if (!enabled.length || disabled) return;
    const prevKeys = kind === "radio" ? ["ArrowLeft", "ArrowUp"] : ["ArrowLeft"];
    const nextKeys = kind === "radio" ? ["ArrowRight", "ArrowDown"] : ["ArrowRight"];
    const at = enabled.findIndex((o) => o.value === latest.current);
    let target: SegmentOption<T> | undefined;
    if (prevKeys.includes(e.key)) target = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (nextKeys.includes(e.key)) target = enabled[(at + 1) % enabled.length];
    else if (e.key === "Home") target = enabled[0];
    else if (e.key === "End") target = enabled[enabled.length - 1];
    if (!target) return;
    e.preventDefault();
    select(target.value);
    buttons()[options.indexOf(target)]?.focus();
  };

  /* ---------- Pointer: press feedback and dragging across options ---------- */

  /** The option under (or nearest to) a horizontal pointer position */
  const optionAt = (clientX: number) => {
    let best = -1;
    let dist = Infinity;
    buttons().forEach((b, i) => {
      const r = b.getBoundingClientRect();
      const d = clientX < r.left ? r.left - clientX : clientX > r.right ? clientX - r.right : 0;
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return options[best];
  };

  const endPress = () => {
    press.current = null;
    root.current?.removeAttribute("data-pressed");
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    const opt = optionAt(e.clientX);
    if (!opt || opt.disabled) return;
    const touch = e.pointerType === "touch";
    // Touch: picks on lift (so swiping to scroll doesn't pick), but the pill itself can be dragged right away
    const drag = !touch || opt.value === latest.current;
    press.current = { id: e.pointerId, touch, drag, x: e.clientX, moved: false };
    if (drag) root.current?.setAttribute("data-pressed", "");
    if (!touch) {
      select(opt.value);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* capture is a nicety */
      }
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.moved && Math.abs(e.clientX - p.x) < (p.touch ? 8 : 3)) return;
    p.moved = true;
    if (!p.drag) return;
    const opt = optionAt(e.clientX);
    if (opt && !opt.disabled) select(opt.value);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    if (p.touch && !p.moved) {
      const opt = optionAt(e.clientX);
      if (opt) select(opt.value);
    }
    endPress();
  };

  const isTabs = kind === "tabs";

  return (
    <div
      ref={root}
      className={["ui-segc", className].filter(Boolean).join(" ")}
      data-size={size}
      data-variant={variant}
      data-full={fullWidth || undefined}
      data-disabled={disabled || undefined}
    >
      {/* React 19 hoists this into <head> once, no matter how many controls render */}
      <style href="ui-segmented-control-clean" precedence="default">
        {css}
      </style>

      <div ref={scroller} className="ui-segc__scroller" onScroll={fades}>
        <div
          ref={track}
          className="ui-segc__track"
          role={isTabs ? "tablist" : "radiogroup"}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-disabled={disabled || undefined}
          aria-orientation={isTabs ? "horizontal" : undefined}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={endPress}
          onLostPointerCapture={endPress}
        >
          <span ref={pill} className="ui-segc__pill" aria-hidden="true" />
          {options.map((o, i) => {
            const active = i === activeIndex;
            // Without a label or icon the value names the option; NaN counts show nothing
            const label = o.label ?? (o.icon ? null : String(o.value));
            const count = countText(o.count);
            return (
              <button
                key={String(o.value)}
                type="button"
                className="ui-segc__opt"
                role={isTabs ? "tab" : "radio"}
                aria-checked={isTabs ? undefined : active}
                aria-selected={isTabs ? active : undefined}
                aria-controls={isTabs ? o.controls : undefined}
                aria-label={o.ariaLabel}
                data-active={active || undefined}
                disabled={o.disabled || disabled}
                tabIndex={i === tabbable ? 0 : -1}
                // Keyboard (Enter / Space) and screen readers – pointers are handled on the track
                onClick={() => select(o.value)}
              >
                <span className="ui-segc__content">
                  {o.icon && (
                    <span className="ui-segc__icon" onErrorCapture={(e) => ((e.target as HTMLElement).style.visibility = "hidden")}>
                      {o.icon}
                    </span>
                  )}
                  {/* One weight for both states – only the color changes, so nothing shifts */}
                  {label != null && (
                    <span className="ui-segc__label" dir="auto">
                      {label}
                    </span>
                  )}
                  {count != null && count !== "" && (
                    <span key={String(count)} className="ui-segc__count">
                      {count}
                    </span>
                  )}
                  {o.badge != null && <span className="ui-segc__badge">{o.badge}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}


/** 1284 → "1,284"; NaN and Infinity show nothing */
const countText = (c: number | string | undefined) => (typeof c === "number" ? (Number.isFinite(c) ? c.toLocaleString("en-US") : null) : c);

const css = /* css */ \`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md – 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately – the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/*
 * Segmented Control – switch between two to six options, in a single self-contained file.
 * "tray": a gray track with a white raised pill; "underline": text tabs with a sliding line.
 * The indicator glides to the picked option – its leading edge runs ahead, so it stretches a little and settles.
 * Labels crossfade to semibold without the width jumping, and when a label or count changes the control morphs to its new size.
 * Arrow keys, Home and End move and select; press the pill and drag it across the options to pick as you go.
 * If it doesn't fit (phones), it scrolls sideways with soft edges and keeps the active option in view.
 * The styles are injected below, so no extra files are needed.
 */

export type SegmentOption<T extends string = string> = {
  value: T;
  label?: ReactNode;
  icon?: ReactNode;
  /** A small gray number after the label, e.g. unread items */
  count?: number | string;
  /** A small tinted tag after the label, e.g. "Save 20%" */
  badge?: ReactNode;
  disabled?: boolean;
  /** Accessible name – needed when the option only shows an icon */
  ariaLabel?: string;
  /** With kind="tabs": the id of the panel this tab shows */
  controls?: string;
};

export type SegmentedControlProps<T extends string = string> = {
  options: SegmentOption<T>[];
  /** Controlled value */
  value?: T;
  /** Starting value when uncontrolled – defaults to the first enabled option */
  defaultValue?: T;
  onChange?: (value: T) => void;
  size?: "sm" | "md" | "lg";
  /** "tray" = gray track with a raised pill, "underline" = text tabs with a sliding line */
  variant?: "tray" | "underline";
  /** Fill the container with equal segments */
  fullWidth?: boolean;
  /** "radio" (a radiogroup, the default) or "tabs" (a tablist that switches panels) */
  kind?: "radio" | "tabs";
  disabled?: boolean;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
};

export function SegmentedControl<T extends string = string>({
  options: rawOptions,
  value,
  defaultValue,
  onChange,
  size: sizeProp = "md",
  variant: variantProp = "tray",
  fullWidth = false,
  kind = "radio",
  disabled = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  className,
}: SegmentedControlProps<T>) {
  // Gaps and repeated values are dropped – one value, one option
  const options = useMemo(() => {
    const seen = new Set<string>();
    return (Array.isArray(rawOptions) ? rawOptions : []).filter((o): o is SegmentOption<T> => {
      if (!o || o.value == null || seen.has(String(o.value))) return false;
      seen.add(String(o.value));
      return true;
    });
  }, [rawOptions]);
  // Unknown sizes and variants fall back to the defaults
  const size = sizeProp === "sm" || sizeProp === "lg" ? sizeProp : "md";
  const variant = variantProp === "underline" ? variantProp : "tray";
  const [inner, setInner] = useState<T | undefined>(() => defaultValue ?? options.find((o) => !o.disabled)?.value);
  const current = value !== undefined ? value : inner;

  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  // Latest value without waiting for a render – dragging picks several options in one frame
  const latest = useRef(current);
  latest.current = current;
  const gliding = useRef(false);
  const glideTimer = useRef(0);
  const placed = useRef<T | undefined>(undefined);
  const press = useRef<{ id: number; touch: boolean; drag: boolean; x: number; moved: boolean } | null>(null);

  const buttons = () => Array.from(track.current?.querySelectorAll<HTMLElement>(":scope > .ui-seg__opt") ?? []);
  const activeIndex = options.findIndex((o) => o.value === current);
  const tabbable = activeIndex >= 0 ? activeIndex : options.findIndex((o) => !o.disabled);

  const select = (v: T) => {
    const opt = options.find((o) => o.value === v);
    if (!opt || opt.disabled || disabled || v === latest.current) return;
    latest.current = v;
    if (value === undefined) setInner(v);
    onChange?.(v);
  };

  /** Buttons get the width of their content, so a changed label or count makes them – and the control – glide to the new size */
  const measure = () => {
    const els = buttons();
    if (!els.length || !track.current) return;
    const cs = getComputedStyle(els[0]);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const widths = els.map((b) => (b.firstElementChild as HTMLElement).offsetWidth + pad);
    if (fullWidth) {
      track.current.style.setProperty("--ui-seg-min", \`\${Math.max(...widths)}px\`);
      els.forEach((b) => (b.style.width = ""));
    } else els.forEach((b, i) => (b.style.width = \`\${widths[i]}px\`));
  };

  /** Moves the pill (or line) under the active option. Without \`animate\` it follows at once – unless a glide is still running */
  const place = (animate: boolean) => {
    const t = track.current;
    const p = pill.current;
    if (!t || !p) return;
    const btn = t.querySelector<HTMLElement>(":scope > .ui-seg__opt[data-active]");
    if (!btn || !btn.offsetWidth) {
      p.style.opacity = "0";
      return;
    }
    let x = btn.offsetLeft;
    let w = btn.offsetWidth;
    // The line sits under the text only, not under the whole button
    if (variant === "underline") {
      const content = btn.firstElementChild as HTMLElement;
      x += content.offsetLeft;
      w = content.offsetWidth;
    }
    const instant = !p.dataset.ready || (!animate && !gliding.current);
    const prev = parseFloat(p.style.left) || 0;
    // The edge facing the target leads, the other one trails – the stretch
    if (!instant && x !== prev) p.dataset.dir = x > prev ? "right" : "left";
    if (instant) p.style.transition = "none";
    p.style.opacity = "1";
    p.style.left = \`\${x}px\`;
    p.style.right = \`\${t.clientWidth - x - w}px\`;
    if (instant) {
      p.dataset.ready = "1";
      void p.offsetWidth;
      p.style.transition = "";
    }
  };

  /** Soft edges only on the sides that can scroll */
  const fades = () => {
    const s = scroller.current;
    if (!s) return;
    const max = s.scrollWidth - s.clientWidth;
    root.current?.toggleAttribute("data-overflow", max > 1);
    s.style.setProperty("--ui-seg-fade-l", s.scrollLeft > 1 ? "24px" : "0px");
    s.style.setProperty("--ui-seg-fade-r", s.scrollLeft < max - 1 ? "24px" : "0px");
  };

  /** Keeps the active option in view when the control scrolls */
  const reveal = (smooth: boolean) => {
    const s = scroller.current;
    const t = track.current;
    const btn = t?.querySelector<HTMLElement>(":scope > .ui-seg__opt[data-active]");
    if (!s || !t || !btn || s.scrollWidth <= s.clientWidth + 1) return;
    const left = t.offsetLeft + btn.offsetLeft - (s.clientWidth - btn.offsetWidth) / 2;
    s.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };

  // Sizes: measured on mount and whenever a label, the container or the font changes
  useLayoutEffect(() => {
    const t = track.current;
    const s = scroller.current;
    if (!t || !s) return;
    const sync = () => {
      measure();
      place(false);
      fades();
    };
    sync();
    // Width transitions only after the first measure, so nothing grows in on load
    const ready = requestAnimationFrame(() => root.current?.setAttribute("data-ready", ""));
    // One frame later, so setting widths inside the observer never loops
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    });
    ro.observe(s);
    ro.observe(t);
    t.querySelectorAll(".ui-seg__opt, .ui-seg__content").forEach((el) => ro.observe(el));
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(ready);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.length, fullWidth, variant, size]);

  // A new value: the pill glides there, focus follows if it was inside, and a scrolling control brings it into view
  useLayoutEffect(() => {
    if (placed.current === current) return;
    const first = placed.current === undefined;
    placed.current = current;
    if (!first) {
      gliding.current = true;
      clearTimeout(glideTimer.current);
      glideTimer.current = window.setTimeout(() => (gliding.current = false), 440);
    }
    place(!first);
    reveal(!first);
    const t = track.current;
    if (!first && t && t.contains(document.activeElement)) buttons()[activeIndex]?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  useEffect(() => () => clearTimeout(glideTimer.current), []);

  /* ---------- Keyboard ---------- */

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = options.filter((o) => !o.disabled);
    if (!enabled.length || disabled) return;
    const prevKeys = kind === "radio" ? ["ArrowLeft", "ArrowUp"] : ["ArrowLeft"];
    const nextKeys = kind === "radio" ? ["ArrowRight", "ArrowDown"] : ["ArrowRight"];
    const at = enabled.findIndex((o) => o.value === latest.current);
    let target: SegmentOption<T> | undefined;
    if (prevKeys.includes(e.key)) target = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (nextKeys.includes(e.key)) target = enabled[(at + 1) % enabled.length];
    else if (e.key === "Home") target = enabled[0];
    else if (e.key === "End") target = enabled[enabled.length - 1];
    if (!target) return;
    e.preventDefault();
    select(target.value);
    buttons()[options.indexOf(target)]?.focus();
  };

  /* ---------- Pointer: press feedback and dragging across options ---------- */

  /** The option under (or nearest to) a horizontal pointer position */
  const optionAt = (clientX: number) => {
    let best = -1;
    let dist = Infinity;
    buttons().forEach((b, i) => {
      const r = b.getBoundingClientRect();
      const d = clientX < r.left ? r.left - clientX : clientX > r.right ? clientX - r.right : 0;
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return options[best];
  };

  const endPress = () => {
    press.current = null;
    root.current?.removeAttribute("data-pressed");
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    const opt = optionAt(e.clientX);
    if (!opt || opt.disabled) return;
    const touch = e.pointerType === "touch";
    // Touch: picks on lift (so swiping to scroll doesn't pick), but the pill itself can be dragged right away
    const drag = !touch || opt.value === latest.current;
    press.current = { id: e.pointerId, touch, drag, x: e.clientX, moved: false };
    if (drag) root.current?.setAttribute("data-pressed", "");
    if (!touch) {
      select(opt.value);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* capture is a nicety */
      }
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.moved && Math.abs(e.clientX - p.x) < (p.touch ? 8 : 3)) return;
    p.moved = true;
    if (!p.drag) return;
    const opt = optionAt(e.clientX);
    if (opt && !opt.disabled) select(opt.value);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    if (p.touch && !p.moved) {
      const opt = optionAt(e.clientX);
      if (opt) select(opt.value);
    }
    endPress();
  };

  const isTabs = kind === "tabs";

  return (
    <div
      ref={root}
      className={["ui-seg", className].filter(Boolean).join(" ")}
      data-size={size}
      data-variant={variant}
      data-full={fullWidth || undefined}
      data-disabled={disabled || undefined}
    >
      {/* React 19 hoists this into <head> once, no matter how many controls render */}
      <style href="ui-segmented-control" precedence="default">
        {css}
      </style>

      <div ref={scroller} className="ui-seg__scroller" onScroll={fades}>
        <div
          ref={track}
          className="ui-seg__track"
          role={isTabs ? "tablist" : "radiogroup"}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-disabled={disabled || undefined}
          aria-orientation={isTabs ? "horizontal" : undefined}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={endPress}
          onLostPointerCapture={endPress}
        >
          <span ref={pill} className="ui-seg__pill" aria-hidden="true" />
          {options.map((o, i) => {
            const active = i === activeIndex;
            // Without a label or icon the value names the option; NaN counts show nothing
            const label = o.label ?? (o.icon ? null : String(o.value));
            const count = countText(o.count);
            return (
              <button
                key={String(o.value)}
                type="button"
                className="ui-seg__opt"
                role={isTabs ? "tab" : "radio"}
                aria-checked={isTabs ? undefined : active}
                aria-selected={isTabs ? active : undefined}
                aria-controls={isTabs ? o.controls : undefined}
                aria-label={o.ariaLabel}
                data-active={active || undefined}
                disabled={o.disabled || disabled}
                tabIndex={i === tabbable ? 0 : -1}
                // Keyboard (Enter / Space) and screen readers – pointers are handled on the track
                onClick={() => select(o.value)}
              >
                <span className="ui-seg__content">
                  {o.icon && (
                    <span className="ui-seg__icon" onErrorCapture={(e) => ((e.target as HTMLElement).style.visibility = "hidden")}>
                      {o.icon}
                    </span>
                  )}
                  {label != null && (
                    // The semibold copy reserves the width; the two crossfade, so nothing shifts
                    <span className="ui-seg__label" dir="auto">
                      <span className="ui-seg__text">{label}</span>
                      <span className="ui-seg__text ui-seg__text-bold" aria-hidden="true">
                        {label}
                      </span>
                    </span>
                  )}
                  {count != null && count !== "" && (
                    <span key={String(count)} className="ui-seg__count">
                      {count}
                    </span>
                  )}
                  {o.badge != null && <span className="ui-seg__badge">{o.badge}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** 1284 → "1,284"; NaN and Infinity show nothing */
const countText = (c: number | string | undefined) => (typeof c === "number" ? (Number.isFinite(c) ? c.toLocaleString("en-US") : null) : c);

const css = /* css */ \`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-seg-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-seg-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-seg-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-seg {
  --ui-seg-tray: var(--aui-subtle, #f0f0f0);
  --ui-seg-pill: var(--aui-surface, #ffffff);
  --ui-seg-line: var(--aui-border, #ececec);
  --ui-seg-ink: var(--aui-ink, #171717);
  --ui-seg-text: var(--aui-ink, #404040);
  --ui-seg-soft: var(--aui-muted, #737373);
  --ui-seg-muted: var(--aui-muted, #8f8f8f);
  --ui-seg-count: rgba(0, 0, 0, 0.06);
  --ui-seg-accent: var(--aui-blue, #4fb0fe);
  --ui-seg-accent-soft: color-mix(in srgb, var(--aui-blue, #0190fe) 10%, transparent);
  --ui-seg-pill-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.06);
  --ui-seg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-seg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Size: md */
  --ui-seg-h: 30px;
  --ui-seg-px: 12px;
  --ui-seg-fs: 13.5px;
  --ui-seg-r: calc(var(--aui-radius, 10px) + 1px);
  --ui-seg-pad: 3px;
  --ui-seg-icon: 15px;
  --ui-seg-gap: 20px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: var(--ui-seg-r);
  background: var(--ui-seg-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-seg-fs);
  line-height: 1;
  color: var(--ui-seg-soft);
  -webkit-font-smoothing: antialiased;
}
.ui-seg[data-size="sm"] { --ui-seg-h: 26px; --ui-seg-px: 10px; --ui-seg-fs: 12.5px; --ui-seg-r: calc(var(--aui-radius, 10px) - 1px); --ui-seg-pad: 2px; --ui-seg-icon: 14px; --ui-seg-gap: 16px; }
.ui-seg[data-size="lg"] { --ui-seg-h: 36px; --ui-seg-px: 16px; --ui-seg-fs: 14px; --ui-seg-r: calc(var(--aui-radius, 10px) + 3px); --ui-seg-pad: 4px; --ui-seg-icon: 16px; --ui-seg-gap: 24px; }
.ui-seg[data-full] { display: flex; width: 100%; }
.ui-seg[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-seg *, .ui-seg *::before, .ui-seg *::after { box-sizing: border-box; }
:where(.ui-seg) button { margin: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-seg) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-seg__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-seg-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-seg-fade-l), #000 calc(100% - var(--ui-seg-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-seg-fade-l), #000 calc(100% - var(--ui-seg-fade-r)), transparent);
  transition: --ui-seg-fade-l 200ms ease, --ui-seg-fade-r 200ms ease;
}
.ui-seg__scroller::-webkit-scrollbar { display: none; }

.ui-seg__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the pill; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the pill */
.ui-seg[data-overflow] .ui-seg__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-seg[data-full] .ui-seg__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-seg-min), 1fr); }
.ui-seg[data-ready] .ui-seg__track { transition: --ui-seg-min 320ms var(--ui-seg-ease); }

/* An option */
.ui-seg__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-seg-h);
  padding: 0 var(--ui-seg-px);
  overflow: clip;
  border-radius: calc(var(--ui-seg-r) - var(--ui-seg-pad));
  white-space: nowrap;
  transition: color 200ms ease;
}
.ui-seg[data-ready]:not([data-full]) .ui-seg__opt { transition: color 200ms ease, width 320ms var(--ui-seg-ease); }
.ui-seg__opt[data-active] { color: var(--ui-seg-ink); }
.ui-seg__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-seg__opt:focus-visible { outline: 2px solid var(--ui-seg-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-seg__opt:not([data-active]):not(:disabled):hover { color: var(--ui-seg-text); }
}

.ui-seg__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-seg__icon { display: grid; place-items: center; width: var(--ui-seg-icon); height: var(--ui-seg-icon); }
.ui-seg__icon svg, .ui-seg__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-seg__icon { overflow: hidden; }
.ui-seg__icon img { display: block; object-fit: contain; }

/* Regular and semibold copies of the label crossfade */
.ui-seg__label { display: grid; justify-items: center; }
.ui-seg__text { grid-area: 1 / 1; font-weight: 500; transition: opacity 200ms ease; }
.ui-seg__text-bold { font-weight: 600; opacity: 0; }
.ui-seg__opt[data-active] .ui-seg__text { opacity: 0; }
.ui-seg__opt[data-active] .ui-seg__text-bold { opacity: 1; }

.ui-seg__count {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--ui-seg-count);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ui-seg-text);
  animation: ui-seg-in 260ms var(--ui-seg-ease) both;
}
.ui-seg[data-size="sm"] .ui-seg__count { min-width: 16px; height: 16px; padding: 0 4px; font-size: 10.5px; }
.ui-seg__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--ui-seg-accent-soft);
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-seg-accent);
}

/* The indicator: left and right edges glide separately – the one facing the target leads, so it stretches and settles */
.ui-seg__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--ui-seg-r) - var(--ui-seg-pad));
  background: var(--ui-seg-pill);
  box-shadow: var(--ui-seg-pill-shadow);
  opacity: 0;
  pointer-events: none;
  transition: left 380ms var(--ui-seg-ease), right 380ms var(--ui-seg-ease), scale 200ms var(--ui-seg-ease), opacity 160ms ease;
}
.ui-seg__pill[data-dir="right"] { transition-duration: 400ms, 270ms, 200ms, 160ms; }
.ui-seg__pill[data-dir="left"] { transition-duration: 270ms, 400ms, 200ms, 160ms; }
/* Press feedback: the pill gives a little while held or dragged */
.ui-seg[data-pressed]:not([data-variant="underline"]) .ui-seg__pill { scale: 0.97; }

/* Underline variant: text tabs on a hairline */
.ui-seg[data-variant="underline"] { --ui-seg-px: 2px; border-radius: 0; background: none; box-shadow: inset 0 -1px 0 var(--ui-seg-line); }
.ui-seg[data-variant="underline"] .ui-seg__scroller { padding: 0; }
.ui-seg[data-variant="underline"]:not([data-full]) .ui-seg__track { gap: var(--ui-seg-gap); }
.ui-seg[data-variant="underline"][data-full] { --ui-seg-px: 10px; }
.ui-seg[data-variant="underline"] .ui-seg__opt { height: calc(var(--ui-seg-h) + 6px); border-radius: 6px; }
.ui-seg[data-variant="underline"] .ui-seg__opt:focus-visible { outline-offset: -2px; }
.ui-seg[data-variant="underline"] .ui-seg__pill { top: auto; height: 2px; border-radius: 2px 2px 0 0; background: var(--ui-seg-ink); box-shadow: none; }

@keyframes ui-seg-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-seg[data-size] { --ui-seg-h: 40px; }
  .ui-seg[data-size="lg"] { --ui-seg-h: 44px; }
  .ui-seg[data-variant="underline"] .ui-seg__opt { height: var(--ui-seg-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-seg *, .ui-seg *::before, .ui-seg *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-seg {
  --ui-seg-tray: var(--aui-subtle, #111113);
  --ui-seg-pill: var(--aui-surface, #26262a);
  --ui-seg-line: var(--aui-border, #2a2a2e);
  --ui-seg-ink: var(--aui-ink, #ededed);
  --ui-seg-text: var(--aui-ink, #c8c8cc);
  --ui-seg-soft: var(--aui-muted, #8b8b92);
  --ui-seg-muted: var(--aui-muted, #8b8b92);
  --ui-seg-count: rgba(255, 255, 255, 0.08);
  --ui-seg-accent: var(--aui-blue, #4fb0fe);
  --ui-seg-accent-soft: color-mix(in srgb, var(--aui-blue, #4fb0fe) 14%, transparent);
  --ui-seg-pill-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-seg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"})))})}}));
