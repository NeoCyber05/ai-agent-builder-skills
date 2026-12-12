'use client'
import React, { useState } from 'react'

const styles = `.demo-decision-pipeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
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
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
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
  & .flow {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 44px 7%;
    isolation: isolate;
    position: relative;
  }
  & .flow button {
    padding: 10px;
  }
  @container (max-width:430px) {
    & .flow {
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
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
export default function DecisionPipeline() {
  const [step, control] = usePlayback(4, 6, 1800),
    [focus, set] = useState(-1)
  const nodes = [
    ['Intercom', 'Charged twice for my plan', 'I see two charges of $38'],
    ['Extract', 'Amount and plan', '$38 · Pro'],
    ['Check', 'Charged twice?', 'true · 0.97'],
    ['Infer', 'In refund policy?', 'true · 0.92'],
    ['Route', 'Where to send it?', 'Refund'],
    ['Refund $38', 'Result', 'Refund issued'],
  ]
  return (
    <div className="demo-decision-pipeline">
      <style>{styles}</style>
      <div className="flow">
        <Wires
          paths={[
            [25, 22, 75, 22],
            [85, 35, 15, 65],
            [25, 77, 75, 77],
          ]}
        />
        {nodes.map(([label, q, a], i) => (
          <button
            className="node stack"
            key={label}
            aria-pressed={focus === i}
            onClick={() => set(i === focus ? -1 : i)}
          >
            <div className="row">
              <b>{label}</b>
              <span className="end ok">
                {i < step ? '✓' : i === step ? '◌' : '·'}
              </span>
            </div>
            <div className="tile">
              <small>{q}</small>
              <p>{i < step ? a : '—'}</p>
            </div>
            <small>
              {focus === i
                ? 'Typed output · ' + a
                : i < step
                  ? '0.' + (42 - i * 3) + ' ms　 $0.00002'
                  : 'Waiting'}
            </small>
          </button>
        ))}
      </div>
      <div className="center">{control}</div>
    </div>
  )
}
