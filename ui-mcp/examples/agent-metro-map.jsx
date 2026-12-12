'use client'

import React, { useState } from 'react'
import { X, Grid2X2 } from 'lucide-react'

const stations = [
  ['Question', 0, 0],
  ['Search', 1, 0],
  ['Read docs', 2, 0],
  ['Write fix', 3, 1, 'under'],
  ['Brief', 0, 2, 'under'],
  ['Split work', 1, 2, 'before'],
  ['Track', 3, 2, 'under'],
  ['Review', 5, 2, 'after'],
  ['Branch', 2, 1],
  ['Tests', 4, 1],
  ['Draft notes', 2, 3, 'under'],
  ['Screenshots', 3, 3, 'under'],
  ['Proofread', 4, 3, 'right'],
  ['Help article', 5, 4, 'under'],
  ['Translate', 6, 4, 'under'],
  ['Publish docs', 7, 4, 'under'],
  ['E2E tests', 7, 3, 'under'],
  ['Load test', 8, 3, 'under'],
  ['Sign-off', 8, 2, 'right'],
  ['Staging', 6, 2, 'under'],
  ['Production', 9, 1],
]
const routes = [
  ['Planner', '#589aff', [4, 5, 6, 7, 19, 18, 20]],
  ['Coder', '#b06eff', [5, 8, 3, 9, 7]],
  ['Writer', '#21cdb7', [5, 10, 11, 12, 7]],
  ['Researcher', '#ff9f39', [0, 1, 2, 3]],
  ['QA', '#ff559d', [7, 16, 17, 18]],
  ['Support', '#8994ff', [12, 13, 14, 15]],
]
const point = ([, x, y]) => [6.35 + 9.7 * x, 8 + 20.6 * y]
const pending = new Set([17, 18, 19, 20])

