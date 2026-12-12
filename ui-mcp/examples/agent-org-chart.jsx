'use client'
import React, { useState } from 'react'
import { X, Bot } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  {
    name: 'Lena Hoffmann',
    model: 'Operations lead',
    description: 'Leads 2 people',
    status: '',
    x: 50,
    y: 13,
    width: 25,
    info: 'Noah Bennett and Mara Lindqvist report to Lena',
  },
  {
    name: 'Noah Bennett',
    model: 'Support lead',
    description: 'Owns 2 agents',
    status: '',
    x: 24,
    y: 39,
    width: 24,
    info: 'Triage and Refunds escalate to Noah',
  },
  {
    name: 'Mara Lindqvist',
    model: 'Engineering lead',
    description: 'Owns 3 agents',
    status: '',
    x: 75,
    y: 39,
    width: 25,
    info: 'Code review, Test runner and Docs writer',
  },
  {
    name: 'Triage',
    model: 'Haiku 4.5',
    description: 'Working',
    status: '',
    x: 12,
    y: 66,
    width: 23,
    info: 'Sorting new customer tickets',
  },
  {
    name: 'Refunds',
    model: 'Sonnet 4.5',
    description: 'Working',
    status: '',
    x: 38,
    y: 66,
    width: 23,
    info: 'Reviewing refund requests',
  },
  {
    name: 'Code review',
    model: 'GPT-5',
    description: 'Working',
    status: '',
    x: 75,
    y: 66,
    width: 24,
    info: 'Checking recent changes',
  },
  {
    name: 'Test runner',
    model: 'Gemini 2.5',
    description: 'Working',
    status: '',
    x: 62,
    y: 91,
    width: 23,
    info: 'Testing checkout changes',
  },
  {
    name: 'Docs writer',
    model: 'Sonnet 4.5',
    description: 'Idle',
    status: '',
    x: 88,
    y: 91,
    width: 23,
    info: 'Waiting for tests to pass',
  },
]
const links = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [5, 6],
  [5, 7],
]

export default function AgentOrgChart() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-org-chart">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Operations</b>
          <small className="end">3 people · 4/5 working</small>
        </div>

        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line panel">
                <span
                  className="avatar"
                  style={{ background: colors[i] + '44' }}
                >
                  {i < 3 ? (
                    name
                      .split(' ')
                      .map((s) => s[0])
                      .join('')
                  ) : (
                    <Bot size="1.2em" />
                  )}
                </span>
                <span>
                  <b>{name}</b>
                  <small>{model}</small>
                </span>
              </div>
              <div className="line">
                <Dot i={i + 1} />
                <Dot i={i + 2} />
                <small className="end">{description}</small>
              </div>
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-org-chart {
  width: 100%;
  max-width: 746px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 37em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 42.55em;
    }
  }
  .node {
    padding: 0;
  }
  .node .line {
    padding: 0.5em;
  }
  .node .panel {
    background: #2c2d31;
  }
  .avatar {
    display: grid;
    place-items: center;
    border-radius: 100%;
    width: 2em;
    height: 2em;
  }
  .edges path {
    stroke: #55555b;
  }
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }
    .diagram .node:first-of-type { grid-column:1/-1; border-top-color:var(--blue); }
  }
}
`
