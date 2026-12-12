'use client'
import React, { useState } from 'react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['System prompt', '3.2K'],
  ['14 tools', '9.8K'],
  ['The cart total is off by a cent – can you fix it?', '400'],
  ['Looking at how the cart adds up', '800'],
  ['search_code · cart total', '6.2K'],
  ['src/cart/cart.ts', '18.4K'],
  ['read_file · pricing.ts', '14.1K'],
]

export default function ContextCompaction() {
  const [compact, set] = useState(false)
  return (
    <div className="local-context-compaction">
      <style>{styles}</style>
      <div className="surface">
        <div className="line wrap head">
          <b>Fix the cart total</b>
          <Badge>Claude Sonnet</Badge>
          <span className="end">
            <Badge color="#77aaff">
              {compact ? 'Compacted' : 'Compacting 11'}
            </Badge>
          </span>
          {compact ? '42%' : '80%'}
        </div>
        <div className="strip">
          {[2, 5, 12, 9, 14, 10, 13, 15].map((v, i) => (
            <i
              key={i}
              style={{
                width: v * (compact ? 0.51 : 1) + '%',
                background: colors[i],
              }}
            />
          ))}
        </div>
        <div className="line head">
          {compact ? '83K' : '161K'}
          <small>of 200K</small>
          <small className="end">
            {compact ? '117K' : '39.1K'} left · compacts at 160K
          </small>
        </div>
        {rows.slice(0, compact ? 2 : 7).map(([s, t], i) => (
          <div className="item line fade" key={s}>
            <Dot i={i} />
            {s}
            <small className="end">{t}</small>
          </div>
        ))}
        {compact && (
          <div className="panel">
            Summary · 11 entries combined. Investigating the 1¢ rounding
            difference in cart.ts and pricing.ts.
          </div>
        )}
        <div className="line foot">
          <button
            type="button"
            className="chip end"
            onClick={() => set(!compact)}
          >
            {compact ? 'Restore preview' : 'Compact now'}
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-context-compaction {
  width: 100%;
  max-width: 494px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .wrap {
    flex-wrap: wrap;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(15px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .strip {
    display: flex;
    gap: 1px;
    background: #303034;
    height: 0.6em;
    margin: 0.55em 0;
  }
}
`
