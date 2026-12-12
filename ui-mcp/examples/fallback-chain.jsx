'use client'
import React, { useState } from 'react'

const styles = `.demo-fallback-chain {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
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
export default function FallbackChain() {
  const [step, control] = usePlayback(0, 3, 2300)
  return (
    <div className="demo-fallback-chain">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Summarize support ticket</b>
          <small className="end">Attempt {Math.min(3, step + 1)} of 4</small>
          {control}
        </div>
        <div
          className="panel row"
          style={{ position: 'relative', isolation: 'isolate', gap: '7%' }}
        >
          <Wires
            paths={[0, 1, 2, 3].flatMap((i) => [
              [
                15,
                50,
                32,
                15 + 23 * i,
                i < Math.min(step, 2)
                  ? 'salmon'
                  : i === Math.min(step, 2)
                    ? '#48abff'
                    : '#444',
              ],
              [
                67,
                15 + 23 * i,
                86,
                50,
                i === 2 && step === 3 ? '#68db98' : '#444',
              ],
            ])}
          />
          <div className="tile wide">Request</div>
          <div className="grow stack">
            {['Claude Opus 5.5', 'GPT-6', 'Gemini 3.8 Pro', 'Grok 4'].map(
              (x, i) => (
                <div key={x} className="tile stack">
                  <b>{x}</b>
                  <small>
                    {i < step
                      ? ['Timeout', 'Unavailable', 'Answered'][i]
                      : i === step && step !== 3
                        ? 'Trying…'
                        : 'Waiting'}
                  </small>
                  <Bar
                    value={i < step ? 100 : i === step && step < 3 ? 36 : 0}
                    color={
                      i < step ? (i === 2 ? '#64db94' : 'salmon') : '#49aaff'
                    }
                  />
                </div>
              ),
            )}
          </div>
          <div className="tile">{step === 3 ? 'Answered' : 'Response'}</div>
        </div>
      </div>
    </div>
  )
}
