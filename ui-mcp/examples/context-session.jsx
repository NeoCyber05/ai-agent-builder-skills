'use client'
import React, { useEffect, useState } from 'react'
import { ChevronRight, RotateCw } from 'lucide-react'

// What fills an agent session's context window, which connectors it can reach and how
// close it is to the API's rate limits. Sample numbers; pass your own from the session.
const LIMIT = 200_000
const parts = [
  {
    id: 'system',
    label: 'System prompt',
    tokens: 3_100,
    color: '#8e97ff',
    hint: 'Instructions sent with every request',
  },
  {
    id: 'tools',
    label: 'Tool definitions',
    tokens: 11_800,
    color: '#ffad4f',
    hint: 'Schemas of the tools the model can call',
  },
  {
    id: 'memory',
    label: 'Memory files',
    tokens: 2_400,
    color: '#b282ff',
    hint: 'Notes loaded at the start of the session',
  },
  {
    id: 'retrieval',
    label: 'Retrieved docs',
    tokens: 18_600,
    color: '#3bcbba',
    hint: 'Chunks pulled in by search during this session',
  },
  {
    id: 'messages',
    label: 'Messages',
    tokens: 24_300,
    color: '#44adff',
    hint: 'The conversation so far, tool results included',
  },
]
const groups = [
  {
    label: 'MCP tools',
    items: [
      ['github', '26 tools', 5_200],
      ['postgres', '9 tools', 2_900],
      ['browser', '14 tools', 3_700],
    ],
  },
  {
    label: 'Memory files',
    items: [
      ['AGENTS.md', 'project', 1_600],
      ['preferences.md', 'user', 800],
    ],
  },
]
const connectors = [
  ['GitHub', 'Connected'],
  ['Postgres', 'Connected'],
  ['Browser', 'Connected'],
  ['Slack', 'Needs auth'],
  ['Linear', 'Connecting'],
  ['Sentry', 'Connected'],
]
const limits = [
  ['Input tokens / min', 0.62, 'resets in 34s'],
  ['Output tokens / min', 0.28, 'resets in 34s'],
  ['Requests / min', 0.91, 'resets in 12s'],
]

const short = (n) =>
  n >= 1_000_000
    ? +(n / 1_000_000).toFixed(1) + 'M'
    : n >= 1_000
      ? +(n / 1_000).toFixed(1) + 'K'
      : String(n)
const pct = (n) => ((n / LIMIT) * 100).toFixed(1) + '%'

