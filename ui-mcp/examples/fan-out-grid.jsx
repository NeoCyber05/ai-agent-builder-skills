'use client'
import React, { useState } from 'react'

const styles = `.demo-fan-out-grid {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
export default function FanOutGrid() {
  const [step, control] = usePlayback(63, 240, 140),
    [cell, set] = useState(null)
  const running = Math.min(13, 240 - step)
  return (
    <div className="demo-fan-out-grid">
      <style>{styles}</style>
      <div className="stack">
        <div className="row wrap">
          <b>⚯ Fan-out</b> Enrich 240 leads{' '}
          <span className="end">
            {step}/240　${(step * 0.0145).toFixed(2)}
          </span>
          {control}
        </div>
        <div className="panel stack">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(9px,1fr))',
              gap: 3,
            }}
          >
            {Array.from({ length: 240 }, (_, i) => (
              <button
                key={i}
                title={'Lead ' + (i + 1)}
                onClick={() => set(i)}
                style={{
                  aspectRatio: 1,
                  padding: 0,
                  borderRadius: 2,
                  background:
                    i < step
                      ? '#35594a'
                      : i < step + running
                        ? i % 5
                          ? '#275280'
                          : '#985637'
                        : '#2b2b2e',
                  outline: cell === i ? '1px solid white' : 'none',
                }}
              />
            ))}
          </div>
          <small>
            ■ {step} done　■ {running} processing　
            {cell !== null &&
              'Lead ' +
                (cell + 1) +
                ' · ' +
                (cell < step
                  ? 'Done'
                  : cell < step + running
                    ? 'Processing'
                    : 'Queued')}
          </small>
        </div>
      </div>
    </div>
  )
}
