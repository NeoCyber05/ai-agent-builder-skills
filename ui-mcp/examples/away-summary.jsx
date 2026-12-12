'use client'
import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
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
const rows = [
  ['Ingest pipeline', 'Answered: Kafka · deploying to staging'],
  ['Weekly report', 'Answered: the whole team · sent'],
  ['Billing sync', 'Retried · synced all 3,900 invoices'],
  ['Auth refactor', 'Opened PR #482 · on staging'],
  ['Usage page', 'Shipped to Northwind'],
  ['Support inbox', 'Answered 14 tickets'],
  ['Search reindex', 'Indexed 7,800 records'],
  ['Docs', 'Published release notes'],
]

export default function AwaySummary() {
  const [selected, select] = useState(-1)
  const [show, showAll] = useState(false)
  const [folded, fold] = useState(false)
  return (
    <div className="local-away-summary">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <b>While you were away</b>
          <span className="fade">· 2h 14m</span>
          <button type="button" className="end" onClick={() => fold(!folded)}>
            <Dot /> 8 done {folded ? '⌄' : ''}
          </button>
        </div>
        {!folded && (
          <>
            <div className="foot">
              {rows.slice(0, show ? 8 : 5).map(([name, action], i) => (
                <div className="line item" key={name}>
                  <CheckCircle2 color="#44afff" size="1.1em" />
                  <div className="fill">
                    <b>{name}</b>
                    <div className="fade">{action}</div>
                    {selected === i && (
                      <small>
                        Run #{482 - i} · Completed {i * 12 + 5} minutes ago
                      </small>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => select(i === selected ? -1 : i)}
                  >
                    {selected === i ? 'Close' : 'Open'}
                  </button>
                </div>
              ))}
            </div>
            <div className="line foot">
              <button type="button" onClick={() => showAll(!show)}>
                {show ? 'Show less' : 'Show 3 more'} ⌄
              </button>
              <button type="button" className="end" onClick={() => fold(true)}>
                ✓ Got it
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-away-summary {
  width: 100%;
  max-width: 635px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.4 "Inter Variable",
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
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
      font-size: min(14px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
}
`