export default function ContextSession() {
  const [turns, setTurns] = useState(0)
  const [hover, setHover] = useState(null)
  const [open, setOpen] = useState({})
  const [all, setAll] = useState(false)
  // The bar fills after the first paint, so it animates in.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Refresh stands in for a new turn: the conversation grows by one exchange.
  const rows = parts.map((p) =>
    p.id === 'messages' ? { ...p, tokens: p.tokens + turns * 6_400 } : p,
  )
  const used = rows.reduce((sum, p) => sum + p.tokens, 0)
  const share = used / LIMIT
  const level = share > 0.85 ? 'red' : share > 0.6 ? 'orange' : 'green'

  return (
    <div className="local-context-session">
      <style>{styles}</style>
      <section>
        <div className="line">
          <b>Context</b>
          <button
            type="button"
            className="icon end"
            aria-label="Refresh"
            title="Refresh"
            onClick={() => setTurns((t) => (used + 6_400 > LIMIT ? 0 : t + 1))}
          >
            <RotateCw key={turns} size={15} />
          </button>
        </div>
        <div className="line usage">
          <b>{Math.round(share * 100)}% used</b>
          <small className="end">
            {short(used)} / {short(LIMIT)}
          </small>
        </div>
        <div
          className="bar"
          role="img"
          aria-label={`${short(used)} of ${short(LIMIT)} tokens used`}
        >
          {rows.map((p) => (
            <i
              key={p.id}
              style={{
                width: ready ? (p.tokens / LIMIT) * 100 + '%' : 0,
                background: p.color,
                opacity: hover && hover !== p.id ? 0.3 : 1,
              }}
            />
          ))}
        </div>
        {share > 0.6 && (
          <p className={'note ' + level}>
            {share > 0.85
              ? 'Almost full – older turns will be summarized on the next request.'
              : 'Over 60% – consider compacting before long tool output.'}
          </p>
        )}
        <ul className="legend">
          {rows.map((p) => (
            <li
              key={p.id}
              className="line"
              onPointerEnter={() => setHover(p.id)}
              onPointerLeave={() => setHover(null)}
            >
              <span className="mark" style={{ background: p.color }} />
              <span className="fill" title={p.hint}>
                <span className="hint">{p.label}</span>
              </span>
              <span className="num">{short(p.tokens)}</span>
              <small className="num pct">{pct(p.tokens)}</small>
            </li>
          ))}
          <li className="line muted">
            <span className="mark free" />
            <span className="fill">Free space</span>
            <span className="num">{short(LIMIT - used)}</span>
            <small className="num pct">{pct(LIMIT - used)}</small>
          </li>
          <li className="line muted">
            <span className="mark free" />
            <span
              className="fill"
              title="Loaded only when the model asks for them"
            >
              Deferred tools
            </span>
            <span className="num">19K</span>
            <small className="num pct">—</small>
          </li>
        </ul>
        {groups.map((g) => (
          <div key={g.label} className="group">
            <button
              type="button"
              className="line toggle"
              aria-expanded={!!open[g.label]}
              onClick={() => setOpen({ ...open, [g.label]: !open[g.label] })}
            >
              <ChevronRight size={14} className="chev" />
              <span className="fill">{g.label}</span>
              <small>{g.items.length}</small>
            </button>
            <div className="drawer" data-open={!!open[g.label] || undefined}>
              <ul>
                {g.items.map(([name, kind, tokens]) => (
                  <li key={name} className="line">
                    <code>{name}</code>
                    <small className="fill">{kind}</small>
                    <span className="num">{short(tokens)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section>
        <b>Connectors</b>
        <ul className="list">
          {(all ? connectors : connectors.slice(0, 3)).map(([name, state]) => (
            <li key={name} className="line">
              <span className="avatar">{name[0]}</span>
              <span className="fill">{name}</span>
              <small data-state={state}>{state}</small>
            </li>
          ))}
        </ul>
        <button type="button" className="more" onClick={() => setAll(!all)}>
          {all ? 'Show less' : `See more (${connectors.length - 3})`}
        </button>
      </section>

      <section>
        <b>Rate limits</b>
        <ul className="list">
          {limits.map(([label, value, reset]) => {
            const tone = value > 0.85 ? 'red' : value > 0.6 ? 'orange' : 'green'
            return (
              <li key={label} className="limit">
                <div className="line">
                  <span className="fill">
                    {label} <small>· {reset}</small>
                  </span>
                  <span className={'num ' + tone}>
                    {Math.round(value * 100)}%
                  </span>
                </div>
                <div className="meter">
                  <i
                    className={tone}
                    style={{ width: ready ? value * 100 + '%' : 0 }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}

const styles = /* css */ `.local-context-session {
  width: 100%;
  max-width: 380px;
  margin: auto;
  font:
    500 14px/1.45 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.01em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  background: light-dark(#ffffff, #0f1320);
  border: 1px solid light-dark(#e2e2e6, #23283a);
  border-radius: 14px;
  --line: light-dark(#e2e2e6, #252a3a);
  --shade: light-dark(#ececef, #1f2433);
  --gray: light-dark(#6b6b73, #9aa0b2);
  --green: light-dark(#16884a, #3fcf8e);
  --orange: light-dark(#b35f00, #ffb347);
  --red: light-dark(#cf2f3c, #f37077);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
  }
  section {
    padding: 16px 18px;
  }
  section + section {
    border-top: 1px solid var(--line);
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    cursor: pointer;
    text-align: inherit;
  }
  button:focus-visible {
    outline: 2px solid #57b3ff;
    outline-offset: 2px;
    border-radius: 6px;
  }
  small {
    color: var(--gray);
    font-size: 0.86em;
  }
  code {
    font: 12px ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .line {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .fill {
    flex: 1;
    min-width: 0;
  }
  .end {
    margin-left: auto;
  }
  .num {
    font-variant-numeric: tabular-nums;
    text-align: right;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    color: var(--gray);
  }
  .icon:hover {
    background: var(--shade);
    color: inherit;
  }
  .icon svg {
    animation: ctx-spin 0.6s var(--out);
  }
  .usage {
    margin: 12px 0 8px;
  }
  .bar {
    display: flex;
    gap: 2px;
    height: 8px;
    padding: 0;
    border-radius: 99px;
    background: var(--shade);
    overflow: hidden;
  }
  .bar i {
    min-width: 0;
    transition:
      width 0.9s var(--out),
      opacity 0.2s;
  }
  .note {
    margin: 10px 0 0;
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 12.5px;
    animation: ctx-fade 0.3s ease-out;
  }
  .note.orange {
    color: var(--orange);
    background: color-mix(in srgb, var(--orange) 12%, transparent);
  }
  .note.red {
    color: var(--red);
    background: color-mix(in srgb, var(--red) 12%, transparent);
  }
  .legend {
    display: grid;
    gap: 2px;
    margin-top: 14px;
  }
  .legend li {
    padding: 5px 6px;
    margin: 0 -6px;
    border-radius: 8px;
    animation: ctx-fade 0.4s var(--out) both;
  }
  .legend li:nth-child(2) { animation-delay: 40ms; }
  .legend li:nth-child(3) { animation-delay: 80ms; }
  .legend li:nth-child(4) { animation-delay: 120ms; }
  .legend li:nth-child(5) { animation-delay: 160ms; }
  .legend li:nth-child(n + 6) { animation-delay: 200ms; }
  .legend li:not(.muted):hover {
    background: var(--shade);
  }
  .legend .num {
    width: 52px;
  }
  .legend .pct {
    width: 48px;
  }
  .muted {
    color: var(--gray);
  }
  .legend li:not(.muted) + .muted {
    margin-top: 8px;
  }
  .hint {
    text-decoration: underline dotted var(--gray);
    text-underline-offset: 4px;
  }
  .mark {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    flex-shrink: 0;
  }
  .mark.free {
    background: var(--shade);
  }
  .group {
    margin-top: 6px;
  }
  .toggle {
    width: 100%;
    padding: 6px 0;
  }
  .chev {
    color: var(--gray);
    transition: transform 0.2s var(--out);
  }
  .toggle[aria-expanded="true"] .chev {
    transform: rotate(90deg);
  }
  .drawer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.25s var(--out);
  }
  .drawer[data-open] {
    grid-template-rows: 1fr;
  }
  .drawer ul {
    overflow: hidden;
    display: grid;
    gap: 6px;
    padding-left: 24px;
  }
  .drawer[data-open] ul {
    padding-bottom: 6px;
  }
  .list {
    display: grid;
    gap: 12px;
    margin-top: 12px;
  }
  .avatar {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1px solid var(--line);
    font-size: 12px;
    font-weight: 600;
  }
  [data-state] {
    font-weight: 600;
    font-size: 0.9em;
  }
  [data-state="Connected"] {
    color: var(--green);
  }
  [data-state="Needs auth"] {
    color: var(--orange);
  }
  [data-state="Connecting"]::before {
    content: "";
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-right: 6px;
    border-radius: 50%;
    background: currentColor;
    vertical-align: 1px;
    animation: ctx-blink 1s ease-in-out infinite;
  }
  .more {
    margin-top: 12px;
    color: var(--gray);
  }
  .more:hover {
    color: inherit;
  }
  .limit {
    display: grid;
    gap: 6px;
  }
  .num.green { color: var(--green); }
  .num.orange { color: var(--orange); }
  .num.red { color: var(--red); }
  .meter {
    height: 6px;
    border-radius: 99px;
    background: var(--shade);
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
    transition: width 1s var(--out);
  }
  .meter i.green { background: var(--green); }
  .meter i.orange { background: var(--orange); }
  .meter i.red { background: var(--red); }
  @keyframes ctx-spin {
    from {
      transform: rotate(-360deg);
    }
  }
  @keyframes ctx-fade {
    from {
      opacity: 0;
      transform: translateY(3px);
    }
  }
  @keyframes ctx-blink {
    50% {
      opacity: 0.3;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before {
      animation: none !important;
      transition: none !important;
    }
  }
}
`
