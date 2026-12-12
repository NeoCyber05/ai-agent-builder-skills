'use client'
import React, { useState } from 'react'

const styles = `.demo-handoff-swimlanes {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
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
  & .warn {
    color: #ffb455;
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
export default function HandoffSwimlanes() {
  const [approved, set] = useState(false),
    [selected, inspect] = useState(null)
  return (
    <div className="demo-handoff-swimlanes">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Ship the billing fix</b>
          <span className="end warn">
            {approved ? '6 of 6 · Deployed' : '4 of 6　Waiting for you'}
          </span>
        </div>
        <div className="scroll">
          <div
            style={{
              minWidth: 490,
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={[
                [20, 8, 31, 25],
                [31, 25, 46, 42],
                [31, 25, 46, 58],
                [46, 42, 59, 75],
                [59, 75, 75, 8, '#c99b38'],
                [46, 58, 75, 8, '#c99b38'],
                [75, 8, 89, 92, approved ? '#60df86' : '#444'],
              ]}
            />
            {['You', 'Planner', 'Coder', 'Writer', 'Reviewer', 'Vercel'].map(
              (x, i) => (
                <div
                  className="row"
                  style={{
                    height: 43,
                    borderTop: '1px solid #343438',
                    position: 'relative',
                  }}
                  key={x}
                >
                  <b>⠿ {x}</b>
                  <button
                    style={{
                      position: 'absolute',
                      left: [65, 20, 35, 35, 50, 80][i] + '%',
                      padding: 5,
                    }}
                    className={'tile ' + (i === 0 ? 'warn' : '')}
                    onClick={() => (i ? inspect(i) : set(!approved))}
                  >
                    {
                      [
                        approved ? '✓ Approved' : '◇ Approve deploy',
                        '✓ Split into tasks',
                        '✓ Fix rounding',
                        '✓ Changelog',
                        '✓ Review PR #482',
                        approved ? '✓ Deployed' : 'Deploy',
                      ][i]
                    }
                  </button>
                </div>
              ),
            )}
          </div>
        </div>
        {selected && (
          <small>
            {
              [
                '',
                'Planner · 3 tasks',
                'Coder · 12 lines changed',
                'Writer · Release notes ready',
                'Reviewer · Checks passed',
                approved ? 'Live' : 'Awaiting approval',
              ][selected]
            }
          </small>
        )}
      </div>
    </div>
  )
}
