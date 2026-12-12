System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Plan',
    model: 'Split the coupon feature',
    description: '',
    status: '',
    x: 10,
    y: 17,
    width: 19,
    info: '15 planned tasks',
  },
  {
    name: 'Build',
    model: 'Tests ready to be run',
    description: '',
    status: '',
    x: 30,
    y: 17,
    width: 19,
    info: 'Changed 7 files',
  },
  {
    name: 'QA',
    model: 'All 6 checks passed',
    description: '',
    status: '',
    x: 50,
    y: 17,
    width: 19,
    info: '6 tests passed',
  },
  {
    name: 'Review',
    model: 'Scanning the diff',
    description: '',
    status: '',
    x: 70,
    y: 17,
    width: 19,
    info: 'Reviewing checkout',
  },
  {
    name: 'Ship',
    model: 'Waiting for review',
    description: '',
    status: '',
    x: 90,
    y: 17,
    width: 19,
    info: 'Waiting for review',
  },
  {
    name: 'Checkout · 375px',
    model: 'Screenshot · QA',
    description: '',
    status: '',
    x: 10,
    y: 83,
    width: 19,
    info: 'Mobile layout passed',
  },
  {
    name: 'Checkout · 1440px',
    model: 'Screenshot · QA',
    description: '',
    status: '',
    x: 30,
    y: 83,
    width: 19,
    info: 'Desktop layout passed',
  },
  {
    name: 'Coupon applied',
    model: 'Screenshot · QA',
    description: '',
    status: '',
    x: 50,
    y: 83,
    width: 19,
    info: 'Discount applied',
  },
  {
    name: 'Build log',
    model: 'Log · Build',
    description: '',
    status: '',
    x: 70,
    y: 83,
    width: 19,
    info: 'Build passed in 2.4s',
  },
  {
    name: 'Security scan',
    model: 'Passing · Security',
    description: '',
    status: '',
    x: 90,
    y: 83,
    width: 19,
    info: '0 vulnerabilities',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 6],
  [2, 7],
  [3, 8],
  [4, 9],
]

