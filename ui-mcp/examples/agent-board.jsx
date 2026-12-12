'use client'
import React, { useState } from 'react'
import { X, Folder } from 'lucide-react'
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
    name: 'Claude Code',
    model: '2 updates',
    description: '',
    status: '',
    x: 12,
    y: 5,
    width: 23,
    info: 'Support inbox and Billing API',
  },
  {
    name: 'Kenny',
    model: '2 updates',
    description: '',
    status: '',
    x: 37,
    y: 5,
    width: 23,
    info: 'Support inbox and Onboarding',
  },
  {
    name: 'Codex',
    model: '2 updates',
    description: '',
    status: '',
    x: 63,
    y: 5,
    width: 23,
    info: 'Billing API and Onboarding',
  },
  {
    name: 'Keth',
    model: '1 update',
    description: '',
    status: '',
    x: 88,
    y: 5,
    width: 23,
    info: 'Design system',
  },
  {
    name: 'Support inbox',
    model: 'Intercom',
    description: 'Fixed the refund macro',
    status: '',
    x: 12,
    y: 48,
    width: 24,
    info: '3 new replies ready for review',
  },
  {
    name: 'Billing API',
    model: 'GitHub',
    description: 'Sign off on Stripe v2 migration',
    status: 'Review',
    x: 37,
    y: 48,
    width: 24,
    info: 'Migration ready to merge',
  },
  {
    name: 'Onboarding',
    model: 'Linear',
    description: 'Split ENG-212 into 3 subtasks',
    status: '',
    x: 63,
    y: 48,
    width: 24,
    info: 'New onboarding checklist subtasks',
  },
  {
    name: 'Design system',
    model: 'Figma',
    description: 'Documented the new Button states',
    status: '',
    x: 88,
    y: 48,
    width: 24,
    info: 'Published hover and focus states',
  },
  {
    name: 'Replies',
    model: '3 today · Active',
    description: '',
    status: '',
    x: 12,
    y: 94,
    width: 23,
    info: 'Intercom · 3 replies',
  },
  {
    name: 'Pull requests',
    model: '1 open',
    description: '',
    status: '',
    x: 37,
    y: 94,
    width: 23,
    info: 'GitHub · Stripe v2 migration',
  },
  {
    name: 'Tickets',
    model: '3 today · 91%',
    description: '',
    status: '',
    x: 63,
    y: 94,
    width: 23,
    info: 'Linear · ENG-212',
  },
  {
    name: 'Docs',
    model: '2 today · Welcome',
    description: '',
    status: '',
    x: 88,
    y: 94,
    width: 23,
    info: 'Figma · Button documentation',
  },
]
const links = [
  [0, 4, 3],
  [0, 5, 3],
  [1, 4, 1],
  [1, 6, 1],
  [2, 5],
  [2, 6],
  [3, 7, 2],
  [4, 8],
  [5, 9],
  [6, 10],
  [7, 11],
]

export default function AgentBoard() {
  const [selected, select] = useState(-1)
  const [approved, approve] = useState(false)
  return (
    <div className="local-agent-board">
      <style>{styles}</style>
      <div className="surface">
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
                {i > 7 ? (
                  <Folder fill="#4cb1ff" color="#4cb1ff" size="1.5em" />
                ) : (
                  <Dot i={i} />
                )}
                <div>
                  <b>{name}</b>
                  <small>{model}</small>
                </div>
              </div>
              {description && (
                <>
                  <div
                    className="desc"
                    style={{
                      background: i === 5 && !approved ? '#391f21' : '#2b2b2d',
                    }}
                  >
                    <small>{rows[i - 4].name}</small>
                    {description}
                  </div>
                  <div className="ticks">
                    {Array.from({ length: 12 }, (_, j) => (
                      <i
                        key={j}
                        style={{ background: j > 9 ? colors[i] : '#313135' }}
                      />
                    ))}
                  </div>
                  <small>
                    {status && !approved
                      ? 'Needs you · Review'
                      : i === 5
                        ? 'Approved'
                        : '2 updates'}
                  </small>
                </>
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
            {selected === 5 && (
              <button
                type="button"
                className="chip"
                onClick={() => approve(!approved)}
              >
                {approved ? 'Reset' : 'Approve'}
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-board {
  width: 100%;
  max-width: 647px;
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
    height: 32em;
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
      height: 36.8em;
    }
  }
  .node .desc {
    padding: 0.7em;
    height: 6em;
    border-radius: 0.4em;
  }
  .ticks {
    display: flex;
    gap: 0.15em;
    margin: 0.6em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.15em;
  }
  .node {
    padding: 0.62em;
  }
  @container (max-width:450px) {
    .diagram {
      height: 41em;
    }
    .node {
      font-size: 0.9em;
    }
    .node .desc {
      height: 9em;
    }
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

  }
}
`
