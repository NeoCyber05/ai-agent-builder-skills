'use client'
import React, { useState } from 'react'

const styles = `.demo-rewind-branches {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 620px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .blue {
    color: #59adff;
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
export default function RewindBranches() {
  const [step, control, reset] = usePlayback(23, 33),
    [branch, set] = useState(1)
  return (
    <div className="demo-rewind-branches">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>↶　Migrate billing to Stripe v2</b>
          <small>Attempt {branch + 1}</small>
          <span className="end">0:{step} / 0:33</span>
          {control}
        </div>
        <div className="chart stack rule" style={{ minHeight: 165 }}>
          <small>0:00　　　　　 0:10　　　　　 0:20　　　　　　 0:30</small>
          <b>⠿ Attempt 1</b>
          <div className="row wrap">
            {[
              'Read schema',
              'Write migration',
              'Run migration',
              'Drop old table',
            ].map((x, i) => (
              <button
                className={i < 2 ? 'blue tile' : 'mute tile'}
                key={x}
                onClick={() => {
                  set(branch + 1)
                  reset(5 + i * 6)
                }}
              >
                {x}
              </button>
            ))}
            <small className="bad">× 12 tests fail</small>
          </div>
          <div style={{ marginLeft: '37%', color: '#c78bff' }}>
            ╰── Attempt {branch + 1}
            <div className="tile">
              {step < 20
                ? 'Add backfill'
                : step < 33
                  ? 'Run migration'
                  : '✓ Tests passed'}
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: (step / 40) * 100 + '%',
              height: '100%',
              borderLeft: '1px solid #438ad1',
              pointerEvents: 'none',
            }}
          />
        </div>
        <div className="tile stack">
          <small>Context　200k window</small>
          {[49, 46, branch > 1 ? 38 : 0].map((v, i) => (
            <div className="row" key={i}>
              ⠿ Attempt {i + 1}
              <div className="grow">
                <Bar value={v / 2} color={i ? '#8766a5' : '#428fcd'} />
              </div>
              {v}k
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
