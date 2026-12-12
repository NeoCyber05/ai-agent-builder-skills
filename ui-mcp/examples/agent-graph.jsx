'use client'

import React, { useState } from 'react'
import {
  X,
  Workflow,
  UserRound,
  BookText,
  Hash,
  Asterisk,
  Search,
  SquareCode,
  GitBranch,
  Database,
  Orbit,
  CreditCard,
  Sparkles,
  Check,
} from 'lucide-react'

const nodes = [
  ['You', 34, 12, UserRound, '#eaeaf1', '', 'Sent the release brief'],
  ['Notion', 60, 12, BookText, '#eaeaf1', '', 'Shared the project brief'],
  ['Slack', 10, 32, Hash, '#4fccaf', '', 'Posted the summary'],
  [
    'Writer',
    34,
    32,
    Asterisk,
    '#f59163',
    'Sonnet 5.5',
    'Drafted the release notes',
  ],
  ['Researcher', 66, 32, Asterisk, '#f59163', 'Sonnet 5.5', 'Read six sources'],
  ['Web search', 90, 32, Search, '#52a8f3', '', 'Ran four queries'],
  [
    'Orchestrator',
    50,
    48,
    Asterisk,
    '#f59163',
    'Opus 5.5',
    'Coordinating the release',
  ],
  ['Stripe', 10, 65, CreditCard, '#a993ff', '', 'Retrieved the plan limits'],
  ['Coder', 34, 65, SquareCode, '#e2e2e4', 'GPT-5', 'Updated checkout'],
  ['Analyst', 66, 65, Sparkles, '#609dff', 'Gemini 3.8', 'Verifying revenue'],
  ['HubSpot', 90, 65, Orbit, '#f39062', '', 'Failed to sync 42 contacts'],
  ['GitHub', 34, 85, GitBranch, '#e2e2e4', '', 'Opened PR #482'],
  ['Database', 66, 85, Database, '#46cbbc', '', 'Read 234 rows'],
]
const links = [
  [0, 6, 0, 'M34 12H47Q49 12 49 15V48'],
  [1, 4, 1, 'M60 12H64Q66 12 66 15V32'],
  [2, 3, 0],
  [3, 6, 1, 'M34 32H40Q42 32 42 35V45Q42 48 44 48H50'],
  [4, 6, 1, 'M66 32H60Q58 32 58 35V45Q58 48 56 48H50'],
  [4, 5, 0],
  [7, 8, 2],
  [8, 11, 0],
  [6, 8, 0, 'M50 48H44Q42 48 42 51V62Q42 65 40 65H34'],
  [6, 9, 0, 'M50 48H56Q58 48 58 51V62Q58 65 60 65H66'],
  [9, 10, 3],
  [9, 12, 1],
]
const types = [
  ['Call', '#68aaff'],
  ['Answer', '#66ca9a'],
  ['Needs you', '#f4bc63'],
  ['Failed', '#fd797b'],
]
export default function AgentGraph() {
  const [selected, select] = useState(-1),
    [filter, show] = useState(-1)
  function active([a, b, t]) {
    return (
      (filter < 0 || t === filter) &&
      (selected < 0 || a === selected || b === selected)
    )
  }
  return (
    <div className="diagram-graph">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <Workflow size={15} color="#62b6fc" />
          <b>Agent graph</b>
          <small className="push">5 agents</small>
          <small>7 tools</small>
          <small>36 calls/min</small>
          <b>$0.32</b>
        </div>
        <div className="scene">
          <svg
            className="wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {links.map(([a, b, t, d], i) => (
              <path
                key={i}
                d={
                  d ||
                  'M' +
                    nodes[a][1] +
                    ' ' +
                    nodes[a][2] +
                    ' L' +
                    nodes[b][1] +
                    ' ' +
                    nodes[b][2]
                }
                vectorEffect="non-scaling-stroke"
                fill="none"
                stroke={types[t][1]}
                strokeWidth={selected < 0 && filter < 0 ? 1 : 1.7}
                opacity={
                  active(links[i])
                    ? selected < 0 && filter < 0
                      ? 0.55
                      : 1
                    : 0.12
                }
              />
            ))}
          </svg>
          {nodes.map(([name, x, y, Icon, color, model], i) => (
            <button
              type="button"
              key={name}
              className={'vertex ' + (i === 6 ? 'hub' : model ? 'agent' : '')}
              style={{
                left: x + '%',
                top: y + '%',
                opacity: links.some(
                  (edge) => active(edge) && edge.slice(0, 2).includes(i),
                )
                  ? 1
                  : 0.42,
              }}
              aria-pressed={selected === i}
              onClick={() => {
                select(i === selected ? -1 : i)
                show(-1)
              }}
            >
              <Icon
                color={color}
                size={i === 6 ? '2.35em' : model ? '2em' : '1.45em'}
              />
              {model && i !== 6 && (
                <Check size="1.15em" strokeWidth={3} className="complete" />
              )}
              <span className={i < 2 ? 'above' : 'below'}>
                {name}
                {model && <small>{model}</small>}
              </span>
            </button>
          ))}
        </div>
        <div className="legend">
          {types.map(([name, color], i) => (
            <button
              type="button"
              key={name}
              onClick={() => {
                show(filter === i ? -1 : i)
                select(-1)
              }}
              aria-pressed={filter === i}
            >
              <i style={{ background: color }} />
              {name}
            </button>
          ))}
        </div>
        {selected >= 0 && (
          <div className="summary">
            <b>{nodes[selected][0]}</b>
            {nodes[selected][6]}
            <button
              type="button"
              aria-label="Close details"
              onClick={() => select(-1)}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.diagram-graph {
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
  max-width: 635px;
  .scene {
    height: clamp(355px, 68cqw, 430px);
    font-size: clamp(10px, 2.12cqw, 12.5px);
    background: radial-gradient(ellipse at center, #28334355, transparent 50%);
  }
  .vertex {
    display: grid;
    place-items: center;
    position: absolute;
    transform: translate(-50%, -50%);
    width: 2.85em;
    height: 2.85em;
    background: #27272b;
    border: 1px solid #37373d;
    box-shadow: 0 3px 7px #0004;
    border-radius: 0.8em;
    transition: opacity 0.2s;
  }
  .vertex.agent {
    width: 3.48em;
    height: 3.48em;
    background: #2b2b2f;
  }
  .vertex.hub {
    width: 4em;
    height: 4em;
    background: #2a2c32;
    box-shadow:
      0 2px 12px #0005,
      0 0 35px #499ffa22;
  }
  .vertex:hover,
  .vertex[aria-pressed="true"] {
    border-color: var(--blue);
    background: #263342;
    opacity: 1 !important;
    z-index: 1;
  }
  .vertex span {
    position: absolute;
    white-space: nowrap;
    line-height: 1.24;
    text-shadow:
      0 1px 2px #1d1d20,
      0 0 4px #1d1d20;
  }
  .vertex small {
    display: block;
    font-weight: 450;
  }
  .below {
    top: calc(100% + 0.5em);
  }
  .above {
    bottom: calc(100% + 0.5em);
  }
  .complete {
    position: absolute;
    top: -0.35em;
    right: -0.35em;
    background: #214336;
    border-radius: 50%;
    color: #74d7a1;
    padding: 0.15em;
  }
  .legend {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.35em;
    margin-top: 1em;
  }
  .legend button {
    display: flex;
    align-items: center;
    gap: 0.45em;
    color: var(--dim);
    padding: 0.5em;
  }
  .legend button[aria-pressed="true"],
  .legend button:hover {
    color: var(--fg);
    background: #ffffff0c;
  }
  .legend i {
    width: 1.2em;
    height: 2px;
  }
  @container (max-width:430px) {
    .legend button {
      padding: 0.25em;
    }
    .vertex.agent {
      width: 3.1em;
      height: 3.1em;
    }
    .title {
      gap: 0.5em;
    }
    .vertex span {
      letter-spacing: -0.04em;
    }
    .vertex:nth-of-type(6) span {
      right: -1.2em;
    }
  }
}
`
