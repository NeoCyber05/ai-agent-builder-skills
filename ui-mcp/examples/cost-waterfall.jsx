'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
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
  [
    'Plan the report',
    'Opus 5.5',
    '0',
    '9',
    '$0.04',
    '4.1k in · 960 out · 3.0s',
  ],
  ['Researcher', 'Gemini', '9', '7', '$0.03', '38.4k in · 1.3k out · 8.5s'],
  [
    'Write the report',
    'Opus 5.5',
    '16',
    '54',
    '$0.25',
    '21.8k in · 5.6k out · 7.5s',
  ],
  ['Reviewer', 'Haiku 5.5', '70', '7', '$0.03', '26k in · 700 out · 3.3s'],
  [
    'Apply review',
    'Sonnet 5.5',
    '77',
    '22',
    '$0.10',
    '24.5k in · 1.9k out · 2.8s',
  ],
  ['Save report', 'Notion', '99', '1', '$0.01', '875ms'],
]

export default function CostWaterfall() {
  const [selected, select] = useState(-1)
  const [tokens, setTokens] = useState(false)
  return (
    <div className="local-cost-waterfall">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <b>✧ Run cost</b>
          <small className="fill">Report on LLM API prices in 2026</small>
          {['Cost', 'Tokens'].map((s, i) => (
            <button
              type="button"
              key={s}
              className="chip"
              aria-pressed={!!i === tokens}
              onClick={() => setTokens(!!i)}
            >
              {s}
            </button>
          ))}
          <Badge color="#65d593">Done</Badge>
        </div>
        <div className="cols foot head">
          {['TOTAL COST', 'TOTAL TOKENS', 'MOST EXPENSIVE'].map((s, i) => (
            <div key={s}>
              <small>{s}</small>
              <br />
              <b>{['$0.46', '125k', 'Write the report · $0.25'][i]}</b>
            </div>
          ))}
        </div>
        <div className="timeline">
          <div className="line">
            <div className="who" />
            <div
              className="line fill"
              style={{ justifyContent: 'space-between' }}
            >
              {['$0', '$0.20', '$0.40'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </div>
            <div className="duration" />
          </div>
          {rows.map(([name, label, left, width, time, note], i) => (
            <div key={name} className="lane line">
              <div className="who">
                <Dot i={i} /> {name}
              </div>
              <div className="track">
                <button
                  type="button"
                  className="span"
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                  title={label + ' · ' + note}
                  style={{
                    left: (tokens ? [0, 4, 36, 58, 79, 99][i] : left) + '%',
                    width: (tokens ? [4, 32, 22, 21, 20, 1][i] : width) + '%',
                    backgroundColor: '#514462',
                    color: '#f2eaff',
                  }}
                >
                  <span>{label}</span>
                </button>
              </div>
              <small className="duration">{time}</small>
            </div>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected][1]}</b> · {rows[selected][5]}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-cost-waterfall {
  width: 100%;
  max-width: 756px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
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
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .who {
    width: 31%;
  }
  .duration {
    width: 22%;
  }
  .span {
    padding: 0;
    height: 41%;
    top: 29%;
    font-size: 0;
  }
  .track {
    height: 3em;
  }
  .lane {
    border: 0;
  }
}
`
