'use client'
import React, { useState } from 'react'

const styles = `.demo-running-now {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`

export default function RunningNow() {
  const [open, toggle] = useState(true),
    [statuses, set] = useState([1, 2, 1, 0, 1]),
    [review, show] = useState(false),
    [expanded, expand] = useState(false)
  return (
    <div className="demo-running-now">
      <style>{styles}</style>
      <div className="stack">
        <div className="panel row">
          <b>◩　Acme / Agents</b>
          <button
            className="end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            ◉ {statuses.filter((x) => x === 1).length} running　·　
            {statuses.includes(2) ? '1 needs you' : 'All clear'}{' '}
            {open ? '⌃' : '⌄'}
          </button>
        </div>
        {open && (
          <div
            className="panel stack end"
            style={{ width: expanded ? '100%' : 'min(100%,310px)' }}
          >
            <small>BACKGROUND TASKS　5</small>
            {[
              'Ingest pipeline',
              'Refund review',
              'Weekly report',
              'Dependency upgrade',
              'Lead enrichment',
            ].map((x, i) => (
              <div className="row" key={x}>
                <span className={statuses[i] === 2 ? 'warn' : 'ok'}>◷</span>
                <div className="grow">
                  <b>{x}</b>
                  <br />
                  <small>
                    {statuses[i] === 0 ? 'Paused · ' : ''}
                    {
                      [
                        'Writing the index',
                        'Approve a $240 refund',
                        'Checking numbers',
                        'Running 212 tests',
                        'Finding titles',
                      ][i]
                    }
                  </small>
                </div>
                <button
                  disabled={statuses[i] === 3}
                  onClick={() =>
                    statuses[i] === 2
                      ? show(!review)
                      : set(statuses.map((v, k) => (k === i ? 1 - v : v)))
                  }
                >
                  {['Resume', 'Pause', 'Open', 'Approved'][statuses[i]]}
                </button>
              </div>
            ))}
            {review && (
              <button
                className="strong"
                onClick={() => {
                  set(statuses.map((x) => (x === 2 ? 3 : x)))
                  show(false)
                }}
              >
                Approve $240 refund
              </button>
            )}
            <button className="rule" onClick={() => expand(!expanded)}>
              {expanded ? 'Collapse' : 'Open Tasks　›'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
