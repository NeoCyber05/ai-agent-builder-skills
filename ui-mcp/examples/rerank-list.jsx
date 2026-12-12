'use client'
import React, { useState } from 'react'

const styles = `.demo-rerank-list {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 390px;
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
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
export default function RerankList() {
  const [step, control] = usePlayback(1, 6, 1300),
    [selected, set] = useState(-1),
    rows = [
      'Billing › Payment methods',
      'Billing › Pending holds',
      'Pricing',
      'Charged twice on the 1st',
      'Refunds',
      'Invoices › Proration',
    ],
    scores = [0.22, 0.93, 0.12, 0.98, 0.62, 0.34],
    order = [0, 1, 2, 3, 4, 5]
  if (step === 6) order.sort((a, b) => scores[b] - scores[a])
  return (
    <div className="demo-rerank-list">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Reranker</b>
          <small className="end">Reranking {step}/6</small>
          {control}
        </div>
        <b>⌕　Why was my card charged twice?</b>
        <div className="tile stack">
          <small>6 chunks　　　　　　Relevance</small>
          {order.map((i, k) => (
            <button
              className="row"
              key={i}
              aria-pressed={selected === i}
              onClick={() => set(i)}
              style={{
                borderTop:
                  step === 6 && k === 3 ? '1px dashed #56bcff' : 'none',
                opacity: step === 6 && k > 2 ? 0.5 : 1,
              }}
            >
              {k + 1}
              <div className="grow">
                <b>{rows[i]}</b>
                <div className={selected === i ? '' : 'clip'}>
                  <small>
                    {
                      [
                        'Add a card under Settings → Billing.',
                        'A pending hold may appear beside the charge.',
                        'Plans are billed monthly.',
                        'One charge was temporary and disappeared.',
                        'Refunds take 5–10 business days.',
                        'Mid-month upgrades add prorated charges.',
                      ][i]
                    }
                  </small>
                </div>
              </div>
              <div style={{ width: '12%' }}>
                <Bar
                  value={scores[i] * 100}
                  color={i < step ? '#368fdb' : '#666'}
                />
              </div>
              {scores[i].toFixed(2)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
