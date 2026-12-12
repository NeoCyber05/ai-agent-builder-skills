'use client'
import React, { useState } from 'react'

const styles = `.demo-handoff-relay {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 455px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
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
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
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
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={`M${x} ${y} C${(x + X) / 2} ${y},${(x + X) / 2} ${Y},${X} ${Y}`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
function usePlayback(start, total, ms = 1000) {
  const [step, setStep] = React.useState(start),
    [playing, setPlaying] = React.useState(true)
  React.useEffect(() => {
    if (playing && step < total) {
      const t = setTimeout(() => setStep(step + 1), ms)
      return () => clearTimeout(t)
    }
  }, [step, playing, total, ms])
  const control = (
    <button
      onClick={() => {
        if (step === total) setStep(0)
        setPlaying(step === total || !playing)
      }}
    >
      {step === total ? 'Replay' : playing ? 'Pause' : 'Resume'}
    </button>
  )
  return [step, control, setStep]
}
export default function HandoffRelay() {
  const [step, control, set] = usePlayback(3, 4, 1800),
    names = ['Triage', 'Researcher', 'Writer', 'Reviewer']
  return (
    <div className="demo-handoff-relay">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Handoff Relay</b>
          <small className="end">
            {(step * 2.625).toFixed(1)}s　${(0.0925 * step).toFixed(2)}
          </small>
          {control}
        </div>
        <small>Summarize churn drivers from Q2 tickets</small>
        <div
          className="row"
          style={{
            margin: '24px 0',
            justifyContent: 'space-between',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires paths={[[10, 24, 90, 24]]} />
          {names.map((x, i) => (
            <button
              className="center"
              key={x}
              onClick={() => set(i)}
              style={{ padding: 0, opacity: i > step ? 0.4 : 1 }}
            >
              <span
                className="node"
                style={{
                  display: 'inline-block',
                  fontSize: 20,
                  color: ['#469bff', '#bf7bff', '#ff8e41', '#5fdd96'][i],
                }}
              >
                ⠿
              </span>
              <div>{x}</div>
              <small>{['Router', 'Analyst', 'Author', 'Approver'][i]}</small>
            </button>
          ))}
        </div>
        <div className="stack rule">
          {[
            'Read Q2 ticket sample',
            'Grouped churn reasons',
            'Draft v1 attached',
            'Checking citations',
            'Policy scan clean',
            'Posting to #cx-insights',
            'Reviewer signed off',
          ]
            .slice(Math.max(0, step - 2), step + 3)
            .map((x, i) => (
              <div className="row" key={x}>
                <span className="ok">⠿</span>
                {x}
                <small className="end">
                  {Math.max(0, step * 2.625 - (4 - i) * 0.6).toFixed(1)}s
                </small>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
