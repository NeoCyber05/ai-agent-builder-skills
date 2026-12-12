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
    name: 'Read the claim',
    model: 'Intake agent',
    description: 'Done · 2s',
    status: '',
    x: 16,
    y: 21,
    width: 27,
    info: 'Extracted claim details',
  },
  {
    name: 'Check the cover',
    model: 'Policy agent',
    description: 'Done · 2s',
    status: '',
    x: 16,
    y: 52,
    width: 27,
    info: 'Matched policy and cover',
  },
  {
    name: 'Claim opened',
    model: '',
    description: 'Complete',
    status: '',
    x: 16,
    y: 82,
    width: 27,
    info: 'The claim is ready to assess',
  },
  {
    name: 'Assess the damage',
    model: 'Vision agent',
    description: 'Done · 2s',
    status: '',
    x: 50,
    y: 21,
    width: 27,
    info: 'Photos verified',
  },
  {
    name: 'Price the repair',
    model: 'Estimate agent',
    description: 'Done · 2s',
    status: '',
    x: 50,
    y: 52,
    width: 27,
    info: 'Repair estimate $2,480',
  },
  {
    name: 'Site visit',
    model: 'Thomas Lee',
    description: 'Optional',
    status: '',
    x: 50,
    y: 82,
    width: 27,
    info: 'No site visit required',
  },
  {
    name: 'Approve the payout',
    model: 'Mara Lindqvist',
    description: 'Needs approval',
    status: '',
    x: 84,
    y: 21,
    width: 27,
    info: 'Review repair estimate and coverage',
  },
  {
    name: 'Pay out $2,480',
    model: 'Stripe',
    description: 'Waiting',
    status: '',
    x: 84,
    y: 52,
    width: 27,
    info: 'Needs approval before payout',
  },
  {
    name: 'Claim settled',
    model: '',
    description: 'Waiting',
    status: '',
    x: 84,
    y: 82,
    width: 27,
    info: 'Waiting on settlement',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 5],
  [4, 6],
  [6, 7],
  [7, 8],
]

export default function CaseModel() {
  const [selected, select] = useState(-1)
  const [claim, choose] = useState(0)
  const [accepted, approve] = useState([])
  return (
    <div className="local-case-model">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          {[8621, 8652, 8639].map((n, i) => (
            <button
              type="button"
              className="chip"
              key={i}
              aria-pressed={claim === i}
              onClick={() => choose(i)}
            >
              <Dot i={i} />
              Claim #{n}
            </button>
          ))}
          <small className="end hide">Claim form　 Policy　 Photos</small>
        </div>
        <div className="cols">
          {['Intake', 'Assessment', 'Settlement'].map((s) => (
            <small key={s}>{s}</small>
          ))}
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
              <b>{i === 7 ? 'Pay out $' + [2480, 1600, 3200][claim] : name}</b>
              <small>{model}</small>
              <Badge
                color={
                  i === 6 && !accepted.includes(claim) ? colors[3] : colors[5]
                }
              >
                {i >= 6 && accepted.includes(claim)
                  ? i === 6
                    ? 'Approved'
                    : 'Ready'
                  : description}
              </Badge>
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected === 6 && !accepted.includes(claim) && (
              <button
                type="button"
                className="chip"
                onClick={() => approve([...accepted, claim])}
              >
                Approve
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-case-model {
  width: 100%;
  max-width: 585px;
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
    .hide {
      display: none;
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
    height: 26em;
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
      height: 29.9em;
    }
  }
  .diagram {
    background: repeating-linear-gradient(
      90deg,
      #ffffff08 0 32%,
      transparent 32% 34%
    );
  }
  .node {
    background: #19191c;
  }
  .node .chip {
    margin-top: 0.45em;
  }
  @container (max-width:440px) {
    .diagram {
      height: 34em;
    }
  }
}
`
