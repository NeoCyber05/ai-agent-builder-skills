'use client'
import React, { useState } from 'react'

const styles = `.demo-decision-loop {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 670px;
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
  & .grow {
    flex: 1;
    min-width: 0;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
export default function DecisionLoop() {
  const [score, setScore] = useState(94),
    [amount, setAmount] = useState(38)
  const route = score < 85 || amount > 50 ? 3 : 0
  return (
    <div className="demo-decision-loop">
      <style>{styles}</style>
      <div
        className="row mobile-stack"
        style={{ position: 'relative', isolation: 'isolate', gap: 20 }}
      >
        <Wires
          paths={[
            [26, 50, 42, 25],
            [50, 20, 50, 80],
            [60, 70, 78, route ? 85 : 15],
          ]}
        />
        <div className="node grow stack">
          <b>▣　Intercom</b>
          <small>Input</small>
          <div className="tile">
            <b>Charged twice for my plan</b>
            <p>
              Hi, I see two charges of {amount} dollars on my card. Can you
              refund one?
            </p>
            <label className="blue">
              Amount $
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(+e.target.value)}
                style={{ width: 60 }}
              />
            </label>
            Pro · Refunds 0
          </div>
        </div>
        <div className="stack grow">
          <div className="node stack">
            <b>⠿　Ticket triage</b>
            <small>Claude Haiku 5.5 · Typed output</small>
            <div className="tile">Choice　Refund　{score}%</div>
            <input
              aria-label="Refund confidence"
              type="range"
              value={score}
              onChange={(e) => setScore(+e.target.value)}
            />
            Reply {100 - score}%
          </div>
          <div className="node stack">
            <b>Rules</b>
            <div className="tile">
              IF　score ≥ 0.85　{score >= 85 ? '✓' : '×'}
              <p>AND　amount ≤ 50　{amount <= 50 ? '✓' : '×'}</p>AND　refunds
              &lt; 2　✓
            </div>
            <b className="ok">{route ? 'Ask a person' : 'Act alone'}</b>
          </div>
        </div>
        <div className="stack grow">
          {[
            'Refund · Stripe',
            'Reply · Help center',
            'Bug report · Linear',
            'Human review · Support',
          ].map((x, i) => (
            <div className={'node ' + (route === i ? 'blue' : 'mute')} key={x}>
              {x}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
