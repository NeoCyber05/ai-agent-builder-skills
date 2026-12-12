'use client'
import React, { useState } from 'react'

const styles = `.demo-root-cause-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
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
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  & .node {
    overflow-wrap: anywhere;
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
export default function RootCauseTree() {
  const [focus, set] = useState(0),
    names = [
      'Coupon ignored',
      'Stripe errors',
      'Stale fixtures',
      'Sent as amount',
      'Cart drops it',
    ],
    descriptions = [
      'Inspect how the discount is calculated.',
      'No errors in the payment log.',
      'Prices match the latest fixtures.',
      'Coupon percentage was passed as a fixed amount.',
      'Cart total includes the discount.',
    ]
  return (
    <div className="demo-root-cause-tree">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>⚯　Root cause</b>
          <small className="end">
            {focus === 3 ? 'Cause confirmed' : 'Investigating'}　5 hypotheses ·
            2 ruled out
          </small>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
            gap: '40px 4%',
            isolation: 'isolate',
            position: 'relative',
          }}
        >
          <Wires
            paths={[
              [50, 18, 16, 50],
              [50, 18, 50, 50, '#666'],
              [50, 18, 85, 50, '#666'],
              [16, 50, 16, 84],
              [16, 50, 50, 84, '#666'],
            ]}
          />
          <div className="node stack" style={{ gridColumn: 2 }}>
            <b>Checkout tests failing</b>
            <small>checkout.test.ts</small>
            <span className="bad">Failed 4 of 12</span>
          </div>
          {names.map((x, i) => (
            <button
              className="node stack"
              key={x}
              style={{ gridColumn: (i % 3) + 1, padding: 9 }}
              aria-pressed={focus === i}
              onClick={() => set(i)}
            >
              {x}
              <small>
                {
                  [
                    'coupon.ts',
                    'stripe.log',
                    'prices.json',
                    'coupon.ts',
                    'total.ts',
                  ][i]
                }
              </small>
              <span className={i === 3 ? 'bad' : 'mute'}>
                {i === 3
                  ? '● Root cause'
                  : i === 0 || i === 4
                    ? 'Checking'
                    : '× Ruled out'}
              </span>
            </button>
          ))}
        </div>
        <div className="tile">{descriptions[focus]}</div>
      </div>
    </div>
  )
}
