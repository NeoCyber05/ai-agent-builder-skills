'use client'
import React, { useState } from 'react'
import { X, Timer } from 'lucide-react'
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
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['Working', '24h 28m', '54'],
  ['Tool calls', '6h 12m', '14'],
  ['Waiting on you', '10h 41m', '24'],
  ['Idle', '3h 39m', '8'],
]

export default function AgentTimeSplit() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-time-split">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <Timer size="1.2em" color="#c082ff" />
          <b>Support agent this week</b>
          <button
            type="button"
            className="chip end"
            onClick={() => select(selected < 0 ? 0 : -1)}
          >
            Open →
          </button>
        </div>
        <div className="panel">
          <div className="line wrap">
            <b style={{ fontSize: '1.4em' }}>45h 00m</b>
            <span className="fill" />
            {rows.map(([s], i) => (
              <button type="button" key={s} onClick={() => select(i)}>
                <Dot i={i} /> <small>{s}</small>
              </button>
            ))}
          </div>
          <div className="ticks">
            {Array.from({ length: 60 }, (_, i) => (
              <i
                key={i}
                style={{
                  background: colors[i < 32 ? 0 : i < 41 ? 1 : i < 55 ? 2 : 3],
                }}
              />
            ))}
          </div>
          <div className="cols" style={{ '--columns': 4 }}>
            {rows.map(([s, time, p], i) => (
              <button
                type="button"
                style={{
                  borderLeft: '2px solid ' + colors[i],
                  paddingLeft: '.6em',
                }}
                key={s}
                onClick={() => select(i)}
              >
                <b>{time}</b>
                <br />
                <small>{p}%</small>
              </button>
            ))}
          </div>
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {rows[selected][0]} · {rows[selected][1]} of 45 hours (
            {rows[selected][2]}%)
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-time-split {
  width: 100%;
  max-width: 555px;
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
  .fill {
    flex: 1;
  }
  .wrap {
    flex-wrap: wrap;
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
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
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
  .surface {
    background: #252527;
  }
  .panel {
    background: #1d1d1f;
  }
  .ticks {
    display: flex;
    gap: 2px;
    margin: 1.4em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.55em;
    border-radius: 2px;
  }
}
`
