'use client'
import React, { useState } from 'react'

const styles = `.demo-plan-vs-actual {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 585px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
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
  & .wrap {
    flex-wrap: wrap;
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
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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

export default function PlanVsActual() {
  const [focus, set] = useState(-1),
    planned = [20, 40, 60, 30, 45, 35, 15],
    actual = [16, 52, 85, 28, 38, 55, 14]
  return (
    <div className="demo-plan-vs-actual">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>☷ Plan vs actual</b>
          <small>Ship the pricing page</small>
          <span className="end">3:32 / 2:55</span>
          <span className="warn">+38s behind</span>
        </div>
        <div className="rule">
          <div className="row">
            <small>STEP</small>
            <small className="end">
              0:30　　 1:00　　 1:30　　 2:00　　 2:30　　 3:00
            </small>
          </div>
          {[
            'Read the brief',
            'Draft the copy',
            'Build the layout',
            'Write the tests',
            'Wire up Stripe',
            'Run tests and fix',
            'Open the pull request',
          ].map((x, i) => {
            const delta = actual[i] - planned[i]
            return (
              <button
                className="row"
                key={x}
                aria-pressed={i === focus}
                onClick={() => set(i)}
                style={{ width: '100%' }}
              >
                <span style={{ width: '29%' }}>✓ {x}</span>
                <div className="grow chart" style={{ height: 18 }}>
                  <div
                    style={{
                      position: 'absolute',
                      top: 4,
                      left: [0, 7, 7, 28, 39, 55, 72][i] + '%',
                      height: 11,
                      width: actual[i] / 2.7 + '%',
                      background: delta > 0 ? '#835022' : '#564568',
                      outline: '1px dashed #888',
                    }}
                  />
                </div>
                <small className={delta > 0 ? 'warn' : 'ok'}>
                  {delta > 0 ? '+' : ''}
                  {delta}s
                </small>
              </button>
            )
          })}
        </div>
        <small className="rule">
          {focus < 0
            ? '▢ Plan　■ Actual　■ Over plan　　ETA 3:33'
            : 'Planned ' + planned[focus] + 's · Actual ' + actual[focus] + 's'}
        </small>
      </div>
    </div>
  )
}
