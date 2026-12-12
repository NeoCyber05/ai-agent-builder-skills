'use client'
import React, { useState } from 'react'
import { X, Sparkles, Bot, Box } from 'lucide-react'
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
    name: 'You',
    model: '',
    description: '',
    status: '',
    x: 33,
    y: 10,
    width: 13,
    info: 'Sent the release brief',
  },
  {
    name: 'Notion',
    model: '',
    description: '',
    status: '',
    x: 59,
    y: 10,
    width: 14,
    info: 'Read project brief',
  },
  {
    name: 'Slack',
    model: '',
    description: '',
    status: '',
    x: 11,
    y: 31,
    width: 15,
    info: 'Posted summary',
  },
  {
    name: 'Writer',
    model: 'Sonnet 5.5',
    description: '',
    status: '',
    x: 36,
    y: 31,
    width: 17,
    info: 'Drafting release notes',
  },
  {
    name: 'Researcher',
    model: 'Sonnet 5.5',
    description: '',
    status: '',
    x: 62,
    y: 31,
    width: 19,
    info: 'Read 6 sources',
  },
  {
    name: 'Web search',
    model: '',
    description: '',
    status: '',
    x: 87,
    y: 31,
    width: 19,
    info: '4 queries',
  },
  {
    name: 'Orchestrator',
    model: 'Opus 5.5',
    description: '',
    status: '',
    x: 50,
    y: 49,
    width: 19,
    info: '5 agents online',
  },
  {
    name: 'Stripe',
    model: '',
    description: '',
    status: '',
    x: 17,
    y: 63,
    width: 14,
    info: 'Retrieved plan limits',
  },
  {
    name: 'Coder',
    model: 'GPT-5',
    description: '',
    status: '',
    x: 36,
    y: 63,
    width: 16,
    info: 'Updated checkout',
  },
  {
    name: 'Analyst',
    model: 'Gemini',
    description: '',
    status: '',
    x: 62,
    y: 63,
    width: 16,
    info: 'Verifying revenue',
  },
  {
    name: 'HubSpot',
    model: '',
    description: '',
    status: '',
    x: 86,
    y: 63,
    width: 16,
    info: 'Synced 42 contacts',
  },
  {
    name: 'GitHub',
    model: '',
    description: '',
    status: '',
    x: 36,
    y: 85,
    width: 16,
    info: 'Opened PR 482',
  },
  {
    name: 'Database',
    model: '',
    description: '',
    status: '',
    x: 63,
    y: 85,
    width: 18,
    info: 'Read 234 rows',
  },
]
const links = [
  [0, 6],
  [1, 3],
  [2, 3],
  [3, 6, 5],
  [4, 6, 5],
  [4, 5],
  [7, 8],
  [8, 11],
  [6, 8],
  [6, 9],
  [9, 10, 6],
  [9, 12],
]

export default function AgentGraph() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-graph">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>✧ Agent graph</b>
          <small className="end">5 agents　7 tools　36 calls/min　$0.32</small>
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
              <span className="symbol" style={{ color: colors[i % 8] }}>
                {i === 6 ? (
                  <Sparkles size="1.7em" />
                ) : model ? (
                  <Bot size="1.4em" />
                ) : (
                  <Box size="1.3em" />
                )}
              </span>
              <b>{name}</b>
              <small>{model}</small>
            </button>
          ))}
        </div>
        <div className="line" style={{ justifyContent: 'center' }}>
          {['Call', 'Answer', 'Needs you', 'Failed'].map((s, i) => (
            <small key={s}>
              <Dot i={[0, 5, 3, 6][i]} /> {s}
            </small>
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
const styles = /* css */ `.local-agent-graph {
  width: 100%;
  max-width: 530px;
  margin: auto;
  container-type: inline-size;
  font:
    500 10px/1.4 "Inter Variable",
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
      font-size: min(10px, 4cqw);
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
    font-size: min(10px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 33em;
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
      height: 37.949999999999996em;
    }
  }
  .node {
    background: transparent;
    border: 0;
    box-shadow: none;
    text-align: center;
    padding: 0;
  }
  .symbol {
    display: grid;
    place-items: center;
    margin: auto auto 0.4em;
    width: 3.3em;
    height: 3.3em;
    background: #29292c;
    border-radius: 0.8em;
    box-shadow: 0 3px 7px #0005;
  }
  .edges path {
    opacity: 0.6;
  }
}
`
