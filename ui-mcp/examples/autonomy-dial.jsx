'use client'
import React, { useState } from 'react'
import { Lock } from 'lucide-react'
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
  ['Read files and docs', ''],
  ['Draft emails', ''],
  ['Update CRM records', 'Risky'],
  ['Send emails', 'Risky'],
  ['Delete files', 'Destructive'],
  ['Spend money', 'Destructive'],
]

export default function AutonomyDial() {
  const [level, change] = useState(1)
  const count = [0, 2, 5][level]
  return (
    <div className="local-autonomy-dial">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <Dot />
          <div>
            <b>Sales agent</b>
            <br />
            <small>What it may do without asking you</small>
          </div>
        </div>
        <div className="cols">
          {['Always ask', 'If risky', 'Full auto'].map((s, i) => (
            <button
              type="button"
              key={s}
              aria-pressed={i === level}
              onClick={() => change(i)}
            >
              {s}
            </button>
          ))}
        </div>
        {[rows.slice(0, count), rows.slice(count)].map((group, j) => (
          <div key={j} className="foot">
            <small>
              {j ? 'Asks you first' : 'Runs on its own'}　{group.length}
            </small>
            {group.map(([s, r]) => (
              <div key={s} className="line item">
                <Dot i={rows.findIndex((row) => row[0] === s) + 1} />
                {s}{' '}
                {r && (
                  <Badge color={r === 'Risky' ? colors[3] : colors[6]}>
                    {r}
                  </Badge>
                )}
                {s === 'Spend money' && <Lock size="1em" className="end" />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-autonomy-dial {
  width: 100%;
  max-width: 360px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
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
  .end {
    margin-left: auto;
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
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .cols {
    background: #262629;
    padding: 0.25em;
    border-radius: 0.5em;
  }
  .cols button {
    text-align: center;
    padding: 0.4em;
    font-size: 0.92em;
  }
  .cols button[aria-pressed="true"] {
    background: #19191b;
  }
}
`
