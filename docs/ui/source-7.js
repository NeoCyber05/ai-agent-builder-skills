System.register([],(function(n,e){"use strict";return{execute:(function(){n("l",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/*
 * Logo Marquee (clean) – the endless "Trusted by" strip for landing pages, in a single self-contained file.
 * A calm white section: smaller marks in a quiet gray, generous even spacing instead of any lines, and long, soft
 * edge fades. Every row repeats its logos as often as the width needs and slides by a measured set width, so the
 * wrap has no gap and no jump. Speed is in px per second, the same on a phone and on a wide screen. One
 * requestAnimationFrame loop owns a velocity per row: hovering or focusing the strip eases it down to a stop,
 * leaving speeds it back up, and dragging or swiping scrubs it with inertia before it settles back into its own
 * pace. Only the logo under the pointer lifts to its brand colour. It only runs while on screen, and
 * prefers-reduced-motion shows a static, wrapping row instead. The styles are injected below.
 */

export type MarqueeLogo = {
  /** Brand name – the accessible name, and the visible label when \`labels\` is on */
  name: string;
  /** The mark, ideally an <svg> with fill="currentColor" so it follows the muted colour */
  svg?: ReactNode;
  /** An image instead of \`svg\` (shown grayscale until hovered when \`grayscale\` is on) */
  src?: string;
  /** Brand colour the mark lifts to on hover, e.g. "#635BFF" – leave out for black marks like Vercel or GitHub */
  color?: string;
  /** Optical size correction, e.g. 0.9 for a heavy round mark – 1 by default */
  scale?: number;
  /** Turns the logo into a link */
  href?: string;
};

export type LogoMarqueeProps = {
  logos: MarqueeLogo[];
  /** Pixels per second, independent of the strip's width */
  speed?: number;
  /** Which way the first row runs; a second row runs the other way */
  direction?: "left" | "right";
  /** 1, or 2 for a second row in the opposite direction (the logos are split between the rows) */
  rows?: 1 | 2;
  /** Space between logos in px (smaller on narrow containers) */
  gap?: number;
  /** Ease to a stop while the pointer is over the strip or it has keyboard focus */
  pauseOnHover?: boolean;
  /** Muted, colourless logos that lift to full colour on hover */
  grayscale?: boolean;
  /** Show the brand name under each mark or beside it, like a wordmark */
  labels?: "none" | "below" | "beside";
  /** Accessible name of the strip */
  label?: string;
  className?: string;
};

type Row = {
  logos: MarqueeLogo[];
  /** Run direction: 1 = content moves left, -1 = right */
  dir: 1 | -1;
};

/** Motion state of one row, kept outside React so the loop never re-renders */
type RowState = {
  x: number;
  v: number;
  /** Width of one set, including its trailing gap – the wrap distance */
  w: number;
  drag: null | { id: number; lastX: number; lastT: number; moved: number; captured: boolean };
  /** Pending nudge (px) to bring a focused logo into view */
  seek: number;
};

/** First letter of a name as a whole grapheme, so "🦊 Fox" gives 🦊 and "Ølafur" gives Ø */
function initial(name: string) {
  const text = name.trim();
  if (!text) return "?";
  const first =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)[Symbol.iterator]().next().value?.segment
      : Array.from(text)[0];
  return (first ?? "?").toLocaleUpperCase();
}

/**
 * The mark: the svg, else the image, else – when there is no visible name next to it – a letter tile, so a logo
 * without artwork (or with an image that fails to load) never leaves an empty gap in the strip.
 */
function Mark({ logo, named }: { logo: MarqueeLogo; named: boolean }) {
  const [failed, setFailed] = useState(false);
  const mark = logo.svg ?? (logo.src && !failed ? <img src={logo.src} alt="" draggable={false} onError={() => setFailed(true)} /> : null);
  if (!mark && named) return null;
  return (
    <span className="ui-lmc__mark" aria-hidden="true">
      {mark ?? <span className="ui-lmc__tile">{initial(logo.name)}</span>}
    </span>
  );
}

const mod = (n: number, m: number) => (m > 0 ? ((n % m) + m) % m : 0);
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export function LogoMarquee({
  logos,
  speed = 40,
  direction = "left",
  rows = 1,
  gap = 56,
  pauseOnHover = true,
  grayscale = true,
  labels = "none",
  label = "Logos of companies using the product",
  className,
}: LogoMarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const sets = useRef<(HTMLUListElement | null)[]>([]);
  const views = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef<RowState[]>([]);
  const hover = useRef(false);
  const focus = useRef(false);
  const [copies, setCopies] = useState<number[]>([]);
  const [reduced, setReduced] = useState(false);

  // Two rows split the logos alternately, so each row shows different brands
  const split: Row[] =
    rows === 2 && logos.length > 1
      ? [
          { logos: logos.filter((_, i) => i % 2 === 0), dir: direction === "left" ? 1 : -1 },
          { logos: logos.filter((_, i) => i % 2 === 1), dir: direction === "left" ? -1 : 1 },
        ]
      : [{ logos, dir: direction === "left" ? 1 : -1 }];

  // Latest props for the loop without restarting it
  const live = useRef({ speed, pauseOnHover, split });
  live.current = { speed, pauseOnHover, split };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Measure every row: one set's width and how many copies cover the viewport plus one wrap
  useEffect(() => {
    if (reduced) return;
    const measure = () => {
      const next = split.map((_, i) => {
        const set = sets.current[i];
        const view = views.current[i];
        if (!set || !view) return 2;
        const w = set.getBoundingClientRect().width;
        const s = (state.current[i] ??= { x: i * w * 0.5, v: 0, w, drag: null, seek: 0 });
        // Keep the same spot within the set when the width changes (container query, font load)
        if (s.w > 0 && w > 0 && s.w !== w) s.x = (s.x / s.w) * w;
        s.w = w;
        return w > 0 ? Math.ceil(view.clientWidth / w) + 1 : 2;
      });
      setCopies((prev) => (prev.length === next.length && prev.every((c, i) => c === next[i]) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const el of [...sets.current, ...views.current]) if (el) ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, split.length, logos, gap, labels]);

  // The loop: one velocity per row that eases toward its target, so stops and starts are never abrupt
  useEffect(() => {
    const el = root.current;
    if (reduced || !el) return;
    let raf = 0;
    let last = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const { speed, pauseOnHover, split } = live.current;
      const stopped = pauseOnHover && (hover.current || focus.current);
      split.forEach((row, i) => {
        const s = state.current[i];
        const track = tracks.current[i];
        if (!s || !track || s.w <= 0) return;
        if (!s.drag) {
          const target = stopped ? 0 : speed * row.dir;
          // A fling coasts out; slowing down for hover is a little quicker than winding back up
          const fling = Math.abs(s.v - target) > Math.max(120, speed * 2);
          const tau = fling ? 0.55 : stopped ? 0.32 : 0.7;
          s.v += (target - s.v) * (1 - Math.exp(-dt / tau));
          s.x += s.v * dt;
          if (s.seek) {
            const step = s.seek * (1 - Math.exp(-dt / 0.12));
            s.x += step;
            s.seek = Math.abs(s.seek - step) < 0.5 ? 0 : s.seek - step;
          }
        }
        s.x = mod(s.x, s.w);
        track.style.transform = \`translate3d(\${-s.x}px, 0, 0)\`;
      });
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    // Runs only while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  /* ---------- Drag / swipe ---------- */

  const onPointerDown = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    if (!s || (e.pointerType === "mouse" && e.button !== 0)) return;
    s.drag = { id: e.pointerId, lastX: e.clientX, lastT: e.timeStamp, moved: 0, captured: false };
    s.v = 0;
  };

  const onPointerMove = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.lastX;
    const dt = Math.max(1, e.timeStamp - d.lastT) / 1000;
    d.moved += Math.abs(dx);
    // Capture only once it is clearly a drag, so plain clicks on links still work
    if (!d.captured && d.moved > 4) {
      d.captured = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.setAttribute("data-dragging", "");
    }
    s.x -= dx;
    // Smoothed release velocity in px/s
    s.v = s.v * 0.6 + (-dx / dt) * 0.4;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };

  const onPointerUp = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    // A pause before letting go means no fling
    if (e.timeStamp - d.lastT > 80) s.v = 0;
    s.v = clamp(s.v, -2400, 2400);
    s.drag = null;
    e.currentTarget.removeAttribute("data-dragging");
    if (d.captured) {
      // Swallow the click that ends a drag, so a link under the pointer doesn't open
      const view = e.currentTarget;
      const stop = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      view.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => view.removeEventListener("click", stop, { capture: true }), 0);
    }
  };

  /* ---------- Keyboard: a focused logo is nudged into view ---------- */

  const onFocusItem = (i: number) => (e: React.FocusEvent<HTMLElement>) => {
    const s = state.current[i];
    const view = views.current[i];
    if (reduced || !s || !view) return;
    const v = view.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const pad = Math.min(96, v.width * 0.15);
    if (r.left < v.left + pad) s.seek = r.left - (v.left + pad);
    else if (r.right > v.right - pad) s.seek = r.right - (v.right - pad);
  };

  const item = (logo: MarqueeLogo, i: number, interactive: boolean, index: number) => {
    const body = (
      <>
        <Mark logo={logo} named={labels !== "none"} />
        {labels !== "none" ? (
          <span className="ui-lmc__name" title={logo.name}>
            {logo.name}
          </span>
        ) : (
          <span className="ui-lmc__sr">{logo.name}</span>
        )}
      </>
    );
    return (
      <li
        // Index in the key too – two logos may share a name
        key={\`\${index}-\${logo.name}\`}
        className="ui-lmc__item"
        style={{ "--ui-lmc-brand": logo.color, "--ui-lmc-scale": logo.scale } as CSSProperties}
      >
        {logo.href ? (
          <a
            className="ui-lmc__link"
            href={logo.href}
            draggable={false}
            tabIndex={interactive ? undefined : -1}
            onFocus={interactive ? onFocusItem(i) : undefined}
          >
            {body}
          </a>
        ) : (
          <span className="ui-lmc__link">{body}</span>
        )}
      </li>
    );
  };

  /* ---------- Keyboard: arrows step between linked logos, or scrub a strip without links ---------- */

  const hasLinks = logos.some((l) => l.href);
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const back = e.key === "ArrowLeft";
    if (e.target instanceof HTMLAnchorElement) {
      const list = Array.from(e.target.closest("ul")?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
      const next = list[list.indexOf(e.target) + (back ? -1 : 1)];
      if (next) {
        e.preventDefault();
        next.focus();
      }
      return;
    }
    if (reduced || e.target !== e.currentTarget) return;
    e.preventDefault();
    for (const s of state.current) if (s) s.seek += back ? -160 : 160;
  };

  // Nothing to show – no empty, labelled region
  if (logos.length === 0) return null;

  const vars = { "--ui-lmc-gap": \`\${gap}px\` } as CSSProperties;
  const cls = ["ui-lmc", className].filter(Boolean).join(" ");

  return (
    <>
      <style href="ui-logo-marquee-clean" precedence="default">
        {css}
      </style>
      <div
        ref={root}
        className={cls}
        style={vars}
        role="region"
        aria-label={label}
        // Without links the strip itself is one tab stop: focus pauses it and the arrows scrub it
        tabIndex={!hasLinks && !reduced ? 0 : undefined}
        onKeyDown={onKeyDown}
        data-labels={labels}
        data-grayscale={grayscale || undefined}
        data-static={reduced || undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") hover.current = true;
        }}
        onPointerLeave={() => (hover.current = false)}
        // Keyboard focus stops the strip; a mouse click that focuses a link does not
        onFocus={(e) => (focus.current = e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focus.current = false;
        }}
      >
        {reduced ? (
          // Reduced motion: one calm, wrapping row – nothing moves
          <ul className="ui-lmc__wrap">{logos.map((l, k) => item(l, 0, true, k))}</ul>
        ) : (
          split.map((row, i) => (
            <div
              key={i}
              ref={(n) => {
                views.current[i] = n;
              }}
              className="ui-lmc__row"
              onPointerDown={onPointerDown(i)}
              onPointerMove={onPointerMove(i)}
              onPointerUp={onPointerUp(i)}
              onPointerCancel={onPointerUp(i)}
            >
              <div
                ref={(n) => {
                  tracks.current[i] = n;
                }}
                className="ui-lmc__track"
              >
                {Array.from({ length: Math.max(2, copies[i] ?? 2) }, (_, c) => (
                  <ul
                    key={c}
                    ref={
                      c === 0
                        ? (n) => {
                            sets.current[i] = n;
                          }
                        : undefined
                    }
                    className="ui-lmc__set"
                    // Only the first set is read out and reachable by Tab; the copies are decoration
                    aria-hidden={c > 0 || undefined}
                    inert={c > 0 || undefined}
                  >
                    {row.logos.map((l, k) => item(l, i, c === 0, k))}
                  </ul>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-lmc {
  --ui-lmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-lmc-h: 24px;
  --ui-lmc-g: var(--ui-lmc-gap, 56px);
  --ui-lmc-row-gap: 24px;
  --ui-lmc-fade: min(20%, 168px);
  --ui-lmc-muted: rgba(0, 0, 0, 0.36);
  --ui-lmc-ink: rgba(0, 0, 0, 0.88);
  --ui-lmc-label: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-lmc-dim: 0.6;
  --ui-lmc-accent: var(--aui-info, #0070d6);
  --ui-lmc-tile: #fff;
  --ui-lmc-tile-ink: rgba(0, 0, 0, 0.61);
  --ui-lmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-lmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  gap: var(--ui-lmc-row-gap);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-lmc *, .ui-lmc *::before, .ui-lmc *::after { box-sizing: border-box; }
/* Narrow containers (phones): smaller logos, tighter gaps */
@container (max-width: 520px) {
  .ui-lmc__row, .ui-lmc__wrap { --ui-lmc-h: 20px; --ui-lmc-g: calc(var(--ui-lmc-gap, 56px) * 0.62); }
  .ui-lmc { --ui-lmc-row-gap: 20px; }
}

.ui-lmc__row {
  overflow: hidden;
  /* Vertical page scroll stays native; horizontal swipes scrub the strip */
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  /* A long, eased fade – the marks dissolve into the white instead of hitting an edge */
  -webkit-mask-image: linear-gradient(90deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-lmc-fade) * 0.4), #000 var(--ui-lmc-fade), #000 calc(100% - var(--ui-lmc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-lmc-fade) * 0.4), transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-lmc-fade) * 0.4), #000 var(--ui-lmc-fade), #000 calc(100% - var(--ui-lmc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-lmc-fade) * 0.4), transparent 100%);
  /* Room for focus rings so they aren't clipped */
  padding-block: 8px;
}
.ui-lmc__row[data-dragging] { cursor: grabbing; }
.ui-lmc__track {
  display: flex;
  width: max-content;
  will-change: transform;
}
.ui-lmc__set,
.ui-lmc__wrap {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ui-lmc__set { flex: none; }
/* Every logo carries its gap on the right, so one set's width is exactly the wrap distance */
.ui-lmc__item { flex: none; margin-inline-end: var(--ui-lmc-g); }

.ui-lmc__link {
  display: flex;
  align-items: center;
  gap: calc(var(--ui-lmc-h) * 0.36);
  border-radius: 6px;
  color: var(--ui-lmc-muted);
  text-decoration: none;
  transition: color 240ms var(--ui-lmc-ease), opacity 240ms var(--ui-lmc-ease);
  -webkit-user-drag: none;
}
.ui-lmc[data-labels="below"] .ui-lmc__link { flex-direction: column; gap: 8px; }
.ui-lmc:focus-visible { outline: 2px solid var(--ui-lmc-focus); outline-offset: -2px; }
.ui-lmc__link:focus-visible { outline: 2px solid var(--ui-lmc-focus); outline-offset: 2px; }

/* Consistent optical height: every mark fills the same box, nudged by its own scale */
.ui-lmc__mark {
  display: grid;
  place-items: center;
  height: var(--ui-lmc-h);
  transition: color 240ms var(--ui-lmc-ease);
}
.ui-lmc__mark > svg,
.ui-lmc__mark > img {
  display: block;
  height: calc(var(--ui-lmc-h) * var(--ui-lmc-scale, 1));
  width: auto;
  max-width: calc(var(--ui-lmc-h) * 5);
  pointer-events: none;
}
.ui-lmc__name {
  /* A long company name ends in an ellipsis; the full name is in the title */
  max-width: calc(var(--ui-lmc-h) * 9);
  overflow: hidden;
  font-size: calc(var(--ui-lmc-h) * 0.66);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* A logo without artwork: a small white tile with a hairline shadow and its first letter */
.ui-lmc__tile {
  display: grid;
  place-items: center;
  width: var(--ui-lmc-h);
  height: var(--ui-lmc-h);
  border-radius: 6px;
  background: var(--ui-lmc-tile);
  box-shadow: var(--ui-lmc-shadow);
  color: var(--ui-lmc-tile-ink);
  font-size: calc(var(--ui-lmc-h) * 0.5);
  font-weight: 500;
  line-height: 1;
}
.ui-lmc[data-labels="below"] .ui-lmc__name {
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: 0;
  color: var(--ui-lmc-label);
}
.ui-lmc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Grayscale: quiet gray marks, images without colour – the hovered logo lifts to its brand colour */
.ui-lmc[data-grayscale] .ui-lmc__mark > img { filter: grayscale(1); opacity: 0.5; transition: filter 240ms var(--ui-lmc-ease), opacity 240ms var(--ui-lmc-ease); }
.ui-lmc:not([data-grayscale]) .ui-lmc__mark { color: var(--ui-lmc-brand, var(--ui-lmc-ink)); }
.ui-lmc:not([data-grayscale]) .ui-lmc__link { color: var(--ui-lmc-ink); }
@media (hover: hover) {
  .ui-lmc__link:hover,
  .ui-lmc__link:focus-visible { color: var(--ui-lmc-ink); }
  .ui-lmc[data-grayscale] .ui-lmc__link:hover .ui-lmc__mark,
  .ui-lmc[data-grayscale] .ui-lmc__link:focus-visible .ui-lmc__mark { color: var(--ui-lmc-brand, var(--ui-lmc-ink)); }
  .ui-lmc[data-grayscale] .ui-lmc__link:hover img { filter: none; opacity: 1; }
  /* Full colour: the others step back while one is hovered */
  .ui-lmc:not([data-grayscale]) .ui-lmc__set:has(.ui-lmc__link:hover) .ui-lmc__link:not(:hover) { opacity: var(--ui-lmc-dim); }
  /* No colour flicker under the pointer while scrubbing */
  .ui-lmc[data-grayscale] .ui-lmc__row[data-dragging] .ui-lmc__link { color: var(--ui-lmc-muted); }
  .ui-lmc[data-grayscale] .ui-lmc__row[data-dragging] .ui-lmc__mark { color: inherit; }
}

/* Reduced motion: a static, centred, wrapping row */
.ui-lmc__wrap {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: calc(var(--ui-lmc-g) * 0.5);
  padding: 8px 16px;
}
.ui-lmc__wrap .ui-lmc__item { margin-inline: calc(var(--ui-lmc-g) * 0.5); }

@media (pointer: coarse) {
  /* Bigger touch targets for linked logos */
  a.ui-lmc__link { min-height: 44px; padding-inline: 4px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-lmc__link, .ui-lmc__mark, .ui-lmc__mark > img { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lmc {
  --ui-lmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-lmc-muted: rgba(255, 255, 255, 0.4);
  --ui-lmc-ink: rgba(255, 255, 255, 0.88);
  --ui-lmc-label: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-lmc-accent: var(--aui-info, #4fb0fe);
  --ui-lmc-tile: #1c1c1e;
  --ui-lmc-tile-ink: rgba(255, 255, 255, 0.61);
  --ui-lmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("a",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/*
 * Logo Marquee – the endless "Trusted by" strip for landing pages, in a single self-contained file.
 * Every row repeats its logos as often as the width needs and slides by a measured set width, so the wrap has no
 * gap and no jump. Speed is in px per second, the same on a phone and on a wide screen. One requestAnimationFrame
 * loop owns a velocity per row: hovering or focusing the strip eases it down to a stop, leaving speeds it back up,
 * and dragging or swiping scrubs it with inertia before it settles back into its own pace. Logos sit muted and
 * monochrome; the one under the pointer lifts to full colour. It only runs while on screen, and
 * prefers-reduced-motion shows a static, wrapping row instead. The styles are injected below.
 */

export type MarqueeLogo = {
  /** Brand name – the accessible name, and the visible label when \`labels\` is on */
  name: string;
  /** The mark, ideally an <svg> with fill="currentColor" so it follows the muted colour */
  svg?: ReactNode;
  /** An image instead of \`svg\` (shown grayscale until hovered when \`grayscale\` is on) */
  src?: string;
  /** Brand colour the mark lifts to on hover, e.g. "#635BFF" – leave out for black marks like Vercel or GitHub */
  color?: string;
  /** Optical size correction, e.g. 0.9 for a heavy round mark – 1 by default */
  scale?: number;
  /** Turns the logo into a link */
  href?: string;
};

export type LogoMarqueeProps = {
  logos: MarqueeLogo[];
  /** Pixels per second, independent of the strip's width */
  speed?: number;
  /** Which way the first row runs; a second row runs the other way */
  direction?: "left" | "right";
  /** 1, or 2 for a second row in the opposite direction (the logos are split between the rows) */
  rows?: 1 | 2;
  /** Space between logos in px (smaller on narrow containers) */
  gap?: number;
  /** Ease to a stop while the pointer is over the strip or it has keyboard focus */
  pauseOnHover?: boolean;
  /** Muted, colourless logos that lift to full colour on hover */
  grayscale?: boolean;
  /** Show the brand name under each mark or beside it, like a wordmark */
  labels?: "none" | "below" | "beside";
  /** Accessible name of the strip */
  label?: string;
  className?: string;
};

type Row = {
  logos: MarqueeLogo[];
  /** Run direction: 1 = content moves left, -1 = right */
  dir: 1 | -1;
};

/** Motion state of one row, kept outside React so the loop never re-renders */
type RowState = {
  x: number;
  v: number;
  /** Width of one set, including its trailing gap – the wrap distance */
  w: number;
  drag: null | { id: number; lastX: number; lastT: number; moved: number; captured: boolean };
  /** Pending nudge (px) to bring a focused logo into view */
  seek: number;
};

/** First letter of a name as a whole grapheme, so "🦊 Fox" gives 🦊 and "Ølafur" gives Ø */
function initial(name: string) {
  const text = name.trim();
  if (!text) return "?";
  const first =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)[Symbol.iterator]().next().value?.segment
      : Array.from(text)[0];
  return (first ?? "?").toLocaleUpperCase();
}

/**
 * The mark: the svg, else the image, else – when there is no visible name next to it – a letter tile, so a logo
 * without artwork (or with an image that fails to load) never leaves an empty gap in the strip.
 */
function Mark({ logo, named }: { logo: MarqueeLogo; named: boolean }) {
  const [failed, setFailed] = useState(false);
  const mark = logo.svg ?? (logo.src && !failed ? <img src={logo.src} alt="" draggable={false} onError={() => setFailed(true)} /> : null);
  if (!mark && named) return null;
  return (
    <span className="ui-lm__mark" aria-hidden="true">
      {mark ?? <span className="ui-lm__tile">{initial(logo.name)}</span>}
    </span>
  );
}

const mod = (n: number, m: number) => (m > 0 ? ((n % m) + m) % m : 0);
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export function LogoMarquee({
  logos,
  speed = 40,
  direction = "left",
  rows = 1,
  gap = 56,
  pauseOnHover = true,
  grayscale = true,
  labels = "none",
  label = "Logos of companies using the product",
  className,
}: LogoMarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const sets = useRef<(HTMLUListElement | null)[]>([]);
  const views = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef<RowState[]>([]);
  const hover = useRef(false);
  const focus = useRef(false);
  const [copies, setCopies] = useState<number[]>([]);
  const [reduced, setReduced] = useState(false);

  // Two rows split the logos alternately, so each row shows different brands
  const split: Row[] =
    rows === 2 && logos.length > 1
      ? [
          { logos: logos.filter((_, i) => i % 2 === 0), dir: direction === "left" ? 1 : -1 },
          { logos: logos.filter((_, i) => i % 2 === 1), dir: direction === "left" ? -1 : 1 },
        ]
      : [{ logos, dir: direction === "left" ? 1 : -1 }];

  // Latest props for the loop without restarting it
  const live = useRef({ speed, pauseOnHover, split });
  live.current = { speed, pauseOnHover, split };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Measure every row: one set's width and how many copies cover the viewport plus one wrap
  useEffect(() => {
    if (reduced) return;
    const measure = () => {
      const next = split.map((_, i) => {
        const set = sets.current[i];
        const view = views.current[i];
        if (!set || !view) return 2;
        const w = set.getBoundingClientRect().width;
        const s = (state.current[i] ??= { x: i * w * 0.5, v: 0, w, drag: null, seek: 0 });
        // Keep the same spot within the set when the width changes (container query, font load)
        if (s.w > 0 && w > 0 && s.w !== w) s.x = (s.x / s.w) * w;
        s.w = w;
        return w > 0 ? Math.ceil(view.clientWidth / w) + 1 : 2;
      });
      setCopies((prev) => (prev.length === next.length && prev.every((c, i) => c === next[i]) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const el of [...sets.current, ...views.current]) if (el) ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, split.length, logos, gap, labels]);

  // The loop: one velocity per row that eases toward its target, so stops and starts are never abrupt
  useEffect(() => {
    const el = root.current;
    if (reduced || !el) return;
    let raf = 0;
    let last = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const { speed, pauseOnHover, split } = live.current;
      const stopped = pauseOnHover && (hover.current || focus.current);
      split.forEach((row, i) => {
        const s = state.current[i];
        const track = tracks.current[i];
        if (!s || !track || s.w <= 0) return;
        if (!s.drag) {
          const target = stopped ? 0 : speed * row.dir;
          // A fling coasts out; slowing down for hover is a little quicker than winding back up
          const fling = Math.abs(s.v - target) > Math.max(120, speed * 2);
          const tau = fling ? 0.55 : stopped ? 0.32 : 0.7;
          s.v += (target - s.v) * (1 - Math.exp(-dt / tau));
          s.x += s.v * dt;
          if (s.seek) {
            const step = s.seek * (1 - Math.exp(-dt / 0.12));
            s.x += step;
            s.seek = Math.abs(s.seek - step) < 0.5 ? 0 : s.seek - step;
          }
        }
        s.x = mod(s.x, s.w);
        track.style.transform = \`translate3d(\${-s.x}px, 0, 0)\`;
      });
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    // Runs only while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  /* ---------- Drag / swipe ---------- */

  const onPointerDown = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    if (!s || (e.pointerType === "mouse" && e.button !== 0)) return;
    s.drag = { id: e.pointerId, lastX: e.clientX, lastT: e.timeStamp, moved: 0, captured: false };
    s.v = 0;
  };

  const onPointerMove = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.lastX;
    const dt = Math.max(1, e.timeStamp - d.lastT) / 1000;
    d.moved += Math.abs(dx);
    // Capture only once it is clearly a drag, so plain clicks on links still work
    if (!d.captured && d.moved > 4) {
      d.captured = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.setAttribute("data-dragging", "");
    }
    s.x -= dx;
    // Smoothed release velocity in px/s
    s.v = s.v * 0.6 + (-dx / dt) * 0.4;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };

  const onPointerUp = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    // A pause before letting go means no fling
    if (e.timeStamp - d.lastT > 80) s.v = 0;
    s.v = clamp(s.v, -2400, 2400);
    s.drag = null;
    e.currentTarget.removeAttribute("data-dragging");
    if (d.captured) {
      // Swallow the click that ends a drag, so a link under the pointer doesn't open
      const view = e.currentTarget;
      const stop = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      view.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => view.removeEventListener("click", stop, { capture: true }), 0);
    }
  };

  /* ---------- Keyboard: a focused logo is nudged into view ---------- */

  const onFocusItem = (i: number) => (e: React.FocusEvent<HTMLElement>) => {
    const s = state.current[i];
    const view = views.current[i];
    if (reduced || !s || !view) return;
    const v = view.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const pad = Math.min(96, v.width * 0.15);
    if (r.left < v.left + pad) s.seek = r.left - (v.left + pad);
    else if (r.right > v.right - pad) s.seek = r.right - (v.right - pad);
  };

  const item = (logo: MarqueeLogo, i: number, interactive: boolean, index: number) => {
    const body = (
      <>
        <Mark logo={logo} named={labels !== "none"} />
        {labels !== "none" ? (
          <span className="ui-lm__name" title={logo.name}>
            {logo.name}
          </span>
        ) : (
          <span className="ui-lm__sr">{logo.name}</span>
        )}
      </>
    );
    return (
      <li
        // Index in the key too – two logos may share a name
        key={\`\${index}-\${logo.name}\`}
        className="ui-lm__item"
        style={{ "--ui-lm-brand": logo.color, "--ui-lm-scale": logo.scale } as CSSProperties}
      >
        {logo.href ? (
          <a
            className="ui-lm__link"
            href={logo.href}
            draggable={false}
            tabIndex={interactive ? undefined : -1}
            onFocus={interactive ? onFocusItem(i) : undefined}
          >
            {body}
          </a>
        ) : (
          <span className="ui-lm__link">{body}</span>
        )}
      </li>
    );
  };

  /* ---------- Keyboard: arrows step between linked logos, or scrub a strip without links ---------- */

  const hasLinks = logos.some((l) => l.href);
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const back = e.key === "ArrowLeft";
    if (e.target instanceof HTMLAnchorElement) {
      const list = Array.from(e.target.closest("ul")?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
      const next = list[list.indexOf(e.target) + (back ? -1 : 1)];
      if (next) {
        e.preventDefault();
        next.focus();
      }
      return;
    }
    if (reduced || e.target !== e.currentTarget) return;
    e.preventDefault();
    for (const s of state.current) if (s) s.seek += back ? -160 : 160;
  };

  // Nothing to show – no empty, labelled region
  if (logos.length === 0) return null;

  const vars = { "--ui-lm-gap": \`\${gap}px\` } as CSSProperties;
  const cls = ["ui-lm", className].filter(Boolean).join(" ");

  return (
    <>
      <style href="ui-logo-marquee" precedence="default">
        {css}
      </style>
      <div
        ref={root}
        className={cls}
        style={vars}
        role="region"
        aria-label={label}
        // Without links the strip itself is one tab stop: focus pauses it and the arrows scrub it
        tabIndex={!hasLinks && !reduced ? 0 : undefined}
        onKeyDown={onKeyDown}
        data-labels={labels}
        data-grayscale={grayscale || undefined}
        data-static={reduced || undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") hover.current = true;
        }}
        onPointerLeave={() => (hover.current = false)}
        // Keyboard focus stops the strip; a mouse click that focuses a link does not
        onFocus={(e) => (focus.current = e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focus.current = false;
        }}
      >
        {reduced ? (
          // Reduced motion: one calm, wrapping row – nothing moves
          <ul className="ui-lm__wrap">{logos.map((l, k) => item(l, 0, true, k))}</ul>
        ) : (
          split.map((row, i) => (
            <div
              key={i}
              ref={(n) => {
                views.current[i] = n;
              }}
              className="ui-lm__row"
              onPointerDown={onPointerDown(i)}
              onPointerMove={onPointerMove(i)}
              onPointerUp={onPointerUp(i)}
              onPointerCancel={onPointerUp(i)}
            >
              <div
                ref={(n) => {
                  tracks.current[i] = n;
                }}
                className="ui-lm__track"
              >
                {Array.from({ length: Math.max(2, copies[i] ?? 2) }, (_, c) => (
                  <ul
                    key={c}
                    ref={
                      c === 0
                        ? (n) => {
                            sets.current[i] = n;
                          }
                        : undefined
                    }
                    className="ui-lm__set"
                    // Only the first set is read out and reachable by Tab; the copies are decoration
                    aria-hidden={c > 0 || undefined}
                    inert={c > 0 || undefined}
                  >
                    {row.logos.map((l, k) => item(l, i, c === 0, k))}
                  </ul>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-lm {
  --ui-lm-h: 28px;
  --ui-lm-g: var(--ui-lm-gap, 56px);
  --ui-lm-row-gap: 20px;
  --ui-lm-fade: min(14%, 120px);
  --ui-lm-muted: #9a9a9a;
  --ui-lm-ink: #171717;
  --ui-lm-label: var(--aui-muted, #8f8f8f);
  --ui-lm-dim: 0.75;
  --ui-lm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-lm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  gap: var(--ui-lm-row-gap);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}
/* Narrow containers (phones): smaller logos, tighter gaps */
@container (max-width: 520px) {
  .ui-lm__row, .ui-lm__wrap { --ui-lm-h: 22px; --ui-lm-g: calc(var(--ui-lm-gap, 56px) * 0.62); }
}

.ui-lm__row {
  overflow: hidden;
  /* Vertical page scroll stays native; horizontal swipes scrub the strip */
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  /* Room for focus rings so they aren't clipped */
  padding-block: 6px;
}
.ui-lm__row[data-dragging] { cursor: grabbing; }
.ui-lm__track {
  display: flex;
  width: max-content;
  will-change: transform;
}
.ui-lm__set,
.ui-lm__wrap {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ui-lm__set { flex: none; }
/* Every logo carries its gap on the right, so one set's width is exactly the wrap distance */
.ui-lm__item { flex: none; margin-inline-end: var(--ui-lm-g); }

.ui-lm__link {
  display: flex;
  align-items: center;
  gap: calc(var(--ui-lm-h) * 0.32);
  border-radius: 8px;
  color: var(--ui-lm-muted);
  text-decoration: none;
  transition: color 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease), filter 260ms var(--ui-lm-ease);
  -webkit-user-drag: none;
}
.ui-lm[data-labels="below"] .ui-lm__link { flex-direction: column; gap: 8px; }
.ui-lm:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: -2px; }
.ui-lm__link:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: 2px; }

/* Consistent optical height: every mark fills the same box, nudged by its own scale */
.ui-lm__mark {
  display: grid;
  place-items: center;
  height: var(--ui-lm-h);
  transition: color 260ms var(--ui-lm-ease);
}
.ui-lm__mark > svg,
.ui-lm__mark > img {
  display: block;
  height: calc(var(--ui-lm-h) * var(--ui-lm-scale, 1));
  width: auto;
  max-width: calc(var(--ui-lm-h) * 5);
  pointer-events: none;
}
.ui-lm__name {
  /* A long company name ends in an ellipsis; the full name is in the title */
  max-width: calc(var(--ui-lm-h) * 9);
  overflow: hidden;
  font-size: calc(var(--ui-lm-h) * 0.68);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-lm__tile {
  display: grid;
  place-items: center;
  width: var(--ui-lm-h);
  height: var(--ui-lm-h);
  border-radius: calc(var(--ui-lm-h) * 0.26);
  background: color-mix(in srgb, currentColor 14%, transparent);
  font-size: calc(var(--ui-lm-h) * 0.5);
  font-weight: 600;
  line-height: 1;
}
.ui-lm[data-labels="below"] .ui-lm__name {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--ui-lm-label);
}
.ui-lm__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Grayscale: muted marks, images without colour – the hovered logo lifts to its brand colour */
.ui-lm[data-grayscale] .ui-lm__mark > img { filter: grayscale(1); opacity: 0.6; transition: filter 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease); }
.ui-lm:not([data-grayscale]) .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
.ui-lm:not([data-grayscale]) .ui-lm__link { color: var(--ui-lm-ink); }
@media (hover: hover) {
  .ui-lm__link:hover,
  .ui-lm__link:focus-visible { color: var(--ui-lm-ink); }
  .ui-lm[data-grayscale] .ui-lm__link:hover .ui-lm__mark,
  .ui-lm[data-grayscale] .ui-lm__link:focus-visible .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
  .ui-lm[data-grayscale] .ui-lm__link:hover img { filter: none; opacity: 1; }
  /* Full colour: the others step back a little while one is hovered */
  .ui-lm:not([data-grayscale]) .ui-lm__set:has(.ui-lm__link:hover) .ui-lm__link:not(:hover) { opacity: var(--ui-lm-dim); }
  /* No colour flicker under the pointer while scrubbing */
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__link { color: var(--ui-lm-muted); }
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__mark { color: inherit; }
}

/* Reduced motion: a static, centred, wrapping row */
.ui-lm__wrap {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: calc(var(--ui-lm-g) * 0.5);
  padding-inline: 8px;
}
.ui-lm__wrap .ui-lm__item { margin-inline: calc(var(--ui-lm-g) * 0.5); }

@media (hover: none) and (pointer: coarse) {
  /* Bigger touch targets for linked logos */
  a.ui-lm__link { min-height: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-lm__link, .ui-lm__mark, .ui-lm__mark > img { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lm {
  --ui-lm-muted: #7a7a82;
  --ui-lm-ink: #ededed;
  --ui-lm-label: var(--aui-muted, #8b8b92);
  --ui-lm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("t",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

/*
 * Testimonial Wall (clean) – the landing-page wall of quotes, in a single self-contained file.
 * A calm white section: single white quote cards drawn with a hairline shadow instead of a border, 14/22 quotes,
 * small 32px avatars, a quiet gray star row and generous, even gaps instead of any lines; the top and bottom edges
 * dissolve in a long, soft fade. Quotes are dealt into columns (3 on wide containers, 2 on tablets, 1 on phones –
 * measured on the wall itself, not the window) that scroll vertically and endlessly, alternating up and down at
 * slightly different speeds. Every column repeats a measured set of cards and wraps by exactly its height, so the
 * loop has no gap and no jump. One requestAnimationFrame loop owns a velocity per column: hovering or
 * keyboard-focusing a column eases it to a stop, leaving winds it back up, and dragging it with the mouse scrubs it
 * with inertia. On touch the page keeps scrolling natively – pressing and holding a column pauses it to read. It
 * only runs while on screen, and prefers-reduced-motion shows a static grid instead.
 * The styles are injected below.
 */

export type Testimonial = {
  /** The quote itself – mix short and long ones, the masonry looks more natural */
  quote: string;
  name: string;
  /** e.g. "Design Engineer" */
  role?: string;
  /** e.g. "Fieldnote" – shown after the role */
  company?: string;
  /** Photo URL; without one the initials sit on a soft gray circle */
  avatar?: string;
  /** 1–5 – a small, calm gray star row above the quote */
  rating?: number;
  /** A small gray check beside the name */
  verified?: boolean;
};

export type TestimonialWallProps = {
  items: Testimonial[];
  /** Most columns on a wide container – narrower containers use fewer (2 below 740px, 1 below 480px) */
  columns?: 1 | 2 | 3;
  /** Pixels per second of the first column; the others run a little slower and faster */
  speed?: number;
  /** Ease a column to a stop while the pointer is over it or a card in it has keyboard focus */
  pauseOnHover?: boolean;
  /** Accessible name of the wall */
  label?: string;
  /** Extra class on the wrapper – set the height with --ui-twc-height (600px by default) */
  className?: string;
};

/** Motion state of one column, kept outside React so the loop never re-renders */
type ColState = {
  /** Offset into the loop in px – the real set starts at -x */
  y: number;
  v: number;
  /** Height of one set, including its trailing gap – the wrap distance */
  h: number;
  drag: null | { id: number; lastY: number; lastT: number; moved: number; captured: boolean };
  /** Pending nudge (px) to bring a focused card into view */
  seek: number;
};

/** Run direction and pace of each column: up, down, up – never quite in step */
const PACE = [1, -0.84, 1.12];
/** Where each column starts in its loop, so the rows of cards don't line up */
const START = [0, 0.42, 0.18];

const mod = (n: number, m: number) => (m > 0 ? ((n % m) + m) % m : 0);
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** First character of a word as a whole grapheme, so an emoji like 👩🏽‍💻 or an accent never splits */
const firstChar = (word: string) =>
  (typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter().segment(word)[Symbol.iterator]().next().value?.segment
    : Array.from(word)[0]) ?? "";

/** Suffixes that are not a family name – "Christopher Montgomery III" reads "CM", not "CI" */
const SUFFIX = /^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\\.?,?$/i;

/** First and last word, so "María José de la Cruz y Fernández" reads "MF" */
const initials = (name: string) => {
  const words = name.split(/\\s+/).filter(Boolean);
  // Words that start with a letter win, so "🦊 Fox" reads "F"
  const named = words.filter((w) => /^\\p{L}/u.test(w));
  const list = named.length ? named : words;
  const core = list.length > 1 ? list.filter((w, i) => i === 0 || !SUFFIX.test(w)) : list;
  const picked = core.length > 1 ? [core[0], core[core.length - 1]] : core;
  return picked.map((p) => firstChar(p).toUpperCase()).join("") || "?";
};

/** Shows the full text as a tooltip, but only when it is cut off */
const showFull = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const cut = el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1;
  el.title = cut ? (el.textContent ?? "") : "";
};

/** Photo, or the initials when there is none or it fails to load */
function Avatar({ src, name }: { src?: string; name: string }) {
  const [broken, setBroken] = useState<string | null>(null);
  return src && broken !== src ? (
    <img
      className="ui-twc__avatar"
      src={src}
      alt=""
      width={32}
      height={32}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setBroken(src)}
    />
  ) : (
    <span className="ui-twc__avatar ui-twc__avatar--initials" aria-hidden="true">
      {initials(name)}
    </span>
  );
}

/** Container width → column count; matches the container queries in the styles */
const fit = (width: number, max: number) => Math.min(max, width >= 740 ? 3 : width >= 480 ? 2 : 1);

export function TestimonialWall({
  items,
  columns = 3,
  speed = 28,
  pauseOnHover = true,
  label = "What customers say",
  className,
}: TestimonialWallProps) {
  const root = useRef<HTMLDivElement>(null);
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const sets = useRef<(HTMLUListElement | null)[]>([]);
  const state = useRef<ColState[]>([]);
  const hover = useRef<boolean[]>([]);
  const hold = useRef<boolean[]>([]);
  const focus = useRef<boolean[]>([]);
  const [fitCount, setCount] = useState<number>(columns);
  // Never more columns than quotes, so one or two quotes don't leave empty lanes
  const count = Math.max(1, Math.min(fitCount, items.length));
  const [copies, setCopies] = useState<number[]>([]);
  const [reduced, setReduced] = useState(false);

  // Deal the quotes into columns: 1, 2, 3, 1, 2, 3 … so short and long ones mix in every column
  const dealt: Testimonial[][] = Array.from({ length: count }, (_, c) => items.filter((_, i) => i % count === c));

  // Latest props for the loop without restarting it
  const live = useRef({ speed, pauseOnHover, count });
  live.current = { speed, pauseOnHover, count };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Column count follows the wall's own width (before paint, so it never flashes the wrong layout)
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => setCount(fit(el.clientWidth, columns));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [columns]);

  // Measure every column: one set's height and how many copies cover the column plus one wrap
  useEffect(() => {
    if (reduced) return;
    const measure = () => {
      const next = dealt.map((_, i) => {
        const set = sets.current[i];
        const col = cols.current[i];
        if (!set || !col) return 2;
        // Layout px, not screen px – a CSS zoom or scale on an ancestor must not skew the wrap distance
        const scale = col.getBoundingClientRect().height / (col.offsetHeight || 1) || 1;
        const h = set.getBoundingClientRect().height / scale;
        const s = (state.current[i] ??= { y: h * (START[i] ?? 0), v: 0, h, drag: null, seek: 0 });
        // Keep the same spot within the set when its height changes (fewer columns, font load)
        if (s.h > 0 && h > 0 && s.h !== h) s.y = (s.y / s.h) * h;
        s.h = h;
        // Capped, as a guard against a column that isn't given a height
        return h > 0 ? Math.min(12, Math.ceil(col.clientHeight / h) + 1) : 2;
      });
      state.current.length = dealt.length;
      setCopies((prev) => (prev.length === next.length && prev.every((c, i) => c === next[i]) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const el of [...sets.current.slice(0, count), ...cols.current.slice(0, count)]) if (el) ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, count, items]);

  // The loop: one velocity per column that eases toward its target, so stops and starts are never abrupt
  useEffect(() => {
    const el = root.current;
    if (reduced || !el) return;
    let raf = 0;
    let last = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const { speed, pauseOnHover, count } = live.current;
      for (let i = 0; i < count; i++) {
        const s = state.current[i];
        const track = tracks.current[i];
        if (!s || !track || s.h <= 0) continue;
        const pace = count === 1 ? 1 : PACE[i % 3]!;
        const stopped = hold.current[i] || focus.current[i] || (pauseOnHover && hover.current[i]);
        if (!s.drag) {
          const target = stopped ? 0 : speed * pace;
          // A fling coasts out; slowing down for hover is a little quicker than winding back up
          const fling = Math.abs(s.v - target) > Math.max(120, speed * 2);
          const tau = fling ? 0.55 : stopped ? 0.32 : 0.7;
          s.v += (target - s.v) * (1 - Math.exp(-dt / tau));
          s.y += s.v * dt;
          if (s.seek) {
            const step = s.seek * (1 - Math.exp(-dt / 0.12));
            s.y += step;
            s.seek = Math.abs(s.seek - step) < 0.5 ? 0 : s.seek - step;
          }
        }
        // While a card has keyboard focus the column may sit just outside one wrap (see onFocusCard);
        // otherwise the offset stays inside one set, where every copy looks the same
        s.y = focus.current[i] ? clamp(s.y, -s.h, s.h * 2) : mod(s.y, s.h);
        track.style.transform = \`translate3d(0, \${-(s.h + s.y)}px, 0)\`;
      }
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    // Runs only while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  /* ---------- Drag (mouse, pen) and press-and-hold (touch) ---------- */

  const onPointerDown = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    if (!s) return;
    // Touch: the page keeps scrolling natively, a finger resting on a column just holds it still
    if (e.pointerType === "touch") {
      hold.current[i] = true;
      return;
    }
    if (e.button !== 0) return;
    s.drag = { id: e.pointerId, lastY: e.clientY, lastT: e.timeStamp, moved: 0, captured: false };
    s.v = 0;
  };

  const onPointerMove = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    const col = e.currentTarget;
    const scale = col.getBoundingClientRect().height / (col.offsetHeight || 1) || 1;
    const dy = (e.clientY - d.lastY) / scale;
    const dt = Math.max(1, e.timeStamp - d.lastT) / 1000;
    d.moved += Math.abs(dy);
    // Capture only once it is clearly a drag, so a plain click still focuses a card or follows a link
    if (!d.captured && d.moved > 4) {
      d.captured = true;
      col.setPointerCapture(e.pointerId);
      col.setAttribute("data-dragging", "");
    }
    s.y -= dy;
    // Smoothed release velocity in px/s
    s.v = s.v * 0.6 + (-dy / dt) * 0.4;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
  };

  const onPointerUp = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    hold.current[i] = false;
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    // A pause before letting go means no fling
    if (e.timeStamp - d.lastT > 80) s.v = 0;
    s.v = clamp(s.v, -2400, 2400);
    s.drag = null;
    e.currentTarget.removeAttribute("data-dragging");
    if (d.captured) {
      // Swallow the click that ends a drag, so a link inside a quote doesn't open
      const col = e.currentTarget;
      const stop = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      col.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => col.removeEventListener("click", stop, { capture: true }), 0);
    }
  };

  /* ---------- Keyboard: a focused card stops its column and is nudged into view ---------- */

  const onFocusCard = (i: number) => (e: React.FocusEvent<HTMLElement>) => {
    const s = state.current[i];
    const col = cols.current[i];
    if (reduced || !s || !col || s.h <= 0 || !e.currentTarget.matches(":focus-visible")) return;
    // Layout units: the card's place in its set, the column's height
    const li = e.currentTarget.parentElement as HTMLElement;
    const top = li.offsetTop;
    const h = e.currentTarget.offsetHeight;
    const viewH = col.clientHeight;
    const pad = Math.min(56, viewH * 0.12);
    // Only the real set is focusable; pick the wrap (one set up, here or one down) that is closest, so the
    // nudge is short – every copy looks the same, so the switch is invisible
    s.y = [s.y - s.h, s.y, s.y + s.h].reduce((best, y) =>
      Math.abs(top - y - viewH / 2) < Math.abs(top - best - viewH / 2) ? y : best,
    );
    const at = top - s.y;
    if (h > viewH - pad * 2 || at < pad) s.seek = at - pad;
    else if (at + h > viewH - pad) s.seek = at + h - (viewH - pad);
    else s.seek = 0;
  };

  const card = (t: Testimonial, i: number, interactive: boolean, key: string) => {
    // The dot stays with the role, so a wrap starts cleanly with the company
    const meta = [t.role?.trim(), t.company?.trim()].filter(Boolean).join("\\u00a0· ");
    const stars = t.rating ? clamp(Math.round(t.rating), 1, 5) : 0;
    return (
      <li key={key} className="ui-twc__item">
        <figure
          className="ui-twc__card"
          tabIndex={interactive ? 0 : undefined}
          onFocus={interactive ? onFocusCard(i) : undefined}
        >
          {stars && Number.isFinite(stars) ? (
            <div className="ui-twc__stars" role="img" aria-label={\`Rated \${stars} out of 5\`}>
              {Array.from({ length: 5 }, (_, n) => (
                <svg key={n} viewBox="0 0 16 16" aria-hidden="true" data-on={n < stars || undefined}>
                  <path d="M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z" />
                </svg>
              ))}
            </div>
          ) : null}
          {t.quote.trim() && (
            <blockquote className="ui-twc__quote">
              <p dir="auto" onPointerEnter={showFull}>{t.quote.trim()}</p>
            </blockquote>
          )}
          <figcaption className="ui-twc__who">
            <Avatar src={t.avatar} name={t.name} />
            <span className="ui-twc__id">
              <span className="ui-twc__name">
                <span className="ui-twc__name-text" dir="auto" onPointerEnter={showFull}>{t.name.trim()}</span>
                {t.verified ? (
                  <svg className="ui-twc__verified" viewBox="0 0 16 16" role="img" aria-label="Verified customer">
                    <circle cx="8" cy="8" r="7" />
                    <path d="M5.2 8.1l1.9 1.9 3.7-3.8" fill="none" stroke="var(--ui-twc-card)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </span>
              {meta ? <span className="ui-twc__meta" dir="auto" onPointerEnter={showFull}>{meta}</span> : null}
            </span>
          </figcaption>
        </figure>
      </li>
    );
  };

  const cls = ["ui-twc", className].filter(Boolean).join(" ");

  return (
    <>
      <style href="ui-testimonial-wall-clean" precedence="default">
        {css}
      </style>
      <div
        ref={root}
        className={cls}
        role="region"
        aria-label={label}
        data-cols={count}
        data-static={reduced || undefined}
        style={{ "--ui-twc-cols": count } as CSSProperties}
        data-empty={items.length === 0 || undefined}
      >
        {items.length === 0 && <p className="ui-twc__empty">No quotes yet</p>}
        {items.length > 0 && dealt.map((list, i) =>
          reduced ? (
            // Reduced motion: a calm, static masonry – every quote once, nothing moves
            <div key={i} className="ui-twc__col">
              <ul className="ui-twc__set">{list.map((t, n) => card(t, i, true, String(n)))}</ul>
            </div>
          ) : (
            <div
              key={i}
              ref={(n) => {
                cols.current[i] = n;
              }}
              className="ui-twc__col"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") hover.current[i] = true;
              }}
              onPointerLeave={() => (hover.current[i] = false)}
              onPointerDown={onPointerDown(i)}
              onPointerMove={onPointerMove(i)}
              onPointerUp={onPointerUp(i)}
              onPointerCancel={onPointerUp(i)}
              // Keyboard focus stops the column; a mouse click that focuses a card does not
              onFocus={(e) => (focus.current[i] = e.target.matches(":focus-visible"))}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focus.current[i] = false;
              }}
            >
              <div
                ref={(n) => {
                  tracks.current[i] = n;
                }}
                className="ui-twc__track"
                style={{ transform: \`translate3d(0, \${-((state.current[i]?.h ?? 0) + (state.current[i]?.y ?? 0))}px, 0)\` }}
              >
                {/* One copy above the real set and enough below it, so a nudge or a wrap never shows a gap */}
                {Array.from({ length: 1 + Math.max(2, copies[i] ?? 2) }, (_, c) => {
                  const real = c === 1;
                  return (
                    <ul
                      key={real ? "real" : c}
                      ref={
                        real
                          ? (n) => {
                              sets.current[i] = n;
                            }
                          : undefined
                      }
                      className="ui-twc__set"
                      // Only the real set is read out and reachable by Tab; the copies are decoration
                      aria-hidden={!real || undefined}
                      inert={!real || undefined}
                    >
                      {list.map((t, n) => card(t, i, real, \`\${c}-\${n}\`))}
                    </ul>
                  );
                })}
              </div>
            </div>
          ),
        )}
      </div>
    </>
  );
}


/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-twc {
  --ui-twc-card: var(--aui-surface, #ffffff);
  --ui-twc-title: var(--aui-ink, #000000);
  --ui-twc-text: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-twc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-twc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-twc-star: rgba(0, 0, 0, 0.36);
  --ui-twc-star-off: rgba(0, 0, 0, 0.08);
  --ui-twc-initials: #f5f5f5;
  --ui-twc-initials-ink: rgba(0, 0, 0, 0.45);
  --ui-twc-ring: rgba(0, 0, 0, 0.06);
  --ui-twc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-twc-lift: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 2px 4px 0 rgba(0, 0, 0, 0.04), 0 12px 24px -12px rgba(0, 0, 0, 0.12);
  --ui-twc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-twc-gap: 16px;
  --ui-twc-fade: 120px;
  --ui-twc-dim: 0.6;
  --ui-twc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(var(--ui-twc-cols, 3), minmax(0, 1fr));
  /* One row exactly as tall as the wall, so a column's height never follows its (repeated) content */
  grid-template-rows: minmax(0, 1fr);
  gap: var(--ui-twc-gap);
  width: 100%;
  min-width: 0;
  height: var(--ui-twc-height, 600px);
  /* Room at the sides for the lifted card's shadow and the focus ring; the wall clips everything else */
  padding-inline: 12px;
  box-sizing: border-box;
  overflow: hidden;
  /* A long, eased fade – the cards dissolve into the white instead of hitting an edge */
  -webkit-mask-image: linear-gradient(180deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-twc-fade) * 0.4), #000 var(--ui-twc-fade), #000 calc(100% - var(--ui-twc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-twc-fade) * 0.4), transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-twc-fade) * 0.4), #000 var(--ui-twc-fade), #000 calc(100% - var(--ui-twc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-twc-fade) * 0.4), transparent 100%);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
:where(.ui-twc) *, :where(.ui-twc) *::before, :where(.ui-twc) *::after { box-sizing: border-box; }

.ui-twc[data-empty] { display: grid; place-items: center; height: auto; min-height: 160px; -webkit-mask-image: none; mask-image: none; }
.ui-twc .ui-twc__empty { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-twc-muted); }

.ui-twc__col {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.ui-twc__col[data-dragging] { cursor: grabbing; }
.ui-twc__track { will-change: transform; }
.ui-twc .ui-twc__set {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Every card carries its gap below, so one set's height is exactly the wrap distance */
.ui-twc .ui-twc__item { margin: 0 0 var(--ui-twc-gap); }

.ui-twc .ui-twc__card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 20px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-twc-card);
  box-shadow: var(--ui-twc-shadow);
  color: var(--ui-twc-text);
  transition: transform 320ms var(--ui-twc-ease), box-shadow 320ms var(--ui-twc-ease), opacity 320ms var(--ui-twc-ease);
}
.ui-twc__card:focus { outline: none; }
.ui-twc__card:focus-visible { outline: 2px solid var(--ui-twc-focus); outline-offset: 2px; }

/* Stars sit a little closer to the quote they rate */
.ui-twc .ui-twc__stars { display: flex; gap: 2px; margin-bottom: -6px; }
.ui-twc__stars svg { display: block; width: 12px; height: 12px; fill: var(--ui-twc-star-off); }
.ui-twc__stars svg[data-on] { fill: var(--ui-twc-star); }

.ui-twc .ui-twc__quote { margin: 0; }
.ui-twc .ui-twc__quote p {
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.084px;
  color: var(--ui-twc-text);
  text-wrap: pretty;
  overflow-wrap: break-word;
  /* Line breaks in a quote are kept; very long quotes stop at ten lines so a card never outgrows the wall */
  white-space: pre-line;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  line-clamp: 10;
  overflow: hidden;
}

.ui-twc .ui-twc__who { display: flex; align-items: center; gap: 10px; min-width: 0; margin: 0; }
.ui-twc__avatar {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--ui-twc-initials);
  /* A 0.5px ring keeps light photos from melting into the card */
  box-shadow: 0 0 0 0.5px var(--ui-twc-ring);
  pointer-events: none;
}
.ui-twc__avatar--initials {
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-twc-initials-ink);
}
.ui-twc__id { display: grid; gap: 0; min-width: 0; }
.ui-twc__name {
  display: flex;
  /* Top-aligned, so the check stays on the first line when a long name wraps */
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-twc-title);
}
/* The name identifies the person: it wraps to a second line (an email-like name breaks anywhere) and only then is cut */
.ui-twc__name-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.ui-twc__verified { flex: none; margin-top: 3px; display: block; width: 14px; height: 14px; fill: var(--ui-twc-faint); }
/* Role and company wrap once at most, then end in an ellipsis */
.ui-twc__meta {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-twc-muted);
}

/* Hover: the card under the pointer lifts a little, the rest of the wall steps back */
@media (hover: hover) {
  .ui-twc__col:not([data-dragging]) .ui-twc__card:hover { transform: translateY(-2px); box-shadow: var(--ui-twc-lift); }
  .ui-twc:has(.ui-twc__col:not([data-dragging]) .ui-twc__card:hover) .ui-twc__card:not(:hover) { opacity: var(--ui-twc-dim); }
}
/* Keyboard focus gets the same lift */
.ui-twc .ui-twc__card:focus-visible { transform: translateY(-2px); box-shadow: var(--ui-twc-lift); }

/* Touch screens: a little more room inside the cards, so a resting finger never covers the text it holds */
@media (pointer: coarse) {
  .ui-twc .ui-twc__card { padding: 20px 20px 22px; }
}

/* Narrow walls (one column on phones): a little less padding, so the quote keeps its width */
@container (max-width: 479px) {
  .ui-twc .ui-twc__card { padding: 18px; }
}
@container (max-width: 739px) {
  .ui-twc__col { --ui-twc-gap: 12px; }
}

/* Reduced motion: a static masonry that shows every quote – no fixed height, no fade */
.ui-twc[data-static] {
  height: auto;
  grid-template-rows: auto;
  overflow: visible;
  -webkit-mask-image: none;
  mask-image: none;
}
.ui-twc[data-static] .ui-twc__col { height: auto; cursor: auto; user-select: auto; -webkit-user-select: auto; }

@media (prefers-reduced-motion: reduce) {
  .ui-twc .ui-twc__card { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-twc {
  --ui-twc-card: var(--aui-surface, #1c1c1e);
  --ui-twc-title: var(--aui-ink, #ffffff);
  --ui-twc-text: var(--aui-ink, rgba(255, 255, 255, 0.88));
  --ui-twc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-twc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.27));
  --ui-twc-star: rgba(255, 255, 255, 0.4);
  --ui-twc-star-off: rgba(255, 255, 255, 0.1);
  --ui-twc-initials: #2a2a2d;
  --ui-twc-initials-ink: rgba(255, 255, 255, 0.45);
  --ui-twc-ring: rgba(255, 255, 255, 0.08);
  --ui-twc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-twc-lift: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 12px 24px -12px rgba(0, 0, 0, 0.6);
  --ui-twc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("b",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

/*
 * Testimonial Wall – the landing-page wall of quotes, in a single self-contained file.
 * Quotes are dealt into columns (3 on wide containers, 2 on tablets, 1 on phones – measured on the wall itself,
 * not the window) that scroll vertically and endlessly, alternating up and down at slightly different speeds.
 * Every column repeats a measured set of cards and wraps by exactly its height, so the loop has no gap and no
 * jump; the top and bottom edges fade out with a mask. One requestAnimationFrame loop owns a velocity per column:
 * hovering or keyboard-focusing a column eases it to a stop, leaving winds it back up, and dragging it with the
 * mouse scrubs it with inertia. On touch the page keeps scrolling natively – pressing and holding a column pauses
 * it to read. It only runs while on screen, and prefers-reduced-motion shows a static grid instead.
 * The styles are injected below.
 */

export type Testimonial = {
  /** The quote itself – mix short and long ones, the masonry looks more natural */
  quote: string;
  name: string;
  /** e.g. "Design Engineer" */
  role?: string;
  /** e.g. "Fieldnote" – shown after the role */
  company?: string;
  /** Photo URL; without one the initials sit on a soft gray circle */
  avatar?: string;
  /** 1–5 – a small, calm gray star row above the quote */
  rating?: number;
  /** A small gray check beside the name */
  verified?: boolean;
};

export type TestimonialWallProps = {
  items: Testimonial[];
  /** Most columns on a wide container – narrower containers use fewer (2 below 740px, 1 below 480px) */
  columns?: 1 | 2 | 3;
  /** Pixels per second of the first column; the others run a little slower and faster */
  speed?: number;
  /** Ease a column to a stop while the pointer is over it or a card in it has keyboard focus */
  pauseOnHover?: boolean;
  /** Accessible name of the wall */
  label?: string;
  /** Extra class on the wrapper – set the height with --ui-tw-height (600px by default) */
  className?: string;
};

/** Motion state of one column, kept outside React so the loop never re-renders */
type ColState = {
  /** Offset into the loop in px – the real set starts at -x */
  y: number;
  v: number;
  /** Height of one set, including its trailing gap – the wrap distance */
  h: number;
  drag: null | { id: number; lastY: number; lastT: number; moved: number; captured: boolean };
  /** Pending nudge (px) to bring a focused card into view */
  seek: number;
};

/** Run direction and pace of each column: up, down, up – never quite in step */
const PACE = [1, -0.84, 1.12];
/** Where each column starts in its loop, so the rows of cards don't line up */
const START = [0, 0.42, 0.18];

const mod = (n: number, m: number) => (m > 0 ? ((n % m) + m) % m : 0);
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** First character of a word as a whole grapheme, so an emoji like 👩🏽‍💻 or an accent never splits */
const firstChar = (word: string) =>
  (typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter().segment(word)[Symbol.iterator]().next().value?.segment
    : Array.from(word)[0]) ?? "";

/** Suffixes that are not a family name – "Christopher Montgomery III" reads "CM", not "CI" */
const SUFFIX = /^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\\.?,?$/i;

/** First and last word, so "María José de la Cruz y Fernández" reads "MF" */
const initials = (name: string) => {
  const words = name.split(/\\s+/).filter(Boolean);
  // Words that start with a letter win, so "🦊 Fox" reads "F"
  const named = words.filter((w) => /^\\p{L}/u.test(w));
  const list = named.length ? named : words;
  const core = list.length > 1 ? list.filter((w, i) => i === 0 || !SUFFIX.test(w)) : list;
  const picked = core.length > 1 ? [core[0], core[core.length - 1]] : core;
  return picked.map((p) => firstChar(p).toUpperCase()).join("") || "?";
};

/** Shows the full text as a tooltip, but only when it is cut off */
const showFull = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const cut = el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1;
  el.title = cut ? (el.textContent ?? "") : "";
};

/** Photo, or the initials when there is none or it fails to load */
function Avatar({ src, name }: { src?: string; name: string }) {
  const [broken, setBroken] = useState<string | null>(null);
  return src && broken !== src ? (
    <img
      className="ui-tw__avatar"
      src={src}
      alt=""
      width={36}
      height={36}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setBroken(src)}
    />
  ) : (
    <span className="ui-tw__avatar ui-tw__avatar--initials" aria-hidden="true">
      {initials(name)}
    </span>
  );
}

/** Container width → column count; matches the container queries in the styles */
const fit = (width: number, max: number) => Math.min(max, width >= 740 ? 3 : width >= 480 ? 2 : 1);

export function TestimonialWall({
  items,
  columns = 3,
  speed = 28,
  pauseOnHover = true,
  label = "What customers say",
  className,
}: TestimonialWallProps) {
  const root = useRef<HTMLDivElement>(null);
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const sets = useRef<(HTMLUListElement | null)[]>([]);
  const state = useRef<ColState[]>([]);
  const hover = useRef<boolean[]>([]);
  const hold = useRef<boolean[]>([]);
  const focus = useRef<boolean[]>([]);
  const [fitCount, setCount] = useState<number>(columns);
  // Never more columns than quotes, so one or two quotes don't leave empty lanes
  const count = Math.max(1, Math.min(fitCount, items.length));
  const [copies, setCopies] = useState<number[]>([]);
  const [reduced, setReduced] = useState(false);

  // Deal the quotes into columns: 1, 2, 3, 1, 2, 3 … so short and long ones mix in every column
  const dealt: Testimonial[][] = Array.from({ length: count }, (_, c) => items.filter((_, i) => i % count === c));

  // Latest props for the loop without restarting it
  const live = useRef({ speed, pauseOnHover, count });
  live.current = { speed, pauseOnHover, count };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Column count follows the wall's own width (before paint, so it never flashes the wrong layout)
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => setCount(fit(el.clientWidth, columns));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [columns]);

  // Measure every column: one set's height and how many copies cover the column plus one wrap
  useEffect(() => {
    if (reduced) return;
    const measure = () => {
      const next = dealt.map((_, i) => {
        const set = sets.current[i];
        const col = cols.current[i];
        if (!set || !col) return 2;
        // Layout px, not screen px – a CSS zoom or scale on an ancestor must not skew the wrap distance
        const scale = col.getBoundingClientRect().height / (col.offsetHeight || 1) || 1;
        const h = set.getBoundingClientRect().height / scale;
        const s = (state.current[i] ??= { y: h * (START[i] ?? 0), v: 0, h, drag: null, seek: 0 });
        // Keep the same spot within the set when its height changes (fewer columns, font load)
        if (s.h > 0 && h > 0 && s.h !== h) s.y = (s.y / s.h) * h;
        s.h = h;
        // Capped, as a guard against a column that isn't given a height
        return h > 0 ? Math.min(12, Math.ceil(col.clientHeight / h) + 1) : 2;
      });
      state.current.length = dealt.length;
      setCopies((prev) => (prev.length === next.length && prev.every((c, i) => c === next[i]) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const el of [...sets.current.slice(0, count), ...cols.current.slice(0, count)]) if (el) ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, count, items]);

  // The loop: one velocity per column that eases toward its target, so stops and starts are never abrupt
  useEffect(() => {
    const el = root.current;
    if (reduced || !el) return;
    let raf = 0;
    let last = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const { speed, pauseOnHover, count } = live.current;
      for (let i = 0; i < count; i++) {
        const s = state.current[i];
        const track = tracks.current[i];
        if (!s || !track || s.h <= 0) continue;
        const pace = count === 1 ? 1 : PACE[i % 3]!;
        const stopped = hold.current[i] || focus.current[i] || (pauseOnHover && hover.current[i]);
        if (!s.drag) {
          const target = stopped ? 0 : speed * pace;
          // A fling coasts out; slowing down for hover is a little quicker than winding back up
          const fling = Math.abs(s.v - target) > Math.max(120, speed * 2);
          const tau = fling ? 0.55 : stopped ? 0.32 : 0.7;
          s.v += (target - s.v) * (1 - Math.exp(-dt / tau));
          s.y += s.v * dt;
          if (s.seek) {
            const step = s.seek * (1 - Math.exp(-dt / 0.12));
            s.y += step;
            s.seek = Math.abs(s.seek - step) < 0.5 ? 0 : s.seek - step;
          }
        }
        // While a card has keyboard focus the column may sit just outside one wrap (see onFocusCard);
        // otherwise the offset stays inside one set, where every copy looks the same
        s.y = focus.current[i] ? clamp(s.y, -s.h, s.h * 2) : mod(s.y, s.h);
        track.style.transform = \`translate3d(0, \${-(s.h + s.y)}px, 0)\`;
      }
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    // Runs only while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  /* ---------- Drag (mouse, pen) and press-and-hold (touch) ---------- */

  const onPointerDown = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    if (!s) return;
    // Touch: the page keeps scrolling natively, a finger resting on a column just holds it still
    if (e.pointerType === "touch") {
      hold.current[i] = true;
      return;
    }
    if (e.button !== 0) return;
    s.drag = { id: e.pointerId, lastY: e.clientY, lastT: e.timeStamp, moved: 0, captured: false };
    s.v = 0;
  };

  const onPointerMove = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    const col = e.currentTarget;
    const scale = col.getBoundingClientRect().height / (col.offsetHeight || 1) || 1;
    const dy = (e.clientY - d.lastY) / scale;
    const dt = Math.max(1, e.timeStamp - d.lastT) / 1000;
    d.moved += Math.abs(dy);
    // Capture only once it is clearly a drag, so a plain click still focuses a card or follows a link
    if (!d.captured && d.moved > 4) {
      d.captured = true;
      col.setPointerCapture(e.pointerId);
      col.setAttribute("data-dragging", "");
    }
    s.y -= dy;
    // Smoothed release velocity in px/s
    s.v = s.v * 0.6 + (-dy / dt) * 0.4;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
  };

  const onPointerUp = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    hold.current[i] = false;
    const s = state.current[i];
    const d = s?.drag;
    if (!s || !d || d.id !== e.pointerId) return;
    // A pause before letting go means no fling
    if (e.timeStamp - d.lastT > 80) s.v = 0;
    s.v = clamp(s.v, -2400, 2400);
    s.drag = null;
    e.currentTarget.removeAttribute("data-dragging");
    if (d.captured) {
      // Swallow the click that ends a drag, so a link inside a quote doesn't open
      const col = e.currentTarget;
      const stop = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      col.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => col.removeEventListener("click", stop, { capture: true }), 0);
    }
  };

  /* ---------- Keyboard: a focused card stops its column and is nudged into view ---------- */

  const onFocusCard = (i: number) => (e: React.FocusEvent<HTMLElement>) => {
    const s = state.current[i];
    const col = cols.current[i];
    if (reduced || !s || !col || s.h <= 0 || !e.currentTarget.matches(":focus-visible")) return;
    // Layout units: the card's place in its set, the column's height
    const li = e.currentTarget.parentElement as HTMLElement;
    const top = li.offsetTop;
    const h = e.currentTarget.offsetHeight;
    const viewH = col.clientHeight;
    const pad = Math.min(56, viewH * 0.12);
    // Only the real set is focusable; pick the wrap (one set up, here or one down) that is closest, so the
    // nudge is short – every copy looks the same, so the switch is invisible
    s.y = [s.y - s.h, s.y, s.y + s.h].reduce((best, y) =>
      Math.abs(top - y - viewH / 2) < Math.abs(top - best - viewH / 2) ? y : best,
    );
    const at = top - s.y;
    if (h > viewH - pad * 2 || at < pad) s.seek = at - pad;
    else if (at + h > viewH - pad) s.seek = at + h - (viewH - pad);
    else s.seek = 0;
  };

  const card = (t: Testimonial, i: number, interactive: boolean, key: string) => {
    // The dot stays with the role, so a wrap starts cleanly with the company
    const meta = [t.role?.trim(), t.company?.trim()].filter(Boolean).join("\\u00a0· ");
    const stars = t.rating ? clamp(Math.round(t.rating), 1, 5) : 0;
    return (
      <li key={key} className="ui-tw__item">
        <figure
          className="ui-tw__card"
          tabIndex={interactive ? 0 : undefined}
          onFocus={interactive ? onFocusCard(i) : undefined}
        >
          {stars && Number.isFinite(stars) ? (
            <div className="ui-tw__stars" role="img" aria-label={\`Rated \${stars} out of 5\`}>
              {Array.from({ length: 5 }, (_, n) => (
                <svg key={n} viewBox="0 0 16 16" aria-hidden="true" data-on={n < stars || undefined}>
                  <path d="M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z" />
                </svg>
              ))}
            </div>
          ) : null}
          {t.quote.trim() && (
            <blockquote className="ui-tw__quote">
              <p dir="auto" onPointerEnter={showFull}>{t.quote.trim()}</p>
            </blockquote>
          )}
          <figcaption className="ui-tw__who">
            <Avatar src={t.avatar} name={t.name} />
            <span className="ui-tw__id">
              <span className="ui-tw__name">
                <span className="ui-tw__name-text" dir="auto" onPointerEnter={showFull}>{t.name.trim()}</span>
                {t.verified ? (
                  <svg className="ui-tw__verified" viewBox="0 0 16 16" role="img" aria-label="Verified customer">
                    <circle cx="8" cy="8" r="7" />
                    <path d="M5.2 8.1l1.9 1.9 3.7-3.8" fill="none" stroke="var(--ui-tw-card)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </span>
              {meta ? <span className="ui-tw__meta" dir="auto" onPointerEnter={showFull}>{meta}</span> : null}
            </span>
          </figcaption>
        </figure>
      </li>
    );
  };

  const cls = ["ui-tw", className].filter(Boolean).join(" ");

  return (
    <>
      <style href="ui-testimonial-wall" precedence="default">
        {css}
      </style>
      <div
        ref={root}
        className={cls}
        role="region"
        aria-label={label}
        data-cols={count}
        data-static={reduced || undefined}
        style={{ "--ui-tw-cols": count } as CSSProperties}
        data-empty={items.length === 0 || undefined}
      >
        {items.length === 0 && <p className="ui-tw__empty">No quotes yet</p>}
        {items.length > 0 && dealt.map((list, i) =>
          reduced ? (
            // Reduced motion: a calm, static masonry – every quote once, nothing moves
            <div key={i} className="ui-tw__col">
              <ul className="ui-tw__set">{list.map((t, n) => card(t, i, true, String(n)))}</ul>
            </div>
          ) : (
            <div
              key={i}
              ref={(n) => {
                cols.current[i] = n;
              }}
              className="ui-tw__col"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") hover.current[i] = true;
              }}
              onPointerLeave={() => (hover.current[i] = false)}
              onPointerDown={onPointerDown(i)}
              onPointerMove={onPointerMove(i)}
              onPointerUp={onPointerUp(i)}
              onPointerCancel={onPointerUp(i)}
              // Keyboard focus stops the column; a mouse click that focuses a card does not
              onFocus={(e) => (focus.current[i] = e.target.matches(":focus-visible"))}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focus.current[i] = false;
              }}
            >
              <div
                ref={(n) => {
                  tracks.current[i] = n;
                }}
                className="ui-tw__track"
                style={{ transform: \`translate3d(0, \${-((state.current[i]?.h ?? 0) + (state.current[i]?.y ?? 0))}px, 0)\` }}
              >
                {/* One copy above the real set and enough below it, so a nudge or a wrap never shows a gap */}
                {Array.from({ length: 1 + Math.max(2, copies[i] ?? 2) }, (_, c) => {
                  const real = c === 1;
                  return (
                    <ul
                      key={real ? "real" : c}
                      ref={
                        real
                          ? (n) => {
                              sets.current[i] = n;
                            }
                          : undefined
                      }
                      className="ui-tw__set"
                      // Only the real set is read out and reachable by Tab; the copies are decoration
                      aria-hidden={!real || undefined}
                      inert={!real || undefined}
                    >
                      {list.map((t, n) => card(t, i, real, \`\${c}-\${n}\`))}
                    </ul>
                  );
                })}
              </div>
            </div>
          ),
        )}
      </div>
    </>
  );
}

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-tw {
  --ui-tw-card: var(--aui-surface, #ffffff);
  --ui-tw-line: var(--aui-border, #ececec);
  --ui-tw-ink: var(--aui-ink, #171717);
  --ui-tw-text: var(--aui-ink, #404040);
  --ui-tw-muted: var(--aui-muted, #8f8f8f);
  --ui-tw-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tw-star: #a3a3a8;
  --ui-tw-star-off: #e2e2e5;
  --ui-tw-initials: #f0f0f1;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-tw-lift: 0 0 0 1px var(--ui-tw-line), 0 2px 4px rgba(0, 0, 0, 0.03), 0 12px 28px -10px rgba(0, 0, 0, 0.14);
  --ui-tw-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tw-gap: 16px;
  --ui-tw-fade: 96px;
  --ui-tw-dim: 0.62;
  --ui-tw-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(var(--ui-tw-cols, 3), minmax(0, 1fr));
  /* One row exactly as tall as the wall, so a column's height never follows its (repeated) content */
  grid-template-rows: minmax(0, 1fr);
  gap: var(--ui-tw-gap);
  width: 100%;
  min-width: 0;
  height: var(--ui-tw-height, 600px);
  /* Room at the sides for the lifted card's shadow; the wall clips everything else */
  padding-inline: 12px;
  box-sizing: border-box;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}

.ui-tw[data-empty] { display: grid; place-items: center; height: auto; min-height: 160px; -webkit-mask-image: none; mask-image: none; }
.ui-tw__empty { margin: 0; font-size: 14px; color: var(--ui-tw-muted); }

.ui-tw__col {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.ui-tw__col[data-dragging] { cursor: grabbing; }
.ui-tw__track { will-change: transform; }
.ui-tw__set {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Every card carries its gap below, so one set's height is exactly the wrap distance */
.ui-tw__item { margin-bottom: var(--ui-tw-gap); }

.ui-tw__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 18px 20px 18px;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-tw-card);
  box-shadow: var(--ui-tw-shadow);
  color: var(--ui-tw-text);
  transition: transform 320ms var(--ui-tw-ease), box-shadow 320ms var(--ui-tw-ease), opacity 320ms var(--ui-tw-ease);
}
.ui-tw__card:focus { outline: none; }
.ui-tw__card:focus-visible { outline: 2px solid var(--ui-tw-focus); outline-offset: 2px; }

.ui-tw__stars { display: flex; gap: 2px; margin-bottom: -4px; }
.ui-tw__stars svg { width: 13px; height: 13px; fill: var(--ui-tw-star-off); }
.ui-tw__stars svg[data-on] { fill: var(--ui-tw-star); }

.ui-tw__quote { margin: 0; }
.ui-tw__quote p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  letter-spacing: -0.006em;
  text-wrap: pretty;
  overflow-wrap: break-word;
  /* Line breaks in a quote are kept; very long quotes stop at ten lines so a card never outgrows the wall */
  white-space: pre-line;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  line-clamp: 10;
  overflow: hidden;
}

.ui-tw__who { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-tw__avatar {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--ui-tw-initials);
  /* A hairline ring keeps light photos from melting into the card */
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
  pointer-events: none;
}
.ui-tw__avatar--initials {
  display: grid;
  place-items: center;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--ui-tw-muted);
}
.ui-tw__id { display: grid; gap: 1px; min-width: 0; }
.ui-tw__name {
  display: flex;
  /* Top-aligned, so the check stays on the first line when a long name wraps */
  align-items: flex-start;
  gap: 5px;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-tw-ink);
}
/* The name identifies the person: it wraps to a second line (an email-like name breaks anywhere) and only then is cut */
.ui-tw__name-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.ui-tw__verified { flex: none; margin-top: 2px; width: 14px; height: 14px; fill: var(--ui-tw-faint); }
/* Role and company wrap once at most, then end in an ellipsis */
.ui-tw__meta {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-tw-muted);
}

/* Hover: the card under the pointer lifts a little, the rest of the wall steps back */
@media (hover: hover) {
  .ui-tw__col:not([data-dragging]) .ui-tw__card:hover { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }
  .ui-tw:has(.ui-tw__col:not([data-dragging]) .ui-tw__card:hover) .ui-tw__card:not(:hover) { opacity: var(--ui-tw-dim); }
}
/* Keyboard focus gets the same lift */
.ui-tw__card:focus-visible { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }

/* Narrow walls (one column on phones): roomier, more readable quotes */
@container (max-width: 479px) {
  .ui-tw__card { padding: 18px 18px 18px; }
  .ui-tw__quote p { font-size: 15px; line-height: 1.58; }
}
@container (max-width: 739px) {
  .ui-tw__col { --ui-tw-gap: 14px; }
}

/* Reduced motion: a static masonry that shows every quote – no fixed height, no fade */
.ui-tw[data-static] {
  height: auto;
  grid-template-rows: auto;
  overflow: visible;
  -webkit-mask-image: none;
  mask-image: none;
}
.ui-tw[data-static] .ui-tw__col { height: auto; cursor: auto; user-select: auto; -webkit-user-select: auto; }

@media (prefers-reduced-motion: reduce) {
  .ui-tw__card { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tw {
  --ui-tw-card: var(--aui-surface, #19191b);
  --ui-tw-line: var(--aui-border, #2a2a2e);
  --ui-tw-ink: var(--aui-ink, #ededed);
  --ui-tw-text: var(--aui-ink, #c8c8cc);
  --ui-tw-muted: var(--aui-muted, #8b8b92);
  --ui-tw-faint: var(--aui-placeholder, #6b6b72);
  --ui-tw-star: #7a7a82;
  --ui-tw-star-off: #2f2f34;
  --ui-tw-initials: #232327;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line));
  --ui-tw-lift: 0 0 0 1px #34343a, 0 12px 28px -10px rgba(0, 0, 0, 0.6);
  --ui-tw-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tw__avatar { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06); }
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("c",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

/*
 * Tool Call Card (Clean) – one tool call of an AI agent, in a single self-contained file.
 * Clean style: one white card with hairline shadows, no tile and no tray. The header row holds the
 * tool's icon, its name in mono, a short summary and the status: a blue spinner with a live timer,
 * a blue check with the duration, or a red "Failed". Click it open to see the arguments and the
 * result as highlighted JSON on a faint panel, each with a small white copy button; long blocks are
 * capped with a fade and "Show all". Errors show the message and a white Retry button.
 * ToolCallGroup folds several cards into one quiet line: "Used 3 tools · 2.4s".
 * The styles are injected below, so no extra files are needed.
 */

export type ToolCallStatus = "running" | "success" | "error";

export type ToolCallCardProps = {
  /** Tool name as the agent calls it, shown in mono – e.g. "search_web" */
  name: string;
  /** Short human summary – e.g. "Searched the web for 'CRM pricing 2026'" */
  summary?: ReactNode;
  /** Icon in the tile on the left – defaults to a wrench */
  icon?: ReactNode;
  status: ToolCallStatus;
  /** Arguments the tool was called with – objects are pretty-printed, JSON strings parsed */
  args?: unknown;
  /** What the tool returned – objects are pretty-printed, JSON strings parsed, other text shown as is */
  result?: unknown;
  /** Error message, shown when status is "error" */
  error?: string;
  /** When the call started (ms since epoch, e.g. Date.now()) – the live timer counts from here */
  startedAt?: number;
  /** Final duration in ms – otherwise measured while the card shows "running" */
  duration?: number;
  /** Start expanded (uncontrolled) */
  defaultOpen?: boolean;
  /** Expanded state (controlled) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Opens the card when the call fails and closes it again on the next run, unless someone toggled it */
  openOnError?: boolean;
  /** Shows a Retry button next to the error */
  onRetry?: () => void;
  /** Height in px after which arguments and result are capped with a fade and "Show all" */
  maxCodeHeight?: number;
  className?: string;
};

export type ToolCallGroupProps = {
  /** ToolCallCard elements – the group reads their name, icon, status and duration */
  children: ReactNode;
  /** Label once all calls are done – defaults to "Used 3 tools" */
  label?: string;
  /** Label while any call is running */
  runningLabel?: string;
  /** Total duration in ms – otherwise the sum of the cards' durations, or the time measured while running */
  duration?: number;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/* ---------- Card ---------- */

export function ToolCallCard({
  name,
  summary,
  icon,
  status,
  args,
  result,
  error,
  startedAt,
  duration,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  openOnError = true,
  onRetry,
  maxCodeHeight = 220,
  className,
}: ToolCallCardProps) {
  const id = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  // Open on failure, close again on the next run – only while nobody has toggled it by hand
  const [prevStatus, setPrevStatus] = useState(status);
  const [autoOpened, setAutoOpened] = useState(false);
  if (status !== prevStatus) {
    setPrevStatus(status);
    if (openProp === undefined && openOnError) {
      if (status === "error" && !openState) {
        setOpenState(true);
        setAutoOpened(true);
      } else if (prevStatus === "error" && autoOpened) {
        setOpenState(false);
        setAutoOpened(false);
      }
    }
  }

  const measured = useStopwatch(status === "running", startedAt, false);
  const ms = status === "running" ? (measured ?? 0) : (duration ?? measured);

  const announce =
    status === "running" ? \`\${name} running\` : status === "success" ? \`\${name} finished\` : \`\${name} failed\${error ? \`: \${error}\` : ""}\`;

  return (
    <div
      className={["ui-tclc", className].filter(Boolean).join(" ")}
      data-status={status}
      data-open={open || undefined}
    >
      {/* React 19 hoists this into <head> once, no matter how many cards render */}
      <style href="ui-tool-call-clean" precedence="default">
        {css}
      </style>
      <span className="ui-tclc-sr" role="status" aria-live="polite">
        {announce}
      </span>

      <button
        type="button"
        className="ui-tclc__head"
        aria-expanded={open}
        aria-controls={\`\${id}-body\`}
        onClick={() => {
          setAutoOpened(false);
          setOpen(!open);
        }}
      >
        <span className="ui-tclc__icon" aria-hidden="true">
          {icon ?? <WrenchIcon />}
        </span>
        <span className="ui-tclc__main">
          <code className="ui-tclc__name" title={name}>
            {name}
          </code>
          {summary != null && (
            <span className="ui-tclc__summary" dir="auto" title={typeof summary === "string" ? summary : undefined}>
              {summary}
            </span>
          )}
        </span>
        <span className="ui-tclc__status" key={status}>
          {status === "running" && <Spinner />}
          {status === "success" && (
            <svg className="ui-tclc__ok" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7" />
              <path d="M5.1 8.2 7.1 10.1 10.9 6" pathLength={1} />
            </svg>
          )}
          {status === "error" && <ErrorIcon />}
          <span className="ui-tclc__time">
            {status === "error" ? "Failed" : ms != null ? formatMs(ms, status === "running") : null}
          </span>
        </span>
        <Chevron />
      </button>

      <div className="ui-tclc__body" id={\`\${id}-body\`} inert={!open}>
        <div className="ui-tclc__clip">
          <div className="ui-tclc__sections">
            {status === "error" && (
              <div className="ui-tclc__error">
                <ErrorIcon />
                <p className="ui-tclc__error-text" dir="auto">{error ?? "The tool call failed."}</p>
                {onRetry && (
                  <button type="button" className="ui-tclc__retry" onClick={onRetry}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2.75 8a5.25 5.25 0 1 0 1.6-3.77" />
                      <path d="M2.5 2.5v2.75h2.75" />
                    </svg>
                    Retry
                  </button>
                )}
              </div>
            )}
            {args !== undefined && <CodeSection label="Arguments" value={args} cap={maxCodeHeight} />}
            {result !== undefined ? (
              <CodeSection label="Result" value={result} cap={maxCodeHeight} />
            ) : status === "running" ? (
              <div className="ui-tclc__section">
                <div className="ui-tclc__section-head">
                  <span className="ui-tclc__label">Result</span>
                </div>
                <p className="ui-tclc__pending">Waiting for result…</p>
              </div>
            ) : null}
            {args === undefined && result === undefined && status === "success" && (
              <p className="ui-tclc__pending">No arguments or result.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Group ---------- */

export function ToolCallGroup({
  children,
  label,
  runningLabel = "Using tools…",
  duration,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  className,
}: ToolCallGroupProps) {
  const id = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;

  // Read the cards' props to summarise them in the header
  const calls = Children.toArray(children)
    .filter(isValidElement)
    .map((c) => (c as ReactElement<Partial<ToolCallCardProps>>).props);
  const running = calls.some((c) => c.status === "running");
  const failed = calls.filter((c) => c.status === "error").length;

  // Time spent with tools running, added up across stretches (e.g. a pause before a retry)
  // Counts from the earliest running card that knows when it started, so the group never shows less than its cards
  const since = calls.reduce<number | undefined>(
    (min, c) => (c.status === "running" && c.startedAt != null && (min == null || c.startedAt < min) ? c.startedAt : min),
    undefined,
  );
  const measured = useStopwatch(running, since, true);
  const sum = calls.length && calls.every((c) => c.duration != null) ? calls.reduce((t, c) => t + (c.duration ?? 0), 0) : null;
  const ms = running ? measured : (duration ?? sum ?? measured);

  const count = \`Used \${calls.length.toLocaleString("en-US")} \${calls.length === 1 ? "tool" : "tools"}\`;
  const title = running ? runningLabel : (label ?? count);
  const icons = calls.slice(-3);

  return (
    <div
      className={["ui-tclc-group", className].filter(Boolean).join(" ")}
      data-running={running || undefined}
      data-open={open || undefined}
    >
      <style href="ui-tool-call-clean" precedence="default">
        {css}
      </style>
      <span className="ui-tclc-sr" role="status" aria-live="polite">
        {running ? runningLabel : \`\${count}\${failed ? \`, \${failed} failed\` : ""}\`}
      </span>

      <button
        type="button"
        className="ui-tclc-group__head"
        aria-expanded={open}
        aria-controls={\`\${id}-list\`}
        onClick={() => {
          if (openProp === undefined) setOpenState(!open);
          onOpenChange?.(!open);
        }}
      >
        <span className="ui-tclc-group__stack" aria-hidden="true">
          {icons.map((c, i) => (
            <span className="ui-tclc__icon" key={calls.length - icons.length + i}>
              {c.icon ?? <WrenchIcon />}
            </span>
          ))}
        </span>
        <span className="ui-tclc-group__title" key={running ? "busy" : "done"}>
          <span className={running ? "ui-tclc-group__label ui-tclc__shine" : "ui-tclc-group__label"} data-text={title}>
            {title}
          </span>
          {!running && failed > 0 && <span className="ui-tclc-group__failed">· {failed} failed</span>}
          {ms != null && <span className="ui-tclc-group__time">· {formatMs(ms, running)}</span>}
        </span>
        <Chevron />
      </button>

      <div className="ui-tclc__body" id={\`\${id}-list\`} inert={!open}>
        <div className="ui-tclc__clip">
          <div className="ui-tclc-group__list">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Pieces ---------- */

const OPEN_MAX = 640;

function CodeSection({ label, value, cap }: { label: string; value: unknown; cap: number }) {
  const { text, json } = toText(value);
  const pre = useRef<HTMLPreElement>(null);
  const [full, setFull] = useState(false);
  const [height, setHeight] = useState(0);

  // Natural height of the block – decides whether it needs the cap and how far "Show all" opens
  useLayoutEffect(() => {
    const el = pre.current;
    const inner = el?.firstElementChild;
    if (!el || !inner) return;
    const measure = () => setHeight(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [text]);

  const capped = height > cap + 24;

  return (
    <div className="ui-tclc__section">
      <div className="ui-tclc__section-head">
        <span className="ui-tclc__label">{label}</span>
        <CopyButton text={text} label={label.toLowerCase()} />
      </div>
      <pre
        ref={pre}
        className="ui-tclc__code"
        data-capped={(capped && !full) || undefined}
        data-scroll={(capped && full && height > OPEN_MAX) || undefined}
        // Open, a very long block stops at a few screens and scrolls inside – no 200,000px card
        style={capped ? { maxHeight: full ? Math.min(height, OPEN_MAX) : cap } : undefined}
      >
        <code>{json ? highlight(text) : text}</code>
      </pre>
      {capped && (
        <button type="button" className="ui-tclc__more" aria-expanded={full} onClick={() => setFull(!full)}>
          {full ? "Show less" : "Show all"}
        </button>
      )}
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1400);
    return () => window.clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      className="ui-tclc__copy"
      data-copied={copied || undefined}
      aria-label={copied ? "Copied" : \`Copy \${label}\`}
      title={copied ? "Copied" : \`Copy \${label}\`}
      onClick={() => copyText(text).then((ok) => ok && setCopied(true))}
    >
      <svg className="ui-tclc__copy-icon" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="2" />
        <path d="M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25" />
      </svg>
      <svg className="ui-tclc__copy-done" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength={1} />
      </svg>
    </button>
  );
}

function Spinner() {
  return (
    <svg className="ui-tclc__spinner" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg className="ui-tclc__err" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" />
      <path d="M8 4.9v3.5M8 10.9v.1" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg className="ui-tclc__chevron" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 5.25 6 7.75l2.5-2.5" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z" />
    </svg>
  );
}

/* ---------- Helpers ---------- */

/** Live ms while running, the final value after. accumulate = add up several running stretches. */
function useStopwatch(running: boolean, startedAt: number | undefined, accumulate: boolean) {
  const start = useRef<number | null>(null);
  const base = useRef(0);
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    if (!running) {
      if (start.current !== null) {
        base.current += Date.now() - start.current;
        start.current = null;
        setMs(base.current);
      }
      return;
    }
    if (!accumulate) base.current = 0;
    start.current = startedAt ?? Date.now();
    const tick = () => setMs(base.current + Date.now() - (start.current ?? Date.now()));
    tick();
    const t = window.setInterval(tick, 100);
    return () => window.clearInterval(t);
  }, [running, startedAt, accumulate]);
  return ms;
}

/** 0.4s, 12.3s, 2m 05s, 3h 12m, 2d 4h – the live timer always shows tenths below a minute */
function formatMs(ms: number, live: boolean) {
  if (!live && ms < 1000) return \`\${Math.max(1, Math.round(ms))}ms\`;
  if (ms < 60_000) return \`\${(Math.floor(ms / 100) / 10).toFixed(1)}s\`;
  const s = Math.floor(ms / 1000);
  if (s < 3600) return \`\${Math.floor(s / 60)}m \${String(s % 60).padStart(2, "0")}s\`;
  const h = Math.floor(s / 3600);
  if (h < 24) return \`\${h}h \${String(Math.floor(s / 60) % 60).padStart(2, "0")}m\`;
  return \`\${Math.floor(h / 24)}d \${h % 24}h\`;
}

function toText(value: unknown): { text: string; json: boolean } {
  if (typeof value === "string") {
    const t = value.trim();
    if (t.startsWith("{") || t.startsWith("[")) {
      try {
        return { text: JSON.stringify(JSON.parse(t), null, 2), json: true };
      } catch {
        /* not JSON – shown as plain text */
      }
    }
    return { text: value, json: false };
  }
  try {
    const s = JSON.stringify(value, null, 2);
    return s === undefined ? { text: String(value), json: false } : { text: s, json: true };
  } catch {
    return { text: String(value), json: false };
  }
}

// Strings (keys when followed by a colon), literals and numbers – everything else stays punctuation
const TOKEN = /("(?:[^"\\\\]|\\\\.)*")(\\s*:)?|\\b(?:true|false|null)\\b|-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/g;

function highlight(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = new RegExp(TOKEN.source, "g");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] && m[2]) {
      out.push(
        <span key={m.index} className="ui-tclc__t-key">
          {m[1]}
        </span>,
        m[2],
      );
    } else {
      const kind = m[1] ? "str" : /^[tfn]/.test(m[0]) ? "lit" : "num";
      out.push(
        <span key={m.index} className={\`ui-tclc__t-\${kind}\`}>
          {m[0]}
        </span>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure contexts
    const area = document.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
  --ui-tclc-card: #ffffff;
  --ui-tclc-strong: var(--aui-ink, #000000);
  --ui-tclc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tclc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tclc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tclc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tclc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tclc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tclc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tclc-code: #fafafa;
  --ui-tclc-accent: rgba(0, 96, 226, 0.765);
  --ui-tclc-red: var(--aui-red, #f04438);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #f04438) 14%, transparent);
  --ui-tclc-key: rgba(0, 0, 0, 0.88);
  --ui-tclc-str: color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent);
  --ui-tclc-num: var(--aui-warning, #b25e00);
  --ui-tclc-lit: var(--aui-purple, #a651f0);
  --ui-tclc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tclc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tclc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tclc-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tclc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tclc *,
.ui-tclc-group * { box-sizing: border-box; }

.ui-tclc {
  position: relative;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--aui-radius-lg, 10px);
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tclc[data-open] .ui-tclc__head {
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
  outline: 2px solid var(--ui-tclc-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tclc__head:hover { background: var(--ui-tclc-wash-big); }
  .ui-tclc__head:hover .ui-tclc__chevron { stroke: var(--ui-tclc-ink); }
  .ui-tclc-group__head:hover { background: var(--ui-tclc-wash); color: var(--ui-tclc-ink); }
  .ui-tclc__copy:hover { background: var(--ui-tclc-wash-big); color: var(--ui-tclc-ink); }
  .ui-tclc__more:hover { color: var(--ui-tclc-ink); }
  .ui-tclc__retry:hover { background: var(--ui-tclc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tclc-icon);
}
.ui-tclc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tclc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tclc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tclc-strong);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tclc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tclc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tclc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tclc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc[data-status="error"] .ui-tclc__status { color: var(--ui-tclc-red); font-weight: 500; }
.ui-tclc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__spinner circle { stroke: var(--ui-tclc-line); stroke-width: 1.6; }
.ui-tclc__spinner path { stroke: var(--ui-tclc-accent); stroke-width: 1.6; }
.ui-tclc__spinner { animation: ui-tclc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tclc__ok { animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tclc__ok circle { fill: var(--ui-tclc-accent); }
.ui-tclc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards; }
.ui-tclc__err circle { fill: var(--ui-tclc-red); }
.ui-tclc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tclc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tclc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tclc-ease), stroke 160ms ease;
}
.ui-tclc[data-open] > .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tclc-ease), opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tclc__clip { min-height: 0; overflow: hidden; }
.ui-tclc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tclc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
  color: var(--ui-tclc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tclc__pending { margin: 0; color: var(--ui-tclc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tclc-ease), filter 200ms ease;
}
.ui-tclc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tclc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tclc__copy[data-copied] { color: var(--ui-tclc-accent); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
  color: var(--ui-tclc-muted);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code { display: block; font: inherit; }
.ui-tclc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 calc(var(--aui-radius-sm, 5px) + 2.5px) calc(var(--aui-radius-sm, 5px) + 2.5px);
  background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tclc__code[data-capped]::after { opacity: 1; }
.ui-tclc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tclc__t-key { color: var(--ui-tclc-key); }
.ui-tclc__t-str { color: var(--ui-tclc-str); }
.ui-tclc__t-num { color: var(--ui-tclc-num); }
.ui-tclc__t-lit { color: var(--ui-tclc-lit); }

.ui-tclc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tclc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tclc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tclc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tclc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tclc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tclc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tclc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group { display: grid; }
.ui-tclc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  color: var(--ui-tclc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tclc-group__stack .ui-tclc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tclc-card);
  box-shadow: var(--ui-tclc-shadow);
  animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon { margin-left: -4px; }
.ui-tclc-group__stack .ui-tclc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tclc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine { color: var(--ui-tclc-muted); }
.ui-tclc-group__failed { flex: none; color: var(--ui-tclc-red); }
.ui-tclc-group__time { flex: none; color: var(--ui-tclc-faint); font-variant-numeric: tabular-nums; }
.ui-tclc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tclc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tclc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tclc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tclc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tclc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tclc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tclc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tclc__head { gap: 8px; padding: 0 12px; }
  .ui-tclc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tclc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tclc *,
  .ui-tclc-group *,
  .ui-tclc *::after,
  .ui-tclc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tclc__shine::after { display: none; }
  .ui-tclc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tclc,
:where(.dark, [data-theme="dark"]) .ui-tclc-group {
  --ui-tclc-card: #1c1c1e;
  --ui-tclc-strong: var(--aui-ink, #ffffff);
  --ui-tclc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tclc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tclc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tclc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tclc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tclc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tclc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-tclc-code: #212123;
  --ui-tclc-accent: var(--aui-blue, #4fb0fe);
  --ui-tclc-red: var(--aui-danger, #ff8a7a);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 7%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 18%, transparent);
  --ui-tclc-key: rgba(255, 255, 255, 0.9);
  --ui-tclc-str: var(--aui-cyan, #5cc6ee);
  --ui-tclc-num: var(--aui-orange, #f2a15c);
  --ui-tclc-lit: #cfaff5;
  --ui-tclc-shine: #ffffff;
  --ui-tclc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tclc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("d",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

/*
 * Tool Call Card – one tool call of an AI agent, in a single self-contained file.
 * A header with the tool's icon, its name in mono, a short summary and the status:
 * a spinner with a live timer, a check with the duration, or "Failed". Click it open to
 * see the arguments and the result as highlighted JSON, each with a copy button; long
 * blocks are capped with a fade and "Show all". Errors show the message and a Retry button.
 * ToolCallGroup folds several cards into one line: "Used 3 tools · 2.4s".
 * The styles are injected below, so no extra files are needed.
 */

export type ToolCallStatus = "running" | "success" | "error";

export type ToolCallCardProps = {
  /** Tool name as the agent calls it, shown in mono – e.g. "search_web" */
  name: string;
  /** Short human summary – e.g. "Searched the web for 'CRM pricing 2026'" */
  summary?: ReactNode;
  /** Icon in the tile on the left – defaults to a wrench */
  icon?: ReactNode;
  status: ToolCallStatus;
  /** Arguments the tool was called with – objects are pretty-printed, JSON strings parsed */
  args?: unknown;
  /** What the tool returned – objects are pretty-printed, JSON strings parsed, other text shown as is */
  result?: unknown;
  /** Error message, shown when status is "error" */
  error?: string;
  /** When the call started (ms since epoch, e.g. Date.now()) – the live timer counts from here */
  startedAt?: number;
  /** Final duration in ms – otherwise measured while the card shows "running" */
  duration?: number;
  /** Start expanded (uncontrolled) */
  defaultOpen?: boolean;
  /** Expanded state (controlled) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Opens the card when the call fails and closes it again on the next run, unless someone toggled it */
  openOnError?: boolean;
  /** Shows a Retry button next to the error */
  onRetry?: () => void;
  /** Height in px after which arguments and result are capped with a fade and "Show all" */
  maxCodeHeight?: number;
  className?: string;
};

export type ToolCallGroupProps = {
  /** ToolCallCard elements – the group reads their name, icon, status and duration */
  children: ReactNode;
  /** Label once all calls are done – defaults to "Used 3 tools" */
  label?: string;
  /** Label while any call is running */
  runningLabel?: string;
  /** Total duration in ms – otherwise the sum of the cards' durations, or the time measured while running */
  duration?: number;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/* ---------- Card ---------- */

export function ToolCallCard({
  name,
  summary,
  icon,
  status,
  args,
  result,
  error,
  startedAt,
  duration,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  openOnError = true,
  onRetry,
  maxCodeHeight = 220,
  className,
}: ToolCallCardProps) {
  const id = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  // Open on failure, close again on the next run – only while nobody has toggled it by hand
  const [prevStatus, setPrevStatus] = useState(status);
  const [autoOpened, setAutoOpened] = useState(false);
  if (status !== prevStatus) {
    setPrevStatus(status);
    if (openProp === undefined && openOnError) {
      if (status === "error" && !openState) {
        setOpenState(true);
        setAutoOpened(true);
      } else if (prevStatus === "error" && autoOpened) {
        setOpenState(false);
        setAutoOpened(false);
      }
    }
  }

  const measured = useStopwatch(status === "running", startedAt, false);
  const ms = status === "running" ? (measured ?? 0) : (duration ?? measured);

  const announce =
    status === "running" ? \`\${name} running\` : status === "success" ? \`\${name} finished\` : \`\${name} failed\${error ? \`: \${error}\` : ""}\`;

  return (
    <div
      className={["ui-tcl", className].filter(Boolean).join(" ")}
      data-status={status}
      data-open={open || undefined}
    >
      {/* React 19 hoists this into <head> once, no matter how many cards render */}
      <style href="ui-tool-call" precedence="default">
        {css}
      </style>
      <span className="ui-tcl-sr" role="status" aria-live="polite">
        {announce}
      </span>

      <button
        type="button"
        className="ui-tcl__head"
        aria-expanded={open}
        aria-controls={\`\${id}-body\`}
        onClick={() => {
          setAutoOpened(false);
          setOpen(!open);
        }}
      >
        <span className="ui-tcl__icon" aria-hidden="true">
          {icon ?? <WrenchIcon />}
        </span>
        <span className="ui-tcl__main">
          <code className="ui-tcl__name" title={name}>
            {name}
          </code>
          {summary != null && (
            <span className="ui-tcl__summary" dir="auto" title={typeof summary === "string" ? summary : undefined}>
              {summary}
            </span>
          )}
        </span>
        <span className="ui-tcl__status" key={status}>
          {status === "running" && <Spinner />}
          {status === "success" && (
            <svg className="ui-tcl__ok" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength={1} />
            </svg>
          )}
          {status === "error" && <ErrorIcon />}
          <span className="ui-tcl__time">
            {status === "error" ? "Failed" : ms != null ? formatMs(ms, status === "running") : null}
          </span>
        </span>
        <Chevron />
      </button>

      <div className="ui-tcl__body" id={\`\${id}-body\`} inert={!open}>
        <div className="ui-tcl__clip">
          <div className="ui-tcl__sections">
            {status === "error" && (
              <div className="ui-tcl__error">
                <ErrorIcon />
                <p className="ui-tcl__error-text" dir="auto">{error ?? "The tool call failed."}</p>
                {onRetry && (
                  <button type="button" className="ui-tcl__retry" onClick={onRetry}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2.75 8a5.25 5.25 0 1 0 1.6-3.77" />
                      <path d="M2.5 2.5v2.75h2.75" />
                    </svg>
                    Retry
                  </button>
                )}
              </div>
            )}
            {args !== undefined && <CodeSection label="Arguments" value={args} cap={maxCodeHeight} />}
            {result !== undefined ? (
              <CodeSection label="Result" value={result} cap={maxCodeHeight} />
            ) : status === "running" ? (
              <div className="ui-tcl__section">
                <div className="ui-tcl__section-head">
                  <span className="ui-tcl__label">Result</span>
                </div>
                <p className="ui-tcl__pending">Waiting for result…</p>
              </div>
            ) : null}
            {args === undefined && result === undefined && status === "success" && (
              <p className="ui-tcl__pending">No arguments or result.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Group ---------- */

export function ToolCallGroup({
  children,
  label,
  runningLabel = "Using tools…",
  duration,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  className,
}: ToolCallGroupProps) {
  const id = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;

  // Read the cards' props to summarise them in the header
  const calls = Children.toArray(children)
    .filter(isValidElement)
    .map((c) => (c as ReactElement<Partial<ToolCallCardProps>>).props);
  const running = calls.some((c) => c.status === "running");
  const failed = calls.filter((c) => c.status === "error").length;

  // Time spent with tools running, added up across stretches (e.g. a pause before a retry)
  // Counts from the earliest running card that knows when it started, so the group never shows less than its cards
  const since = calls.reduce<number | undefined>(
    (min, c) => (c.status === "running" && c.startedAt != null && (min == null || c.startedAt < min) ? c.startedAt : min),
    undefined,
  );
  const measured = useStopwatch(running, since, true);
  const sum = calls.length && calls.every((c) => c.duration != null) ? calls.reduce((t, c) => t + (c.duration ?? 0), 0) : null;
  const ms = running ? measured : (duration ?? sum ?? measured);

  const count = \`Used \${calls.length.toLocaleString("en-US")} \${calls.length === 1 ? "tool" : "tools"}\`;
  const title = running ? runningLabel : (label ?? count);
  const icons = calls.slice(-3);

  return (
    <div
      className={["ui-tcl-group", className].filter(Boolean).join(" ")}
      data-running={running || undefined}
      data-open={open || undefined}
    >
      <style href="ui-tool-call" precedence="default">
        {css}
      </style>
      <span className="ui-tcl-sr" role="status" aria-live="polite">
        {running ? runningLabel : \`\${count}\${failed ? \`, \${failed} failed\` : ""}\`}
      </span>

      <button
        type="button"
        className="ui-tcl-group__head"
        aria-expanded={open}
        aria-controls={\`\${id}-list\`}
        onClick={() => {
          if (openProp === undefined) setOpenState(!open);
          onOpenChange?.(!open);
        }}
      >
        <span className="ui-tcl-group__stack" aria-hidden="true">
          {icons.map((c, i) => (
            <span className="ui-tcl__icon" key={calls.length - icons.length + i}>
              {c.icon ?? <WrenchIcon />}
            </span>
          ))}
        </span>
        <span className="ui-tcl-group__title" key={running ? "busy" : "done"}>
          <span className={running ? "ui-tcl-group__label ui-tcl__shine" : "ui-tcl-group__label"} data-text={title}>
            {title}
          </span>
          {!running && failed > 0 && <span className="ui-tcl-group__failed">· {failed} failed</span>}
          {ms != null && <span className="ui-tcl-group__time">· {formatMs(ms, running)}</span>}
        </span>
        <Chevron />
      </button>

      <div className="ui-tcl__body" id={\`\${id}-list\`} inert={!open}>
        <div className="ui-tcl__clip">
          <div className="ui-tcl-group__list">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Pieces ---------- */

const OPEN_MAX = 640;

function CodeSection({ label, value, cap }: { label: string; value: unknown; cap: number }) {
  const { text, json } = toText(value);
  const pre = useRef<HTMLPreElement>(null);
  const [full, setFull] = useState(false);
  const [height, setHeight] = useState(0);

  // Natural height of the block – decides whether it needs the cap and how far "Show all" opens
  useLayoutEffect(() => {
    const el = pre.current;
    const inner = el?.firstElementChild;
    if (!el || !inner) return;
    const measure = () => setHeight(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [text]);

  const capped = height > cap + 24;

  return (
    <div className="ui-tcl__section">
      <div className="ui-tcl__section-head">
        <span className="ui-tcl__label">{label}</span>
        <CopyButton text={text} label={label.toLowerCase()} />
      </div>
      <pre
        ref={pre}
        className="ui-tcl__code"
        data-capped={(capped && !full) || undefined}
        data-scroll={(capped && full && height > OPEN_MAX) || undefined}
        // Open, a very long block stops at a few screens and scrolls inside – no 200,000px card
        style={capped ? { maxHeight: full ? Math.min(height, OPEN_MAX) : cap } : undefined}
      >
        <code>{json ? highlight(text) : text}</code>
      </pre>
      {capped && (
        <button type="button" className="ui-tcl__more" aria-expanded={full} onClick={() => setFull(!full)}>
          {full ? "Show less" : "Show all"}
        </button>
      )}
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1400);
    return () => window.clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      className="ui-tcl__copy"
      data-copied={copied || undefined}
      aria-label={copied ? "Copied" : \`Copy \${label}\`}
      title={copied ? "Copied" : \`Copy \${label}\`}
      onClick={() => copyText(text).then((ok) => ok && setCopied(true))}
    >
      <svg className="ui-tcl__copy-icon" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="5.25" y="5.25" width="8" height="8" rx="2" />
        <path d="M10.75 5.25v-1a1.5 1.5 0 0 0-1.5-1.5h-4.5a2 2 0 0 0-2 2v4.5a1.5 1.5 0 0 0 1.5 1.5h1" />
      </svg>
      <svg className="ui-tcl__copy-done" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength={1} />
      </svg>
    </button>
  );
}

function Spinner() {
  return (
    <svg className="ui-tcl__spinner" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" />
      <path d="M8 2.25a5.75 5.75 0 0 1 5.75 5.75" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg className="ui-tcl__err" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 5v3.4M8 10.9v.1" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg className="ui-tcl__chevron" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 6.25 8 9.75l3.5-3.5" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z" />
    </svg>
  );
}

/* ---------- Helpers ---------- */

/** Live ms while running, the final value after. accumulate = add up several running stretches. */
function useStopwatch(running: boolean, startedAt: number | undefined, accumulate: boolean) {
  const start = useRef<number | null>(null);
  const base = useRef(0);
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    if (!running) {
      if (start.current !== null) {
        base.current += Date.now() - start.current;
        start.current = null;
        setMs(base.current);
      }
      return;
    }
    if (!accumulate) base.current = 0;
    start.current = startedAt ?? Date.now();
    const tick = () => setMs(base.current + Date.now() - (start.current ?? Date.now()));
    tick();
    const t = window.setInterval(tick, 100);
    return () => window.clearInterval(t);
  }, [running, startedAt, accumulate]);
  return ms;
}

/** 0.4s, 12.3s, 2m 05s, 3h 12m, 2d 4h – the live timer always shows tenths below a minute */
function formatMs(ms: number, live: boolean) {
  if (!live && ms < 1000) return \`\${Math.max(1, Math.round(ms))}ms\`;
  if (ms < 60_000) return \`\${(Math.floor(ms / 100) / 10).toFixed(1)}s\`;
  const s = Math.floor(ms / 1000);
  if (s < 3600) return \`\${Math.floor(s / 60)}m \${String(s % 60).padStart(2, "0")}s\`;
  const h = Math.floor(s / 3600);
  if (h < 24) return \`\${h}h \${String(Math.floor(s / 60) % 60).padStart(2, "0")}m\`;
  return \`\${Math.floor(h / 24)}d \${h % 24}h\`;
}

function toText(value: unknown): { text: string; json: boolean } {
  if (typeof value === "string") {
    const t = value.trim();
    if (t.startsWith("{") || t.startsWith("[")) {
      try {
        return { text: JSON.stringify(JSON.parse(t), null, 2), json: true };
      } catch {
        /* not JSON – shown as plain text */
      }
    }
    return { text: value, json: false };
  }
  try {
    const s = JSON.stringify(value, null, 2);
    return s === undefined ? { text: String(value), json: false } : { text: s, json: true };
  } catch {
    return { text: String(value), json: false };
  }
}

// Strings (keys when followed by a colon), literals and numbers – everything else stays punctuation
const TOKEN = /("(?:[^"\\\\]|\\\\.)*")(\\s*:)?|\\b(?:true|false|null)\\b|-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/g;

function highlight(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = new RegExp(TOKEN.source, "g");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] && m[2]) {
      out.push(
        <span key={m.index} className="ui-tcl__t-key">
          {m[1]}
        </span>,
        m[2],
      );
    } else {
      const kind = m[1] ? "str" : /^[tfn]/.test(m[0]) ? "lit" : "num";
      out.push(
        <span key={m.index} className={\`ui-tcl__t-\${kind}\`}>
          {m[0]}
        </span>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure contexts
    const area = document.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

const css = /* css */ \`
.ui-tcl,
.ui-tcl-group {
  --ui-tcl-ink: var(--aui-ink, #171717);
  --ui-tcl-text: var(--aui-muted, #6b6b6b);
  --ui-tcl-muted: var(--aui-muted, #8a8a8a);
  --ui-tcl-bg: var(--aui-surface, #ffffff);
  --ui-tcl-line: var(--aui-border, #e7e7e7);
  --ui-tcl-hover: var(--aui-subtle, #fafafa);
  --ui-tcl-tile: #f5f5f5;
  --ui-tcl-code: #fafafa;
  --ui-tcl-ring: #ffffff;
  --ui-tcl-red: var(--aui-danger, #c4320a);
  --ui-tcl-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 6%, transparent);
  --ui-tcl-red-line: color-mix(in srgb, var(--aui-red, #f04438) 16%, transparent);
  --ui-tcl-key: #171717;
  --ui-tcl-str: #0b8576;
  --ui-tcl-num: var(--aui-warning, #b25e00);
  --ui-tcl-lit: #8a35d6;
  --ui-tcl-shine: rgba(255, 255, 255, 0.82);
  --ui-tcl-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tcl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tcl-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  min-width: 0;
  color: var(--ui-tcl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 1.4;
  letter-spacing: -0.006em;
  -webkit-font-smoothing: antialiased;
}
.ui-tcl *,
.ui-tcl-group * { box-sizing: border-box; }

.ui-tcl {
  position: relative;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--ui-tcl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tcl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
}
.ui-tcl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tcl__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 8px 10px 8px 9px;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcl[data-open] .ui-tcl__head { border-radius: calc(var(--aui-radius-lg, 16px) - 4px) calc(var(--aui-radius-lg, 16px) - 4px) 0 0; }
.ui-tcl__head:focus-visible,
.ui-tcl-group__head:focus-visible,
.ui-tcl__copy:focus-visible,
.ui-tcl__more:focus-visible,
.ui-tcl__retry:focus-visible {
  outline: 2px solid var(--ui-tcl-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tcl__head:hover { background: var(--ui-tcl-hover); }
  .ui-tcl-group__head:hover { background: var(--ui-tcl-hover); color: var(--ui-tcl-ink); }
  .ui-tcl__copy:hover { background: var(--ui-tcl-hover); color: var(--ui-tcl-ink); }
  .ui-tcl__more:hover { color: var(--ui-tcl-ink); }
  .ui-tcl__retry:hover { background: var(--ui-tcl-hover); }
}

.ui-tcl__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--ui-tcl-tile);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line);
  color: var(--ui-tcl-ink);
}
.ui-tcl__icon > svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tcl__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tcl__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tcl-ink);
  font-family: var(--ui-tcl-mono);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tcl__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tcl-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tcl__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tcl-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tcl-in 360ms var(--ui-tcl-ease) backwards;
}
.ui-tcl[data-status="error"] .ui-tcl__status { color: var(--ui-tcl-red); }
.ui-tcl__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcl__spinner circle { stroke: currentColor; stroke-width: 1.6; opacity: 0.22; }
.ui-tcl__spinner path { stroke: var(--ui-tcl-ink); stroke-width: 1.6; }
.ui-tcl__spinner { animation: ui-tcl-spin 800ms linear infinite; }
.ui-tcl__ok { stroke: var(--ui-tcl-ink); stroke-width: 1.8; }
.ui-tcl__ok path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tcl-draw 360ms var(--ui-tcl-ease) 80ms forwards; }
.ui-tcl__err { stroke: var(--ui-tcl-red); stroke-width: 1.5; }

.ui-tcl__chevron {
  flex: none;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--ui-tcl-muted);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tcl-ease);
}
.ui-tcl[data-open] > .ui-tcl__head .ui-tcl__chevron,
.ui-tcl-group[data-open] > .ui-tcl-group__head .ui-tcl__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tcl__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tcl-ease), opacity 240ms ease;
}
.ui-tcl[data-open] > .ui-tcl__body,
.ui-tcl-group[data-open] > .ui-tcl__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tcl__clip { min-height: 0; overflow: hidden; }
.ui-tcl__sections {
  display: grid;
  gap: 12px;
  padding: 12px;
  border-top: 1px solid var(--ui-tcl-line);
}

.ui-tcl__section { display: grid; gap: 6px; min-width: 0; }
.ui-tcl__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 24px;
}
.ui-tcl__label { color: var(--ui-tcl-muted); font-size: 12px; font-weight: 500; }
.ui-tcl__pending { margin: 0; color: var(--ui-tcl-muted); font-size: 12.5px; }

.ui-tcl__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  color: var(--ui-tcl-muted);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcl__copy svg {
  position: absolute;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tcl-ease), filter 200ms ease;
}
.ui-tcl__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tcl__copy[data-copied] { color: var(--ui-tcl-ink); }
.ui-tcl__copy[data-copied] .ui-tcl__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tcl__copy[data-copied] .ui-tcl__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: wraps instead of scrolling sideways; capped blocks fade out at the bottom */
.ui-tcl__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-tcl-code);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line);
  color: var(--ui-tcl-muted);
  font-family: var(--ui-tcl-mono);
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tcl-ease);
}
.ui-tcl__code code { display: block; font: inherit; }
.ui-tcl__code::after {
  content: "";
  position: absolute;
  left: 1px;
  right: 1px;
  bottom: 1px;
  height: 56px;
  border-radius: 0 0 var(--aui-radius-sm, 7px) var(--aui-radius-sm, 7px);
  background: linear-gradient(to bottom, transparent, var(--ui-tcl-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tcl__code[data-capped]::after { opacity: 1; }
.ui-tcl__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tcl__t-key { color: var(--ui-tcl-key); }
.ui-tcl__t-str { color: var(--ui-tcl-str); }
.ui-tcl__t-num { color: var(--ui-tcl-num); }
.ui-tcl__t-lit { color: var(--ui-tcl-lit); }

.ui-tcl__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 5px;
  color: var(--ui-tcl-text);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message and an optional retry */
.ui-tcl__error {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px 10px 9px 11px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-tcl-red-bg);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-red-line);
}
.ui-tcl__error > .ui-tcl__err { flex: none; width: 14px; height: 14px; margin-top: 2px; fill: none; stroke-linecap: round; }
.ui-tcl__error-text {
  flex: 1;
  min-width: 0;
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tcl-red);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.ui-tcl__retry {
  all: unset;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 26px;
  margin: -3px 0;
  padding: 0 10px 0 8px;
  border-radius: var(--aui-radius-sm, 7px);
  background: var(--ui-tcl-bg);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  color: var(--ui-tcl-ink);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcl__retry svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcl__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tcl-ease); }

/* Group: one quiet line with the tool icons stacked, the cards below */
.ui-tcl-group { display: grid; }
.ui-tcl-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 9px;
  justify-self: start;
  max-width: 100%;
  min-height: 36px;
  padding: 4px 10px 4px 5px;
  border-radius: var(--aui-radius, 10px);
  color: var(--ui-tcl-text);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcl-group__stack { display: flex; flex: none; }
.ui-tcl-group__stack .ui-tcl__icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line), 0 0 0 2px var(--ui-tcl-ring);
  animation: ui-tcl-pop 420ms var(--ui-tcl-ease) both;
}
.ui-tcl-group__stack .ui-tcl__icon + .ui-tcl__icon { margin-left: -5px; }
.ui-tcl-group__stack .ui-tcl__icon > svg { width: 13px; height: 13px; }
.ui-tcl-group__title {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tcl-in 360ms var(--ui-tcl-ease) backwards;
}
.ui-tcl-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tcl-group__failed { flex: none; color: var(--ui-tcl-red); }
.ui-tcl-group__time { flex: none; color: var(--ui-tcl-muted); font-variant-numeric: tabular-nums; }
.ui-tcl-group__list { display: grid; gap: 8px; padding-top: 8px; }

/* A soft light sweeping over "Using tools…" */
.ui-tcl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tcl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tcl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tcl-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tcl-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tcl-spin { to { transform: rotate(360deg); } }
@keyframes ui-tcl-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tcl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tcl *,
  .ui-tcl-group *,
  .ui-tcl *::after,
  .ui-tcl-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tcl__shine::after { display: none; }
  .ui-tcl__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tcl,
:where(.dark, [data-theme="dark"]) .ui-tcl-group {
  --ui-tcl-ink: var(--aui-ink, #ededed);
  --ui-tcl-text: var(--aui-muted, #a1a1a1);
  --ui-tcl-muted: var(--aui-muted, #7c7c7c);
  --ui-tcl-bg: var(--aui-surface, #161618);
  --ui-tcl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tcl-hover: var(--aui-subtle, rgba(255, 255, 255, 0.035));
  --ui-tcl-tile: #1d1d20;
  --ui-tcl-code: #1d1d20;
  --ui-tcl-ring: #161618;
  --ui-tcl-red: var(--aui-danger, #ff8a7a);
  --ui-tcl-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 8%, transparent);
  --ui-tcl-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-tcl-key: #ededed;
  --ui-tcl-str: var(--aui-teal, #4fc3b4);
  --ui-tcl-num: var(--aui-orange, #f2a15c);
  --ui-tcl-lit: #cfaef5;
  --ui-tcl-shine: rgba(255, 255, 255, 0.95);
  --ui-tcl-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tcl { box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tcl-line)); }
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("e",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
  type PointerEvent as ReactPointerEvent,
  type FocusEvent as ReactFocusEvent,
} from "react";

/*
 * Tooltip – a single self-contained file, clean style.
 * A small dark label for one control: it shows on hover after a short wait and at once under keyboard focus, and goes
 * on Escape, when the pointer leaves, on blur and on a click. Once one is open, its neighbours show at once (the
 * skip-delay window), so you can run along a toolbar and read every name. It lives in the top layer, so no card's
 * overflow cuts it, and flips to stay on screen. An optional shortcut sits inside it (⌘K). Never interactive content.
 * The styles are injected below, so no extra files are needed.
 */

export type TooltipProps = {
  /** The label – a few words; it wraps at about 240px. Empty or null: only the child is rendered */
  content: ReactNode;
  /** A keyboard shortcut shown after the label, e.g. "⌘K" */
  shortcut?: string;
  /** Exactly one element that takes a ref and focus – a button, a link, an Icon Button */
  children: ReactElement;
  /** Where it shows; it flips to the other side when there is no room */
  side?: "top" | "bottom" | "left" | "right";
  /** Which edges line up: start · center · end (start is the left, or the right in RTL) */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px */
  offset?: number;
  /** How long the pointer rests on the trigger before it shows, in ms – keyboard focus shows it at once */
  delay?: number;
  /** Never shows it, e.g. when a label is not cut off */
  disabled?: boolean;
  /** Controls it from outside (with onOpenChange); leave it out and it opens on its own */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** A class for the label */
  className?: string;
};

/** A neighbour that opens within this many ms of the last one closing shows at once */
const SKIP = 300;
/** The pointer may cross the gap onto the label without it closing (so it can be read under a magnifier) */
const GRACE = 120;

/** Only one label at a time on the page – and the skip-delay window that makes neighbours show at once */
const group: { current: { close: () => void } | null; warmUntil: number } = { current: null, warmUntil: 0 };

export function Tooltip({
  content,
  shortcut,
  children,
  side = "top",
  align = "center",
  offset = 6,
  delay = 500,
  disabled,
  open: openProp,
  onOpenChange,
  className,
}: TooltipProps) {
  const uid = useId();
  const tipId = \`\${uid}-tip\`;
  const keysId = \`\${uid}-keys\`;
  const trigger = useRef<HTMLElement | null>(null);
  const tip = useRef<HTMLSpanElement | null>(null);
  const timer = useRef(0);
  // After a click or Escape it stays closed until the pointer leaves or the focus goes
  const blocked = useRef(false);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const empty = content == null || typeof content === "boolean" || content === "";
  const open = !disabled && !empty && (openProp ?? shown);

  const change = useRef<(v: boolean) => void>(() => {});
  change.current = (v: boolean) => {
    window.clearTimeout(timer.current);
    if (openProp === undefined) setShown(v);
    if (v !== open) onOpenChange?.(v);
  };
  const me = useRef({ close: () => change.current(false) });

  const show = (now: boolean) => {
    window.clearTimeout(timer.current);
    const el = trigger.current;
    if (disabled || empty || blocked.current || !el || el.getAttribute("aria-expanded") === "true") return;
    // A neighbour is open, or one just closed: no wait and no fade
    const warm = (group.current && group.current !== me.current) || Date.now() < group.warmUntil;
    if (now || warm) {
      setInstant(!!warm);
      change.current(true);
    } else {
      timer.current = window.setTimeout(() => {
        setInstant(false);
        change.current(true);
      }, Math.max(0, delay));
    }
  };
  const hide = (later = false) => {
    window.clearTimeout(timer.current);
    if (later) timer.current = window.setTimeout(() => change.current(false), GRACE);
    else change.current(false);
  };

  // One at a time: opening this one closes the other; closing opens the skip-delay window
  useEffect(() => {
    if (!open) return;
    const self = me.current;
    if (group.current && group.current !== self) group.current.close();
    group.current = self;
    // When the label just repeats the trigger's own name, screen readers only get the shortcut from it
    const el = trigger.current;
    const name = (el?.getAttribute("aria-label") || el?.textContent || "").trim();
    setQuiet(typeof content === "string" && content.trim() === name);
    return () => {
      if (group.current === self) {
        group.current = null;
        group.warmUntil = Date.now() + SKIP;
      }
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Into the top layer next to the trigger before paint; it follows on scroll and resize
  useLayoutEffect(() => {
    const el = tip.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => {
      const a = trigger.current;
      if (a) place(el, a, side, align, offset);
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
  }, [open, side, align, offset]);

  // Escape closes it first – caught early, so a dialog around it stays open
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      e.stopPropagation();
      blocked.current = true;
      change.current(false);
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [open]);

  if (!isValidElement(children)) return <>{children}</>;
  const own = children.props as Record<string, unknown> & { ref?: Ref<HTMLElement> };
  const call = (name: string, e: SyntheticEvent) => (own[name] as ((e: SyntheticEvent) => void) | undefined)?.(e);
  // The child's handler runs first; when it calls preventDefault, the tooltip leaves the event alone
  const wrap =
    <E extends SyntheticEvent>(name: string, mine: (e: E) => void) =>
    (e: E) => {
      call(name, e);
      if (!e.defaultPrevented) mine(e);
    };

  const describedBy = [own["aria-describedby"], open && (quiet ? (shortcut ? keysId : null) : tipId)].filter(Boolean).join(" ") || undefined;

  const trig = cloneElement(children as ReactElement<Record<string, unknown>>, {
    ref: (el: HTMLElement | null) => {
      trigger.current = el;
      const r = own.ref;
      if (typeof r === "function") r(el);
      else if (r) (r as { current: HTMLElement | null }).current = el;
    },
    "aria-describedby": describedBy,
    // Touch has no hover: a tap never opens it (the label must not live only in a tooltip)
    onPointerEnter: wrap("onPointerEnter", (e: ReactPointerEvent) => {
      if (e.pointerType !== "touch") show(false);
    }),
    onPointerLeave: wrap("onPointerLeave", (e: ReactPointerEvent) => {
      blocked.current = false;
      if (e.pointerType !== "touch") hide(true);
    }),
    onPointerDown: wrap("onPointerDown", () => {
      blocked.current = true;
      hide();
    }),
    onClick: wrap("onClick", () => {
      blocked.current = true;
      hide();
    }),
    // Keyboard focus shows it at once; a click's focus does not
    onFocus: wrap("onFocus", (e: ReactFocusEvent) => {
      let visible = true;
      try {
        visible = (e.currentTarget as HTMLElement).matches(":focus-visible");
      } catch {}
      if (visible) show(true);
    }),
    onBlur: wrap("onBlur", () => {
      blocked.current = false;
      hide();
    }),
  });

  return (
    <>
      {trig}
      {open && (
        <span
          ref={tip}
          id={tipId}
          role="tooltip"
          className={["ui-tipc", className].filter(Boolean).join(" ")}
          popover="manual"
          data-side={side}
          data-instant={instant || undefined}
          // The pointer can rest on the label itself; leaving it closes it
          onPointerEnter={() => window.clearTimeout(timer.current)}
          onPointerLeave={() => hide(true)}
        >
          {/* React 19 hoists this into <head> once, no matter how many tooltips render */}
          <style href="ui-tooltip-clean" precedence="default">
            {css}
          </style>
          <span className="ui-tipc__text" dir="auto">
            {content}
          </span>
          {shortcut && (
            <kbd className="ui-tipc__keys" id={keysId}>
              {shortcut}
            </kbd>
          )}
        </span>
      )}
    </>
  );
}

/* ---------- Helpers ---------- */

/** The top layer, so no overflow cuts it and no z-index fights it */
function showLayer(el: HTMLElement) {
  if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
}
function hideLayer(el: HTMLElement) {
  if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
}

/**
 * Puts the fixed label next to the trigger: on the preferred side, or the other one when that has more room (beside it
 * with no room either way: above or under it); the edge it lines up with switches when it would stick out, and it is
 * pushed inside the window as a last resort
 */
function place(el: HTMLElement, trigger: HTMLElement, side: "top" | "bottom" | "left" | "right", align: "start" | "center" | "end", gap: number) {
  const pad = 8;
  const r = trigger.getBoundingClientRect();
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" } as const;
  let s: keyof typeof room = side;
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  if ((s === "left" || s === "right") && room[s] < w) s = room.top >= h || room.top >= room.bottom ? "top" : "bottom";
  // start and end follow the reading direction above and below
  const rtl = getComputedStyle(trigger).direction === "rtl";
  const a = (s === "top" || s === "bottom") && rtl && align !== "center" ? (align === "start" ? "end" : "start") : align;
  let top: number;
  let left: number;
  if (s === "top" || s === "bottom") {
    top = s === "bottom" ? r.bottom + gap : r.top - gap - h;
    left = a === "start" ? r.left : a === "end" ? r.right - w : r.left + r.width / 2 - w / 2;
    left = Math.min(Math.max(pad, left), vw - pad - w);
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : a === "end" ? r.bottom - h : r.top + r.height / 2 - h / 2;
    top = Math.min(Math.max(pad, top), Math.max(pad, vh - pad - h));
  }
  el.style.top = \`\${Math.round(top)}px\`;
  el.style.left = \`\${Math.round(left)}px\`;
  el.dataset.side = s;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer – it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label – follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("f",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
  type PointerEvent as ReactPointerEvent,
  type FocusEvent as ReactFocusEvent,
} from "react";

/*
 * Tooltip – a single self-contained file, classic style.
 * A small dark label for one control: it shows on hover after a short wait and at once under keyboard focus, and goes
 * on Escape, when the pointer leaves, on blur and on a click. Once one is open, its neighbours show at once (the
 * skip-delay window), so you can run along a toolbar and read every name. It lives in the top layer, so no card's
 * overflow cuts it, and flips to stay on screen. An optional shortcut sits inside it (⌘K). Never interactive content.
 * The styles are injected below, so no extra files are needed.
 */

export type TooltipProps = {
  /** The label – a few words; it wraps at about 240px. Empty or null: only the child is rendered */
  content: ReactNode;
  /** A keyboard shortcut shown after the label, e.g. "⌘K" */
  shortcut?: string;
  /** Exactly one element that takes a ref and focus – a button, a link, an Icon Button */
  children: ReactElement;
  /** Where it shows; it flips to the other side when there is no room */
  side?: "top" | "bottom" | "left" | "right";
  /** Which edges line up: start · center · end (start is the left, or the right in RTL) */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px */
  offset?: number;
  /** How long the pointer rests on the trigger before it shows, in ms – keyboard focus shows it at once */
  delay?: number;
  /** Never shows it, e.g. when a label is not cut off */
  disabled?: boolean;
  /** Controls it from outside (with onOpenChange); leave it out and it opens on its own */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** A class for the label */
  className?: string;
};

/** A neighbour that opens within this many ms of the last one closing shows at once */
const SKIP = 300;
/** The pointer may cross the gap onto the label without it closing (so it can be read under a magnifier) */
const GRACE = 120;

/** Only one label at a time on the page – and the skip-delay window that makes neighbours show at once */
const group: { current: { close: () => void } | null; warmUntil: number } = { current: null, warmUntil: 0 };

export function Tooltip({
  content,
  shortcut,
  children,
  side = "top",
  align = "center",
  offset = 6,
  delay = 500,
  disabled,
  open: openProp,
  onOpenChange,
  className,
}: TooltipProps) {
  const uid = useId();
  const tipId = \`\${uid}-tip\`;
  const keysId = \`\${uid}-keys\`;
  const trigger = useRef<HTMLElement | null>(null);
  const tip = useRef<HTMLSpanElement | null>(null);
  const timer = useRef(0);
  // After a click or Escape it stays closed until the pointer leaves or the focus goes
  const blocked = useRef(false);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const empty = content == null || typeof content === "boolean" || content === "";
  const open = !disabled && !empty && (openProp ?? shown);

  const change = useRef<(v: boolean) => void>(() => {});
  change.current = (v: boolean) => {
    window.clearTimeout(timer.current);
    if (openProp === undefined) setShown(v);
    if (v !== open) onOpenChange?.(v);
  };
  const me = useRef({ close: () => change.current(false) });

  const show = (now: boolean) => {
    window.clearTimeout(timer.current);
    const el = trigger.current;
    if (disabled || empty || blocked.current || !el || el.getAttribute("aria-expanded") === "true") return;
    // A neighbour is open, or one just closed: no wait and no fade
    const warm = (group.current && group.current !== me.current) || Date.now() < group.warmUntil;
    if (now || warm) {
      setInstant(!!warm);
      change.current(true);
    } else {
      timer.current = window.setTimeout(() => {
        setInstant(false);
        change.current(true);
      }, Math.max(0, delay));
    }
  };
  const hide = (later = false) => {
    window.clearTimeout(timer.current);
    if (later) timer.current = window.setTimeout(() => change.current(false), GRACE);
    else change.current(false);
  };

  // One at a time: opening this one closes the other; closing opens the skip-delay window
  useEffect(() => {
    if (!open) return;
    const self = me.current;
    if (group.current && group.current !== self) group.current.close();
    group.current = self;
    // When the label just repeats the trigger's own name, screen readers only get the shortcut from it
    const el = trigger.current;
    const name = (el?.getAttribute("aria-label") || el?.textContent || "").trim();
    setQuiet(typeof content === "string" && content.trim() === name);
    return () => {
      if (group.current === self) {
        group.current = null;
        group.warmUntil = Date.now() + SKIP;
      }
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Into the top layer next to the trigger before paint; it follows on scroll and resize
  useLayoutEffect(() => {
    const el = tip.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => {
      const a = trigger.current;
      if (a) place(el, a, side, align, offset);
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
  }, [open, side, align, offset]);

  // Escape closes it first – caught early, so a dialog around it stays open
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      e.stopPropagation();
      blocked.current = true;
      change.current(false);
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [open]);

  if (!isValidElement(children)) return <>{children}</>;
  const own = children.props as Record<string, unknown> & { ref?: Ref<HTMLElement> };
  const call = (name: string, e: SyntheticEvent) => (own[name] as ((e: SyntheticEvent) => void) | undefined)?.(e);
  // The child's handler runs first; when it calls preventDefault, the tooltip leaves the event alone
  const wrap =
    <E extends SyntheticEvent>(name: string, mine: (e: E) => void) =>
    (e: E) => {
      call(name, e);
      if (!e.defaultPrevented) mine(e);
    };

  const describedBy = [own["aria-describedby"], open && (quiet ? (shortcut ? keysId : null) : tipId)].filter(Boolean).join(" ") || undefined;

  const trig = cloneElement(children as ReactElement<Record<string, unknown>>, {
    ref: (el: HTMLElement | null) => {
      trigger.current = el;
      const r = own.ref;
      if (typeof r === "function") r(el);
      else if (r) (r as { current: HTMLElement | null }).current = el;
    },
    "aria-describedby": describedBy,
    // Touch has no hover: a tap never opens it (the label must not live only in a tooltip)
    onPointerEnter: wrap("onPointerEnter", (e: ReactPointerEvent) => {
      if (e.pointerType !== "touch") show(false);
    }),
    onPointerLeave: wrap("onPointerLeave", (e: ReactPointerEvent) => {
      blocked.current = false;
      if (e.pointerType !== "touch") hide(true);
    }),
    onPointerDown: wrap("onPointerDown", () => {
      blocked.current = true;
      hide();
    }),
    onClick: wrap("onClick", () => {
      blocked.current = true;
      hide();
    }),
    // Keyboard focus shows it at once; a click's focus does not
    onFocus: wrap("onFocus", (e: ReactFocusEvent) => {
      let visible = true;
      try {
        visible = (e.currentTarget as HTMLElement).matches(":focus-visible");
      } catch {}
      if (visible) show(true);
    }),
    onBlur: wrap("onBlur", () => {
      blocked.current = false;
      hide();
    }),
  });

  return (
    <>
      {trig}
      {open && (
        <span
          ref={tip}
          id={tipId}
          role="tooltip"
          className={["ui-tip", className].filter(Boolean).join(" ")}
          popover="manual"
          data-side={side}
          data-instant={instant || undefined}
          // The pointer can rest on the label itself; leaving it closes it
          onPointerEnter={() => window.clearTimeout(timer.current)}
          onPointerLeave={() => hide(true)}
        >
          {/* React 19 hoists this into <head> once, no matter how many tooltips render */}
          <style href="ui-tooltip" precedence="default">
            {css}
          </style>
          <span className="ui-tip__text" dir="auto">
            {content}
          </span>
          {shortcut && (
            <kbd className="ui-tip__keys" id={keysId}>
              {shortcut}
            </kbd>
          )}
        </span>
      )}
    </>
  );
}

/* ---------- Helpers ---------- */

/** The top layer, so no overflow cuts it and no z-index fights it */
function showLayer(el: HTMLElement) {
  if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
}
function hideLayer(el: HTMLElement) {
  if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
}

/**
 * Puts the fixed label next to the trigger: on the preferred side, or the other one when that has more room (beside it
 * with no room either way: above or under it); the edge it lines up with switches when it would stick out, and it is
 * pushed inside the window as a last resort
 */
function place(el: HTMLElement, trigger: HTMLElement, side: "top" | "bottom" | "left" | "right", align: "start" | "center" | "end", gap: number) {
  const pad = 8;
  const r = trigger.getBoundingClientRect();
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" } as const;
  let s: keyof typeof room = side;
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  if ((s === "left" || s === "right") && room[s] < w) s = room.top >= h || room.top >= room.bottom ? "top" : "bottom";
  // start and end follow the reading direction above and below
  const rtl = getComputedStyle(trigger).direction === "rtl";
  const a = (s === "top" || s === "bottom") && rtl && align !== "center" ? (align === "start" ? "end" : "start") : align;
  let top: number;
  let left: number;
  if (s === "top" || s === "bottom") {
    top = s === "bottom" ? r.bottom + gap : r.top - gap - h;
    left = a === "start" ? r.left : a === "end" ? r.right - w : r.left + r.width / 2 - w / 2;
    left = Math.min(Math.max(pad, left), vw - pad - w);
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : a === "end" ? r.bottom - h : r.top + r.height / 2 - h / 2;
    top = Math.min(Math.max(pad, top), Math.max(pad, vh - pad - h));
  }
  el.style.top = \`\${Math.round(top)}px\`;
  el.style.left = \`\${Math.round(left)}px\`;
  el.dataset.side = s;
}

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-tip (see Theming in the docs) */
.ui-tip {
  --ui-tip-bg: #171717;
  --ui-tip-ink: #ffffff;
  --ui-tip-muted: rgba(255, 255, 255, 0.72);
  --ui-tip-key: rgba(255, 255, 255, 0.14);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.32), 0 2px 6px -2px rgba(0, 0, 0, 0.12);
  --ui-tip-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer – it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 5px 9px;
  border: 0;
  border-radius: var(--aui-radius-sm, 8px);
  background: var(--ui-tip-bg);
  box-shadow: var(--ui-tip-shadow);
  color: var(--ui-tip-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  letter-spacing: -0.005em;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tip-in 160ms var(--ui-tip-ease) both;
}
.ui-tip::backdrop { display: none; }
.ui-tip__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: a small key chip, never broken across lines */
.ui-tip__keys {
  flex: none;
  align-self: center;
  margin: 0 -3px 0 0;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--ui-tip-key);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tip-muted);
  white-space: nowrap;
}

/* It drifts in 3px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tip[data-side="bottom"] { animation-name: ui-tip-in-down; }
.ui-tip[data-side="left"] { animation-name: ui-tip-in-left; }
.ui-tip[data-side="right"] { animation-name: ui-tip-in-right; }
.ui-tip[data-instant] { animation: none; }
@keyframes ui-tip-in { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-tip-in-down { from { opacity: 0; transform: translateY(-3px); } }
@keyframes ui-tip-in-left { from { opacity: 0; transform: translateX(3px); } }
@keyframes ui-tip-in-right { from { opacity: 0; transform: translateX(-3px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tip { padding: 6px 10px; font-size: 13.5px; line-height: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tip { animation: none; }
}

/* Dark mode: a light label – follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tip {
  --ui-tip-bg: #fafafa;
  --ui-tip-ink: #171717;
  --ui-tip-muted: rgba(0, 0, 0, 0.6);
  --ui-tip-key: rgba(0, 0, 0, 0.07);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06);
  color-scheme: dark;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("g",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/*
 * Tree View (Clean) – a nested list of folders and files, or any hierarchy, in a single self-contained file.
 * A chevron opens and closes a branch, which grows and shrinks in height; thin guides show which level a row is on.
 * One row can be selected (onSelect). Follows the WAI-ARIA tree pattern: one tab stop, ↑ ↓ move, → opens or goes to
 * the first child, ← closes or goes to the parent, Home / End, * opens every sibling, and typing a name jumps to it.
 * The open branches can be controlled (expanded + onExpandedChange) or left to the tree (defaultExpanded).
 * Clean style: quiet 28px rows, gray glyphs, a light-gray fill for the selected row.
 * The styles are injected below, so no extra files are needed.
 */

export type TreeNode = {
  /** Unique in the whole tree */
  id: string;
  /** The name – one line, long ones end in … with the full name on hover; also what typing jumps to */
  label: string;
  /** A glyph before the name, e.g. a folder or file icon (16px) */
  icon?: ReactNode;
  /** A glyph for while the branch is open, e.g. an open folder – falls back to icon */
  openIcon?: ReactNode;
  /** Quiet text at the end of the row, e.g. a count or a size */
  meta?: ReactNode;
  disabled?: boolean;
  /** Its children – any list (even an empty one) makes it a branch that opens and closes */
  children?: TreeNode[];
};

export type TreeViewProps = {
  items: TreeNode[];
  /** Controlled: the ids of the open branches */
  expanded?: string[];
  /** Uncontrolled: the branches open at the start */
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
  /** Controlled: the id of the selected row, or null for none */
  selected?: string | null;
  /** Uncontrolled: the row selected at the start */
  defaultSelected?: string | null;
  /** A row was picked – by a click, Enter or Space */
  onSelect?: (id: string, node: TreeNode) => void;
  /** Thin vertical lines that show each level – on by default */
  guides?: boolean;
  /** Shown inside an open branch without children */
  emptyText?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
};

/** A node with what the tree works out about it once: its level, parent, place among its siblings */
type Entry = { node: TreeNode; id: string; n: number; depth: number; parent: string | null; pos: number; size: number; kids: Entry[] | null };

export function TreeView({
  items,
  expanded: expandedProp,
  defaultExpanded,
  onExpandedChange,
  selected: selectedProp,
  defaultSelected = null,
  onSelect,
  guides = true,
  emptyText = "Empty",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  className,
}: TreeViewProps) {
  const uid = useId();
  const root = useRef<HTMLUListElement>(null);
  const els = useRef(new Map<string, HTMLLIElement>());

  // Gaps and repeated ids drop out – one id, one row (and no endless loop if a node holds itself)
  const { roots, byId } = useMemo(() => normalize(items), [items]);

  const [innerOpen, setInnerOpen] = useState<string[]>(() => (Array.isArray(defaultExpanded) ? defaultExpanded : []));
  const openList = expandedProp !== undefined ? (Array.isArray(expandedProp) ? expandedProp : []) : innerOpen;
  const open = useMemo(() => new Set(openList.map(String)), [openList]);

  const [innerSel, setInnerSel] = useState<string | null>(defaultSelected);
  const selected = selectedProp !== undefined ? selectedProp : innerSel;

  const [focused, setFocused] = useState<string | null>(null);
  // Branches that were open once keep their rows, so closing (and opening again) can animate
  const seen = useRef(new Set<string>());

  // The rows you can see, top to bottom
  const visible = useMemo(() => {
    const out: Entry[] = [];
    const walk = (list: Entry[]) => {
      for (const e of list) {
        out.push(e);
        if (e.kids && open.has(e.id)) walk(e.kids);
      }
    };
    walk(roots);
    return out;
  }, [roots, open]);
  const nav = visible.filter((e) => !e.node.disabled);

  const setOpen = (id: string, to: boolean) => {
    if (open.has(id) === to) return;
    const next = to ? [...openList, id] : openList.filter((x) => String(x) !== id);
    if (expandedProp === undefined) setInnerOpen(next);
    onExpandedChange?.(next);
  };
  const openMany = (ids: string[]) => {
    const add = ids.filter((id) => !open.has(id));
    if (!add.length) return;
    const next = [...openList, ...add];
    if (expandedProp === undefined) setInnerOpen(next);
    onExpandedChange?.(next);
  };
  const select = (e: Entry) => {
    if (e.node.disabled) return;
    if (selectedProp === undefined) setInnerSel(e.id);
    onSelect?.(e.id, e.node);
  };
  const focusId = (id: string | undefined) => {
    if (id) els.current.get(id)?.focus();
  };

  // One tab stop: the row last focused, else the selected one, else the first
  const stop = (nav.find((e) => e.id === focused) ?? nav.find((e) => e.id === selected) ?? nav[0])?.id;

  // A branch closed around the focused row (e.g. from outside): the focus moves up to the nearest row still shown
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    if (!active || !root.current?.contains(active) || active.getAttribute("role") !== "treeitem") return;
    let id: string | null | undefined = active.dataset.id;
    const shown = new Set(visible.map((e) => e.id));
    if (id && shown.has(id)) return;
    while (id && !shown.has(id)) id = byId.get(id)?.parent;
    if (id) focusId(id);
  }, [visible, byId]);

  // Typing a name jumps to the next row that starts with it
  const typed = useRef({ text: "", at: 0 });
  const typeAhead = (key: string, from: number) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 700 ? key : t.text + key;
    t.at = now;
    const q = t.text.toLocaleLowerCase();
    // The same letter again and again steps through the rows with that letter
    const same = [...q].every((c) => c === q[0]);
    const needle = same ? q[0] : q;
    const start = same ? from + 1 : from;
    for (let k = 0; k < nav.length; k++) {
      const e = nav[(start + k + nav.length) % nav.length];
      if (String(e.node.label ?? "").trimStart().toLocaleLowerCase().startsWith(needle)) return focusId(e.id);
    }
  };

  const onKeyDown = (ev: KeyboardEvent<HTMLUListElement>) => {
    const el = ev.target as HTMLElement;
    if (el.getAttribute("role") !== "treeitem" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const e = byId.get(el.dataset.id ?? "");
    if (!e) return;
    const at = nav.indexOf(e);
    // In right-to-left pages → closes and ← opens
    const rtl = root.current ? getComputedStyle(root.current).direction === "rtl" : false;
    const inward = rtl ? "ArrowLeft" : "ArrowRight";
    const outward = rtl ? "ArrowRight" : "ArrowLeft";
    const isOpen = e.kids !== null && open.has(e.id);
    let done = true;
    switch (ev.key) {
      case "ArrowDown":
        focusId(nav[at + 1]?.id);
        break;
      case "ArrowUp":
        focusId(at > 0 ? nav[at - 1].id : undefined);
        break;
      case "Home":
        focusId(nav[0]?.id);
        break;
      case "End":
        focusId(nav[nav.length - 1]?.id);
        break;
      case inward:
        if (e.kids && !e.node.disabled) {
          if (!isOpen) setOpen(e.id, true);
          else focusId(e.kids.find((k) => !k.node.disabled)?.id);
        }
        break;
      case outward:
        if (isOpen) setOpen(e.id, false);
        else focusId(e.parent ?? undefined);
        break;
      case "Enter":
        select(e);
        if (e.kids && !e.node.disabled) setOpen(e.id, !isOpen);
        break;
      case " ":
        select(e);
        break;
      case "*": {
        const siblings = e.parent ? byId.get(e.parent)?.kids ?? [] : roots;
        openMany(siblings.filter((s) => s.kids && !s.node.disabled).map((s) => s.id));
        break;
      }
      default:
        if (ev.key.length === 1 && /\\S/.test(ev.key)) typeAhead(ev.key, at);
        else done = false;
    }
    if (done) ev.preventDefault();
  };

  const level = (list: Entry[]): ReactNode =>
    list.map((e) => {
      const branch = e.kids !== null;
      const isOpen = branch && open.has(e.id);
      if (isOpen) seen.current.add(e.id);
      const disabled = !!e.node.disabled;
      const labelId = \`\${uid}-l\${e.n}\`;
      const metaId = \`\${uid}-m\${e.n}\`;
      const icon = isOpen && e.node.openIcon != null ? e.node.openIcon : e.node.icon;
      return (
        <li
          key={e.id}
          ref={(el) => {
            if (el) els.current.set(e.id, el);
            else els.current.delete(e.id);
          }}
          role="treeitem"
          className="ui-tvc__item"
          data-id={e.id}
          aria-level={e.depth + 1}
          aria-posinset={e.pos}
          aria-setsize={e.size}
          aria-expanded={branch ? isOpen : undefined}
          aria-selected={e.id === selected}
          aria-disabled={disabled || undefined}
          aria-labelledby={labelId}
          aria-describedby={e.node.meta != null ? metaId : undefined}
          tabIndex={e.id === stop ? 0 : -1}
          onFocus={(ev) => {
            if (ev.target === ev.currentTarget) setFocused(e.id);
          }}
        >
          <div
            className="ui-tvc__row"
            style={{ ["--ui-tvc-d" as string]: e.depth }}
            // A disabled row takes no focus from a press – the focus stays where it was
            onMouseDown={disabled ? (ev) => ev.preventDefault() : undefined}
            onClick={() => {
              if (disabled) return;
              select(e);
              if (branch) setOpen(e.id, !isOpen);
            }}
          >
            <span
              className="ui-tvc__chev"
              aria-hidden="true"
              onClick={
                branch
                  ? (ev) => {
                      // The chevron only opens and closes – it doesn't select
                      ev.stopPropagation();
                      if (!disabled) setOpen(e.id, !isOpen);
                    }
                  : undefined
              }
            >
              {branch && <Chevron />}
            </span>
            {icon != null && (
              <span className="ui-tvc__icon" aria-hidden="true">
                {icon}
              </span>
            )}
            <span className="ui-tvc__label" id={labelId} dir="auto" title={e.node.label}>
              {e.node.label}
            </span>
            {e.node.meta != null && (
              <span className="ui-tvc__meta" id={metaId} dir="auto">
                {e.node.meta}
              </span>
            )}
          </div>
          {branch && (
            <div className="ui-tvc__fold" data-open={isOpen || undefined}>
              <ul role="group" className="ui-tvc__group" style={{ ["--ui-tvc-d" as string]: e.depth + 1 }}>
                {(isOpen || seen.current.has(e.id)) &&
                  (e.kids!.length ? (
                    level(e.kids!)
                  ) : (
                    <li role="none" className="ui-tvc__empty" style={{ ["--ui-tvc-d" as string]: e.depth + 1 }}>
                      {emptyText}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </li>
      );
    });

  return (
    <ul
      ref={root}
      role="tree"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={["ui-tvc", className].filter(Boolean).join(" ")}
      data-guides={guides || undefined}
      onKeyDown={onKeyDown}
    >
      {/* React 19 hoists this into <head> once, no matter how many trees render */}
      <style href="ui-tree-view-clean" precedence="default">
        {css}
      </style>
      {level(roots)}
    </ul>
  );
}

function normalize(items: TreeNode[]) {
  const byId = new Map<string, Entry>();
  let n = 0;
  const walk = (list: unknown, depth: number, parent: string | null): Entry[] => {
    const out: Entry[] = [];
    for (const node of Array.isArray(list) ? (list as TreeNode[]) : []) {
      if (!node || node.id == null) continue;
      const id = String(node.id);
      if (byId.has(id)) continue;
      const e: Entry = { node, id, n: n++, depth, parent, pos: 0, size: 0, kids: null };
      byId.set(id, e);
      out.push(e);
    }
    out.forEach((e, i) => {
      e.pos = i + 1;
      e.size = out.length;
      e.kids = Array.isArray(e.node.children) ? walk(e.node.children, depth + 1, e.id) : null;
    });
    return out;
  };
  return { roots: walk(items, 0, null), byId };
}

/* Chevron – Hugeicons Free (MIT, © Hugeicons, hugeicons.com), ArrowRight01 */
const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9 6c0 0 6 4.42 6 6s-6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-tvc (see Theming in the docs) */
.ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tvc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tvc-meta: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tvc-wash: rgba(0, 0, 0, 0.03);
  --ui-tvc-fill: rgba(0, 0, 0, 0.06);
  --ui-tvc-guide: rgba(0, 0, 0, 0.07);
  --ui-tvc-guide-on: rgba(0, 0, 0, 0.2);
  --ui-tvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tvc-ease: var(--aui-ease, cubic-bezier(0.25, 0.9, 0.3, 1));
  /* Sizes: 28px rows, 16px per level */
  --ui-tvc-h: 28px;
  --ui-tvc-pad: 6px;
  --ui-tvc-indent: 16px;
  --ui-tvc-chev: 16px;
  --ui-tvc-r: var(--aui-radius, 6px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tvc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tvc *, .ui-tvc *::before, .ui-tvc *::after { box-sizing: border-box; }
.ui-tvc__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tvc__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta – one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tvc__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%)) var(--ui-tvc-pad);
  overflow: hidden;
  border-radius: var(--ui-tvc-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row { background: var(--ui-tvc-fill); }
@media (hover: hover) {
  .ui-tvc__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tvc__row:hover { background: var(--ui-tvc-wash); }
  .ui-tvc__row:hover .ui-tvc__chev { color: var(--ui-tvc-meta); }
}
.ui-tvc__item[aria-disabled="true"] > .ui-tvc__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it – never around the open branch below */
.ui-tvc__item:focus { outline: none; }
.ui-tvc__item:focus-visible > .ui-tvc__row { outline: 2px solid var(--ui-tvc-focus); outline-offset: -2px; }

.ui-tvc__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tvc-chev);
  height: var(--ui-tvc-chev);
  color: var(--ui-tvc-faint);
  transition: transform 200ms var(--ui-tvc-ease), color 90ms ease;
}
.ui-tvc__chev svg { display: block; }
.ui-tvc__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev { transform: rotate(90deg); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tvc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tvc-icon); }
.ui-tvc__icon svg, .ui-tvc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row .ui-tvc__icon { color: var(--ui-tvc-ink); }

/* Long names end in … – the full name on hover */
.ui-tvc__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tvc__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tvc-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tvc__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s linear 220ms;
}
.ui-tvc__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron – darker where the selected row is */
.ui-tvc[data-guides] .ui-tvc__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tvc-pad) + min((var(--ui-tvc-d) - 1) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tvc-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tvc[data-guides] .ui-tvc__group:has(> .ui-tvc__item[aria-selected="true"])::before { background: var(--ui-tvc-guide-on); }

.ui-tvc__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) + 4px) var(--ui-tvc-pad);
  font-size: 12px;
  color: var(--ui-tvc-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 36px tall */
@media (pointer: coarse) {
  .ui-tvc { --ui-tvc-h: 36px; --ui-tvc-indent: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tvc__row, .ui-tvc__chev, .ui-tvc__fold, .ui-tvc__fold[data-open], .ui-tvc[data-guides] .ui-tvc__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tvc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tvc-meta: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tvc-wash: rgba(255, 255, 255, 0.04);
  --ui-tvc-fill: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide-on: rgba(255, 255, 255, 0.24);
  --ui-tvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("h",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/*
 * Tree View – a nested list of folders and files, or any hierarchy, in a single self-contained file.
 * A chevron opens and closes a branch, which grows and shrinks in height; thin guides show which level a row is on.
 * One row can be selected (onSelect). Follows the WAI-ARIA tree pattern: one tab stop, ↑ ↓ move, → opens or goes to
 * the first child, ← closes or goes to the parent, Home / End, * opens every sibling, and typing a name jumps to it.
 * The open branches can be controlled (expanded + onExpandedChange) or left to the tree (defaultExpanded).
 * 32px rows with soft gray glyphs; the selected row gets a gray fill and a firmer name.
 * The styles are injected below, so no extra files are needed.
 */

export type TreeNode = {
  /** Unique in the whole tree */
  id: string;
  /** The name – one line, long ones end in … with the full name on hover; also what typing jumps to */
  label: string;
  /** A glyph before the name, e.g. a folder or file icon (16px) */
  icon?: ReactNode;
  /** A glyph for while the branch is open, e.g. an open folder – falls back to icon */
  openIcon?: ReactNode;
  /** Quiet text at the end of the row, e.g. a count or a size */
  meta?: ReactNode;
  disabled?: boolean;
  /** Its children – any list (even an empty one) makes it a branch that opens and closes */
  children?: TreeNode[];
};

export type TreeViewProps = {
  items: TreeNode[];
  /** Controlled: the ids of the open branches */
  expanded?: string[];
  /** Uncontrolled: the branches open at the start */
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
  /** Controlled: the id of the selected row, or null for none */
  selected?: string | null;
  /** Uncontrolled: the row selected at the start */
  defaultSelected?: string | null;
  /** A row was picked – by a click, Enter or Space */
  onSelect?: (id: string, node: TreeNode) => void;
  /** Thin vertical lines that show each level – on by default */
  guides?: boolean;
  /** Shown inside an open branch without children */
  emptyText?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
};

/** A node with what the tree works out about it once: its level, parent, place among its siblings */
type Entry = { node: TreeNode; id: string; n: number; depth: number; parent: string | null; pos: number; size: number; kids: Entry[] | null };

export function TreeView({
  items,
  expanded: expandedProp,
  defaultExpanded,
  onExpandedChange,
  selected: selectedProp,
  defaultSelected = null,
  onSelect,
  guides = true,
  emptyText = "Empty",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  className,
}: TreeViewProps) {
  const uid = useId();
  const root = useRef<HTMLUListElement>(null);
  const els = useRef(new Map<string, HTMLLIElement>());

  // Gaps and repeated ids drop out – one id, one row (and no endless loop if a node holds itself)
  const { roots, byId } = useMemo(() => normalize(items), [items]);

  const [innerOpen, setInnerOpen] = useState<string[]>(() => (Array.isArray(defaultExpanded) ? defaultExpanded : []));
  const openList = expandedProp !== undefined ? (Array.isArray(expandedProp) ? expandedProp : []) : innerOpen;
  const open = useMemo(() => new Set(openList.map(String)), [openList]);

  const [innerSel, setInnerSel] = useState<string | null>(defaultSelected);
  const selected = selectedProp !== undefined ? selectedProp : innerSel;

  const [focused, setFocused] = useState<string | null>(null);
  // Branches that were open once keep their rows, so closing (and opening again) can animate
  const seen = useRef(new Set<string>());

  // The rows you can see, top to bottom
  const visible = useMemo(() => {
    const out: Entry[] = [];
    const walk = (list: Entry[]) => {
      for (const e of list) {
        out.push(e);
        if (e.kids && open.has(e.id)) walk(e.kids);
      }
    };
    walk(roots);
    return out;
  }, [roots, open]);
  const nav = visible.filter((e) => !e.node.disabled);

  const setOpen = (id: string, to: boolean) => {
    if (open.has(id) === to) return;
    const next = to ? [...openList, id] : openList.filter((x) => String(x) !== id);
    if (expandedProp === undefined) setInnerOpen(next);
    onExpandedChange?.(next);
  };
  const openMany = (ids: string[]) => {
    const add = ids.filter((id) => !open.has(id));
    if (!add.length) return;
    const next = [...openList, ...add];
    if (expandedProp === undefined) setInnerOpen(next);
    onExpandedChange?.(next);
  };
  const select = (e: Entry) => {
    if (e.node.disabled) return;
    if (selectedProp === undefined) setInnerSel(e.id);
    onSelect?.(e.id, e.node);
  };
  const focusId = (id: string | undefined) => {
    if (id) els.current.get(id)?.focus();
  };

  // One tab stop: the row last focused, else the selected one, else the first
  const stop = (nav.find((e) => e.id === focused) ?? nav.find((e) => e.id === selected) ?? nav[0])?.id;

  // A branch closed around the focused row (e.g. from outside): the focus moves up to the nearest row still shown
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    if (!active || !root.current?.contains(active) || active.getAttribute("role") !== "treeitem") return;
    let id: string | null | undefined = active.dataset.id;
    const shown = new Set(visible.map((e) => e.id));
    if (id && shown.has(id)) return;
    while (id && !shown.has(id)) id = byId.get(id)?.parent;
    if (id) focusId(id);
  }, [visible, byId]);

  // Typing a name jumps to the next row that starts with it
  const typed = useRef({ text: "", at: 0 });
  const typeAhead = (key: string, from: number) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 700 ? key : t.text + key;
    t.at = now;
    const q = t.text.toLocaleLowerCase();
    // The same letter again and again steps through the rows with that letter
    const same = [...q].every((c) => c === q[0]);
    const needle = same ? q[0] : q;
    const start = same ? from + 1 : from;
    for (let k = 0; k < nav.length; k++) {
      const e = nav[(start + k + nav.length) % nav.length];
      if (String(e.node.label ?? "").trimStart().toLocaleLowerCase().startsWith(needle)) return focusId(e.id);
    }
  };

  const onKeyDown = (ev: KeyboardEvent<HTMLUListElement>) => {
    const el = ev.target as HTMLElement;
    if (el.getAttribute("role") !== "treeitem" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const e = byId.get(el.dataset.id ?? "");
    if (!e) return;
    const at = nav.indexOf(e);
    // In right-to-left pages → closes and ← opens
    const rtl = root.current ? getComputedStyle(root.current).direction === "rtl" : false;
    const inward = rtl ? "ArrowLeft" : "ArrowRight";
    const outward = rtl ? "ArrowRight" : "ArrowLeft";
    const isOpen = e.kids !== null && open.has(e.id);
    let done = true;
    switch (ev.key) {
      case "ArrowDown":
        focusId(nav[at + 1]?.id);
        break;
      case "ArrowUp":
        focusId(at > 0 ? nav[at - 1].id : undefined);
        break;
      case "Home":
        focusId(nav[0]?.id);
        break;
      case "End":
        focusId(nav[nav.length - 1]?.id);
        break;
      case inward:
        if (e.kids && !e.node.disabled) {
          if (!isOpen) setOpen(e.id, true);
          else focusId(e.kids.find((k) => !k.node.disabled)?.id);
        }
        break;
      case outward:
        if (isOpen) setOpen(e.id, false);
        else focusId(e.parent ?? undefined);
        break;
      case "Enter":
        select(e);
        if (e.kids && !e.node.disabled) setOpen(e.id, !isOpen);
        break;
      case " ":
        select(e);
        break;
      case "*": {
        const siblings = e.parent ? byId.get(e.parent)?.kids ?? [] : roots;
        openMany(siblings.filter((s) => s.kids && !s.node.disabled).map((s) => s.id));
        break;
      }
      default:
        if (ev.key.length === 1 && /\\S/.test(ev.key)) typeAhead(ev.key, at);
        else done = false;
    }
    if (done) ev.preventDefault();
  };

  const level = (list: Entry[]): ReactNode =>
    list.map((e) => {
      const branch = e.kids !== null;
      const isOpen = branch && open.has(e.id);
      if (isOpen) seen.current.add(e.id);
      const disabled = !!e.node.disabled;
      const labelId = \`\${uid}-l\${e.n}\`;
      const metaId = \`\${uid}-m\${e.n}\`;
      const icon = isOpen && e.node.openIcon != null ? e.node.openIcon : e.node.icon;
      return (
        <li
          key={e.id}
          ref={(el) => {
            if (el) els.current.set(e.id, el);
            else els.current.delete(e.id);
          }}
          role="treeitem"
          className="ui-tv__item"
          data-id={e.id}
          aria-level={e.depth + 1}
          aria-posinset={e.pos}
          aria-setsize={e.size}
          aria-expanded={branch ? isOpen : undefined}
          aria-selected={e.id === selected}
          aria-disabled={disabled || undefined}
          aria-labelledby={labelId}
          aria-describedby={e.node.meta != null ? metaId : undefined}
          tabIndex={e.id === stop ? 0 : -1}
          onFocus={(ev) => {
            if (ev.target === ev.currentTarget) setFocused(e.id);
          }}
        >
          <div
            className="ui-tv__row"
            style={{ ["--ui-tv-d" as string]: e.depth }}
            // A disabled row takes no focus from a press – the focus stays where it was
            onMouseDown={disabled ? (ev) => ev.preventDefault() : undefined}
            onClick={() => {
              if (disabled) return;
              select(e);
              if (branch) setOpen(e.id, !isOpen);
            }}
          >
            <span
              className="ui-tv__chev"
              aria-hidden="true"
              onClick={
                branch
                  ? (ev) => {
                      // The chevron only opens and closes – it doesn't select
                      ev.stopPropagation();
                      if (!disabled) setOpen(e.id, !isOpen);
                    }
                  : undefined
              }
            >
              {branch && <Chevron />}
            </span>
            {icon != null && (
              <span className="ui-tv__icon" aria-hidden="true">
                {icon}
              </span>
            )}
            <span className="ui-tv__label" id={labelId} dir="auto" title={e.node.label}>
              {e.node.label}
            </span>
            {e.node.meta != null && (
              <span className="ui-tv__meta" id={metaId} dir="auto">
                {e.node.meta}
              </span>
            )}
          </div>
          {branch && (
            <div className="ui-tv__fold" data-open={isOpen || undefined}>
              <ul role="group" className="ui-tv__group" style={{ ["--ui-tv-d" as string]: e.depth + 1 }}>
                {(isOpen || seen.current.has(e.id)) &&
                  (e.kids!.length ? (
                    level(e.kids!)
                  ) : (
                    <li role="none" className="ui-tv__empty" style={{ ["--ui-tv-d" as string]: e.depth + 1 }}>
                      {emptyText}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </li>
      );
    });

  return (
    <ul
      ref={root}
      role="tree"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={["ui-tv", className].filter(Boolean).join(" ")}
      data-guides={guides || undefined}
      onKeyDown={onKeyDown}
    >
      {/* React 19 hoists this into <head> once, no matter how many trees render */}
      <style href="ui-tree-view" precedence="default">
        {css}
      </style>
      {level(roots)}
    </ul>
  );
}

function normalize(items: TreeNode[]) {
  const byId = new Map<string, Entry>();
  let n = 0;
  const walk = (list: unknown, depth: number, parent: string | null): Entry[] => {
    const out: Entry[] = [];
    for (const node of Array.isArray(list) ? (list as TreeNode[]) : []) {
      if (!node || node.id == null) continue;
      const id = String(node.id);
      if (byId.has(id)) continue;
      const e: Entry = { node, id, n: n++, depth, parent, pos: 0, size: 0, kids: null };
      byId.set(id, e);
      out.push(e);
    }
    out.forEach((e, i) => {
      e.pos = i + 1;
      e.size = out.length;
      e.kids = Array.isArray(e.node.children) ? walk(e.node.children, depth + 1, e.id) : null;
    });
    return out;
  };
  return { roots: walk(items, 0, null), byId };
}

/* Chevron – Hugeicons Free (MIT, © Hugeicons, hugeicons.com), ArrowRight01 */
const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9 6c0 0 6 4.42 6 6s-6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors and motion as variables – override them on .ui-tv (see Theming in the docs) */
.ui-tv {
  --ui-tv-ink: var(--aui-ink, #171717);
  --ui-tv-text: var(--aui-ink, #262626);
  --ui-tv-icon: var(--aui-muted, #8f8f8f);
  --ui-tv-meta: var(--aui-muted, #8f8f8f);
  --ui-tv-faint: var(--aui-placeholder, #a3a3a3);
  --ui-tv-wash: #f4f4f5;
  --ui-tv-fill: #ededed;
  --ui-tv-guide: var(--aui-border, #ececec);
  --ui-tv-guide-on: #c8c8c8;
  --ui-tv-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tv-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Sizes: 32px rows, 18px per level */
  --ui-tv-h: 32px;
  --ui-tv-pad: 8px;
  --ui-tv-indent: 18px;
  --ui-tv-chev: 16px;
  --ui-tv-r: calc(var(--aui-radius-sm, 5px) + 3px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tv-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tv *, .ui-tv *::before, .ui-tv *::after { box-sizing: border-box; }
.ui-tv__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tv__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta – one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tv__row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: var(--ui-tv-h);
  padding-inline: calc(var(--ui-tv-pad) + min(var(--ui-tv-d, 0) * var(--ui-tv-indent), 45%)) var(--ui-tv-pad);
  overflow: hidden;
  border-radius: var(--ui-tv-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tv__item[aria-selected="true"] > .ui-tv__row { background: var(--ui-tv-fill); color: var(--ui-tv-ink); }
.ui-tv__item[aria-selected="true"] > .ui-tv__row .ui-tv__label { font-weight: 500; }
@media (hover: hover) {
  .ui-tv__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tv__row:hover { background: var(--ui-tv-wash); }
  .ui-tv__row:hover .ui-tv__chev { color: var(--ui-tv-meta); }
}
.ui-tv__item[aria-disabled="true"] > .ui-tv__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it – never around the open branch below */
.ui-tv__item:focus { outline: none; }
.ui-tv__item:focus-visible > .ui-tv__row { outline: 2px solid var(--ui-tv-focus); outline-offset: -2px; }

.ui-tv__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tv-chev);
  height: var(--ui-tv-chev);
  color: var(--ui-tv-faint);
  transition: transform 200ms var(--ui-tv-ease), color 90ms ease;
}
.ui-tv__chev svg { display: block; width: 14px; height: 14px; }
.ui-tv__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tv__item[aria-expanded="true"] > .ui-tv__row > .ui-tv__chev { transform: rotate(90deg); }
.ui-tv__item[aria-expanded="true"] > .ui-tv__row > .ui-tv__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tv__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tv-icon); }
.ui-tv__icon svg, .ui-tv__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tv__item[aria-selected="true"] > .ui-tv__row .ui-tv__icon { color: var(--ui-tv-ink); }

/* Long names end in … – the full name on hover */
.ui-tv__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tv__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12.5px;
  line-height: 16px;
  color: var(--ui-tv-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tv__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tv-ease), visibility 0s linear 220ms;
}
.ui-tv__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tv-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron – darker where the selected row is */
.ui-tv[data-guides] .ui-tv__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tv-pad) + min((var(--ui-tv-d) - 1) * var(--ui-tv-indent), 45%) + var(--ui-tv-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tv-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tv[data-guides] .ui-tv__group:has(> .ui-tv__item[aria-selected="true"])::before { background: var(--ui-tv-guide-on); }

.ui-tv__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tv-h);
  padding-inline: calc(var(--ui-tv-pad) + min(var(--ui-tv-d, 0) * var(--ui-tv-indent), 45%) + var(--ui-tv-chev) + 5px) var(--ui-tv-pad);
  font-size: 12.5px;
  color: var(--ui-tv-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 40px tall */
@media (pointer: coarse) {
  .ui-tv { --ui-tv-h: 40px; --ui-tv-indent: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tv__row, .ui-tv__chev, .ui-tv__fold, .ui-tv__fold[data-open], .ui-tv[data-guides] .ui-tv__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tv {
  --ui-tv-ink: var(--aui-ink, #ededed);
  --ui-tv-text: var(--aui-ink, #e4e4e7);
  --ui-tv-icon: var(--aui-muted, #8b8b92);
  --ui-tv-meta: var(--aui-muted, #8b8b92);
  --ui-tv-faint: var(--aui-placeholder, #5c5c63);
  --ui-tv-wash: rgba(255, 255, 255, 0.05);
  --ui-tv-fill: #26262a;
  --ui-tv-guide: var(--aui-border, #2a2a2e);
  --ui-tv-guide-on: #4a4a50;
  --ui-tv-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("i",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

/*
 * Agent Team – an animated card illustration, in a single self-contained file.
 * A prompt types itself into a pill and is sent; dashed lines branch out from it to three agents,
 * who pop in one after another with their role and the tools they use – then the scene starts over.
 * The artwork is laid out on a 600 × 400 grid inside a 3 : 2 frame and scales with its container.
 */

export type AgentTool = "linkedin" | "hubspot" | "slack" | "gmail" | "salesforce";

export type AgentTeamMember = {
  /** Role shown in the pill */
  role: string;
  /** Square portrait, shown in a circle */
  avatar: string;
  /** One or two tools, drawn as overlapping logo circles */
  tools?: AgentTool[];
};

export type AgentTeamProps = {
  /** Text that types itself into the prompt */
  prompt?: string;
  /** Exactly three agents, left to right */
  members: [AgentTeamMember, AgentTeamMember, AgentTeamMember];
  className?: string;
  /** Accessible description of the scene */
  label?: string;
};

/* Choreography, in ms */
const TYPE = 22; // per character
const SEND = 420; // button press after typing
const SPREAD = 700; // lines draw down
const STAGGER = 160; // between agents
const HOLD = 2600; // finished team stays
const RESET = 600; // fade back

type Phase = "typing" | "sent" | "team" | "reset";

export function AgentTeam({ prompt = "Build a team to work my inbound pipeline", members, className, label }: AgentTeamProps) {
  const id = "ui-atm" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    // Reduced motion: show the finished scene and stay there
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(prompt.length);
      setPhase("team");
      return;
    }
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const run = () => {
      setPhase("typing");
      setTyped(0);
      for (let i = 1; i <= prompt.length; i++) later(() => setTyped(i), 500 + i * TYPE);
      const typedAt = 500 + prompt.length * TYPE;
      later(() => setPhase("sent"), typedAt + SEND);
      later(() => setPhase("team"), typedAt + SEND + SPREAD * 0.55);
      const doneAt = typedAt + SEND + SPREAD + STAGGER * 3 + 500;
      later(() => setPhase("reset"), doneAt + HOLD);
      later(run, doneAt + HOLD + RESET);
    };
    run();
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [prompt]);

  const lines = ["M300 110C300 162 102 152 102 196", "M300 110V196", "M300 110C300 162 498 152 498 196"];

  return (
    <div
      className={["ui-atm", className].filter(Boolean).join(" ")}
      data-phase={phase}
      role="img"
      aria-label={label ?? \`A prompt – “\${prompt}” – builds a team of three agents: \${members.map((m) => m.role).join(", ")}\`}
    >
      {/* React 19 hoists this into <head> once, no matter how many instances render */}
      <style href="ui-agent-team" precedence="default">
        {css}
      </style>

      <svg className="ui-atm-lines" viewBox="0 0 600 400" aria-hidden="true">
        <defs>
          {lines.map((d, i) => (
            <mask key={i} id={\`\${id}-reveal-\${i}\`} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="400">
              <path className="ui-atm-reveal" d={d} pathLength={1} />
            </mask>
          ))}
        </defs>
        {lines.map((d, i) => (
          <path key={i} className="ui-atm-line" d={d} mask={\`url(#\${id}-reveal-\${i})\`} />
        ))}
      </svg>

      {/* Soft Pro-colored glow that blooms behind the prompt when it's sent */}
      <div className="ui-atm-halo" aria-hidden="true" />

      {/* Prompt */}
      <div className="ui-atm-prompt" aria-hidden="true">
        <span className="ui-atm-text">
          <bdi className="ui-atm-typed">
            {prompt.slice(0, typed)}
            <span className="ui-atm-caret" />
          </bdi>
        </span>
        <span className="ui-atm-send">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 18.5v-13M6.5 11 12 5.5l5.5 5.5" />
          </svg>
        </span>
      </div>

      {members.map((m, i) => (
        <div key={i} className="ui-atm-agent" style={{ left: \`calc(\${102 + i * 198} * var(--u))\`, ["--i" as string]: i }} aria-hidden="true">
          <div className="ui-atm-node">
            <span className="ui-atm-face">
              <img src={m.avatar} alt="" draggable={false} />
            </span>
            <span className="ui-atm-dot" />
          </div>
          <div className="ui-atm-role">
            {m.tools && m.tools.length > 0 && (
              <span className="ui-atm-tools">
                {m.tools.slice(0, 2).map((t) => (
                  <span key={t} className="ui-atm-tool">
                    {logos[t]}
                  </span>
                ))}
              </span>
            )}
            <span>{m.role}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Tool logos: the brands' own marks (svgl.app, Simple Icons) on a 24 grid ---------- */

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

const logos: Record<AgentTool, ReactNode> = {
  linkedin: (
    <Svg>
      <svg x="2" y="2" width="20" height="20" viewBox="0 0 256 256"><path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" fill="#0A66C2"/></svg>
    </Svg>
  ),
  hubspot: (
    <Svg>
      <path
        fill="#FF7A59"
        d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"
      />
    </Svg>
  ),
  slack: (
    <Svg>
      <svg x="2" y="2" width="20" height="20" viewBox="0 0 2447.6 2452.5"><g clipRule="evenodd" fillRule="evenodd"><path d="m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z" fill="#36c5f0" /><path d="m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z" fill="#2eb67d" /><path d="m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z" fill="#ecb22e" /><path d="m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0" fill="#e01e5a" /></g></svg>
    </Svg>
  ),
  gmail: (
    <Svg>
      <svg x="2" y="2" width="20" height="20" viewBox="0 49.4 512 399.42"><g fill="none" fillRule="evenodd"><g fillRule="nonzero"><path fill="#4285f4" d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"/><path fill="#34a853" d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"/><path fill="#fbbc04" d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"/></g><path fill="#ea4335" d="M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"/><path fill="#c5221f" fillRule="nonzero" d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"/></g></svg>
    </Svg>
  ),
  salesforce: (
    <Svg>
      <svg x="1" y="1" width="22" height="22" viewBox=".5 .5 999 699.242"><path fill="#00A1E0" d="M416.224 76.763c32.219-33.57 77.074-54.391 126.682-54.391 65.946 0 123.48 36.772 154.12 91.361 26.626-11.896 56.098-18.514 87.106-18.514 118.94 0 215.368 97.268 215.368 217.247 0 119.993-96.428 217.261-215.368 217.261a213.735 213.735 0 0 1-42.422-4.227c-26.981 48.128-78.397 80.646-137.412 80.646-24.705 0-48.072-5.706-68.877-15.853-27.352 64.337-91.077 109.448-165.348 109.448-77.344 0-143.261-48.939-168.563-117.574-11.057 2.348-22.513 3.572-34.268 3.572C75.155 585.74.5 510.317.5 417.262c0-62.359 33.542-116.807 83.378-145.937-10.26-23.608-15.967-49.665-15.967-77.06C67.911 87.25 154.79.5 261.948.5c62.914 0 118.827 29.913 154.276 76.263"/><path fill="#FFF" d="M145.196 363.11c-.626 1.637.228 1.979.427 2.263 1.878 1.366 3.786 2.349 5.707 3.444 10.189 5.407 19.81 6.986 29.871 6.986 20.492 0 33.214-10.9 33.214-28.447v-.341c0-16.224-14.358-22.115-27.835-26.37l-1.75-.569c-10.161-3.302-18.927-6.147-18.927-12.836v-.355c0-5.721 5.123-9.934 13.064-9.934 8.823 0 19.297 2.932 26.042 6.66 0 0 1.978 1.281 2.704-.64.398-1.025 3.814-10.218 4.17-11.214.384-1.082-.299-1.879-.996-2.306-7.699-4.682-18.344-7.884-29.358-7.884l-2.049.014c-18.756 0-31.848 11.328-31.848 27.565v.342c0 17.119 14.444 22.669 27.978 26.54l2.177.669c9.862 3.031 18.358 5.635 18.358 12.58v.342c0 6.347-5.521 11.071-14.43 11.071-3.458 0-14.487-.071-26.398-7.6-1.438-.84-2.277-1.451-3.387-2.12-.583-.37-2.049-1.011-2.689.925l-4.045 11.215zm299.998 0c-.626 1.637.228 1.979.427 2.263 1.878 1.366 3.786 2.349 5.706 3.444 10.189 5.407 19.811 6.986 29.871 6.986 20.492 0 33.215-10.9 33.215-28.447v-.341c0-16.224-14.359-22.115-27.836-26.37l-1.75-.569c-10.161-3.302-18.928-6.147-18.928-12.836v-.355c0-5.721 5.123-9.934 13.064-9.934 8.823 0 19.297 2.932 26.043 6.66 0 0 1.978 1.281 2.703-.64.398-1.025 3.814-10.218 4.17-11.214.385-1.082-.299-1.879-.996-2.306-7.699-4.682-18.344-7.884-29.358-7.884l-2.05.014c-18.756 0-31.848 11.328-31.848 27.565v.342c0 17.119 14.444 22.669 27.978 26.54l2.177.669c9.862 3.031 18.373 5.635 18.373 12.58v.342c0 6.347-5.536 11.071-14.445 11.071-3.457 0-14.486-.071-26.397-7.6-1.438-.84-2.291-1.423-3.372-2.12-.371-.242-2.107-.911-2.705.925l-4.042 11.215zm204.801-34.37c0 9.919-1.85 17.731-5.493 23.253-3.601 5.465-9.051 8.126-16.649 8.126-7.613 0-13.035-2.647-16.579-8.126-3.587-5.507-5.407-13.334-5.407-23.253 0-9.904 1.82-17.703 5.407-23.168 3.544-5.407 8.966-8.04 16.579-8.04 7.599 0 13.049 2.633 16.664 8.04 3.629 5.464 5.478 13.263 5.478 23.168m17.106-18.386c-1.68-5.679-4.298-10.688-7.784-14.857-3.487-4.184-7.898-7.542-13.136-9.99-5.223-2.433-11.398-3.671-18.328-3.671-6.945 0-13.121 1.238-18.344 3.671-5.237 2.448-9.648 5.807-13.149 9.99-3.472 4.184-6.091 9.193-7.784 14.857-1.665 5.649-2.505 11.825-2.505 18.386s.84 12.751 2.505 18.386c1.693 5.664 4.298 10.674 7.799 14.857 3.486 4.184 7.912 7.528 13.135 9.904 5.236 2.377 11.398 3.586 18.344 3.586 6.93 0 13.092-1.209 18.328-3.586 5.223-2.376 9.648-5.721 13.136-9.904 3.486-4.17 6.104-9.179 7.784-14.857 1.68-5.649 2.519-11.84 2.519-18.386s-.841-12.737-2.52-18.386m140.467 47.116c-.569-1.665-2.177-1.039-2.177-1.039-2.49.954-5.138 1.836-7.955 2.277-2.861.44-6.006.669-9.379.669-8.281 0-14.856-2.462-19.566-7.329-4.725-4.867-7.372-12.736-7.344-23.381.029-9.691 2.362-16.978 6.561-22.527 4.17-5.521 10.517-8.354 18.984-8.354 7.059 0 12.438.811 18.072 2.59 0 0 1.352.583 1.992-1.181 1.494-4.156 2.604-7.13 4.198-11.698.456-1.295-.654-1.85-1.053-2.007-2.22-.868-7.457-2.276-11.413-2.874-3.7-.569-8.026-.868-12.836-.868-7.188 0-13.591 1.224-19.069 3.672-5.465 2.433-10.104 5.791-13.775 9.976-3.672 4.184-6.461 9.192-8.325 14.856-1.85 5.649-2.789 11.854-2.789 18.415 0 14.188 3.828 25.657 11.385 34.054 7.57 8.425 18.941 12.708 33.77 12.708 8.766 0 17.76-1.778 24.221-4.326 0 0 1.238-.598.697-2.034l-4.199-11.599zm29.929-38.232c.811-5.507 2.334-10.09 4.682-13.661 3.544-5.422 8.951-8.396 16.551-8.396s12.623 2.988 16.223 8.396c2.391 3.571 3.43 8.354 3.843 13.661h-41.299zm57.592-12.111c-1.451-5.479-5.052-11.015-7.414-13.548-3.729-4.013-7.371-6.816-10.986-8.382-4.725-2.021-10.389-3.358-16.593-3.358-7.229 0-13.79 1.21-19.112 3.714-5.336 2.505-9.818 5.921-13.334 10.176-3.516 4.24-6.162 9.292-7.842 15.027-1.693 5.707-2.547 11.926-2.547 18.485 0 6.675.883 12.894 2.633 18.486 1.765 5.636 4.582 10.602 8.396 14.714 3.799 4.142 8.695 7.387 14.558 9.648 5.821 2.249 12.894 3.416 21.019 3.401 16.722-.057 25.53-3.785 29.159-5.792.641-.355 1.253-.981.483-2.774l-3.785-10.603c-.568-1.579-2.177-.996-2.177-.996-4.142 1.537-10.032 4.298-23.766 4.27-8.979-.014-15.64-2.661-19.81-6.803-4.283-4.24-6.375-10.474-6.745-19.268l57.905.057s1.522-.028 1.68-1.509c.057-.624 1.993-11.895-1.722-24.945m-521.327 12.111c.825-5.507 2.334-10.09 4.682-13.661 3.543-5.422 8.951-8.396 16.55-8.396s12.623 2.988 16.237 8.396c2.376 3.571 3.415 8.354 3.828 13.661h-41.297zm57.577-12.111c-1.451-5.479-5.037-11.015-7.399-13.548-3.729-4.013-7.372-6.816-10.986-8.382-4.725-2.021-10.388-3.358-16.593-3.358-7.215 0-13.79 1.21-19.112 3.714-5.336 2.505-9.819 5.921-13.334 10.176-3.515 4.24-6.162 9.292-7.841 15.027-1.679 5.707-2.547 11.926-2.547 18.485 0 6.675.882 12.894 2.633 18.486 1.765 5.636 4.583 10.602 8.396 14.714 3.8 4.142 8.695 7.387 14.558 9.648 5.821 2.249 12.893 3.416 21.019 3.401 16.721-.057 25.53-3.785 29.159-5.792.641-.355 1.252-.981.484-2.774l-3.771-10.603c-.584-1.579-2.191-.996-2.191-.996-4.141 1.537-10.019 4.298-23.78 4.27-8.965-.014-15.625-2.661-19.795-6.803-4.284-4.24-6.375-10.474-6.746-19.268l57.905.057s1.522-.028 1.679-1.509c.055-.624 1.99-11.895-1.738-24.945m-182.738 50.026c-2.263-1.808-2.576-2.263-3.344-3.43-1.139-1.779-1.722-4.312-1.722-7.528 0-5.095 1.679-8.752 5.166-11.214-.042.015 4.981-4.34 16.792-4.184 8.296.114 15.71 1.338 15.71 1.338v26.327h.014s-7.357 1.579-15.639 2.077c-11.783.712-17.02-3.4-16.977-3.386m23.039-40.686c-2.348-.171-5.394-.271-9.037-.271-4.966 0-9.762.626-14.259 1.836-4.525 1.209-8.595 3.103-12.096 5.606a27.927 27.927 0 0 0-8.396 9.549c-2.049 3.814-3.088 8.311-3.088 13.349 0 5.123.882 9.577 2.647 13.221 1.765 3.657 4.312 6.702 7.556 9.051 3.216 2.348 7.187 4.069 11.797 5.108 4.54 1.039 9.691 1.565 15.327 1.565 5.934 0 11.854-.483 17.589-1.466 5.678-.968 12.651-2.377 14.586-2.817a146.25 146.25 0 0 0 4.056-1.039c1.438-.355 1.324-1.893 1.324-1.893l-.029-52.952c0-11.613-3.102-20.223-9.207-25.559-6.077-5.322-15.028-8.013-26.597-8.013-4.341 0-11.328.599-15.512 1.438 0 0-12.651 2.448-17.86 6.518 0 0-1.138.712-.512 2.306l4.099 11.015c.512 1.423 1.893.939 1.893.939s.441-.171.954-.47c11.143-6.062 25.231-5.877 25.231-5.877 6.262 0 11.072 1.252 14.316 3.742 3.159 2.419 4.767 6.076 4.767 13.789v2.448c-4.981-.711-9.549-1.123-9.549-1.123m467.029-29.836c.44-1.31-.484-1.936-.869-2.078-.981-.384-5.905-1.423-9.705-1.665-7.271-.441-11.312.783-14.928 2.405-3.586 1.622-7.57 4.24-9.791 7.215v-7.044c0-.982-.697-1.765-1.665-1.765h-14.843c-.967 0-1.664.782-1.664 1.765v86.366c0 .968.797 1.765 1.764 1.765h15.213a1.76 1.76 0 0 0 1.75-1.765v-43.147c0-5.792.641-11.569 1.922-15.198 1.252-3.587 2.96-6.461 5.066-8.525 2.12-2.049 4.525-3.486 7.158-4.297 2.689-.826 5.663-1.096 7.77-1.096 3.031 0 6.361.782 6.361.782 1.109.128 1.736-.555 2.105-1.565.997-2.647 3.815-10.574 4.356-12.153"/><path fill="#FFF" d="M595.874 246.603c-1.85-.569-3.529-.954-5.721-1.366-2.221-.398-4.867-.598-7.869-.598-10.475 0-18.729 2.96-24.52 8.794-5.764 5.807-9.678 14.644-11.642 26.271l-.712 3.913h-13.148s-1.594-.057-1.936 1.68l-2.148 12.053c-.157 1.139.342 1.864 1.878 1.864h12.794l-12.979 72.463c-1.011 5.835-2.178 10.631-3.473 14.273-1.267 3.587-2.504 6.276-4.041 8.24-1.48 1.879-2.875 3.273-5.295 4.084-1.992.669-4.297.982-6.816.982-1.395 0-3.258-.229-4.639-.513-1.366-.271-2.092-.569-3.131-1.011 0 0-1.494-.568-2.092.926-.47 1.238-3.885 10.615-4.298 11.769-.398 1.152.171 2.049.896 2.319 1.708.598 2.974.996 5.294 1.551 3.217.755 5.934.797 8.481.797 5.322 0 10.189-.754 14.217-2.205 4.042-1.466 7.57-4.014 10.701-7.457 3.373-3.729 5.493-7.628 7.515-12.964 2.006-5.266 3.729-11.812 5.094-19.439l13.05-73.815h19.069s1.607.057 1.936-1.693l2.162-12.039c.143-1.152-.341-1.864-1.893-1.864h-18.514c.1-.412.939-6.931 3.06-13.063.911-2.604 2.618-4.725 4.056-6.177 1.424-1.423 3.06-2.433 4.854-3.017 1.835-.598 3.928-.882 6.219-.882 1.736 0 3.457.199 4.752.469 1.793.385 2.49.584 2.961.727 1.893.569 2.148.014 2.519-.896l4.426-12.153c.455-1.312-.669-1.867-1.067-2.023m-258.68 125.231c0 .968-.697 1.751-1.665 1.751h-15.355c-.968 0-1.651-.783-1.651-1.751v-123.58c0-.967.683-1.75 1.651-1.75h15.355c.968 0 1.665.783 1.665 1.75v123.58z"/></svg>
    </Svg>
  ),
};

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-atm {
  /* 1 unit of the 600 × 400 layout grid */
  --u: calc(100cqw / 600);
  --ui-atm-surface: #ffffff;
  --ui-atm-ring: rgba(10, 10, 10, 0.06);
  --ui-atm-text: #171717;
  --ui-atm-accent: #2f6bff;
  --ui-atm-caret: #171717;
  /* Same pink → violet as the Get Pro button */
  --ui-atm-halo-from: rgba(221, 6, 116, 0.18);
  --ui-atm-halo-to: rgba(94, 62, 224, 0.18);
  --ui-atm-dash: #e4e7ec; /* same gray as the lines in Outreach Branches */
  --ui-atm-face: #eef0f4;
  --ui-atm-online: #34c46a;
  --ui-atm-dot-ring: #e2f6e9;
  --ui-atm-dot-edge: rgba(52, 196, 106, 0.1);
  --ui-atm-tool-ring: #e5e5e5;
  --ui-atm-shadow: 0 calc(10 * var(--u)) calc(24 * var(--u)) rgba(0, 0, 0, 0.07), 0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.05);
  --ui-atm-ease: cubic-bezier(0.7, 0, 0.25, 1);
  --ui-atm-pop: cubic-bezier(0.34, 1.4, 0.64, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  container-type: inline-size;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ui-atm *, .ui-atm *::before, .ui-atm *::after { box-sizing: border-box; }

/* ---------- Dashed lines, revealed top to bottom ---------- */

.ui-atm-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-atm-line {
  fill: none;
  stroke: var(--ui-atm-dash);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 6 7.23;
}
.ui-atm-reveal {
  fill: none;
  stroke: #fff;
  stroke-width: 8;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 700ms var(--ui-atm-ease);
}
.ui-atm:is([data-phase="sent"], [data-phase="team"]) .ui-atm-reveal { stroke-dashoffset: 0; }
.ui-atm[data-phase="reset"] .ui-atm-lines { opacity: 0; transition: opacity 500ms ease; }

/* ---------- Prompt ---------- */

.ui-atm-halo {
  position: absolute;
  left: 50%;
  top: calc(52 * var(--u));
  width: calc(400 * var(--u));
  height: calc(68 * var(--u));
  transform: translateX(-50%) scale(0.9);
  border-radius: 999px;
  background: linear-gradient(90deg, var(--ui-atm-halo-from), var(--ui-atm-halo-to));
  filter: blur(calc(22 * var(--u)));
  opacity: 0;
  transition: opacity 700ms ease, transform 900ms var(--ui-atm-ease);
}
.ui-atm:is([data-phase="sent"], [data-phase="team"]) .ui-atm-halo { opacity: 1; transform: translateX(-50%) scale(1); }

.ui-atm-prompt {
  position: absolute;
  left: 50%;
  top: calc(60 * var(--u));
  display: flex;
  align-items: center;
  gap: calc(12 * var(--u));
  width: calc(380 * var(--u));
  height: calc(52 * var(--u));
  padding: 0 calc(8 * var(--u)) 0 calc(20 * var(--u));
  transform: translateX(-50%);
  border-radius: 999px;
  background: var(--ui-atm-surface);
  box-shadow: 0 0 0 calc(1 * var(--u)) var(--ui-atm-ring), var(--ui-atm-shadow);
}
.ui-atm-text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  /* A long prompt keeps its newest letters in view as it types: right-to-left overflow, left-aligned while it fits */
  direction: rtl;
  text-align: left;
  font-size: calc(15 * var(--u));
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--ui-atm-text);
}
.ui-atm-typed { direction: ltr; unicode-bidi: isolate; }
.ui-atm-caret {
  display: inline-block;
  width: calc(1.6 * var(--u));
  height: calc(17 * var(--u));
  margin-left: calc(2 * var(--u));
  vertical-align: calc(-3 * var(--u));
  border-radius: 1px;
  background: var(--ui-atm-caret);
  animation: ui-atm-blink 1s steps(1) infinite;
}
.ui-atm-send {
  flex: none;
  display: grid;
  place-items: center;
  width: calc(36 * var(--u));
  height: calc(36 * var(--u));
  border-radius: 50%;
  background: var(--ui-atm-accent);
  transition: transform 200ms var(--ui-atm-pop), filter 200ms ease;
}
.ui-atm-send svg {
  width: calc(18 * var(--u));
  height: calc(18 * var(--u));
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-atm[data-phase="sent"] .ui-atm-send { animation: ui-atm-press 380ms var(--ui-atm-ease); }
.ui-atm[data-phase="reset"] .ui-atm-text { opacity: 0; transition: opacity 400ms ease; }

/* ---------- Agents ---------- */

.ui-atm-agent {
  position: absolute;
  top: calc(196 * var(--u));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(14 * var(--u));
  transform: translateX(-50%);
}
.ui-atm-node,
.ui-atm-role {
  opacity: 0;
  transform: translateY(calc(10 * var(--u))) scale(0.92);
  transition: opacity 360ms ease, transform 520ms var(--ui-atm-pop);
}
.ui-atm[data-phase="team"] .ui-atm-node {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--i) * 160ms);
}
.ui-atm[data-phase="team"] .ui-atm-role {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--i) * 160ms + 120ms);
}
.ui-atm[data-phase="reset"] .ui-atm-node,
.ui-atm[data-phase="reset"] .ui-atm-role { transform: none; transition: opacity 500ms ease; }

.ui-atm-node {
  position: relative;
  width: calc(84 * var(--u));
  height: calc(84 * var(--u));
  padding: calc(5 * var(--u));
  border-radius: 50%;
  background: var(--ui-atm-surface);
  box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-atm-ring), var(--ui-atm-shadow);
}
.ui-atm-face {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 50%;
  background: var(--ui-atm-face);
}
.ui-atm-face img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; }
.ui-atm-dot {
  position: absolute;
  right: calc(1 * var(--u));
  bottom: calc(3 * var(--u));
  width: calc(24 * var(--u));
  height: calc(24 * var(--u));
  border: calc(7 * var(--u)) solid var(--ui-atm-dot-ring);
  border-radius: 50%;
  background: var(--ui-atm-online);
  box-shadow: 0 0 0 calc(2 * var(--u)) var(--ui-atm-dot-edge);
  transform: scale(0);
  transition: transform 420ms var(--ui-atm-pop);
}
.ui-atm[data-phase="team"] .ui-atm-dot { transform: scale(1); transition-delay: calc(var(--i) * 160ms + 360ms); }

/* Role pill: overlapping tool circles first, then the role */
.ui-atm-role {
  display: flex;
  align-items: center;
  gap: calc(10 * var(--u));
  height: calc(42 * var(--u));
  padding: 0 calc(15 * var(--u)) 0 calc(7 * var(--u));
  border-radius: 999px;
  background: var(--ui-atm-surface);
  box-shadow: 0 0 0 calc(1 * var(--u)) var(--ui-atm-ring), var(--ui-atm-shadow);
  font-size: calc(12.5 * var(--u));
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--ui-atm-text);
}
.ui-atm-role:not(:has(.ui-atm-tools)) { padding-left: calc(15 * var(--u)); }
/* A long role ends in … inside its pill – the pills never run into each other */
.ui-atm-role { max-width: calc(184 * var(--u)); }
.ui-atm-role > span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-atm-tools { display: flex; }
.ui-atm-tool {
  display: grid;
  place-items: center;
  width: calc(26 * var(--u));
  height: calc(26 * var(--u));
  border-radius: 50%;
  background: var(--ui-atm-surface);
  box-shadow: 0 0 0 calc(1 * var(--u)) var(--ui-atm-tool-ring), 0 calc(1.5 * var(--u)) calc(3 * var(--u)) rgba(0, 0, 0, 0.08);
}
/* The second circle sits slightly over the first */
.ui-atm-tool + .ui-atm-tool { margin-left: calc(-8 * var(--u)); }
.ui-atm-tool svg { width: calc(14 * var(--u)); height: calc(14 * var(--u)); }

@keyframes ui-atm-blink { 50% { opacity: 0; } }
@keyframes ui-atm-press {
  0% { transform: scale(1); }
  40% { transform: scale(0.86); }
  100% { transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-atm *, .ui-atm *::before { transition: none !important; animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-atm {
  --ui-atm-surface: #232326;
  --ui-atm-ring: rgba(255, 255, 255, 0.08);
  --ui-atm-text: #ededed;
  --ui-atm-accent: #2f6bff;
  --ui-atm-caret: #ededed;
  --ui-atm-halo-from: rgba(244, 114, 182, 0.16);
  --ui-atm-halo-to: rgba(167, 139, 250, 0.16);
  --ui-atm-dash: rgba(255, 255, 255, 0.14);
  --ui-atm-face: #2e2e33;
  --ui-atm-online: #3fd17a;
  --ui-atm-dot-ring: #24392c;
  --ui-atm-dot-edge: rgba(63, 209, 122, 0.12);
  --ui-atm-tool-ring: rgba(255, 255, 255, 0.12);
  --ui-atm-shadow: 0 calc(10 * var(--u)) calc(24 * var(--u)) rgba(0, 0, 0, 0.4), 0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.3);
}
:where(.dark, [data-theme="dark"]) .ui-atm-tool { background: #f4f4f5; }
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("j",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/*
 * Cover Flow – browse covers in 3D, in a single self-contained file.
 * The cover in front faces you; the others turn away and stack up on both sides, with a soft reflection
 * on the floor. Drag, flick, scrub with the trackpad, use the arrow keys or click a cover – a spring
 * carries the row along and settles on the nearest cover. The caption below rolls to the new title.
 * Everything moves on the GPU (transforms only) and React re-renders only when the front cover changes.
 * The styles are injected below, so no extra files are needed.
 */

export type CoverFlowItem = {
  id: string | number;
  title?: string;
  subtitle?: string;
  /** Image URL – or pass your own cover with \`cover\` */
  image?: string;
  alt?: string;
  /** Any content instead of an image: artwork, a video, a product card */
  cover?: ReactNode;
};

export type CoverFlowProps = {
  items: CoverFlowItem[];
  /** Controlled front cover */
  index?: number;
  /** Starting cover when uncontrolled – defaults to the middle one */
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Clicking (or pressing Enter on) the cover in front */
  onSelect?: (item: CoverFlowItem, index: number) => void;
  /** Cover size in px – scales down on narrow containers */
  itemWidth?: number;
  itemHeight?: number;
  /** How far the side covers turn away, in degrees */
  angle?: number;
  /** Mirror the covers on the floor */
  reflection?: boolean;
  /** Title and subtitle of the front cover */
  caption?: boolean;
  /** Replaces the default caption (title and subtitle) */
  renderCaption?: (item: CoverFlowItem, index: number) => ReactNode;
  /** Previous / next buttons next to the caption */
  controls?: boolean;
  /** A row of small position ticks under the caption */
  ticks?: boolean;
  /** A soft click each time a new cover reaches the front */
  sound?: boolean;
  "aria-label"?: string;
  className?: string;
};

const VISIBLE = 7; // covers drawn on each side
const DRAG_PX = 110; // drag distance per cover, before scaling

export function CoverFlow({
  items,
  index,
  defaultIndex,
  onIndexChange,
  onSelect,
  itemWidth = 280,
  itemHeight = 280,
  angle = 50,
  reflection = true,
  caption = true,
  renderCaption,
  controls = true,
  ticks = true,
  sound = false,
  "aria-label": ariaLabel = "Cover flow",
  className,
}: CoverFlowProps) {
  const count = items.length;
  const last = Math.max(count - 1, 0);
  const clamp = (v: number) => Math.min(Math.max(v, 0), last);
  const start = clamp(index ?? defaultIndex ?? Math.floor(last / 2));

  const [active, setActive] = useState(start);
  const [dir, setDir] = useState(1); // direction of travel, for the caption
  const [scale, setScale] = useState(1);

  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  // Motion state lives outside React: pos follows target on a spring, painted every frame
  const m = useRef({ pos: start, target: start, vel: 0, raf: 0, last: 0, active: start });
  const opts = useRef({ angle, scale, itemWidth, onIndexChange, sound, count });
  opts.current = { angle, scale, itemWidth, onIndexChange, sound, count };

  const reduced = useRef(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = q.matches;
    const on = () => (reduced.current = q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  // A short, soft tick – made with Web Audio, no sound file
  const audio = useRef<AudioContext | null>(null);
  const tick = () => {
    const ctx = audio.current;
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(2200, t);
    osc.frequency.exponentialRampToValueAtTime(900, t + 0.03);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  };
  const wakeAudio = () => {
    if (!opts.current.sound) return;
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!audio.current && Ctx) audio.current = new Ctx();
    if (audio.current?.state === "suspended") void audio.current.resume();
  };
  useEffect(() => () => void audio.current?.close(), []);

  // Place every cover for the current (fractional) position
  const paint = useCallback(() => {
    const { pos } = m.current;
    const { angle: a, scale: s, itemWidth: w } = opts.current;
    const gap = w * 0.78 * s; // center cover to the first side cover
    const step = w * 0.27 * s; // between side covers
    const depth = w * 0.7 * s;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const d = i - pos;
      const ad = Math.abs(d);
      if (ad > VISIBLE + 1) {
        el.style.visibility = "hidden";
        return;
      }
      const t = Math.min(ad, 1); // 0 in front, 1 once fully turned
      const dir = Math.sign(d);
      const x = dir * (t * gap + Math.max(ad - 1, 0) * step);
      el.style.visibility = "";
      const k = 1 - t * 0.08 - Math.min(Math.max(ad - 1, 0), 4) * 0.015; // recede a little more with distance
      el.style.transform = \`translate3d(\${x}px, 0, \${-t * depth}px) rotateY(\${-dir * t * a}deg) scale(\${k.toFixed(4)})\`;
      el.style.zIndex = String(1000 - Math.round(ad * 10));
      el.style.setProperty("--ui-cf-t", t.toFixed(3));
      el.style.setProperty("--ui-cf-d", Math.min(Math.max(d, -1.5), 1.5).toFixed(3)); // drives the image drift
      el.dataset.side = d < 0 ? "left" : "right";
    });
    const now = Math.round(Math.min(Math.max(pos, 0), opts.current.count - 1));
    if (now !== m.current.active) {
      setDir(now > m.current.active ? 1 : -1);
      m.current.active = now;
      setActive(now);
      opts.current.onIndexChange?.(now);
      tick();
    }
  }, []);

  // Spring toward the target; stops itself once settled
  const run = useCallback(() => {
    const s = m.current;
    if (s.raf) return;
    s.last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(now - s.last, 32) / 1000;
      s.last = now;
      const k = 190;
      const c = 2 * Math.sqrt(k) * 0.92; // a hair under critical: settles with the faintest give
      s.vel += (k * (s.target - s.pos) - c * s.vel) * dt;
      s.pos += s.vel * dt;
      if (Math.abs(s.target - s.pos) < 0.0006 && Math.abs(s.vel) < 0.002) {
        s.pos = s.target;
        s.vel = 0;
        s.raf = 0;
        paint();
        return;
      }
      paint();
      s.raf = requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  }, [paint]);

  const goTo = useCallback(
    (i: number) => {
      const s = m.current;
      s.target = Math.min(Math.max(Math.round(i), 0), opts.current.count - 1);
      if (reduced.current) {
        s.pos = s.target;
        s.vel = 0;
        paint();
      } else run();
    },
    [paint, run],
  );

  useEffect(() => () => cancelAnimationFrame(m.current.raf), []);

  // Controlled index
  useEffect(() => {
    if (index !== undefined && index !== Math.round(m.current.target)) goTo(index);
  }, [index, goTo]);

  // Keep the position valid when items are added or removed
  useEffect(() => {
    if (m.current.target > last) goTo(last);
    else paint();
  }, [last, goTo, paint]);

  // Scale covers down when the container is narrow
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, Math.max(0.5, el.clientWidth / (itemWidth * 3.2))));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [itemWidth]);
  // After every render: items may have been reordered or resized (cheap – React renders only on a new front cover)
  useLayoutEffect(paint);

  // Trackpad / horizontal wheel scrubs; vertical scrolling stays with the page
  const snapTimer = useRef(0);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.deltaY) && !e.shiftKey) return;
      e.preventDefault();
      wakeAudio();
      const s = m.current;
      const unit = DRAG_PX * opts.current.scale * 1.4;
      s.target = Math.min(Math.max(s.target + dx / unit, -0.35), opts.current.count - 1 + 0.35);
      run();
      window.clearTimeout(snapTimer.current);
      // Settle with the swipe's momentum: lean toward the direction it was going
      snapTimer.current = window.setTimeout(() => goTo(s.target + Math.sign(dx) * 0.3), 110);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(snapTimer.current);
    };
  }, [run, goTo]);

  // Drag and flick: the row follows the finger 1:1, a flick carries on, then it settles on a cover
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean; hit: number | null; samples: { x: number; t: number }[] } | null>(null);
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    wakeAudio();
    const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-cf-index]");
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      from: m.current.pos,
      moved: false,
      hit: hit ? Number(hit.dataset.cfIndex) : null,
      samples: [{ x: e.clientX, t: performance.now() }],
    };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
    }
    const s = m.current;
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    let p = d.from - dx / (DRAG_PX * opts.current.scale);
    const max = opts.current.count - 1;
    if (p < 0) p = p * 0.3; // rubber band past the ends
    if (p > max) p = max + (p - max) * 0.3;
    s.pos = s.target = p;
    s.vel = 0;
    d.samples.push({ x: e.clientX, t: performance.now() });
    if (d.samples.length > 6) d.samples.shift();
    paint();
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    if (!d.moved) {
      // A click: bring that cover to the front, or select it if it is already there
      if (d.hit === null) return;
      if (d.hit === Math.round(m.current.target)) onSelect?.(items[d.hit], d.hit);
      else goTo(d.hit);
      return;
    }
    const first = d.samples[0];
    const lastS = d.samples[d.samples.length - 1];
    const dt = Math.max(lastS.t - first.t, 1);
    const v = -((lastS.x - first.x) / dt) * 1000 / (DRAG_PX * opts.current.scale); // covers per second
    const s = m.current;
    s.vel = reduced.current ? 0 : v;
    let to = Math.round(s.pos + v * 0.18);
    // A quick flick always moves at least one cover
    if (Math.abs(v) > 0.8 && to === Math.round(d.from)) to += Math.sign(v);
    goTo(to);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const cur = Math.round(m.current.target);
    const keys: Record<string, number> = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: last };
    if (e.key in keys) {
      e.preventDefault();
      wakeAudio();
      goTo(keys[e.key]);
    } else if ((e.key === "Enter" || e.key === " ") && onSelect && e.target === e.currentTarget) {
      e.preventDefault();
      onSelect(items[cur], cur);
    }
  };

  const current = items[active];
  const w = Math.round(itemWidth * scale);
  const h = Math.round(itemHeight * scale);

  const face = (item: CoverFlowItem, decorative = false) => (
    <div className="ui-cf__media">
      {item.cover ??
        (item.image ? (
          <img
            src={item.image}
            alt={decorative ? "" : (item.alt ?? item.title ?? "")}
            draggable={false}
            loading="lazy"
            decoding="async"
            // A picture that doesn't load leaves the plain cover instead of a broken image and its alt text
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          />
        ) : null)}
    </div>
  );

  return (
    <div
      className={["ui-cf", className].filter(Boolean).join(" ")}
      style={{ "--ui-cf-w": \`\${w}px\`, "--ui-cf-h": \`\${h}px\` } as React.CSSProperties}
      data-reflection={reflection || undefined}
    >
      {/* React 19 hoists this into <head> once, no matter how many cover flows render */}
      <style href="ui-cover-flow" precedence="default">
        {css}
      </style>

      <div
        ref={root}
        className="ui-cf__viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        data-selectable={onSelect ? "" : undefined}
      >
        <div className="ui-cf__stage" style={{ perspective: \`\${Math.round(1000 * scale)}px\` }}>
          {items.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="ui-cf__item"
              data-cf-index={i}
              data-active={i === active || undefined}
              role="group"
              aria-roledescription="slide"
              aria-label={\`\${i + 1} of \${count}\${item.title ? \`: \${item.title}\` : ""}\`}
              aria-hidden={i !== active || undefined}
            >
              <div className="ui-cf__ground" aria-hidden="true" />
              <div className="ui-cf__card">{face(item)}</div>
              {reflection && (
                <div className="ui-cf__reflection" aria-hidden="true" inert>
                  <div className="ui-cf__card">{face(item, true)}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {(caption || controls || ticks) && (
        <div className="ui-cf__footer">
          <div className="ui-cf__row">
          {controls && (
            <button type="button" className="ui-cf__nav" aria-label="Previous" disabled={active === 0} onClick={() => goTo(Math.round(m.current.target) - 1)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </button>
          )}
          {caption && (
            <div className="ui-cf__caption" aria-live="polite">
              <div key={current?.id} className="ui-cf__caption-in" data-dir={dir > 0 ? "next" : "prev"}>
                {current &&
                  (renderCaption ? (
                    renderCaption(current, active)
                  ) : (
                    <>
                      {current.title && <div className="ui-cf__title">{current.title}</div>}
                      {current.subtitle && <div className="ui-cf__subtitle">{current.subtitle}</div>}
                    </>
                  ))}
              </div>
            </div>
          )}
          {controls && (
            <button type="button" className="ui-cf__nav" aria-label="Next" disabled={active === last} onClick={() => goTo(Math.round(m.current.target) + 1)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
          )}
          </div>
          {/* Up to 15 covers a tick each – beyond that a quiet count, ticks would run past the edge */}
          {ticks && count > 15 && (
            <div className="ui-cf__counter" aria-hidden="true">
              {active + 1} / {count}
            </div>
          )}
          {ticks && count > 1 && count <= 15 && (
            <div className="ui-cf__ticks">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={-1}
                  className="ui-cf__tick"
                  aria-label={\`Show \${item.title ?? \`cover \${i + 1}\`}\`}
                  aria-current={i === active || undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const css = /* css */ \`
.ui-cf {
  --ui-cf-ink: #171717;
  --ui-cf-muted: #8a8a8a;
  --ui-cf-card: #f1f1f1;
  --ui-cf-edge: rgba(0, 0, 0, 0.08);
  --ui-cf-dim: rgba(255, 255, 255, 0.24);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 20px -12px rgba(0, 0, 0, 0.18);
  --ui-cf-reflect: 0.22;
  --ui-cf-ground: rgba(0, 0, 0, 0.16);
  --ui-cf-tick: rgba(0, 0, 0, 0.16);
  --ui-cf-nav: #ffffff;
  --ui-cf-nav-line: #e7e7e7;
  --ui-cf-focus: rgba(23, 23, 23, 0.25);
  --ui-cf-ease: cubic-bezier(0.22, 1, 0.36, 1);
  display: grid;
  gap: 4px;
  width: 100%;
  min-width: 0;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Soft fade on both sides, so the stacks run out instead of being cut off */
.ui-cf__viewport {
  position: relative;
  overflow: hidden;
  padding: calc(var(--ui-cf-h) * 0.08) 0 0;
  height: calc(var(--ui-cf-h) * 1.08);
  border-radius: 12px;
  outline: none;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
}
.ui-cf[data-reflection] .ui-cf__viewport { height: calc(var(--ui-cf-h) * 1.4); }
.ui-cf__viewport[data-dragging] { cursor: grabbing; }
.ui-cf__viewport:focus-visible .ui-cf__item[data-active] .ui-cf__card {
  box-shadow: var(--ui-cf-shadow), 0 0 0 3px var(--ui-cf-focus);
}

.ui-cf__stage {
  position: relative;
  height: var(--ui-cf-h);
  transform-style: preserve-3d;
}
.ui-cf__item {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--ui-cf-w);
  height: var(--ui-cf-h);
  margin-left: calc(var(--ui-cf-w) / -2);
  transform-style: preserve-3d;
  will-change: transform;
}
.ui-cf__viewport[data-selectable] .ui-cf__item[data-active] { cursor: pointer; }
.ui-cf__card {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: var(--ui-cf-card);
  box-shadow: var(--ui-cf-shadow);
}
.ui-cf__media {
  position: absolute;
  inset: 0 -8%;
  transform: translateX(calc(var(--ui-cf-d, 0) * -5%));
}
.ui-cf__media > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
/* A soft shadow on the floor that fades as a cover turns away */
.ui-cf__ground {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: -3px;
  height: 8px;
  border-radius: 50%;
  background: var(--ui-cf-ground);
  filter: blur(5px);
  opacity: calc(1 - var(--ui-cf-t, 0) * 0.7);
  pointer-events: none;
}
/* Hairline edge, a dim that grows as a cover turns away, and a sheen on the side facing the light */
.ui-cf__card::before,
.ui-cf__card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
.ui-cf__card::before {
  z-index: 2;
  box-shadow: inset 0 0 0 1px var(--ui-cf-edge);
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.22), transparent 45%);
  opacity: calc(var(--ui-cf-t, 0) * 0.9);
}
.ui-cf__item[data-side="right"] .ui-cf__card::before {
  background: linear-gradient(270deg, rgba(255, 255, 255, 0.22), transparent 45%);
}
.ui-cf__card::after {
  z-index: 1;
  background: var(--ui-cf-dim);
  opacity: var(--ui-cf-t, 0);
}

/* The floor: a flipped copy that fades out – a mask, so it works on any background */
.ui-cf__reflection {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 32%;
  margin-top: 2px;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
}
.ui-cf__reflection > .ui-cf__card {
  height: var(--ui-cf-h);
  transform: scaleY(-1);
  transform-origin: 50% calc(var(--ui-cf-h) / 2);
  box-shadow: none;
}
.ui-cf__reflection > .ui-cf__card {
  position: absolute;
  bottom: auto;
  top: 0;
}

/* Caption with previous / next on either side, position ticks below */
.ui-cf__footer {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 14px;
  margin-top: calc(var(--ui-cf-h) * -0.04);
}
.ui-cf:not([data-reflection]) .ui-cf__footer { margin-top: 12px; }
.ui-cf__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 44px;
}
.ui-cf__counter { color: var(--ui-cf-muted); font-size: 12px; line-height: 14px; font-variant-numeric: tabular-nums; }
.ui-cf__ticks {
  display: flex;
  align-items: center;
  gap: 2px;
}
.ui-cf__tick {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.ui-cf__tick::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ui-cf-tick);
  transition: width 320ms var(--ui-cf-ease), background-color 200ms ease;
}
.ui-cf__tick[aria-current]::before {
  width: 14px;
  background: var(--ui-cf-ink);
}
.ui-cf__tick:hover::before { background: var(--ui-cf-muted); }
.ui-cf__tick[aria-current]:hover::before { background: var(--ui-cf-ink); }
.ui-cf__caption {
  display: grid;
  min-width: min(220px, 50vw);
  text-align: center;
}
.ui-cf__caption-in { animation: ui-cf-in 420ms var(--ui-cf-ease) both; }
.ui-cf__caption-in[data-dir="prev"] { animation-name: ui-cf-in-prev; }
.ui-cf__title {
  color: var(--ui-cf-ink);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.ui-cf__subtitle {
  color: var(--ui-cf-muted);
  font-size: 13px;
  line-height: 1.4;
}
.ui-cf__nav {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-cf-nav);
  box-shadow: inset 0 0 0 1px var(--ui-cf-nav-line), 0 1px 2px rgba(0, 0, 0, 0.05);
  color: var(--ui-cf-ink);
  cursor: pointer;
  transition: transform 160ms var(--ui-cf-ease), opacity 160ms ease;
}
.ui-cf__nav:active { transform: scale(0.92); }
.ui-cf__nav:disabled { opacity: 0.35; cursor: default; transform: none; }
.ui-cf__nav:focus-visible { outline: 2px solid var(--ui-cf-focus); outline-offset: 2px; }
.ui-cf__nav svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (pointer: coarse) {
  .ui-cf__nav { width: 40px; height: 40px; }
}

/* The caption rises in from the direction of travel */
@keyframes ui-cf-in {
  from { opacity: 0; transform: translate(14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-cf-in-prev {
  from { opacity: 0; transform: translate(-14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-cf__caption-in { animation: none; }
  .ui-cf__media { transform: none; }
  .ui-cf__tick::before { transition: none; }
  .ui-cf__nav { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cf {
  --ui-cf-ink: #ededed;
  --ui-cf-muted: #8f8f8f;
  --ui-cf-card: #1d1d20;
  --ui-cf-edge: rgba(255, 255, 255, 0.1);
  --ui-cf-dim: rgba(0, 0, 0, 0.5);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 24px -14px rgba(0, 0, 0, 0.6);
  --ui-cf-reflect: 0.3;
  --ui-cf-ground: rgba(0, 0, 0, 0.45);
  --ui-cf-tick: rgba(255, 255, 255, 0.2);
  --ui-cf-nav: #1d1d20;
  --ui-cf-nav-line: rgba(255, 255, 255, 0.1);
  --ui-cf-focus: rgba(255, 255, 255, 0.35);
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),n("r",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

/*
 * Region DACH – a map illustration of Germany, Austria and Switzerland, in a single self-contained file.
 * The countries sit filled in the middle; the outlines of the neighbouring countries fade out towards
 * the edges. A soft pastel band travels along the outer border in a continuous loop.
 * A small menu in the top-left corner switches to the United States, China, India, Brazil or Japan;
 * the old map fades out while the new one fades in.
 * Drawn on a 540 × 440 viewBox from Natural Earth country shapes (public domain).
 */

export type Region = "dach" | "us" | "cn" | "in" | "br" | "jp";

export type RegionDachProps = {
  /** Shown region (controlled) */
  region?: Region;
  /** Region shown first when \`region\` is not set */
  defaultRegion?: Region;
  /** Called when the viewer picks a region in the menu */
  onRegionChange?: (region: Region) => void;
  /** Show the region menu in the top-left corner */
  showSwitcher?: boolean;
  className?: string;
  /** Accessible description of the map; a function receives the current region */
  label?: string | ((region: Region) => string);
};

const OPTIONS: { value: Region; name: string; label: string }[] = [
  { value: "dach", name: "DACH", label: "Map of the DACH region: Germany, Austria and Switzerland" },
  { value: "us", name: "United States", label: "Map of the United States" },
  { value: "cn", name: "China", label: "Map of China" },
  { value: "in", name: "India", label: "Map of India" },
  { value: "br", name: "Brazil", label: "Map of Brazil" },
  { value: "jp", name: "Japan", label: "Map of Japan" },
];

type Phase = "idle" | "enter" | "exit";

export function RegionDach({
  region,
  defaultRegion = "dach",
  onRegionChange,
  showSwitcher = true,
  className,
  label,
}: RegionDachProps) {
  const id = "ui-rd" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const root = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState<Region>(defaultRegion);
  const current = region ?? own;
  const option = OPTIONS.find((o) => o.value === current) ?? OPTIONS[0];

  const select = (next: Region) => {
    if (region === undefined) setOwn(next);
    if (next !== current) onRegionChange?.(next);
  };

  // The shown map plus any map that is still fading out
  const [layers, setLayers] = useState<{ key: number; region: Region; phase: Phase }[]>([
    { key: 0, region: current, phase: "idle" },
  ]);
  useEffect(() => {
    setLayers((all) => {
      const top = all[all.length - 1];
      if (top.region === current) return all;
      return [
        ...all.map((l) => ({ ...l, phase: "exit" as Phase })),
        { key: top.key + 1, region: current, phase: "enter" as Phase },
      ];
    });
  }, [current]);
  useEffect(() => {
    if (!layers.some((l) => l.phase === "exit")) return;
    const timer = setTimeout(() => setLayers((all) => all.filter((l) => l.phase !== "exit")), 480);
    return () => clearTimeout(timer);
  }, [layers]);

  // The menu scales with the illustration, so it still fits in small previews
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, Math.max(0.62, el.clientWidth / 540)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className={["ui-rd", className].filter(Boolean).join(" ")}
      style={{ "--ui-rd-s": scale } as CSSProperties}
    >
      {/* React 19 hoists this into <head> once, no matter how many instances render */}
      <style href="ui-region-dach" precedence="default">
        {css}
      </style>
      <div
        className="ui-rd-map"
        role="img"
        aria-label={typeof label === "function" ? label(current) : (label ?? option.label)}
      >
        <svg className="ui-rd-art" viewBox="0 0 540 440" aria-hidden="true">
          <defs>
            <filter id={\`\${id}-shadow\`} x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow className="ui-rd-drop" dx="0" dy="3" stdDeviation="3.5" floodColor="#1F2128" floodOpacity="0.07" />
            </filter>
            {/* Colors of the band that travels along the outer border */}
            <linearGradient id={\`\${id}-shine\`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="540" y2="220">
              <stop offset="0%" stopColor="#FFA0AB" />
              <stop offset="33%" stopColor="#FFB89E" />
              <stop offset="66%" stopColor="#C8A8E5" />
              <stop offset="100%" stopColor="#A8B5FF" />
            </linearGradient>
            <filter id={\`\${id}-blur\`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          {layers.map((l) => (
            <MapLayer key={l.key} id={\`\${id}-\${l.key}\`} shared={id} region={l.region} phase={l.phase} />
          ))}
        </svg>
      </div>
      {showSwitcher && <Switcher value={current} onChange={select} />}
    </div>
  );
}

/* ---------- One map: neighbours, filled countries and the travelling band ---------- */

function MapLayer({ id, shared, region, phase }: { id: string; shared: string; region: Region; phase: Phase }) {
  const map = MAPS[region];
  const [cx, cy, r] = map.fade;
  return (
    <g className="ui-rd-layer" data-phase={phase}>
      <defs>
        {/* Hides the glow inside the countries, so it only spreads outwards from the border */}
        <mask id={\`\${id}-outside\`} maskUnits="userSpaceOnUse" x="0" y="0" width="540" height="440">
          <rect x="0" y="0" width="540" height="440" fill="#FFFFFF" />
          {map.land.map((d, i) => (
            <path key={i} d={d} fill="#000000" />
          ))}
        </mask>
        {/* Neighbouring countries are visible near the map and fade out towards the edges */}
        <radialGradient id={\`\${id}-fade\`} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="90%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <mask id={\`\${id}-neighbors\`} maskUnits="userSpaceOnUse" x="0" y="0" width="540" height="440">
          <rect x="0" y="0" width="540" height="440" fill={\`url(#\${id}-fade)\`} />
        </mask>
      </defs>

      {/* Neighbouring countries: outlines only */}
      <g
        mask={\`url(#\${id}-neighbors)\`}
        className="ui-rd-neighbors"
        fill="none"
        stroke="#A6ABB3"
        strokeWidth="0.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {map.neighbors.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* The region's countries */}
      <g className="ui-rd-land" filter={\`url(#\${shared}-shadow)\`} fill="#F8F8F8" stroke="#D6D9DE" strokeWidth="0.9" strokeLinejoin="round">
        {map.land.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Band on the outer border: a blurred glow underneath, three sharp layers with shorter dashes on top */}
      <g fill="none" stroke={\`url(#\${shared}-shine)\`} strokeLinecap="round" strokeLinejoin="round">
        <path
          className="ui-rd-band"
          d={map.perimeter}
          pathLength={1000}
          strokeWidth="6"
          strokeDasharray="180 820"
          filter={\`url(#\${shared}-blur)\`}
          mask={\`url(#\${id}-outside)\`}
          opacity="0.45"
        />
        <path className="ui-rd-band" d={map.perimeter} pathLength={1000} strokeWidth="1.4" strokeDasharray="200 800" opacity="0.32" />
        <path
          className="ui-rd-band ui-rd-band--1"
          d={map.perimeter}
          pathLength={1000}
          strokeWidth="1.4"
          strokeDasharray="140 860"
          strokeDashoffset="-30"
          opacity="0.55"
        />
        <path
          className="ui-rd-band ui-rd-band--2"
          d={map.perimeter}
          pathLength={1000}
          strokeWidth="1.4"
          strokeDasharray="80 920"
          strokeDashoffset="-60"
        />
      </g>
    </g>
  );
}

/* ---------- Region menu: a pill that morphs open into a listbox ---------- */

function Switcher({ value, onChange }: { value: Region; onChange: (region: Region) => void }) {
  const id = "ui-rd-menu" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [from, setFrom] = useState({ w: 0, h: 0 });
  const [fill, setFill] = useState({ y: 0, h: 0, glide: false });
  // The fill only shows while the pointer is over a row (or the keyboard moves through the list)
  const [shown, setShown] = useState(false);
  const wasShown = useRef(false);
  const selected = Math.max(
    0,
    OPTIONS.findIndex((o) => o.value === value),
  );

  // The closed menu is a trigger-sized pill in its top-left corner; opening morphs it to the full panel
  useLayoutEffect(() => {
    const t = trigger.current;
    if (t) setFrom({ w: t.offsetWidth, h: t.offsetHeight });
  }, [value, open]);

  const show = () => {
    setActive(selected);
    setShown(false);
    setOpen(true);
  };
  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  };
  const pick = (i: number) => {
    onChange(OPTIONS[i].value);
    close(true);
  };

  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true });
  }, [open]);

  // One fill glides between rows; when it first appears it fades in on the spot
  useLayoutEffect(() => {
    const row = rows.current[active];
    if (row) setFill({ y: row.offsetTop, h: row.offsetHeight, glide: wasShown.current && shown });
    wasShown.current = shown;
  }, [active, open, shown]);

  // Click outside closes
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panel.current?.contains(target) || trigger.current?.contains(target)) return;
      close(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = OPTIONS.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key]);
      setShown(true);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") {
      close(false);
    }
  };

  return (
    <div className="ui-rd-switch">
      <button
        ref={trigger}
        type="button"
        className="ui-rd-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={\`\${id}-list\`}
        aria-label={\`Region: \${OPTIONS[selected].name}\`}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            show();
          }
        }}
      >
        <span>{OPTIONS[selected].name}</span>
        <ChevronIcon />
      </button>
      <div
        className="ui-rd-menu"
        data-open={open}
        style={{ "--from-w": \`\${from.w}px\`, "--from-h": \`\${from.h}px\` } as CSSProperties}
        inert={!open}
      >
        <div
          ref={panel}
          id={\`\${id}-list\`}
          className="ui-rd-panel"
          role="listbox"
          tabIndex={-1}
          aria-label="Select a region"
          aria-activedescendant={\`\${id}-\${active}\`}
          onKeyDown={onKeyDown}
          onPointerLeave={() => setShown(false)}
        >
          <span
            className="ui-rd-fill"
            aria-hidden="true"
            data-glide={fill.glide}
            style={{ transform: \`translateY(\${fill.y}px)\`, height: fill.h, opacity: shown ? 1 : 0 }}
          />
          {OPTIONS.map((o, i) => (
            <div
              key={o.value}
              ref={(el) => {
                rows.current[i] = el;
              }}
              id={\`\${id}-\${i}\`}
              role="option"
              aria-selected={i === selected}
              className="ui-rd-option"
              onPointerEnter={() => {
                setActive(i);
                setShown(true);
              }}
              onClick={() => pick(i)}
            >
              <span className="ui-rd-option-name">{o.name}</span>
              <span className="ui-rd-check" aria-hidden="true">
                <TickIcon />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const ChevronIcon = () => (
  <svg className="ui-rd-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
      className="ui-rd-chevron-ink"
      stroke="#737373"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TickIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 14L8.5 17.5L19 6.5" />
  </svg>
);

/* ---------- Map data (Natural Earth, public domain), projected onto the 540 × 440 viewBox ---------- */

/** First subpath of a path: the main landmass, where the band travels */
const firstShape = (d: string) => d.slice(0, d.indexOf("z") + 1);

type MapData = {
  /** Filled countries */
  land: string[];
  /** Neighbouring countries, drawn as fading outlines */
  neighbors: string[];
  /** Outer border, where the band travels */
  perimeter: string;
  /** Centre and radius of the neighbours' fade */
  fade: [number, number, number];
};

/** Germany, Switzerland, Austria */
const DACH_LAND = [
  "M224.98 12.00L225.49 29.46L254.61 39.99L254.30 56.03L283.60 47.55L299.80 35.17L332.34 53.01L345.94 67.40L352.68 90.40L344.64 102.46L355.10 118.56L362.23 142.73L359.99 158.31L371.80 187.16L358.94 191.88L351.34 186.69L344.12 195.29L323.42 204.04L312.72 215.30L291.78 225.14L296.83 238.57L299.88 257.62L314.58 268.48L330.85 287.91L320.69 308.74L310.34 314.48L314.42 343.92L311.74 351.60L302.75 342.35L288.94 340.96L268.34 349.07L242.92 347.14L238.82 359.07L224.24 346.52L215.54 349.01L184.66 335.19L178.75 345.01L154.24 344.69L157.89 312.50L172.46 281.56L130.94 273.23L117.34 261.40L118.97 241.59L113.21 231.39L116.49 200.85L111.64 153.50L128.95 153.48L136.26 136.48L143.44 95.10L138.05 79.82L143.68 70.25L167.76 67.80L173.11 77.76L192.68 55.48L186.09 38.55L184.77 12.92L206.54 18.88L224.98 12.00Z",
  "M215.54 349.01L216.66 357.03L212.25 368.09L225.29 376.32L239.99 377.54L237.70 396.07L225.01 403.69L203.69 398.03L197.45 416.25L183.72 417.69L178.73 410.53L162.57 425.85L148.68 428.00L136.28 418.32L126.38 398.51L112.62 405.59L113.05 385.13L134.12 359.73L133.20 348.25L146.32 352.41L154.24 344.69L178.75 345.01L184.66 335.19L215.54 349.01Z",
  "M428.36 321.97L426.17 340.43L409.94 340.52L415.52 350.31L405.96 379.40L400.46 387.03L375.26 388.16L360.72 398.41L336.92 394.91L295.71 383.24L289.28 367.52L260.80 375.37L257.45 383.97L239.99 377.54L225.29 376.32L212.25 368.09L216.66 357.03L215.54 349.01L224.24 346.52L238.82 359.07L242.92 347.14L268.34 349.07L288.94 340.96L302.75 342.35L311.74 351.60L314.42 343.92L310.34 314.48L320.69 308.74L330.85 287.91L352.26 302.45L368.47 283.97L378.61 280.59L400.98 294.38L414.51 292.04L427.80 300.57L425.48 306.31L428.36 321.97Z",
];

/** France, Netherlands, Belgium, Poland, Czechia, Slovakia, Hungary, Slovenia, Italy, Denmark … */
const DACH_NEIGHBORS = [
  "M42.47 220.05L62.58 241.35L77.37 237.83L102.58 258.43L109.02 262.36L117.34 261.40L130.94 273.23L172.46 281.56L157.89 312.50L154.24 344.69L146.32 352.41L133.20 348.25L134.12 359.73L113.05 385.13L112.62 405.59L126.38 398.51L136.28 418.32L135.09 431.09L143.57 448.06L133.58 461.82L141.00 496.78L156.62 502.52L153.33 522.13L127.22 547.66L70.39 535.42L28.42 550.08L25.12 577.30L-8.28 583.15L-40.71 562.71L-51.18 572.48L-104.23 551.95L-115.71 534.38L-100.81 507.27L-95.32 417.25L-125.06 369.83L-146.31 346.96L-190.35 329.58L-193.25 296.63L-155.89 286.80L-107.50 298.43L-116.64 247.28L-89.43 266.66L-22.34 231.43L-13.69 194.40L11.51 185.27L15.68 201.16L29.08 201.91L42.47 220.05Z",
  "M114.11 78.55L138.05 79.82L143.44 95.10L136.26 136.48L128.95 153.48L111.64 153.50L116.49 200.85L100.65 190.30L82.41 170.52L55.70 179.91L34.60 176.36L49.45 163.94L74.68 97.46L114.11 78.55Z",
  "M34.60 176.36L55.70 179.91L82.41 170.52L100.65 190.30L116.49 200.85L113.21 231.39L105.70 233.09L102.58 258.43L77.37 237.83L62.58 241.35L42.47 220.05L29.08 201.91L15.68 201.16L11.51 185.27L34.60 176.36Z",
  "M371.80 187.16L359.99 158.31L362.23 142.73L355.10 118.56L344.64 102.46L352.68 90.40L345.94 67.40L365.63 54.13L410.60 33.24L446.89 17.95L475.65 25.58L477.82 36.60L505.61 37.17L541.10 42.30L594.09 41.62L608.87 46.46L615.79 60.38L617.04 80.37L625.03 97.56L624.86 115.57L607.58 124.79L616.47 145.73L617.02 165.85L631.51 205.30L628.42 217.97L614.12 223.23L587.96 260.82L595.39 281.12L589.10 278.49L561.72 261.12L540.98 267.50L527.37 262.86L510.35 272.55L495.81 256.53L483.97 262.66L482.34 259.94L469.08 237.69L447.66 234.96L444.92 220.81L425.16 215.75L420.86 227.42L405.20 218.08L407.00 205.64L385.46 201.71L371.80 187.16Z",
  "M427.80 300.57L414.51 292.04L400.98 294.38L378.61 280.59L368.47 283.97L352.26 302.45L330.85 287.91L314.58 268.48L299.88 257.62L296.83 238.57L291.78 225.14L312.72 215.30L323.42 204.04L344.12 195.29L351.34 186.69L358.94 191.88L371.80 187.16L385.46 201.71L407.00 205.64L405.20 218.08L420.86 227.42L425.16 215.75L444.92 220.81L447.66 234.96L469.08 237.69L482.34 259.94L473.75 259.99L469.28 268.13L462.67 270.09L460.78 280.37L455.27 282.52L454.49 286.72L444.65 291.40L431.88 290.63L427.80 300.57Z",
  "M482.34 259.94L483.97 262.66L495.81 256.53L510.35 272.55L527.37 262.86L540.98 267.50L561.72 261.12L589.10 278.49L581.11 290.25L575.49 308.47L569.34 313.09L538.48 299.36L529.03 302.11L522.28 312.74L508.75 318.39L505.63 315.50L491.60 322.51L480.15 323.85L477.83 332.93L453.64 338.46L443.02 333.54L428.36 321.97L425.48 306.31L427.80 300.57L431.88 290.63L444.65 291.40L454.49 286.72L455.27 282.52L460.78 280.37L462.67 270.09L469.28 268.13L473.75 259.99L482.34 259.94Z",
  "M405.96 379.40L415.52 350.31L409.94 340.52L426.17 340.43L428.36 321.97L443.02 333.54L453.64 338.46L477.83 332.93L480.15 323.85L491.60 322.51L505.63 315.50L508.75 318.39L522.28 312.74L529.03 302.11L538.48 299.36L569.34 313.09L575.49 308.47L591.48 320.76L593.49 332.87L575.89 342.35L562.26 372.99L544.84 403.64L521.73 412.16L503.75 410.16L481.67 422.04L470.90 428.79L447.10 420.10L425.56 400.72L416.40 395.16L410.80 379.90L405.96 379.40Z",
  "M336.92 394.91L360.72 398.41L375.26 388.16L400.46 387.03L405.96 379.40L410.80 379.90L416.40 395.16L393.46 407.16L390.66 425.42L380.65 430.04L380.75 442.67L369.44 441.79L359.64 434.42L354.37 442.04L334.28 440.50L340.70 436.40L333.80 417.16L336.92 394.91Z",
  "M295.71 383.24L336.92 394.91L333.80 417.16L340.70 436.40L317.76 429.82L294.33 445.86L295.93 468.29L292.40 481.16L301.84 504.17L328.86 526.92L343.35 564.28L375.42 600.70L398.00 600.42L405.02 610.40L396.94 619.41L422.75 635.74L443.90 649.41L468.61 672.97L471.60 681.41L466.21 697.59L450.22 676.50L425.18 669.06L413.06 698.29L433.88 715.04L430.46 738.62L418.43 741.30L403.04 780.06L391.02 783.54L391.13 769.72L397.01 745.49L403.28 735.83L392.02 709.65L383.23 686.86L371.27 681.23L362.76 661.73L344.24 653.51L331.78 635.35L310.45 632.42L287.94 612.02L261.58 582.61L241.99 556.58L233.00 511.91L218.66 506.66L195.22 491.74L181.95 497.85L165.30 518.82L153.33 522.13L156.62 502.52L141.00 496.78L133.58 461.82L143.57 448.06L135.09 431.09L136.28 418.32L148.68 428.00L162.57 425.85L178.73 410.53L183.72 417.69L197.45 416.25L203.69 398.03L225.01 403.69L237.70 396.07L239.99 377.54L257.45 383.97L260.80 375.37L289.28 367.52L295.71 383.24Z",
  "M253.52 -54.67L246.48 -37.63L237.89 -42.54L217.15 -10.00L224.98 12.00L206.54 18.88L184.77 12.92L173.07 -12.16L172.19 -58.35L177.00 -70.55L185.26 -84.11L210.65 -86.91L220.77 -99.38L243.95 -112.13L242.97 -88.89L234.44 -74.17L237.89 -61.51L253.52 -54.67Z",
];

/** Outer DACH border only, without the borders between the three countries */
const DACH_PERIMETER =
  "M224.98 12.00L225.49 29.46L254.61 39.99L254.30 56.03L283.60 47.55L299.80 35.17L332.34 53.01L345.94 67.40L352.68 90.40L344.64 102.46L355.10 118.56L362.23 142.73L359.99 158.31L371.80 187.16L358.94 191.88L351.34 186.69L344.12 195.29L323.42 204.04L312.72 215.30L291.78 225.14L296.83 238.57L299.88 257.62L314.58 268.48L330.85 287.91L352.26 302.45L368.47 283.97L378.61 280.59L400.98 294.38L414.51 292.04L427.80 300.57L425.48 306.31L428.36 321.97L426.17 340.43L409.94 340.52L415.52 350.31L405.96 379.40L400.46 387.03L375.26 388.16L360.72 398.41L336.92 394.91L295.71 383.24L289.28 367.52L260.80 375.37L257.45 383.97L239.99 377.54L237.70 396.07L225.01 403.69L203.69 398.03L197.45 416.25L183.72 417.69L178.73 410.53L162.57 425.85L148.68 428.00L136.28 418.32L126.38 398.51L112.62 405.59L113.05 385.13L134.12 359.73L133.20 348.25L146.32 352.41L154.24 344.69L157.89 312.50L172.46 281.56L130.94 273.23L117.34 261.40L118.97 241.59L113.21 231.39L116.49 200.85L111.64 153.50L128.95 153.48L136.26 136.48L143.44 95.10L138.05 79.82L143.68 70.25L167.76 67.80L173.11 77.76L192.68 55.48L186.09 38.55L184.77 12.92L206.54 18.88Z";

/* The five large countries: Natural Earth 1:50m, azimuthal equal-area projection centred on each country */

/** United States (fitted to the contiguous states), main landmass first */
const US_LAND =
  "M463.3 109.2l 2.4-.7 3.5-1 3.5-1.1 3.4-1.1 3.5-1.1 3.5-1.1 3.5-1.1 3.4-1.2 0-2.6 .4-1.3 1.2 0 1-1 .7-.6 .8 .7 .3-.8-.1-1.2 .8-.6-.5-.8 .3-2.1 .8-1.1 .1-1.3 .3-1 .1-1-.7-1.4-.2-1.2-.2-1.3 .2-1.3 .5-1.5-.4-1.6-.4-1.8 .5-2 .6-2.2 .3-1.3 .5-2.4 .4-1.6 .2-.8 .2-.9 .8-.1 .8 0 .3 1.1 .5 .7 1.1 .4 .9-.2 1-1.1 1.3-.9 .7-.7 1-.8 1.4 .4 1.8 .8 1.4 .6 .7 1.8 .8 1.8 .8 2 .6 1.4 .7 1.9 .7 1.5 .8 2 .5 1.1 .3 .9 .3 .9 .3 .9 1 .4 1.1 .2 .9-.3 .9 .4-.1 .8 .1 .8 .7 .7 .1 .9 1 1 .9 .4 .6-.8 .9 0 .5 .9 .7 1.1 .3 1.4 .8-.1-.5 2.8-1.6 .3-.5 .8-.8 .5 0 .9-1 .5-.9 .3 0 1.7-.7 .9-.8-.2-.8-.5-.8 .1-.4 .7-.8 .4-.5 1.4 .4 .9-.8 .2-1.1 0-.3-1.3-.8 .1-.2-1.5-.3 1.3-.7 1 .4 1-.1 2.5 .3 .9-.3 .9-.6 .9-1 .2-.6 .8-.4 .9-.5-.7-.1 1.1-.6-.6-.4 1.4-.8-.5 .5 1.3-1.1 .5-.6-.6-.7 .5-.7 1.2-.4 1.4 .8 .4-.7 2.2-.8 2-.2 3-.5 1 .2 1.7 0 1.6 .8 1.1 1 .4 .8 0-.9 1.4-.7 1.2-.3 1-.6 1.5 2.3 .2 .8 .2 1.8 1.9 1 1 .9 1.6 1 .3 1.2-.1 1.2-1 1-1.1-1.4-1.5-1.1-.8 2.1 .6 1 1.8 .5 1.1-1 .8-2.8 1.7-.5 .7-1.4 1.1-.2-.8-.6-1.3-2 2.9-.9 .5-.6 .8-.9-1.7 .1-1.5-.8 1.2-.9-.8 0 .8-.3 1 .5 2.3-.4 1.1-1.9 1.3-1.5 .3-1.2 .6-1.6 1-1 0-.8 .8-3.3 1.1-1.4 1.1-1.2 .9-3.1 3-.6 .9-.6 1.4-.5 .7-.6 .9-.2-1.7-.2-1.9-.5-1.3-1-.8 .8 1.3 .6 1.7 .1 1-.3 2.2-.6 1.1-.5 .7-.2 1.6 .4 .9 1.8-.2 .9 .1 .3 .9 .2 1 0 1 .1 1.3 .3 1.9 .2 1.7-.6-2.5-.3 .8 .2 2.7-.3 1.6-.4 1.2-.8 0 .4 .8 0 1.3-.7 .7-.6 .9-.1 1.1-.7 3-1 1.1-.3-1.4-.2-1.2-.8-.3-.8-.1-.8 .2-1.1-.7-1.3-.3-2.1-1.5-.4-1.3 .1-1.5 .3-1.1 .5-.7 1.7-1 .2-.9-.5 .7-1.3 .7-.6 .6-.4 .8-.1 .9-.6 1.1 .5 1.1 .2 .9 .7 .8 1.4 1.2 .8 2.3 1.2 1.3 1.6 1.5 1.1 .3 .1 1.9-.4 .7 .7-.4 1 1 .2 1-.1 .8-.4-.7-.1 1.7-.6 .9-.2 1.6-.4 1-.9 5.9 .3 .9-1 .8-.5 .7-.3 2.4-.3 2-.6-.6-.5-2.3 .1-3 .5-1.9 .5-1 .1-1.8-1.8 .3 0-.8 .1-.8-.7-.5-.8-.2 .3-1.3-.2-1.2-.6 .8-.7 .4-1 0-1-.3-.8-.8-.4-.7-.1-1.4 1.4-.4 1.1-.2-2-.9-1.2-.5-.3 .9 0-1.4 1.1-.8-.4-.7-1.3 .4-.1-1.3 1.2-.1 .2-1.2-.7 .4-.6-1.5 .4-1.8 .6-.8 .9-.2 .9-.4-1.3-.1 .7-.9-.8-1.3-.9 .5 .1 1.2-.4 1-.8-.1-.1 1-.8-.5 0 1-.2 1-1.6 .2 1.1 1.2 .9 .9-1.2 .4 .5 .7 .4 .7 .1 1.3 .1 1.3 1 2.5 .6 .6 .9 1.1-1.2-.1-1.7-1.4-.5-.8 .3 .9 .5 1 2.8 1.7 .6 .8 .6 1.3-.7-.4-.7-.4-1.4-.4-1.8 0-1.4-1.3 .1 1.3-.7-.6-.8-1-1.3 .9-.8 .1-.3-1.1 .5-2.2 .7-.9 .1-.9-.5-1.4 .2 1.5-.3 .8-.5 .7-.7 1.1 0 1 .1 1.7 .9 .5 1.1-.7 2.5 1.7 2.6 .1 1.1 .3 1 .8 1.2 .3 1.1 .7 0 1.2 .1 1-1.1 .9-4.2-2.4-1.9-1.6-1.4-.6 1.8 1.3 1 1 1.7 1.3 1 .4 1 .9 .7 .4 1.9 .2-.5 .7 1.1 .2 .3 .8 .1 .9-1.4 0 .4 1-1.4 .3-2.7-1.9 1.9 1.9 1.3 .6 1.1 .2 .9 .6 .7 1.1-1 1-1.2-.7-1.2-.6-.5-.9-3.9-.3-2.4 .4 2.6 .2 .9 .3 1.6 .2 1-.1 .7 1.4 1.5 .8 .4 .7 .9-.1 1.3-1.2 1 0 1.4-.1 1 1.7 .9 1.2 2.6 4.9 3 3.8 .4 .7-2.8-3-1.3-1.9-1.7-3.4-.4-.7-.2 .8-.1 1.3 1 .9 .9 1.3 .9 1.8-.8-.6-.8-.2-1.1-.1-1-.3 .3 .8 .1 .9-.8-.1-.9 .6-.7 1.1-1.2 1-1.3-.4-.6-.9-.4-.9 .2 1.2 .5 1.2 .1 .9 1.2-.1 1-.4 1.4-.3 .9-.4 1.9-.6 .4 1.1 .1 1.2 .2 1.2 .7-.6-.3-2.2 1-1.1 1 .5 .7 1.6 .1 1.6-1.5 2.2-1 1.9-1.6 .6-1.3-.1-.9 .2-.7-1.2-.9-.1 0 1-1 .6-1.5-.1-1.7-.4 .8 .7 4.1 .7 1 .5-.4 .8-.2 .9 .1 1-1.3 1.4-.9 0-2.5-1.3 1.4 1.4 .9 .4 1.6 0 2.7-1.3 1.1 .4-.5 1.4-.6 1-1 .3-.8 .5-.8 .8-.9 .3-1.6 .4-.8 .1-.9 1.4-1.1 .2-.5-.9 0 1.4 .5 .7-1.1 1.3-1.1 1.5-.8 1.1-.8 1.9 0 1.3-.1 1.5-.3-1.7-.6-1.1 .3 2.2-.2 1.2-4 .8-1.6 .9-2.3 2.5-.6 1-1.6 3.6-.2 2.2-.6-.8-.1-1.2-.3 1.2 .8 1.6-1.6 2.1-.7 .4-.9 .5-.1 1.2-1 1.3-.6 .7-1.4 0 .6 .9-.3 .8-.8 .8-.9 .6-1.1 .4-1.2 1.2-1.1 0-1.1 0-.7 .4 1.2 .3 .7 .5 .1 .9-.8 1-1-1.2-.5 .9-1.2-1.2 .2 1 .5 .8 .7 .5-.3 1.4-.9 .5 0 1.1-.4 1.2-1.1 .9-.5 .7 .2 1.1-.9 .9 .5 1.1-.7 .5 .8 .5-.3 .8-.6 1.4-.9 .4 1.2 .9-.7 1.3-.8-.2-.1 1 .2 1.4-.1 1.3 0 1.4 .3 .9 .7 1 1.5 4.5 .8 1.5 1.7 4.1 2.2 3.9 3.1 4.7 4.6 5.4 .6 .8-.3 .8-.1 .8 .2 1.2 .3 1.1 .7 1.3 1.2 1.9-2.3-3.1-.4-1.8-.3-2.5-.3 1 0 .9-.9-.9 .2-1.5-.9-.5-.3-1.3-.3 1.3 .5 .9 .8 2.1 .9 1.3 .6 1 6.7 11.2 1.3 1.3 .6 1.1 .8 2.2 .6 2.9 .1 5.6 .5 3.7-.9 1.4-.6 1.7 0 2.4-.2 1.3-1.1 1.5-.8 .1-1.9 1.4-1.4 0-1.7 .8-1.1 .2-.8-1 .2-1.1 2.1 .7-.3-1-.9-.2-2.4-2.7-1.6-1.6-.4-1.2-2.4-.3-1.8-.9-1.4-1.8-1.1-3.5-.8-.2 .1-1.7 .6-1.3-.9 .9-.4 1.1-.8 .1-.7-1.8-.2-2.3 .4-1-.9 .1-.8 .5 .2 .8-.8 .4-1.4-.8-1.2-1.4-2.6-3.9-1.2-1 .8-.5 1-2.1 .8-1.4 .3-.8-.7-.8-.8 .5-.7-.9-1.1 .1 .6 .7 .4 1.5-.4 .8-.9 .3-.8-.7-.5-.8 .3-5.1 .5-3.2-.4-3.6-.3-1.4-1.5-1.9-6.4-4-5.2-5.2-4.1-1.6-2.8 .9-.6 1.2 .1 .9-.8 .1-1 .3-2.5 2-1 .1-.8 .5-2.2 .8-1.4 .6-1.2-1-.1-.9 .4 .7 .8 .2-.6-1.4-1.8-1-2.1-1.6 .7-.4-.7-.4 .5-1.3-1.4 .7 0 1-1.2-.5-3.6-1-3.1-.4 2.3-.7 1.2 .2-.5-.7-1-.2-1.3 .3-.8-.1-.8 .5-.7 .6-.8 .4-3.1 .8-2.5 .7 .8-.8 1.4-.6 .2-1-.5-.8-.7 1-1.1-.3 0 1-.7 .9-2.3 1.5 .3-.9-.8 0-1 1.5-4.1 .9 1.1-.5 1.2-.5-.4-.7-.5-.7-.8-.4-.1-1.4-.4-.8-.8-.8-.5 1.7-.2 1.9-1.4 .8-1.1 0-3.7 .7-1.4-.5-.9 0-1.6 .7-1.8 .7-1.1-.1-1.2 1.7-1.5 .9-4.1-1-1-.9-.9-.1-1.1-.1-1 1.4-.8 1.8 1.5 .8 1.2 .4 1.9-.6 1.1-.9 .9-.1 .7-.7 .8 .3-.4 .9-.7 .5 .5 1.4 1.3 .2 .6-1.3 .7-.8 1 .1 .1 .8 .5 .7 .1 1-1 .8-.8 .2-.6 .7-.7 .5-.6 .9 .6 1 1.1 .5 .8 .8 3 .8 1.5 .9 1.2 .4 0 .8-1 .7-.4 1.1-.9-.8-1 1.2-.3-.9-1.1-1.5-.9-.6-1.2-.5-1.1 0-.8-.2-.4-1-3.8-1.2 .7 .9 .7 1.5-.3 1.2-.1 .8-1.1 1.1-1.2-1.8-.9-.5-1.3 .1-.9 .5-.9 1.6-.8 .3-2.8-.6-3.3-.9 .6-.6 .9 .1-1.1-1.7-.1-1.3-.9 .7-2.1-.4-1.8-2.2-1.7 .1-.8-1.1-1.4 .6-1.1 1.3 .8 1-2.1 .9-4.5-.2-1.4-.4-1.8-.8-2.5-.7-1.2-.1-1.1 .3-3.4 .2-1.4 .7-.7-1.1 .8-.5 .4-.8-.3-.8-1.5 2.1 .7 1.1-2.3 .8-5.2 2.6-1.9 1.3 2.4-2.1-.8-.3-1.4 .5 0-1.5-.2-1.2-1 .1-.6 .9-1-.4-.1 2.3 .7 .9 .6 1.1-1.4 1.4-1.3 1.2-.1 1.1-1.3 1.5-1.3 .9-2.9 2-.8 .4-1.3 1-1.9 .7-1.7 1.1 .5-.7 1.3-1-1.1 .2-1.8-.4-1.1 .1-.8 .8-.9-.7-.6-.8 .7 2.8 1.1 .4-.7 .6-.8 .5-1.3 .4-1.1-1-.2 1.3-.1 1.2-.9 .8-.5-.8-.9 .8-.9 .1-.7 .7 1.4 .1-.4 1.3-1.1 1.4-.9 .3-1.4-.2 1 2.5-.9 3.2-.7 1.1-.9 .2-1.8-1-1-.8 .9 2.2 2.3 .6 .1 .8-.4 1.5-.5 1 .4 .8 .4 1.8 .3 .9 .4 2.6 .4 1.1 2.2 4 .8 .5 0 .9-1.6 .2-.8 .7-1 0-1.7-1.2-2.4-.7-3.2-.2-2.2-.6-1.2-.9-1.2-.5-1.3-.2-1.1-.4-.8-.8-1.2-.5-1.6-.3-1.1-.6-.7-1.4-.7-2.5-.8-1.5-1.5-2 0-1.6-.2-.8-.5-.7 .2-1.4 0-.8-.2-1-1-1.2-1.8-1.1-1.5-1.8-1.2-2.3-1.2-1.5-1.2-.9-.8-1.1-.5-1.3 .1-.9-.8-1.4-1.6-2.6-.9-1.9-.2-1.2-1.1-1.5-1.8-1.7-1-1.1-.3-.8-2.8-2.2-.8-1.4-1.4-.4-.7-.5-2 .3-2.6-.3-1.9-.4-1.1-.6-.8 0-.5 .8-1 .4-1.5 .1-1.4 1.3-1.2 2.5-.5 1.6-.2 1.2-1.5 1-.8 1.1-.9 .5-1-.1-1.8-.9-2.5-1.9-2-1.1-1.5-.5-1.3-.9-1.1-1.2-1.1-.8-.9-.5-1.1-1.4-1.1-2.3-.6-1.7 .1-1.8-1.4-4-.8-1.8-.6-.8-1.3-1-1.8-1.3-2.5-2.3-3-3.5-2.1-2.1-1.3-.8-1.1-1.3-.8-1.7-.9-1.2-2.5-.3-2.4-.2-2.3-.2-2.3-.3-2.4-.2-2.3-.2-2.4-.3-2.3-.2-.1 1.4-.2 1.4-.1 1.4-.2 1.4-3.7-.4-3.8-.4-3.8-.4-3.8-.4-3.8-.4-3.7-.5-3.8-.5-3.7-.4-4.9-2.6-4.8-2.5-4.7-2.6-4.8-2.6-4.7-2.6-4.8-2.7-4.6-2.7-4.7-2.7 .6-.6 1-1.7-1.2-.1-3-.3-3.1-.3-3-.2-3-.3-3-.3-3-.3-3-.3-3-.4 .1-1.4-1-.4 0-1.9 .3-.8 .1-.8-.2-2.1-1.1-2.8-2.7-3.7-1.5-1.3-1-1.6-.8-.5-1-.3-1.5-.2 .5-1.4-.8-2.2-.9-.4-2.4-.4-2.9-1.8-.8-.9-.1-1.2-1.2-1.3-1.7-1.5-1.2 0-1.3-.5-1.9-1.2-1.1-.3-2.3-.4-.8-.3-.6-1.1-.8-.7 .4-1 .2-1.1 .3-2.5 .7-1.5-.6-1.2-1.3-1-.1-.9 .5-1-.2-.9-1.1-1-.7-1.8-1.2-1.2-.3-1.6-.7-1.1-.1-.9-1.2-3.3-1.6-2.7 0-1.3 .4-1.8 1.1-.8 .6-.9 .2-.8-.4-1.9-2.6-1.4-1.5-3.3 .4-2-.3-2.4 .3-1.3 .3-1.5 1.2 .1-.3 1.7 .5 .9 .6 .6 .4 .9 .8 .5-.3-.9 0-1.1-.3-1.5-.5-.9 0-1.4-.3-.9 .8-.4 1-.2 1.3 .2 3.5 1.2 .8-.2 1 .4-.8-.6-1.2-.3-1.3-.2-.9-.9-1.7 .3-1.5-1.3-1.5-.1-.6 1.9-.1 1.5-1-.8-.8-.6-.6-.7-.8-1.3-1.3 .1 .6-1.2 .4-1.6 .6 1.5-.1-1-.5-1.2-.6-2.5-1.3-1.5-.8-2-1.8-3.6 .5-2.6 0-3.4 .9-1.7 .3-1.3 .1-2-.2-1.2-1.2-3.5-1.4-2.5 .1-1.6 .3-1.5 .9-1.2 .7-1.2 .8-.3 .4-.9 1.1-1.6 .6-2.3 1.5-2.6 .2-.9 .2-2.1 0-1.3-.5-1.1 .7-1.1 .3-1.2-.7-2.1 .2-2.3 .2-1 .8-2.4 0-1.2-.3-2 .9-1.4 .6-.8 2.2-3.7 1.6-.6-.9-.1 1-1.5 .8-1.2 2-4.8 1.4-3.3 .7-1 .2-1.2 .7-1.5 .4-1.6 3.3-7.3 .1-.9 .7-1.2 .8-3.3 1.2-3.6 0-1 2.4 1.2 1.4-.1 .7 1.1 1.6 .5-1.3-1.3-.3-.8-1.5-.4-2.1-.6-1.4-.6 .6-1 .4-1.5 .5-1.4-.1 1.1 .2 1.3 .7-1.2 .7-1.4-.4-.8-.8-.7 .2-1.6 2.5-.5-1-.6-.9-1-.5 1 .1-.8 .2-.9 .2-1.6-.1-2.6 .5-3.3-.2-1.7-.8-1.9 0-.9 .4-2.3 .7-1.5 .2-1.2 1.9 1.6 1.7 1.4 .5 .7 .8 .7 5.2 2.2 1.2-.1 .8 1.2 .9 .3 1.3-.4-.2 .8 0 .8 .2 1.1-1.5 2.1-2.9 1.7-1.1 1.2-.3 .9 .9 .2 1-.3-.8-.1-.2-.8 1.1-1.1 .7-.4 1-.4 1.2-1 1.1-.6 .4-1 .3 1.4-1.2 1-.3 1.2-.1 1.1-.1 .9-.8 2-.9-.6-.9 1.1 .1-1.5-1 .3-1 1.2 .4 .7 .9 .1 .8 .7 1-.5 .9-1.2 1.1-.1 .8-.6 .4-2 .3-.9 0-.9 .4-.9 .2-.9 .8-.8 1.1-1.1-.3-1.1-.3-1.2-.2 1-.8-.8 0-.9 .7-.6 .3-1.4-.6-.9-.3-.9 .9 .3 .5-.8 .4-1.4 .1-1.1-.8-.3-.3-1.3 .1-1.8 .8 .2 3.3 1 3.4 .9 3.3 1 3.4 .9 3.3 .9 3.4 .9 3.4 .9 3.4 .8 3.4 .8 3.4 .9 3.4 .8 3.4 .8 3.4 .7 3.4 .8 3.5 .7 3.4 .7 3.4 .7 3.5 .7 3.4 .6 3.5 .7 3.4 .6 3.5 .6 3.4 .6 3.5 .6 3.5 .5 3.5 .6 3.4 .5 3.5 .5 3.5 .5 3.5 .4 3.5 .5 3.5 .4 3.5 .4 3.5 .4 3.5 .4 3.5 .4 3.5 .3 3.5 .3 3.5 .3 3.5 .3 3.6 .3 3.5 .3 3.5 .2 3.5 .2 3.5 .2 3.6 .2 3.5 .2 3.5 .1 3.6 .2 3.5 .1 3.5 .1 3.5 0 3.6 .1 3.5 0 3.5 .1 3.6 0 3.5 0 3.5-.1 3.6 0 3.5-.1 3.5 0 3.5-.1 3.6-.2 3.5-.1 2-.1-.1-2.6-.1-2.1 1.8 .2 .7 .5 .2 2.3 .4 1.5 .9 1.7 .3 1.1 2.3 .8 2.9 .4 1.8 .5 .4 .7 .9 .3 1.2-.3 .8-.3 .6-.8 1-.2 .9 0 .8 0 1.9 .6 .9 .3 1.3 .8 1.1 1.2 .5 1 .9-.7 1-.2 1.5 .4 1.3 1.2 1.9 1 1.1 .5 1.1-.1 1.4-.7 1.3-1.3 1.1-.3 1.1 .9 1.6 .1 2.4-.1 1.9-.4 1 1.2 .8 .2 1-.4 1.9 0 .8 0 1.5-.5 .7-.4 .9-.7 1.3-1 2.2-1.6 1.9-.7 1.9 .7 1.6 .7 2.2 .9 2.3 1 2.5 1.1 2.7 1.1 2.2 .9 1.6 .7 2.5 1 1.7 .7 1.8 .8 1.8 .7 1.8 .7 1.8 .8 1.8 .7 1.9 .7 .7 1.6 .6 1.6 1.2 1 1.1 .9 .9-.7 .9-.4 1.1-.6 .7 .5-.1 .8 .5 .8 .2 1 .3 .8 .7 .9 .6 .7 1.8-.6 .8-.4 1.3 .6 .7 .7-.6 2.4 1.8 .8 2.1 .9 2.6 1 1.5 .6 2 .9 .7 1.7 .6 1.5 .7 2 .8 2 .8 2.1 .8 2.2 .9 2.4 .8 2.1 .8 2.3 1.2 3-.3 1.3-.5 2.8-.4 2.6 0 4.3-.2 1.5-.7 1-.8 1-.8 1.5-1.2 .9-.7 1.2-.1 1.4 .4 2.1 1.4 1.5 1.6 .8 1.8 .6 2.3-.4 1.9-1.7 1.9-1.8 1.7-1.6 2-1.9 1.8-1.7 2.2-1 3-1.3 3.7-1.6 1.7-1.4 2.2-1.7 2.5-2 2.2-1.8 1.1-.9 .6-1 0-.9-.7-.5-.6-.9-.9-2.6-1.6-2.1 1.4-1.1 1.2-1 .9-.8 2.3-.6 2.1-.5 3-.7 2.5-.6 2.9-.7 1.6-.5 2.3-.6 .5-2.2 .5-1.9 .6-1.9 1.4-2.5 .5-1.3 .9-1 1.1-1 .3-.8 2.5-4.7 1.4-2.1 1.3-1.3 1.1-.7 .8-.2zM31.7-30l-1.2 1-1.8 .8-.9 .5-1.6-1.2 .2-1.1zm465.6 182.5l-.4 1 1-.5 1.2-1.6 .9-.6 .8 .2 .8-.7 .8-.5-3.2 3.3-.8 .5-.9 1-1 .7-.7 .4-3.4 2.7-3.7 1.8-1.3 .5-1.1 .7 .7-.9-.8-.2-.3 .8-.7 .4-.2-1.3 .7-1.6 1-.8 .4-.7 .6-.6 1.1-.5 .9-.6 .9 0 .8-.4 1.3-.8 1.8-.7 1.7-.8 .6-.6 1.2-1.7 .8-.6-1 1.8zm23.2-53.4l-.9 .5 .2 .9-1-.2-.3-.9 .2-1 .9-.4 .7 .7zm-36.6 63.6l-.4-1.1 .7-.8 .4 .8zm29.6-20.8l-2.3 1.4 .5-1.7 1.5-.1zm-6.9 .8l-.9 .6 0-1.3 0-.8zm12-1l-2.3 .5 1.1-.8 .2-.9 .8 .8zm-33.1 82.2l-1.1-.9 .8 .3zm2.8 7.4l-1.3 .7 1.2-1.2-.1-2.6-.2-1.2-.8-1.9 1 1.9 .3 1.5 .1 2.2zm-2.2 1.2l-1.6 1.4 .8-1zm-5.6 8.6l .4-1.6 1.3-2.4-.7 1.7zm-39.1 114.1l-1.1 .3-.9-1.1 .8 .8zm21 12.9l-1.9 2.7 .9-2 .7-1.1 .4-.8-.1-.8 .8-.7zm-132.8-37.2l-2.4-.8 .8-.9 1.4 .4 .4 .8zm-57.1 22.7l .3-1 1-1.8 .7 .4-.9 .9zm2.8-3.2l .9-1 1.8-1.4 1.1-.5-1.4 1.3zm-6.4 10.8l-.4 .7 .1-1.1 .9-2.4 1.8-3.3 .8-.5-2.1 3.5zm25.2-23.9l 1.8-1.8 .4-.7-.4 1.1zm-23 38.1l-1.1-2.1-1.6-6.1-.1-3.5 .2-1.3 .5 5 1.7 6.2zm-240.3-124.6l-1.4-.4 .9-.3zm6.6 12.1l-1.1-.3-.1-.8 .9 .3zm10.2 7.3l-1.3-.4-.3-1.3-.5-1.1 .8 .8 1 1.7zm-14.5-17.4l-1.2-.3-.6-1.4 1.9 .3 .6 .7zm2.1-1.6l 1.9 1.1 1.2-.1-2.7 .5-.7-.5-.1-1zm13.7 12.1l .4 1-1.5-.4-.3-1.3-.6-.8 1.7 1zm7.4-198.4l-.8-.1-.4 .8-.6-.6 .9-.9zm-2.5 1.5l-1-.4 .1-1 1 .9zm2.2 5.2l-.1 1.7 1.1 .9-.6 .7-.4-1-.6-.8 .2-1.2-.5-.8-.2-.9 1.1-1.2 .8 .2 0 .8-1.4 .3 .6 .7zm431.3 101.3l-.6 2.2 .6-3.1zm-5.2 25.2l .4-2.6 .3-2.3 .1-.8 .1 1.6-.3 1.5zm-29.5 178.1l-1.1-.8 1.2 .4zm3.2-1.4l-1 .2 2.2-1zm-16.6-77l 0 3.1-.3-1-.2-1zm10.9 79.5l-.1-1.1 .5 .9zm10.1-36.2l .3 .9-1.3-1.9-1.8-3.1-1.1-2.4 .6 .6 .6 1.3zm-99.2-15.8l-.5 .8 .4-1zm3-6.6l-1.1 0-.7-.5 1.7 .3zm5.2-1.1l-.9 .4-1.4 .1 1.9-.7zm-12.2 3.5l-1.3 .4 .7-.7 .9-.8zm4.6 3l-.1-1.5-.6-1.6 .5 .7 .2 .8zm42.8-3.4l-1.1 .6-1.2-.1 .8-.2 1.8-.8 .6-.6 .8-.3zm-349.8-239.4l-1.1 .2 .3-.8 .4-.7zm.5-13.6l-.7-.5 .4-1 .4 1.3z";
/** Neighbouring countries around United States */
const US_NEIGHBORS =
  "M461.5 441.9l 2.8-.5-1.6 1.2-1.5 .3zm15.7-7.4l-1.6 .8 1.2-.9zM568.3 386.1l-2 .2 1.7-1zm-2.7-.3l-1.8-.4 1.5 .2zm-5.1 1.4l 2.2 0-1.6 1.1zM316.2 470l 4.1-.4 4.1-.6 1.4-.7 3.3-2 3.3-.5 2.9-.5 1.2 1.3 1 1.6 2.5 .1 1.9-1.3 1.9-1.2-.5-1.8-.5-1.6-1.2 1 3.6-2.8 2.1-1.6 2.4-2.7 .3-4.7 2.1-2.5 0-3.9-.1-1.9-.2-2.2 .2-1.9 1-3.8 1.9-1.6 3.4-1.9 11.8-3.2 1.5-.6 1.8-1.3 3.9-.7 1.4-.8 4.2 .4 3.6 .5 2.7 0-1.7-1.1 2-.6 2.1-.4 1.6 1.4 1.4 2.7 .2 2.9-.4 1.5-.6 1.4-1.4 2.1-1.8 1.7-2.1 3.7-.4 1.7 .7 2.4-1.7 1.7-1.1 1.9 2.2 .6 .5 1.5-1.7 1-.2 1.6 1.2-.9-.3 3.4-.4 3.2-.8 1.8-.2 2.7-.9 2.3-1.4-2-1.3-.9 .3-2.6-2.2 .3-.7 2.7-2.2 .7-1.4 2.4-1.6 2.9zm-121.3 0l-1.7-2.3-2.5-2.6-1.6-1.1-2.7-1.4-1.5-1-2.4-.9-3.9-2.2-1.2-1.7-.7-1.6-2-1.9-2.2-3.5-.9-3.2-1.1-2 1.6-1.3 1.9 0 1.5-.8-.7-2.2-2-.4 1.3-1.8 1.2-1.2 1-2.7 0-1.6-2.2-3.1-1-2.6-1.3-2.2 .3-4.2-1.5-3.8-1.7-2-3.2-3.8-1.8-1.8-1.7-3.3-1.8-2.2-2.2-3.6-1.6-1.8-7.4-6.4 2.6 1.7 .3-1.6-1.8-.4-1.6-.5-1.5-1.1-.6-2.2-2-2.6-.7-1.4 1.5 .9-2.5-2.4-3.5-2.7-.8-2.1-2.8 .4 1.9-2.5-1.5 .6-2.2 .3-2-1.9-.1-3.8 1-1.2 1-1.3 1.8 .1-1-1.4-.5-2.3-2.1-2.5-2.2 0-1.6-1.1-.6-1.5-.2-1.9-3.8-2.1-2-2.3-.7-1.7-.4-2.6 .6-1.7-1.8-1.8-1.9 .1-2-1.2-1.6-2.1-1.7-3.7-2.2-1.3-1.4-2.5-.6-1.4-1.3-2-1.1-1.7-.3-3.2-1.6-1.3 0-2.4-1.5-2.5-.6-2-.7-1.6 0-1.8-.4-2.3-1.1-2.8-.8-1.9-.4-1.9 .5-1.7-.1-1.5 1-1.5-1.4-.9-3-1.2-1.4-.9 .1-1.6-1.2-1.3-1.8-1.2-1.7 1.2-1.8-.8-2.7-2.8-1.5-.8-2.2-2 .8 1.5 .2 1.9-.8 1.3-1.1 4.7 .9 2.7 .2 2.5-.1 1.8 .4 1.5-.7 3.4 .6 2.8 1.4 1.9 2.1 2.4 1 1.8 2.3 2.5 2.4 4.7 .2 2.3 1.8 .9 1.2 1.1 .8 3.8 1.4 .9 .8 1.5 .6 1.9 .1 2.7-.1 2.2 1.8 2.3 2.2 2.1 .3 2.2 .8 2.2 1.9 1.6 1 3.2 0 2 1 1.5-.4-2.4 .4-1.5 2.3 2.5 .1 1.6 .6 2.3 .5 1.9 .6 1.8-.2 2.4 .2 1.9 1.4 2.9 1.3 2.1 1 3.6 1.4 2 .6 1.7-.7 2.4 .3 4.2 1.2 1.7 1.4 .6 1.2-1.4 3.3 2 1.4 2 .8 1.3 1 1.8 .2 1.8 1.9 1 .9 1.6-.7 3.2-2.2 1.5-1.2 1.1-2.4 .9-1.8-1.7-.7-4.3-1-2.4-3.7-3.2-1.3-1.9-1.4-1.3-1.5-1.9-4.1-3.4-1.6-1.6-1.1-1.6-1.5-.4-2.5-3.7-.4-2.6 1-3.4 .5-2.1-.5-1.8 .1-1.7-.3-1.9-1.9-4.1-1.5-1-1.5-.7-3.6-4-.9-1.8 0-2.9-1.6 1.7-1.7-.3-2 .6-1.5-2.1-.8-1.3-1.7-.6-1-1.7-2.4-1-1.2-1-.3-2-2.1-2.4-1.3-1.8-1.4-1.2 2-.9 2.8 1.1 2.2-.4 1.4 1.8 1.7 .8-1-2.1-.8-1.4 2.4-3.3 .9-2.5-.7-2.4-1.6-1.8-3.2-5.2-1.9-2.7-1.1-1.5-1.8-.9-1.4-1.6-2.4-2.3-1-1.2-.5-2.4-.1-1.9 .2-2.8-1.7-1.7-.1-1.9 .3-1.8-2.3-3.8 .2-2-1-3.2-1.3-2-.2-2.6 .8-1.8-2-2.3-.3-2.7-1-1.5-.4-3.1 3 .4 3 .3 3 .3 3 .3 3 .3 3 .2 3.1 .3 3 .3 .2 1.8 4.1 3.3 4.6 2.7 4.8 2.7 4.7 2.6 4.8 2.6 4.7 2.6 4.8 2.5 4.9 2.6 3.7 .4 3.8 .5 3.7 .5 3.8 .4 3.8 .4 3.8 .4 3.8 .4 3.7 .4 .3-2.8 .3-2.8 2.3 .2 2.4 .3 2.3 .2 2.4 .2 2.3 .3 2.3 .2 2.4 .2 2.3 .2 1.1 1.3 .8 1.7 1.1 1.3 1.3 .8 2.1 2.1 3 3.5 2.5 2.3 1.8 1.3 1.3 1 1.4 2.6 1.4 4-.1 1.8 .6 1.7 1.1 2.3 1.1 1.4 2 1.3 1.1 1.2 1.3 .9 1.5 .5 2 1.1 2.5 1.9 1.8 .9 1.9-.4 1.6-1.8 .9-1.5 .5-1.6 1.2-2.5 1.4-1.3 1.5-.1 1.5-1.2 1.9 .6 1.9 .4 2.6 .3 1.6 0 1.9 .2 1.4 1.8 2.8 2.2 1.3 1.9 1.8 1.7 1.1 1.5 1.1 3.1 1.6 2.6 .8 1.4 .4 2.2 2 2 1.2 1.5 1.2 2.3 1.5 1.8 1.8 1.1 1 1.2 .2 1.8 .3 2.1 0 1.9 1.7 2.5 .8 1.5 .7 2.4 .7 1.5 2.7 .9 2 1.3 2.4 .6 2.4 1.4 2.2 .6 3.2 .2 2.4 .7 1.7 1.2 1.8-.7 1.6-.2-.2 2.5-.7 2.1-2.2 4.5-1 2.7-1.7 7.8-.5 5.2-.1 2.4-.4 6 .2 4.5-.8 2-.4 2 .9 4.2 .2 2.2 2.2 3.7 1.2 1.2 1.5 1.1 .3 2.2-.9 2.1-.2-2.4-.4-1.8-1.6-1.9-1.9-3.2 1.4 5.2 1.4 1.5 2 4.7 1.9 3.7 1 2.3 5 5.2 3.1 3.9 1.1 3.7 1 2.7 2 1.8 1.7 1.7 .9 1.9 1.7 1.1-1.8-.5 1.3 1.2 2.4 .7-1.2-.9 2 .5 4.6 .1 2 1.5 2.7 .6zm199.3-30.1l-.7-2.2 1.7-1.1zm-288 19.1l-1.7-.8 1.5 0zm-11.4-131.6l-3.3-3.8-.7-1.5 .2-2 1.7 1.4 .2 1.9 1.8 .8 0 2.1zm-23.7 8.6l-2-.8 1.3-1.3 .1-1.5 1 2.3zm34-6.5l-1.2 2.8-2.4-1.3 .9-4 2.2-.6 .2 1.5zm-65.5-10.8l-1.3-2.4 1.4 1.1zm299.2 146.8l-1.6 .1 2.7-1.4zm-213.4-72.1l-.9-2.3 1.1 1.9zm-12.4-25l-1.4 1.9 .5-2.3zm-9 19.3l-3.4-2.2 1.8 .2zm-3.9-2.4l-1-1.5-.4-1.5 .1-2.3 1.2-4.1-1 4.9 .6 2.1 .5 1.9zM511.5 443.2l 1.5 .2 1.6-.1 2.7 .6 5.6 .7 1.7 1.9-1.9 1.8-2.6 .1-1.8-.1-1.3 .8-1.6 1-1.7 2.1-2.1-1-3.7 .5-2.4-1.1-1.5-.5-1.1-1.3-3.1 0-.6-1.5 1.1-1.5 1.5-.3 1.8-1.1 5.7-.8zM570 431.7l-2.3 .7-1.4 1-1.4 .6-4.8 .7-2.7 .1-1.5 .4-1.5 .7-1.9 1.8-1.9 .2-2.7-.9-2.8-.3-.2-3.5 1.7-.9 1.5-.1 1.6 .1 3.4-.5 9.2-1 1.5-.1 1.3-1.4 2.8-1.3 .5-1.7-1.6-.4-2.4-1.3-2.3-1.7 0-2.2 .3-2.7-2-.5-2.4-.5-3.1 .5-1.6-.6 1.1-2.1 2.1-1.2 2.7-1 2.9-.4 2.5 .4 2.6 .2 2.8-.6zm-7.1-5.2l-3.2 .7-2.7-.7 1.2-1.2 3.1 .5zM449.6 395.7l 3.1 0 2.4-.6 2.2 .5 1.9-.7 4.1-1 1.3 .9 2.2 .5 2.3-.5 2.5 .4 1.6-.4 1.9 1.4 1.8 1.8 2.4 1.1 2.1 .4 3.3-.8 1.5 .1 7.7 1.6 2.3 1.3 1.4 .6 2.8 .7 1.6-.2-1.2-1.1 3 1.1 1.6 .7-1.5 1.1 1.6 1.3 1.5-1.7 2.2 1.1 1 1.5 1.6-.7 2.1 .6 3.5-.3 2.3 .7 2.1-.3 2-.4 1.7 1.1 .3 1.9-1.5 .7 2.7 .6 2.1-.3 1.4-.6 3.1-.2 2.8 .6 3 1.7 1.5 .3 1.8-.4 1.3 .9-.6 1.6-2.2 1.1-2.5 .9-2.3 1.3-1.7 1.3-1.8-.5-1.4 1.8-3 .8-2.6-.3-4.6 .7-4.1 1.4-3 .9-2.5 1.2-2.5 .5-2.8 1.1-3 .7 1.5-3.2 3.5-3.6 1-1.6-1.3-1.7-2.1-1-2.8 .5-3.1 .4-1.6 .3-1.5-.3-2.6-1.6-1.8-.7-1.6-3.3-1.6-2.4-2.3-.9-4.1 1.7-2 0-6.7-.7-2.8-.5-2.2-.9-1.1-1.1-1.2-.9-5.4 1.9-1.9-.7-1-1.5-.2 1.6-1.5 .8-5.5-.2-1.9-.8-1.5-1 3.6-1.6 .5-1.7-1.8-.7-10.4 1.5-1.2 1.4-1.6 1.3-1 1.3-1.9 1.9-2.1 1.8-1.8 .2-3 .7-.8 2.6-1.6 .8-3.4 2.3-.8-1.6-1.5 .3-1.7 1.2 2.6-2.7 1.9-.4-.4-2.7 0-1.6 .8-1.3 1.7-2 9.4-5.9 6.7-2.1 3.4-2 2.8-.9zm50.1 5.5l-1.9-.1-1.3-1 1.7-.3 1.7 0zm-4.8-3.3l-1.8 0-1.3-1 2.1 0zm-7.5-1.8l 1.6 0 1.6-.5-2 1.4-1.6-.2zm9.5 3.4l-1.6-.1-.1-1.7 1.4 .8zm-53 17.3l-3.2 2.2-2.6 .1-1.5-1.3 1.6 .3-.7-3 .8-2 2.8-.1 1.7 1.6 .9 1.6zm35.1-20.4l-2.1-.1-1.4-1 3.1 1zM10.6-26.2l 1.9 1.2 .4 2.2-1.1 1.5-3.1 .4 2.5 1.2 .9-1.3 1.2-2.1 1.6 0 2.1-.5-.6 1.5-1.9 1.7-1.1 1.2-.9 1.4-1.2 2.4-1.2 1.1-2.7-.1-1.8-1.9 1.4-.7-.3-1.5-.9-1.9 .2-3 .5-1.7 1.5-2.5zm.8 13.5l 0 2.4-2 1.1-.2 1.7 1.6 1.4-1.6 1 .3 1.9 .9 1.3 .3 1.5-1.3 1.4-.9-1.6-.1-2.3-.9-2.4-.8-3.3-.4-1.8 1.4-1.2-1.8-1.8 2.6-.1 2.2-.1zm19.4 42.9l 3.1 2.8 3.5 2 2.4 1.8 1.6 .8 1 1.8 .1 2 .8 3.8 .5 1.7 0 2.7 1 1.7 3 2.6 1.2 1.4 .6 1.6 .2 2.3 .4 1.8 .1 3.3 .9-1.2 .3 3.2-1.8 .2-3.5-.9-1.3-1.1-1.8-1.5-2.1-1.8-1.1-1.1-1.6-2 2.3-1.9 1.4-1.2 .6-1.5-1 1.4-2.7 .3-2.4-.1-1.2-1.6-1.1-1.2 1.9-.6-.9-1.3-1.3-.8 .9-1.3-1.7-.8-1.8-1-.7-1.5 3.6-.2-1.4-.7-1.1-1.1-.5-2.3-1.4-1.4-1.8 .2-.2-1.6 .5-1.6-1.5 0-1.7-1.7-1.6-.1 1-1.9 .2-2 2.1 .3 .8 1.3 .3-1.7-1.3-1.4-1.4 1-1.4-.6-1-1.9 .1-1.8 2.3-.7 2.7 1.5zm251.6-60.2l 0 1.8 .4-1.8 8.2 0 .9 2.1 .7 1.8 .9 2.8 2.1 4.5 .6 1.8-.2 1.5-.7 2.1-1.2 1.5 1.9-1.4 1.5-.1 1.9-.6 5.9-2.8 1.5-.3 2.1 .2 1.8 .7 2 1 2.1 .7 3.2 .5 2.8 .4 2.1 1.4 1.8 1.2 1.4 .7 1.4 .7 1.6 1.4 2.8 3.2 2.1 .7 2.7 .4 4.1 1.2 1.8 .4 2.3 .4 2.2 1.1 1.3 1.2 1.6 .8-.5 3.3 .8-1.8 1.9-1.1 1.6 .1 2.4-.7 1.8-.5 3.1-.2 3.4 0 1.5-.5 1.6 .7 1.6-.3 1.5 .7 1.8 2.4 0 4.8 0 1.6 .7 2.1 1.2 1.1 1.3 2.2 .5 1.8 0 1.6 1.1 3-.1 2-.2 1.8 1.1 1.7 1.6 1.1 1.7 1.7 2.6 2.3-.1 1.8 1.7 .8 1.7 1.1 2.8 .9 2.5 1.7 1.3 1.4 1.1 1.6 .8 1.6-1.4 1.9-.9 2 1.1-1.1 1.2-1.8 1.6-.5 2.5 .5 3.1 2.3 2 1.2 1.2 1.2-1.3-1.7-1.9-1.3-1.2-1.5-.1-2 .4-1.5 .3-1.6 1.4-1 1.4 .9 1.4 1 1.1 1.9 .2-1.7 .6-1.6-2.7-2.4 .3-1.6 .1-1.5 1.2-2.6 .3-1.6-.7-1.7-1-1.5-1.2-.9-.8-1.6-.3-1.7-1.6-1.5-.9-1.9-1-2.4-.9-1.7-1-1.8 .4-1.6-.9-1.3-1.7-1.5-.8-1.4-1.4-1.2-1.1-1.7-.9-1.2 3.9-4.6 2.6-2.4 1.9-2.3 1.3-1.4 .9-1.7 1.9-3.2 .6-1.6 .8-2.9 .7-1.9 .4-1.5-.3-3.3-.5-1.7-.7-2.5 160.2-1.3-1 2.8-1.3 4.2-2.3 1-2.7 2.3-1 2.1-1.5 1.3-1.5 .9-.1 1.8-.9 4.9-.1 1.5-.8 2-.4 2.9-1 1.6-.8 2.8-2.4 1.5-2.6 1.2-2.2 2-3.3 2.9-1.4-.7-2.5 .6-1.6 .3-2.7 .9-1.5 .9-1.4 .6-3 1.9-2.2 .2-2 1.6-2.6 .6-2.4 1.6-2.4 .7-4 2.3-1.6 .2-.7 1.6-1.8 .7-1.1 1.1-.9 1.7-1.1 1.4-.2 5.5 .6 1.9-.3 1.5-4.7 3.2-1.4 1.3-.5 1.6-1.2 1.7-1.4 3-1.1 3.9-.2 2.6-.8 2.1-1.3 1.4-2.2-.3-3.4-.1-5.3 .7 1.7 .5 2.7-.7 3.3 .3 1.5 0 2 .7 .2 1.9 0 1.7-1.6 5-.8 1.4-.8 4.1-1.6 2.4-.8 1.3-.6 2-2.5 2.2-2 .8-.9 1.3-1.2 1.1-2.8 4.5-2.1 1.8-.8 2.1-.5 2.4-.9 2.5-1.9 .9-1 2.3-3.3 1.4 3 .4-.4 1.6-1.8 2.1-2.2 3.3-2.3 1.1-1.3 1.3-1.4 2.1-2.4 4.3-1.5 2.2-1 1.8-1.8 3-.6 1.9-.5 1.9-.5 2.2-2.3 .6-1.6 .5-2.9 .7-2.5 .6-3 .7-2.1 .5-2.3 .6-2.1 1.8-1.4 1.1 1.2 1.5 .8 2.8 1.1 1.3 .7 1.4-1.7 1.9-2.2 1.8-2.5 2-2.2 1.7-1.7 1.4-3.7 1.6-3 1.3-2.2 1-1.8 1.7-2 1.9-1.7 1.6-1.9 1.8-1.9 1.7-2.3 .4-1.8-.6-1.6-.8-1.4-1.5-.4-2.1 .3-2.1 1.7-1.4 .8-1.5 1.5-2 .2-1.5 0-3.6 .4-3.3 .5-2.8-.9-4.3-.8-2.3-.8-2.1-.9-2.4-.8-2.2-.8-2.1-.8-2-.7-2-.6-1.5-.7-1.7-2-.9-1.5-.6-2.6-1-2.1-.9-1.8-.8 .6-2.4-1.6-1.3-2.4 1-1.9-1.6-.5-1.8-.4-1.6-1.8 .1-1.3 1-1.6-.8-1.2-1-.6-1.6-.7-1.6-1.9-.7-1.8-.7-1.8-.8-1.8-.7-1.8-.7-1.8-.8-1.7-.7-1.8-.8-2.3-.9-2.2-.9-2.7-1.1-2.5-1.1-2.3-1-1.6-.6-2.2-1-1.9-.7-1.9 .7-2.2 1.6-1.3 1-1.6 1.1-1.5 .5-2.7 0-1.8 .2-1-1.2-1.9 .4-2.4 .1-1.6-.1-2.2-.6-1.3 1.3-1.4 .7-2.2-.4-1.9-1-1.3-1.2-1.5-.4-1.4 .9-1.4-1.9-2-1.1-2.3-.8-2.2-.1-1.6 1-2 .6-1.3-1-1.8-.5-2.9-.4-1.8-.4-.8-1.5-.9-1.7-.4-1.5-.2-1.7-2.5-1.3 .1 2.1 .1 2.6-2 .1-3.5 .1-3.6 .2-3.5 .1-3.5 0-3.5 .1-3.6 0-3.5 .1-3.5 0-3.6 0-3.5-.1-3.5 0-3.6-.1-3.5 0-3.5-.1-3.5-.1-3.6-.2-3.5-.1-3.5-.2-3.6-.2-3.5-.2-3.5-.2-3.5-.2-3.5-.3-3.6-.3-3.5-.3-3.5-.3-3.5-.3-3.5-.3-3.5-.4-3.5-.4-3.5-.4-3.5-.4-3.5-.4-3.5-.5-3.5-.4-3.5-.5-3.5-.5-3.4-.5-3.5-.6-3.5-.5-3.5-.6-3.4-.6-3.5-.6-3.4-.6-3.5-.7-3.4-.6-3.5-.7-3.4-.7-3.4-.7-3.5-.7-3.4-.8-3.4-.7-3.4-.8-3.4-.8-3.4-.9-3.4-.8-3.4-.8-3.4-.9-3.4-.9-3.3-.9-3.4-.9-3.3-1-3.4-.9-3.3-1-1.6-1.5-1.4 .8 .4-1.7-.5-1.5 2.2-.3 .9-1.2-2.5 0 .6-3.1-1.4 1.3-1.5 .3-2.4-1.8-.9-1.8 .8-1.6 .8 1.6 1.9 .3-1.5-.8-.2-1.6 .7-2.2 1.4-1-.8-1.6 .1 1.6-1.2 1-1.2 1.2-2 .4-1.4-.9-1.1-2.4-.1-1.5-.4-2.6-.3-1.6 1.5-1.8 1.2-1.4 .5-1.9-1.2 1.7-1.5 1.6-3.2-.9 .2-1.9-1.3 1.7-1.6-.9-1.9-.4-2.2-1.2 1.6-.7 1.5-.1-2.2-.8 .4-1.7 0-2.1-3.8-.4-2.1-1.1-.9-1.3-.7-1.6 0-2.5 1.3-1.7 2.4-1.6 3.5 .5 1.8 .3-2-1-2.3-.7-2.3 1.1-1.6-1.1 .5-2.2 2-2.2 .5-2.6 2.2-.6 2.7-.3 1.1 1.8 .3 1.5 .6 1.9-.4-2.3-.9-2.3 0-1.8 2.2-1.3 .8-1.4-1.3 1.3-4.6 2.3-1.5-.1-2.2 1.5-1.6 2.2-1.6 1.6 .4-2.7-.4-2.4 3.1-1 .5-1.7-1.8 .5 1.6-2.9 1.4-1.9-1.6-.9 .5-4.1-.4-1.6-1.1-1.6-1.2-1 .2-2.2 1.8-1.4 .1 1.8 1.8 2.6 1.5 .1 1.3 1 .7 2.3-.4-2.5-1.5-1.2-1.5-.8-.3-2.3 .6-1.4 1.6-.2-2.3-.7-3.1 1.3-1.1 1.9-2.2 .9-1.2 .9-.9-2.6 .1-1.9-1.8-2.2 1.3-2.4 1.6-.9 .8-1.4 2.1 0 1.5-.3-1.9-.7-1.5 0-.9-1.6-.1-2.1 .9-1.3 .9-1.2 2.3-1.4 2.6-2.5zm287.6 84.9l 0 1.5 0 1.7 0 1.9-2.3-.1-2.2-2.8-.6-1.4-.1-1.6 .5-2.2 0-5 0-2.1 .8-3 1.4-1.1 2 2.4 .5 2 0 7.7-1.6 2.8 1.1-1.1zm0 11.2l-1.2 1-2.2 3-1.5 1.6-1.4 2-1.7 1.6-1.7 1.8-1.8 1.9-2 .7 .6 1.7-1.4 1.1-1.9-.9-.8 2-1.9 0 .5 1.6 .5 1.6-.5 1.7-1 2.7-.6 1.6-1.2 3.3-1.6 1.5 .4 1.5-1.8 .7-1.5 .5-1.6-1.7-1.6-.5-3-2.4-.7-3.8 .9-3.1-1.6 2.5 .4-1.9 1.6-1.9 1.6-1.9-1.5 1.2 4.5-7.9 .9-1.2 2-1.9 1.3 1 2.4 .6-1-1.3 2.6-3.4 2.2-1.2-1.6-.3-2.3 1.2-1.5 .3-1.9 1.1-2.2 .7-.7 1.5-1.6 0 .2-1.5 1.3-2.7 .6-2.1-1.6-.8-.8 3.5-1.7 2-1.4 1.6-1.4 2.5-2.2 2.5-2.2-.3 .2-1.5-.9 1.5 .9 1.2-1.2 1.7-2.7 1.8-1.6 .5-1.7 0-1.6-.1-1.9 0-.4-1.6-1-1.3-.6-1.4-1.5 .2-1.5-.5-.3-1.5-1.1-2.3-.8-2-.7-1.5-.7-1.9-.6-1.4-.8-2-.8-1.8-.7-1.8-1.4-.6-1.8-.8-2.1-.3-1 1.4-1.3 .9-1.5 1.3-1.5-.4-.8-1.8-1.6 .1-.4 1.7-.4 1.6-.5 2.4-.9 3.5-.5 2 .4 1.8 .4 1.6-.5 1.5 0 2.6 .5 2.2 0 2.4-.9 2.4-.3 2.1-.5 2-1.5 1.3-2.2 1-.4 3.9-3.4 1.2-3.5 1.1-3.5 1.1-3.5 1.1-3.4 1.1-3.5 1.1-3.5 1-2 .6 2.6-3.2 1.7-1.2 1.8-2.6 1.6-.9 0-2.2 .3-2.3 .5-1.6 .2-2.1 1-1.5 1.8-1.6 1.3-2.7 1.7-1.8 .6-1.7 1.4-1.5 1.7-.9 1.6-1.4 1.3-.9 1.7-1.9 3-3.5 .7-1.4 .6-2.5 .8-1.5 .9-3.7 .9-3.1 .2-2 .9-1.4 1.4-3.7 .9-1.5 1.5-1.9 1.6-2.9 2.2-2.3 1.8-2.5 2.8-2.6 3.1-3.5 2.7-2.3 2.1-1.1 2.4-1.6 5.5-1.4 2.4 .2 3.2 1.1 1.1 1.2-2.5 .6 2.8 .9 .7 1.7 0 1.8-1.8 1.6-.2 2-1.1 1.5-1.6 2.6-1.6 .6-2.6-.1-1.7-.4-.7 1.6-1.8 .8-2.5 2.1 1.8-1.4 2.1 .2 3.1-.2 2.5 1.9 1.5-.5 .6-1.4 2.2-2 2.9 .4-.3 2.3 .6 2.6-.6 2.2-1.1 2.3 2.2-.7 1.7-.4 .3 2.3 1.7 1.9 2 1.8 1.1 1.7 1.4 1 2.7-.9 2.6-.4-.3 2.2 1.7 .1 1.9 .6 1.4-.9 1.5 .2 2.1-.6 1.6-.6 1.8-.3 2.3 .6 1.5-2.3 1.2-2.5 1.5 1.5 2.1 0 1.7-.9 2.2 1.4-.8 2zm0-49.2l-2.7 1.6 .1-1.6 .8-2.2 .6 1.6zm0-1.7l-.6-3.3-.2-2.7zm0-8.8l-1.4-1.4 0-1.7 1.4-.7zm0-4.7l-1.3-.9-.8-4.9-.5-2.4-.7-3.5-.1-1.8-.4-1.5 .6-1.6-.2-2.2-.1-2.8-.5-2 .7-2.2 1.4-2.2 .6-1.6zm-24.9 19.9l-3 1.7-2.7 .4-2 .5-2 .2-4.8-.3-1.6-1.2-2.2-.7-4.9-.2 .8-2 3.8-.8 3.7-.8 1.7-.2 2 0 2.1 .2 4.9 .7 2.9 .4 1.8 1.2zm-.3 37.7l .5-1.6 2-.1 1.6-.1 2.6-.8 1.8-1.1 2.1-1.4 1.9-1 .7 1.6-.7 1.4-1.2 1.6 .8 2.1-1.2 1.5-1.8-.6-1-1.4-.9-1.3-1.2 1.7-2.7 1.7-1.7-.4-1.6-1-2.1 .7-.7-1.6-2.6 0-.4-1.6 .3-2 .9-2.7 .9 1.7-.1 2 2.2 1 .7 1.5zm-155.3-32.5l-2.1 .3-2.8-.6-3.9-.5-1.8-.8 .7-1.7 4-1.6 1.6 0 2.2 1.6 1.3 1.2 .8 1.6zm2.5-44.6l-.5-1.7 0-1.7 1.1 1.7zm-1.2-1.3l-.3 2.7 0 2.4-.6-3.1-1.1 2.8-1.2 1.1 0-2.8-1.4 2.3-1.3 .9 .7-3 .8-1.9 .3-2.1-.3-1.5 .6 2.6-.1 1.6 .8-1.3 0-2.4-.3-1.8 1.3 .8 1.4 .9zm-6.8 2.5l .2-1.9 1.4-1.8-.1 1.7zm-358.2-.7l-1.6 .9-.9-1.7 1.3-1.3 1.2 1zm-1.5 10.4l-1.2-3-1-2.4 .5-1.8 1.3 1.7 1.1 2 .3 2.8zm3.5-20.8l 2.7-1.3-.9 1.4-1.6 .3zm4.3 27l-1.3 3.9-1.3 1.8-.9 1.2-.1-1.9 .4-1.6 .9-1.9-1.5 .7-.5-2.3 .1-1.9 1.1-1.3 1.1-1.6 1.9 1.5zm16.9 51.9l-1.4-1.2-.8-1.5 1.6 .7zm-18.7-7.2l-1.7-2.1 .6-1.4 1.6 .9-.1 1.8zm13.2-2.1l-.4-3 1.2-1.1 .5 1.5-.5 1.9zm-16.3-38.6l-1-1.7-.1-1.7 1.5 1.4zm2.2 15l-.9-2.4 1.5-.5 0 1.6zm1.3-12.2l .3-2 .7-1.7 1.7-.5-1.5 2.7-.9 1.3zm-2-10.6l-.5-1.5 1.1-1.2zm22.8 66.8l-.5-2.4 .7 2zm503.2-19.3l-.9-1.6 1.2-3 .9-1.2-.8 2.5-.4 1.7zm-22.8 2l-.1 1.9-.4-1.5zm-60.7 55.7l-1.8 .5-1.4 .8 1.8-2.2 .8-2.1 .5 2zm-85.6-123.5l-.9-1.4 1 1.2zm16.5 57l-1.7 .1 1.6-2 .3 1.7zm-349.6 26.7l-1.1-1.1-.6-2.2 1.1 2.2zm-7.7-17.7l .4-1.8 .3 1.5zM374.8 470l 1.7-3 .7-2 1.8-.6 .3 1.5 2.7-.2 .7 1.5-.5 2.8zm9.7 0l .5-2.2-.2 2.2zM494.8 372.7l-.9 1.3 1.5-1 1.4 2.7 .1 3.1-2.2 .4-.7-1.6-.9-1.8-2.1-1.8 1.7-.9 1.5-.7zm1-21.5l-1.4-.9 .6-2.2-.3-1.7-.1-1.7-.5-1.7-3.6-2.8-3.3 0-1.6 .4 1.6-.8 2.9-.3 2.1 1.6 1.3 .8 2.6 1.1 .8 2.3-1.2 1.5 .4 3.6zm58.5 46.3l-1 3-2.6 1.2-2.9 .9-.4-1.6 1.3-2 2.6-.2 1.8-1.1 .6-1.6zm-61.5-30.2l .3 1.5 .3 1.5-1.4 1.5-1.6 1.4-1.3-1.3-1.5-.6-2.3-1.3 2.1-.8 .1-3.4-1-3.4 2.1 .2 1 1.6 1.9 2.2zm-12.8-23.2l 2.1-.2 2.3-.6 1.6-.8-3 2.1-2.9 1.6-1.5 1.1-1.5 0-2.4-1.6 2.3 .9 1.6-1.3 .1-1.8zm16.5 18.4l-2.1 .5 2.2-1.4zm42.3 19.2l-2 .7-1-1.4 1.6 .6zm-7.5-15.5l-.6 1.6-.6-1.8zm7.2 22.2l .6-1.6 1-1.6 .9-1.5-1.1-1.7 1.3-1 .6 2.3-1.1 2.7-1.2 1zm-35.3-33.6l 2.1 1 1.6 .1 2 1.4 1.4 3.6-.1 1.7-1.5-.2 .7-2 .1-2.3-1.6-1-1.2-.9-1.5 0-1.6-.8-1.7 .5 .3-1.7zm15.8 22.5l-3.6-.9 1.8 .2zm10.6 4.6l-1.9-1.8-1.9-.1-.4-1.9-1.7-2.2-1.1-1.3 1.9 1.5 2 3.3 1.6 .4zm-8.4-14.8l-1.7 1.2 .4-1.8-2.6-2.2-2.1-1.6 2.9 1.9zm29.8 15.2l 2.5-.2-1.7 .7-2 .4zm3.8 11l-1.4 1 .4-1.5z";

/** China, main landmass first */
const CN_LAND =
  "M330.8 391.7l-.7-.6-1.2-.9-1.7 .4-1.8 .3-1.3-.1-.9-1.1-1 0-1.2-.9-.7-1.1-.8-.2-1.5-.7-1 0-.4-1.7-.1-1.2-.7-.9-.6-.8 .1-1.2 .3-.8 1.3-.8 .3-.8 .4-.8-1.6-1.1-.9-.3-1 .2-1.1 .4-1-.1-.7-.9-1.2-.2-.8 0-1 .6-1.3-.5-.9-.7-1.6-.4-.6-1.2-1.5-1.4-.8-.4-.9 .7-2 1-.9 .4-.9 .7-.1 1-.2 1.2-1.1 1-1.2 0-2.2 1.4-.8-.1-.6-.7-1-.3-1 .5-.4 1-.2 .9-.8 .6-3-2.6-.7 .4-.5 1.4-1.8-1.7-.9 .5-.8 .9-.6 1-.7 .5-.7 .6-.8-.2-.6-.7-.5-.7-1.1-.7-1.3-.6-.9-.4-.9 0-.6 1-.7 1.1-.8 .9-.6 .6-.9 0-1.6-.3-1.1 .6-.8-1.2-1 .3-.5 1.5-.6 .6-.1 1.3 .1 1.2 .3 .8 1 1.2 .5 1.2 0 1.9-.1 .8-.2 1.6 0 .9 .9 .9-.9 .9-1.1-.3-.9-.6-1 0-1.8 .5-.7-1.1 0-1.2-.1-1.5-.6-.6-.1-1.5-1.2-.4-2 .9-1.7 1.6-.8 .4-1.7-.2-1-.2-1.4 .4-.8-.3-.6-.9 .2-1.1-1.3-.5-.4-.7 0-1.6 .2-1-1.4-.7-2.4-.6-2.2-.3-.9 .1-1.1-.3-.2-.8 .3-1 .5-1 1-1.4 .1-1 0-1.1 .5-1.6 .9-1.1 .4-.9-.8-.7-.8-.4-1.3-.1-1.7-.4-2-.8 .2-1.3 .1-.8-.7-1.2 .2-1.6-.4-1.3-1.1-1.2 .3-1.4 1.4-1.4-2.6 .1-.9-.5-1.4-.1-1.6 0-2 .4-2 .8-.8 .6-.8 .3-1.3-.2 .1-.9 1.4-1.5 .2-1.1-.3-1-.5-1.3-.9-.8 .1-1.6 .6-1.6 .9-.5 .8-.5-.3-1.1 .1-.8 .6-1.3 .6-1.1 1 .3 1-.6 .6-.6 .4-.8 .5-1.7 1.6 .1 1.1-1.2 .8-1.2 .9-.4 1.1-.4-.6-1.6-.3-.8 1.1-.7 .1-1.8 .5-1.5 .3-1.7 .1-1.3 0-1 0-1.1-.1-1.9-.3-1.7 .1-2.6-.2-1.7-1.4-1-1 .1-.7 1.1-.7-.7-.3-.8-1-3.5-.1-1-.1-1-.7-.8-.9-1.2-.6-.6-1 0-.7-1.3-.9-.6-1 .6-.8 1.1-.8 1.1-2.1-1.1-.7-.4-1 .3-1.4-.3-1.8-1.2-2.2 .4-.7 .4-.8-.6 .5-.9 .8-1.2 1.9-1.7-.2-.8-.7-1.5-.3-1-.9 .2-1.9 1.2-.3-2 1.5-.8 .7-.5-1-.5-.9-1.6-.9-.8-1.5 .5-1.9 .7-2 1.1-.2 .8-.8 .9-1.4-.1-1.3-.7-1.4-.7-2.3-.5-.3-.9-1.1-.8-1.6 1-1.8 .7-1 .9-.9 .8-1 .1-.5 1.1-.8 .6-1.5 .7-1 .4-3 .1-1.1 .1-1.1 1.5-.5 1-.9 .8-1.7 .9-1.8 .8-.7 .9 .3 .8-1.5 1.1-1.4 .5-1.4-.2-1.2 .1-1.9 .7-1.5-.4-1.1-.3-.8 0 .3-1.9-1.4-.8-1.3-.6-.8-.8-1.3 .4-.8 .5-1.1-.3-2.4-1.2-.9-.2-1.5-.1-1.2-.3 .1-1 0-.8-1.2-.6-1.1-.4-1.2-.3-.9 .1-.8 .3-.8 .7-1 .2-1.2 .4-1.7 1.5-1.4 1.3-1.2 1.2-.8 1.2-.8 .8-.9 .5-.8 1.6-1.1-1.5 0-1.1 1.1-2.6 .4-1.2-.3-1.6-1.7-1.2-.9 .2-1.1 .4-1.6 .3-1.4 0-.4 .8-.8-.2-.9-.3-2.6 .4-1.3-.2-.9-.1-1.7-.3-1.5-.4-1-1.3-.8-.5-.9-.5-.8-.5-.5-.9-.8-.2-1.2 1.4-1.1 .2-.8-.5-.9-.9-.3-.8-1-.1-.2 1-.9 .8-.6-1-.5-1.8-.7-1.1-.7-.8-2.7-.5-1.9-.5-.8-.4 .3-2 .5-.9-.8-.6-2.2 .3-.9-.5-.7-.6-1.8-1.9-.5-.7-.8-.9-.7-.7-.3-1.5-.2-1.4-.2-.8-.7-.5-.7-.5-1.6 .3-1.2 .2-.9-.1-.9-1.6-.8-1.7-.9-1.6-.6-.8-1.4-.3-1.4-1.1-1.7-2.1-1.3-1.6-2.2-1.9-.5-.7-.3-1.6-.3-1.1-1.7-.7-2-.8-2.3 .1-2.1 2.4-.9 .4-1-.9-.3-.9 0-.8-1-.9-1-1.1-.5-.7-.6-.6-1.7-1.1-1.3-.9-.6-.7 .4-.8 0-.9-1-.5-1.2-1.6-1-1.2-1.2-.3-1 0-.6-.7-.8-1-1-2.4-.7-2.1-.9-.4-.6 .9-1.2 0-.9-.2 .4-1.5 .3-1.3 .6-.7-.7-1.6 .2-.8 .5-.8 .3-.8-.4-.8-1.1-2.6-.2-1.1 .2-1.1 0-.9-.1-.9 1.3 0 1 .2 .9 .5 .1 1.1 .5 .8 .6 .8 1.4 0 .8-.8 .9-.1 .7-2.3 0-1.2 .4-1.6-.4-.7 .1-1.3 .2-1.3-.7-1-.5-.8-.5-1.1-.4-.9 .3-1.8 .4-1.8 0-.9 .1-1.5 .4-.8 1.9-.7 .6-.7-.1-1.1-1.3-1.5-.6-1-1.3-.8-1.5-1-.4-2.1-.2-2.1-.2-2.4-.2-1.4 .9-2.2-.8-.5-.9 0-1.1-.6-1.3-.3-1.1-.3-1.2-.8-1.7-1-1.7-1.2-.8-.8-1-1.1-.4-.7 .2-1.3-1.6 .1-1.3 0-.8-.5 0-1.5-.7-.7-.6-.9 .4-.9 1.2-2.6 0-.9 .1-.8-.2-1-.6-1.3-.8-.8-.7-.5-1.1 .1-.2-2-1.7-1.6-.7-.4-1-.1-.8-.4-.6-.6-1.3-.7-.8-.5-.8-1.2 1.9-.6 1.1-.1 .7 .5 1 .5 1.2-.3 .8-.4 .5-1.2-.6-1.1-.5-.7 .4-1.3 .5-.9 .1-1.8 0-1.4-.2-.9 .2-1 .2-.9 1-1.3-.4-1.4-1.6-1.6-1.7-1.3-.8-.2-1.2 .2-.6 .6-1.2-.7-.4-1.8 .1-1.4 .1-.8 1-.4-.1-1.2-.2-.9-.2-1.6 .4-.7 .5-1 .8-.5 1 0 1-.8 .3-1.6 0-1.1 .7-.7 .8-.9 .7-.6 .8-.1 1.3 .2 1.6 0 2.1-1 1.5-.2 .6-1 .8-.6 .9 .9 .9 .2 1.2 .1 2.8-.9 .3 1.4-.3 2.2 1.7 .9 1.3-.5 1.3 .4 1-.4 .2 1 .8-.2 .9-.4 1.2-1.2 .6-.9 .4-.8 .9-.7 1.5-1.5 .8-.3 2.2 .9 .8 .2 2.4 .9 1.2 0 .9-.1 1.1 .3 1.4 .1 2.5-1.7 .5-1 1.7-.6 1.9-.6 3.8-.9 1.4-.4 1.8 0 2.4-.3 .9-.9 3.2 .4 .3-1.1 .3-.8 .4-.7 0-1.5 .1-1.4 .2-1.2 .7-1.1 2.1-.9 1 0-.5-.9-.5-.8 1.3-.8 1.1-.2 .9 .6 .4-1.2 0-.8-.3-1 .5-.7 0-1.7-.1-1.5-.1-2.5-.3-1.9 .1-1.5 .4-1.7 .2-1.3 .5-1.2 .5-.8 .7-.5-.4-1.1-.7-.7-1-.2-1.1-.1-.7-1 .8-.8 1.1-.5 1.4 .1 1.5-.1 .9-.1 1 0 1.1 .2 2.1 .1 2.5-.3 2.3-.2 .8-.2 .4 1.5 .5 .7 .9 .4 1.1-.1 1.2 0 .8 .9 .9 .6 .8-.9 .4-.8 .3-.9-.1-.8-1-.6-.8-.8 .1-.8 .5-.8 1-1.4 1.2-2 .8-1.7 1.7-2.3 1.5-2.4 2.3-3.5 .4-.7 .4-1.2 .8-.6 2.3 1.7 1.3 1.1 1.3 .8 1.4 .6 .8 .1 1.7 .2 1.4 .5 1 .3 .3 1.3 .8 .4 1.4-.5 .8-.4 1.1-.6 1 0 1 0 1-1.2 .8-.6 .3-1-.2-1.8 .4-2.9 .2-1.9 .6-1.5 .8-1.6 .8-1.1 .6-.7 2.4 0 1.6-.1 .9-.2 .8 0 1.7-1.2 .6-.6 .6-1.8 0-.9 .3-.8 1.2-.7 1.3 0 1.3 .3 1.3 .6 .8-.4 1.2-.1 1.1 0-.1 1 .2 .9-.6 .6-.7 .6 .5 1.1 .8 .5 .7 .8-.5 .7-.4 .9 1.2 .7 1.1 .6 .6 .9 .7 .4 .2 .8-.1 1.1 .7 .7 1 .9 .9 .8 1 .9 1.7-.2 1.1 .1 1 1.6 .5 .7 .8 .5 1.1-.6 .6 1.1 .8 1.2 .9 .5 .1 .9 .4 1.1 .1 1.2 0 .9 .4 1.4 .4 1.3 .4 1.2 1.1 .7 .2 .9 .4 1.6-.1 1 .1 1.1-.8 1.9-.5 .7 0 1.7 .2 .9 0 .8-1.1 1.1-.9 .7-.9 1.3-.5 1.5 0 1.4 .3 1.2 .6 1.3 0 .8 1.5 0 1.2 1 .7 .4 1 0 1.1 .7 1.2 .3 .9 .1 1.4 .2 1.1 .5 2 .5 1.3 .2 1.7-.1 1 .3 2.9 .7 1.8 .7 1 .6 .7 .9 .8 1.3 .7 .6 1.9 .5 1.2 1.6 1 .7 1.6 1.5 1.2 .7 1.4 .6 2.5 0-.1 .9-.3 1 0 .8 1.1 .7 .7 1.1 .7 2.7 1 3.3 .1 1.3 .3 .8 1.3 1.3 .7 1 1 1.1 .3 .9 0 1.2 2.2 .2 1.8-.1 3.1-.1 4.3 .9 4.4 .9 3.9 .7 1.9 .3 4.3 .8 2.5-.6 1.9-.5 .9 .1 3.6 .8 2.1 .3 2.7 .5 1.9 .2 1.5 .1 1.4 .4 1.8 2.4 .8 .9 1.5 .7 3.5 .8 2 .4 2.3 .6 1.5 .8 1.7 .9 2.2 1.2 2.4-.5 2.7-.6 1.6-.4 0 2.5 2.4 .2 1.8 .4 1.1-.7 .7-.9 1-.4 1.7-1 2.9-1.7 3.8-1.7 1.7-.9 1.4-.7 1.8-.5 1.6-.2 1.6-.4 3.8-.8 2.7-.4 .9-.3 1.4 0 1.8 0 1.2 .1 1.5-.2 2.2-.3 1.7-.1 .9-.2 1.2-.7 .9-.6 1.3-.7 1.6-.7 1.1-.7 .7-.4 .9-.4 .5-.8 .4-.7 .8-1.1 .6-1 1-1.5 .5-.7 .8-1.1 1.4-.7 2.1-1.1 .8-.3 .7-.9 .5-.7 1.3-.8 .4-.8-.6-1.4-1.8-1.7-.8-.7-.7-.9-.4-.9-.8-1 .5-1.7 .4-1.9 .4-1.8 .4-.9 .5-.8 1-1.2 1.1-.3 2.1 0 1 0 .7 .4 .9 1 1 .3 2.8 .6 1.2 0 .9 0 1.3 .1 1 .1 1.3-1 .9-.9 1.1-.7 1-1.4 .8-.8 .9-1.1 .5-.9 .1-1.1 .9-.6 .8-.2 1.5 .3 1.9-.4 2.1-.6 .8-.4 1.1-.3 .7-1 1-1.2 .7-.7 1.2-.9 0-1.2 .1-1.4 .5-1.6 .6-.8 .4-.7 .3-.9 .9-.5 .6-.8 1.6 0 1.3-.2 .9-.1 .5-1 .1-1.2 1.1-.8 .7 .4 1 .2 1.1-1.4 1.1-.7 1.8-.9 2.1 0 1.1-.2 .4-.7 1.3-.1 .7 .4 1.1 .4 1.4 0 1-.3 1.2 0 .9-.4 .8-.7-.1-1.3-.1-.8-1.1-1.2-.5-1.2-1.5-1.3-2-1.5-.7-.4-.6-.6-1-.6-.6-1-1-.4-1.6-.4-.7-.6-1.2-1.2-2.5-.2-.8-.2-.8 .2-1.5 .5-1 1.2-.7 1.3-.6 .9-.5 .8-1.5-.5-1.1-.6-.9-.2-1.6-.2-.8 .2-1 .5-1 .1-1.1 0-1.1 .9-.5 1-.7 .4-.7-.5-.9-.6-.8-.8-.6-.7-.6-2.1 .8-.7 1-.9-.1-1.1-.2-1.2 0-1.4 .8-1.4 .3-1.1 .3-1.9 .3-1.2 .3-1.5 .8-2.9 .8-3.3 .4-1.7 1.7 .8 1 .3 1.8 .5 1.7-.1 1.8 .6 .9 .1 2.3-2.4 1.6-2.1 2-1.7 1.6-.5 1.1-.6 .7-.7 .2-1.1-.1-1.4-.5-.8-.8-.1 .2-1.3 0-.9 .3-.9 .5-.9 .2-.9-.1-1 .3-1 .5-1.1 .3-.9-.1-.8 .2-1.1 .7-1.9 .2-2.1 .9-1.6 1.6-1.8 .8-1.6 .2-1.5-.3-1.2-.8-.9-.4-1.1 .1-1.1-.5-.8-1-.3-1.1 0-1.3 .6-.8-.2-.3-.9 .1-.9 .7-.7 1.1-1.7 1.4-2.7 1.5-1.6 2.8-1 2.1-1.2 2.1-1.2 1.5-.8 1.3 .1 1.5-.5 1.3-.6 1.1-.9 1-.3 .9 .1 .9-.2 1.2-.1 2 .7 1.2 .3 1 0 .7 .6 .8 .3 1.2-.1 1.4 .6 .8-1 1.8-.1 1.6 .6 .9 .2 1.1 .2 .2 .8 .8 .3 1.4 .7 .9 .5 .1 1 .4 .8 .9 .1 .8 .9 .7 .4 .5 1 .7 .9 .7 .8 .4 1 .7 1.1 1.4 1.3 .6 .8 .2 1.1 .9 .5 .5 1 .6 .8 .4 1.2 .7 .9 1.4 1.8 1.8 1.4 1.1 1.1 .6 .9 .2 .8 .1 1.1 .6 1.1 2.2 1 0 1.7 .2 1.1 .4 1.1 .6 .7 .8 .3 .8 .8 .9 .3 1.5 .2 1.7-.4 1.9-1 1.2-.4 .8 .5 .5 .8 .9-.1 1.2 .5 .8-.3 1 0 .7-.7 1 .6 1.1 .2 1.1 .6 2.6 1.9 1.5 .5 1.2 0 1.4-.4 .8 .8 0 1.1 .2 .9 1.2 1 .8 .4 .8 .9 .2 .9-.1 1.6 .6 1.2 1.2 .7 .8 .7 .4 .9 .8 .6 .9-.3 1.2-.9 1.1-.2 .8 .2 1.7-.5 2.4-1.3 1.6-.7 .8-.1 .4-.8 0-1.5 .2-.8 1.1-.8 .7-1.3 .7-.7 1.1-.4 1.2-.4 .6-.6 .4-1.1 .9-1.1 2.1-1.9 .9-.4 .9-.2 .9 .1 1 .4 .5 1.1-.2 .9 0 .8 1.3 1.4 .6 .6 .8 .8 0 1.2-.3 1.3-.4 1.1-.7 .4-.6 1-.4 1.1 .7 1.1 .1 1.5 0 1.1 .2 1.1 .5 1.9 0 1.3-.2 1.5 .4 .7 .4 1 .2 1-.5 1 .2 1.4 0 1.4-.5 .9-.1 1.1 .1 1.2 .4 1.1-.8 .9-.6 1 .1 2.1 .3 1.2 .5 .9-.5 .9-.4 .7-.9-.1-.9 0-1.5 0-1.5 .1-1.6 0-.9 0-1.3-.1-.7-.5-.5 1.3-.5 1.4-.5 1.7-1.4 1.4-1.3 .7-.5 1 .5 1 .8 .9 1.2 1.9 2.5 4.1-.1 .8 .8 3.4 .5 1.5 .5 .8 .7 .5 .2 1.1 0 .9 .2 1.4-.3 1 .2 1.3-.3 1-1 .5-1.1 .7-1 .6-.6 .6-.3 1.1 .9 0 .9 1-1.1 .2-.9-.3-.7-.5-1-1.9-1-.3-.7-.5-.8 .3-.9 .4 .1 .8-.1 1.5 .4 1.9 .2 1.5-.6 .6-.7 .9-.9-.3-.8 .5-.5 1.3 .2 1.1-.7 1.1-.7 1.1-.9 .7-1.6 .6-1.6 .6-1 .1-1.2 .5-.8 .5 .2 1 .6 .6 .6 .7 .6 .6 .8 .3 .6 1-.4 1.7-.5 .7-1.1-.5-.8 .1-1.8 .7-.9 .1-1.4 0-1.3 0-.8 0-.6-.7-.8-.7-.6-.6-1-.2-.7 1-.7 .5-.6 .8-.1 1.7 .1 1.2-.6 1-.4 1.3-.4 1.1-.7 .9-.3 1.3-.5 1-.9 .4-.7 .4-.7 .5-.2 .8-.7 .6-.8 1.2-.8 .4-1 .8-.8 .8-.4 1-.9 .3-.8 1.1-.3 .8-1.6 2-.6 1.1 .1 1.2-.6 1-1.1 1.3-2.9 .9-1.1-.5-.3 1.2-.8 .4-1.1 .3-.9 1.1-1.6 .5-.5 .7-1 .5-3.7 3.5-.7 1.3-.7 1.5-.5 .8-.9 .9-.9 .7-1.2 .1 .2 1.2-1.2 1-1.6 .6-.6 .6-1.1-.4-.4-1.1 .7-.5 3.8-2.6-.7-1.2 .9-1.7-2.2 .1-1.4 .3-.6-.8-.5-1 1-1.1 .9-.3-.6-1.3 .2-1.1 2.1-1.7 .4-1.2 .7-1.1 1.3-2.9 .3-1.7-1-1-.5-.9-2.8-1.3-.5-1.4-.3 1.2-1.3 .6-3.7 .1-.7 .8-.5 1.2-.5 .8-.6 .6-.4 .8-1.7 4.5-.9 .5-4 3.2-2 1.4-1.5 2-.4 1.1-.3 1.2 0 1.8-1.2 2.4-1.1 .8-1.3 .3-1.1 0-1.3 .9-1.4 .8-1.5-1.2-1-.3-1.5 .7-.6 .7-1 3.5-.2 1.9 1.3 2.9 1.2 1.1 2.4 1.1 4.9 .3 1-.6 1.1-.2 1.4 .8 1.1 1.4 .2 1.1 .7 1.1-.7 .9-.1 1.7 .3 1.8 1.7 1.3 1.7 .4 1.4-.1 2.7-.8 1-1.3-.3-1.1 2.2-2.1 1.1-1.7-.4-.7 3.8-2.4 2.9 .8 1.7 1.1 1.6-.1 1.2 .6 1.3 .3 1.5-.2 1.4-.1 .6-1.2 1.1 .7 1.6 .2 1.4-.3 .9-.4 0 1.3 .5 1.5-.6 .6-.4 .9 .8 .7-.4 1.1-.8 1.1-1 0-.5-.8-1.4-.2-1.1 .3-2 1.8-2.1 1.6-2.2 1.3-.7 .8-1.6 0-.7 .4 .9 .7 .3 1-1.1 .1-.6 1.4 .4 2-1.4 .9-1 .9-.7-.6 0-.9-1.5 .1-.5 .7 .9 1.4 1 .2-.6 .7-1.3 1.1-.4 1.5-.6 .6-.7 1-.8 .5-.8 1.5-.5 1.4-.8 .8-.3 2.3-1.1 1.3-.2 1.9 .5 1.1 1.4-.2 .8 .3 1.7 1.2 1.8 .7 1.9 .2 2.4 1.1 .7 .4 .7 1.1 1.6 3.3 1 1.6 .2 .8 1.3 1.5 1.6 2.7 1.7 2.3 .6 1.9-.3 1 .2 1.1 1.5 .9 3.1 .7 1.1 .7 .4 1.9 1 .8 1.9 .5 .8 .5 1 .9 .3 .9 .4 1.3-1 .2-.8 0-3.4-1.1-.8 .1-1.1 .5-1.7 0-2.1-1.5-1.3-.4-1.4 0-2.9 2.1-.8 0-.6 .6 1.6 .1 1.4-.8 1.3-1 2.1 0 .5 .7 .5 1.1 1.6 .5 1.1 .1 1.6 .8 1.7 1.4 3.3 1.3 1.5 1.5 .6 1.1 .7 1.6-.9 .7-.9 .2-1.4 .6-.9 .7-.9 1.2-2.7 2.2-.4 1.1-.3 .9-.6 .6-2-.1-1.7 .4-1.8 1.5 1.1 .2 1.3-.8 1.6 1.7 2.6-.8 2.2-2.1 1-.2 .8 .1 1 .5 2.9 2.3 1.3 .1 1.4 .4 1.4 0-1.6 1.4-1.8 2.6-.9 .7-.6 .8 1.8-.7 1.1-1.3 1.1-.2 .5 1.3 .2 4.1-1.4-.8-.8-.2-1.7 .5-.7 1.4 .8 0 1.6 .9-.1 1.2-1 0 1.3 .7-.1 1-1 .8-.3 .9 .8 1.2 1 1.6 .2 .9-1.1-.2-1.3 1.3-.8 .3-.8-1.3-1.1 .8-.4 1.6-.5 1.5-1.4 .6 .3 .8-1.1 2.4 0 1.3-.7 .8 .6 1-.1 .8-.5 1.2-.6 .8-.7 1.3-.9 .9-1.1 2.6-.2 1.3 0 1.2-1 1.2-.9-.2-.2-.8-.8-1.2-.9 1-1.4-.5 .6 1.2 1.1 .6 .7 .6 .6 1 .6 .9-.7 .9-.9 .9-1.1 1.4-1 1-.9 .2-1.5-.4-1 0 1.5 1.5 .8 .1 .8-.2 .8-.7 1.2-.2 .4 1-.2 1.1-.4 1.5 0 1.3 1.1 1.6-.2 .8-1-.3-.9-.5-.8 .3-.8-.1-.8 .3 0 1.1 .8 .5 .6 .7-2.7 .5-1 1.3 .6 1.3-.3 1-.9 .3-1.1 .9 0 .8-.2 1.9-.9 .5-1.6 0-1.1 .6-1.1-.5-1.1 .1-.7 .9 .1 .9-.8 .2-.9 .1 .4 .9 1.6-.1 .5 1.5-1.4 1.8-.6 1.2-1 .1-.6 .9-.3 1.3-1.7 .1 0 .8-.2 1.8-.8-.1-.2-.8-1 .9-.8 .7-1.2-.2-1.3-.1-.3 2.3-1 .9-1.3 .5 .8 .8-1.1 .8-.4 2.5-.5 .8-1.3 .2-1-.4-.4 .8-1.5 .6-2.1 1.2-1-.1-1.2-.2-.9 .4-.5 1.3-1.2 .1-1.1-.5-1-.4-1.1 .6-.7 .9-1 .4-.6 .8-1.1 0-.5-1.2-1.2 .6-.4 .9 .2 1-1.5-.4-.9 0-.7 .6-.8-.2-1 .3-.8 .5-.9-.1-1.2-.7-.9-1.4-1-.7-.8-1.8-.2-1.2-.8-.2-.7 .6 .1 1.3-1.2 .4 1.2 1.3 .6 1.1 .8 1 .2 2.2 .3 1.1-.2 .9-.7 .4-1.2 .5-1 .9-1.2 .3-.7-1.5-.8 1.1-.1 2.1-.8 .7-1.1-.6-.8 .6-.7 .5-.7 1-1-.4-.9-.6 .1-.9-.8-.2 .5 2-.9 .8-1.2-.2-.8-.4-1-.3-.9 0-.1 .8-.6 .7-1 .1-.6 .8-1.1 1.1-2.2 .5-.8 .6-1.1 0-.8 .2-.9-.3-.6 1-1.2 .5-1.2 .2-1.2 1.3-.9 .7-1.1 0-.4-1.1-.3 .9-.2 .9-1.9 1.6-.3 1.1 .3 .9 2 .2 .1 .9-.6 1 2.3 1.6-.3 1-.3 .8-1.1 .8-2.4 .5-2-.2-.6-.8 1-.5-.4-.8-1-.3-.8-1.2 .2-1-.5-.8-.9-1 .1-2-.3-.9 .8-1.2 .1-1.2 1.5-.5 .1-1.2-1.1 0-.8-.8-.8 .4-1-1.6-.8-.2 .3 1.8-1.1 .7-1 .4-1.3 .1-.8 .3-.6-.7 0-1.2-.8-.3-1.1 .1-.8-.1-.8 .1-1.1-1-.9-1 0-1-1.3 .1 .1 .8 .2 1 .3 .8-.8 .7-.7-.8-.8 .7-.6 .8-1.1 0-.8 .4zm104.8-43.9l-.9 .7-.1-1.1 .8 .2zm24.7-85.4l-.8 .4-2.6-.5-1.9-.7-1.3-1.1 1-.6 1.2 .2 .4 .7 .9 .4 2.4 .6zm7.1 16.5l-1.4-.2-1.3 .1-.7-1.3 1.3-.3 1.8 .5zm-.6 3.4l-.9-.3 .8 .1zm-15.9 52l-.7 .7-.6-.9-.2-1.1 .8-.8 .7 .6-.2 1zm-94 60.7l 1.4 0-.1 1.3-.9-.4-.9 .2-.8-.3zm103.9-92.9l-.8 .4-.5-.8 .6-.9 .6 .6zm-71.6 70.7l-.9-.2-.7-.7 1.3 .4zm-7 14.4l-.7-.7 .3-.8 .8-.4-.4 .8zm-1.6-.3l-1 .3 1-1.1zm-17.6 20.1l .9 1.2 .4 1.3 .2 1.2-1.1 .9-.9 .4-1.8 3.1-.4 1-.4 .9-.4 1.8-.3 1.9-.8 1.3-1.2 .4-1.4 1.2-1.1 .8-.3 1-2.2 .4-.6 .6-.6 1-1.2 .5-.8 .1-1.3-.6-2.4-.4-1.7-.4-1.2-.5-2.5-1.2-.4-2.4-.4-1.3-.1-4.5 .5-.8 1-1 1.2-.8 1.7-1.6 1.2-.7 1-1.1-1.1 0 .5-.9 .9-.7 1.2 .1 1-.2 .7-.8 .8-.2 2.7 .1 1.9-.5 .9-.7 1.9 0 .6 .7 0-1 2.1 .8-.1-1.1 .7-.7 1.1 .8 .7 .4z";
/** Neighbouring countries around China */
const CN_NEIGHBORS =
  "M328 470l .1-2.7-.5-1.8 1.2-1.6 .7-1.6-1-1.5-2.6-1.8-1.2-1.3-.8-1.3 2.1-1.4-.1-1.7-1.5-.7-1.7-1.5-1.6-.8-.9-1.8-1.7 .7-1.2-1.6-.7-2.4-.4-1.5-1.9-2.1-3.7-3-1.1-1.2-1.4-1.3-1.7-2.1-.5-1.7-1.5-1.9-2-.9-1.2-1.1-.9-1.2 .6-1.9-1.6-1.3-3.1-.8-2.2-1.4-4.5-2.9-2.1-.8 1.3-1.8 .2-1.6 .8-1.3 4.6 .7 2.1-1.6 .8-1.7 1.2-1.3-.5-1.7-2-.4-.9-1.9-2.5-.5 1-1.2 1.1-1.4-1.4-.9-1.2-1-1.6-1.1-1.6-.3-1.8 1-1.8 1.6-1.7-.2-3.7-1.2-3.5-4.1-.2-1.5 .4-1.9 .6-1.4-1.2-1.2-1.6 .8-.9-2.2-1.3-1.2-2-2.5-1.3-1.2 0-1.5 1.4-1.5 1-1.8 2.1 .1 2.4 1.3 1.1 1.4 1.5-.4 1.3-1.5 1.2-1.5 1.8 1.9 1-1.5 3.7 2.2 1-1.5 1.4-1.5 1.6 1 2.4-1.1 1.8-.2 1.3-2.2 1-1.7 2.9-1.4 1.7-.3 1.5 1.4 2.2 1.6 1.6 1.2 1.6-.6 1.6 0 1.1 1.1 2.1-.3 1.9 .1 1.6 1.1-.7 1.6-1.3 .8-.4 2 1.1 1.2 .3 1.7 0 1.8 2.3 .2 1.4 .6 1.9 2 1.9 1.1 3.1-.2 1.7-.4 1.2 .9-2.1 1.9-1.9 .8-1.6 1.7-.2 1.6-2 1.3-1.5-.5-1.5 .5-1.7-.5 .2 2.2-1.9 3.2 .2 1.6-1.8 2.1-2.5 2.5-2 .7-1.7 4-.3 2.3-.7 2.9-1 1.8 1.2 2.1 .9 1.5 .9 1.6 2 2 1.9 1.1 1.9 1.8 1 1.2-.1 2.5 2.9 3.9 2.1 1.6 2.2 1.8 .8 1.8 1.9 1.1 2.2 1.6 2 1.6 1.3 1.9 1.7-.3 2 1.9 1.3 1.4 1.4 1.7 2.1 3.2 1.1 1.1 1.7 1.1 1 2.1 .5 2 1 2.2 .8 2.8zm-1-74.8l-1.6 1.4-.1-1.6zm-6 5.5l-1.3-.8 1.6 0zM-30 72l 2 1.2 2.3 .4 1.9-.2 1.2 1.2 .4 2.2 .8 2 .6 2.4 .1 1.9 0 2.5 1.9-.2-.4 2.3-.9 1.6-.7 1.4-1 1.6-1.1 2.4 .9 1.6 2.2 1.1-.9 2.9-.3 1.5-.7 3.1-.3 2 2.4 1.4 1.5 .5 2.4 .8 1.6 .6 1.6 .6 .3 1.8-.9 2.2 .2 1.8 1.5 2 1.6 .1 .5-1.9 1.3-1.2 2.2-1.1 2.1-.9 1.6-1.4 1.9-.1 2.1-.9 2.1-.1 1.5 0 2.9-1.3 2-.9 1.5 .8 1.2-.9 2.1-.2 1.5 .5-1.5 1.6-1.6 0-1.5 1-1.6 .3-1.3 .9-2.7 .8 1.2 2 1.9 .6 .2 2.6 1.2 1.3 1.8 1.4 1.4 .6 1-2.3 1.5 .3 .6-1.5 .9 1.3 .3 1.5 .3 1.7 1.5 .7-.4 1.7 1.5 .3 1.4 2.5 1.6 .8 2.3 1.3-3.6 .9-1.8 .9-1.4-1.1-.7 1.6-1.5-.9-1.9 .7-1.3 .8-2 .4-1.1-1.1-.9-1.2-2.3-.8-1.7-.2-2.1-.4-.4-1.7-1.1-1.1 2.2-1.4 1.6-.7 0-1.6 .1-1.5-.6-1.6-1.4 .8-1.9 .5-3.4 .4-1.8-1.8-1.7-.1-.9 1.3-.8 3-.8 1.3-2.4-1.3-2.6-.5 2 1.4-1.5 .7 .1 1.6-1.7 .1-1.8 2-1.4 .7-1.6-.9-2.5-1.6-1.4-.9-1.6 .1-1.4 .6-1.6 2.2 1.7 1.9-.1 1.7 1.5 1 1.7 1-1.7 2.9-.6 2.3 .6 2.5 .3 1.7-1.1 1.3-1.4 .8-2.2 1.7-1.9 1.2-.9 1.2zm37.6 63.2l-1.6-.6 .3-1.7 2.1 .6-.7 1.6zM226 470l-1.2-1.8-.9-1.3-.4-1.9-.2-1.9 1.2-1.4 1.9-.8 1.2-2.3 .1-2.3 .3-1.9 2.8-2.6 .8-1.3-2.2-.2-1-2.4-.7-1.4-.5-2.9-2.3-2.9-2.1-2.7-1.4-1.9-1.4-1.7-.9-1.4 .4-1.5-.8-2.7-.6-1.5-1.6-.8-.7-1.5 1.5 0 1.7-.6 .6-4.2 1.2-2.1-.1-1.6 .4-2.2 1.1-1.4 1.1-1.7 2.4 .8 1.5 .1 4.2-.8 1.7 .1 1.2-3 1.3-.8 1.6 .4 1.8-.3 .5-1.6 1.6-.6 1.5-.2 1.3-.9 2.5 1.3 1.5-.6 1.8 1.6 1.1 1.2-.3 1.5-1.3 2.7 1.2 2.3 2.5 .5 1.8-.9 2.7 .3 .4 2.9 .9 2.7-.7 3.3-.7 2-1.1 1.5 .8 2.2 0 1.6-1.6 3.9-1.1 2.4 1.5 .8 2.8-1.2 1.3-1 1.6-1.1 1.5-.8 .9-1.6 1.9-.5 1.8-1.5 1.4 .7 1.3 1.2 2.2 .9 .7 1.5 2.1-1.2 2-.5 1.1-1.7 1.2-1.3 1-1.7 2.2-.1 1.5 .4 1.8 .7 1.7 0 1.2 1.1 1.6 2.6 1.4 1.9 1.2 1.3 1.2 1 2.2 1.7 .9 1.8-.6 2.5-.2 2.1 .1 2.7 .8 2 1.5 1.4 1.1 2 3.2 1.4 .5 1.6 1 1.2 1.8 .9-.1 2.4-1.1 1.4-.2 2.7 .6 2.1-.4 3.1zM-30 151.3l .9-1.2 1.9-1.2 2.2-1.7 1.4-.8 1.1-1.3-.3-1.7-.6-2.5 .6-2.3 1.7-2-1-1.8-1.6-.5-.2-1.7-1.8-1.8 1.4-2.9 1.4-.6 1.6-.1 1.4 .9 1.2 .9 1.7 1 1.7 .4 1.6-1.6 1.4-.7 1.2-1 1.2-.9-1.9-1.5 2.9-.1 2 1.3 1.2-1.3 .2-2.9 1.5-1.4 1.7 .1 .7 1.4 3.3 .1 2.8-.4 1.1-1.3 1.2 1.9-.1 1.5 .1 1.6-1.7 .7-1.8 .7 .7 1.8 .1 1.5 2.4 .6-1.7 .7-1.4 1.1-1.2-1.1-1.2-1.1-1.3-1.4-2.5-.8-2.1-.1-1 1.5-1.3-.8-1.1 1.4-.4 1.9-.5 1.6 2.6 .4 2.8 1.3 1.5 .5 2.1 .6 1.7 .8 .3 2 2.2 .9 1.3-.8 2 0 1.4 .7 .9 1.7-.2 1.7 2.4 .3 .9 1.4 2-.2 1.8 .2 2.5 1 1.9 .7 2 0 2.2 .2-.2 1.9-.2 2.3 .5 1.5-1.2 1-.2 2.2 .4 1.8 1.8 .1 2 0 1.7 1.3 1.6 1.6-.6 2.7-.4 1.9 .2 2.3-.1 1.8-1 1.8 1.2 2.2-1.3 1.6-1.5-.4-1.1-1.7-1.8-.6-1.5-.7-1.9 .5-3.1 .1 .4-1.7-1.7-1.8-2.6 0-3.1 .6-1.5 .7-1.4 1.3-2.7-.4-2 .3-2.3 .9-1.5 .4-1.6-1.1 .1-3.5 .8-2.9 .9-1.7 .8-1.8 1.1-2 .6-1.5-1.5-.2 .6-3.1-.1-1.7-1.2-1.8-1.3-1-2.6 .5-1.4 1.3-1.3 1-2 .9-.6 2-1.3 1.8-1.7-.5-1.2-1-1.6-.4-2.2 .5-.7 2.2-1.2 1.3-1.4-.7-.6-1.6-.9-1.2-1.8 .1-1.8 .4-1.5 0-1.6 .9-1.8 .1zm33.3-16.9l-1.5-.6 1.5 .4zM467.6 364.4l-.8 2.9 .2 2.7-.1 2.5-1.8-.9-1.3-3-1.5-1.3-1.9-.9-1.1-1.8-1.2-2.7-.9-1.3 .1-2.4-.3-2.6 .1-2.1 3.6-9.5 1-2.1 1.2-2.2 1.1-2.7 3.1-2 1.3-1.6 1.9 .8 1.8 .5 1 1.4-.8 1.9 .4 2-.4 4.2-.7 1.9-.1 3.2-.3 2.3-.1 2.8-.4 3-.7 2.5-1.1 2.4zM488.5 181.8l-.1-1.6 1.2-2.6 .8-1.8 1.2-1 3.1-.9 1.7-.6 1.5-.2 1.6-.8 .9-2.5 3.9 3 2.9 2.7 2.4 1.9 3.7 3.8 1.3 2.2 .5 1.5 1 1.9 .6 3.1 0 1.8 .6 2 .9 1.4 1.2 3.5 0 2.2-.2 2.1-.6 2-1.8 1.5-1.7 .5-2.5 .6-.1 2.1-1.5 .6-1.6 .2-2.1 .2-1.8 .9 1.1 1.4-.7 1.4-1.4-1.5-.9 1.4 1.1 1.1-.5 1.7-2-.1 .5-1.5-2 1.2-.7 2.2-1.5-.5-1 1.5-1.4-.7-1.6-.8-.6-1.4 2.1-.2 .2-1.6-1.5 .4-1.5-2.3-.1-2 .2-2.9 1.1-1.6-.5-1.6 .9-2.1-.9-1.5-1.8-1.4-.4-1.9-.4-1.6-1.1-2.3-2.2 .7-.7-2.1 1-1.2 1.8-1.2 2 .3 1.1 1.2 .6-1.5-2.1-1.4-.5-2.2-1.1-1.1-.8-1.5-1.3-1.6zm27 28.6l-2 .3 .7-2.5zm-6 1.5l-1.3 1.2-1-1.4 1.8-.5zm-15.3 9.1l-.5-1.8 1.5 .1zm-6.6-38.4l .3 1.5-1.7-1.6zm10.4 51.1l-1.5-.3 1-2.3 3-1.8 2-.1 .2 2-1.3 1.1zM.4-30l-1.8 .9-1.5 .3-1.6-.5-1.7 .3-1.8 .3 .9 1.8 0 1.8 .7 1.6 1.5 2 1.7 2.3 .5 1.8-1.4 1.8-1.2 1.3-1.2 1.1-1.5 .3-2.2-.2-2.1-.7-1.2-.9-.8-1.7-.7-1.4-1.6 1.1-1.8 1-1.6-.2 .3-1.6-1.5-1.3-1.4-1.4-.2-2.6-.5-3.1-1.8-1.1-1.8-.8-1.4 .8-1.5-.4-.2-2.6zm487.8 0l-1.1 1.1-.8 2.4 1 2.3 4.3 .1 2.2-1.3 2-.8 1.8-.1 .7 2.3 1.2 3.2 .4 1.5 .9 1.2 1.6-1.2 .5-2.5-1.5-.7 .9-2.3 1.7-.8-.2 1.8 1.6 1.6 .7 3.1-.8 1.3 2.9-.4 2.3-3.1-.2-2.3 1.6 .5-.2 1.9-.2 2 1.3-1.2 0-2.2-1.2-3.3-1-1.8 2.3-1 2.3-1.3 4.9 0 2.4 2 3.2 1.3 2.4 .1 2.2 1 1.9 1-.3 2.5-2.2 0 2.3 1.4 2.5 2.1 .4 2.6 2.1 1.1 1.5 2.1 .7 1.4-.4 2.8-.7 1.7 .6 2.4 0 2.4 .9 1.9 .4 3.1 1.1 2.8 2.6 4.1 .7 2.6 1.1 1.4 1 1.7 .8 3.1 .4 2 .7 1.8 .4 2.7 1 2.8-.1 2.6-.9 2.3-.5 2.9-.6 1.4-.1 3.3 .1 3.2-1.3 4.7 .2 2.1 0 1.9 .6 2.3-.3 3.8-.8 4.5-1.1 4.1-.9 3.5-1.5 3.4-.6 2.7-.3 2.1-.9 2.3 0 2.2-1.5 2.1-.8 5.3 .2 1.7-1.1 2.2-.2 2.1-1.3 1.7-1.1 2.1-3.1 4.2-.7 1.5-1.9 2.1-2.7 1.8-1.9 1.1-1.8-.2-1.5-.5-1.9 .2-1.3 .8-1.1-4-1.9 2.1-.8-1.7-1.5 .8-1.3 3.6-.3 2.2-.7 1.7-1.5 1.2-2.2 .3 1.1 1.5-.1 2.4-1.9-1.2-.4-1.7-1.5-.4 .9-1.7 1.6-1 1.5-.8 .1-1.9 .1-2.8-.2-2-1.2-1.3-.5-1.5-.8-3.4-2.4-4.9-.8-1.3-1.2-1.5-.3-1.6 1.4-.8 1.4-1.3 .6-1.4 .1-1.5 .7-1.5 1.6 .2 1.6 0 1.6 0 1.5-.1 1.5 0 1.8 .1 .9-1.6-.8-2.1-.1-2.1 .9-1.3 .1-1.7-.2-2 .7-1.9-.4-1.5 .7-1.6-.6-2-.2-2.2-.5-2.9-.2-2.5-.1-1.5-.5-1.8 .8-1.4 1.1-1.5 .2-2.1-1.3-1.8-1.3-1.4 .2-1.7-1.5-1.5-1.8 .1-3 2.3-1.3 2.2-1.8 1-1.8 1.1-1.3 2-.7 2.4-1.2 .9-1.6 .7-2.4 1.3-1.7 .5-1.9 0-1.2 .9-1.7-.3-1.2-1.6-1.8-1.9 .1-1.6-.7-1.4-1.9-1.6-.6-2.2-2.2-.4-2.7-.5-2.6-1.9-1.7-.6-1.5-.8-1.7 .7-2-.2-1.4-.7-2-.1-1.9 1-1.7 .4-1.5-.2-1.7-1.1-1.4-1-.6-2.2 0-1.7-1.6-.6-.9-1.3-.6-2.1-1.7-2-1.8-1.4-1.1-1.1-1-1.6-.7-1.6-.8-1.4-1.1-1.6-2-2.1-1.1-2.1-1-1.6-1.6-1.5-1.7-1-.4-1.6-1.7-1.4-1.5-.3-1-1.2-2.8-.6-1.8 .1-2.2 .4-2-.2-1.3-.9-1.6 0-2-.7-1.7 .2-2.3 .3-2.4 1.5-1.5 .5-2.8 .7-2.1 1.2-2.1 1.2-2.8 1-1.5 1.6-1.4 2.7-1.1 1.7-.8 1.6 1.1 1.1 2.4-.6 1.5 1.1 .3 2.2 1.1 2.1-.2 1.5-.8 1.6-1.6 1.8-.9 1.6-.2 2.1-.7 1.9-.1 1.9-.8 2-.2 2-.7 1.8-.3 1.8 .6 1.4 .6 2.2-.9 1.8-2.7 1.1-2 1.7-1.6 2.1-1.9 2.3-3.1-.6-1.7 .1-1.8-.5-2.7-1.1-2.7-1.3-1.6-.2-1.4 .9-1.4 1-2.2 .1-2.7-1.5-1.8-1.2-1.6-.5-2.1 .2-2.2 .9-1.2 1.3-2.1 1.3-1.7 1.7-1.4 2.3-1.2 1.5-1.5 .9-1.5-.2-2.9 1.6-1.8 .4-1.9 .5-1.8 .4-3.6 2.4-2.2 0-1.6-.2-2.4 .3-1.9-.3-1.7-.2-2.2-.6-2.4 .1-2.2 .3-1.7-.7-1.5-1.4-1.4-.7-.8-1.6 0-2.1-2.4-.6-2.1 .1-1.5-.5-1.6-1.8-1.8-1.2-2.5 0-2.1-.1-1.5-.8-2.5-.3-2-.2-1.2 .9-3 .6-1.6 .4-1.5 1-1.4 .7-1.6-.1-1.7 .3-1.5-.5-1.4-.9-2.7-.8-2.3-1.5-1.5-.9-.2-2-.6-2.1-.2-1.7-.3-1.8-.2-1.6-2.1-.8-1.8-.6-1.9-.1-1.6-.9-2.6-1.3-1.7-.8-1.7-.1-2.2-.4-1.3-1.4-2.2-.6-1.6-1-1.5-1.2-1.2 1.6-1.3 1.7-2.1 .8-.9 1.5-1.5 1.4-1 1.9-.8 2.5 .5 1.9 .4 2.1 1 1.6 .8 1.7-.7 2.2-.8 1.7-1.3 .8-1.6 .5-1.5 1.1-1.4 1-1.6-.3-1-1.5-2-.4-1.5-.2-1.5 .1-1.4-1.1-1.5-.2-2.5 .3-1.8-.2-1.6 0-1.2-1.4-1.5-.1-1.5-1.2-.9-2-.2-2.4-1.4-.9-2-.2-2.1-.5-1.7-.4-1.8-.6-.3-1.5-1.6 .6-1.7-.8-.8-1.3-1.4 1.7-1.7-.2-1.9 .1-1.5 1-1.5 .9-2.1 .2-1.8 .9-1.5 1-2.2 .3-2 .4-1.2 1.2-1.7 .2-1.1 1.2-.6 1.4-1.5 .7-1.5 0-1.7 1.1-1.9 0-1.4-.6-1.6-.2-1.7 .8-1.1 1.7-1.7 .3-1.8 .1-2 .1-.3-1.5-1.6-1.2-.9-2.4-1.1-1.2 1-1.3-2.4 .2-1.5 .8-1.6 .2-3.6-2-1.5-.2-.7-1.9-.6-1.8 .3-1.9-2.3-2.2-1.4-.7-.9-2.5-.2-2-.6-2.2-1.3-1.6-2.2-1.8-1.9 0-2.5 .2-1.4 1.1-2.1-.2-1.7 0-2.2-1.2-2.1-.3 .2-1.5-1.9-1.4 .8-2.2-1.1-1.4-1.2-.9-1.6 .5-1.2 1.1-.5 1.6-1.6 0-1.3 .9-1-2-.3-2.6-.3-2.7-1-6.1-.4-2.3-.7-3.9-.6-3.5-.7-3.8-.4-2.1-.5-2.3-.5-1.5-1.1-1.7-1.5-2.6-1.4-2.3-1-1.8-.3-2.1 1.6 .1 1.6-1.6-1.5-.8-1.9-.2-3 .8-1.6 .1-1.5-.2-2.2 1.6-1.7 .3-2.2 0-2 .6-.9 1.5-.9-1.3-2-1.2-1.5 0-1.6 .7-.6-1.8 1.7-2 2.3-.6 .5-1.5-2.2 .4-1.6-.8-.7-1.8-1.6-1-.9 1.4-.6-1.8 0-1.9-1.5-.1-2.6-.3-2.2-.7-1.2-1.1 1.1-1.5 .9-1.8 .7-1.9 .3-2.9 .5-2zm55.2 0l 1.5 1.9 1.6 2.7 .8 1.8 .3 2.3 1.5 2.7 1 1.4 1.8 1.7 1.1 1.6 1.5 .7 1.1 1.7 6.2 7.3 1.8 2.1 3.7 3.2 1.9 2.1 .8 4.6-3.4 1.8-1.3 1.9 .7 3.3 1.7 8.1 .4 2.1 .9 2.1 .8 1.5 .2 9.2-1.1-2.3-2-3-.5-1.8-.2-2.5-2.2-4-1.7-1.7-1.8-1.4-1.2-3.6-1.3-3.8-.4-1.5-.5-1.5-3.5-6.8-2.2-2.8-1.3-2.8-.6-2.7-1.3-2.3-1.8-1.8-2.5-1.4-1.5-.6-1.5-1.9-1.9-3.5-.5-2.1-1.3-3.9-1.3-2.6-2-2.9 .1-1.6 2.4-.6zM513.2 470l .4-2.1-1.6 .4-1.9 .3-2.7-.9-1.4-1.8-1.2-1.4-3.8-2.1-1.4-1.4-2.3-1.5-1 1.2 .4 1.8 1.3 1.4 1.1 2.8-1.9 .2-1.5-2.4-2.4-1.3-1.6-1.3-3.5-1.2-1.5 .5-1.5 1.1-.4 1.6-2.6 1.2-2.3-.9-2-1.2-2.2 1.3-.4-2.1-.3-2.1 3.1-4 0-1.8-1.7-1-1.9-.3-.4 2.5 0 1.8-1.9-.3-1.5-1.9-.9-1.3-1.5-.3-.8-2.8-1.1-2.4-1.4-5.5-1-1.2-.8-3.3 1.8-.1 2.3 1.6 1.6-.1 1.2-1.4-1-2.6-.6-2.7 .8-3.7-.1-1.5-.3-2-.1-1.9-1-2.2 .9-6.1 .6-2.5 0-1.6 2.2-1.5 2.5-.5 2.2 .2 3.9 1.5 2.9 .4 2-.7 .9-2 1.8 .7 .2 1.9-1 2.1 .2 3.5 .5 2 .9 1.5 1.4 .7 .8 1.8 1.1 1.2-.4 2.8-1.6 4.7-.7 3-1.7 .6-1.9 1.3-1.9 2 .1 1.7 .1 1.8-.8 1.4-.7 1.7 .5 1.7 1.4 2.3 1.6 2.1-.1 2.4 1.8 3.7 1.4 1.7 2.6 .9 1.5-.1 .6-1.4-.6-1.4 1.5-1.3 2.6-1.1 1.5 .2 2.1 .7 1.8 2.3 .1 1.9 1.9 .1 .6-2.3 3.7-.2 2.1 .3-2.2 1.9 .3 2 1.2 .9 1.5 1.6-.2 1.8 1.9-.2 1.8 .5 .7 2.6zm11.5 0l 2.7-.9 1.8 .9zm-50.2 0l-1.6-.8 1.3-1.4 2.1-.1 2.9-.5 1.9 .7 2.3 .1 2 1.8zm15.7-5.1l 2.4 .5-.5 2.3-2 .2-.8-1.5 .4-1.7zm15 5.1l-1.6-1.2-1.2-1 3 1.7zm11.9-11l-1.8 1.5-1.5-.6 .5-2.2-.2-2.1 .9-1.3 1.1 1.2 1.3 2.1zm-27.5-10.7l .2 2.8-.8 1.3-.3-1.6-1.4-1.6 1.6-1.3zM-30 205.9l 2.3-.3 1.8-.4 .3-2-.2-2.1-1.2-3.9 1.6-1.3 2 1.6 1.3 .9 2.1 .7 1.8 .3 2-.1 .9-1.6 .7-1.9-.6-1.6 1.2-1 2-1.5 1.6-1 1.9-1.1 1.4-1.1-.1-1.9 .8-1.3 0-1.7 .1-1.5-.1-2.1-1.1-1.8 1.4-1.6 1.8-.9 1.8-1.1 1.9 0 2.9-.8 1.7-.6 1.6 .1 1.9-.1 3.2 .8 3.6 .9 2.8 .8 1.3 .9 2.6 .3 2.4-.3 1.6-.1 1.9 1.3 1.8 .5 2.2 1.6 .1 2.1 2.1 .7 1.2 1.4 .4 1.7-.1 1.7-.7 2.3-.9 1.2 1.1 1.2 .2 1.9 2.1 .5 1.6-.1 .2 2 1.1 2.2 .2 1.7 .3 2.4 .2 1.7-1.9 1.5-1.6 .6-1.7 .9-4-.3-2.2-.1-2.3 .7-2.2-1.1-1.5-1.2-2.6-1.4-1.3-.8-1.6-1-2.4-1.3-2.5 .2-2 1.2-1.3 1.4 .9 1.4-.4 1.7 1.1 2 .5 1.6-2.2 .5-.5 1.8 .8 1.3-.6 1.8-1.6 1.2 .7 2.2 1.1 1.3 0 1.7 1.1 1.5 1.5 .6-.6 1.6 .8 2.1 1.8 .5 2 1.7 .3 2-2 .7-4.1 .7-2.1 .9-.7 3.4-1.2 2.8-.4 1.5-.8 1.8-1.8 .3-1.5 1-2.7 2.2-1.4 1-.2 2.1-1.5 1.1-1.6 .2-2 .1-2 1.8-1.1 1.7-1.9 2.3-2.6 2.5-3.6 1.2-3.1 .8-1.6 1.7-1 1.4-2.9 2.1-1 1.2zM500.9 168.4l-.7 2.7-1.2 1.6-2.2 .6-1.7 .4-2.5 .7-1.7 .8-.9 1.5-1 2.6-.4 1.9-2.7 .1-1.3 .9-2.4 .1-1.8-.9-1.1 2.3-1 1.2-1.4-1-2 0 .4-1.9-1.8-.1-1.9 .2 .5-1.6 .1-3 2.4-2.8 1.6-.5-1.9-.3-1.5-1.2 1-5.2-.7-1.5-2.1-1.3-2.9-.7-1.3 1.1-1.6-1.5-1.5-.6-.6-1.4 .4-2.3 1.6-2 1.1-1.9 1.3-1.3 1.8-1.6 1.6-1.6 .9-1.4 1.4-.9 1.4-1.4 1-2.2 .8-2.4 .5-2.2 .1-1.7 .9-1.3 1.6-.9 1.4 1.1 1.9 1 2.1-.2 1.5 .1 1.8-.7 1.9 .4 .8-1.7-.5-1.7-1.4-.9-1.2-1.3 .6-1.5 2.2-.6 1.6-.6 1.6-.6 1.6-1.8 .6-1.7 .4-1.8 1.7-.2 1.2-1.1-.1-1.9-.4-1.9 .1-1.5 1.2-1.2 1.9 .3 .6 1.6 1.3 1 1.7 .6 1.1 1.1 .7 1.5-1.6 .2-.8 1.3-.7 1.6-1 1.6-.4 2.4-.8 2.8 1.3 2.1 .5 3.1 .9 2-2.6 3.3-1.1 3.1-1.2 1.1-1.6 1.8-.4 1.6-1.4 1.7-2.2 1.3-1.6 2.1-2.1 1.9 .4 2.5 .4 2.2-.9 1.2 1.3 1 1.8 .2 3 1.9 1.6 .5 2.1 1.1zM127.8 308.8l .2 1.5-1.1 1.9-.7 1.7-.8 3.1 1 2.5 .2 2.4-.7 1.5-.8 1.7-2.1-.4-2.2 .1-2.2-.6-2.5-.1-1.1-1.9-2.9 .7-2.1-1-1.3-.9-1.6-.8-2.3-1-1.6 .3-1.3-1.5-1.2-1.7-2.9 .6-1.2-1.4-2-1.3-2.3-1.8 0-1.9-1.5-2-2.3-1.4-1.2-.9-2.1 .2-1.5 .2-1.9-1.1-1.6-.2-1.8 .1-1.4-.8-3.1-1.5-.2-1.8-2.3-.5-1.4-1.3-1.5-1.6-1.5-.7-1.8-.6-2.4-2.3-1.4-1.6-.8-1.5-1.6-1.8-2.2-2.1-1.4-1.6-1.7 0-1.6-1.7-1.2-1.5 .5-1.9 1.1-1.2 1.3-2 1.2-2.7 1.2-1.6 1.8-1.6 1.5-.8 1.6-1.1 1.6-.3 1 1.9 1.5-.3 2.1-2.4 2.3-.1 2 .8 1.7 .7 .5 2.1 2.8 3.2 1.3 1.6 1.7 2.1 1.4 1.1 2 1.1 .9 1.6 .8 1.7 .9 1.6 2.1-.1 1.6-.3 1.4 1 .4 2.2 .3 1.5 1.5 1.6 2.1 2.1 1.3 1.4 2.7-.1 .3 1.5-.3 2 2.7 .9 2.7 .5 1.4 1.9 .5 1.8 1.3 .9 .4-1.7 1.3 .9 1.7 1.4 1.7-1.5 1.6 .4 1.1 1.1 1.7 1 1 1.3 1.5 .4 1.7 .3 1.6 .3 2.5-.4 1.6 .3zM165.5 67.5l 1.7-.3 1.1-1.7 1.7-.8 1.6 .2 1.4 .6 1.3-.8 1.4 .7 1.3-1.3 1.7-.1 1.5-.5 .3-2.1 1.8-.3 1.1-1.1 1.7-.3 2.3-.8 1.5-.3 1.7-.9 2.4-.7 1.7-.6 1.5-.9 2.5-.6 1.7 .2 1-1.6 1.2 1.2 1.3 1 1.4-1 .9 1.7 1.4 .7 2.1 .3 2.1 .5 2 .2 1.4 .9 .2 2.4 .6 1.6 1 1.7 1.5-.1 1.4 .6 2.2 .9 1.8 .2 1.7-.6 1.7 .3 1.5 .6 1.7 .6 1.8 .2 2 .4 1 1.5 1.6 .3 1.4-1 1.5-1.1 1.6-.5 1.3-.8 .8-1.7 .7-2.2-.3-1.5-1.3-1.1-.4-2-.6-1.4 .5-2.5 .5-2.1 1.2-1.4 1.3-1.7 2.7-1.7 1-1.2 .7-1.8 1.7 .5 2.2 1.4 2.2 .6 1.3 1.4 2.2 .4 1.7 .1 1.7 .8 1.4 .7 2.2 1.1 1.8 .5 2.5 .6 2.1 .8 .2 1.6 .3 1.8 .2 1.7 .3 1.5 .1 1.6 1.3 1.2 1.6 1.6 2.6 1 1.9 1.1 2.4 .7 1.7-.3 1.6 .1 1.4-.7 1.5-1 1.6-.4 2.1-.5 1.5-.6 2.6-.2 2.5 .3 1.5 .8 2.1 .1 1.5-.2 2.1 .9 1.5 1.8 1.5 1 2.9-.1 2.1 .3 .3 2.4 .8 1.6 1.4 .7 1.5 1.4 1.7 .7 2.2-.3 2.4-.1 1.6 .3 2.3 .5 1.9 .3 1.5 .3 1.7-.7 1.6 .8 4.1-2.3 1.6-.6 2.2-.8 1.5-.3 3.2-1.5 2.3-.1 1.5-.9 1.2-1.5 1.4-2.3 1.7-1.7 2.1-1.3 1.2-1.3 1.5-1 2 .1 2.4 .3 1.8 1.2 1.5 1.1 2.4 .4 1.5-.4 2.3-1.6 1.6 .2 1.6 .4 .7 2.6-.8 3.3-.8 2.9-.3 1.5-.6 2.4-.3 1.8-.8 1.4 .2 2.6-.9 2-.2 2.8 1.4 1.5 1.6 1.1 1.2-1.4 1.7-1.1 1.5 .1 1.8-.7 1.6 .2 2 .8 1.3 .8 1.3-2 1.2-2.3 1.6-.4 2-.3 1.9-.2 1.8 1.6 1.6 .9 1.7 .5 .9 1.3 1.3 .9 2.1 1.6 1.6 1 1 1.8 1.1 1.2 .2 2.1-1.7 1.1-2.2 .3-2.5-.4-1.6-.6-1.4 1-1.9 .3-1.8 .6-1.8 .9-1.1 1.4-1.7-.6-1.2 2-1.4 1.1-2.3 0-1.2 1-1.2 1.4-1 1.5-.5 1.6 .1 1.9-.8 1.4-1.3 .9-1 1.2-1.8 1.3-2.5 .9-2.3 .5-1.5-.3-1.7 .8-.6 2-1.7 1.9-1 1.4-2 1.6-1.3 1-2.3-.2-2.1 0-2.8-.6-1.9-1.3-1.7-.4-2.1 0-2.1 1.5-.9 1.7-.4 1.8-.4 1.9-.5 1.7 1.2 1.9 1.5 1.6 1.3 1.1 .9 1.3-.2 1.5-1.3 .8-1.2 1.6-2.9 1.4-1.4 .7-1.3 1.8-1 1.5-1.4 2.1-.9 1.5-1.6 .8-2.7 1.4-2.2 1.3-2.1 .9-1.7 .1-2.2 .3-1.5 .2-3-.1-2.3 .3-2.2 .3-4.3 .9-1.6 .4-1.6 .2-1.8 .5-1.4 .7-1.7 .9-3.8 1.7-2.5 1.5-2.1 1.2-1.7 1.3-2.2 .2-3.1-.1 0-2.5-1.6 .4-2.7 .6-2.4 .5-2.2-1.2-1.7-.9-1.5-.8-2.3-.6-2-.4-3.5-.8-1.5-.7-2.2-2.9-1.8-.8-1.5-.1-1.9-.2-2.7-.5-2.1-.3-3.6-.8-2.8 .4-2.5 .6-4.3-.8-1.9-.3-3.9-.7-4.4-.9-4.3-.9-3.1 .1-1.8 .1-2 .1-.2-1.5-1.3-2-2-2.3-.4-2.1-1-3.3-.6-2.2-.8-1.6-1.1-1.5 .5-1.7-2.6-.2-1.4-.6-2.8-2.2-2.2-2.3-1.9-.5-1.5-1.9-1.7-1.5-1.8-.7-2.9-.7-2.7-.2-3.3-.7-2.5-.7-2.1-.4-2.1-.7-1.3-1.1-1.8-.2-.9-2.2-.5-1.9 .7-2.2 .9-1.3 1.6-1.3 .2-2.2 0-1.7 1.2-2.2 0-1.5-.3-2.6-1.3-1.6-.8-2.5-.4-2.3-.3-1.8-1.2-1.9-.8-1.8-1.7 .1-1.3-1.2-1-1.6-2.2 .3-1.6-1.1-1.9-1.7-.6-1.8-.9-1.2-1.7-1.5-1.2-1 .9-1.3-1.5-1.3-.3-1.5 .9-1.2zM325.9 470l-20.4 0 .2-2.4 .1-2.2-.5-2.4 .9-1.8 .7-1.9-.9-1.7-1.8-1 0-1.8-2.9-1.1-1.4-1.6-2.3-2.6-.8-2-.1-2.7 .2-2.1 .6-2.5-.9-1.8-2.2-1.7-1.2-1-1.2-1.3-1.4-1.9-1.6-2.6-1.2-1.1-1.7 0-1.8-.7-1.5-.4-2.2 .1-1 1.7-1.2 1.3-1.1 1.7-2 .5-1.5 1-1.3-1.3-2.2-.9-1.3-1.2-1.4-.7-1.8 1.5-1.9 .5-.9 1.6-1.4 .7-1.7 1.2-1.3 1-1.5 1.4-2.3-.5 .6-2.9 1.2-2.7 .5-2.1-.6-1.5 .1-2 1.4-2.9 .7-2.1-.6-2.6 0-3.1-2.8-1.5-1.7 .8-2 .4-2.2-1.7 .6-2.8 .9-2.2-1.2-1.7-1.2-1.7-1.6 1.2 .2-3.6 .7-1.5 1.8-1.1 1.7 .1-.3-1.9 1.3-1.5 1.1-2.1 1.9-.5 1.6-1.2 1.4 1 .1 1.8 2.4 0 1.5 .3 1.5 .6 0-1.8 .2-2.5 .1-2.7-1.5-2.4-.4-1.5-.4-1.6 1.3-1.7 1.3-.9 1.9 .6 1.6 .3 .9 1.5 1.3 1.2 1.5 1.7 1.5 1.4 .5 1.5 1.1 1.1 .9-1.4 1.4 1.4-.5 2-.4 1.9 .2 1.5 2.3 3.5 3.9 1.3 1.9 .9 1.6-1.3 2.8-1.5 1.6 .3 1.6 1.1 1.2 1 1.4 .9-1.1 1.4-1.2 1 2.7 .7 .6 1.7 1.5 .1 1.3 1.5-.9 1.5-1.1 2.2-1.7 1.5-3.6-.7-2.1 .1 0 2.2-1.4 1.4 .8 1.5 4.8 2.7 1.9 1.4 4.2 1.4 1.7 .9-.7 1.7 .9 1.8 1.2 1.1 1.4 .6 1.3 1.2 .9 1.8 1.1 2 2.4 2.3 1.1 1.2 3 2.2 1.8 2.3 1.1 1.4 .3 2.6 1 1.2 1.2 .9 1.7 .6 1.2 .9 2.5 1.9 1.5 .7 .1 1.7-1.9 1 .6 1.7 1.2 1.3 1.4 1 1.8 1.7-.3 2.2-1.2 1.6 .5 1.8-.5 1.7zM7 130.6l 3 .6 1.4 1.5 1.1 1.1 1.6-.5 1.7-.7 1.4-.7 1.6 1.1 .7-1.6 1.5 .8 1.8-.4 3.5-.9-1.2-1.2-2.1-1-.7-1.7-1.5-1.2-.5-1.9-1.5-.7-.3-1.7-.3-1.5-.3-1.6-1.2 1.8-1.5-.3-1 2.3-1.4-.6-1.4-1.1-1.6-1.6 .2-1.6-2-1-1-1.4 2.2-2 1.3-.9 1.6-.3 1.4-.9 1.7-.1 1.9-.3-1-1.9-.1-1.7 1.8-1.4 1.9-1.2 2.1 .4 1.9 .1 3 1.8 2.6 2 1.5 1 2.9 2.4 1.3 1.8 .8-1.9 2.7-4.1 1.5-.5 1.5-.1 1.8-.1 2.1 .9 1.5 2 1.2 1.4 1.5 1.4 2.3 1.5 2 1 1.7-1 3.3 1.2 2.2 .8 3.7 .4 2 1.4 1.8 .6 2.7 .9 1.6 .9 2.1 .5 1.9 .6 1.9 1.4 2 .9 .8 1.4 1 1.7 1.6 1.5 1.5 .6 1.8 2.1 .8 1.5-.1 1.6-2.9-.3-1.5 1-2.4 .3-1.8 0-5.2 1.3-1.9 .6-1.7 .6-3 2.7-2.5-.4-2.1 .1-2.4-.9-2.3-1.1-1.5 .3-1.5 1.5-1.3 1.5-1.3 1.5-1.4 1-1.5-.7-1.8-.1-2.9-.1 .2-2.5-3.1-.5-2.1-.3-1.5-.6-.3 1.5-2 0-2.1 1-1.6 0-1.9-.2-1.7 1.6-.7 1.8-.3 1.6-2 .8-2-.7-2.2 .3-2.4-.6-2.4-1.2-2.5-.3-1.3 1-1-1.5-2.4-.4 0-1.9-1.4-.9 .1-1.5-2-.2-1.8-.1-2.6 .3-.8-2.5-1.7-.8-1.5-.5-2.1-.6-1.5-.6-2.5-.7-.9-2 .4-1.9 1.1-1.4 1.1 1.1 .7-1.5 2.6-.2 1.8 .1 2 2.1 1.2 1.1 .9 1.3 1.7-1.3 1.9 0zm.6 4.6l .8-1.7-1.2-1.7-.7 1.6 .6 1.7zM-30-28.1l 1.7 1.1 1.4-.8 1.8 .8 1.8 1.1 .5 1.7 .1 3.3 1 1.6 2 1.8-.3 1.6 1.6 .2 1.8-1 1.6-1.1 .7 1.4 .8 1.7 1.2 .9 2.1 .7 2.2 .2 1.5-.3 1.2-1.1 1.2-1.3 1.4-1.8-.5-1.8-1.7-1.7-1.5-2.6-.7-1.6 0-1.8-.9-1.3 1.8-.8 1.7-.3 1.6 .5 1.5-.3 1.6-.5 74.1-.4-.5 2.2-.3 2.9-.7 1.9-.9 1.8-1.1 1.5 1.2 1.1 2.2 .7 1.5 0 1.7-.4 .8 1.9-.3 1.5 1.6-.3 1.9 1 .7 1.8 1.6 .8 1.6-.4 .1 1.5-2.3 .6-1.7 2-.1 1.7 2.3-.6 1.5 0 2 1.2 .9 1.3 .9-1.5 2-.6 1.6-.4 2.3 .1 1.7-1 2-.4 1.6-.1 2-.5 2.6-.1 2-.5-1.3 2.6-1.9-.2-.2 1.5 1.3 2.8 1.4 2.3 1.5 2.6 1.1 1.7 .5 1.5 .5 2.3 .4 2.1 .7 3.8 .6 3.5 .7 3.9 .4 2.3 .8 4.7 .5 4.1 .3 2.6 .3 2.2 2-1.1 1.6 0 .5-1.6 1.2-1.1 1.6-.5 1.2 .9 1.1 1.4-.9 1.4 1.5 1 .5 1.8 .9 1.2 2.2 .3 1.8 1 2 .3 1.7-.7 1.8-.4 1.9-.6 2.8 1.3 1.7 1.7 .5 1.8 .8 2-.1 2.7 1.6 1.2 2.1 1.9 .9 1.2 0 2.2 .6 2 1.9 1 2.6 1.1 1.5 .9 1.6-.6 2-1 1.6-.2-1.2 1.4 1.1 1.7 .7 2 1.2 1.2 .9 1.2-1.9 .1-1.9 .3-.9 1.2-.6 2.7-1.7 1.6-2.3 .4-1.6 .1-1.7-.2-1.3 .9-1.6 2.7-.6 1.5-.2 1.9-.2 2.2 0 1.8-.3 1.7-1.3 1.5-1.5 .3-2.1 .6-2.2 .9-.8-1.3-2.7-1.2-1.7-.2-2.2-.7-1.3-.8-1.3-1.1-1.7-1.3-1.8 1.4-2.7 4.2-1.5 2.4-1.7 2.3-.8 1.7-1.2 2-1 1.4-.6 1.6 1.8 1.4-.2 1.7-.8 1.4-1.7-1-1.6-.2-1.5 0-1-2-3.5-.1-2.5 .3-1.5 .1-1.7-.4-1.9 .1-1.5 .1-2.5 .4-.1 1.8 2.1 .3 1.3 1.1-.9 1.2-1 2-.4 2.5-.3 2 .3 1.9 .1 2.5 .1 1.5 0 1.7-.2 1.7-.1 1.8-2.3-.2-1.3 .8 1.1 1.3-2.7 .7-1.1 1.2-.3 1.7-.1 2.9-1.4-.7-.9-1.6-2.4-1.1-1.6-1.5-1-1.7-.8-1.4-2-.9-1.9-1.4-1.9-.6-2.1-.5-1.6-.9-2.3-.8-2.2-.7-1.2-1.1-3.3-.5-3.4-1-2.2-.8-2.4 .5-2.4-.9-2.3-1.5-1.5-1.4-1.2-1.4-1.5-2-1.3-.8-1.9-.5-2.2 .6-1.5 .5-2.1 3-.8 3.3-1.1-1.1-3.2-2.3-1.1-1.6-2.6-2.2-3.3-2-1.8-.1-2.8-.5-1.9 1.2-1.2 1.1-1.4 1-.8 1.3-1.9 .5-1.5-.2-1.5 .1-2.6 1.5-2.9 .4-2.1 .1-1.6 .5-1.5 .4-1.9 .4-1.3 1.5-2.6 1-2 1.3-.6 1.9-1.8 .4-1.5-2-.2-1.8 1.2-1.6-.5-1.5-1.3-1-2-1.1-2.4-.8-1.5-.5-1.8-.6-.5-1.9 .6-2.7 .6-2.8 .6-1.7-.9-1.8-2.4-1.2 1-2 1.6-2.9 .7-1.4 .9-1.6 1.3-2.4-1.9 .2-.9-1.2-.1-3.1-.6-2.4-.8-2-.4-2.2-1.2-1.2-1.9 .2-1.5 .1-1.6-1zM551.4 182.4l-1.6 .2 .5-1.6zm-5.5 74l-1.7 .5-.9-1.2 2.4-.8zm2.7-2.4l-.7-1.9 0-2.7 .9 1.6zm-13.5-18.2l-1.2-1 0-1.5 1.1-1.2 .9 2.1zm-12.8-19.2l-1.2-2.1 1.4 .8zm.3-2.9l-1-1.7 .6-2.1 .6 1.5-.5 1.7zm-2 19.5l 1.7-.2-.2 1.5zm45.4-34.6l-1.5 .3 1.5-.8zm-41.8 32.9l-.8-1.3 .3-2 1 1.3zm25.3-20.8l 1.5-.3-1.2 1.1zm-8.6 6.8l 1.8-.2 1.7-1.5 1.5 .7-.4 2.1-.4 1.6 1.7-.3 1.6-.5 .1 1.7 1 1.4 1 1.3-1.5 3.5-.2 1.6 0 1.7-.1 2.5 .1 2.9 .6 2.3-.3 3.4-1.9 .1 .2 2.2-1.4 2.1-1.7 1.7 .2-1.8-.5-2.5-1-1.5 .4-1.8-1.5-.2-.4 2 .3 1.9 1.3 1.2-3 .9-2-1.2 1.3-.8-.2-1.8-1.3-1.2-.9-2.4-.4-1.5 1.4-2 .8-3.1 .3-2-1-1.2-1.8-2.1-1-1.4-1.6-.5-.1 2 .6 1.8 1.7 0-.1 1.6-1.6-.4-1.7 .8-.6 1.4-1.1-1.6-1.5-1.4-.3-1.5 1.9 1.5 1.6 .1-1-1.4-1.5-.8-1.5-.8-.9-1.6 2.2-.3 .2-2 1.2-.9 1.6-1.4 1.1-1.9 1.5-2.6 1.5-.5 2 1.1zm29.1-10.4l-1 2.3-.3 2.3-2.5-.4-2.7 .1-3 2.9-.3 3.5-.9 1.4 .2 1.7-1.3 1.6-1.5 .3 .2-1.8-2 .5-1.1-1.4 .1-1.5-1.2-1.5-2.8 .8 1.4-2 1.6-2.5 1-2.2 0-1.5 .4-1.5 1.1-1.2 1.8 1.4 1.4-1 1.5-.5 1-1.5-.8-1.9 1.7-1.4 2-1.3 2.9 .3 2.5-.5 .6 1.9zm0-12.4l-1.6-.4-2.3 .9-1.8 1.2-1.1 1.8-1.4 1.7-1.7 .7-1.6 1.2-2 1.7-1.6 .7-1.9 1.6-2.3 .3-2 .2 0 3.6 .1 2.3-4.1-1.3-2.5 1.1-1.9 1.5-1.7-.4-1.2 .9-1.1-3.1 .6-1.8 2.3-.7 1.2-1.3 1.1-2.1 1.8-1.9 1.3-2.5 1.3-2 .9-1.9 1.3-2.2 .3-1.5 1.6-1.7 1.9-1.2 2.2 .5 1.9-1.3 2.2-.5 2.8-1.5 1.8-1.7 3.5-1.7 2.2-1.8 1.1 1.5zm-72 141.8l-.3 1.9-1.7-.6 1.9-2.1zm-3.7 3.5l-2.1 .4 .7-1.7 1.7 .3zm14.8-8.6l-1.7 .6-.1-1.7 1.3 .8zm23.7-28.2l-1 1.5-1.5 1.5-.2 1.5-.9 1.2-.2 1.9-.6-2.4 .4-1.7 1-1.6-.5-1.5 1.5 .2 1.3-2.1zm4.5-13.9l-1.4-1.1 1.5 .5zm3.1-6.7l-1.6 .6 0-1.9 1.3-.8 1-1.3-.3 2.3zM-30 269.7l 1.8-2.1 2.2-1.4 1.7-2.1 .9-1.3 3.8-1.2 3-.6 3.2-3.1 1.5-1.8 1.5-2.2 1.1-1.6 2.9-.3 1.6-.2 1.5-1.1-.1-1.6 1.7-1.5 2.7-2.2 1.5-1 1.8-.3 1.4-.9-.6-1.6 1.6-2.9 0-3 1.6-1.7 4.6-1 1.9 0 1.1-1.4-1.6-2.2-2.8-1.3-.8-2.1 .6-1.6-1.5-.6-1.5-1 .6-2-1.3-1.5-.8-1.6 1.7-1.8 .6-1.8-.8-1.3 .5-1.8 2.2-.5-.5-1.6-1.4-.6 .8-1.8-1-2 .9-1.7 1.5-1.5 2.1-.2 2.9 .8 2.4 1.4 1.3 .8 1.5 .6 2.6 2 2.2 1.1 1.5-.3 1.9-.7 3.9 .1 2.3 .3 1.1-1.1 2.2-.4 2-1.6 2.7-.8 1.5-.5 2.4-.8 1.8 .6-.6 2 .1 2.1 .2 2.4 .2 2.1 .4 2.1 1.5 1 1.3 .8 1.4 1.9 .6 1.7-2.5 1.4-.5 2.3-.4 2.7-.3 1.8 .8 1.5 .9 1.9 .2 1.7 .3 2-.4 1.6-.5 2.8-1.9 1.6-2-.8-.6-1.9-1.9-.7-1.2 .9-.2 2 1.3 3.7 .1 1.6-.7 1.6 .7 1.6-1.1 1.5-.2 1.7 1.5 .3 1.6-.7 1.2 2.5 .7 1.8 1.1 1.6 1.6 .7 1.8 1 1.6 2.1 1 1.4 .2 1.5 1.3 .9 1.7 1.1 1.1 1.3 2 2-1.6 .8-1.9 1.2-1.5 .8-1.8 1.6-1.2 1.6-.9 1.5-.8 2.5-1.9 1.9-.6 1.4 1.3 2 1.6 1.7 1.7 0 1.1 1.4 1.5 1.3 2.3 2.1 1.1 2.2 1.4 1.6 1.3 1.3 1.9 1.7 1.9 .1 2.1 2.1 1.4 1.3 1.8 .2 .7 2.1 1.9 1 2.6 1.3 1.5 .2 1.9-.1 1.9 1.1 1.5-.2 2.1-.2 1.2 .9 2.3 1.4 1.5 1.4-.2 1.9 2.5 2.4 1.4 .9 .9 1.3 2.7 .2 1.9 0 .6 2.3 2.7 .3 2.3 1 1.6 .8 1.3 .9 1.4 .9 3.4-.8 .6 1.5 1.8 1.2 2.4-.2 2.4 .1 2.4 .9 1.5-2.1 .7-1.5-.2-2.4-.9-2 .7-3.6 .7-1.7 1.1-1.9-.2-1.5 1.8-.8 1.6-.3 1.6-.7 1.7 .9 .5 1.6-.2 1.6-1.1 2.6 .6 2-1 1.5 .6 1.9 .6 1.6 1.2 .9 2.9 .6 2.1 .9 1.5 1.2 2.4 .2 1.8-.1 1.4-1 2.1 .3 1.6 1 2.4 .3 2.8 .1 1.6 .3 1.5-.7 2.4 1.1 1.8-.4 1.5 .2 .9-1.3-.6-1.5 1.1-2.1-.8-1.9-2.5-.2-1.3-1.5 .5-2 2 .1 1.5 .4 1.4-.8 1.5-.2 1.6 .4 2.6-1.1 .1-1.7 2.4-1.3 1.7-.9 1.4-1.8 1.1-1.5 4.1-.2 2.5-1.1 1.2-1.1 2-1.5 2.8-1.6 1.6-1 1.3 1.4 2 .9 1.8 .6 2 .9 1.5-1 2.2-1.9 1.9-.7 1.5-.5 1.4 2.1 1.5 .2-1.7 1.5-.5 1.7 2.1-.5 1.9 2.3-1.7 2.5-.8 1.5 2.7 .3 1.7 1.2 2 .4 1.7 .1 1.4 1.3 0 1.7 .3 1.7-1.9 1-2.1 1.5-.9 1.2 .2 1.7 1.8 3.3-1.5 .2-1.5-1.9-5.3-.2-2.2 .5-1.7 1.9-1.8 .9-2.9 2-1.7 .9-1.9 .7-.8 1.3-.1 3.2 .5 1.5-1 1.3-.6 2-1.5 1.8-2.1 1.4-1.1 1.5-.2 1.5 1.4 1.1-.6 1.9-.9 1.8-1.1 1.4-1.1 1.3-1.2 2.1-1 2.3-.6 1.5-1.1 1.1-2.2-1-1.8-.9-2 .2-1.4-1.3 0 3.4 .1 2.8-.3 2.1-.5 2.4-1.3 1.2-1.6 2.2-.5 1.9 .6 3.2-.2 1.5-1.5 .8-.7 1.5-2-1.3-1.6 .9-.6-4.6-.2-3.2-.5-1.6-.7-2.9 .1-2-.2-2.9-.3-2.2-2.1-.2-1.3 .8-1.7 2.6-.5 1.6-.2 1.8-1.5 .7-1.4-2-1.6 .2-.4-3.1-.7-2.5 .5-2 .6-1.8 1.2-.9 2-.6 1.6-1 1.9 .4 1-1.6 1.6-.5 1.6-3.3 .5-2.2 1.6 .6 0-1.9-1.6-1.3-1.6-.9-2.9-.2-3-.1-1.9-.6-2.6-.3-3.2-.2-1.8-.4-3-.6-2.5-1.1-1.4-.6 0-3.1 .1-3.2-.5-3.9-1.3 1-1.4 .8-1.8-.8-1.6-2.2-.2-2-1.1 1.3-2.1-.7-1.2-1.9-1.8-1.9 0 1.6-.8 1.3-1.7 1.3-1.3 1.7-.6 1.4 1.6 1.3 1 1.2 .7 1.6 1.3 1.1 1.8 .3 .3 1.5 1.2 1-1.4 1.1-1.5-.2-2.3-.4-1.1 2.4-2 .2-1.7 2.1 .1 1.9 1.4 1.3 1.6 1 2.5 1.1 .7 1.7-.6 2.1-1 1.9-.8 1.6 .5 1.5 1 1.4-.6 1.6 1.9 1.2-.7 1.9 .3 2.3 0 1.8 .3 2 .5 2.8-.2 2.1-.4 1.7-.1 2.1-1 1.2-1-1.3-1.3 1.6-.4-1.8 .8-3-.9-1.4-1.1 3.1-.1 2-1.5 .3-1.3-1.4-2 .7-.1-1.9 1.2-2.5-.8-2.3-1.3-2 .5 2 1.5 1.2-1.3 1.2-1.4 1.8-1.4 1-1.6 .6-5.2 .4-2.9 1.6-1.1 1.3-.4 1.5 .4 1.6 .1 2.6-1.4 2.2-.9 1.2-3.1 2.3-1.6 1.7-1.3-.8 .2 1.6-4.8 .7-3.1 .6 .1-2-3.5 .7-1.1 1.4 2.3-.3-1.8 1.6-5.4 3.5-1.1 1.7-2.9 2.6-3.4 2.7-6.1 2.7-3.4 2.7-2.3 1.6-2.6 1.2-4.4 1.3-2.8 1.5-1.1 1.6 .6 1.9-1.5 2.3-1.4 .6-4.3 .9-3.8-1.2-2 .8-1.6 3.1-1.8 1.4-1.9 .1-1.1-1.6-3.6 .3-3.9 4.6-.9 2.7 0 3.2 .4 2.6-.3 2.6-.9 1.4 .1 1.8 .6 2.4-.1 2 .4 2.4-.7-1.5-.6-1.4-1.2 1 2.2 2.4-1.8 8.2-1.4 2.5-1.4 1.5-1.3 1.4-46.6 0zM394.4 375.6l 1.8-.8 1.1 1.2-.1 1.8-2.5-.6-1.5-.5zm.1 3.5l-1.6 0 2-1.5zM220.5 470l-.5-1.5-1-2.4 0-3.7-.2-2.7-.5-5.1-1.3-1.6 .7-2.6 0-2.3 1.1-1.2-2.5 .3-1.8-1.7-1.3-2.6-.3-1.9-1.1-1.7-1.1-1.3-1.2-1-.1 2.2 .5 2-1.2 2.7-2.2 2.3-2.1 .6-1.6-1.2-.3-1.9-.2 1.5 .9 2.2-2.2 1-1.4 .9-2.8 .7-1 2.1-1.5 1.5-1.9 1.1-.8-1.8 .5-2.4-1.5 2.4-1.6 .3-1.6 .1-.4-1.8 .2-1.9-1.3 1.8-1.5 .7 0-1.8 .4-2 .5-1.7-1.5 1.1-1.1 1.1-2.3 1.8-.8-1.4 .9-4.4 1-1.3 .6-2.5 1-2.9 1.1-1.9 .5-2.9-.2-1.5-.7-1.5-.4-4.3-1.6-3.6-.9-2.6-.7-1.4-.4-3.4 .2-1.6-1.3 1.5 .2 1.8-1.8 .2-2-2.8-1-2.1 2.4 1.3 1.8 .1 1.3-1.8-1.6-1.2-.8-1.3-1.5-1.6 1.1-1.5-2.8-1.3-2-.9-.7 1.9-2-2.2 1.1-1.1-.1-2.3-2.2 2.4-.3-1.5 .2-1.5-1.1-1.8-.3 3-1.1-2.1-2.3-3.1-.6-1.7-.3-1.6-.6-2.4 .3-1.7 1.4-.8 1.4 1.1 1 1.2 .4-2.3 .1-1.6 .3-3.8 1.1-1.7 1.8 1.2 1.9-1.3 1.5-.8 .2-1.5-.5-2.2-.1-1.9 1.1-2.1 1.6-1.2 1.2-3.5 .3-2.1 .2-1.7-.8-4 1.5 .6 1.9-.1 2.3 1 1.5 .6 1.8-.7 .6-1.5 1-2.3 .9-1.7 1.4-1.7 1.1-1.4 .9-1.8 .6-1.9-1.4-1.1 .2-1.5 1.1-1.5 2.1-1.4 1.5-1.8 .3-1.6 1.3-1.4-.5-1.8-.1-1.8 .6-1.9 1.2-1.3 2.8-1.1 2.9-2 1.8-.9 1.7-1.9 2.2-.5 4-.4 2.1 2 1.5 .9-1.1-3.9-.2-1.7 .9-1.2 2.1-1.5 1.6-.7 0-2 .3-1.5 1.2-1.5 1.2-1.7 1.5 .6 1.1 1.3 2.1 1.8 .8 1.8 1.1 4.5 1 1.5 1.1-1.3 1.5 .7 .7 2.1 0 2 .2 2.3 .1 1.9 0 2.1-.4 3-.5 1.5-.1 1.8-.8 1.5 .6 1.6-2 .8-1.5 2.2-1.7-.2-.8 2-1 1.4-2 .3-1.2 2.4 .2 1.9-1.7 1-.6 1.6-.1 1.6 1.4 1.4 .3 1.7-1.6 2.6 1.2 1.1 1.6-.9 2-.8 2-.4 1.6 0 2.1 .3 2.1-.1-.7 1.7 .3 2.1 .9 1.8-.2 1.6 .6 2 1.8 2.1 1.7 .4 2.1 .5 .9 1.3-1.4 1.4-.5 1.6-.1 2.1-1 1.4-.8 2 1.3 1.1 3.1 .2 2.4 .6 1.4 .7-.3 1.9 1.1 1.6 .8 2 2.5 .2 2 .5 1.5-.5 1.7-1.6 2-.9 1.4 1.8-2.4 2.4-1.9 .5-1.1 2.1-1.3 1.5 .9 1.3-1.4 .7-1.8 .1-1.6 2.3-.7 2.5-1.9-.6-1.9 .8-1.5 .2-1.9-.6 .4 2-1.1 1.1-2.2-.4-1.8 .4-.6 2.4-1.2 1-4.2 .6-2.2 0-1.9-.9-1.4 1.1-1.9 2.1-.4 2.2 .1 1.6-1.1 1.4 .3 4.3-2 .9-2 0 .5 1.8 1.6 .8 .6 1.5 .7 1.5-.4 2.3 1 1.8 1.4 1.7 1.4 1.9 1.2 1.6 2.8 3.1 .4 2.7 .9 1.9 1 2.7 2-.9 .2 2.1-3.1 2-.5 3.1-.1 2.3 .1 1.8-2.7 1.3-1.6 .7 .1 2.6 .4 1.9 .9 1.3 1.2 1.8zm-38.1-18.5l .3-1.5 1.2-1.4-.5 2.1zm34.5-1.2l-1-2.4 1.3 .8zm-41.3-30.4l-1.2-1-.8-1.3 2.8 .3-.4 1.6zm-1.1-13.8l .1 1.5-.9-1.5zm2.1 3.9l 1.2 1.1 1.2 .9-1.5 1.1-.8-1.4-.4-1.5zM162.9 314.9l-.7 1.6 .6 1.4 1.9 .9 1.9 1-.3 1.7-.5 1.5 .6 1.9-1.8 .5-1.6 .1-2.4 0-2.3-.1-1.6-.3-2.8-.1-2.4-.3-1.6-1-2.1-.3-1.4 1-1.8 .1-1.8 0-1.6-.4-1.3-1.2-3.2-.6-2.2-1.6-.6-1.6-.8-1.5 1.6-1.1 .9-1.8 1.7-1.3 2-2.4 1.4-1.3 1.7-1.5 2.2-.6 1.6-1 2.1 .2 2.3 1-.3 1.6 2.9 .6 2.7 .9 1.7 .8 1.6-.9 1.3 .8 2.3 1 .1 1.8zM129.4 375.7l .2-2.1-.5-2.8-.3-1.8 0-2-.3-2.3 1-1.6-2-1 .4-2.1-1-1.4-.5-1.5 .8-1.6 1-1.9 .6-2.1-.7-1.7-1.5-.4-1.5-1.5-1.9-.6-1.1-1.8 1.7-3.1 1.7 .6 1.8-3.2 2.3 .4 1.5 .2 1.4-.7-1.2-1.4-.3-1.5-1.8-.3-1.3-1.1-.7-1.6-1-1.2-1.5-.8 .5-1.9 1.3-1.7 1.7-1.3 .8-1.3-.6-1.6 1.5 .8 1.4 2.1 1.4 1.4 1.5-.2-.1-1.5 1.4 1.4 .6 2.4 1.7 1.4 1.8 .3 .6-2 2.1 3.1-.4 4.3-.6 2.1 2 1.6 2.5 1.1 1.8 .6 1.9 .1 4.3 .5 2.6 .3 1.9 .6 3 .1 2.9 .2 1.6 .9 1.6 1.3 1.1 1.4-2.5-.2-.7 2.3-1.1 2.1-1.3 1.2-1.2 1.2-1.8 .4-1.8 .9-1.8-.1-1.9 1.8-.6 1.8-.5 2 .7 2.5 .4 3.1 1-1.2 .9 2.2 1.9 .6 .9-2.3 .5-1.6 1.5-1.2 .3-2.4 2.1-.1 1.5 2.7 .3 2-.2 2.9 .1 1.6 .9 2.3 .2 2.4 .1 5.5-.1 5-.1 1.6 .3 1.9-1.7-.8-1.4-1.1-1.4 .8-.3 1.7 .6 1.7 .1 1.5 .3 1.6-1.2-2.3-1.3-2.3-.1-3.9 .1-1.9-.8-2.4-.4-3.2 .2-1.8-1.2-1.1-1.8-3.7-.4-2-1.9 1.5-1.8 1.1-2.2 0-1.1-1.6-1.4-3.6 .2-2.9-.2-1.9 .1-1.7-.7 1.8-1.5-.3-1.5-.4 1.2 1.1 2 1.4-.1 1.5-1.5 .8 .8 1.8-1.5 1.5 .6 1.5 .8 2.4-.3 1.9-2.7 2.1-.9 1.6-1.5 .8-.7-1.8 1.7-2-1.6 .5-1.5-.4 0-2.2 1.1-1.7-1.6 1.8-.3 2.2-1.2 1.9-1.4 1-.7-2.1-.3-3.3-.1 2.7-.8 2.4-2 1-1.7-2.1 0-1.7zm22.2 1.9l-.3-4 .6 1.9zm4.6-1.9l-1.5-1.2 .6-1.5 .6 1.5zm-8.6 2.4l-1.9 .2 1.1-3 0-2.5-.8-1.6-.4-1.9 1.7 .5 .5 2 1.2 1.9-.8 3.7zm11.8 8l-.8-2.4 1 1.3zM-30 157.6l 1.5-.3 1.9-.7 1.5 0 1.8-.4 1.6-.1 1.1 1.2 .6 1.6 1.4 .7 1.2-1.3 .7-2.2 2.2-.5 1.6 .4 1.2 1 1.7 .5 1.3-1.8 0-1.5 1.4-.7 2.5-1.7 1.4-1.3 2.6-.5 1.3 1 1.2 1.8 .1 1.7-1.1 1.7 1.4 1.4 0 1.7-1.1 2-.8 1.8-.9 1.7-.7 1.6-.3 3.4 .6 2 2.6 .1 2.3-.9 2-.3 2.7 .4 1.4-1.3 1.5-.7 3.1-.6 1.7-.1 1.8 .8 .5 1.6 1.8 1.2 2 0 1.9-.4 1.3 .8 1.7 .9 .8 1.7-1.6-.9-2.9 .4 .7 1.5-3.2 .9-1.5 .4-2.1-1.5-3.1-.9-2.5-.7-3.1-.6-2.1-.4-2 .1-1.5-.1-2.7 1.2-1.6 .7-2.1-.1-2.8 1.6-1.5 1 .9 1.6 .3 1.5 0 2.9 0 1.7-.8 1.3 .1 1.5-1.4 1.5-1.9 1.1-1.6 1-1.3 .8-1.4 1.1 .1 2.2-.7 1.9-.9 1.6-2 .1-1.8-.3-2.1-.7-1.3-.9-2-1.6-1.6 1.3 .9 2.6 .5 3.4-.3 2-1.8 .4-1.8 .4zM40 204.5l-.2-1.7-.3-2.4-.2-1.7 2.4 .9 1.7 1 1.9 1 1.7 .4-1.6 .8-1.5 .5-2.7 .8z";

/** India as on its official maps (Natural Earth 1:10m, India point of view: all of Jammu & Kashmir and Ladakh), main landmass first */
const IN_LAND =
  "M226.2 64.2l 2.1 1.4 4.2 .5-1 2 .3 1.1-.7 .5 .9 .3 2.4 3.4-2.1 2.7-1.4-.8-.4 .8-2.1 .9-.4 1.4-1.6 .3-2-1.6-.4-2.4-1.3 .8-2.9 .4 .8 1.8 0 2.6 3.4 3.7-.9 2.7 1.7 2.3-1.4 1.4 .7 .9-.2 1.9 2.1 .6 1.8-2.7 .8 .3 1.2 1.5 2 4.3 2.1 1.2 1.9-.6 1.4 .4 2.5 2.4 1.2-.2 .8 .9-.7 .8 .2 1.6 5 1.4 5 3.4-1 .5-.7-.3-1.8 2.6-1.7 .9-1.2 2-1.3 .7 .2 2.1-2.1 2.7 .9 1.5-.3 1.5-.5-.2 0 1.2-1 .3-.4 1.8-.8 .9 0 1.1 2.4 1.4 1.2 1.5 1 0 1 .9 0-1.3 .8-.3 2.8 2.2 1.1 .3 .4 .8 3.3 1 1.6 3.3 1.2-.5 1 1.3 4.8 3 2.1-.9 4.7 3.2 3.4-.3 1 2.7 4.7 .6 1.9 1.6 1-.8 .3-1.2 2.5 .1 3.3 1.5 .3-.4-.5-.9 2.1-.1 1.3-1.1 2.2 1.9 4 .8 .7 1.4-.1 2.5 2.2 .2 2.6 2.2 1.8-.2 .4 1.3 1.2 .3 4-1.8 1.2 .7 .2 2 1.5 1.2 2.2-1.4 2.4 .9 1-.4 5.6 2.5 1.3-.4 2.6-2.2 1 2.4 1.4-.1 1 .8 1.4-1.2 2.2 .6 3.5-1.4 1.8 1.2 .7-1.2 .9-4.2-.3-1.6-2.5-3.4 .7-3-.3-2.4 1.4-4 0-1-.9-1.1 3.4-1 2.5-1.9 2.7 1.2 .8 2.1-1.1 4.6 .5 1.7 1.6 1.3-1.4 1.1-.5 1.3 1.3 .7 .4 2.1 .7-.6 .4 .9 1.1 0 1 1.2 3-.7 1.3 .7 1.8 .1 .4 1 2.6 0 .2-.5 3.6-.5 .5-1.2 2.1-1.1 3.1 1.4 1.6 .1 4.2-.9 3 .2 1.4-1.5 .7 0 .6 .9 2.3-.3 1.4-.9 .8 .7 .1-1.1 1 .4 1.2-.7-.2-1.5-1.2-1.7 1-2.5-1.6-2.3-3.1 .4-1.6-.9-.5-1.2 .6-2.3-1-.9 3.3 .3 .6 1.1 1.1-.1 3.3-2.2 .9 1 1-1.1 .5 .5 1.7-.6 1.8-2.1-1.3-.9 .4-1.1 3.4-2.4 2.7-1.1-.4-1.3 1.4-2.6 1.4-1.1 5.9-.7 .5-2.4 3-1.6 1-1.4-1-.9 .1-.7 2.6-1.3 .9-1.5 1.3 .3 1 1.6 2.6-.1 4.8 1.1 1.4-.7 .1-2 .5-.5 1.9 .1 .1-1.7 .6-.3 .9 .3 3.2-1 1.4 1.6 1.3-.6-.1 1.3-1.7 1.3 .6 2.3 1.9-1.6 1.1 .4 2.3 3.8-1.2 .5-1.9 4 .9 .5 2.2-1.3 1.9 0 3.3 1.1 1.7-.8 2.8 1.8-.1 1.7 1 1.3-.1 1.5-1.4 .1-3.8 4.7 .5 2.2 3.2 3.3 .4 1.3-1 .1-2.3-.9-.3-1-2-1.4-1.4 .3-.8 1-4.5 1-1.4 1.2-1 2.1-1.6 .9-.8 1.5-.9 .4-.5 .9-1 .2-.8 1.7-1.8 1-.7-.2-.9 .9-.8 2 .3 2.6 .8 1.2 .1 1.3 .9 .7-1.7 2 .4 2.6-1.6 2.6-2.9 2.7-.4 2.8 1.8 .7 .5 1.5-1.2 4.4-.8 .4-2.2 5.5-1.4 6.9-2.9-.9-1.3 .2-1.3-.8-3.2 .9-1.2-1.5-.8 .2 1.3 4.5 .8 .8 0 7.8-1.1 1.8-1.3-.6-.4 .4 .6 2.1-1.1 1.6 0 1.2 1.9 5.9-.6 .5 .3 .6-1.6-.1-.3 2.9-.9-.2-.3 .9-.7-1.2-2.1-1.3-.2 1.9-.9 .7-1.9-10-1.1-2.4-1-.7-.6-6-1.6-3.4 0-1.4-.8 .9-.6-1.1-1.6 1.4-1.3-1.1 .5 3.2-1.5 1.5-.7 1.8 .8 2.6-1 1.4-1.5 .8-.8-.6-1-2.6-1-1-.4 .5 .3 2.3-.7-.5-.7-3.5-2.2-3.7 .5-.6-.6-.7 1-1.6-.2-1.1 .6-1.2 .9-.2 .1-1.4 2.8-.2 .5-1.7 1 .9 .3-1.3 1.9 .9 .1-2.6 .9 .3-.4-.8 1.5-.1 .5-.5-.1-1.6 .6-.7 .6-3.1-.3-1.6 2.1 .6 1.2-.5 0-.9-2.5-1.8-3.5-1.2-3.8 .5-1.1 .7-1-.4-1.6 .4-2.6-.7-5.1 1.3-2.5-.2-3.3 .6-5.9-1.7-1.1 .3-.4-1.3 .3-3.6-.9-2.5 .4-2.4-.9-.6-.6-1.6-.8-.2-.1-.8-1.1 1.2 .6 .3-.5 .5 .6 .1-.7 1.7-.8-.5-1.9 .1-2.8-1.9-.8-1.9 .4-.6-.8-.7-1.3-.7-.6 .8 1.5 1.1 .2 .9-1.8-.5-.6 .8-1-.9-1 .5 .5-1-.8-1.2-3.2-1.6-.3-1.1-.8 2.3 1.9 .1 .5 1.4-.8-.1-1.1 1.2-.1 .9-2 1.2-.9 3.3 .2 1.1 .6 .7 1.6-.3 3.7 3.9 1.8 .4 1.2-.7 1.1 2.4 1.8 .5-.6 1.7-6.1 .1-.1 1.9-1.2 2.6-1 0-.5-.9-1.1 .5 .4 .9-1.1 1.4-.3 1.5 .8 .6 .5 1.4 4.8 2.3 2 .2 .3-.7 1 .7 .2 1-.8 .9 0 1 .7 .6 0 1.6-1.7 1.1-.3 3 2.4 2.3 .7-.4-.8 3.4 3.4 .5-1.2 1.9-.1 1.4 1.5 1.7-.4 1.5 .7 2.2-.3 .5 .6 .2 .7 3.4 1 1.8-.5 1 .5 2-.7 .5-1.1-1-.3 .2 1.6 1.6 1 3.2-1 .3-1.5-.6-.5-1.6 .1 1.8-.7 .3 0-1-.1 1.7-1.1 0-.4-3.7 .7-2.5-.7-.8 .6-.8-.8 .7 .5 .6-.4 1.3-.8 .1 .2-3.7-1 5.1 .1 1.1 .7-.2 .2 .4-.6 2.8-.5-.3-.3 .8-.3-.5 .4-3.3-.7-2.2-.2 4.6-.8 .4-.1-1.4-.8-.2 .3 .9-.5 .6-.3-2.1-.5-.5 .8 3.2-.7 .2-1-1.4 .3-1.8-1-2.3 .9-1.8-.4-1.2-2.5-.9-1.4-2.5 .9 2.5 2.2 .8 .4 1.2-1.5 1.1-.6 2.4-1.9 1.8-1.6 1.1-6.4 1.8-3.6 3.4-.9 2.2 .1 1.3 1.8 3.7-1.1 .5 1.4 .3 .2 .6-.8 .2 .8 .3 .6-.4-3.7 3.1-.3 1.7 .9-.3 0-.7 .2 .3-1.4 1.8 .8-.3-3.4 2-1.2 2.3 .4 .3-2.8-.8-.8-1.1 .2 1 2.8 1.4-1.4 .8-10.2 3.9-.7-.5 1.9-.7-.1-1.8-1.8-.2-2.2 1.7-2 3.6 .3 .7 1.4-1.1-.6-.4 .7-.4 0-.7 .8 .2 1.1-.7-.1 1-1.2 .3 .6 .3 3.1-1.7-5.1 3.2-5 5.1-.7-.3 .1 1 .5-.3-.5 1-4 5.6-2.3 1.6 .3 .3 1-.7-2.6 2.5-.4 1.1-4.5 2.4-3.9 3.4-.3-.3 0 .8-1.4 2.1-.6 .4-.7-.3 .7 .7-1.1 .4 .4 .6-10.2 5.6-2.1 2.3-.8 1.9 .2 .6 1.2 .3-.1-1.6 .3 .7-.4 3.2-.3 1-.4-.2 .3 .6-7.3 3.7-2.7-.6-1.9 .4-.1-.6-2 .8-1.5 5-2 1.8 .2 .9-1.4-1-.2-2.5-.1 1.9-1.1 2.5-.4-2.3-1.4-.3-3.8 1.5-1.5 1.4-.9 2.8-1.6 2.7-.5 3 .7 5.3 1 1.5-.5 .5 .7 0-.3 3.1-.6 1.2-1.1 .7 1.2-.3 .2 2.8 1.4 3.2-.4 1.5 1.3 3.5-2.4-4-.1 1.5-.5-1-.6 1 .9 1.7 2.8 1 .1 3.2-2 9.3-1.2 2.4-2.1 2 .9-.4-2 3.1-1 3.5-.5 2.7 .9 2.7-.9 .1-1.1 1.1 1.2-.9 1 .3 .3 14.6-.8 .3-2.3-.8-.2 .2 2 .8-2.8-.6 .4-.6-2.6 .2-1.6 1-.7 1.2 .6 1.8-4.1 5.1-1 2.7 .7 1.3 1.6 1.2 3.7-.3 .1 1.1 1.4 1.1-2.2-1.2-4.2-.4-8.1 2.4-3.2 3-.3 1.8 .7-.2-1.4 1.5 .2 2.3-1 1.8-4 2.4-2.5 .6-.4 .8-.8 .1-2.8-.8-4.3-3.4-6.2-7.7 1-.1-.6-.3 1.1-.3-.3-.3 .5-.3-1.2 .1-.3 .7 .1-.6-.6 .7-.9-2.4 .3-.8-.2 .3-.7-1.3 .4 1.4-1.1-2.5-1.6-8.8 .6 .3-.4 .3 .4 .9 .4-.5 .3 2.5-.2-2.2 .5 .6 .5 1.9-.5 2.2 1.4 .4 .6-.5-1.3-.5-.2-3.8-1.5-1.9-.5-1.8-.5-.2 .5 1.8-.8-1.6-.1-1 .9-.9-.6-.4 0 1-.6-.3-3.1-7.7 .3-.4-.7-.8-2-7.3-1.8-1.6-1.3-3.4-2.5-2.5-.2-.5 1.3 .2-.1-.7-1.3 .1-.2-.7 .6 0-.3-.4-.6 .4 .2 .6-1.1-.8-.7-3.1-.5 .3-3.6-8.5 1.5-.7-1.6 .2-1.6-7.3-.3-3.5 1-.3-.6-.8-.4 .7-.6-2.5-1.5-2.8-.9-2.9 1.1-.1-1.2-.8-.8-2.9 .5 .7 .5-.2-.9-1.4-.3 .7-.5-.1-.1-.8 .6-.4-.8 0-.3-1.5-.8 0-1.3-1.1 1.9-1.1-.3-.3-1.3 .7-1-1.1-.1-1.1-1.5-1.2 .7-1-.9-2.7-1.5-.9 2.5 .5-2.3-1.1 1-1.2-1.3 .5-.4-1.1 .3-.8 1.1-.4-1.6 .5-1.5-3.6-1.4-1.7 .3-.4-.8-.5 .5-1.8-.6 1-1-3.6 .3-.4-1-1.9 .1-.4 .9 .6-.8-1.1 .8-.2-.7-.1-.4-1.7 .1-3.4-.4-.7 .3-.7-1.1-3.2 .9 .3-1-1.5 .1-1.2-.6-1.1 1-.4-1.1-.6 .1-1.6-1.4-3.9 .5-.7-.4 .3-.3-.4-.2-1.8-.5-.4 .2-.9 1.4 .9 .1 .6 .2-1.2-1-.2-1-1.1 0-2.3 .5-.1 .9 .9-.7-1.2-.7-.1-.6-1.7 .1-1.5 .9-.5 .9 1.3 .3-1.1-.4-.8-1.2-.4 1.1-.7-.3-.3 1.4-.6-.9 .2-.2-2.3-.5 1.8-.6 .5-.2-.3-.7 1.5-.3-.7-.4 .1 .8-1.5 0-1.6-.5 .1 .7-1.3-.8 .7 .2-1.5 2.5 .4 1 1.1-.8-1.2-2.4-.6-.5-.7-.1-1.4 1.7-.6-1.1 0-.7-.8 .1 .9-.4-.3-.3-2.7 .5 .3 .1-1-.7 .4-.3-1.3 1.5-6.1 2-3.4 .3-2.8 .6-.4-.3-.9-.5 .2 .3-.8-.9 .4 .4-.9-.3-.4 .7-.7-.8 .1-.7-.8 1-.3-.5-1.2-1.4 .8 .2-1.3-.6 .9-.7-.1 1.6-1.3-1.1-1.1-.4 .3-.3-1.3 .8-.2-1.1-.4 2.4-.8-.1-.4-2 .8 .5-1 2.7-2 .9 0 3.2-1.5-2.7 .9-4.9 .1 .3-2.6 2.3-1.9-2.5 1-.5-.9 1.1-3 .8-.2 1.4 .7 .9-.9 1.3 .2 .1-.7-2.1 .3-2.4-.7-1.4 .7 0-.5-.9 .1 .1-1.5-1 1.4-1.1-.6-1.2 .2 .6 .4 .6-.4 0 .6 .8 .2-.1 2.1-1.8 1.4-.9-.5 .4 .4-.7 0 .3 .5-1 0 1.7 .3 .1 1.2-1.4-.9 .5 .9-1.2-.4-.2 .8 2.2 .2 1.6 2.5-1.1 2.5-1.6 1.7-.1 1.5-4.6 2.2-2.8 .7-1.2 1.2-4.3 1.4-2.1 .7-3.1-.4-5.1-3.2-3.5-3.4-2.9-4.6-4.6-4.8-.4-1.3-.7 .1-2.8-3.2-1.9-3.2 .7-1.7 1.2-.8-.1 1.1 1.7-.1-.5 1.2 .5 .8 3.5-.7 .6-.6-.1-.8 1.2 1.3 1.2-.6 .5-1 .7 .9 2.4-1.5 2.7-.1 2.8-4.7 1.7-.9 .1-1.8-.4-.4-.9 .8-.2 1.8-1.2 0-.8-.9-.2 .5-.8 .1-.4-.6 0 .9-3.9 .7-1.6 1.5-1.7-.4-4.8-1.6-6.3-4.4-1-1.4 .3-.6-.9 .1 .2-.8 .6-.1-1.1-.7 .2-.8-.7 .3-.1-.6-.5-.1 .8-.9-.5-.5 0 .6-.4 .1 .1-1.7 1 .1-.2-.6 2.7-2 2-.7-2.4 .4-.5 .7-2.3 .8-1.4 1.6-2.3-.5 1.7-.6-.8-.5 0-1.1-.5 .2 1.5-2.4 .4 .4 .6-.8 .1 .4 4.8 0 .7-5.1 .6 .1 .4 1.4 .9-1.2 .7 1 1.4-.3 1.2 .5 5 .1 1.9 1.6 3.2 .3 1.1-.4 .7-1.4 4.1-1.1 1.9-.2-.1 2.1 2.3 .7 1.3-.3-.1-.6 1-.8 1 .2 1.2-.7-1.3-.9-.2-1.6 1.5-1.3-1.7-3.8-.6-3.1-2.3-3.5 .3-3.9-.8-.5-1.4 .4-2.7-.5-1.7-2.7-.5-1.6 1.3-3.1 .4-4.3-1.2-1-3-.1-3.7-2.4-.4-1.1 1.2-4.3 6.2-5.9 1.6-3.2 3.1-2.6 1.5-.3 .9 .4 1.1 1.2 .8 2.8 1.4 .6 5.1-1.7 4.1-.1 3.9-1 .6-2.4 3.2-2.9 1.5-4 1.3-1.7 7.3-3.5 4.1-6.7 1.9-5.4 4.6-1.5 2.6-1.8-1-2.6 2.5-2.1 .2-1.1 1.2-.8 2-3.1 1 .1 3.2-2.6-1.4-.5-.3-.8 1.5-3.9-1.4-3.6 .8-1.6 1.8-1.7 1 .2 .6-1.1 1.5-.1 1.1-.9 1.6 .2 .2-.5 1.2-.3 .9-1.5-1.5-1.7-2.4-1.3-4-.2-.6-1.7 .7-3.5-1.2 1.2-2.7-.3-.3-.8-4.3-2.9-1.6-.1-2.1-1.6 .5-.8-.9-.8 .1-2.1 .8-2.1-.7-1.3 .3-3.9-.6-1.4-.3-3.6-.8-1.6 .7-2.5 2.1 0 1.1-2.7 3.6-1.5 1.1-1.7-.4-.7 .7-.6-3.5-2-1 .2-.3-2 1.2-1.2-.1-1-4.1-.6-1.1-.8-2-1.8 .4-1.4-.7-.7-2.4-.1-1 .4-3.1-1.1 1-1.5-.6-1.2 .6-2 1.4-.3 2.2-1.4 .3-1.1 1-.1 1.3-1.7-.1-1.4 3.9-.5 2.9 .8 2.3 0 .1-.8-1.8-1.2-.1-.6 3.6 1.2 1.1-1.1 1.2 0 2.3-1.3 1.2 .6 .1-.8 1.3-.4 1.8 .9 .5 1.2 .8-.9 2-.1 2.9 1.4 .5 2.4 1.6-.5 1.7 .6 1.6 1.5 1.1 2.5 1.9 .3 1 1.5 1.7 .2 .9 1.3 2.2 .4 1 1.2 .2 2.8 .6 .7 1.9 .6 .9 1.1 3 .4 .8 1.1 .6-.2 .5 2.5 1.6 .3 1.1-.6 1.5 .3 .8-1.1 1.7 .3 2-2.1 4.5-2.2 3.5-.4 1.8 .7 .7-.7-.1-.8 1.2-.5 5.1 2.5 1.6 .2 1.4-.8 1.3 2.3 2 1 .5 1.8-.5 .4-2.7 10.8-2.1 .2-.6 1.3-1.3 .6 .1 1.5-2.2-.2 .3 3.1-.7 .3 .1 1.1-1.1 1.2-3.1-.1-2.7 .6 1.2 4.9-1.3 .1zm191.3 273.4l .4 .3-.4 2.9-.7 .5-.3-.8-.3 .3 .3 1.3-.7-.1-.3 1 1.2 .6 .7 4.8-.7 1.5-.6-.5-.6 .4 1 1.2-.5 .4 .3 1.5-1.7 1.9 .5 .6-.7 .8 .1 1.4 .2-.8 .6 .5-.4 2.7-1 .9 .2 .5 .5-1 .4 .2-.5 2.4-1.3-1.3 .2-.6-1.2-1.1 0-1.4-.6-.4 .5-1.1 .7 .8 .1-3.7 .5-1.3 .5-.1 .2 .7 .8-.5-.5-.8 .5-.5-1.1-.8-.2-3.3 .8-1-.7-1.9 .8-.8 .3-2.1-.4-.2 .6-1.8-.3-2.8 1.2-2.9 1.2-.5 .7 2.4-1.3 .9zm17 86.4l-.1 3-.6 .2-.3 .8-1.1-2.4-.9-1.1-.8 0-.1-1.5 .4-.9 1.8-1 .8 .5zm-21.2 -50.7l .2 1.3-.7 .8 .5 .6-.5 .8-2.1 .1 .4-1.5-.6-.5-.1-1.6 .7-1 1.3-.7zm-69.4 -148.8l 1.1-2.4 .1 3.4-1.2-.1zm83.1 187.1l .4 1.2-1.4-.1-.7-.9 .8-1zm-9.5 -17.1l .4 1.2-.4 .5-1-.2-.4-1 .6-.8zm14.1 24.9l-1.5 1.7-.4-.7 1.4-2zm-3.2 -9l-.7 .6 .4-1-.7-.1-.3-1.1 .7-1.1zm-14.4 -46.2l 0 .7-1.1-.1 .5-1.9 .8 .7zm4.6 -8.1l .1 .9-1.5-1.1 .9-.8zm-67.3 -135.1l .4 .2-.2 1.7-.8-.5zm-98.8 89.2l .2 .5-.5 .3-1.1-1 .3-.5zm170.2 97.8l .5 .4-.9-.1-.6-.6 .2-1.3zm-9.2 -65.6l-.6 2.5-.1-2.3zm-58.9 -117l .6 .6-.7 .4-.4-.7 .1-.5z";
/** Neighbouring countries around India, from the same India point-of-view data */
const IN_NEIGHBORS =
  "M536.2 486.4l-2.3-5.1 1.1-1.4 2.3-.2 3.9 3.3 1.8 4.2 4.5 .1 5.4 3.2 1.5 4.9 3.2 2.7 6.3 .3 2.2 1.6-57.7 0-3.4-6.4 1.6-1.1-1-1.8-.9 .5-2.3-2.5-8.4-3.8-2.9 .1-1.3-1.7-1.1-6.2-2.8-.8-7.8-9.6-5.7-.7-4.2-4.4-9.2-6.4-5.5-8.6 0-4 3-1.4 2.5 .2 3.9 1.2 3 2.8 4.5 .6 7.8-1.5 3.7 1.4 4.1-1.8 5.6 4.4 1.5 4.6 3.9 1.3 .1 3-1.2 1.6 1.1-1.1 .7 1.3 5.3 1.7 1.8 2.5 13.7 6.1 3.4 2.9 .6 4.7-.5-1.3 1.1-.5 1.1 2.6-.1-1.8 1.2-.7 3.4 5.6 5.5 2.7zm33.6 12.7l .1 .9-2.2 0 .9-1.9zm2.6 -2.5l-.9 1.8-1-2.9zm4.3 -1.7l .5 1.2-1.5-.9zm1.9 -2.2l-.1 .9-1.4-.6zm-7 .7l-1.4 .1-.2-1.3 .8-.4zm-5.3 3.7l-.5 1.5-1.7-1.1-4.7 .7-2.2-1 1.3-1.3-.6-2.1 .9-.5 1.1 1.6 2.2-.3zm1 -2l .6 .9-1.1 .4-4.3-2.1-2.3 .4 2.4-2.3zm14 -5.1l-.6 2.5-2.7-.8 1.7-1.9zm7.1 -.1l .2 2.4-1.2 1.5-2.1-1.5 .4-1.4-2.4 1-.8-.9 1.5-1.7 3.2-1zm-30.5 2l .1 3.8-1.3 .7-2-2.1-.5-4.1zm.3 -1.7l-.2 1.3-2.2-1.7-3.3-.5-1.3-1.8 6.4 .6zm-55.4 2l .4 .7-2.1-.3zm44 -10.3l .9 1.4-.7 2.5-3.1 .9-1.5-2.2 .2-1.9 3.2-1.6zm-61.5 5.6l 0 1.6-3.2-2.2 2.5-.5zm-12.1 -2.6l-2 1-3.9-2.7-3.9-.7-1.4-2.4 1.1-.3 .1-1.3 1.8 .3-.4 .9 3.5 1.2-.3 1.2 .7-.5zm-21.2 -44.1l-.7 .9-.7-1.2zm3.1 -2.8l 0 1.6-1.8-1.5zm128.4 58.1l-1.2-.9 1-.4zm-.9 -2.3l-.6 1.2-1.2-2zm-97.9 6.2l-2.7-2 2.7-.4 1.3-1.8 1.9 .8 2.8 3.4zm63.3 -77.5l 3.7 .6 2.8 3.9 7.4 4.5 6.5 8.7 1.2 7-1.7 7.9 2.2 3.2 0 8.4 2.9 3.1 1.8 .1 2.8 4 4.8 9.2 .5 3.7-2.3 .3-.8-1.5 1.2-1-1.3 .7-1.3-1.8 .8 2.7-4.4 .6-2 1.2-.4 1.6-2.2-3.4-9.6-3.3-2.3-2.5-5.5-1.8-2.5-1.9-1.7 .2-1.4-2.5-7-2.8 1.1-2.3-1.3-3.7-3.8-4.4-3.4-1.9 .5-1-2-.2-.1-1.4 2.3-.8-3.5-1.5-1-2.1 .9-3.5-.8-.7 1-.9-.9 .1 .1-1.8-3.8-3.6 .9-1.9-1.4-8.3-.5-2.8-3.3-4.8 .1-4.4 1.5-.2 1.7 2.2 3.4 .7 1.4-.8 1.6 3.4 3.4-.6 .3 4.3-1.4 2.3 2.3 2 1.6-2.5 4.1-2.2 1.7 1.8 1.9 .1 3.2-5.4zm33 44.6l-.1 1-1.1-.3 .4-2.1zm-56.6 -30.2l-.1 2.6-1.4 .1-.3-2.6zm-6.5 -12.1l-2.2 1.7-1.4-2.3 2.7-.8zm-66.3 -302.4l-3.3-1.9-1.2 .9-3.3-1.1-5 .8 2.9-5.2-2.1-3.1-1.1-.4-1.9 1.6-.6-2.3 2-2.4-1.5 .4-1.4-1.6-4.7 1-.1 1.7-1.9-.1-.6 2.5-1.4 .7-7.4-1-2.3-1.9-3.5 2.8 .9 1.6-4 3-.5 2.4-5.9 .7-1.4 1.1-1 3.9-6.1 3.5-.4 1.1 1.3 .9-1.8 2.1-3.2 1.2-.9-1-4.4 2.3-3.1-1.5-.2-1.4-4.3-1.6-2.7 2.1-4.9-1.4-2.3 .4 1.2-2.3-6.5-1.1-7.2 4.7-5.4 7.7 .5 2.7-1.3 .4-2.1-3 1.1-4.4-.6-2.1-2.7-1.4-5.9 2.6 .1 1.2-3.5-.4-1.3 1.5-4.4 .3-.1-.7-2.6 .5-6-3.6-1.6 .1-1.4 2.8-2.9-1.2-.6-2.1-1.1 1.2 .7 2.1-1.6 .6-3.9-6.1-.9 1.2-6.2-.3 .4-4.3-1.3-.5-2.9 1.4-4.6-2.5-3.1-2.8-1.6-4.4-2.1-.3-3.3 1.9-1.5-.3-4.4-6-1.3 .6-2.8-1.1-3.7-3.6-4.8-1.8-1-3.8-5.6-1.1-1.2 1.3-1.5-.6-.4 3-1.6 2.1-1.5-.1-1.5-3.3-4.6-2.8-5-1.4 .6-2.3-.9-1-3.9-2.3-3.1 .3-2.1-1.2-3.2-5.8-.8-.3-1.8 2.7-2.1-.6-.5-2.8 1.4-1.4-1.7-2.3 .9-2.7-3.4-3.7-.8-4.2 3.9-1.5 .7 2.5 2 1.6 4.5-3.4 1.4 .8 2.1-2.7-3.3-3.7 1.4-3.6-4.2-.5-2.1-1.4-.2-3.3 1.3-.1-1.4-4.4 .6-.9 5.4-.1 1.7-2.6-.3-3.1 2.2 .2-.1-1.5 1.9-1.9 2.1-.2 3.1-11.1-.4-1.9-2-1-1.3-2.3-3 .6-4.7-2.5-2.2 2-5.3-.3-6.5 4.3-6.7 .8-.5-2.5-1.4-.9-5.8-2.1-1.8-4.7-7.7-3.7-2.7-4-3.3-.1-.8-2.7-2.8-1.2-2.6 1.1-.8-1.5-3.1-.3-1.6-2 4.1-1.7 1.8 1 3.2-2.2-2.9-2.9 .9-2.3-1.7-4.4 .6-5.4-5.3-3-2.3-.1-1.1 1.9-2.5-1.1-1.1-3.8 1.7-1.4-2.2-3.7 .5-2.9 2.3-.3 1-1.6-.8-3.2 2.1-3.2 3.5-.3 4.2-3.2 1.7 .2-.1-2.6 3.8 1.1 4-2.5 1.1 4.8 6.2-1.9 .8 1.3 3.3-3.5 2.7-5.5 13-.2 3-3.1 .1-1.5 3.2-2.1 11.6-4.8 1-1.7 4.1-.4 0-4.1 359 0 0 253.2-1.6 .6 1.3 .7-1.3 1 .2-.8-3.1-1.9-5.2 1.9-1.3-1.5-3.6-.6-.2-1.7-3.7-.4-.7 .8-.7-3.7-2.2-2.7 2.3-5.7-4-1.1-2.7 1.6-1.9-1.4-3.2 1.7-4.2-1.5-3.9-3.7-.9 1.8-3.9 2-.7 1.3 .7 2.2-1.3 1.7-1.8 .1-2.3 2.6-1.6-1.7-1.8 .8-1 4.3-4.6-3.4-1.2 3.3-2.9-2.5-2.8 5.7-7.7-3.6-2.4 5.5-2.9 0-1.4 1.2-2.5-1.1-1.7 3.6 4.9 8.2-.7 .9 .2 3.5 1.6 1.1-.7 1.4-3.2-1-3.4 1.3-3.2-7.8-5.3 5.1-3.6-.4-2.2 1.7-1.1-1.5 .5-1.5-2.6-.6-.7-4.6-10.3-.1 2-5.1-1.1-3.4 1-2.8 1.6-.2-.8-1.8-2.2-.7-1.3 1.2-4.7-1.1-.1-3.2-1.6-1.6 .8-1.2-1-2-1.7-.3-.4-2.3 2.2-2.9-3.4 1.4-6 .5-5.6 4.3-1.5-1.1 2.2-3.2-1.5-3.9-1.7-.2-.2-4 2.7-1.9-1.3-2.9 1-2.6 1.4 .3 1.5-1.7 .6-4.4 2.2 .5 1.8-4.1 2.2-.7-2.2-3.3 1.8-1.2-.9-1 .2-7.8-2.7-11.1-3.2-.8-.1 1.9-1 .4-3.2-5.8-.2-2.4-3.1-2.6-1.6 .3-1.5-2.1-1.7 0-.5 3.3zm-83.3 10.8l 2.3-.4 4.9 1.4 2.7-2.1 4.5 1.8-.8 1.3 1 .9-.2 3.3 1.7 1.1 3.7-.1 1 2-1 2.8 1.4 2.9-2.2 .3-.1 1.1-.8-.7-3.7 1.2-1.3-.9-1.4 1.5-7.2 .7-4.7-1.5-2.6 2.3-3.8 1-6.1-1.8-3 .7-2.5-2.1-.7 .6-1.4-3.7 2.9-1.9-.5-2.7 6.6-9 4.1-2.8 3.8-.9 .9 1.3 3.7 .1zm-426.4 18.8l .8 1-1.4 .6zm-.5 -10.7l 2.1-2.5-.1 .8 2.4 .3-1.2-.3 1.1-2.2 1.6 .7-1.4 1 1 .7-.4 1.2-1.7-.7-.1 .9 1.6 .4-1.2 .7 .6 1.4-2.9 4.1-1.5-.9 1.3-4.7zm1.1 15.9l 1.7 7.2 5.4 8.8 13.8 7 3.7 .3 1.7 1.6 7.6 15.2 3.9 1.8-.8 3.3-7.4 10.3-7 4.4-5.5 8.5-1.1 .7-3-1.1 1.2-2.5-.7-.5-5.2 4.3-3.2 7.2 .6 10.3-1.8 .8-6.4-.6 0-85.4zm22.4 66.2l .4 1.7-4.5 4.2 .4-2.8 3.7-4.1zm176.2 -257.8l-3.6 .2-.9-2-1.6-.5 .1-1.5 4.6-3.3-1.3-.6 .8-.4-3-3.5-1.5 2.2-6.3 2.8-3.6-2.3-.8 2.5-1.2 .3 .3 5.2-7.6-.2 3.7 .6 .5 1-2.2-.2 .8 2.8-1.2-1.5 .2 1.4-.6 .8-1.2-.5-1.7 4.1-8.5-1.9-2.6 .9-2 4.3 3.2 1.5 .1 2 4.4 .6 .6 1.9-1.3 .7-.5 3.5 2.7 5.3-6.9 8.5-1.1 4.6-2.9-1.6-2.9 1.1-2.4-3.1-5.7-.5 2.5-8.4-7.6-4.7-3.1 .1-12.5-12-2.1 0-14.2-15-1.2-1.9 .1-5.9-1.6-1.2-1-3.2-.6-5.9-3-2.7-3.2 1.3-3.1-1.3 59.4 0 .8 8.8 12.8 .7 1.8 2.6-1.9 2.9 4.6 3.6 1.7-.2 0-4.3 5.4-3.6 .4-2.3 3.9-1 2.6-2.5 3.1-.4 5-4.3 7.7 0-2.4 .7-.5 1.5-1.8 .3-5.6 4.7 2.9 1.8 2.4-.7 .7 3.3 4.2 2.1 .4-1.1 .6 1.1 1.5-.1 .3-3 1.8 .4 1.1-3 1.7 5 3.1 .3-.2 2.6 1.9-.9 3.3 3 5.1 1.1-4 1.8-1.9 2.1-2.8-1.5 .2 3-2.3-1.1-2.4 1.8 .5 1.1-1.9-.2-1.5 1.3-.7-1.6-1.3 .7-2.7-1.9zm2.1 2.8l .8 0-.6 2.2-2.2-.1 0-3.6zm97.8 -28.4l-.3 1.9-1.7-1.9-102 0-5 4.3-3.1 .4-2.6 2.5-4 1-.3 2.3-5.4 3.6 0 4.3-1.7 .2-4.6-3.6 1.9-2.9-1.8-2.6-12.8-.7-.9-8.3zm-99.9 25.6l-3.3 1.6-2.3 2.6 .7-1.7-5.3-2.9-5.4 .7-.5 2.8-1 .3-.9-1.4-1 2.2 .2 4.4 9 .2 .8-.9 .2 1.4 2.8-.9 1.5 .6 1.4 2.7 2.3 0 1.4-1.6 4.1-1.1 .4 2.2 2.4 .3-.1 2.4 3.4-1.1 1.8 2.6 1.9-2.1 8.5 .4 4.8-1.2-.2 3.5 2.2 3.3-1.7 1.4 1.3 4 2.3 .9 1.1-1.9 2.3 .1 5.4 3.1-.7 5.3 1.7 4.4-1 1.8 3 3.4-1.1 1.2-2.1 1-2.5-2.3-3.8-.6-6.9 2.6-1.3-.7 1.9-2.2-5-.8-5.9 3.1-1.7 2.6-4.5 .6-5 3.4-2.1 0-2.1-5.4 2.8-11.4-3.7-.7 1.5-4.4-4.3-3.4-3.2 .7-2.5 3.8-3.5 2.2 .9 3.4-1.6 2.2-2.6-1.3-4.3 .1-1.8 1.7 .3 3.1-1.5 1.5-4.5-3.4 .2 .8-.8-.8-.3 1.1-1.6-.5-4.6 2-.2 1.3-3.1 .8-2.4-2.7 .9-4.9 4.3-5.8 1.4-.5 1.6-3.5-2.7-4.8 .5-3.5 1.3-.7-.6-1.9-4.4-.6-.1-2-3.2-1.5 1.2-3.5 3.4-1.7 8.5 1.9 1.7-4.1 1.2 .5 .6-.8-.2-1.4 1.2 1.5-.8-2.8 2.2 .2-.5-1-3.7-.6 7.6 .2-.3-5.2 1.2-.3 .8-2.5 3.6 2.3 6.3-2.8 1.1-2.1 3.9 4.4-4.6 3.3-.1 1.5 1.6 .5 .9 2zm-5.4 4.5l 2.2 1-1.4 .7zm464.3 301l-3.8-2-.4-1.6-1.1 1.8-1-.1-2.1-2.8-.9-4.6-1.5 .2-2.3-3.8-1.2 .6-6.8-4.8-4.4-6.5-1.2 .6-2.9-1.7-1.5-1.9 .9-2.5-1-1-5.3-.5-12.1-5.2 2.7-3.1-1.6-2.6 2.9-.9 5.1 .6 2-3-.5-1.6 1.9-1.7-.9-2.4-3.3 0 0-1.8-4.2-.7 2.7-3.5-7.3-3.3-3.6 2.3-1 2.9-3.3-1.7-4.1 .1-5-4.9 1.5-4.9-.7-2.2-1.2 .7-.7-1.8-.4 2.3-1.2 .5-1.3-3.3-7-6 1.2-.4 2.4-5.5 7.5 3.6 3.1-5.7 2.8 2.5 1.2-3.3 4.6 3.4 1-4.3 1.8-.8 1.6 1.7 2.3-2.6 1.8-.1 1.3-1.7-.7-2.2 .7-1.3 3.9-2 1.1-1.9 3.7 3.8 4.2 1.5 3.2-1.7 1.9 1.4 2.7-1.6 4 1.1-2.3 5.7 2.2 2.7 .7 3.7 .7-.8 3.7 .4 .2 1.7 3.6 .6 1.3 1.5 5.2-1.9 3.1 1.9-.7 .8-.4-1.2-1.8 .5 .4 .8-2 2.8-2.3 0 .3 4.3-2 1.7-1.7 0 .8-1.3-1.5 .4-.1 1.2-2-.2 1.4 .9-.9 .6-1.3-1.8-1.9 .4 1.6 .9-.5 .9 1.8 2.7-2.7 .7 .6 .9-1.2 1 .8-.3-.5 1.7 .9-.3 .4 2.4-1.3-.2 1.1 .9-2.3 .7-2.1 3.6-.8 .6-.2-1-1.6 1.9-1.4 4.9 1 4.6-1.9 4.4 2.5 4.4 .2-1.3 5.1 6.2 2.4 .4 1.3 1.8 .9-1.1 1.6 2.2-1 1.2 1.2 2.3-2.9-.4 3 .8 4.1 4.2 5 2.7 1.6 2.2-.7 .8 1.1-.5 0 98.2-2.3-1.5 2.3 2.1 0 5.8-5.9-4 5.8 5.7 .1 2.6-8.3 4.7-5.2 7.9-4.7 1.4 2.7-2.3-1.5 .4 .8-1.6-2 .2-.2-13.1 .3-1.7 2.1-1.5 .9 1-.3-1.4-4.9-3.1-2 1.5-1.6-3.7-1 .1 1.4-1.7 3.9-.7 2.6-3-1-2.3 .7-1 3.4 1 1.1-2 4.5-1.5 2 2.4 .6-1.1 3.4 1.3-.6-4.1-4.6-2.6-.3-3.5-.9-.8 1.8-.9 .8-2 5.8 .4-1.1-4 1.4-.2zm-29.8 89.6l .1 5.2-3.2-4.7 2-1.5zm18.7 -154.1l-.1 1.5-2-1.6zm-3.2 -.5l .7 1.2-1.5-.7 0-1.1zm8.4 -3.7l-.1 1.4-1.3 .7zm.1 -2.8l-2.2 2.7 .4-3.3zm5.8 133.3l-1.4 .2 1 4.2-5.7-.6-.8 2-1.8 .9 .9 .8 .3 3.5 4.6 2.6 .6 4.1-3.4-1.3-.6 1.1-2.4-2.4-4.1 1.5-1.1 2-3.4-1-.7 1 .7 2.6-2.8 3-3.4 .4-.9 1.7-3.4-1.7-4.1 .4-1.2-1.4-.4 2.3-2.4 1.1-2-1.5 .7-1.7 1.6-.4-.7-4.5-2.4-1.1-1 4.2-1.7-.5-1.2 1.2-1.3-.8-.9-4 1.2-1.3-1.4-1.9 1.5 .1-2.1-2.3-1.1 .9 1.1-1.2-1 0 .2-.9 1.2-.6-1.3 .4-1.4-1.4 1.2 3.5-4.2-7.5 .4-4.3-4.2-2.9-.3-4.5-2.6-3.6-.6-3.7 3.7-1.5-.9-.8 1.9-1.6 2.5-6.6 8.8-4.9 3.5 .9 3.7-1.5 4.9-.2 3.1-1.6 2.6 .4 1.3 2.2 1.5-2.2 2.5 3 2.4-1.2 3 .6 2.3 2 2.3-.3 .8-2.1-2.9-4 2.6-.5 .5-1.9 2.5-.1 1-2 4.6 3.3zm-40.9 24.3l-.1 .9-1.2-1.1zm-4.4 -8.3l-.2 1.5-.6-2zm-611.9 -201.1l .9 1.7-1.2 7.7-2.5 1.6 0-14.9 1.4-2.6 1.1 0-1.2 5.6zm580.1 47.5l 7 6 1.3 3.3 1.2-.5 .4-2.3 .7 1.8 1.2-.7 .7 2.2-1.5 4.9 5 4.9 4.1-.1 3.3 1.7 1-2.9 3.6-2.3 7.3 3.3-2.7 3.5 4.2 .7 0 1.8 3.3 0 .9 2.4-1.9 1.7 .5 1.6-2 3-5.1-.6-2.9 .9 1.6 2.6-2.7 3.1 12.1 5.2 5.3 .5 1 1-.9 2.5 1.5 1.9 2.9 1.7 1.2-.6 4.4 6.5 6.8 4.8 1.2-.6 2.3 3.8 1.5-.2 .9 4.6 2.1 2.8 1 .1 1.1-1.8 1.9 2.9 2.2 .4 .1 28.2-4.6-3.3-1 2-2.5 .1-.5 1.9-2.6 .5 2.9 4-.8 2.1-2.3 .3-2.3-2-3-.6-2.4 1.2-2.2-1.9-.3-1.1 2.9-1.6 1-2.2-.7-3.1 1-3.1-2.2-1.7 1.3-2.2-1.3-.9 1.5-1.5 0-3.6-3.2-1.1-.9-1.6 .6-1.4-5-.7-.8-2.1-3.8-2.8-1.2-6.9 .2-5.4-8-5.7-4.5-5.8-1.5 .8-7.6-.8-.8 1.1 .9 .8-1.6 .8-1.1 4-2.4 .6-1.9 2.6-1.2-.2-.2-1.6-7.2-2.6-1.9 2.8-1.6-.3-.5 2.4-4.1 3.2-2.9 4.3-3.4-1.1 1-4.6 1.8-2.7-.6-3.8-1.8-1.2 2.3-3.6-.6-3.1 1.1-2.2-2.7-4.7 .8-2.6-5-.2-1.4 2.1-3.6-.1-1.7-2.9 1.4-6.3-3-2.7-2.2 2.4-.9-1.6 1.5-5.9 4.7-2.3-1.8-.2 1.9-6.1 1.5-.3 3.5-3.9 2 5 3.2-1.4 3.3 .8 .6-1.2-1.6-1.3 .5-4.2-4.9-8.2 2-3.8 1.8 1.3 1.8-1.2zm-282.2 -253.4l .3 2.2-4.1 .4-1 1.7-4.9 1.3-9.9 5.6-.1 1.5-3 3.1-13 .2-2.7 5.5-3.3 3.5-.8-1.3-6.2 1.9-1.1-4.8-4 2.5-3.8-1.1 .1 2.6-1.7-.2-4.2 3.2-4 .6-1.7 3.1 .9 3-1.2 1.7-3.8-.2-3.4 1.4-7.1-.7-2.2 .5-1.1 1.9-1.8-2.6-3.4 1.1 .1-2.4-2.4-.3-.4-2.2-4.1 1.1-1.4 1.6-2.3 0-1.4-2.7-1.5-.6-2.8 .9-.2-1.4-2.5 1-7.5-.7 0-4 1-2.2 .9 1.4 1-.3 .5-2.8 5.4-.7 5.3 2.9-.7 1.7 2.3-2.6 6.6-2.6 2.7 1.9 1.3-.7 .5 1.7 1.7-1.4 1.9 .2-.5-1.1 1.6-1.4 3.4 .4-.5-2.7 2.8 1.5 1.9-2.1 4-1.8-5.1-1.1-3.3-3-1.9 .9 .2-2.6-3.1-.3-1.7-5-1.1 3-1.8-.4-.3 3-1.5 .1-.6-1.1-.4 1.1-4.2-2.1-.7-3.3-2.4 .7-2.9-1.8 5.6-4.7 1.8-.3 .5-1.5 2.4-.7 94.3 0zm-300.7 42.7l 10.3 .3-4.5 .1 4.1 1.7 .8-7.4 3.1 .9 5.1-.5 1.8-.9 1.5-3.1 7.1-3.1 8.5 1.8 2.9-2.1 6.3 2.2 1.7-1 .9 4.6 8.1 4.1 .3 1.6 1.5 .9 4.9 0 5.1 3.2 .7 4.8 5.6 3.5 2.5 5.9 9.1 1.4-.6 7.2-1.4 2 1 1.3-.3 4.8-2.7 3.5-1.6 6.4-1.8 2.2-3.1 1.3 1.7 3.1-2.8-.3-2.1 2.1-1.1 7 4.4 2.4-5.2 5.7 1.2 11.8-1.8 10.5 9.8 3.1 .9 5.3-.6 2.3-13.5 12.2 4.8 7.6 1.7 7.4 3.3 5.1 5.7 2.7 1.9 2.8 2.3 0-.8 10.6-1.3 3.1 1.8 1 3.5-.2 1.5 2.2-1.1 .6 0 2.7-1.9 3.3-4.8-.8-4.2 .6-1.7 .6-.6 2-1.7-.4-3.9 1.6-1.7 5.5-1.3 .6-1.4 6.7-3 2.8-9.3-4.3-.6-2.6-2.1 .7 .7 1.4-2.2-1.6-.9 .7-3.8-.7-5.3-2.6-5.1 .1-2.5-2.8-4.8-1.4-3.2 .5-2.2-2.5-2.5 .4 .1-1.5-5.2-1.4-1.2-4.6 .7-1.1-1-3.7 .1-8.5-1.2-.3-.4-1.9-6.1-2-6.9 1.7zm5.5 143.8l .7 .8-2.9 2-1.8 .9-1.5-.5 0-3.4 1.4 .9zm607.2 216.7l-5-7.5-.1 2.5-4-1.4-.6-1.4 1.1-1.2-.8 .8 0-1.6-1.3 .1 .5 1.5-2.6-3.1-.7 .1 .8 1.3-4.3-2.8-4.5 2.2-4.5-.5-1.4 1.3-1.7-.5 .7-12.2-4.3 .4-1.2-1.3-.4 1.5-3.8 .5-3.9 3.4 2.2 3.3-1.4 5.8 1.5 6.5-5 12.9-.2 6.6-1 .1-2.3 5 .8 2.3-1.8 .4 1.5 1.5-1.2 2 .2 4.5 2.9 5.2-1.1 .9 .3 1.5 2.7 .2 1.1-1.4 4.4-.7 2.3 9.5 2.6 2.7-.3-1.7 .7 .1 1.5 2.4 3.2 11.5 2.1 3.7-2.1-.8-.8-4.1-1.6 .7 0-3.6-2 1.2 .8 2.8 3.8 4.5 1.7 0 .3-1.1 2.7 3 2.7 1.1 5.5-.6-.9-1 3.9 1.2 3.2 4.3 4.4 2.9 0 2.3-3.2 5.4-1.9-.1-1.7-1.8-4.1 2.2-1.8 2.4-2.1-1.9 1.4-2.3-.3-4.3-3.4 .6-1.6-3.4-1.4 .8-3.4-.7-1.9-2.2-1.3 .2-.3 3.6-6.5-5.4 .6-3.5-2.7-.7 .5-2.6-.7 1.1-.7-1.1-.4 1.6-1.3-.5-1.5-4-2.3-1.8-.5 1.1-.8-.3 .3-2.9-2.3-1.5-2 .6-1.2-3.8-1 .4 .3-1.4-3 1.2 .1 2.4-2.1-.9-1.3-6.9 2-4.6-.8 .2 .7-.7-1-1.8 1.5-5 1-.3-1-.5 2.8-9.1 0-6.2 5.7-7 2.6-7.5 2.2-3.1-1.8-2.8 .2-1.6-1.2 .3-1.2-6.2-2.6-1.7-2.2-4.3-.1-1.8 1.1-1-2.2-8.8-2.3-2.8-5.6-3.5-4.6-5.5-1.5-4.1 1.3-2.7 1.5 .3 .1-1.5 2-.2-1.1-9.7 3.3-1.3 .9-4-1-1.2-2 2.9-3.4-5.8 .5-2.4-11.1-10-1.3-1.9 .8-2-2-4.6-1.9 .5-2.2-3.5 2.2 .6 3-1.6-1.8-4.7 1.8-2.9-1.1-3.9 .8-2.5 2-1.3-.1-2.3 3 1.6 3.8-.7 3.4-2.3 1.2 .7 1.2-1.2 .5-4.1 2.9 .2 2.6-1.7-1.5-3 3.1 .6 3.4-2.5 3.1 2.5 2.2-2.4 3.1 2.9-1.5 6.1 1.7 2.9 3.6 .1 1.4-2.1 5 .2-.8 2.6 2.7 4.7-1.1 2.2 .6 3.1-2.3 3.6 1.8 1.2 .6 3.8-1.8 2.7-.7 4.7 3.1 1 2.9-4.3 4.1-3.2 .5-2.4 1.6 .3 1.9-2.8 7.2 2.6 .2 1.6 1.2 .2 1.9-2.6 2.4-.6 1.1-4 1.6-.8-.8-1.2 1.8-1.1 6.3 1.2 1.7-.8 7.2 8.2 4.9 2.7 1.3 12.7 3.9 3 .8 2.1 5 .7-.6 1.4 .9 1.6 3.2 1.1 0 3.6-1.5 1.5 1.3 .9-1.3 2.2 2.2 1.7-1 3.1 .7 3.1-1 2.2-4.4 3.8-1.3-2.2-2.8-.4-2.9 1.6-4.9 .2-3.7 1.5-3.5-.9-6.3 2.8-2.7 2.3-2.3 6.4-1.9 1.6 .9 .8-3.5 1.1 .4 4.1 2.6 3.6 .3 4.5 4.2 2.9-.6 3.7zm-38.1 77.9l-1-.8 .6-2.1zm-18.6 -17.4l-1.6 2-.5-5.8 2.2 1.3zm20.9 -26.3l 0 1.8-1.5 .8-.5-2zm-.7 -2.8l .9 1.7-1.5-.6zm31.7 -31.6l .6 2-.9-.5zm-2.7 -4.4l .6 1-2 .2-.8-2.4zm-143.1 -124.1l 1.1-2.6 2.8 2.5 1.1-.5 .4-3.1 1.6 .1 .3-1.1-1.9-7.1 1.1-1.6-.5-2.4 2.3-.2 .5-4.2-.1-4.7-1.9-5.5 1.8 1.5 3.2-.9 5.5 1.5 1.4-6.9 4.2-10.3-.5-1.5-1.8-.7 .4-2.8 4.5-5.3-.4-2.6 1.7-2-1.8-3.2 .6-4.8 3.3-1.5 8-8.9 6.7-2.3 2.3 2.4 3.3 .8-4.1-6.8 3.8-4.7 1.4-.1-.8-4.5 1.4-1.4 .7-3.5 7.7 4.6 .2 2.4 3.2 5.8 1-.4 .1-1.9 3.5 1.1 2.8 13.2-.6 5.4 .9 1-1.8 1.2 2.3 3.1-.9 1.1-1.4-.2-1.6 3.9-2.4-.3-.6 4.4-1.5 1.7-1.4-.3-1 2.6 1.3 2.9-2.7 1.9 .2 4 1.7 .2 1.5 3.9-2.2 3.2 1.5 1.1 5.6-4.3 6-.5 3.4-1.4-2.2 2.9 .4 2.3 1.7 .3 1 2-.8 1.2 1.6 1.6 .1 3.2 4.7 1.1 1.3-1.2 2.2 .7 .8 1.8-1.6 .2-1 2.8 1.1 3.4-2 5.1 10.3 .1 .7 4.6 2.6 .6-.4 1.8 1.4 1.3 1.8-1.8 3.6 .4 5.3-5.1 1.5 2-1.8 3.2-3.3 1.9-1.9 6.1 1.8 .2-3.6 1.2-1.7 2.1-.8 5.5-2.3-1.5-3.4 2.5-3.1-.6 1.5 3-2.6 1.7-2.9-.2-.5 4.1-1.2 1.2-1.2-.7-3.4 2.3-3.8 .7-3-1.6 .1 2.3-2 1.3-.8 2.5 1.1 3.9-1.8 2.9 1.8 4.7-3 1.6-2.2-.6 2.2 3.5 1.9-.5 2 4.6-.8 2 1.3 1.9 11.1 10-.5 2.4 3.4 5.8 2-2.9 1 1.2-.9 4-3.3 1.3 1.1 9.7-2 .2-.1 1.5-1.5-.3-1.3 2.7 1.5 4.1 4.6 5.5 5.6 3.5 2.3 2.8 2.2 8.8-1.1 1 .1 1.8 2.2 4.3 2.6 1.7 1.2 6.2 1.2-.3-.2 1.6 1.8 2.8-2.2 3.1-2.6 7.5-5.5 6.6 .1 4.8-2.4 5.4-2-10 1 .2 1.2-2.4-.7-.4 1.7-.8-.9-2.8 1.2-2.1-1-1.5 1-1.1-.8-2.6 2.1-1-1.6-.6 .3-1.4-1.7 2.5-1.1-1.5 1.3-1.2-2.1 .2 2.2-1.9-1.4-1.8 .9-1.6-2.3 .2 2.2-1.7-1.5-1 1.3-1.3-1.2-.5 .7-2.5-1.1-.5-1-5.8-5.2-6.9-1.1-4.8 0 7.5-1.7-6.5 .4-2.3-3.6-6.5 .7-1 1.2 .9-1.2-2-1.3 1.2-.9-2.1-2.2-13.4-2.4-2.9 .3-5.9 1.3-1.3-4.8 1.6-3.1-5.8-.5-2.3 1.3-.4-1.7 .5-3.8-4.9-.7 1 1.3 .9-.7 1.6 1.1 2.5-2.5 6.7-3.1 1.7-2.4-1.4-.7-2.2 .7-.9-1.5 .8 2.5 4.8-2.6 1.6-1.6-.8 1 1-3.4 2.7-1.1-1-.5 4-3 3.5-1.7-.1 .5-5.8-1.6 5.3-1.2-.4-.6-2.8 1.6-1.5-1.2-.3-1 4.9-2.5 .5 .6-.9-.9-1.3 1.1-1.4-.9-1.1 1.5-1.9-1.7 1.4 .3 1.7-1.7 2.7-1.7-.7 2.3-3.6-2.8 3.4 1.3-2.7 .3-5.7-.8-.1-.3 3.9-.1-1.2-1.4 .9-1 3.2-2.4 1.6-.2-7.8 .9-.4 .2-5 1-.7-.4-3.3 1.1-.2 0-1.8 .6 .3-.8-3.7 .8 .1-2.8-6 .5-1.2-1.1-2.3-1.3-.1 1.2-.9-4.1-5.5 1.7-.3-1.8-1.6-1.5 .2-.3-7.4-.2 2.6-.7 .9-.9-.6 1.3 3.1-.6 1.6-3.5-2-2.9-4.1 .8-1.5 3.9 2.4 1.8-2.3-.1-1.1-3.5-2 .8-1.7-.5 1-.2-1.2-1.9 .8 1.5-3.1-2 .9-.9-1.6-1.3 .6-.6-1.7-.2 .9-.4-1-.8 .8-1.9-.5 1.6 3.4-1.8-1.9 1 2.5-3-4.3 1.9-1.3-1.6 .9 .6-5.7-2.2 6.3-1.3-1.4 2.1-1.4-1.7-2.3-.7 .6-2.1-3.3 1.8 6.1-5.1-5.8-3.3-8.2 1.7-2.4 2.7 1.2 .8 1.5 .7-.5zm90 159.4l-2 3.1-.2-1.6zm-1.5 -.9l-.2-1 .9 .3-.6 1.8zm.3 -10.1l-.1 2-.9-2.5-1.7 .1 1.2-1.5zm-1 -13.5l .4 4-1.3 1zm3.5 -.5l .3 3.8-1.4-.3-1.1-3zm.7 -2.4l .8 .4-2.4 .9-.8-3.1zm-7.7 -4.7l-.8 1.4-.8-.5 .1-.9 1.2 .1 .3-1zm5.1 -3.7l 0 1.7-1.9 2-.2-5 1.6 2.1zm-2.9 -6.8l .3 2.4-1.1-3.4 .2-.8zm-49.9 -34.9l-.2 2-1-.1zm-2.5 -3.8l-.3 2.1-2.8 3.6-.3-2.2zm38.6 -6.9l-.3 3-1.6-3.3 .8-1 1.2 .3zm-53.8 -28.1l 0 1.6-1.1 .2-2.4-2.5 1.8-.7 1.6 .4zm2.3 -8.9l-2.1 2.2-2.3-2.9 1-1zm-21.2 -34.2l 1.5 9.7-.7 .5-.8-1.5-2.7-1.2-1.7 2.4 2.5 7.7-5.6-9.4 .7-3.8-.5 .8-.1-2-1.1 .2 .5-1.4-2.1-4 .9-3.5-1.3 2.7-1.8-4-3-3 .2-2-1.9 3.1-1.8-.3 1.1 1.1-.6 1.4-1.5 .1-1.1-1.8 .4 1.3-1.2 .1-4.6-6.4-.7-5.4 1.3-1.3-1.3 .8 0-1.7-1.8 .5 1.4 .5-.2 2.2-3.9-.7 4.8 2.8-.3 2.1-1.6 .5 1.4 2.2-2 2 1.6 .6-.5 3.1 1-1.3 1.2 1.5-.4 3.8-1.8 1.7-.4-2.8-1.1 6.2-2.3 .5 .3-1.4-1.2 1 2.4-4.5-2.4 2.8 .1-2.4-1.4 2.3-1-3.8 1.5-3.1-1.7 1.1 .3 4.6-1 .3 1.3 2.6-2.2 .9-.9-1.3 .9 1.9-1.4 1.3-.9-1.5 .8-7.4-.9 5-1-4.3 .3 7.2-1.2 .6-.4-3.2-.5 4.2-1.1 .4-4.4-12.3 0-4.2-1.5-1.7 1.3-3.3-3.4-.5 .8-3.4-3.1-1.9 .3-3 1.7-1.1-.1-5.1-3.3-.2-4.8-2.3-1.3-2 1-3.8 2.6 .4 1.3-4.5 6.1-.1 .6-1.7-1.8-.5-1.1-2.4-3 .3-3.7-3.9-2.2-.4 .7-4.4 4-3.2-.5-1.4-1.9-.1 .8-2.3 3.5 2.7 .3 2.2 4.4 .1-1.7-2 .6-.8 1.3 .7 1.2 3.2 2.8 1.9 2.7 .4 1.1-3.8 2.4 3.2 .6 9.8 7 1.4 10.9-1.7 5.2 .7 4.9-1.2 6 3-1.2 1.4-2.1-.6-.8 7-2.5 1.1-.1 2.6-1.9-.9-.3 1.3-1-.9-.5 1.7-2.8 .2-2.4 5.5 3 8.5 .7 .5 .1-2.8 2.8 4.2 2.5-2.2-.8-2.6 2.2-3.3-.5-3.2 1.3 1.1 1.6-1.4 .6 1.1 .8-.9zm-8 3.7l .7 3.3-1.2 .7-.6-3.4 .5 .5zm-.8 -1.4l-.5 2-.2-2.3zm-18.9 -1l .7 .9-.8 1.1zm1.4 -.3l-.7-.3 1.5-1.2zm7.5 -4.8l .6 1.8-2 2 .4-4.2zm3.8 -3.5l 1.3 2.5-1.4-.7zm-8.6 1.9l .9 .8 0 3.6-2.2 2.8 .1-5.4-1.9-3 .1-2.2 .9-.5zm-2.2 -4.8l-1.5 2.1-.9-.8 .2-1.3zm.2 -1.5l-2.1-.1 .9-.9zm-199.1 -192.3l-.1 .8-1.6-.5-4.2 2.3-4.4-1.3-12.1 .4-4.6 1.3-4.7 2.9 0 1.2-1.9-1-.7 1.8-4.7 3.6 3.1 3.7 1.4 5.2-1.2 1.7 1.1 1.7-2.2 3.2-4.8 3.5-.3 1.6-1.3 .3 1.8 2.6-1.1 4.2-6.4 1.1-7.4-1.6-.4 1.2 1.1 2.5 1.8 .7 1.6 5.7-3.8 2.4-6 .9-.4 2.4-1.3 1.1 .5 1.7-2.6 2.5 .2 7.4-3.5 3.4-2.8 .8-1.3-2.6-2-.8-1.1 .5 1.4 .4-.5 .4-4.1-1.7-2.3 2.4-4.9 1.1 .3 1.7 1.9 .4-.2 .8-5.1 1.3-3.7-.7-.9-1.2-3.1 1.4-2.1 2.8-2.3 .6-3.1 11.9 1.3 1.5-2 1.6-14.4 2.6-6.7-1.2-3.8 .8-1.2 1.2-6-2.3-13.3-.4-18.5-8.9 13.5-12.2 .6-2.3-.9-5.3-9.8-3.1 1.8-10.5-1.2-11.8 5.2-5.7-4.4-2.4 1.1-7 2.1-2.1 2.8 .3-1.7-3.1 3.1-1.3 1.8-2.2 1.5-6.1 2.8-4.8 3.3 3.2 4.5 .5 2.2 2.4 .2 2.2 2-1.7 2.9 .8 4.8-2 .3-2.6 1.7-.8-.9-2.4 3.7 .3 5.5-1.5 1.7 .6 .4-1.5 5-1.7 5.1-11.3 3.4-1.2 5.3 .2 3.1-4.1 5.4 4 8 .1 2.4 3.1 2.9-1.1 2.6 1 .1 1.7 2.5 2.8 7.8-4.2 1.6 .5 .3-1.1 .8 .8-.2-.8 4.4 3.4 1.6-1.3-.4-3.1 1.6-1.8 4.6-.2 2.6 1.3 1.6-2.2-.9-3.4 3.5-2.2 2.5-3.8 3.2-.7 4.3 3.4-1.5 4.4 3.7 .7-2.8 11.4 2.1 5.4 2.1 0 5-3.4 4.5-.6 1.7-2.6 5.9-3.1 5 .8-1.9 2.2 1.3 .7 6.9-2.6 3.8 .6 2.5 2.3-1.8-1-4.1 1.7zm-151.3 5.4l .3-3.8-1-1.3 1.4-2 .6-7.2-9.1-1.4-2.5-5.9-5.6-3.5-.7-4.8-5.1-3.2-4.9 0-1.5-.9-.3-1.6-8.1-4.1-.8-4.6-1.8 1-6.3-2.2-2.9 2.1-8.2-1.9-7.4 3.2-1.5 3.1-1.8 .9-5.1 .5-3.1-.9 3.3-16.5 3.1-5-2.4-2.9 .9-2.2-1 2.1-.2-2.3-.6 .5 .5-2.2-4.3-.8-.4 2.3-.1-3.2 3-3.2-1.1 1.8 3.4 1.6 .3-.8 1.6 .5-1.4-2.7-1.4 .1 .1-1.7 2.8-2.3-1.7-.9-1.5 .6-3.4-2 .2 4.2-1.6-4.3 95.9 .6 2.6 3.7 0 4.3 1 3.2 1.6 1.2-.1 5.9 1.2 1.9 14.2 15 2.1 0 12.5 12 3.1-.1 7.8 5.4-1.7 2.2-.3 4.6-1.1 1.6-3.3-1-4-3.3-3.1 4.1-5.3-.2-3.1 1-5.4 11.5-5 1.7-.4 1.5-1.7-.6-5.5 1.5-3.7-.3 .9 2.4-1.7 .8-.3 2.6-4.8 2-2.9-.8-2 1.7-.2-2.2-2.2-2.4-4.5-.5zm313.4 120.4l .6 1.2-1.8 9.4 2.8 4.8-1.2 5.1-.8 .6-1.4-1.3-3.5 1.4-2.2-.6-1.4 1.2-2.4-.7-1-2.4-3.9 2.6-5.6-2.5-3.4-.5-2.2 1.4-3.1-3.9-5 1.5-.4-1.3-1.8 .2-2.6-2.2-2.4-.3-.4-3.8-4-.8-2.2-1.9-3.4 1.2 .2 1.3-5.8-1.6-1.3 2-1.9-1.6-4.7-.6-1-2.7-3.4 .3-4.7-3.2-2.1 .9-5.8-4.3-1.2 .5-1.6-3.3-7.6-4.3-.8 1.6-2-.9-3.7-3.8 2.8-4.2-.6-3 2.1-2.7-.2-2.1 6.2-6.4 1.5 .3 1.1 2.4 1.5 .1 1.6-2.1 .4-3 1.5 .6 1.2-1.3 5.8 1.2 .8 3.7 4.8 1.8 3.7 3.6 2.8 1.1 1.3-.6 4.4 6 1.5 .3 3.3-1.9 2.1 .3 1.6 4.4 3.1 2.8 4.6 2.5 2.9-1.4 1.3 .5-.4 4.3 6.2 .3 .9-1.2 3.7 6 1.8-.5-.7-2.1 1.1-1.2 .6 2.1 2.9 1.2 1.4-2.8 1.3-.1 6.3 3.6 7.1-.1 1.3-1.5zm-171.6 -124.4l 1.8 2.6-9.1-.3-1.2 3.1-4.9 2.9-1 4.7 3.1 1.1 3.4-.3 .3 2.1 2 1.8 5.2 1.4-.8 4.2 4.5 1.8-1.4 3-3.6 1.5-1.1 2.7-2.1 0-.7 2.5 1.7 6.6-.1 11 8.3 5.4 2.7 .3 1.2-1.2-.1 5.2 4 .2 3.9 3-.9 1.5-5.6 1.6-3.4 2.6-.8 1.6 1.4 3.6-1.5 3.9 1.7 1.3-4.2 2.5-5.9 7.1 1 2.6-7.2 3.3-6 12.1-7.3 3.5-2.8 5.7-3.2 2.9-.6 2.4-13.1 2.8-1.4-.6-1.9-4-2.4-.1-10.9 11.7-.8 5.4 3.7 2.4 4.2 1.1-1.7 7.4 .5 1.6 1.7 2.7 4.9 .6-.3 3.9 4.6 10.4-1.5 1.3 1.5 2.5-4.4 2.2-2.3-.7 .1-2.1-1.9 .2-4.1 1.1-1.8 1.8-3.2-.3-1.9-1.6-7.6-.3-.7-1-.9 1.2-1-1.5-.7 5.1-5-.4-2 1.6-.3-.9-.3 3-1.1-.5 .6-1.3-1-1.8-.2 2.4-1.8-2.2-.4 1.4-1.4-.6-.1 .7-1.1-.2 .4-1.8-.6 1.1-1.6-.7 .9-2.5-2.4-.4-.6-2.8 1.1-.8-1.1-.4-.8-3.2 .9 0-1.3-.4 1.5-1.8-3.5-1.6-4-.3 1.5-4.7-3.9-6.7-2.2 .2-1.5 1.6 3.1-.8 1.9 1.2-.1 1.1-2.9-1.3-7.7 1-3.2-1-3.1 1.1-5.1-1-1.4 2.1-.9-1.5-1.7 .3-4.1-1.9 .9-1.5-1.3-.2-.9 .4 .9 1.1-6.1-1-1.4 .9 .3 1.4-12-2.4-2.5 1.2 .3 1-1.5-.4 .7-1.1-1.9-.7-1.2 .7 .4 .8-4.7 .6 1-2.3-2.4-.5 1.9-7.8 1.3-.6 1.7-5.5 3.9-1.6 1.7 .4 .6-2 1.7-.6 4.2-.6 4.8 .8 1.9-3.3 0-2.7 1.1-.6-1.5-2.2-3.5 .2-1.8-1 1.3-3.1 .8-10.6-2.3 0-1.9-2.8-5.7-2.7-3.3-5.1-1.7-7.4-4.8-7.6 18.5 8.9 13.3 .4 6 2.3 1.2-1.2 3.8-.8 6.7 1.2 14.4-2.6 2-1.6-1.3-1.5 3.1-11.9 2.3-.6 2.1-2.8 3.1-1.4 .9 1.2 3.7 .7 5.1-1.3 .2-.8-1.9-.4-.3-1.7 4.9-1.1 2.3-2.4 4.1 1.7 .5-.4-1.4-.4 1.1-.5 2 .8 1.3 2.6 2.8-.8 3.5-3.4-.2-7.4 2.6-2.5-.5-1.7 1.3-1.1 .4-2.4 6-.9 3.8-2.4-1.6-5.7-1.8-.7-1.1-2.5 .6-1.4 7.2 1.8 6.4-1.1 1.1-4.2-1.8-2.6 1.3-.3 .3-1.6 4.8-3.5 2.2-3.2-1.1-1.7 1.1-1.4-.1-2-2.3-5.5-2-1.4 .7-1.4 4-2.5 .7-1.8 1.9 1 0-1.2 5.2-3.1 4.8-1.2zm98 417.4l-1.3 6.7-6.3 5.7-10.4 3.9-5.4-1.4-1.6-1.5-3.2-9.3-2.4-19.5 1.2-1.8-.7 4.6 1.4 .2-.4-3.2 2.1-7.1-.5-2.7 1.8-1.2 .8-2.3-.7-2.8 2-1.2-2-1.7 3.2 2 4.6 .1-9.1-3.3-.7-1.1 .8-.7 2.1 0 4.5 3.3-4.2-3.1 1.5-.3 8 7.6 .2 1.8 1.7 1.7-1.1-.3 .5 1.4 .9-.6 3.6 4.6 .2 1.4-1.6 .7 3.2 .2 1.2 4.9-.6-.9-.1 .8 2.3 1.9 2.1 3.7-1.6 .1 2.2 1.4 .3 2.3 1.2 .6zm-30.3 -27.3l 1.7 0 1 1.4zm2.5 -7.5l-.2-2 1.3 1.9zm340.4 90.7l-1.6 2-2.8-.4 .9-1.6zm-430.3 -17.8l-.5 1.1-1.1-.4z";

/** Brazil, main landmass first */
const BR_LAND =
  "M135.3 56.8l 2.8 2.4 2 1.8 .9 .5 1.7 0 1.4-.3 1.4-.8 1.3-.9 1-.4 1.6 .5 .4 .9-.4 1 1 .6 .7-1.1 .5-.9 1-.7 1-1 .7-.9 .9-.6 1.2-.7 1-.4 .9 0 .7-.5 .9-.8 .6-.7 1.3-.2 1.1-.1 1-.8 1-1 .5-1.6 .3-1.5 .7-.5 1.4-.3 1.7-.8 1.2-.8 1.2-.2 .7-1 .3-1.2-.2-.8-2.1-.2-1.4 .1-2.3-.2-1.1-.3 0-1 .2-1-.3-1.4-1.1-2.1-.9-2.2-.1-1.4 .1-1.6 0-1.1-.6-.7-3.1-2.5-1.1-1.2-.3-.8-1.3-1.5 1-.5 1.2 1.2 .9 .2 3-.1 1 .4 .9 1.4 1.7 .4 1.8-.1 1-.1 1.4 .5 1.6-.6 .9 .2 1.7 1.8 1 .7 .8 1 1.2-.1 1-.8 .2-2.9 .4-.8 1-.3 .7-.5 .8-.6 3.5 .4 3.5-1.1 2.9-1 .8-1.3 1.2-.3 1-.9 1.9 .1 1-.4 1.1-1.6 .8-.5 1-.5 1.2-1.3 .3-1-.3-1-.5-.8-.7-.4 1-.2 .8 .2 1.2 .1 1.4-.2 1-.6 1.1 .2 .6 1 1 .6-.1 1-.2 .9-.1 1-.1 .8-.4 .8-.6 .7 .2 .9 1.6 .1 1.4 .3 .9 .6 .5 .7-.4 1.3 .5 .7 .7 1.5 .7 .6-.2 .8-1 1.5-.6 .9-1.4 .9 .2 1.3 .1 1.2-.5 .7-.8 2.1-.2 1-.3 2.4 0 .9 .4 1 .8 2.4 1.4 1 .1 1.6 0 1.7 .1 .9 .8 .4 0 1 1.4 .5 .6 .7 1.1 1.1 .7 .6 .9 1 1.4 .3 1.4 .4 .6 .6 1 .5 1-.5 1.3-.4 1-.1 .1-1.6 1.2-.5 .4-.8 .8-.2 1.2 .3 .9 .3 .8-.2 .3-1.2 1.2-.2 .8-.4 1.2 0 1 0 1-.8 1-1.4 1-.6 1.4-.2 .7-.4 .9 .8 .8 .2 1.4 .4 1.6-.4 .8-.1 1 0 1.5 0 1.7 .4 2.2 .4 1-.4 .1-1-.5-1.3-.6-.6-.6-.9-.6-.6 1-.7 .5-1.4 1.1 0 1.7 .9 .8-.1 3-.3 1-.6 1.1-.5 .8 .1 1.1-.6 .9 1 .8 .6 .9-.2 .7 .6 .5 .8 1.2 .3 1.2 1 1.5 .5 1.4 .2 .9-.1 1.5-.9 .8-.5 .8-.7 .7 .4 1.8 .5 1.4-.2 .8-.5 .8 .3 .4 .7 .8 .2 1 .1 .8 .2 1.1-.3 1.4-1.1 .9-.5 .5-.7 .7-1.1 .3-1.2 1.1-2.3 .6-1.2 .5-.8 0-.8 .9-1.2 1.2-1.4 .5-.9 1.2-2.1 .6-.9 .7-1 .8-1.1 .4-.7 .9-.5 1.4-2 .1-.8 .9-.1 1.5 1 1.1 1.4 1.6 4.5 .2 4.1 .7 2.2 1.8 4.6 .1 .8 .3 1 .5 1.1 .7 1.8-.4 .8 1.1 .3 .4 1.2 .4 .7 .8 1.1 1.7 .3 1.3 .2 1.4 .6 1.1 .7 .8 2.6-.3 1.6 .1 1.1-1.6 1.2-2.7 2.3-.5 .9-1.3 1.2-1.3 2.3-1.9 2.1-.6 .6-1 .1-2.1 2-2 .6-.1 1-1.2 2.3-1 1.2-2.2 2.7-.2 1 0 1.8-1.1 1-1.1 .7-.1 1.5-.9 .8-2.3-.4-3.5 1.6-1.2 .4 3.8 .1 1.3 .9 2.6-.6 3.3-2 1.2-.5 2.5-1.3 1.1-1 1.8-1.1 1.5-1 .6 .7-.9 1.2 .8 1.2 .2 .9 .4 2 1.2 1.6-.1 1.3 1.1 .9 2 1.8 1.5-1 .9-.2 1.9-.7 1 .4 2 .6 1.5-.6 2.9-1.4-.9 2.5-.7 2.4-.5 .9-.5 2.6-.5 .7-.4 .7 1.2-.6 .7-1 .5-1.7 2.2-4.6 2.3-.9 3.1-3.6 1.2 0 .7 .9 .8 .5 .1-1 1.1-.4-1.1-.5-.3-1.2 .8-1-.5-.9 1.6-1.1-.2-.9 .6-.7 .7-.7 .8-.3 .6-.9 1.2 .6 .8-.8 .9-.3 .8 .5 .8 .1 1-.5 1 .9 .3-1.1 1.8 0 .8 .4 .8 .7 1.1 .1 .9-.1 1.4 .4 1.8 1.5 1.3 .9 1 .4 1.1 .1 1.1-.1 .1 .8 .8 .2 1-.2 .8 .9 2 .8 1.5 1 .9-.1 1.1 .3 1.1 2.2 .2 1.7 1-1 .6-1.3 1.1-.4 1.7 1.4 1 .9 1.1 .7-.6 .7 1.4-.6 .6 1.1 .5 1.1 .1 1.1-.5 .7-.9 1.2-1 .4 .6 .6 1.3-1 .7-.4 .8-.2 .5 1.1 .1 1-1.5 .4 0 .8-.7 1-.3 1.1-.3 .9-.9 4.1 1 0 2-2.1 .7-2.2 .8-2.1 .8-.7 1.4 .3-.1 1.1-.9 1.1 0 1.2 1.9-1.8 .9-.6 2.2-.7 2.9 0 .2-1 .7-.4 1.5 .2 3.2 .9 1.1 .7 1.6 .7 .9 .8 3.7 1.5 2.7 .2 1.3-.6 1.6 .8 .9 .7 1.7 .5 1.7 .3 1.4-.5 3.4-.1 4.3-.6 2.5 .2 2.9 .7 2 1.4 1.7 .8 1.1 .8 1.6 .8 3.6 2.2 1.2 1.3 2.2 1.7 2.3 .8 1.1 1.7 1 .9 2.2 3 2.7 2.1 1.7 2.1 3.4 1.5 1.3 2.2 2.3 .4 1 .3 1.2 1 1.7 .6 2.1-.1 2.4 .3 1.9-.4 4.6 1.1 .7 .4 .8 1 1.6 3.5 .8 3.8 .4 3 1.1 2.3 .4 4.3 .5 1.3 0 1.1 .5 3.1-.1 1.2-.5 1.4 0 1.1-.4 1.3 .4 1.3 0 1.1-.6 1.3-1 3.4-2.3 5.5-2.1 3.2-2.8 3.2-1.9 1.6-1.3-.2 .4 1-.4 .7-1.9 2.4-1.9 1.5-1.9 2.8-2.6 1-1.4 .8-1.9 1.5-1.7 2.4-1 .1 0 1.3-1.5 2 0-1.2-1.3 1.3 .2 1.1-.7 1.7-2.5 4.7-3 3.9-.8 1.2-2.4 2.7-1.8 1.2-1-.2-.1-2.1-1.3-1.3-1 1.1-1.1 .4 .6 .6-.6 2-.1 1.2-1.3 1.3-.8 1-.4 1.2-.4 1.2 .9-.1 0 .9-.4 1-.1 2.5 .2 1.2 .5-1-1.4 7 .3 3.1 0 3.4 .3 3.4 .4 3-1 3.7-1.2 3.3-.8 2.8-.6 3-.5 1.4-.3 1.5 .3 3.6-1.3 2.1-1.4 .7-.8 .7-1.8 2.8-1.2 4.1-.2 2.2 .1 4.7-.5 1.9-.6 1.2-.6 .8-1.7 .9-1.6 2.4-.8 2.5-1 .9-.3 1.4-.9 1.5-2.1 2.2-1.4 .6-.7 .6-.5 1.3-1.4 2.2-1.1 2.8 .2 1 .1 3.5-.2 .8-1.3 .9-4.6 1.5-1.3 .6-3 2.8-.1 1.7-.1 1.1-.6 1.1-.8-.1-4.5-.2-2.5 .2-1.3-.1-1.1-.7 .2-1.5-.9-.5-.9 .7 .3 .9-.2 1.2-1.5 .1-1.6 .4-2 .2-1.7 .3-.7-.6 .8-.2 1 .2 1.2-.3-1.8-1.2-1.9 .3-1 .7-2.2-.2-2.7 .5-.4 1.6 1 .7-1 .7-2.9 .4-2.7 2-1.1 .2-1 .9-.4 1.2-2-.5-1.8 0-1.2 .2-6.7 3.2-2.4 1.3-2.7 2.7-4.6 2.9-2.4 1.8-.8 .5-.8 .4 .8 .3-.2 1.1-1 .7-1.8 1.9 .2-1.2-.9 0-1.2-.4-.3 1.4-1.3 .4-.8-.1-.9-.7 .4 1.3 1.8 .3 1 .9-1.5 2.3-1.2 .2 .9 1-.5 2.6-1 .5 .1 1.3 .4 1.8-.2 1-.1 1 .6 1.8 .1 2 .3 1.4-.4 .7 .2 1.2-.7 2 .2 2.8-.2 2.7-.3 1.4-.5 1-1 1.4-.1 1.4-2.1 1.3-2.5 1.8-2.2 2.1-2.4 3-2.9 4.6-2.6 6.6-3.1 5-1.3 1.7-1.6 2-2.2 2.4-2.9 2.3-3.2 2-1.1 1-1.1 1.3-.1-1.5-.1-1.5 1.6 .4 .8-.8 1.1-.2 2.2-2.2 1.7-.9 .9-1.4 .2-.8 0-1.6 1.7-.2 .1-.9 .3-1.1 1.6-1 .8-1.1-.2-2.9 .9 .3 .7-1.5-.9-.8-2.7 1.4-.9-.1-.1-1.1-1.3-.6-.5-.9-.6-.9 0 1.1 .1 1.1 1.1 1.3-.8 1-.4 1.3 0 1.7-.7-.8-.2 1.8-.8 .7 0 1.5-2.4 2-2 1-.6 1.6-.3 1.2-.9 1-.7 2 0 .8 .2 1.3 .4 .8-.6 .6-.8 1.1-.7 1.2-1.5 4.6-1.4 2.7-1 1.4-1.4 1.4-4.1 3.6-.9-.3-.6-.6 0-1.6 0-3.5 .4-1.1 .8-.6 .8-.9 .9-1.1 .8-.9-1-1.2-1.2-.4-1.2-.9-1-1-.5-1.1-.4-1.2-.4-.9-.6-.6-1-.9-1.7-.6-1.2-.5-1.3-1.1-1-1.3-.6-.8-3.4-1.6-1.3-1.2-1.3 0-.7-.5-.6-.9-.5-1-.8-.9-1-.9-.9 .2-1 1-1.1 .9-1.2 .1-.1-.9 .1-1.7-1-1.2-.7-1-2.2-1.8-3-2.7-1.1-.9-1 0-.9 .1-.8 .4-.6 1.3-1.8 .2-1.6-.2-.6-.8 1.9-1.6 .8-1.1 .1-.8 .7-.8 1.3-.8 1.3-1.3 1.6-1.9 .9-1.4 .3-.9 .6-.7 .9-.5 .8-1 .6-1.5 .9-1.3 1.2-.9 .6-.8 .4-.9 .8-.5 .1-.8 .8-.1 1.2 .2-.1-.8-.4-1.1 1.4-.9 1-.3 .6-.6 .7-.9 .9-.6 1.4-.3 .3-.8 1.1-.5 .5-1 .6-1.1 1.1-.1 1-.7 1.3-.2 1.5-.4 1.2-1.4 .8-.2 1.8-1.2 .9-.4 .7-1.5 .4-1.1-.1-.8-.1-1.5 .2-2.3 .1-1 .4-.7-.8-2.2-.7-1.3-.5-2.2-.2-.9-1.2-.9-1-.4-.9-.1-1.2 .4-1.1 .6-.9-.5-.8 0 0-1.5 1.4-2.3 .3-1.1 .2-2.7 1-3.6 .3-2.4-.4-1.1 0-.8 .7-.8-1.2-.8-.7-.8-.9-.5-1-.4-.9 .4-.9 .4-1.1 .7-1.6 .5-1 .2-1-.1-.8-.2-.7-1.3 0-.8-.2-1.1-.6-.6-.3-1.1 .3-1.2-.4-1-.1-1.8-.6-1.3 0-.8-.4-1.5 .3-.8-.2-1.2-1.1-1.2 0-1.1-1-1.1-1.5-.2-1.9 0-.9-.6-.8-.5-.4-.9-1.3 .1-.5 .9-1.2 .5-.8 .4-1.6 .1-.9-.3-1.1-.3-1-.2-.9 .2-1.5-.2-.9-.1-.8-.5-.8-.3-.9 .4-1.4-.3-.3-1.1 .5-1-.2-1.2 .3-1.1-.2-1.1-.2-1.1 .4-.8 .1-1.2 .3-1.1 .3-2.2-.4-.8-.2-.8-.3-.8-.1-.9-.8-1-.1-1.4-.6-.8-.7-1-.4-1.3 .9-.6 1.1-.8 1-.7-1.8-1.5-1-.9 .6-1.3 .9-2.2 .9-2.1 .7-1.6 .9-.4-.1-.9-.1-2.5 .9-2.7 .6-2.1 .7-.5-.9-1.2-.8-1.9-1.3-2.9-.1-1.1-1.2-.4-.9-.2-2.2-1.6-1.5-.8-.8-2.2-.4-1.8-.3-2.2 1.3-2.3-.1-.9 .1-1.3-.8 .3-.8 .2-4.7-.1-5-.1-4 0-3.6-.1-.2-1.4-.2-2.5-.2-1.7-.3-2.8-1.5-1.7-1.6-1.9 1.3-.5 1.3-.1-.4-5.1-.8-2.1-.3-.9-.7-.7-.2-.9 .5-.9 .2-.9-.2-.8-.4-.8-.5-.8-.9-.5-1.4-.8-2-1.1-1.7-.7-3.6 .5-1 .2-2.9-.1-.9-.5-.7-.7-1.6-1.7-.3-.9-1.5-.1-1-.1-1.8-.7-1.7-.7-.8 0-.8-.4-1.3-1.1-.9-1-.3-.9-1.2 0-.7 .5-1-.3-1.3-.7-.8-.6-1.6-.7-1-.1-1.5 .7-1.3-.2-2.1-.1-1.7-.5-.7-1.1-.4-.9-1-.4-.9-.6-1-.9-1.4-.5-.8-.3-.4-1.4-.7-1.1-.8 .3-.2-1.3-1.1-1.4-.5-.8 0-.8-.5-.8-.3-1.1 .2-.8 .4-.9-.1-1.5-.8-1.9-.5-1.3-.1-.9 .5-1.2 .8-1.6 .1-1.1-.3-1.3-.1-1-.1-1.5-.7-.9-1 .3-.6 .7-.9 .2-.7-.4-2.3 .2-3.5 .6-1.5 .5-.8 .3-1 .2-1.6 .9-3.8 3.3-.8 .5-1 .1-1.4 .8-1.6 1.4-.9 1-.5 1-1.2-.2-1.7 .2-.8 .4-.8 .9-1.1 1.6-1.3 1-1.1 .5-1.2 .6-1.1 .2-.6-.8-2.3-.4-2.4-.3-2.4 .1-1.3 .1-1 0-1.7-.1-1.3 0-1 .7-1.6 .8-1.3 .2-1.1-.3-.9-.8-1.1 .7-.1-1.8-.2-2.8-.1-2.4-.1-2-.1-2.3-.1-1.6 .7-1.3-.4-.9 .1-.8 .4-1.2-1 .5-1.2 1.1-1.2 1.1-.9 1.1-.7 .6-.8 .4-1.2 1.3-1 .3-2.8 .4-2.9 .2-2.7 .1-.4-1-.9-1.4-.1-.9-.7-1.4-1.5-.6-1.5-.4-2.2-.3-2.1 .1-2 .2 1.1-1.7 1.2-1.6-.2-1.4-1-1.2-.6-.7-.9-1-1.1-.6-.6-.9-.1-1-.8-.5-1.3-.8-.3-1-.4-1.1-.4-.8-.9-.9-.6-.9 .6-.8-.6-.8-1.4-1-.9-.7 .2-.9-.1-.9 .7-.5 .9-.5 .9-.4-.5-1.4-.6-1 .3-1.2 .8-1.5 1.9-1.9 1.8-1.2 .9-.2 .7-.4 .4-1.4-.5-1.5-.4-1.1-.1-1.4 .4-1.1 .9-1.6 .9-1.7 .1-1.6 .4-2.1 .2-1.1 0-.9 2-.7 1-.7 1.4-1.2 1.2-1.3 .9-.5 1.9-1.3 1-.8 1.4-.8 1.9-.3 1.5-.2 .9-.4 1.2-.2 .9-.5 1 0 1.8-.5 .6-.6 .5-.8 .6-.6 .9-.2 .9 0 1.1 0 1.3-.3 .7 .5 1.1 1.1 1.2-.2 .8 .4 .9-.4 .2-1.1 .3-2.2 .6-3.7 .4-3.3 .6-3.7 .6-3.8 .6-3.9 .5-3.1 .4-2.7 .3-1.7 .4-2.2 .2-1.9 0-1-.4-.9-.5-1.1-.7-.9-.3-.9-.4-.8 .3-.8-.2-1-.6-.7-.9-.3-.9-.7-1-.7-1.3-1.3-.3-2.2 0-1.9 .1-2.8 0-1.4 1.4-.2 1.2-.2 .9-.5 .9-.2 .8-.4 1-.4 .8 .7 1 .1 1 .2 .3-.9 .1-1-.3-1-.7-1.3-1.1-.5-.8 .4-.9-.2-1-.1-1.1 .2-.9-.2-.5-2.5 0-2.5 0-1.8 1.1-.3 1-.1 .7-.4 1.2 .1 .8 .3 .8 .1 2.1-.1 2.3-.1 2.5-.1 2.5-.1 2.2-.1-.2-1.3 .4-1.2 .9 0 .6 1 .5 .7 1 .4 1.3-.5 1.1-1.4 1.1-1.3 1.2-.8 1-.1 .9 .9 1.2 1.9 .9 1.5 .4 1 0 2.3 0 2zm185.8 13.3l 1 .1 1.4-.2 .9-.5 1.1-.1 1.1 .1 3.5 .6 2.2 .2 1.5 .4 .7 .9-.5 1-.4 .9-.4 1.4-.5 1.5-.3 1-.6 1-.8 1.2-.9 .7-.6 .6 .4 1.1-1.4 1.6-1.1 .4-1.5-1.1-.3 1.5-1.5 .4-.7-.4-1.1-.5-.2 1.3-.7 .8-1.7 .5-1.8 0-1-.5-1.1 .4-2.4 0-1.2 .5-1.7-1.1-.7-2-.6-1.5-.4-1.4 .4-1.2 1.4 .2 0-.8-1.2 0-.8-.7-.1-1.1 .1-2.3 .7-1.2 0-1.2 .3-1.1 .5-1 2-1.2 2.3-.4zm51.4 247.2l-.9 .5-1 .2 .5-1 .8 0zm-45.2 33.5l-.7-1.2 1.2-1.3 .1 1.6-.4 .7zm33.6-25.9l-1.5 .4 1.2-2.2 .6 1.1zm15.1-224.8l-1.1 1 .4-1.2-.2-.8 .9-1.3 .2 .9zm57.3 111.6l .7-1.3 .2-1 .7 1.1zm-1.9 4l-.7 .5-.5-.8 1.2-.5zm-59.4-133.1l-.7 .5-.3-1.1 1 .1zm-52.1-17.8l-1.1 2.8-.8 .3-1 .1-1.2-.7-1.8 0-.7-1.1 .8-1 1.6 0 2.7-.8zm-6-17.9l-1.1 .5-1.2-1.5 .2-1 .8-.4 .8 .3 .6 1.7zm-3.9 22.1l-3 2.1-.9-.7-.1-.8 .3-.9 1.7-.6 .8-.1 1 .2zm13-.1l-2.8 .3-1.3-.5 1.3-1.2 1.1-.5 1.1-.2 1.1 .3 .2 1.2zm-10.5-2.8l-.2 1.6-2-.7 .2-1.6 .9-.4 .8-.9 .3-1 0-1.4 .8-.3 .1 2.2 .1 1.3zm2.9-2.7l-1.2 .4-.1-1.7 1.7-.9 .9 .1 0 .8zm-18.1 19.5l-1.2 .2 1.5-2.7 1.3-1.2 .1-2.5 1.4-2.2 1.3-.9 1.8-.2 1 1.3-1.2 3.8-2.1 2-1.8 1.4zm30.5 282.4l-.7 .5 .3-2.5 .3-.9 .9-1 0 1.8-.9 1.5z";
/** Neighbouring countries around Brazil */
const BR_NEIGHBORS =
  "M201.3-30l-2 1.2 1.3-1.1zm-2.6 3.7l .6-2 .2 1.7zm-116.5-3.7l 1.5 1.4 .2 2.1 1.2 .9 3.5-.9 2.3-2.5 108.2-1-1 1.3-.5 1.7-.9 2.3-4.7 1.4 1.9 .9 1.4 1 2.9-.9 1.9-.9 4.1 .3 1.5-.9 1.9 .1 1.6 .7 2 2.5-1.5 1.3-.7 1.4-1.6 .7-1.8 1.5-1.8 .5-1 1.7-1.3 1.2 1.1 1.8-.1 1.7 1.8 .4 1.5 .3-.8 2.1-2.1 .9-1.4 1-1.7-.2-1.4 .7-1.5 .3-.4 2 .5 3.2-1.8 1.7-1 1.2 2.4 2.8 2.3 2.5 2.3 2.5 1.2 1.2 0 2-1.2 1.3-1.8 1-1.1 1.6-2.2 .4-1.7 .8-2 1.6-2.9 1-2.8 .8-3.5-.3-1.5 .8-1.7 .8-.6 3.7-2.2 .9-1.8-1.7-1.7-1.8-2.5 .4-2.4-.4-1.8 .1-1.7-.4-.9-1.4-4-.3-1.5-1-1.6 .1 1.3 1.5 1.4 2 3.1 2.5 .6 1.8-.1 1.6 1 3.6 1.1 2.1 .1 2.4 1.1 1.3 2.3 .2 3.5 .1-.1 2-1.9 1.2-2.9 1.6-1.7 .5-.7 1.8-.5 1.6-2 1.8-2 .1-1.9 1.7-1.6 .5-2.2 1.1-1.6 1.5-2 1.7-1.2 2-.6-1.6-1.3-1.4-1.7 .4-1.3 .9-1.4 .8-2.6 .5-1.4-.7-2-1.8-2.8-2.4-.6-2.5-.5-1.5-.8-2.4-.9-1.9-.3-1.5-.6-1.4-.4-1.6-1.5-1.4-1.5-1.2-.9-1.2-1.6-.4 2.7-3.9 1.7-1.5 .1-1.5-1.7-2.4-1.7-1.8-.8-2.4-.7-2.1-.1-1.8-.5-2.2 .5-2.9 .1-2.2-.2-1.5 1.4-1.9 .7-2.8 .6-1.4 1.5-2.1-.5-1.6-2.6-1.1-2.2 .6-2.2 .5-3.6 .6-2.8 0-2.2-.3-1.6 .2-1.9 .9-1.7-.2-1.7-2-1.6-1.8-1.7-2.2-2-2.5-1.8 0-2.2-.6-2-.7-1.6 .1-2.2 .9-2.2 .2-2.5-.3-1.8-.1-2 .4-2.1-.2-1.5-2.3-1.5-1.5-1.5-.6-.4-1.7 .1-1.5 .3-2.3 1-1.3-.3-2.1-1.4-2.2-1.4-1.4-.6-2.4-.7-2.7-1.7-.3-1-1.2-1.5 .7-1.5 .3 .5-1.6 .8-1.4zM281 428l-1.5 2.9-1.9 2.4-2.4 2.9-1.4 1.6-1.8 .6-4.8 2.2-1.8-.4-2.4-.9-2.8-.3-1.7 .4-2.3 1.1-2.4-.5-4.3-1.9-2.9-2.3-3.4 .1-2.5 .3-1.3-1.8-2.3-2-1.9-2-.4-2 .1-2.2 .5-2.7 1.1-1.4 1.1-1.7-.4-2.2-.4-2 .3-2.6-.5-1.5 0-2 .5-1.7 .8-1.6-.1-1.6 .5-2.5 .6-2-.2-1.8 .6-2.4-.3-2.3 1.1-1.2 .6-1.7 2.5 .6 1.6 0 .8-1.5 1.7-.5 2.1 .9 3 2.7 2.2 1.8 1.3 1.6 .3 2.3 1.3 .8 1.6-1.3 1.4-.8 1.8 1.8 .8 1.4 1.8 1.4 1.8 .8 2.9 1 1.1 1.4 1 1.3 1.3 1.1 2.3 .8 1.6 1.2 1 1.5 .9 2.3 2.2 1.9 1.9 1-.5 1.5-1.7 2-1.2 1.7 0 3.5 0 1.6zM272.2 10.4l-1.8 1.8-1.4 1.9-.3 1.8 .4 1.6 0 2.2 .3 1.6 .5 1.7 1.3 2.9 1.5 1.4 .8 1.5 .3 1.9-1.9 2.9 .2 2-.3 1.8-2.2 3.8-1.5 1.3-1.7-.1-1.7-.9-1.2-1.2-1.6 .2-1.9 .4-4 .9-2.5-.8-1.4 1.1-1.2 1 1.2 1.5 1.2 1.2-.2 1.7-3.2 0-1.7-.4-1.5-.5-2-.7-1.2-2-1.2-1.8-.7-1.4-.7-1.5-1.1-1.7-.7-1.9-.6-1.7-.1-2-1.5-.2-1.9 .1-.5-1.6-2-1.7-.8-1.9-1.3-1.5-.3-1.8 1.2-1.9 .5-1.7 .6-1.7-.7-1.6 1.2-1.2 1.6-.8 2.6 0 1.1-1.1 1.1-1.2-1.2-1.3 .7-1.6 1.2-1.7 .4-2 1.5-1.7 5.4 .5 2.5 .6 3.2 .9 1.2-1.8 1.9-.2 3 .3 2.4-.4 3.4 0 5.2 .8 2.3 .6 1.1 1.4-.5 2.4zM103.4 117l-1.7 .7-2-.4-2.3-.7-2 0-1.5 .8-1.1 1.4-1.8 .5-1.9 .5-2.1 .6-1.5 .2-1.9 .3-1.4 .8-2.9 2.1-2.1 1.8-1.4 1.2-2.4 1.1-.8 2.3-.4 2.1-.1 1.6-.9 1.7-.9 1.6-.7 1.9 .8 1.7 .5 1.5-1.1 1.8-2.7 1.4-1.9 1.9-.8 1.5-.1 1.8 .8 1.3-1.3 1.1-1 1.2 .2 1.7 1.4 1.3 1 1.4 .5 1.6 .9 1.3 .7 1.6 1.3 1.3 .9 1.5 1.7 1.5 1.5 1.7 1 1.2-1 3-1.1 1.7 2-.2 2.1-.1 2.2 .3 1.5 .4 1.5 .6 .7 1.4 1 1.6 0 1.7 3.1-.1 2.9-.2 2.8-.4 2.2-1.6 1.5-1 1.6-1.6 1.4-1.3 1.3-.9-.5 2 .1 1.6-.3 2.2 .1 2.3 .1 2 .1 2.4 .2 2.8 .1 1.8 2 .1 1.7 .3 2.3-1 2.3-.7 1.7 .1 2.5 2.2 1 1.7 1.2 1.9 1 1.5 1.4 2.4 1.3 2 1.3 2.1 1.5 2.4-.6 2.1-1.7 1.5-.4 1.6 .3 4.5-.3 2.3 .1 2 .6 2.1 .9 1.3-.7 1.5-.3 1.6-1.4 1.8-.9 1.5-1 1.4 0 1.9 2.1 2.4-.6 1.5-1.5 3 2.5 5.8 1.8 .6 2.1 .9-1.6 1.4 .1 2.3-1.7 1.5-1.7 2.6-1.2 1.2-1.1 1.1 .7 1.4 .7 1.8-1.7 1.7-1.6 .6 .7 2.1-.2 2.2-2.1 2.1-2.2 .6-2.1-.3-3.6-2.2-1.3-1.3-4.2-2.4-.9-2.8-1.5-1.2-2.5-.9-2.1-1.3-1.5-.6-1.7-1.2-1.1-1.1-4.5-1.4-1.7-.9-3.3-1.2-1.4-.8-3.4-.8-4.6-2.8-2.3-.7-2-1.3-5.9-2.7-2-2.4-1.3-.8-1.6-2-2.2-1.1-2.1-1.5-.9-1.5-1.5-1.8-1.7-1.8-.3-2.1 .3-1.6 .4-3.2-.5-1.5-2.3-2.7-.9-1.3-.7-1.7-2.4-3.1-.9-1.9-1.8-1.3-1.8-1.5-.1-1.5-.9-2.8-1-1.4-3.6-2.4-.5-2.9-.9-1.9-4.2-6-1.1-1.8-1.2-3-.9-1.7-1.2-3-1.5-2.2-1.1-2-1.1-2.4-2-3.6-1-2-1.7-1.7-1.7-1.2-3.2-5.3-2-3.8-1.6-1.7-1-1.3-1.3-1.3-7.5-3.4-2.7-1.5-1.4-1.9 .8-1.5 1.7 .1 .4-2.3-.7-1.7-2.5-3.2 .5-1.6-1-1.5-1.1-1.2-.1-4.9 3.8-5.2 .9-1.7 1.5-1.2 1.5-1.6 1.7-1.4 .9 1.4 .4 1.5 .5 2.4-1.2 1.5-2 .2 .1 1.7 1.5 .4-.9 1.5 1.6 .7 1-1.2 2.4 .7 1.8 .8 1.7-.4 1.3 .9 .7 2.4 1.4 1.7 1.5 .2 1.6 0 1.2-1.3 0-1.6 1.7-1.5 .8-1.5 0-2.3 .7-2.4 .7-1.5 .7-1.5 .2-2 .5-1.8 1.6 .5 0-1.5 1.2-1.6 1.3-1.9 2.8-1.7 1.6-.6 1.5-.7 2.1-.9 2.9-1.3 2.1-1 1.8-1.5 1.5-1.2 1.2-1 1.6-1.3 2-2.8 1.5-1.9 1-1.4 1.3-3.2 .6-2.7 .4-1.6 1.5 .3-.2-2.8 .1-1.7-1.7-1.4-.7-1.8-1.5-.9 1.6-.1 2-.6 1.6-.7 1.4 1 1.8 .5 1.5 1.3 1.5 1 1.5 1.5 .7 2 .8 1.7 2.4 1 1.4 1 1.3 .9 1.5 .3 1 1.6 .9 1.4 0 1.7 1.6 .9 1.6 .4 .6 1.9-.1 1.6 1 1.7 1.4 .8 2.4-.1 2.3-.1 2.1 0 1.7-.4 1.6-.6 1.3-1.2 2-.6 1.9 1 2.1 .5 1.9-1.1 1.6-.4 2.8 1.3 1.4 .7 1.7 .7 1.9 1.2 1.6 .5-.5 2.3-1.5 2.4-1.3 2.3-2 3.5-1.2 2 2.2 .8 1.6-.6 1.5 .6 .8 1.8 1.6 1.1zM232.4 284.3l .7 1.7 1 1.4 .2 2.1 .9 1.6 .8 2 0 1.5-.6 1.8-.5 2 .3 1.7-.2 1.6-.1 1.8 .1 1.5 1.9 0 2 .7 1.7 .2 1.6-.1 2.1 .5 1.8 .2 1.5-.4 1.4-1 1.6-.5 1.2 1.4 2.1 .6 1.6 .2 1.6 1.1 .5 1.9 .8 1.6-.2 1.6 .3 1.5 .7 2.4 .4 1.7-.2 1.8 1 2.2 .2 1.7 2.3 .7 2-.5 1.7-.9 1.4-.6 2.3 .7 1.9 1.6-.7 1.6 .1 3.5-1 3.6-.3 2.1-.2 1.7-1.4 2.3 0 1.5-.1 4.6-.4 3.2-.7 2.4-1.3 1.4-1.2 1.5-1.2 1.3-2 .5-1.4 1.5-.9 1.9-1.2 1.3-2.3-.9-2 0-1.4 1.3-1.2 1.2-1.7-.9-1.9 .2-1.6-.5-4 0-4.1-1.1-3.5-.4-4.1 .5-.3-1.9 1.1-1.1 1.4-1.5 1-1.7 .5-1.5-.2-2.3 .6-1.4 1.8-2.1 .7-1.6 .8-1.3 1.4-2 .6-1.4-.9-1.5-1.7-2-1.4-.9-1.8-.7-1.6 0-1.2-.9-3-1-4.6-2.3-1.9-1.1-2.4-2-2.9-1.7-2.2-.9-1.5 .1-2.4-.4-3.3-1.1-2-1-1.8-2.1-2-.9-1.7-1.5-2.4-1.4-1.3-1.2-1.5-2-1.6-2.7-1.7-1.8-1.7-.9-1.1-1.2 .6-2.6 .8-3.1 .7-3.2 .9-3.7-.1-2.7-.1-2.7 1.4-2.4 1-1.6 .9-1.6 .9-2.7 .5-1.7 2.5-.6 4.2-1 2-.5 4.5-1.1 4.4-1.1 4.8-.2 4.5-.2 3.6 2.1 2.8 1.7 3 1.7 .5 2zM-30-26.2l 2.1 1.2 .3 2.4 1.5 .1-.6 1.8 1.7 .9 1.9-.3 0-1.7 1.9 .9 1.7 2 2 .4 1.6-.1 3.8-1.3 1.8-1.6 5.8-2.3 1.6-1.5 2.7-1.6 1.6-1.4 2.3 .2 1.5 .4 2 .1 3.3 .7 2 .2 4.4 1.7 2.6 1.7 1.3 1.9 3.4 2.3-1.2 1.8 1 1.5 1 1.8 .7 1.6-.8 1.4-.9 1.8-1.9 2-1.7-1.2-.4 1.7-1.7 3.4-2.8-3.3-2.1-3.8-.4-1.7 1.8-.9 .8-2.2 2.4 1 2 1-2.6-2-.9-1.8-1.3 1.1-1.6-.9-.4 1.5-1-2.9-1.6-1.2-1.9-1-2.4-1.6-1.7-.2-2 .3-1.2 1-1.5 .8-.7 1.6-4 4.1-2.6 .8-1 1.7 1 1.5 1 1.5 1.9 1.9 .6 1.8-2.9 1-1.6 1.7-2.4 .7-1.9 .1-.7-2.3-1.1-3-.3-2-1.2 1.1-.2 1.5-1.8 0-3.1-3.5-1.9-1.6-2.5-.5-1.4-.8-3.1 .4zm38.1 12l-.7-1.7 1.3 .9zm-28.7 11.7l-1.7-.3-.9-1.4 1.2-1.4 .3 1.5zM201.2 12.7l-2.3-2.5-2.3-2.5-2.2-2.4 .8-1.6 1.5-1.3 .1-2.3-.5-2.1 1-1.4 1.8-.2 2.4-.4 1.4-1 2.1-.9 .8-1.6-1.5-.8-1.8-.4 .1-1.7-1.1-1.4 1.3-1.6 1-1.7 1.8-.5 1.8-1.5 1.6-.7 .7-1.4 1.5-1-2-2.8 1.9 1.8 1.9 .1 2 1.1 2.9 1.9 4.2 3.5 1.2 1.4 2 2.2 .3 3.8-1.1 2.1-.3 1.6 0 2 1.2-2.4 .9-1.3 2.6 .2 2.1 .4 2 2 2 1.6 2.9 1.8 1.2 1 .6 3.1-.4 3.5-.9 2 .6 1.4-.8 1.5-1.1 1.1-1.7 0-1.5 .1-1.5 .8-.6 1.5 .3 2.1-.6 1.4-.9 2.3-.2 2.5 1.3 1.5 .8 1.9 1.2 1 .7 1.7 1.8 .7 2-.2 .3 1.7 .6 2.2 .3 1.7 1.1 1.1 .8 1.4 .8 1.7 .7 1.4 1.3 2.2 1.5 1 1.5 .8-2.2 .3-1.6 .4-1.9-.4-1.2-1-1.6 .6-1.5 .6-1 1.4-2 .8-2 .4-1.3 1-1.6 .6-1.5-.6-1.2 1-1 1.5-2.1 .7-1.5 .9-1.6-1.1-2.8-.7-1.2-1.4-1.5-1.3-1.3-.9-1.1-1.5-.5-2.8-.1-1.6-1.4-1-.8-2.4-.4-1.9 .3-2.4 1-3.1 .4-1.9 1.2-2.2 1.3-1.7 .5-1.5-1.4-2.1-.1-2-1.4-1.3-2.3-.3-.3-1.7 .5-1.6 .3-1.9-.9-1.6-1.7-1.2-1.8 .5-1.8 .2zM267.2 42.7l 1.5-.9 2.4-3.2 .8-1.8-.2-2.8 1.5-2.3 .7-1.8-.9-1.9-1.2-1.4-1.7-2.3-.5-1.6-.5-2.4 .2-1.7-.5-1.7 0-1.8 1.6-2.9 1.8-1.8 1.8-3.4 1.6-1.1 4.2 2.3 2 .2 4 1.3 1.5 1.6 3.3 2.7 1.8 .8-.4 1.8 2.9 .6 1 2.2-.4 1.7 .9-1.8 1-1.2 1.4 3.7 .5 1.6-1.3 1.5-1.2 1.8-1.2 1.3-1.3 2.7-1.3 1.9-1.3 1.6-.5 1.6-1.7 3.5-1 2.3-1.4 1.2-1.4 1.1-1.9 .1-1.6 0-1.1-1.5-1.9 1-1.8-.5-1.6-.2-1.3 .9-1.5 .9-1.6-.1-2.2-.5-1.2-1zM45.9 75.1l-2 .6-1.6-.3 1.5 1.3 .7 1.8 1.7 1.4-.1 1.7 .4 2.7-1.7-.2-.4 1.6-.6 2.7-.5 2.4-1.8 2.2-1.5 1.9-2 2.8-1.6 1.3-1.2 1-1.5 1.2-1.8 1.5-2.1 1-2.9 1.3-2.1 .9-1.5 .7-1.6 .6-2 .9-2.1 2.7-1.2 1.6 0 1.5-1.4-1-.7 2.3-.2 2-.7 1.5-.7 1.5-.7 2.4-.3 1.5 .1 1.5-1.8 1.7-.5 1.7-1.2 1.8-1.6 0-1.5-.2-1.4-1.7-.7-2.4-1.3-.9-1.7 .4-1.8-.8-1.8-.9-1.6 1.4-1.9 .3 1.2-2.5-1.5-.4-.1-1.7 2-.2 1.1-1.2-.5-1.8-.2-1.7-.4-1.7 1.1-1.2 1.4-1.2 1-1.6 .9-3.5 .9-2.2-1-2.4-.3-2.1-.3 2.9-1.1 1.8-.3-2.5-1.2 2-1.2 1.3-2.1 0-2.6-2.3-1.6-.4-1.2-1.2 1.9-1.8 0-1.6-.9-3.3 .3-2.8-1.2-3.2 2.8-2.2 1.2-2.5 1.5-.7-1.2-2 1.5-3.1 1.9-1.9 .9-1.8 .2-2.8-.4-2-.4-2.1 1.9-1 1.7-1.4 2.9-1 2.5-.7 3.4-1.3 .4-2.8 1.3 1 1.6 1.2 2.9 2 1.5 .7 1.5 .7 2.2 .7 1.6 .3 1.6 1.3 1.1 2.5 1.4 .6 1.9-.1 2.1 .9 1.6 .2 1.7-.1 1.9-.4 .4-1.5 3.4 .4 2 2 2.8 .8 1.6 1zm-50 34.6l-1.5 .4 .2-2.1 1-1.3 1.5-.4 0 1.6zM68.8-30l-1.3 2.1-.8 1.4 1.8-.1 1.5-.7 1 1.2 1.7 .3 .7 2.7 .6 2.4 1.4 1.4 1.1 1.1 .6 2.5-1 2-.1 1.7-.3 2.1 .4 1.7 1.5 .6 1.5 1.5 .7 1.6 2.1 1.1 2.8-.6 1.8 .1 2.5 .3 2.2-.2 2.2-.9 1.6-.1 2 .7 2.2 .6 1.8 0 2 2.5 1.7 2.2 1.6 1.8 1.6 1.9 1.8 .3 1.9-.9 1.6-.2 2.2 .3 2.8 0 3.6-.6 2.2-.5 2.2-.6 1.7 .5 1.1 1.2-.1 2.1-1.7 2.4-.1 1.6-1.6 2-.2 2.6-.1 2.2-.5 2.9 0 1.6 .7 1.4 .1 1.9 1.3 3.6 1.2 1.4 2.2 2.8-.1 1.5-1.7 1.5-3.4 3.3 1.7 .9 1.1 1.2 1.9 1.3 1.5 1.4 .4 1.6 .6 1.4 .3 1.5 .9 1.9 .7 1.5 .6 2.4 .4 1.8-1.8 1.3-.3-2.4 0-2.3-1.3-2.5-1.2-1.9-1.5-.9-1.6 .9-1.1 1.3-1.1 1.4-1.8 .5-1.6-2.1-1.3 1.2 .9 1.3-2.9 .1-2.5 .1-2.5 .1-2.3 .1-2.1 .1-1.6-.4-1.9 .3-1.6 .4-.5 1.8 0 2.5 0 2.7 2.5-.2 1.5 .1 1.7 0 1.3 1.6 .4 1.5-1 1.4-1.5-.3-1.8-.3-1.7 .6-1.4 .6-2.1 .3-.1 4.2 0 1.9 0 1.6 1.6 1.9 1.9 1.4 1.5 1-.1 1.8 .7 1.7 1.2 1.3 .4 1.6-.2 2.9-.4 2.2-.3 1.7-.4 2.7-.5 3.1-.6 3.9-.6 3.8-.6 3.7-.4 3.3-.6 3.7-.3 2.2-1.6-1.1-1.6-2.2-1.5-.6-1.6 .6-1.9-.7 .9-2.1 2-3.5 1.3-2.3 1.5-2.4 .8-1.5-1.9-1.3-1.3-.8-1.6-.7-1.5-.5-2.9-1.9-2.1 .4-1.9 1.1-1.6-.4-2.4-1.1-2 .6-1.3 1.2-1.6 .6-1.7 .4-2.1 0-1.7-.3-1.6 .6-1.9-.7-1.8-.5 .3-2.2-.7-2.1-.9-1.2-1.9-.2-.6-2.2-.9-1.4-1-1.6-1.5-.3-1.3-.9-1.4-1-2-.5-1-1.3-.4-1.7-1-1.8-1.7-1.5-1.5-.7-1.4-1-1.8-.8-1.3-.8-3 .1-1.6-1-1.7-.2-2.1-1.6-3.2-1.9-1.5 .7-.8 1.7-2-.3-1.6 .3-1.8-.4-1.7-.4-2.5-.4-.8-2.6-1.9-.8-1.9-1-2.2-.7-1.5-.7-1.5-.7-2.1-1.6-1.8-.8-1.5-1.6-2.1-1.9 .7-1.5 1.7-1.1 2.3 .7 .2-1.7-.8-1.4 .1-2.7 .9-1.4 2-.5 2.3-.4 1.4-1 .9-1.5 1.3-1 1.1-1.1-.2-1.7 1.8-1.4 1.1-2.1 1-1.5 2.6-4.9-1.5 .6-.3-1.9-1.2 1.1-.8-2-.8-1.3 1.7-1.6 .4-2.2 .1-2.1-.6-3.1 .1-1.5-.5-2.2-1.4-1.2 2.3-1.6-.2-3.5-1.3-1.9 1.2-3.6-.8-2-1.7-1.5-.8-1.3-1.2-1.9-.2-3.3 .6-2.5 1.6 1.1 2.9-1.7 .7-2.2 .8-1.4-.7-1.6-1-1.8-1-1.5 1-1.6 1.3 1.5 1.4 1 1.4 1.6 1 1.2-.4 1.7 1.5 .4 .2-4.1-.4-1.7-1.1-1.1 1.3-.8 5.7-4 1.5-3 1.2-1.1 1.3-.8 1.6 .1 1.6-1.4zM51.8 442l-1.5 .4 1.6-.9zm56.1 28l-.1-1.9 1-1.8 .6-1.6 0-4.4 1.3-2.5-.7-1.8 .8-1.5 .7-2.3 1.2-1.7 0-1.9 .6-3.3-.1-2.1-.2-2.7 .4-1.6 .6-2.2 1.2-1.9-.7-2.3-.2-1.5-.8-2 1.2-1.5 .8-3.4-.2-2.9-1.1-1.8-.8-4.3-.9-3.2-1.3-3.4-.2-1.9-.9-2.4-.2-4.6 2.1-2.2 .2-2.3-.1-3-.4-2.2-1.8-2.5-.8-2.9 1.1-1.7 .7-3 .6-1.4-.1-3.4 .3-2.7 1-2.2-.1-3.3 .5-3.9 .5-3.9 0-1.9 0-2.1 0-2.5-.8-1.4 .2-3.4 1.2-1.9 .2-2.3-1.6-4.1-.4-4.8 .2-2.2-.3-1.7 .1-2.1 .6-1.4-1.2-1.7-.9-1.2 0-2.1 1-1.6 .9-2.1 .4-3.2 0-3.9 .2-2.4 .1-3.6 .3-1.6-.1-1.5-1.7-6.7-.2-2.1 .1-3.3-.4-4.6-.7-2-1-3.7-1.1-4.7-.2-2.5-.4-2.1 1.7-.9 2.5-1.5 1-2.4-.5-2.2 1.4-1.5 1.7-1.7 1.8 2.8 .5 1.8 2.4 1-.2 1.7 .6 1.6 .5 2.1 .9 2.8 .2 1.6 1.2 1.3 1.9 1.5 1.5 1-.1 2.4-1.1 1.8 1.3 1.4-.1 2-1.5 .6 .9 2.3-.4 1.6 2.6 1.6-.6 1.7 .5 1.6 2.4 2.1 1.3 1.8 .1 1.5 .3 1.9 .9 1.4 .5 2.4 1.4 2.3 1 3.1 .1 2.5 .9 1.4 2.3 .2 2.2-.5 1.6-.5 2 1.8-.6 2.7-.9 4.2-.7 3.3-2.3 2.1-3 1.6-1.5 .8-1.9 1-.9 1.2-1.3 1.5-.3 2.3 1.3 1.6 .3 1.6-1.3 3 .7 2.5 1.6 4.3-.8 2.3-.4 1.6 1.3 2.6 1.2 1.4 .7 1.7-1.9 1.4-1.6 .3-1.5 1.6-.4 1.8-.8 1.8-.5 1.9-.3 2-1.4 1.6-.7 1.4-1.8 2.5-.2 1.6-.2 2.4-.3 2.9-1.5 2.3 .6 3.1 .8 2.3 .1 2.7 1.2 1.6-.8 2-1.8 .2-.2 1.6-.4 1.9-.2 1.7 .2 1.6-.5 1.5-1.1 1.2-.1 2.2 .1 1.5 1.6 2.7 1.6 .7-.5 1.9 .7 1.9 1.1 1.6 .7 2 .9 1.9 .9 1.6-.4 1.8 1 1.5 1.8-.1 .2 2-.1 2.8 .4 2.1 .4 1.6 .3 1.5-1.7 .9-.2 1.5-.8 1.6-.4 1.7-.2 2-.1 2.4-1.3 1.2 1.2 1.3 .5 1.5 .7 2.6 .1 2.1-.2 1.7-1.2 1-.8 1.4-1.4 1-1.1 1.2-.2 1.8-.4 1.7 .9 2zM115.9 260.4l-.7-1.8-.7-1.4 1.1-1.1 1.2-1.2 1-1.6 1.3-1.7 .8-1.9 1-1.7-1.3-1.8-1.5-.3-2.4-4.7 .6-3.7 1.2-1.8-1.7-2.1-.6-1.6 .9-1.6 .4-1.6 1.1-1.4 1-2.3 1.3-1.1-.8-1.7-1-2.5-.1-2 .3-2.3-.3-4.5 .4-1.6 1.2-1 .8-1.9-1.2-3.1-1.3-2.1-1.3-2-1.4-2.4-1-1.5-1.2-1.9-1-1.7-1.5-2.2 3.7-.2 2.4 .3 1.6 .1 1.3 1.1 2.3-.8 2-1 1.5-2.1 1.6-1.3 1.7-.2 1.7-.8 2.5-2.4 1.4-.8 1.8-.6 3.8-3.3 1.6-.9 1.8-.5 1.5-.5 3.5-.6 2.3-.2 1.6 .2 1.2-1 1.4 1.7-.1 1.7 .2 2.4-.8 1.6-.4 2.1 1.3 3.2 .1 1.5-.6 1.7 .6 1.4 .7 2.1 1.1 1.4 1.6 1.9 .5 1.6 1.7 .5 1.5 1.2 1.9 1 1.1 2 1.7 .5 2.1 .1 2.8-.5 2.1 .5 1.3 .9 2.3 1 1.4-.7 1.1 1.7 1.9 1.5 1.6 .4 1.7 .7 1.8 .7 1.9-.1 .9 1.2 1.6 1.7 1.6 1.2 2.3-.1 1.6 0 3-.4 2.3 .6 2 1.1 1.4 .8 1.4 1.3 .6 1.6-.7 1.8 .9 1.6 .7 2.5 .8 5.6-3.2 .2 2.2 2.3 1.5 1.7 .3 2.8 .2 1.7 .2 2.5 3.8 1.5 4 0 5 .1 4.3 .1 1.7-.5 .3 2.2-1.2 1.7 .2 2.8 .4 1.8 .3 1.7 2 1.3 2.2 1.6 1.6 0 .6 1.7 1.3 2.9 .8 1.9 .9 1.2-1.3 2.6-.9 2.7-.5 2 .7 1.4-1.6 2-.9 2.1-.9 2.2 .4 2.2 1.8 1.5-1.6 .9-1.4 1.2 .2-1.8-.3-1.6-3.2-2.1-2.8-1.7-3.6-2.1-4.5 .2-4.8 .2-4.4 1.1-4.5 1.1-2 .5-4.2 1-2.5 .6-.5 1.7-.9 2.7-.9 1.6-1 1.6-1.4 2.4 .1 2.7 .1 2.7-.9 3.7-.7 3.2-.8 3.1-.4 2.1-2-1.4-4.5-.3-4.1 .2-1.8 .1-2.5 3.9-.7 1.4-.7 3.3-1.5-2.2-1-2.2-.9-1.5-1.5-.5-2.4-.6-4.9 .1-2 .3-1.8-.9-2.1-1.4-1.6-.8-.5 1.6-.7 1.9-2.7 1.1-1.1 1.5-2.1 1.9-.5 1.6-.9 1.4-1.9 1-2.2 .5-2.1 0-1.1-1.6-.1-2.5-.8-1.7-.7-2.9-1.2-2.1-1.1-2.5-.3-1.9-.1-1.5-1.3-1.8-1.4-1.9-1.4-.9 .6-2.4-2.2-1.4-.3-1.7-.4-2 1.2-1.2 .3-1.5-1.5-1.7 1.1-2 1-1.5-1.7-1.3-1.5-1.4-1.9-1.4-.6-2.2-.6-1.7-.6-2.4-.4-1.6-.7-1.4-1.5-1.9-.9-2-1.5-1.6zM125.7 470l-.9-2 .4-1.7 .2-1.8 1.1-1.2 1.4-1 .8-1.4 1.2-1 .2-1.7-.1-2.1-.6-1.7-.6-1.6-.9-1.5 1-1.8 .1-2.4 .3-1.6 .3-2.1 .8-1.6 .2-1.5 1.5-.6-.1-1.8-.4-1.6-.4-2.1 .1-2.8-.2-2-1.8 .1-1-1.5 .4-1.8-.9-1.6-.9-1.9-.1-1.6-1-1.6-1-1.4 .2-1.6-.6-1.5-2.1-2.2-.7-2.4 .1-2.2 1.1-1.2 .5-1.5-.2-1.6 .2-1.7 .4-1.9 .2-1.6 1.8-.2 .4-1.6-.8-1.3 .1-2.2-1-3.5-.7-2.3 .9-2 1-4-.1-1.5 .5-2.5 1-1.4 1-1.4 1.2-2.2 .8-1.4 .7-3 .8-1.8 .4-1.8 .9-1.5 1.7 .2 1.7-1.1 .6-1.9-1.8-2.1-1.1-1.6-.1-1.7 1.3-2.3-1.4-4.3-1.1-2.7 .3-2.7 1.3-1.3-.9-2.1-1.1-1.8 .9-1.7 1.3-1.6 2.3-1.7 1.5-.8 3-1.6 2-1 1-4.4 .9-4.2 .6-2.7-2-1.8 1.2-1.9 .5-1.6 1.8-1.1 .4-1.6 2.3-1.3 1.8-1.2 .5-2.5 1.5 0 2.5 1.9 1.8 .9 1.7-.3 4.5-.1 2.2 .3 2.4 .8 .9 1.5 1 2.2 .8 1.9 1-1.7 1.1-2.7 1.4-3.2 1.5-.8 5.5-.2 4.2-.2 1.1 1.7 1.2 1 2.6 1.8 1.7 1.8 1.6 2.7 1.5 2 1.3 1.2 1.3 .9 1.7 1 3.1 1.9 1.3 1.1 2.5 2 3.3 1.1 2.4 .4 1.5-.1 2.2 .9 2.9 1.7 1.8 1.3 2.5 1.8 4.6 2.3 2 .5 1.6 1.2 2.2 .2 1.8 .7 1.4 .9 1.7 2 .9 1.5-.6 1.4-1.2 1.1-1 2.2-.7 1.6-1.3 .9-.7 1.4-.4 2.3 .2 1.6-.8 1.5-1.5 1.6-1 1.8-.9 1.2 4.6 .7 3.5 .4 4.1 1.1 2.7 .4 2.3-.3 1.5 .5 2-.1 1.9-.5 1.4-1.3 2 0 1.6 1 1.5-.7 .3-1.6 1.4-1.5 2.3-1.2 1.2-1.2 1.2-.9 1.3-1.2 1.4-3.6 .4-3.2 .1-4.6 1.7 .5 1.9-.6 1.6 0 1.3 .8 1.3 3.3 1.5 2.9-.5 2.3-.2 2.3 .1 1.5-.3 1.9-.7 1.5-2 1.3-1.5 .5-1.2 1.4-1.5 .4-1.8 .7-1.6 .3-.7 1.7-1.5 .9-1.7 1.1-1.6 1.5-1.6 .9-1.4 .9 .6 1.5-1.8 .1-1.2 1.5-1 1.7-1.2 .9-.9 1.3-.6 1.5-1.7 1.5-.9 1.6-.9 1.4-1.6 1.9-1.3 1.3-1.3 .8-.8 1.6-2.3 2.2-.7 1.7-1.7 2.1 .3 2.3 .1 1.6-.5 1.8-.2 1.7-1.2 2.4 .5 1.7-.4 2-1.1 1.1 .1 1.9 .5 2.1-.7 2.4 .5 5.1-1.2 1.3-1.3 2.2-.6 4 .9 2.5 .5 1.7-.1 2-.2 2.1 1.8 2.4 4.7 2.1 2 1.3 2.3 1.7 1.2 1.8 .2 1.5-1.7 2.3-.1 1.9 1.1 2.5 1.7 1.6 2.9 .4 .9 4.1-.5 2.3-2.9 5.2-2.3 2.8z";

/** Japan, main landmass first */
const JP_LAND =
  "M394.2 96.6l 3.4-.8-.4 3.1-.1 3.2 .4 5.2 .3 2.4 .6 2.2 1.3 1.6 1.7 1.1 2.5 3.6 1.5 4.5 1 2.2 .7 2.3 .3 1.1 .1 1-.1 1.5 .2 1.1-.1 3.8-.9 4.3 0 2.2-.9 .4-.5 1.1-1 .9-.8 .1-.6 1.6-.3 1.1-.7 1-.4 1.1-.4 2.7 0 2.7-.6 2-1.6 .5-1.8 .1-2.3 .9-2.2 4-.5 2 .1 2 .6 2.6 .8 2.5 .7 4.7-.3 7.2-.5 2.3-1.1 1.6-.9 .8-.7 .9-.9 2.3-1.6 4.8-.1 1.2 0 1.2-.4 1.6-.2 1.5 .3 1.8 .6 1.7 2.4 4.3 .9 1.2 1.1 1.2-3.8 1.4-.7 .6-2.3 2.6-.6 2.4 .1 2.5-.4 1-.6 .8-.7 .6-2.5 1.3-1.7 1.2-1.6 1.9-.6 1-1.3-.3-.8-.9 .7-1.1-.2-1.2 .3-3.3-.4-1.3 1.3-1 .5-1.6 1.4-1.3 .9-1.2 .2-.9-.9-.9-.9-.7-1.3 0-1.3 .2-.7 1-.3 1.3 0 1.1-1.9 1.8 .3 1.8 .6 .9 .7 .4-1.1 2.2-1.9-1.9-1.5-1.1-1.9 0-1.8 .5-1.5 1.4-.5 1.1-.2 1.2 .1 2.9-.5 2.4-1.2 2.1-.5 .8-1.4 1.4-1 .2-.8-.6-.5-1 .7-3.6-.1-2 1.6-1.1-1.4-1.4-1.6-.6-2.4 .8-.6 .9-.5 1.2-1.2 1.4-1.5 1.4-1.5 2.4-1.1 2.8-3.5-.9-1.9-.2-2 0-3.4-.3-3.8 .6-4.3 1 .2-.8 3.6-1.6-.2-1.4-.9-.1-2.1 .3-1.1-.1-.4-1-.8-.4-.3 2.3-1.2-.3 .3-1.4-.5-2.2 0-1.4 .7-1.1-.7-.5-.9 .2-1 .5-.9 .8-1.9 3.9-.8 2.3 1.4 1.8 3.8 2.6 .6 .6 0 1.1-.5 1.2-1 .5-4.2 .8-3.6 1.6-1.1 1.6-3.4 6.4-2.7 4.4-3.8 1.4-4.1-1.4-.9-1.6-.8-1.9-1.5-1.7-1.3-1.9-.7-2.3 .2-3.5-.6-2.2 .6-.6 2.3-1.2 .7-.7 1.3-1.7 .5-1 .1-1.4-1-.8-2.7 0-2.6 .4-1.8-.7-2.4-1.8-.8-.4-2.5-.2-1.9 .3-1.9 .5-1.9 .2-3 2.3-1.8 1.3-1.6 .6-3.3 0-1.8 .4-1.7 .6-2.4 .8-2.1 .8-1.2 .8-2-.7-4.2 1.3-2 .1-2.1-.9-1.8-1.5-1.8 .5-1.4 1.9-.8 4-.8 1.7-.4 2.1-.9-.4-5.3-4.2-4.9 .3-1.2 .2-1.4 .7-1.5 .3-1.4-.7-1.3-1-1.3 .2-1.3 .5-.1-5.8 .3-.8 .9-.9 .9-.9 2.2-.1 2.1 .4 1.6-.3 1.4-1 1.5-1.6 1.6-1.2 2.2-.9 2.1-1.1 1.9-1.6 1.8-1.7 1.6-1.3 1.8-1.1 2.7-2.5 3.6-2.9 1.4-2.2 .8-.6 3-1.1 3.9-.8 1.8 .2 1.7 2 1.1-.2 .9-.5 2.1-.2 2 .4 2 .1 2-.2 3.9-.5 2.1-.7 2-.9 7-.5 4.9-1.6 .8 .1 .7 .4 0 1.3-.6 1.4 .6 .8 .9 .6 4.6 .2 1.3 .4 1.9-.9 1.8-1.2 1.9-1.5 1.3-1.7-1.1-2.2-.2-2.3 1-2.6 1.5-2.2 1.8-1.3 1.6-1.4 3.2-4.3 2.4-3.4 .9-4.3-.4-5 2-3.7 1.9-.6 3.9-1.8 1.9-.4 .3 1.7-3 3.1-1.8 1.3-1 .4-.9 .6-.4 1.1 1.5 1.8 .4 1.4-.1 1.3 0 1.2 1.8 1.3 2 .4 .8 0 3-3.5 7-2.8 3.2-1.8 1.8-.5 1.6-.9 3.7-3.6 1.3-1.6 1.2-1.8 1.1-2.1 .7-2.3 1-1.4 5.8-3.5 1.8-1.8 .6-.9 .7-2.6 .4-2.7 .7-2.1 .9-2 1.2-2 1.4-1.9 .8-1.9 1.1-4.6 .5-2.5 .4-.9 .6-.8 .5-1 .3-1.1 .2-1.1 .2-3.3-.3-2.5-.9-2.1-.8-.6-.9 0-1.3 .2-1.1-.8 .2-.8 1.2-.2 .7-.4 .5-.8 .9-2.3 .6-2.6 0-1.1-.8-2-.7-2.4 0-1.3 .6-1.6 .9-1.2 .9-.3 .9-.1 .8-.5 .8-.7 .4-.8 .7-2.1 .2-1.2-.5-3.1 .4-.9 .6-.6 .9 .4 .8 0 1.1-.1 .9 .3 .3 .8 .7 5.3 .4 .8 .7 .5 .8-.1 .7-.9 .4-1.1 .9-.3 2.9 1.1 1-.9 .5-1.3 .6-2.3-.4-2.2-.8-.7-1.2 .8-4.8 1.6 0-2.4 .7-3.5 .5-1.1 .6-.6 1.8 .6 .8 .3zm-125.1 104.7l-.8 .8-1.4-.4-.7-1.1 .3-1.2 1.5-.9 1.3 2zm81.5-31.4l-1.5 .1 .5-.7 .1-.9 .6-1.5-1.3-.5 .1-1.7 .9-1.7 2.5-2.7 .7 .7-.7 2.7-.2 1 2 .2-1.3 3.3zm-56.9 71.4l-1.9 1.7-1.6-.2-.7-.8-.3-.9 1.6-1.5 1.3-2.1 1.2-.9 1-.5-1 3zm-78 78.1l-2.1 .3-1-.5-.9-2.6 2-1.4 2.5 1.7zm6.1-2.3l-1.6 .2 .1-1.2 1.3-2.6 .3-1.9 1.3-2.4 .9-.7 .3 .8-.6 3-1.3 2.2zm-12.7-38.3l-1.5 .6-.6-1.1 1-.9-.6-1.1 1-2.5-.1-1.1 2.7-.2 .4 1.1-.1 3.1zm-10.7-39.7l-1.1 .8-.4-1.3 .8-3.6 2 .9-.1 1.1zm2.3-4.5l-.5 1-1.1-.8-.4-.7 1.3-3 0-1.2 2.3-1.9 .4 .7-.2 2.3-1.9 2.3zm-14.9 30.8l 1.5 .4 .8 0 1.1 1.8 .2 .9-1.2 0-1.4 1.1-.9-.5-.7-1.2zm28.7 9.8l-1.5 0-.9-.9 2.3-1.2 1.6 .3-.8 1.2zm174.1-259.1l-.5 1.4-.8-2-.3-2 1.3 .3 .2 1zm3.4 4.2l-1 .2-1.2-.8-.2-1 .8-.9 .9 .3 .8 1zm-24.8 62.6l-1.1-1.5 .3-.9 .9-.5 1-.2-.7 2.8zm-83.2 154.1l-1.7 1.2-.2-.9-.8-.6 2.4-.7zm85.7-4.2l-.2 .9-.9-.2-.4-1.7 1-.1zm-176.9 32.1l-.8-1.7 .3-1 1.6-3.2 .1 1.4 .4 1.3-.1 1.2zm7.7-7.1l-1.2 .8-.9-.1 .9-1 .9-2 1.3-.4-.6 1.4zm6.1-10.3l-1.3 .8-.8-.8 .5-1.8 1.3 .2zm47.3-4.3l-.5 .8-1.5-.3 .7-.7 .4-.8 .6 .8zm-5.4 3.2l .7 .8 2-.2-.4 .8-.8 .7-1.6-.6-1-.1 0-1.1zm-46.6 43.5l-.1-1.2 1.5-1.3 .1 .9zm220.5 106.2l-1.5-2.1 .9 .2 .9 1.2zm7.4-357.4l 1.9 0 .8-.2 1.4 .2 5.8 2.7 1.7 .3 1.8-.1 1.2-.4 .9-.9 3.1-4 3.2-3.7 .5 1.1-.2 1-1.2 3.3-1.4 4.3-.2 2.1 .8 2.1 1.2 1.6 1.1 2.3 1.3 3.2 1.4 .2 .8 0 1.3-1.1 1.2-1.3 1.2-.3 1.2 .1-1.6 1-1.3 1.2-1.1 2.1-2 .4-.8 .2-1.7 1-1.4 1.1-1.4 1.2-1.5 .8-1.7 .2-2.6 1.2-1.7 .2-3.2-.6-1.5 .3-3.3 2.2-2.9 2.9-2.5 3.2-2 3.8-.8 2-.4 2.1 0 1.4-.1 1.4-.4 1-.7 .8-1.9-.3-3.2-1.8-6.1-2.5-6.6-4.1-3.7-2-6.6 1-6.2 4.4-3.1-3.1-1.2-1.1-1.4-.3-1 .1-1 .2-1.4 1.5-.5 1.1-.4 1.2 0 .9 .2 .8 1.4 1.8 1.7 1.4 2.3 .1 .8 .1 2.8 2.8 3.1 2.5 .7 .8-1.1 1-1.2 .5-1.4-.1-1.4-.3-2.4-1-1 1-1.5 2-.8 2.1-.7 1-1.7 1.4-1.9 .7-.9-.2-.8-.8-.4-.9-.3-1.2 .4-2.4 .8-2.2 .4-2.3-.9-3.1-2.5-2.4-1-1.8-.2-2.2 0-1.2 .4-2.8 .5-1.4 .8-.4 1-.3 1.5-1 1.6-1.4 1.5-1.5 1.5-1.8 .7-2-1.4-2.3-.3-1.4 .2-1.4 1.3-.7 1.5 .5 3 1.8 2.6 .2 2.7 .3 1.6-.1 .8-.3 1.1-1.7 .4-2.1-.3-2.6-.1-2.7 .6-2.2 2.1-3.6 .6-2 0-5 .7-2.2 .5-2.3 .1-4.8-1.1-4.5-1.1-2.2-1.1-2.1 .1-2 .7-1.9 .2-1.1 1.5-.5 .7-.4 .7-.9 .8-.6 1.2 1.4 2.4 2.2 3.7 3.9 4.5 6 2.8 2.8 2.9 2.6 3.3 2.6 3.5 2.3 2.1 .9 1.7 1.8zm-200.2 213.5l 2.3 .8 .9 .1 .9-.2 1.5-.8 1.4-.5 1 .4 .8 .8 .4 1-.3 1-1.7 2.2-1.5 2.3 3.1 .6 3 .2-.8 1.4-.1 1.3 .9 .7 .7 .8-.3 .8-.4 .7 1.5 1.2-.1 .8-.5 .7-4.5 4.9-1.4 2.5-.9 2.8-1 2-.6 2.1-.7 2.3-.9 2.4 .2 2.2-.4 2.1-2.5 5.3-1.5-.2-1.9-.8-1.1 0-.8 1.2 1 2.5-3.6 2.7-3.9 1.8 0-1 1-1.2 1.2-2.9-.2-2.3-.9-3 0-1.1 1.3-.4 .4-1.3-.3-.8-1.1-.3-1-.1-.8 1-1.1 2-.6 2.1 .1 1.2 .3 1 1.3 1.8-.5 1-.6 .8-4.7-2.1-1-.3-.9-.4-.7-2.5 2-.4 .8-1 .5-2.2-.8-2-.7-.8-.6-.8 .5-1.6-.1-2.1 .2-2.9 2.2-.8 1.4-1.5 1.3-1.6 1.9-3 1.6-3.2-1.3-.3-1.1-.7 1.3-1.5-.2-2-1.6-2.5-.9-3-1.5-1.4-.8-.5-1.1 .6-.9 .7 .7 2-.2 1.6 0 1.7 .8 .1 1-.3 .8 .3 .3 .9 .1 1.1-.4 1.1-.8 .5-.9-.1-.8-.7-.7-.9-1.6-.6-1.8 .9-1.9 1.9-1.5 .9 .8-1.4 .4-1.7-.6-1.2-1.5-2-.2-1.1-.1-1.4 .4-1.3 1.6 1.7 .8 1.9 1.1 1 1.6 .1-1-2.9-.4-.7-1.6-1.4-2.1-2.2-1.3-1.2 .6-2.1 .9-.4 3.1 1.2 .3-1.1-.5-1.3 1.7-.8 2.6-.6 1.1-1.1 2.5-.2 1.6-.6 1.3-2 .4-1 .6-1 3.2-1.3 .8-.2 2 .3 1.9 1.1 .9 2 .6 2.2zm54.4-10.6l 2.3 1 2.4-.2-.1 3.7 .2 1.3 .7 1.1-.4 1.6 1.1 .6-3.3 1.8-3 2.4-1.3 1.6-1.1 1.7-.7 1.9-.5 2-.9-.9-2.7-3.3-1.8-1-2.8-.6-.9 .1-6 2.8-.9 2.2-1.8 3.3-.8 1.1-.8 .3-.7 .5-.8 2.9-1.9 1.7-1.1-.1-1.9-.5-.9 .2 1.3-2.8-1.8-.4-1.9-.1 .1-1.8-1-1.1 .9-1.4 0-1.1 .8-1.4-.1-.8-1.1-.3-.7-.6 .3-2-2.2 .1-3.4 1.4-.9 0 1.4-1.1 3-1.3 1.4-.8 3-2.3 1.8-1.1 1.1-2 .4-1.2 .7-1.1 .6-1.7 .9-.5 1.7-1.5 .9 .2 1 1.9 1.3 1.5 1-.1 1.8-.6 .9-.2 2.1 .2 1.8-.8 .9-1 .3-1.3-.6-2.3 .9 .3 .8-.1 2.1-1.3 2.1-.8 2.1-.1 2.4 .9zm-192.8 182.5l-1.4 3.1-.9 .3-1-.4-.7-1.9 .8-.6 .8 .5 .8 0 1.9-2.4zm-7.9 3.8l-1.2 .1-1.4-.5-1.3-.3 1.5-1 .1-.9 3.3 1.1zm29.7-5.7l-1.7 .4-1.6-.5 .5-2.8 .8 1.4 1.2 .8zm55-33l-1.8 .7-.8 1.1-1.6 .2-1.7 1.4-1.6 .2-.1 1.2 .6 1.1-1 .1-1.2 1.2-.2 .9 .4 .8-1.5 1.4-1.5-.1 0-1.2 .3-.9 1.5-2.1 .2-2.6 1.2-.1 2.6-2 .4-.7-.9-.8 .1-.9 1.8 .1 .6 .7 1.3-.3 .5-.9 1.9-1.5 .9-1.7 1.2 1.6-.5 1.8zm15.1-20.5l-.8 .3-.9-.6-.2-2.3 .6-1.1 .8-.2 .5 2.1 .4 .9zm8.9-9.2l-1.7 1.6-1.5-1.7-1.9-1.2 1-.1 .6-1 1.4-.8 2.6-.5 .8 0 1-.6 .7-.9 1.7-.7 .4 1-.1 .8-1.3 .3-1.3 .9-1.2 1.2-1 .4zm-2.5 1.9l-1.6 0-.6-1.9 1.2 .4zm187.4-94.8l-1.1-.4 0-1 1.6 .6z";
/** Neighbouring countries around Japan */
const JP_NEIGHBORS =
  "M25.8 453.3l-1.5 2.2-1.2 2.3-.8 2.3-.2 2.5-.6 2.1-.7 2.1-1.8-.9-.8-1.7 .2-2.6-1-3.3-2-3-1.6-1.2-1.1-1.5-.6-1.8-.5-1.9-.8-5.4-.9-2.6 .4-2.4 .9-1.8 .6-1.8 .1-2.7 .5-2.5 11.5-15 2.8-2.9 1.7-1.4 1.4-1.6 1.4-2.2 1.8-1.8 6.2-1.6 1.8-1.6 2.7-.1 1.4 2.2 2.8 2 1.1 2.9-1.6 1.4-.8 1.3-.3 1.5-.1 2.2-.2 2.2-2.3 4.7-2.2 2.9-.7 1.4-1.1 3.8-1.6 3.8-1.5 4.7-2.1 4.9-1.2 1.9-1.3 1.9-3 3.4zm-42.3-46.9l .6 1.5-2.9-.2zM162.6 160.4l .9-2.7 1.5-1.1 2.3-2.3 1.1-1.3 1.3-1.3 1.4-.7 3.3-.2 3.7 .6 3.4 0 2.5 .7 2.2 .1 2.2-.9 2-3.1 1.2-1.6 3.5 9.2 3.2 6.2 2.8 4.6 3.8 8.6 1 4.5-.2 2.7 .5 3.8-.8 2.1-.2 3.4-.4 1.7-.9 3.7 0 3 1.7 .4 .7 2-1.8 5.1-1.4 3.8-1.7 3.2-2.2 2.9-2.4 1-1.6 .3-3.1-.1-2.5-.8-2.2 .2-1.7 1.6 .3 1.7-1.1 1.1-1.8-.9-2-.3-1.7-2.4-2.9 .9-2.6-.1-1.3 1.2 1.4 2.4-2 1.7-.9-1.7-.6-1.6-2 .2-.4 1.6 1.2 2.5-1.4 1.4-1.5 1.6-2.3-1.9 1.6-2.2 .1-1.9-4 2.6-2.6 3.1-1.5-1.3-3.3 1.5-.7 1.7-1-2.4-2.5-3.6-.9-1.9 2.7-.1 1.6 .2 .5-1.6-1.9-1.2-.1-2.2-.9-2.5-.4-2.3 1.3-1.1 .8-1.9 1.4-2.7 2.2-1.4-1.4-1.7 1.1-1.1 3-1.7 .9-2-1.6-1.3 .9-1.7-1.3-2-.8-1.4 .4-3.5 .4-1.8-.4-3.3 0-2.2-1.7 .6-2.5-1-.9-1.9 1.1-1.9 2.4-1.5 2.3-.7 1.5-.1 1.6 1.4 1.6 .5 .6 2.2 2.1-1.1-1.3-1.5-1-2.8-.5-1.9 1-2-1.2-2.5-.3-2.9-.7-1.5-.4-2zm28.1 64.2l-1.7 1.1-2-1.9 1.3-2.2 1.5-1.4zm-11.3-1.2l-.3 1.9-1.8-1.3-1.6-1.2 1.5-2 1.9 1zm-31.4 5.4l-1.6-.6 1.9-2.7 2 0-.5 2.4zm12.7-67.7l-.4 2.7-1.4-.6-.5-3.1 2 0zm-12.8 60.3l-1.6-1.3-.9-1.8 1.3-.8 1.3 1.9zm82.8-48.4l-1.6-.1 1.5-1.4zm-83.7 79.3l-1.5 0-.9-1.5 .6-1.7 2.5-1.6 6.2-1.1 3.4 1.1 .3 1.5-1.2 2-2.9 1.1-2.2 .4zM360.5-30l-2.3 5.3-5.7 6.7-.7 1.6-.5 1.8-1.4 2.9-.8 4.1-1.7 1.7-1.5 4.3-4.7 6.5-1.2 2.3-3.7 3.6-4 5-5 4.5-1 1.8-1.9 2.1-2.1 3.1-3.1 3.1-.7 2.2-1 1.4-2.3 1-1.6 1.3-5.2 8.1-.7 1.4-3.5 4.3-2 3.2-3.2 1.9-3.4 2.7-8.2 4.8-2.3 1.8-4.5 2.2-1.9 0-3.9 1.1-2.6 1.2-1.5-.6-.8-1.8-2 .2-2.2-1.8-2 0-1.4-.8-2.7 .3 .9-7.2-.2-1.5-1.2 1.3-3.2 2.4-2.5 .3 .6-1.5 1.8-2.1-3.2 .3-1.2 1-3.4 4-2 3.4-1.6 .9-.8 1.5-1.4 1.3-2-.5-4-.9 1 3.2-1.9 3.9-1.1-1.1-1.3-2.2 .6-1.8-.8-2.3-1.4-.6 1.2-1.5 3.5-.9 2.2-.4 2.1-.2 1.2-1.4 .2-1.7 1.5-2 .7-2.3 .6-1.6 .4-1.9-1-1.6 .2-2.9 1-7.2-.6-9.5-.3-2.6-1-3.3-.1-1.9 1.5-1.2 2.1-.1 3.3-1 2-1.9 1.3-2.4 2.2-1.9 1.6 .7 2.2 1.1 1.5 .6 2.6 1 2.6 .9 1.7 .7 2.4 .8 1.4 .7 2.7-1.9-.2-1.8 .4-2 1.2-3.5 1.2-1 2.5-1.1 .3-2 .6-2.1 1-1.7 1.5-1.2 1-2.2-.1-1.5 1.9-1.6 .7-1.7 .3-2.5 1.2-3.7 1-1.9 .3-3 .5-1.8 1.1-2.4 .8-2.5-.2-2.2 1.4-1.5 1.7-1.2 2.2-.8 2.2-2.6zm48.1 0l 1.3 2 1.7 1.1 1.2 1.4 1 1.9 1.5 4.5 1.4 3.1 2 .6 1.9 .2 1.5 4.3 .8 3.4-.7 3.6-.2 2.4-.6 1.8-.4-3.9-.9-2.8-.4-2.3-1.1-1.6-3.4-.5-3-.1-1.3-1.3-1.6-.8-2.1 1.6-.9 1.9-.7 1.9-.5 2.1-1.1 5.6-.7 1.8-.9 1.8-1.8-1.9-.5-1.5-.3-1.7-1.5-5.6 .2-5 1.7-6.9 .3-2.3-.4-2.1-.6-2-.5-4zm129.5 0l-1.5 1.8-1.5-.6 1.9-1.1zm-27.4 29.3l-2 1.3 1.1-5.3 1.7-.9 1.9-3.3 4.3-4.3 3.3-.6-3.8 4.6-.3 1.6-1.7 2-2.2 1.7zm-14.5 8.5l-2.5 1.8-2.1 .9-3.2 3.3-1.2 1.8-1.7 .9-1.9-.2-.5 1.9-3.7 4.7-1.3 2.7-1.5 .6-2.6 2.9 .3-2.3 2.6-3.3 0-2.2 1.1-1.9 2.4-2.1 1.6-2.6 1.3-.8 1.4-2.1 1.5-.9-.3-1.5 .5-1.8 2.2 2.3 3.7-.9 3.6-4.5 1.2-.9 1.6 0 .1 2 .1 1.8zm-23.4 34.9l-1.5 .2 2.9-2.7zm-9-14.5l 2.3 1.2 3-.6-.6 1.4-2.9 2.2-1.8 .5-3.4 3.6-1.9 3.6-2.4 2.1-.2 3.7-1.8-1.3-.3-1.5 3.1-4.1 1.1-1.6 1.3-2.6 1.1-1.7 2-4.8zM192.2 146.3l-1.8 1.9-1.1 2.1-2 1.6-3.3 .2-1.9-.3-3.2-.5-4.5-.5-2 0-2.7 .9-1.3 1.3-1.1 1.3-2.3 2.3-1.5 1.1-.2 1.8-1.6 .4-3-2-2.8 .7-1.6 1.6-.7-2.7-1.8-.3-2.4-2.7-1.7 1.2-1.7 1.9-2.4 1.4-1.9-2.5-3.2-1.2-1.7-1.3 3.6-1.7-3-1.3-1.3-.8-2.1-.1 1.9-2.4 .4-2.3 1.8-2.6 1.7-1.3 4.1-1.7 1.8-.1 2.1 .2-1.9-1.5-1.9-.2-1.9-1.5 5.1-9.3-.2-2.9 .1-2-2.7-1.6-4.4-3-1.3-1.4-1 2.1-1.6 .5-.2-2.1-.5-1.6-2.1-1.9-.1-2.7 .5-2.1 1.7-1.4 3.9-2.3 1.1-1.1 2.1-1.3 1.7 .1 1.3-1.5 1.9-.6 2.1-.9 1.6-.1 2.1-1.4 1.7-.5 1.5-1.6 2.3-.3 1.8 0 1.4-1.2 1.4-2 1.9-1 1.3-1.6 1.5-1.8 1.7-1.3 .7-2 .8-1.9 2.1-1.8 2.3-.9 1.7-.2 1.5 1.8 .8 1.8 .6 1.6 3.5 1.4 1.5 .2 2.4 1.1 3.6 0 1.9 1.1 1.4 .7 1.9-2.2 .7-2-1.4-2.1-.6-1.4-.6-1.6-.5-2.3 2-1 2.3-.1 1.7 .5 3.1 .1 1.9-.2 2.6 .3 2.5-1.9 2-1.4 .5-1.9 1.6-1.9 1.7-.3 1.4 1.2 1.3-.9 1.8-.7 .6-2.6 .6-2 1.4-3.7 .4-1.5 1.8 0 1.5 .1 .9 1.3 1.4 1-.2 2.6 1.4 2.4 1.3 1.2 1.4 2.2 .8 1.3 .5 1.9-1.4 .6-1.7-.4-2.2 1.7-2.3 2.2-1.8 .9-2.4 2.8-.9 1.8-1.9 1.8-1.4 2.2-.2 2.1 1 2.2-.1 1.8-1.1 3.6 .1 3.9-.7 1.4-5.9 2.2-1.5 1.2-2.4 3.3-2.7 1-1.7 1.3-2.3 .6-1.7 2.3-1.6 1.2-1.9 .7-1.5 .9-3.1-.3-2.3 .6-1.7 1.8-4.9 1.9-.8 1.6 0 2.8-.2 2-.6 1.7-1.6-.1-.8 1.5 0 1.8 1.5 .8 1.3 .8 1.8 .6 1.2 1 2.6 4.1 2.2 1.9 1.8 1.6 1.1 1.5zM38.8-30l-1 2.3-1.5 .8-2.7 .6-2.5 1.3-1.9 1.2-2-.2-1.5 .1-3.2-.3-4.2-.7-2.2-1.5-2.6-.1-1.2 1.3-1.8 1.9-2.4 1.3-1.9 .8-1.6 1.2-2.4 .6-3 1.1-1.7 .8-2-.5-2.7-1.4-3.3-1.3-4.3-2.8-1.3-1.2-.7-2.2-.9-1.3-1.7-.6-2.4-.7zm-64.3 0l-1.8 .9-1.4 1.1-1.2 1.1-.1-3.1zM-20.7 406.1l-1.8 .7 .4-1.9zm87.2-129.5l-1.5 .4-4.2-2.5-2.8-2.5-1.5-2.6 2-.5 2 1.3 1.1 1.8 4.2 3.2zm2.9 32.1l-2.3-1.1-2.3-.6-.5-2.8 2.4 .5 2.8 1.9zm-3 5.5l-1.4-1.2 1.4 .7zm-54.3 78.1l-1.5 .7-.6-1.8 .2-2 1.7-1 .9 1.5-.8 1.6zm33.5-48.6l-1.6 .2-.4-1.5 1.5-1.2zm-75.6-370.5l 1.3-1.2 1.4-1.1 1.8-.9 3 0 3.1 1.2 1.7 .6 .9 1.3 .7 2.2 1.3 1.2 4.3 2.8 1.9 .8 3.4 1.6 1.7 .9 2.7-.9 2.1-.9 2.4-.4 2.5-1.6 1.9-.8 2.4-1.3 1.3-1.1 1-1.7 2-.5 3.5 1.7 3.5 .6 3.9 .4 1.5-.1 2 .2 1.9-1.2 2.5-1.3 1.7-.6 2.5-.8 1-1.9 259.9-.4-1.4 1.8-1.6 1.5-2 .3-1.7 1.5-.9 1.9 .5 2.7-1.8 2.9-.7 2-.4 3.4-1 1.9-1.4 2.3 .3 2.7-.6 2.4-1.7 1.2-.6 2.4-1 2.2-1.5 1.2-1 1.7-.6 2.1-.3 2-1.9 1-1.8 1.1-1.2 3.5-.4 2 .2 1.8-1.6 1.1-1.8 .5-2.3-.9-2.5-1-2.6-.9-2.6-1-1.5-.6-2.2-1.1-1.6-.7-.9 1.2-2 2-2 2.4-3.2 1.4-2.8 .3-1.5 1.2 .1 1.9 .7 2 .6 3.9 1.3 8.2-1.8 7.4-.1 2.7 .3 1.6 .6 2.4-.9 2.4-.7 2.3-1.1 1.5-.6 2.2-1.2 1.4-2.1 .2-2.2 .4-2.2 .3-2 1 .9 1.7 .8 2.3-2-.4-1.3-1.2-1.4-2.4 .2-2.6-1.4-1-.9-1.3-1.5-.1-1.8 0-.4 1.5-1.2 2.3-.8 3.4-.6 2.6-1.8 .7-1.3 .9-1.4-1.2-1.7 .3-1.6 1.9-.5 1.9-2 1.4-1.9 1.3-1.9 .5-3.2 0-3.1-.1-1.7-.5-2.3 .1-1.7 .3-.4 1.8 1.2 2.8 .6 1.4 1.4 2.1-.7 2-1 1.4-1.4 .7-1.4-1.4-5-.3-1.7-.5-2.2-.8-2.2-1-1.9-1-.6-1.8-.9-2.2-1.5-.9-1.9 1-3 1.3-1.3 2.8-.7 2-1.7 1.3-1.5 1.8-1.3 1.6-1.9 1-1.4 2-1.4 1.2-1.8 0-2.3 .3-1.3 1.2-1.9 .9-2.1 1.4-1.6 .1-2.1 .9-1.9 .6-1.3 1.5-1.7-.1-2.1 1.3-1.1 1.1-3.9 2.3-1.7 1.4-.7 2-1.7 1.4-2.7 1.3-5.4-.5-1.5-1.4-1.4 1.8-3.6-.1-2.1 1.2-3.1-.2-1.3 .9-1.9 .1-8.6 3.5-2 1.7-2 2-1.4 1-2.1 .8-2 .6-1.9-.6-.5 2.3-2.6 .8-3.2-.1-1.4 .6-1.6-1.2 .2-2.2 2.5-.4 7-1.9-.4-2.4 2.5-2.2-3.7-1.2-2.4-.5-.6-1.7-.2-1.9 2.4-1.2 1.8 0-.2-2.5 .9-1.7 4.8-1.4 1.4-1.7 2-1.5 4-3.9 1.5-2.7-.9-2.3-.3-1.8-3.6-3.9 .1-2.7-1.4 1.8-2.7 .2-6.1-2.3-1.6 .9-1.6 1.7-1.5 1.1-2.6 1.5-5.8 6.3-1.8 .3-8.7 2.8-4.3 .9-3.7 2.4-1.4 1.7-1.4 1.8-1.1 3-3.6 3.1-2.2 .7-2.5-.3-1.9-.8-2.6 .7-2.9 .4-1.7-3-1.5-1-2.8 .1-1.5 .9-3.9 5.1-1.6 3 .3 5.7 1.3 2.6 3.3 3.5 7.8 3.5 2-.2 2.1 .4 1.9 2.1 .7 3.1-.2 1.9 .4 2.4-1.8 .9-1.1 2.8-.7 3.3 2 3.1 2.5 1.9 2.5 .7 5 .4 2.4-1.6 .3-2 4.9-2.1 2.9-2.1-.1-1.5 7.8-1.4 4.3 3 2.2 3 2.6 .9 1.7 1.6 1.9 1.5 2.8 .6 2.3 .6 1.8-1.5 1.5 1.8 2.5 1.5 2.5 .3 1.7-.1-.8 2.2-.2 2.8-2.6 1.9 1 1.5-1.3 1.6-2.1 1.4-1.6-.6-.3-1.7-2.3-1.3-2-.1-4.6 1.8-4.4 1.3-4.6 .8-1.6 .7-2.7-1-.3 2-.1 1.9-1.9-.6-1.9 2.1-.6 3.5-2.9 .7-2.2 .7-.8-1.3 .5-1.5-2.5-.8-1.3 .9 .6 2.8 1.5 1-1.3 .8-2.8 1-1.7 2.2-1.3 .8-1.9 1.2-1.6 .3-2.2 2-1.8 2-1.8 .8-1.9 3.6-2.6 1.6-1.4 3.1 .2 2.2 2.4 .4 3.2 4.2 2.7 2.3 3 1.5 3.4 3.3 1 1.2 .5 2.3 .6 6.4 .7 3.2-.1 1.7 1.3 3.3 1.1 5.5 1.5 4.8-.1 3.6-1.1 1.5-.2 2 1.9 2.4 4.8 3.1 1.5 2-.5 3.3 1.3 2 2.8 2 1.1 1.4 1.2 2.1 .1 1.7-.2 2.4-1.8-.3-6.5-4.3-3.5-.3-2.8-1.1-2.6-3.8-2.1-1.4-2.2-.9-6.2 1.8-1.9-.3 1.8 1.5 2.8-.4 2.8-.9 3.5 1.3 .7 3.6 2.4 1.8 1.9 1 2.2 2.3 2 3.3 4.8 4.2 1.7 3.6 .5 2.2 .3 3-2 .6-1.6-.1-2.6 0-2.1 .7-2.2 1.5-5.7 2-1.4 1.6-.9 1.4-1.4 .6-3.3-1.3-3.1-.5-3.8 1.5 1.7 1 2.7-.7 1.8 3.9 4.8 .3 4.9-2.2 1.6 .3 1.4 .7 1.4 1.4 3.5 5.7 2.3 .9 2.1 1.6 2.3 .8-3.3 1.4-4.6 3.3-1.9 .6-1.4 .9 3.3 0 2.6-1.5 2.1 .3 .1 2.4-1.9 7.1-2-2.3-2.3-.6-2.1-.3-1.8 1.9 3.4 3-.7 1.9-1.7-.6 1.9 2-.8 1.5-2.2 .8-.9 1.4 .7 2.6 .7 3.3-.1 1.5-1.6-.9-3.1 1.4-2.1-2.7-2.2 .7-1.5 2.5-1.7 2.2-2.7 .1 .1 1.6-3.2 3.4-.7 2.1-1.5 .9 .4 2.1-.6 1.4-1.5 1.7-1.4 1-1.8 1.8-2.1 .8-3.1 3.8-1.1 2-.5 2.2-2.4 1.3-1.5-.7 .2-1.5-.9-1.3 .4-2.2-1.2 1.3-2.2 .2-.6 2.5 1.5 .5 .9 1.5 .5 2 .6 1.8-1.7 1.2-2 .9-2.7 1.8-2.1 1.1-1.6-.3-2.3-1.5-1.7-.6 1.8 3.4 2.7 .9 1.7-.9 2.1 .5 .3 1.9-.9 1.8-1.6 2.3-.5 2.1 1 3.4-.8 1.3-1.5-1.1-1.2-1.3-1.5 0-1.4-.7-1.5 0-.5 1.9 1.1 1.3 .6 1.6-4.7-.7-2.4 1.6 .4 2.6-1.1 1.3-1.7 .1-2.2 .8-.1 2.2-1.6 2.3-1.8 .5-2.7-1-2.2 .2-1.6-1.5-2-.4-1.5 1.1-.4 1.6-2-.4-.6 1.6 2.6 .9 .1 2.8-3.2 2.2-1.5 1.7-1.5-.3z";

const MAPS: Record<Region, MapData> = {
  // Germany, Switzerland, Austria – the band runs on the outer DACH border only, without the borders between them
  dach: { land: DACH_LAND, neighbors: DACH_NEIGHBORS, perimeter: DACH_PERIMETER, fade: [260, 220, 220] },
  us: { land: [US_LAND], neighbors: [US_NEIGHBORS], perimeter: firstShape(US_LAND), fade: [270, 220, 240] },
  cn: { land: [CN_LAND], neighbors: [CN_NEIGHBORS], perimeter: firstShape(CN_LAND), fade: [270, 220, 240] },
  in: { land: [IN_LAND], neighbors: [IN_NEIGHBORS], perimeter: firstShape(IN_LAND), fade: [270, 220, 240] },
  br: { land: [BR_LAND], neighbors: [BR_NEIGHBORS], perimeter: firstShape(BR_LAND), fade: [270, 220, 240] },
  jp: { land: [JP_LAND], neighbors: [JP_NEIGHBORS], perimeter: firstShape(JP_LAND), fade: [270, 220, 240] },
};

/* ---------- Styles ---------- */

const css = /* css */ \`
.ui-rd {
  --ui-rd-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 540 / 440;
}
.ui-rd-map,
.ui-rd-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* One full loop around the border every 14 seconds; the offsets keep the layers slightly staggered */
.ui-rd-band {
  animation: ui-rd-travel 14s linear infinite;
}
.ui-rd-band--1 {
  animation-delay: -0.42s;
}
.ui-rd-band--2 {
  animation-delay: -0.84s;
}
@keyframes ui-rd-travel {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -1000;
  }
}

/* Switching: the old map fades and grows away, the new one settles in from slightly smaller */
.ui-rd-layer {
  transform-box: view-box;
  transform-origin: 270px 220px;
}
.ui-rd-layer[data-phase="enter"] {
  animation: ui-rd-in 520ms var(--ui-rd-ease) both;
}
.ui-rd-layer[data-phase="exit"] {
  animation: ui-rd-out 320ms cubic-bezier(0.4, 0, 1, 1) both;
}
@keyframes ui-rd-in {
  from {
    opacity: 0;
    transform: scale(0.94);
  }
}
@keyframes ui-rd-out {
  to {
    opacity: 0;
    transform: scale(1.04);
  }
}

/* ---------- Region menu ---------- */
.ui-rd-switch {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  padding: 12px;
  transform: scale(var(--ui-rd-s, 1));
  transform-origin: 0 0;
  font-family: inherit;
  -webkit-font-smoothing: antialiased;
}
.ui-rd-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  margin: 0;
  padding: 0 8px 0 12px;
  border: 1px solid #e5e5e5;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  color: #171717;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 160ms var(--ui-rd-ease);
}
.ui-rd-trigger:active {
  transform: scale(0.96);
}
.ui-rd-trigger:focus-visible {
  outline: 2px solid #a8b5ff;
  outline-offset: 2px;
}
.ui-rd-chevron {
  width: 14px;
  height: 14px;
  transition: transform 220ms var(--ui-rd-ease);
}
.ui-rd-trigger[aria-expanded="true"] .ui-rd-chevron {
  transform: rotate(180deg);
}

/* Opening morphs the panel out of a trigger-sized pill in its top-left corner */
.ui-rd-menu {
  --morph: 420ms cubic-bezier(0.32, 0.72, 0, 1);
  position: absolute;
  top: calc(12px + 28px + 6px);
  left: 12px;
  width: 172px;
  /* the shadow sits on the wrapper, so it follows the morphing shape */
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.08)) drop-shadow(0 1px 2.5px rgba(0, 0, 0, 0.05));
  transition: visibility 0s linear 0s;
}
.ui-rd-menu[data-open="false"] {
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0s linear 300ms;
}
.ui-rd-panel {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 5px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  outline: none;
  clip-path: inset(0 0 0 0 round 16px);
  transition: clip-path var(--morph);
}
.ui-rd-menu[data-open="false"] .ui-rd-panel {
  clip-path: inset(0 calc(100% - var(--from-w)) calc(100% - var(--from-h)) 0 round calc(var(--from-h) / 2));
  transition: clip-path 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
/* The rows fade in once the shape has opened up, and out first when closing */
.ui-rd-panel > * {
  transition:
    opacity 220ms ease-out 110ms,
    transform 380ms var(--ui-rd-ease) 60ms;
}
.ui-rd-menu[data-open="false"] .ui-rd-panel > * {
  opacity: 0;
  transition: opacity 120ms ease-in;
}
.ui-rd-menu[data-open="false"] .ui-rd-option {
  transform: translateY(-4px);
}
.ui-rd-fill {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 10px;
  background: #f5f5f5;
  pointer-events: none;
  transition:
    transform 190ms cubic-bezier(0.25, 1, 0.3, 1),
    height 190ms cubic-bezier(0.25, 1, 0.3, 1),
    opacity 160ms ease-out;
}
.ui-rd-fill[data-glide="false"] {
  transition: opacity 160ms ease-out;
}
.ui-rd-option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px 7px 10px;
  border-radius: 10px;
  color: #171717;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  cursor: pointer;
}
.ui-rd-option-name {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
}
.ui-rd-check {
  flex: none;
  width: 15px;
  height: 15px;
  opacity: 0;
  transform: scale(0.6);
  transition:
    opacity 160ms ease-out,
    transform 260ms cubic-bezier(0.34, 1.5, 0.64, 1);
}
.ui-rd-check svg {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-rd-option[aria-selected="true"] .ui-rd-check {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .ui-rd-band,
  .ui-rd-layer {
    animation: none !important;
  }
  .ui-rd-layer[data-phase="exit"] {
    display: none;
  }
  .ui-rd-panel,
  .ui-rd-panel > *,
  .ui-rd-fill,
  .ui-rd-check,
  .ui-rd-chevron {
    transition: none !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rd-neighbors { stroke: #5c5c63; }
:where(.dark, [data-theme="dark"]) .ui-rd-land { fill: #2c2c30; stroke: #4a4a50; }
:where(.dark, [data-theme="dark"]) .ui-rd-drop { flood-color: #000000; flood-opacity: 0.45; }
:where(.dark, [data-theme="dark"]) .ui-rd-trigger {
  border-color: rgba(255, 255, 255, 0.08);
  background: #232326;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  color: #ededed;
}
:where(.dark, [data-theme="dark"]) .ui-rd-chevron-ink { stroke: #8f8f8f; }
:where(.dark, [data-theme="dark"]) .ui-rd-menu {
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.4)) drop-shadow(0 1px 2.5px rgba(0, 0, 0, 0.35));
}
:where(.dark, [data-theme="dark"]) .ui-rd-panel { background: #232326; border-color: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-rd-fill { background: #2a2a2d; }
:where(.dark, [data-theme="dark"]) .ui-rd-option { color: #ededed; }
\`;
`},Symbol.toStringTag,{value:"Module"})))})}}));
