'use client'
import React, { useState } from 'react'

const styles = `.demo-petri-net {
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
export default function PetriNet() {
  const [done, set] = useState([1, 2]),
    nodes = [
      'Build API',
      'Build UI',
      'Write docs',
      'Integrate',
      'Review docs',
      'Release',
    ],
    dependencies = [[], [], [], [0, 1], [2], [3, 4]]
  return (
    <div className="demo-petri-net">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Ship v2.4</b>
          <small className="end">{done.length}/6 fired</small>
          <button onClick={() => set([])}>Reset</button>
        </div>
        <div className="scroll">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              minWidth: 450,
              gap: '18px 12%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={[
                [20, 16, 45, 50],
                [20, 50, 45, 50],
                [20, 84, 45, 84],
                [58, 50, 80, 50],
                [58, 84, 80, 50],
              ]}
            />
            {nodes.map((x, i) => {
              const count = dependencies[i].filter((v) =>
                  done.includes(v),
                ).length,
                ready = count === dependencies[i].length,
                past = done.includes(i)
              return (
                <button
                  key={x}
                  className="node stack"
                  disabled={past || !ready}
                  onClick={() => set([...done, i])}
                  style={{
                    gridArea: [
                      [1, 1],
                      [2, 1],
                      [3, 1],
                      [2, 2],
                      [3, 2],
                      [2, 3],
                    ][i].join('/'),
                    padding: 10,
                  }}
                >
                  <small>
                    ⠿{' '}
                    {
                      [
                        'Backend',
                        'Frontend',
                        'Docs',
                        'QA',
                        'Review',
                        'Release',
                      ][i]
                    }{' '}
                    agent
                  </small>
                  <b>{x}</b>
                  <span className={past ? 'ok' : 'blue'}>
                    {past
                      ? '✓ Done'
                      : ready
                        ? i === 5
                          ? 'Approve'
                          : '● Fire'
                        : count + '/' + dependencies[i].length + ' inputs'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
