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
    name: 'Orchestrator',
    model: 'Opus 5.5',
    description: 'Launch the new pricing page by Friday',
    status: 'Running',
    x: 50,
    y: 11,
    width: 31,
    info: '$1.16 · 48s · 3 subagents',
  },
  {
    name: 'Researcher',
    model: 'Sonnet 5.5',
    description: 'Compare the pricing of five competitors',
    status: 'Running',
    x: 16,
    y: 42,
    width: 31,
    info: '$0.21 · 42s · 2 subagents',
  },
  {
    name: 'Writer',
    model: 'Sonnet 5.5',
    description: 'Write the copy for the three plans',
    status: 'Needs you',
    x: 50,
    y: 42,
    width: 31,
    info: 'Confirm the annual discount',
  },
  {
    name: 'Coder',
    model: 'GPT-5',
    description: 'Build the page and wire up checkout',
    status: 'Running',
    x: 84,
    y: 42,
    width: 31,
    info: '$0.23 · 32s · 1 subagent',
  },
  {
    name: 'Scraper',
    model: 'Gemini Flash',
    description: 'Read Linear, Notion and three more',
    status: '',
    x: 20,
    y: 65,
    width: 30,
    info: '$0.03 · 22s',
  },
  {
    name: 'Analyst',
    model: 'Sonnet 5.5',
    description: 'Summarize reviews that mention price',
    status: 'Done',
    x: 20,
    y: 88,
    width: 30,
    info: '$0.08 · 21s',
  },
  {
    name: 'Tester',
    model: 'GPT-5 mini',
    description: 'Write and run the checkout tests',
    status: 'Running',
    x: 84,
    y: 65,
    width: 31,
    info: '$0.02 · 20s',
  },
]
const links = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4],
  [4, 5],
  [3, 6],
]

export default function AgentTree() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-tree">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>✦　Agents</b>
          <small className="end">
            7 agents　 4 running　 1 needs you　 $1.16
          </small>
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
                  {model && <small>{model}</small>}
                </div>
                {status && (
                  <Badge
                    color={
                      /Working|Running|Calling|Sorting|Active/.test(status)
                        ? colors[0]
                        : /Done|Pass/.test(status)
                          ? colors[5]
                          : /Needs|Review|Blocking|Waiting/.test(status)
                            ? colors[3]
                            : '#acacb2'
                    }
                  >
                    {status}
                  </Badge>
                )}
              </div>
              {description && <div className="desc">{description}</div>}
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
const styles = /* css */ `.local-agent-tree {
  width: 100%;
  max-width: 675px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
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
      font-size: min(11px, 4cqw);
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
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 47em;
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
      height: 43.699999999999996em;
    }
  }
  .node {
    background: #1a1a1d;
  }
  .node .desc:after {
    content: "↳  View activity";
    color: #949499;
    font-size: 0.87em;
    display: block;
    margin-top: 0.6em;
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
