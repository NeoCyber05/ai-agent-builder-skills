'use client'
import React, { useState } from 'react'

const styles = `.demo-tool-access-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
    }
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
export default function ToolAccessMap() {
  const [active, set] = useState(1),
    [detail, select] = useState(''),
    [runs, replay] = useState(0),
    left = [
      'GitHub|Last call 7.8s',
      'Terminal|Last call 10s',
      'Stripe|Last call 5.2s',
      'Figma|Last call 1.2s',
      'Database|Last call 280ms',
    ],
    right = [
      'Web search|Not used yet',
      'Notion|No access',
      'Slack|No access',
      'HubSpot|No access',
    ],
    names = ['Researcher', 'Coder', 'Writer', 'Analyst']
  function list(data) {
    return (
      <div className="stack">
        {data.map((x) => (
          <button
            className="node"
            style={{ padding: 9 }}
            key={x}
            aria-pressed={detail === x}
            onClick={() => select(x)}
          >
            <b>◈　{x.split('|')[0]}</b>
            <br />
            <small>{x.split('|')[1]}</small>
          </button>
        ))}
      </div>
    )
  }
  return (
    <div className="demo-tool-access-map">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Tool access</b>
          <small className="end">6/9 tools · {10 + runs} calls</small>
        </div>
        <Tabs labels={names} value={active} onChange={set} />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            alignItems: 'center',
            gap: '7%',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires
            paths={[
              ...left.map((x, i) => [25, 10 + 20 * i, 45, 50]),
              ...right.map((x, i) => [
                54,
                50,
                76,
                ((i + 0.5) * 100) / right.length,
                i > 0 && right.length === 4 ? '#444' : '#388ad2',
              ]),
            ]}
          />
          {list(left)}
          <div className="node">
            <b>⠿　{names[active]}</b>
            <p>
              <small>
                {
                  [
                    'Research pricing',
                    'Build the pricing page and wire up checkout',
                    'Draft copy',
                    'Check margins',
                  ][active]
                }
              </small>
            </p>
          </div>
          {list(right)}
        </div>
        {detail && (
          <div className="tile row wrap">
            {detail.replace('|', ' · ')}
            {left.includes(detail) && (
              <button onClick={() => replay(runs + 1)}>Replay · {runs}</button>
            )}
            <button className="end" onClick={() => select('')}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
