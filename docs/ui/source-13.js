System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function AgentRecap({ onAction }) {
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
  const [states, S] = useState([0, 0, 1, 2, 2, 2])
  const jobs = [
    'Refund $240 to Acme Corp',
    'Merge the checkout fix',
    'Contact sync to the CRM',
    'Answered support tickets',
    'Closed stale pull requests',
    'Triaged new issues',
  ]
  return (
    <div className="ex-agent-recap" style={{ width: '100%', maxWidth: 780 }}>
      <style>{\`.ex-agent-recap{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-recap *{box-sizing:border-box;min-width:0}
.ex-agent-recap :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-recap :is(button,select,summary){cursor:pointer}
.ex-agent-recap button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-recap button:hover,.ex-agent-recap button[aria-pressed=true]{background:#8883}
.ex-agent-recap button:disabled{opacity:.4;cursor:default}
.ex-agent-recap .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-recap .primary:hover{opacity:.84}
.ex-agent-recap .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-recap .r+.r{margin-top:9px}
.ex-agent-recap .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-recap .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-recap .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-recap .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-recap .tabs button[aria-pressed=true],.ex-agent-recap .tabs button:hover{color:inherit;background:#8883}
.ex-agent-recap small,.ex-agent-recap .quiet{color:var(--dim);font-weight:430}
.ex-agent-recap small{font-size:11.5px}
.ex-agent-recap .push{margin-left:auto}
.ex-agent-recap .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-recap hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-recap progress{accent-color:var(--blue)}
.ex-agent-recap :is(h2,h3,p){margin:0}
.ex-agent-recap button svg{flex:none}
.ex-agent-recap option{background:var(--plate)}
@container(max-width:620px){.ex-agent-recap .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-recap .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-recap *{animation:none!important;transition:none!important}}
.ex-agent-recap .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-recap .line+.line{border-top:1px solid var(--line)}.ex-agent-recap button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-recap .strip{overflow:auto}.ex-agent-recap .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-recap .lane{padding:7px;background:#8881;border-radius:12px}.ex-agent-recap .box .box{padding:10px;margin-top:6px}.ex-agent-recap .lane button{font-size:11px;margin-top:7px}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>While you were away</b>
          <small>Since 6:40 PM</small>
          <small className="push">
            {states.filter((x) => x === 2).length} done ·{' '}
            {states.filter((x) => !x).length} need you
          </small>
        </Row>
        <hr />
        <Plot
          series={[
            [31, 84, 25, 56, 3, 0, 71, 8, 0, 0, 12, 57, 44, 63, 7, 3, 51, 3, 0],
          ]}
          colors={['#aaa']}
          height={90}
          unit=""
          labels={['6:40 PM', '8:00 AM']}
        />
        <hr />
        <Grid n={3}>
          {['Needs you', 'Failed', 'Done'].map((s, i) => (
            <div className="lane" key={s}>
              <small>{s}</small>
              {jobs.map(
                (j, k) =>
                  states[k] === i && (
                    <div className="box" key={j}>
                      {j}
                      <p>
                        <small>
                          {i === 1
                            ? 'Token expired'
                            : i === 0
                              ? 'Awaiting your review'
                              : 'Completed'}{' '}
                          · {k + 1}h ago
                        </small>
                      </p>
                      <button
                        onClick={() => {
                          S(
                            states.map((v, m) =>
                              m === k ? (i === 2 ? 0 : 2) : v,
                            ),
                          )
                          pick(k)
                        }}
                      >
                        {['Approve', 'Retry', 'Undo'][i]}
                      </button>
                    </div>
                  ),
              )}
            </div>
          ))}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
const colors = [\r
  '#44adff',\r
  '#b282ff',\r
  '#f451a5',\r
  '#ffad4f',\r
  '#3bcbba',\r
  '#65d593',\r
  '#f77961',\r
  '#8e97ff',\r
]\r
function Dot({ i = 0 }) {\r
  return <span className="mark" style={{ color: colors[i % colors.length] }} />\r
}\r
function Detail({ children, close }) {\r
  return (\r
    <div className="foot line" role="status">\r
      <span className="fill">{children}</span>\r
      <button type="button" aria-label="Close details" onClick={close}>\r
        <X size="1.2em" />\r
      </button>\r
    </div>\r
  )\r
}\r
const rows = [\r
  ['Migration', '1,284 repos to Node 22', '0', '60', '', 'Late by two weeks'],\r
  [\r
    'Backfill',\r
    'Backfill product embeddings',\r
    '46',\r
    '46',\r
    '',\r
    'Waiting on migration',\r
  ],\r
  [\r
    'Localization',\r
    'Translate docs into 6 languages',\r
    '12',\r
    '58',\r
    '',\r
    '4 languages complete',\r
  ],\r
  [\r
    'Security',\r
    'Security review of 340 pull requests',\r
    '29',\r
    '40',\r
    '',\r
    'Review in progress',\r
  ],\r
  [\r
    'Release',\r
    'Write the v4 release notes',\r
    '72',\r
    '28',\r
    '',\r
    'Depends on security review',\r
  ],\r
  ['Analysis', 'Churn analysis for Q2', '0', '52', '', 'In progress'],\r
]\r
\r
export default function AgentRoadmap() {\r
  const [selected, select] = useState(-1)\r
  return (\r
    <div className="local-agent-roadmap">\r
      <style>{styles}</style>\r
      <div className="surface">\r
        <div className="timeline">\r
          <div className="line">\r
            <div className="who" />\r
            <div\r
              className="line fill"\r
              style={{ justifyContent: 'space-between' }}\r
            >\r
              {['APR　　　', 'MAY　　　', 'JUN　　　', 'JUL　　　', 'AUG'].map(\r
                (s) => (\r
                  <small key={s}>{s}</small>\r
                ),\r
              )}\r
            </div>\r
            <div className="duration" />\r
          </div>\r
          {rows.map(([name, label, left, width, time, note], i) => (\r
            <div key={name} className="lane line">\r
              <div className="who">\r
                <Dot i={i} /> {name}\r
              </div>\r
              <div className="track">\r
                <button\r
                  type="button"\r
                  className="span"\r
                  aria-pressed={i === selected}\r
                  onClick={() => select(i)}\r
                  title={label + ' · ' + note}\r
                  style={{\r
                    left: left + '%',\r
                    width: width + '%',\r
                    color: '#aa9ee0',\r
                    backgroundColor: '#282730',\r
                  }}\r
                >\r
                  <span>{label}</span>\r
                </button>\r
              </div>\r
              <small className="duration">{time}</small>\r
            </div>\r
          ))}\r
        </div>\r
        {selected >= 0 && (\r
          <Detail close={() => select(-1)}>\r
            <b>{rows[selected][1]}</b> · {rows[selected][5]}\r
          </Detail>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
const styles = /* css */ \`.local-agent-roadmap {\r
  width: 100%;\r
  max-width: 754px;\r
  margin: auto;\r
  container-type: inline-size;\r
  font:\r
    500 11px/1.4 "Inter Variable",\r
    Inter,\r
    Arial,\r
    sans-serif;\r
  letter-spacing: -0.022em;\r
  color: #ececef;\r
  color-scheme: dark;\r
  text-align: left;\r
  --line: #343438;\r
  --shade: #2b2b2e;\r
  --gray: #a0a0a6;\r
  --blue: #57b3ff;\r
  --green: #64d991;\r
  --orange: #ffb347;\r
  --red: #f37077;\r
  * {\r
    box-sizing: border-box;\r
    min-width: 0;\r
  }\r
  .surface {\r
    background: #1d1d20;\r
    border-radius: 1em;\r
    padding: 1em;\r
    border: 1px solid #29292d;\r
    overflow-wrap: anywhere;\r
  }\r
  button,\r
  input,\r
  select,\r
  textarea {\r
    font: inherit;\r
    letter-spacing: inherit;\r
    color: inherit;\r
    border: none;\r
    background: transparent;\r
    padding: 0;\r
    text-align: inherit;\r
  }\r
  button,\r
  select {\r
    cursor: pointer;\r
    border-radius: 0.45em;\r
  }\r
  button:enabled:hover,\r
  button[aria-pressed="true"] {\r
    background-color: #ffffff12;\r
    color: white;\r
  }\r
  button:disabled {\r
    opacity: 0.52;\r
  }\r
  button:focus-visible,\r
  input:focus-visible {\r
    outline: 2px solid var(--blue);\r
  }\r
  input:not([type="checkbox"]),\r
  textarea,\r
  select {\r
    background: var(--shade);\r
    padding: 0.45em 0.7em;\r
    border-radius: 0.5em;\r
  }\r
  svg {\r
    flex-shrink: 0;\r
  }\r
  b,\r
  strong {\r
    font-weight: 620;\r
  }\r
  small {\r
    font-size: 0.87em;\r
    color: var(--gray);\r
  }\r
  .line {\r
    display: flex;\r
    align-items: center;\r
    gap: 0.6em;\r
  }\r
  .fill {\r
    flex: 1;\r
  }\r
  .chip,\r
  code,\r
  kbd {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 0.4em;\r
    padding: 0.2em 0.5em;\r
    border-radius: 0.4em;\r
    background: var(--shade);\r
    font-size: 0.88em;\r
  }\r
  .cta,\r
  .cta:enabled:hover {\r
    background: #f2f2f3;\r
    color: #151518;\r
    padding: 0.5em 0.85em;\r
    font-weight: 600;\r
  }\r
  .foot {\r
    border-top: 1px solid var(--line);\r
    margin-top: 0.8em;\r
    padding-top: 0.85em;\r
  }\r
  .meter i {\r
    display: block;\r
    height: 100%;\r
    border-radius: inherit;\r
  }\r
  .cols {\r
    display: grid;\r
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));\r
    gap: 0.8em;\r
  }\r
  .mark {\r
    display: inline-block;\r
    flex-shrink: 0;\r
    width: 0.68em;\r
    height: 0.68em;\r
    border-radius: 2px;\r
    background: currentColor;\r
  }\r
  @container (max-width:440px) {\r
    .surface {\r
      font-size: min(11px, 4cqw);\r
      padding: 0.8em;\r
    }\r
    .line {\r
      gap: 0.4em;\r
    }\r
    .cols {\r
      gap: 0.4em;\r
    }\r
  }\r
  .timeline {\r
    font-size: min(11px, 2.8cqw);\r
  }\r
  .who {\r
    width: 20%;\r
  }\r
  .duration {\r
    width: 10%;\r
    text-align: right;\r
  }\r
  .lane {\r
    border-bottom: 1px solid #36363a;\r
  }\r
  .track {\r
    position: relative;\r
    flex: 1;\r
    height: 3.45em;\r
    background: repeating-linear-gradient(\r
      90deg,\r
      #36363a 0 1px,\r
      transparent 1px 25%\r
    );\r
  }\r
  .span {\r
    position: absolute;\r
    top: 20%;\r
    height: 60%;\r
    border: 1px solid currentColor;\r
    border-radius: 0.35em;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    padding: 0 0.45em;\r
    font-size: 0.91em;\r
  }\r
  .span span {\r
    color: #ededf2;\r
  }\r
  .span[aria-pressed="true"] {\r
    outline: 1px solid currentColor;\r
  }\r
  .duration,\r
  .who {\r
    display: none;\r
  }\r
  .track {\r
    height: 5.2em;\r
  }\r
  .span {\r
    top: 52%;\r
    height: 34%;\r
    overflow: visible;\r
    background-image: repeating-linear-gradient(\r
      135deg,\r
      #494059 0 1px,\r
      transparent 1px 5px\r
    );\r
  }\r
  .span > span {\r
    position: absolute;\r
    bottom: 130%;\r
    left: 0;\r
  }\r
  .lane {\r
    border: 0;\r
  }\r
  .timeline {\r
    position: relative;\r
  }\r
  .timeline:after {\r
    content: "Jun 9";\r
    position: absolute;\r
    left: 55%;\r
    top: 0;\r
    bottom: 0;\r
    border-left: 1px solid #aa9ee0;\r
    color: #aa9ee0;\r
    pointer-events: none;\r
  }\r
}\r
\`\r
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Refund for order #84',
    model: 'marla@northwind.io',
    description: 'I was charged twice for the same order.',
    status: 'New',
    x: 50,
    y: 12,
    width: 34,
    info: 'The payment appeared twice on my card. Can I get a refund?',
  },
  {
    name: 'Router',
    model: 'Claude Haiku',
    description: 'Waiting for requests',
    status: 'Idle',
    x: 50,
    y: 49,
    width: 33,
    info: '98% Billing · 2% Tech support · duplicate charge',
  },
  {
    name: 'Billing',
    model: 'Claude Sonnet',
    description: 'Waiting for work\\n↳ Invoice address change',
    status: '',
    x: 16,
    y: 86,
    width: 31,
    info: 'Invoices, subscriptions and refunds',
  },
  {
    name: 'Tech support',
    model: 'GPT-5',
    description: 'Waiting for work\\n↳ API returns 502',
    status: '',
    x: 50,
    y: 86,
    width: 31,
    info: 'Bug reports and troubleshooting',
  },
  {
    name: 'Sales',
    model: 'Gemini Flash',
    description: 'Waiting for work\\n↳ Nothing yet',
    status: '',
    x: 84,
    y: 86,
    width: 31,
    info: 'Demo requests and pricing',
  },
  {
    name: 'Human',
    model: '',
    description: '',
    status: '',
    x: 76,
    y: 49,
    width: 14,
    info: 'Escalate low-confidence tickets',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
]

export default function AgentRouter() {
  const [selected, select] = useState(-1)
  const [destination, route] = useState('')
  return (
    <div className="local-agent-router">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Support inbox</b>
          <small className="end">2 routed</small>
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
              style={{
                left: x + '%',
                top: y + '%',
                width: width + '%',
                borderColor: destination === name ? colors[0] : undefined,
              }}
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
                  <Badge color={i === 0 ? colors[2] : colors[0]}>
                    {i === 0 && destination ? 'Routed' : status}
                  </Badge>
                )}
              </div>
              <div className="desc">
                {name === destination ? 'Refund for order #84' : description}
              </div>
              {i === 1 && (
                <>
                  <Meter value={98} />
                  <small>{destination || '98% sure · Billing'}</small>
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
            {selected >= 2 && (
              <button
                type="button"
                className="chip"
                onClick={() => route(rows[selected].name)}
              >
                Route here
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-router {
  width: 100%;
  max-width: 785px;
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
    height: 34em;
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
      height: 39.099999999999994em;
    }
  }
  .node .desc {
    line-height: 2;
  }
  .node .meter {
    margin-bottom: 0.45em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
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
export default function AgentSequence({ onAction }) {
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
  const [mode, M] = useState(0),
    [q, Q] = useState('')
  const runs = [
      'Fix the checkout crash',
      'Plan: find, patch, preview',
      'Find the cause',
      'Prepare a branch',
      'search_code("emptyCart")',
      '3 matches',
      'Fix null check',
      'Open preview',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div className="ex-agent-sequence" style={{ width: '100%', maxWidth: 820 }}>
      <style>{\`.ex-agent-sequence{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-sequence *{box-sizing:border-box;min-width:0}
.ex-agent-sequence :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-sequence :is(button,select,summary){cursor:pointer}
.ex-agent-sequence button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-sequence button:hover,.ex-agent-sequence button[aria-pressed=true]{background:#8883}
.ex-agent-sequence button:disabled{opacity:.4;cursor:default}
.ex-agent-sequence .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-sequence .primary:hover{opacity:.84}
.ex-agent-sequence .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-sequence .r+.r{margin-top:9px}
.ex-agent-sequence .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-sequence .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-sequence .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-sequence .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-sequence .tabs button[aria-pressed=true],.ex-agent-sequence .tabs button:hover{color:inherit;background:#8883}
.ex-agent-sequence small,.ex-agent-sequence .quiet{color:var(--dim);font-weight:430}
.ex-agent-sequence small{font-size:11.5px}
.ex-agent-sequence .push{margin-left:auto}
.ex-agent-sequence .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-sequence hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-sequence progress{accent-color:var(--blue)}
.ex-agent-sequence :is(h2,h3,p){margin:0}
.ex-agent-sequence button svg{flex:none}
.ex-agent-sequence option{background:var(--plate)}
@container(max-width:620px){.ex-agent-sequence .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-sequence .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-sequence *{animation:none!important;transition:none!important}}
.ex-agent-sequence .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-sequence .line+.line{border-top:1px solid var(--line)}.ex-agent-sequence button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-sequence .strip{overflow:auto}.ex-agent-sequence .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-sequence .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-sequence .span{height:30px;display:flex;align-items:center}.ex-agent-sequence .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Fix the checkout crash</b>
          <small className="push">3 working · 8 messages</small>
        </Row>
        <hr />
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {agents.map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = [0, 17, 17, 17, 50, 33, 50, 65][i],
                width = [17, 36, 17, 34, 18, 34, 20, 30][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div key={s} className="span" style={{}}>
                  <small>0:0{i}</small>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: start + '%',
                        width: width + '%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {s} →
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {at >= 0 && (
          <Tag>
            {runs[at]} · {agents[at % 6]} · {at === 8 ? 'Failed' : 'Complete'}
          </Tag>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
