'use client'
import React, { useState } from 'react'

const styles = `.demo-decision-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 610px;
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
  & .warn {
    color: #ffb455;
  }
  & .blue {
    color: #59adff;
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
export default function DecisionTree() {
  const [choice, set] = useState(0),
    [answer, send] = useState('')
  const options = ['Offer 15% instead', 'Ask the VP', 'Accept 25%']
  const paths = [
    ['Only with 2 years · $71.4k', 'One year · renews at full price'],
    ['Send the call notes', 'Share usage and margin'],
    ['$63k a year · needs sign-off'],
  ]
  return (
    <div className="demo-decision-tree">
      <style>{styles}</style>
      <div className="stack">
        <b>
          ⚯　Decisions　<small>2 waiting for you</small>
        </b>
        <div
          className="row mobile-stack"
          style={{
            gap: 22,
            position: 'relative',
            isolation: 'isolate',
            minHeight: 260,
          }}
        >
          <Wires
            paths={[
              [24, 50, 44, 30],
              [24, 50, 44, 50],
              [24, 50, 44, 70],
              [50, 30 + choice * 20, 84, 50],
            ]}
          />
          <div className="node grow">
            <span className="warn">Medium risk</span>
            <p>Sales agent</p>
            <b>
              Acme wants 25% off their $84k renewal or they’ll switch. How
              should I respond?
            </b>
            <p className="mute">Renewal in 9 days · 212 seats</p>
          </div>
          <div className="stack grow">
            {options.map((a, i) => (
              <button
                className="node"
                key={a}
                aria-pressed={choice === i}
                onClick={() => set(i)}
              >
                {i + 1}　{a}
                {!i && <div className="blue">Agent’s pick</div>}
              </button>
            ))}
            <input
              placeholder="4　Other…"
              onKeyDown={(e) => e.key === 'Enter' && send(e.target.value)}
            />
          </div>
          <div className="stack grow">
            <small>
              {
                [
                  'Tie it to a longer contract?',
                  'What should I send?',
                  'Approval',
                ][choice]
              }
            </small>
            {paths[choice].map((v) => (
              <button className="tile" key={v} onClick={() => send(v)}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <small>
          {answer ? 'Selected · ' + answer : 'Pick a branch, then a response'}
        </small>
      </div>
    </div>
  )
}
