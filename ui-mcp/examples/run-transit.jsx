'use client'
import React, { useState } from 'react'
import { Route } from 'lucide-react'
const styles = `.demo-run-transit {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
export default function RunTransit() {
  const [open, toggle] = useState(false)
  const [step, control] = usePlayback(380, 700, 1000),
    left = 700 - step
  return (
    <div className="demo-run-transit">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Route size={16} color="#44bfff" />
          <b>Customer migration</b>
          <button
            className="node end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Open →'}
          </button>
        </div>
        <div
          className="panel stack"
          style={{ minHeight: 142, justifyContent: 'center' }}
        >
          <div className="row">
            <div>
              <b>Postgres</b>
              <br />
              <small>prod-eu-1</small>
            </div>
            <span className="grow" style={{ borderTop: '1px solid #444' }} />
            <small>
              ETA · {Math.floor(left / 60)}m {left % 60}s
            </small>
            <span className="grow" style={{ borderTop: '1px solid #444' }} />
            <div>
              <b>Supabase</b>
              <br />
              <small>eu-central-1</small>
            </div>
          </div>
          <div style={{ position: 'relative', marginTop: 10 }}>
            <Bar
              value={step / 7}
              height={22}
              color="linear-gradient(110deg,#169bcf,#8fcfff,#3497ff)"
            />
            <span
              style={{
                position: 'absolute',
                left: 'max(0%,calc(' + step / 7 + '% - 18px))',
                top: 1,
              }}
            >
              ⠿
            </span>
          </div>
          {open && (
            <div className="rule">
              {step * 100} / 70,000 customers　{control}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
