'use client'
import React, { useState } from 'react'

const styles = `.demo-judge-bracket {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 640px;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
export default function JudgeBracket() {
  const [match, set] = useState(null)
  const names = [
      'Idempotency key',
      'Retry guard',
      'Row lock',
      'No retries',
      'Webhook dedupe',
      'State machine',
      'Button debounce',
      'Refund later',
    ],
    rounds = [
      [0, 1, 2, 3, 4, 5, 6, 7],
      [0, 2, 4, 7],
      [0, 4],
    ],
    scores = [
      [9.1, 6.2, 8.3, 4.1, 8.7, 7.2, 3.8, 5.1],
      [9.2, 8, 8.8, 4.6],
      [9.4, 8.6],
    ]
  return (
    <div className="demo-judge-bracket">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Judge</b>
          <small>Fix duplicate charges when a payment is retried</small>
          <span className="end">Idempotency key wins</span>
        </div>
        <div className="scroll">
          <div
            style={{
              minWidth: 485,
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: '4%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={rounds
                .slice(0, 2)
                .flatMap((r, j) =>
                  r.map((n, k) => [
                    25 + 35 * j,
                    5 + ((k + 0.5) * 95) / r.length,
                    39 + 35 * j,
                    5 + ((Math.floor(k / 2) * 2 + 1) * 95) / r.length,
                    rounds[j + 1].includes(n) ? '#4ea5f2' : '#444',
                  ]),
                )}
            />
            {rounds.map((r, j) => (
              <div key={j}>
                <small>{['QUARTERFINAL', 'SEMIFINAL', 'FINAL'][j]}</small>
                <div
                  className="stack"
                  style={{ height: 320, justifyContent: 'space-around' }}
                >
                  {r.map((n, k) => (
                    <button
                      className="row node"
                      key={n}
                      style={{
                        color: (rounds[j + 1] ?? [0]).includes(n)
                          ? 'white'
                          : '#969699',
                      }}
                      onClick={() => set([j, k - (k % 2)])}
                    >
                      ✦ {names[n]}
                      <b className="end">{scores[j][k]}</b>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        {match && (
          <div className="tile">
            {[0, 1].map((i) => {
              let [j, k] = match
              return (
                <div key={i}>
                  {names[rounds[j][k + i]]}　{scores[j][k + i]} ·{' '}
                  {
                    [
                      'Deduplicates before charging',
                      'Race window during retry',
                      'Serializes competing writes',
                      'Loses legitimate payments',
                      'Catches repeated events',
                      'Requires extra states',
                      'Only protects the client',
                      'Refund comes after the charge',
                    ][rounds[j][k + i]]
                  }
                </div>
              )
            })}
            <button onClick={() => set(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
