'use client'
import React, { useState } from 'react'

const styles = `.demo-parallel-attempts {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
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
export default function ParallelAttempts() {
  const [step, control] = usePlayback(0, 12, 900),
    progress = [56, 70, 53].map((v, i) =>
      Math.min(100, v + step * [5, 6, 4][i]),
    ),
    done = progress.filter((x) => x === 100).length
  return (
    <div className="demo-parallel-attempts">
      <style>{styles}</style>
      <div className="stack">
        <div className="row wrap">
          <b>☷　Best of 3</b>
          <small>Fix the flaky checkout test</small>
          <span className="end">{done} of 3 done</span>
          {control}
        </div>
        {['Opus 5.5', 'GPT-6 Sol', 'Gemini 3.8 Pro'].map((x, i) => (
          <div className="node row" key={x}>
            <div style={{ width: '45%' }}>
              <b>✦ {x}</b>{' '}
              <small>
                {
                  [
                    'Add a retry with backoff',
                    'Mock the payment API',
                    'Wait for the network',
                  ][i]
                }
              </small>
              <br />
              <span className="blue">
                {progress[i] < 100
                  ? 'Running tests ' + Math.floor(progress[i] / 5) + '/20'
                  : 'Score ' + [8.1, 9.4, 7.5][i]}
              </span>
            </div>
            <div className="grow">
              <Bar
                value={progress[i]}
                color={progress[i] < 100 ? '#417caa' : '#62c690'}
              />
            </div>
            {progress[i]}%
            <small>${(0.17 + i * 0.02 + step * 0.01).toFixed(2)}</small>
          </div>
        ))}
        {done === 3 && <b className="ok">✓ GPT-6 Sol selected · 9.4</b>}
      </div>
    </div>
  )
}
