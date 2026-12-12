'use client'

import React, { useState } from 'react'
import { Grid3X3, X, ChevronRight, RotateCcw } from 'lucide-react'
const states = [
  ['Planning', '#6cabff', 15, 26, [1, 4, 8]],
  ['Calling tool', '#59b6dc', 39, 26, [2, 5]],
  ['Reading results', '#57ccb6', 63, 26, [3, 6, 0]],
  ['Writing answer', '#ff6ca6', 87, 26, [7]],
  ['Recalling memory', '#a189ff', 15, 57, [0]],
  ['Waiting for you', '#f7bd59', 39, 57, [1]],
  ['Running tests', '#b5db77', 63, 57, [3, 9]],
  ['Done', '#66d88d', 87, 57, []],
  ['Delegating', '#f89a58', 39, 88, [1]],
  ['Fixing error', '#f18279', 63, 88, [6]],
]
const routes = [
  [0, 1, 27, 26],
  [1, 2, 51, 26],
  [2, 3, 75, 26],
  [3, 7, 87, 41.5],
  [0, 4, 13, 41.5, 'M13 26V57'],
  [4, 0, 17, 41.5, 'M17 57V26'],
  [1, 5, 37, 41.5, 'M37 26V57'],
  [5, 1, 41, 41.5, 'M41 57V26'],
  [2, 6, 63, 41.5],
  [6, 9, 65, 72.5, 'M65 57V88'],
  [9, 6, 61, 72.5, 'M61 88V57'],
  [2, 0, 39, 6, 'M63 26V8Q63 6 62 6H16Q15 6 15 8V26'],
  [0, 8, 27, 64, 'M15 26H27V86Q27 88 28 88H39'],
  [8, 1, 51, 60, 'M39 88H50Q51 88 51 86V26H39'],
  [6, 3, 75, 46, 'M63 57H74Q75 57 75 55V26H87'],
]
export default function AgentStateMachine() {
  const [history, set] = useState([0, 4, 0])
  const [focus, inspect] = useState(-1)
  const current = history[history.length - 1]
  const choices = states[current][4]
  const count = (a, b) =>
    history.filter((s, i) => s === b && history[i - 1] === a).length
  const move = (n) => {
    set(n === undefined ? [0] : [...history, n])
    inspect(-1)
  }
  return (
    <div className="diagram-state-machine">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <Grid3X3 size={15} color="#55adff" />
          <b>Atlas</b>
          <small>Claude Opus 5.5</small>
          <small className="push">{history.length - 1} transitions</small>
          <button
            type="button"
            className="advance"
            onClick={() => move(choices[0])}
            title={
              choices.length ? 'Go to ' + states[choices[0]][0] : 'Restart'
            }
          >
            {choices.length ? (
              <>
                {current === 5 ? 'Approve' : 'Running'} · {states[current][0]}{' '}
                <ChevronRight size={13} />
              </>
            ) : (
              <>
                Restart <RotateCcw size={13} />
              </>
            )}
          </button>
        </div>
        <div className="scene">
          <svg
            className="wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M1 26H15"
              stroke="#919199"
              vectorEffect="non-scaling-stroke"
            />
            {routes.map(([a, b, , , d]) => (
              <path
                key={a + '-' + b}
                d={
                  d ||
                  'M' +
                    states[a][2] +
                    ' ' +
                    states[a][3] +
                    'L' +
                    states[b][2] +
                    ' ' +
                    states[b][3]
                }
                stroke={
                  count(a, b)
                    ? '#64aeef'
                    : focus === a || focus === b
                      ? '#a7a8ae'
                      : '#55565e'
                }
                vectorEffect="non-scaling-stroke"
                fill="none"
                strokeWidth={count(a, b) ? 1.5 : 1}
              />
            ))}
          </svg>
          <i className="entry" />
          {routes.map(([a, b, x, y]) => (
            <span
              key={a + '-' + b}
              style={{
                left: x + '%',
                top: y + '%',
                color: count(a, b) ? 'var(--blue)' : undefined,
              }}
              className="count"
            >
              {count(a, b)}×
            </span>
          ))}
          {states.map(([name, color, x, y], i) => {
            const visits = history.filter((n) => n === i).length
            return (
              <button
                type="button"
                key={name}
                style={{ left: x + '%', top: y + '%' }}
                className="state"
                aria-pressed={focus === i}
                aria-current={current === i ? 'step' : undefined}
                onClick={() => inspect(i === focus ? -1 : i)}
              >
                <div>
                  <i style={{ color }} />
                  <b>{name}</b>
                </div>
                <small>
                  {visits
                    ? visits + '× · ' + visits * (i === 4 ? 3 : 2) + 's'
                    : 'Not reached'}
                </small>
              </button>
            )
          })}
        </div>
        {focus >= 0 && (
          <div className="summary">
            <div>
              <b>{states[focus][0]}</b>
              <br />
              <small>
                {states[focus][4].length
                  ? 'Next · ' +
                    states[focus][4].map((i) => states[i][0]).join(' / ')
                  : 'Run finished'}
              </small>
            </div>
            {choices.includes(focus) && (
              <button
                type="button"
                className="advance"
                onClick={() => move(focus)}
              >
                Move here
              </button>
            )}
            <button
              type="button"
              aria-label="Close details"
              onClick={() => inspect(-1)}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.diagram-state-machine {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  max-width: 710px;
  .advance {
    display: flex;
    align-items: center;
    gap: 0.25em;
    background: #263548;
    color: #81bfff;
    padding: 0.36em 0.65em;
    font-size: 0.94em;
  }
  .advance:hover {
    background: #31435b;
  }
  .scene {
    height: clamp(310px, 49cqw, 370px);
    font-size: clamp(10px, 1.82cqw, 12px);
  }
  .state,
  .count,
  .entry {
    position: absolute;
    transform: translate(-50%, -50%);
  }
  .entry {
    width: 0.85em;
    height: 0.85em;
    top: 26%;
    left: 1%;
    border-radius: 50%;
    background: #96969b;
  }
  .state {
    width: 19%;
    height: 17%;
    text-align: left;
    background: #2b2b2f;
    border: 1px solid #333438;
    box-shadow: 0 3px 6px #0003;
    border-radius: 0.7em;
    padding: 0 0.7em;
  }
  .state[aria-current="step"] {
    background: linear-gradient(125deg, #263854, #2b2d35);
    border-color: #467db5;
    box-shadow: 0 0 20px #389bff18;
  }
  .state:hover,
  .state[aria-pressed="true"] {
    border-color: #898d9a;
  }
  .state div {
    display: flex;
    gap: 0.5em;
    align-items: center;
  }
  .state i {
    width: 0.5em;
    height: 0.5em;
    border: 1px solid;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .state b {
    font-size: 0.92em;
    font-weight: 550;
  }
  .state small {
    display: block;
    margin: 0.45em 0 0 1em;
    font-size: 0.87em;
  }
  .state[aria-current="step"] small {
    color: #74bcff;
  }
  .count {
    font-size: 0.76em;
    color: #909098;
    background: #303036;
    padding: 0.14em 0.32em;
    border-radius: 0.6em;
    font-variant-numeric: tabular-nums;
  }
  @container (max-width:525px) {
    .scene {
      height: 355px;
    }
    .state {
      padding: 0.4em;
      text-align: center;
      width: 21%;
      height: 19%;
    }
    .state div {
      display: block;
      line-height: 1.16;
    }
    .state i {
      display: none;
    }
    .state small {
      margin: 0.55em 0 0;
      font-size: 0.95em;
    }
    .state b {
      font-size: 1em;
    }
    .count {
      font-size: 0.78em; padding-inline:.1em;
    }
    .count:nth-of-type(-n + 3),.count:nth-of-type(n + 13) {
      display: none;
    }
    .state:nth-of-type(9) b {
      font-size: 0.93em;
    }
    .state:nth-of-type(5) b {
      font-size: 0.93em;
    }
  }
}
`
