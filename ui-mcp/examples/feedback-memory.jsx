'use client'
import React, { useState } from 'react'

const styles = `.demo-feedback-memory {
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
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
export default function FeedbackMemory() {
  const [status, set] = useState('New'),
    [focus, select] = useState(-1)
  return (
    <div className="demo-feedback-memory">
      <style>{styles}</style>
      <div className="panel">
        <div className="row">
          Your feedback
          <small className="end">⠿ Writer is learning · {status}</small>
        </div>
        <div
          className="row"
          style={{ gap: '13%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={[
              [40, 10, 60, 30],
              [40, 30, 60, 50, '#a678ff'],
              [40, 50, 60, 30],
              [40, 70, 60, 70, '#e34b94'],
            ]}
          />
          <div className="grow stack">
            {[
              'Use her name, not Dear customer',
              'Don’t promise a refund date',
              'Again Dear customer — use names',
              'Way too long, nobody reads this',
              'Replies should fit a phone screen',
            ].map((s, i) => (
              <button
                key={s}
                className="tile"
                onClick={() => select([0, 1, 0, 2, 2][i])}
              >
                <b>{['Maya Chen', 'Jonas Weber', 'Priya Raman'][i % 3]}</b>
                <small>　Intercom</small>
                <div>“{s}”</div>
              </button>
            ))}
          </div>
          <div className="grow stack">
            {[
              'Greet customers by first name',
              'Never promise refund dates',
              'Keep replies under 120 words',
            ].map((s, i) => (
              <div
                className="tile"
                style={{ outline: i === focus ? '1px solid #379cff' : 'none' }}
                key={s}
              >
                <b>{s}</b>
                <div>
                  {i < 2 ? (
                    <small>
                      {['Tone · 2 corrections', 'Refunds · 1 correction'][i]}
                    </small>
                  ) : status === 'New' ? (
                    <>
                      <button className="strong" onClick={() => set('Kept')}>
                        Keep
                      </button>
                      <button onClick={() => set('Forgotten')}>Forget</button>
                    </>
                  ) : (
                    <button onClick={() => set('New')}>{status} · Undo</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