export default function AgentMetroMap({ onAction }) {
  const [route, select] = useState(-1)
  const [stop, inspect] = useState(-1)
  function choose(i) {
    select(i === route ? -1 : i)
    inspect(-1)
    onAction?.(i)
  }
  const visible = (i) =>
    route < 0 ? stop < 0 || routes[i][2].includes(stop) : route === i
  return (
    <div className="diagram-metro-map">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <b>Ship v2.4</b>
          <div className="choices push">
            {routes.map(([name, color], i) => (
              <button
                type="button"
                key={name}
                onClick={() => choose(i)}
                aria-pressed={i === route}
              >
                <i style={{ background: color }} />
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="scene">
          <svg
            className="wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {routes.map(([, color, path], i) =>
              path.slice(1).map((next, k) => {
                const [x, y] = point(stations[path[k]]),
                  [nx, ny] = point(stations[next])
                const d =
                  'M' +
                  x +
                  ' ' +
                  y +
                  (next === 16 ? 'L 63.8 68.5 Q 65 69.8 66 69.8 ' : '') +
                  'L' +
                  nx +
                  ' ' +
                  ny
                return (
                  <path
                    key={i + '-' + k}
                    d={d}
                    stroke={color}
                    opacity={!visible(i) ? 0.1 : pending.has(next) ? 0.29 : 1}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={route === i ? 2.75 : 1.65}
                  />
                )
              }),
            )}
          </svg>
          {stations.map((station, i) => {
            const [name, , , position = 'above'] = station
            const [x, y] = point(station)
            const owners = routes.filter(
              (r, j) => r[2].includes(i) && visible(j),
            )
            const color = owners.length === 1 ? owners[0][1] : '#bcc4d1'
            return (
              <button
                type="button"
                key={name}
                className={'stop ' + position}
                aria-pressed={stop === i}
                onClick={() => {
                  inspect(stop === i ? -1 : i)
                  select(-1)
                  onAction?.(name)
                }}
                style={{
                  left: x + '%',
                  top: y + '%',
                  opacity: !owners.length
                    ? 0.24
                    : pending.has(i) && i !== stop
                      ? 0.56
                      : 1,
                  '--accent': color,
                }}
              >
                {i === 7 || i === 16 ? (
                  <Grid2X2
                    size="1.4em"
                    color={i === 7 ? '#6eaaff' : '#ed609d'}
                  />
                ) : (
                  <i />
                )}
                <span>{name}</span>
              </button>
            )
          })}
        </div>
        {(route >= 0 || stop >= 0) && (
          <div className="summary" role="status">
            {stop >= 0 ? (
              <span>
                <b>{stations[stop][0]}</b> ·{' '}
                {routes
                  .filter((r) => r[2].includes(stop))
                  .map((r) => r[0])
                  .join(', ')}{' '}
                ·{' '}
                {pending.has(stop)
                  ? 'Scheduled'
                  : [7, 16].includes(stop)
                    ? 'Working'
                    : 'Complete'}
              </span>
            ) : (
              <span>
                <b>{routes[route][0]}</b> ·{' '}
                {routes[route][2].map((i) => stations[i][0]).join(' → ')}
              </span>
            )}
            <button
              type="button"
              aria-label="Show all routes"
              onClick={() => {
                inspect(-1)
                select(-1)
              }}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.diagram-metro-map {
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
  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 0.38em;
  }
  .choices button {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
    padding: 0.42em 0.68em;
    background: #29292d;
    font-size: 0.94em;
  }
  .choices button:hover,
  .choices button[aria-pressed="true"] {
    background: #3a3a41;
  }
  .choices i {
    width: 1em;
    height: 2px;
  }
  .scene {
    height: clamp(300px, 53cqw, 400px);
    margin-top: 2em;
    font-size: clamp(10px, 1.58cqw, 11.5px);
  }
  .stop {
    position: absolute;
    transform: translate(-50%, -50%);
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    transition: opacity 0.2s;
  }
  .stop i {
    width: 0.86em;
    height: 0.86em;
    border-radius: 50%;
    border: 1.6px solid var(--accent);
    background: #222228;
  }
  .stop svg {
    padding: 2px;
    background: #2c2c34;
    border-radius: 0.35em;
  }
  .stop span {
    position: absolute;
    white-space: nowrap;
    bottom: 100%;
    line-height: 1.22;
  }
  .stop.under span {
    top: 100%;
    bottom: auto;
  }
  .stop.before span {
    right: 50%;
  }
  .stop.after span {
    left: 85%;
  }
  .stop.right span {
    left: 100%;
    bottom: auto;
  }
  .stop:hover i,
  .stop[aria-pressed="true"] i {
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent);
  }
  .stop:hover span,
  .stop[aria-pressed="true"] span {
    color: var(--accent);
  }
  @container (max-width:620px) {
    .choices {
      margin: 0;
      width: 100%;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
    .scene {
      margin-top: 1em;
      height: 340px; margin-bottom: 1.2em;
    }
    .stop span {
      white-space: normal;
      width: 6em;
    }
    .stop.under span,
    .stop.above span {
      left: 50%;
      transform: translateX(-50%);
    }
    .stop:nth-of-type(12) span,
    .stop:nth-of-type(15) span {
      top: 4.15em;
    }
    .stop:nth-of-type(2) span {
      top: 100%;
      bottom: auto;
    }
    .stop:nth-of-type(18) span {
      top: auto;
      bottom: 100%;
    }
    .stop:nth-of-type(21) span {
      right: -0.25em;
      left: auto;
      transform: none;
      text-align: right;
    }
    .stop.right span {
      width: 5em;
      text-align: left;
    }
    .stop:nth-of-type(1) span,
    .stop:nth-of-type(5) span {width:max-content}
    .stop:nth-of-type(13) span {bottom:100%;left:15%;width:max-content}
    .stop:nth-of-type(14) span { left:25% } .stop:nth-of-type(16) span{left:75%}.stop:nth-of-type(19) span {
      left: 65%;
      width: max-content;
      bottom: 100%;
    }
    .stop:nth-of-type(6) span {
      right: 0;
    }
  }
}
`