export default function AgentLoop() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-loop">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Dev loop　 5 steps · frontend</b>
          <small className="end">Iteration 3　1m 42s　192K tokens</small>
        </div>
        <small>Steps</small>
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
              {i > 4 && (
                <div className="artifact">
                  <Badge color="#65d593">Pass</Badge>
                </div>
              )}
              <b>{name}</b>
              <small>{model}</small>
            </button>
          ))}
        </div>
        <small>Artifacts · 5</small>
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
const styles = /* css */ \`.local-agent-loop {
  width: 100%;
  max-width: 662px;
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
  .node {
    padding: 0.55em;
    background: #2b2b2e;
    font-size: 0.91em;
  }
  .node:nth-of-type(4) {
    background: #253146;
  }
  .artifact {
    height: 5em;
    background: repeating-linear-gradient(#333338 0 0.5em, #2a2a2d 0.5em 0.7em);
    text-align: right;
    margin-bottom: 0.5em;
  }
  .diagram:before {
    content: "↰ QA → Build 2×　　　 ↰ Changes requested";
    position: absolute;
    top: 44%;
    left: 23%;
    color: #aaa;
    font-size: 0.9em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Inbox',
    model: 'Mail, chat and tickets',
    description:
      'Locked out after 2FA\\nOur plan renews next week\\nPricing for 40 seats?',
    status: '3',
    x: 15,
    y: 17,
    width: 30,
    info: '3 requests waiting for dispatch',
  },
  {
    name: 'Dispatcher',
    model: 'Sorts every request',
    description:
      'Export crashes on large CSV\\nCan we pause instead of cancel?\\nAccount access',
    status: 'Sorting',
    x: 50,
    y: 17,
    width: 37,
    info: 'Route by customer intent and urgency',
  },
  {
    name: 'You',
    model: 'When it isn’t sure',
    description: 'Can we pause instead of cancel?',
    status: '1',
    x: 85,
    y: 17,
    width: 30,
    info: 'Plan renewal is tomorrow. Could you pause it for a month?',
  },
  {
    name: 'BILLING',
    model: '13',
    description:
      'Need a VAT invoice for Q1\\nCharged twice for March\\nInvoice shows wrong address',
    status: '',
    x: 16,
    y: 69,
    width: 32,
    info: 'Invoices and refunds',
  },
  {
    name: 'SUPPORT',
    model: '17',
    description:
      'Reset link never arrives\\nCSV import drops rows\\nSSO login loops back',
    status: '',
    x: 50,
    y: 69,
    width: 32,
    info: 'Account access and bug triage',
  },
  {
    name: 'SALES',
    model: '7',
    description: 'Demo for our team?\\nStartup plan for 40 seats?',
    status: '',
    x: 84,
    y: 69,
    width: 32,
    info: 'New leads and pricing',
  },
]
const links = [
  [0, 1],
  [1, 2, 2],
  [1, 3],
  [1, 4],
  [1, 5],
]

export default function AgentMailroom() {
  const [selected, select] = useState(-1)
  const [owner, assign] = useState('')
  return (
    <div className="local-agent-mailroom">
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
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b> <small>{model}</small>
                </div>
                {status && <Badge>{status}</Badge>}
              </div>
              {(i === 2 && owner
                ? ['Sent to ' + owner]
                : description.split('\\n')
              ).map((s, j) => (
                <div key={s} className={i < 3 ? 'desc' : 'panel'}>
                  <Dot i={j + 1} /> {s}
                  {i > 2 && (
                    <small>
                      {['Northwind Ops', 'Lars Erik', 'Run Holdings'][j]} ·{' '}
                      {3 + j}m
                    </small>
                  )}
                </div>
              ))}
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected === 2 &&
              rows.slice(3).map((r) => (
                <button
                  type="button"
                  key={r.name}
                  className="chip"
                  onClick={() => assign(r.name)}
                >
                  {r.name}
                </button>
              ))}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-mailroom {
  width: 100%;
  max-width: 712px;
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
    background: #1b1b1e;
  }
  .node .desc {
    font-size: 0.92em;
  }
  .node .panel {
    margin-top: 0.45em;
    background: #222225;
  }
  @container (max-width:430px) {
    .diagram {
      height: 46em;
    }
    .node {
      font-size: 0.94em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentMetroMap({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const columns = [
      ['Question', '', 'Brief'],
      ['Search', '', 'Split work'],
      ['Read docs', 'Results', '', 'Draft notes'],
      ['', 'Write fix', 'Trace', 'Screenshots'],
      ['', 'Tests', '', 'Proofread'],
      ['', '', 'Review', '', 'Help article'],
      ['', '', 'Staging', 'E2E tests', 'Translate'],
      ['', '', 'Sign-off', 'Load test', 'Publish docs'],
      ['', 'Production'],
    ],
    edges = [
      [0, 0, 1, 0, 3],
      [1, 0, 2, 0, 3],
      [2, 0, 3, 1, 3],
      [0, 2, 1, 2, 0],
      [1, 2, 3, 2, 0],
      [3, 2, 5, 2, 0],
      [1, 2, 2, 1, 1],
      [2, 1, 4, 1, 1],
      [4, 1, 5, 2, 1],
      [1, 2, 2, 3, 2],
      [2, 3, 4, 3, 2],
      [4, 3, 5, 2, 2],
      [4, 3, 5, 4, 0],
      [5, 4, 7, 4, 0],
      [5, 2, 6, 3, 4],
      [6, 3, 7, 3, 4],
      [7, 3, 7, 2, 4],
      [5, 2, 7, 2, 0],
      [7, 2, 8, 1, 0],
    ],
    names = ['Planner', 'Coder', 'Writer', 'Research', 'QA']
  const pos = (col, row) => [
    95 + (col * 570) / (columns.length - 1),
    36 + row * 73,
  ]
  const active = (x, y) => x * 10 + y
  const related = ([x, y, a, b, c]) => at < 0 || c === at

  return (
    <div
      className="ex-agent-metro-map"
      style={{ width: '100%', maxWidth: 810 }}
    >
      <style>{\`.ex-agent-metro-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-metro-map *{box-sizing:border-box;min-width:0}
.ex-agent-metro-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-metro-map :is(button,select,summary){cursor:pointer}
.ex-agent-metro-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-metro-map button:hover,.ex-agent-metro-map button[aria-pressed=true]{background:#8883}
.ex-agent-metro-map button:disabled{opacity:.4;cursor:default}
.ex-agent-metro-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-metro-map .primary:hover{opacity:.84}
.ex-agent-metro-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-metro-map .r+.r{margin-top:9px}
.ex-agent-metro-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-metro-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-metro-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-metro-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-metro-map .tabs button[aria-pressed=true],.ex-agent-metro-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-metro-map small,.ex-agent-metro-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-metro-map small{font-size:11.5px}
.ex-agent-metro-map .push{margin-left:auto}
.ex-agent-metro-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-metro-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-metro-map progress{accent-color:var(--blue)}
.ex-agent-metro-map :is(h2,h3,p){margin:0}
.ex-agent-metro-map button svg{flex:none}
.ex-agent-metro-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-metro-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-metro-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-metro-map .train{display:none}.ex-agent-metro-map *{animation:none!important;transition:none!important}}
.ex-agent-metro-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-metro-map .line+.line{border-top:1px solid var(--line)}.ex-agent-metro-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-metro-map .strip{overflow:auto}.ex-agent-metro-map .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Ship v2.4</b>
          <span className="push" />
          {names.map((s, i) => (
            <button
              style={{ color: colors[i], padding: 4, fontSize: 11 }}
              key={s}
              onClick={() => pick(i)}
            >
              {s}
            </button>
          ))}
        </Row>
        <hr />
        <div className="strip">
          <div
            style={{
              position: 'relative',
              width: 760,
              height: 405,
              margin: 'auto',
            }}
          >
            <svg width={760} height={405}>
              {edges.map(([x, y, a, b, c, w], i) => {
                const [l, t] = pos(x, y),
                  [r, d] = pos(a, b)
                const route = 'M' + l + ' ' + t + ' L' + r + ' ' + d
                return (
                  <g key={i}>
                    <path
                      fill="none"
                      stroke={colors[c]}
                      strokeWidth={w || 2}
                      opacity={related(edges[i]) ? 1 : 0.09}
                      d={route}
                    />
                    {related(edges[i]) && [1, 4, 7, 10, 15].includes(i) && (
                      <circle
                        className="train"
                        r="4.5"
                        fill={colors[c]}
                        stroke="var(--plate)"
                      >
                        <animateMotion
                          dur="3s"
                          repeatCount="indefinite"
                          path={route}
                        />
                      </circle>
                    )}
                  </g>
                )
              })}
            </svg>
            {columns.map((col, x) =>
              col.map((s, y) => {
                if (!s) return null
                const [left, top] = pos(x, y)
                const name = s
                return (
                  <button
                    key={active(x, y)}
                    style={{
                      position: 'absolute',
                      left,
                      top,
                      transform: 'translate(-50%,-50%)',
                      borderRadius: '50%',
                      width: 12,
                      height: 12,
                      padding: 0,
                      border: '2px solid var(--blue)',
                      background: 'var(--plate)',
                      outline:
                        at === active(x, y) ? '2px solid var(--blue)' : '',
                    }}
                    onClick={() =>
                      pick(
                        edges.find(
                          (e) =>
                            (e[0] === x && e[1] === y) ||
                            (e[2] === x && e[3] === y),
                        )?.[4] ?? 0,
                      )
                    }
                  >
                    <small
                      style={{
                        position: 'absolute',
                        top: y % 2 ? 14 : -24,
                        whiteSpace: 'nowrap',
                        color: 'inherit',
                      }}
                    >
                      {name}
                    </small>
                  </button>
                )
              }),
            )}
          </div>
        </div>
        <small>
          {at < 0
            ? 'Select a route'
            : names[at] + ' · ' + edges.filter(related).length + ' connections'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { ChevronsUpDown, GitBranch, Terminal, FileText } from 'lucide-react'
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
const rows = [
  ['Built the preview in 41s', '2.7s'],
  ['Drafted the release notes', '2.8s'],
  ['Compared 38 commits', '2.4s'],
  ['Checked release branch', '0.9s'],
  ['Read release brief', '0.8s'],
]

export default function AgentMonitor() {
  const [decision, decide] = useState('')
  const [expanded, expand] = useState(false)
  return (
    <div className="local-agent-monitor">
      <style>{styles}</style>
      <div className="surface">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && !decision) {
              if (e.key === 'Escape') decide('Declined')
              if (e.key === 'Enter') decide('Allowed')
            }
          }}
        >
          <div className="line wrap head">
            <span style={{ color: '#fa8e61', fontSize: '1.45em' }}>✳</span>
            <div className="fill">
              <b>Claude Opus 5.5</b>
              <small>Release agent · web</small>
            </div>
            <span>$0.060</span>
            <Badge color="#ffcc44">{decision || '● Needs you'}</Badge>
            <button
              type="button"
              onClick={() => expand(!expanded)}
              aria-label="Toggle log"
            >
              <ChevronsUpDown size="1em" />
            </button>
          </div>
          <div className="line panel">
            <GitBranch size="1em" />
            <b>Ready to ship</b>
            <code className="fill">gh release create v3.0</code>
            <small>0:15</small>
          </div>
          <div className="line head">
            {rows.map(([s]) => (
              <i key={s} className="fill meter" />
            ))}
            <Dot i={3} />
          </div>
          {rows.slice(0, expanded ? 5 : 3).map(([s, t], i) => (
            <div key={s} className="item line fade">
              {i === 0 ? (
                <Terminal size="1em" />
              ) : i === 1 ? (
                <FileText size="1em" />
              ) : (
                <GitBranch size="1em" />
              )}
              {s}
              <small className="end">{t}</small>
            </div>
          ))}
          <div className="line wrap" style={{ marginTop: '1em' }}>
            {decision ? (
              <button type="button" className="chip" onClick={() => decide('')}>
                Reset
              </button>
            ) : (
              <>
                <button type="button" onClick={() => decide('Declined')}>
                  Decline <kbd>Esc</kbd>
                </button>
                <button
                  type="button"
                  className="cta"
                  onClick={() => decide('Allowed')}
                >
                  Allow ↵
                </button>
              </>
            )}
            <small className="end">4/6</small>
            <button type="button" onClick={() => expand(!expanded)}>
              Log ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-monitor {
  width: 100%;
  max-width: 548px;
  margin: auto;
  container-type: inline-size;
  font:
    500 19px/1.4 "Inter Variable",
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
  .wrap {
    flex-wrap: wrap;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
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
      font-size: min(19px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .panel {
    background: #393324;
    margin-bottom: 1em;
    padding: 0.55em;
  }
  .panel code {
    background: #1c1c1d;
  }
  .fill small {
    display: block;
  }
  .meter {
    height: 0.4em;
  }
  .surface {
    border: 1px solid #303034;
    box-shadow: 0 12px 24px #0003;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
const styles = /* css */ \`.local-agent-org-chart {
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
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentOverlapMap({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const columns = [
      [
        'Lena · Codex',
        'Priya · Claude Code',
        'Ava · Claude Code',
        'Eli · Gemini CLI',
        'Sam · Claude Code',
      ],
      [
        'Same files',
        'Out of sync',
        'Contradicts',
        'Contradicts',
        'Same files',
        'Same files',
        'Same work',
        'Same work',
      ],
      [
        'Marco · Gemini CLI',
        'Sam · Codex',
        'Tom · Claude Code',
        'Noah · Codex',
      ],
    ],
    edges = [
      [0, 0, 1, 0, 2],
      [1, 0, 2, 0, 2],
      [0, 1, 1, 1, 3],
      [1, 1, 2, 0, 3],
      [0, 1, 1, 2, 2],
      [1, 2, 2, 1, 2],
      [0, 3, 1, 3, 2],
      [1, 3, 2, 0, 2],
      [0, 0, 1, 4, 5],
      [1, 4, 2, 1, 5],
      [0, 2, 1, 5, 5],
      [1, 5, 2, 2, 5],
      [0, 4, 1, 6, 3],
      [1, 6, 2, 2, 3],
      [0, 3, 1, 7, 3],
      [1, 7, 2, 3, 3],
    ],
    names = ['Planner', 'Coder', 'Writer', 'Research', 'QA']
  const [tab, T] = useState(0)
  const pos = (col, row) => [
    95 + (col * 570) / (columns.length - 1),
    204 +
      (row - (columns[col].length - 1) / 2) *
        Math.min(76, 384 / columns[col].length),
  ]
  const active = (x, y) => x * 10 + y
  const related = ([x, y, a, b, c]) =>
    at < 0 || [active(x, y), active(a, b)].includes(at)

  return (
    <div
      className="ex-agent-overlap-map"
      style={{ width: '100%', maxWidth: 810 }}
    >
      <style>{\`.ex-agent-overlap-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-overlap-map *{box-sizing:border-box;min-width:0}
.ex-agent-overlap-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-overlap-map :is(button,select,summary){cursor:pointer}
.ex-agent-overlap-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-overlap-map button:hover,.ex-agent-overlap-map button[aria-pressed=true]{background:#8883}
.ex-agent-overlap-map button:disabled{opacity:.4;cursor:default}
.ex-agent-overlap-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-overlap-map .primary:hover{opacity:.84}
.ex-agent-overlap-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-overlap-map .r+.r{margin-top:9px}
.ex-agent-overlap-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-overlap-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-overlap-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-overlap-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-overlap-map .tabs button[aria-pressed=true],.ex-agent-overlap-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-overlap-map small,.ex-agent-overlap-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-overlap-map small{font-size:11.5px}
.ex-agent-overlap-map .push{margin-left:auto}
.ex-agent-overlap-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-overlap-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-overlap-map progress{accent-color:var(--blue)}
.ex-agent-overlap-map :is(h2,h3,p){margin:0}
.ex-agent-overlap-map button svg{flex:none}
.ex-agent-overlap-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-overlap-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-overlap-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-overlap-map *{animation:none!important;transition:none!important}}
.ex-agent-overlap-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-overlap-map .line+.line{border-top:1px solid var(--line)}.ex-agent-overlap-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-overlap-map .strip{overflow:auto}.ex-agent-overlap-map .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Agent overlaps</b>
          <small className="push">Needs a decision · Heads-up · Minor</small>
        </Row>
        <hr />
        <div className="strip">
          <div
            style={{
              position: 'relative',
              width: 760,
              height: 405,
              margin: 'auto',
            }}
          >
            <svg width={760} height={405}>
              {edges.map(([x, y, a, b, c, w], i) => {
                const [l, t] = pos(x, y),
                  [r, d] = pos(a, b)
                return (
                  <path
                    key={i}
                    fill="none"
                    stroke={colors[c]}
                    strokeWidth={w || 2}
                    opacity={related(edges[i]) ? 0.45 : 0.09}
                    d={
                      'M' +
                      l +
                      ' ' +
                      t +
                      ' C' +
                      (l + r) / 2 +
                      ' ' +
                      t +
                      ' ' +
                      (l + r) / 2 +
                      ' ' +
                      d +
                      ' ' +
                      r +
                      ' ' +
                      d
                    }
                  />
                )
              })}
            </svg>
            {columns.map((col, x) =>
              col.map((s, y) => {
                if (!s) return null
                const [left, top] = pos(x, y)
                const [name, qty, fee] = s.split('|')
                return (
                  <button
                    key={active(x, y)}
                    style={{
                      position: 'absolute',
                      left,
                      top,
                      transform: 'translate(-50%,-50%)',
                      width: x === 1 && true ? 120 : 174,
                      display: 'block',
                      textAlign: 'left',
                      padding: '8px 12px',
                      color: true && x === 1 ? colors[(y % 3) + 2] : 'inherit',
                      background: 'var(--plate)',
                      outline:
                        at === active(x, y) ? '2px solid var(--blue)' : '',
                    }}
                    onClick={() => pick(active(x, y))}
                  >
                    <b>{name}</b>
                    {qty && (
                      <div>
                        <small>
                          {tab ? fee : qty} {fee && !tab ? ' · ' + fee : ''}
                        </small>
                      </div>
                    )}
                  </button>
                )
              }),
            )}
          </div>
        </div>
        <small>
          {at < 0
            ? 'Jonas is in sync'
            : columns[Math.floor(at / 10)][at % 10].split('|')[0] +
              ' · ' +
              edges.filter(related).length +
              ' connections'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { List, Check, Loader, Play, Pause } from 'lucide-react'
const rows = [
  ['Pull Q3 revenue and ARR', '1.3s'],
  ['Summarize product launches', '1.1s'],
  ['Draft the board memo', '1.3s'],
  ['Build the KPI slides', '0.4s'],
  ['Send the draft to Maya for review', ''],
]

export default function AgentPlan() {
  const [step, setStep] = useState(3)
  const [paused, pause] = useState(false)
  return (
    <div className="local-agent-plan">
      <style>{styles}</style>
      <div className="surface">
        <small className="line">
          <List size="1em" /> Plan · 5 steps
        </small>
        <div className="head" style={{ marginTop: '.5em', fontSize: '1.1em' }}>
          <b>Prepare the Q3 board update</b>
        </div>
        <div className="rail">
          {rows.map(([label, time], i) => (
            <button
              type="button"
              key={label}
              onClick={() => setStep(i + 1)}
              className={'item line ' + (i > step ? 'fade' : '')}
            >
              <span className={'point ' + (i >= step ? 'pending' : '')}>
                {i < step ? (
                  <Check size="1em" />
                ) : i === step ? (
                  <Loader size="1em" />
                ) : (
                  i + 1
                )}
              </span>
              {label}
              <span className="end fade">{time}</span>
            </button>
          ))}
        </div>
        <div className="foot line fade">
          {step === 5
            ? 'Completed'
            : (paused ? 'Paused' : 'Running') + ' · ' + (step + 1) + ' of 5'}
          <span className="fill" />
          {step === 5 ? (
            <button type="button" onClick={() => setStep(0)}>
              Restart
            </button>
          ) : (
            <>
              <button
                type="button"
                aria-label={paused ? 'Resume' : 'Pause'}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play size="1em" /> : <Pause size="1em" />}
              </button>
              <button
                type="button"
                disabled={paused}
                onClick={() => setStep(step + 1)}
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-plan { width:100%; max-width:494px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .item{padding:.65em 0}.rail .point:not(.pending){background:var(--blue);color:white} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function AgentQueue({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [paused, P] = useState(false),
    [n, C] = useState(4)
  const tasks = [
    'Score lead · #alpine',
    'Post digest to #support',
    'Summarize ticket #4954',
    'Classify 12 support emails',
  ]
  return (
    <div className="ex-agent-queue" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-queue{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-queue *{box-sizing:border-box;min-width:0}
.ex-agent-queue :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-queue :is(button,select,summary){cursor:pointer}
.ex-agent-queue button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-queue button:hover,.ex-agent-queue button[aria-pressed=true]{background:#8883}
.ex-agent-queue button:disabled{opacity:.4;cursor:default}
.ex-agent-queue .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-queue .primary:hover{opacity:.84}
.ex-agent-queue .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-queue .r+.r{margin-top:9px}
.ex-agent-queue .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-queue .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-queue .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-queue .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-queue .tabs button[aria-pressed=true],.ex-agent-queue .tabs button:hover{color:inherit;background:#8883}
.ex-agent-queue small,.ex-agent-queue .quiet{color:var(--dim);font-weight:430}
.ex-agent-queue small{font-size:11.5px}
.ex-agent-queue .push{margin-left:auto}
.ex-agent-queue .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-queue hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-queue progress{accent-color:var(--blue)}
.ex-agent-queue :is(h2,h3,p){margin:0}
.ex-agent-queue button svg{flex:none}
.ex-agent-queue option{background:var(--plate)}
@container(max-width:620px){.ex-agent-queue .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-queue .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-queue *{animation:none!important;transition:none!important}}
.ex-agent-queue .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-queue .line+.line{border-top:1px solid var(--line)}.ex-agent-queue button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-queue .strip{overflow:auto}.ex-agent-queue .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Queue</b>
          <small>agent-jobs</small>
          <Tag>{paused ? 'Paused' : 'Live'}</Tag>
          <button className="push" onClick={() => P(!paused)}>
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button onClick={() => C(Math.max(1, n - 1))}>−</button>
          {n}
          <button onClick={() => C(Math.min(8, n + 1))}>+</button>
        </Row>
        <hr />
        <Grid n={4}>
          {[
            'Waiting|' + Math.max(0, 4 - n),
            'Running|' + (paused ? 0 : Math.min(n, 4)) + '/' + n,
            'Throughput|' + (paused ? 0 : 82) + '/min',
            'Wait p95|13s',
          ].map((s) => (
            <div key={s}>
              <small>{s.split('|')[0]}</small>
              <h3>{s.split('|')[1]}</h3>
            </div>
          ))}
        </Grid>
        <hr />
        <Grid n={3}>
          <small>
            {n < 4
              ? 'Queued · ' + tasks.slice(n).join(', ')
              : 'Nothing waiting'}
          </small>
          <div>
            {tasks.slice(0, n).map((s, i) => (
              <button key={s} className="line" onClick={() => pick(i)}>
                <Tag color={colors[i]}>{s}</Tag>
                {at === i ? 'Details · 0.5s' : ''}
              </button>
            ))}
          </div>
          <div>
            <Tag color="#32b368">Done · 136</Tag>
            <p />
            <Tag color="#ef6957">Failed · 3</Tag>
          </div>
        </Grid>
        <hr />
        <small>QUEUE DEPTH</small>
        <Plot
          height={100}
          unit=""
          series={[
            [
              30, 42, 25, 8, 10, 0, 6, 40, 30, 24, 18, 7, 24, 63, 52, 23, 6, 19,
              4,
            ],
          ]}
          colors={[colors[1]]}
          labels={['96s ago', 'now']}
        />
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
