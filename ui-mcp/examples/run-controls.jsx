'use client'
import React, { useState } from 'react'

const styles = `.demo-run-controls {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 525px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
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
export default function RunControls() {
  const [text, edit] = useState(''),
    [queue, save] = useState('Add a packing list for March weather'),
    [mode, set] = useState(1),
    [steer, send] = useState(''),
    [ask, toggle] = useState(true)
  const words =
    'Day 1 — Alfama and Graça. Start at the Miradouro da Senhora do Monte before the crowds, then walk down through Graça to a late lunch at a tasca near the Feira da Ladra. Day 2 — Belém for pastries and the waterfront. Day 3 — Take a train to Sintra for the gardens.'.split(
      ' ',
    )
  const [step, advance, reset] = usePlayback(33, words.length, 340)
  return (
    <div className="demo-run-controls">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && advance.props.children === 'Pause')
            advance.props.onClick()
        }}
      >
        <div className="tile end" style={{ maxWidth: '80%', marginBottom: 15 }}>
          Plan four days in Lisbon in March – good food, one day trip, nothing
          too touristy.
        </div>
        <div className="row">
          <span className="mark">⠿</span>
          <b>Trip planner</b>
          <span className="mute">
            {step === words.length
              ? 'Done'
              : advance.props.children === 'Pause'
                ? 'Writing'
                : 'Stopped'}
          </span>
        </div>
        <div style={{ marginLeft: 24 }}>
          {words.slice(0, step).join(' ')}
          <span className="blue">{step < words.length ? ' ▏' : ''}</span>
          {steer && <p className="blue">↳ {steer}</p>}
        </div>
        <div className="tile stack">
          {queue && (
            <div className="row">
              {queue}
              <button className="end" onClick={() => save('')}>
                Next ×
              </button>
            </div>
          )}
          <input
            placeholder="Steer the agent, or queue what’s next…"
            value={text}
            onChange={(e) => edit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && text) {
                send(text)
                edit('')
              }
            }}
          />
          <div className="row wrap">
            <Tabs labels={['Chat', 'Act']} value={mode} onChange={set} />
            <button onClick={() => toggle(!ask)}>
              {ask ? 'Ask first' : 'Auto'}
            </button>
            {text && (
              <button
                onClick={() => {
                  save(text)
                  edit('')
                }}
              >
                Queue
              </button>
            )}
            <small className="end">
              {Math.round((step * 100) / words.length)}%
            </small>
            <button className="tile" onClick={advance.props.onClick}>
              {advance.props.children === 'Pause'
                ? '□ Stop　Esc'
                : advance.props.children}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
