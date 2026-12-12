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


& .timeline{display:grid;grid-template-columns:29% minmax(0,1fr) 36px;align-items:center;gap:6px;padding:0 4px;min-height:32px;text-align:left}
& .timeline>:last-child{text-align:right}
& .scale{display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}
& .scale small{font-size:10px}
& .timeline .chart{height:100%;min-height:32px}
& .timeline .chart::after{content:"";position:absolute;top:0;bottom:0;left:88.75%;border-left:1px solid #5eafea}
& .timeline .chart::before{content:"";position:absolute;top:0;bottom:0;left:72.92%;border-left:1px dashed #87858e}
& .duration,& .planned{position:absolute;top:50%;transform:translateY(-50%);height:11px;border-radius:3px}
& .planned{border:1px dashed #aba6b4;z-index:1;height:15px}
@container(max-width:410px){& .scale small:nth-child(even){visibility:hidden}& .timeline{font-size:11px}}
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
    actual = [16, 52, 85, 28, 38, 55, 19]
  return (
    <div className="demo-plan-vs-actual">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>☷ Plan vs actual</b>
          <small>Ship the pricing page</small>
          <span className="end">3:33 / 2:55</span>
          <span className="warn">+38s behind</span>
        </div>
        <div className="rule">
          <div className="timeline">
            <small>STEP</small>
            <div className="scale">
              {['0:00', '0:40', '1:20', '2:00', '2:40', '3:20'].map((t) => (
                <small key={t}>{t}</small>
              ))}
            </div>
            <small>Δ</small>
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
                className="timeline"
                key={x}
                aria-pressed={i === focus}
                onClick={() => set(i)}
                style={{ width: '100%' }}
              >
                <span>✓ {x}</span>
                <div className="chart">
                  <div
                    className="planned"
                    style={{
                      left: [0, 20, 20, 80, 80, 125, 160][i] / 2.4 + '%',
                      width: planned[i] / 2.4 + '%',
                    }}
                  />
                  <div
                    className="duration"
                    style={{
                      left: [0, 16, 16, 101, 101, 139, 194][i] / 2.4 + '%',
                      width: actual[i] / 2.4 + '%',
                      background:
                        'linear-gradient(to right,#805fb9 ' +
                        (planned[i] / actual[i]) * 100 +
                        '%,#c08038 0)',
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
            ? '□ Plan　Actual · purple　Over plan · amber　　ETA 3:33'
            : 'Planned ' + planned[focus] + 's · Actual ' + actual[focus] + 's'}
        </small>
      </div>
    </div>
  )
}
