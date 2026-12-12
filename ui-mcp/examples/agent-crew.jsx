'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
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
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Meter({ value, color = '#44adff' }) {
  return (
    <div className="meter">
      <i style={{ width: value + '%', background: color }} />
    </div>
  )
}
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
    name: 'Lead',
    model: 'Claude Opus',
    description: 'Watching the patch',
    status: 'Working',
    x: 50,
    y: 14,
    width: 30,
    info: 'Assigned the crash to Researcher',
  },
  {
    name: 'Researcher',
    model: 'Claude Sonnet',
    description: 'Found the cause',
    status: 'Done',
    x: 17,
    y: 44,
    width: 29,
    info: 'Confirmed empty cart triggers the crash',
  },
  {
    name: 'Coder',
    model: 'Claude Sonnet',
    description: 'Writing 2 tests',
    status: 'Working',
    x: 50,
    y: 44,
    width: 29,
    info: 'Received the empty cart fix from Lead',
  },
  {
    name: 'Reviewer',
    model: 'Claude Opus',
    description: 'Waiting for work',
    status: 'Idle',
    x: 83,
    y: 44,
    width: 29,
    info: 'Waiting for a patch from Coder',
  },
  {
    name: 'Web search',
    model: '',
    description: 'Found 3 matches',
    status: 'Done',
    x: 19,
    y: 71,
    width: 28,
    info: 'Three related issues in the tracker',
  },
  {
    name: 'Linter',
    model: '',
    description: 'Linting 3 files',
    status: '',
    x: 52,
    y: 71,
    width: 28,
    info: 'No errors in checkout.ts',
  },
  {
    name: 'Docs writer',
    model: '',
    description: 'Idle',
    status: '',
    x: 84,
    y: 71,
    width: 27,
    info: 'Watching for approval from Reviewer',
  },
  {
    name: 'Test runner',
    model: '',
    description: 'Waiting for build',
    status: '',
    x: 52,
    y: 91,
    width: 28,
    info: 'Run checkout test suite',
  },
]
const links = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4, 1],
  [2, 5],
  [2, 7],
  [3, 6, 5],
]

export default function AgentCrew() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-crew">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Fix the checkout crash</b>
          <small className="end">3 working　 8 agents</small>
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
              <div className="line">
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b>
                  <small>{model}</small>
                </div>
                {status && (
                  <Badge
                    color={
                      status === 'Working'
                        ? colors[0]
                        : status === 'Done'
                          ? colors[5]
                          : '#aaaabb'
                    }
                  >
                    {status}
                  </Badge>
                )}
              </div>
              <div className="desc">{description}</div>
              <div className="line">
                <div className="fill">
                  <Meter
                    value={[29, 52, 56, 3, 41, 41, 5, 0][i]}
                    color={colors[i]}
                  />
                </div>
                <small>
                  {
                    [
                      '58k / 200k',
                      '104k / 200k',
                      '112k / 200k',
                      '6k / 200k',
                      '26k / 64k',
                      '13k / 32k',
                      '6k / 128k',
                      '0 / 32k',
                    ][i]
                  }
                </small>
              </div>
              {i < 4 && (
                <small className="foot">
                  {
                    [
                      '↳ Researcher · Root cause',
                      '↳ Web search · 3 matches',
                      '↳ Lead · Guard empty carts',
                      '↳ Awaiting patch',
                    ][i]
                  }
                </small>
              )}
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
const styles = /* css */ `.local-agent-crew {
  width: 100%;
  max-width: 760px;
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
    height: 41em;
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
      height: 41.4em;
    }
  }
  .surface {
    background: #202023;
    border: none;
  }
  .node {
    background: #1c1c1e;
  }
  .node .foot {
    font-size: 0.82em;
  }
  .node .desc {
    margin-bottom: 0.5em;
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
