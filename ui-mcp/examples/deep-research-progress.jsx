'use client'
import React, { useState } from 'react'

const styles = `.demo-deep-research-progress {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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
export default function DeepResearchProgress() {
  const [step, control] = usePlayback(6, 10, 2500),
    [selected, set] = useState(null)
  const current = selected ?? Math.min(9, step),
    count = Math.floor(step / 2)
  return (
    <div className="demo-deep-research-progress">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Research agent</b>
          <small>Claude Opus 5.5</small>
          <span className="end">1:26</span>
          {control}
        </div>
        <div
          className="grid"
          style={{ position: 'relative', isolation: 'isolate', gap: '8%' }}
        >
          <Wires
            paths={[
              [40, 10 + current * 9, 60, 15 + Math.floor(current / 2) * 18],
            ]}
          />
          <div className="stack">
            <small>Sources</small>
            {[
              'Agentforce pricing',
              'Breeze agents and credits',
              'Notion AI in Business',
              'Agents in Linear',
              'Fin’s price per resolution',
              'Agentic pricing report',
              'API pricing',
              'Claude pricing',
              'Customer support',
              'Credit benchmarks',
            ].map((x, i) => (
              <button
                key={x}
                aria-pressed={current === i}
                onClick={() => set(current === i ? null : i)}
              >
                {i < step ? '✓' : '◌'}　{x}
              </button>
            ))}
          </div>
          <div className="stack">
            <small>Report</small>
            {[
              'Pricing models in use',
              'What the big platforms charge',
              'Paying per outcome',
              'Model costs and margins',
              'What to recommend',
            ].map((x, i) => (
              <button
                className="node grow"
                key={x}
                aria-pressed={Math.floor(current / 2) === i}
                onClick={() => set(i * 2)}
              >
                {i + 1}　{x}
                <br />
                <small>
                  {i < count
                    ? '✓ 520 words'
                    : i === count
                      ? 'Writing…'
                      : 'Waiting for sources'}
                </small>
              </button>
            ))}
          </div>
        </div>
        <div className="rule">
          Sources {step}/10　Citations {step * 2}　Words {count * 520}　　
          {count}/5 sections
        </div>
      </div>
    </div>
  )
}
