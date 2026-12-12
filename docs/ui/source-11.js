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
    y: 47,
    width: 29,
    info: 'Confirmed empty cart triggers the crash',
  },
  {
    name: 'Coder',
    model: 'Claude Sonnet',
    description: 'Writing 2 tests',
    status: 'Working',
    x: 50,
    y: 47,
    width: 29,
    info: 'Received the empty cart fix from Lead',
  },
  {
    name: 'Reviewer',
    model: 'Claude Opus',
    description: 'Waiting for work',
    status: 'Idle',
    x: 83,
    y: 47,
    width: 29,
    info: 'Waiting for a patch from Coder',
  },
  {
    name: 'Web search',
    model: '',
    description: 'Found 3 matches',
    status: 'Done',
    x: 19,
    y: 75,
    width: 28,
    info: 'Three related issues in the tracker',
  },
  {
    name: 'Linter',
    model: '',
    description: 'Linting 3 files',
    status: '',
    x: 52,
    y: 75,
    width: 28,
    info: 'No errors in checkout.ts',
  },
  {
    name: 'Docs writer',
    model: '',
    description: 'Idle',
    status: '',
    x: 84,
    y: 75,
    width: 27,
    info: 'Watching for approval from Reviewer',
  },
  {
    name: 'Test runner',
    model: '',
    description: 'Waiting for build',
    status: '',
    x: 52,
    y: 95,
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
const styles = /* css */ \`.local-agent-crew {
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
    height: 36em;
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
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Check } from 'lucide-react'
const marks = {
  'anthropic-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20176%22%3E%3Cpath%20fill%3D%22%23181818%22%20d%3D%22m147.487%200l70.081%20175.78H256L185.919%200zM66.183%20106.221l23.98-61.774l23.98%2061.774zM70.07%200L0%20175.78h39.18l14.33-36.914h73.308l14.328%2036.914h39.179L110.255%200z%22%2F%3E%3C%2Fsvg%3E',
  'google-gmail':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20204%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGHzDbHcwG%22%20x1%3D%22165%22%20x2%3D%22165%22%20y1%3D%2244%22%20y2%3D%22166%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%2360d673%22%2F%3E%3Cstop%20offset%3D%22.17%22%20stop-color%3D%22%2342c868%22%2F%3E%3Cstop%20offset%3D%22.39%22%20stop-color%3D%22%230ebc5f%22%2F%3E%3Cstop%20offset%3D%22.62%22%20stop-color%3D%22%2300a9bb%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%233c90ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVG41ATXboZ%22%20x1%3D%228%22%20x2%3D%22184%22%20y1%3D%2246.13%22%20y2%3D%2246.13%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%22.08%22%20stop-color%3D%22%23ff63a0%22%2F%3E%3Cstop%20offset%3D%22.3%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.65%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fc5c30%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%23feb10c%22%2F%3E%3Cstop%20offset%3D%22.91%22%20stop-color%3D%22%23fec700%22%2F%3E%3Cstop%20offset%3D%22.96%22%20stop-color%3D%22%23ffdb0f%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGHzDbHcwG)%22%20d%3D%22M146%2044h38v110c0%206.627-5.373%2012-12%2012h-20a6%206%200%200%201-6-6z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3Cpath%20fill%3D%22%23fc413d%22%20d%3D%22M55.273%2026.182H0v160c0%209.638%207.816%2017.454%2017.455%2017.454h29.09a8.727%208.727%200%200%200%208.728-8.728z%22%2F%3E%3Cpath%20fill%3D%22url(%23SVG41ATXboZ)%22%20d%3D%22M39.226%2030.456c-8.033-6.752-20.018-5.714-26.77%202.319c-6.752%208.032-5.714%2020.017%202.319%2026.77l76.078%2063.949a8%208%200%200%200%2010.295%200l76.078-63.95c8.032-6.752%209.07-18.737%202.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96%2078.18z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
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
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
export default function AgentCursors({ onAction }) {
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
  const [accepted, accept] = useState(false)
  const [tab, T] = useState(0)
  return (
    <div className="ex-agent-cursors" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-cursors{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-cursors *{box-sizing:border-box;min-width:0}
.ex-agent-cursors :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-cursors :is(button,select,summary){cursor:pointer}
.ex-agent-cursors button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-cursors button:hover,.ex-agent-cursors button[aria-pressed=true]{background:#8883}
.ex-agent-cursors button:disabled{opacity:.4;cursor:default}
.ex-agent-cursors .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-cursors .primary:hover{opacity:.84}
.ex-agent-cursors .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-cursors .r+.r{margin-top:9px}
.ex-agent-cursors .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-cursors .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-cursors .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-cursors .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-cursors .tabs button[aria-pressed=true],.ex-agent-cursors .tabs button:hover{color:inherit;background:#8883}
.ex-agent-cursors small,.ex-agent-cursors .quiet{color:var(--dim);font-weight:430}
.ex-agent-cursors small{font-size:11.5px}
.ex-agent-cursors .push{margin-left:auto}
.ex-agent-cursors .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-cursors hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-cursors progress{accent-color:var(--blue)}
.ex-agent-cursors :is(h2,h3,p){margin:0}
.ex-agent-cursors button svg{flex:none}
.ex-agent-cursors option{background:var(--plate)}
@container(max-width:620px){.ex-agent-cursors .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-cursors .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-cursors *{animation:none!important;transition:none!important}}
.ex-agent-cursors .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-cursors .line+.line{border-top:1px solid var(--line)}.ex-agent-cursors button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-cursors .strip{overflow:auto}.ex-agent-cursors .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-cursors article{padding:20px 12px 0 28px}.ex-agent-cursors article>*{margin-bottom:16px;position:relative}.ex-agent-cursors i{position:absolute;left:-27px;background:white;padding:3px;border-radius:50%;display:flex;animation:agent-cursors-cursor 4s ease infinite alternate}.ex-agent-cursors pre{padding:15px;background:#8881}.ex-agent-cursors mark{background:#8884;color:inherit;border-right:2px solid}@keyframes agent-cursors-cursor{to{transform:translateY(23px)}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Product / Launches</b>
          <span className="push" />
          <small>{accepted ? 0 : 2} suggestions</small>
          <button className="primary" onClick={() => accept(!accepted)}>
            {accepted ? 'Undo' : 'Accept all'}
          </button>
        </Row>
        <hr />
        <Tabs names="Doc|Table" value={tab} set={T} />
        {tab ? (
          <>
            {['Headline · plan', 'Rollout · Nov 16'].map((s) => (
              <div className="line" key={s}>
                <Check size={15} />
                {s}
                <small className="push">
                  {accepted ? 'Approved' : 'Pending'}
                </small>
              </div>
            ))}
          </>
        ) : (
          <article>
            <h2>
              Pulse 2.0 – launch {!accepted && <s>brief</s>} <mark>plan</mark>
            </h2>
            <p>
              <i>{logo('anthropic-icon')}</i>Teams lose 38% of their week to
              status updates. Pulse turns that work into a short daily brief, so
              nobody has to be the one.
            </p>
            <Grid>
              <div
                style={{
                  borderRadius: 8,
                  background: 'linear-gradient(120deg,#7773,#aaa4)',
                }}
              />
              <p>
                The brief itself is one calm screen a team lead reads on Monday
                morning. Short, current and written from the work.
              </p>
            </Grid>
            <h3>Rollout</h3>
            <pre>
              <i>{logo('google-gmail')}</i>const rollout = &#123;
              <br /> waitlist: "Nov 2",
              <br /> everyone: {!accepted && <s>Nov 30</s>} <mark>Nov 16</mark>
              <br />
              &#125;
            </pre>
          </article>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, LayoutGrid, List, Folder, FolderOpen } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentFinder({ onAction }) {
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
  const [q, Q] = useState(''),
    [list, L] = useState(false)
  const names = [
    'Planner',
    'Coder',
    'Writer',
    'Reviewer',
    'Release',
    'Support Agent',
  ]
  return (
    <div className="ex-agent-finder" style={{ width: '100%', maxWidth: 810 }}>
      <style>{\`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-finder *{box-sizing:border-box;min-width:0}
.ex-agent-finder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-finder :is(button,select,summary){cursor:pointer}
.ex-agent-finder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-finder button:hover,.ex-agent-finder button[aria-pressed=true]{background:#8883}
.ex-agent-finder button:disabled{opacity:.4;cursor:default}
.ex-agent-finder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-finder .primary:hover{opacity:.84}
.ex-agent-finder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-finder .r+.r{margin-top:9px}
.ex-agent-finder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-finder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-finder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-finder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-finder .tabs button[aria-pressed=true],.ex-agent-finder .tabs button:hover{color:inherit;background:#8883}
.ex-agent-finder small,.ex-agent-finder .quiet{color:var(--dim);font-weight:430}
.ex-agent-finder small{font-size:11.5px}
.ex-agent-finder .push{margin-left:auto}
.ex-agent-finder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-finder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-finder progress{accent-color:var(--blue)}
.ex-agent-finder :is(h2,h3,p){margin:0}
.ex-agent-finder button svg{flex:none}
.ex-agent-finder option{background:var(--plate)}
@container(max-width:620px){.ex-agent-finder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-finder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-finder *{animation:none!important;transition:none!important}}
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Launch v2.4</b>
          <span className="push" />
          <button aria-label="View" onClick={() => L(!list)}>
            {list ? <LayoutGrid size={14} /> : <List size={14} />}
          </button>
          <input
            style={{ width: 120 }}
            placeholder="Search"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <hr />
        <div className="folders">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: list
                ? '1fr'
                : 'repeat(auto-fit,minmax(85px,1fr))',
              alignContent: 'start',
            }}
          >
            {names.map(
              (s, i) =>
                s.toLowerCase().includes(q.toLowerCase()) && (
                  <button
                    style={{
                      flexDirection: list ? 'row' : 'column',
                      border: 0,
                      background: at === i ? '#4395f533' : 'transparent',
                    }}
                    key={s}
                    onClick={() => pick(i)}
                  >
                    <Folder
                      fill="#56b6f7"
                      stroke="#5fbcff"
                      size={list ? 22 : 44}
                    />
                    {s}
                  </button>
                ),
            )}
          </div>
          <div
            style={{
              textAlign: 'center',
              padding: 16,
              background: 'var(--wash)',
            }}
          >
            <FolderOpen fill="#56b6f7" color="#56b6f7" size={55} />
            <h3>{names[at] || 'Launch v2.4'}</h3>
            <small>Running for 1 h 48 min</small>
            <hr />
            {['Agents', 'Tool calls', 'Failed calls', 'Tokens'].map((s, i) => (
              <Row key={s}>
                <small>{s}</small>
                <b className="push">
                  {
                    [
                      at < 0 ? 15 : 1,
                      15 + (at + 1) * 4,
                      1,
                      279224 - 32000 * (at + 1),
                    ][i]
                  }
                </b>
              </Row>
            ))}
          </div>
        </div>
        <hr />
        <small>Launch v2.4 / {names[at] || '6 items'}</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Meter({ v, color = '#46aaff' }) {
  return (
    <div
      style={{
        height: 5,
        borderRadius: 10,
        background: '#8883',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: color,
          width: v + '%',
          height: '100%',
          transition: 'width .3s',
        }}
      />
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
export default function AgentFindings({ onAction }) {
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
  const people = ['Auditor', 'Fuzzer', 'Prover', 'Gas review']
  const findings = [
    'totalSupply can differ from the sum of balances',
    'Owner can mint without a cap',
    'Loop reads storage on every pass',
    'Return value of transfer not checked',
  ]
  return (
    <div className="ex-agent-findings" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-findings *{box-sizing:border-box;min-width:0}
.ex-agent-findings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-findings :is(button,select,summary){cursor:pointer}
.ex-agent-findings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-findings button:hover,.ex-agent-findings button[aria-pressed=true]{background:#8883}
.ex-agent-findings button:disabled{opacity:.4;cursor:default}
.ex-agent-findings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-findings .primary:hover{opacity:.84}
.ex-agent-findings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-findings .r+.r{margin-top:9px}
.ex-agent-findings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-findings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-findings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-findings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-findings .tabs button[aria-pressed=true],.ex-agent-findings .tabs button:hover{color:inherit;background:#8883}
.ex-agent-findings small,.ex-agent-findings .quiet{color:var(--dim);font-weight:430}
.ex-agent-findings small{font-size:11.5px}
.ex-agent-findings .push{margin-left:auto}
.ex-agent-findings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-findings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-findings progress{accent-color:var(--blue)}
.ex-agent-findings :is(h2,h3,p){margin:0}
.ex-agent-findings button svg{flex:none}
.ex-agent-findings option{background:var(--plate)}
@container(max-width:620px){.ex-agent-findings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-findings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-findings *{animation:none!important;transition:none!important}}
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Verification</b>
          <small>32 of 64 checks</small>
          <span className="push" />
          <Tag color="#fa8061">2 critical</Tag>
          <Tag color="#faa527">2 warnings</Tag>
        </Row>
        <hr />
        {people.map((s, i) => (
          <button
            className="line"
            key={s}
            aria-pressed={at === i}
            onClick={() => pick(i)}
          >
            <Sparkle size={15} color={colors[i]} />
            <span>
              {s}
              <br />
              <small>
                {
                  [
                    'Checking access control on mint',
                    'Shrinking a failing case',
                    'Checking balance conservation',
                    'Checking loop costs',
                  ][i]
                }
              </small>
            </span>
            <div className="push" style={{ width: '24%' }}>
              <Meter v={[46, 50, 42, 70][i]} />
            </div>
            <small>{['11/24', '9/18', '5/12', '7/10'][i]}</small>
          </button>
        ))}
        <hr />
        <small>LATEST FINDINGS</small>
        {findings.map(
          (s, i) =>
            (at < 0 || [2, 0, 3, 1][i] === at) && (
              <details key={s}>
                <summary style={{ padding: '10px 0' }}>
                  <Tag color={colors[(i % 2) + 2]}>{i % 2 ? '!' : '×'}</Tag> {s}
                </summary>
                <small>
                  {people[[2, 0, 3, 1][i]]} · Token.sol · line {24 + i * 15}
                </small>
              </details>
            ),
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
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
export default function AgentFlameGraph({ onAction }) {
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
      'Orchestrator',
      'Planner',
      'Researcher',
      'Coder',
      'Docs',
      'Test runner',
      'Search',
      'Read',
      'Patch',
      'Repro',
      'Refactor',
      'Run tests',
      'Review',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-agent-flame-graph"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{\`.ex-agent-flame-graph{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-flame-graph *{box-sizing:border-box;min-width:0}
.ex-agent-flame-graph :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-flame-graph :is(button,select,summary){cursor:pointer}
.ex-agent-flame-graph button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-flame-graph button:hover,.ex-agent-flame-graph button[aria-pressed=true]{background:#8883}
.ex-agent-flame-graph button:disabled{opacity:.4;cursor:default}
.ex-agent-flame-graph .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-flame-graph .primary:hover{opacity:.84}
.ex-agent-flame-graph .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-flame-graph .r+.r{margin-top:9px}
.ex-agent-flame-graph .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-flame-graph .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-flame-graph .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-flame-graph .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-flame-graph .tabs button[aria-pressed=true],.ex-agent-flame-graph .tabs button:hover{color:inherit;background:#8883}
.ex-agent-flame-graph small,.ex-agent-flame-graph .quiet{color:var(--dim);font-weight:430}
.ex-agent-flame-graph small{font-size:11.5px}
.ex-agent-flame-graph .push{margin-left:auto}
.ex-agent-flame-graph .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-flame-graph hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-flame-graph progress{accent-color:var(--blue)}
.ex-agent-flame-graph :is(h2,h3,p){margin:0}
.ex-agent-flame-graph button svg{flex:none}
.ex-agent-flame-graph option{background:var(--plate)}
@container(max-width:620px){.ex-agent-flame-graph .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-flame-graph .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-flame-graph *{animation:none!important;transition:none!important}}
.ex-agent-flame-graph .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-flame-graph .line+.line{border-top:1px solid var(--line)}.ex-agent-flame-graph button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-flame-graph .strip{overflow:auto}.ex-agent-flame-graph .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-flame-graph .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-flame-graph .span{height:30px;display:flex;align-items:center}.ex-agent-flame-graph .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Ship v2.4</b>
          <span className="push" />
          <Tabs names="Time|Tokens|Cost" value={mode} set={M} />
        </Row>
        <hr />
        <Row>
          <small>
            {at < 0 ? 'Run · select a span' : runs[at] + ' · ' + (5 + at) + 's'}
          </small>
          <input
            type="search"
            className="push"
            placeholder="Filter calls"
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {['0s', '15s', '30s', '45s', '1m', '1m 15s'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = [0, 1, 20, 46, 31, 67, 3, 20, 48, 74, 80, 87, 91][
                  i
                ],
                width = [100, 18, 25, 54, 13, 32, 12, 10, 16, 24, 16, 12, 6][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div
                  key={s}
                  className="span"
                  style={{
                    position: 'absolute',
                    left: start + '%',
                    width: width + '%',
                    top: 40 + [0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 4, 5, 6][i] * 28,
                  }}
                >
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: 0,
                        width: '100%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {s}{' '}
                      {mode === 2
                        ? '$' + (width * 0.01).toFixed(2)
                        : mode
                          ? width + 'k'
                          : width + 's'}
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle, Network } from 'lucide-react'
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
export default function AgentFleet({ onAction }) {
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
  const members = [
    'Launch lead',
    'Support lead',
    'Release manager',
    'Market analyst',
  ]
  return (
    <div className="ex-agent-fleet" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-fleet{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-fleet *{box-sizing:border-box;min-width:0}
.ex-agent-fleet :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-fleet :is(button,select,summary){cursor:pointer}
.ex-agent-fleet button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-fleet button:hover,.ex-agent-fleet button[aria-pressed=true]{background:#8883}
.ex-agent-fleet button:disabled{opacity:.4;cursor:default}
.ex-agent-fleet .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-fleet .primary:hover{opacity:.84}
.ex-agent-fleet .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-fleet .r+.r{margin-top:9px}
.ex-agent-fleet .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-fleet .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-fleet .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-fleet .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-fleet .tabs button[aria-pressed=true],.ex-agent-fleet .tabs button:hover{color:inherit;background:#8883}
.ex-agent-fleet small,.ex-agent-fleet .quiet{color:var(--dim);font-weight:430}
.ex-agent-fleet small{font-size:11.5px}
.ex-agent-fleet .push{margin-left:auto}
.ex-agent-fleet .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-fleet hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-fleet progress{accent-color:var(--blue)}
.ex-agent-fleet :is(h2,h3,p){margin:0}
.ex-agent-fleet button svg{flex:none}
.ex-agent-fleet option{background:var(--plate)}
@container(max-width:620px){.ex-agent-fleet .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-fleet .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-fleet *{animation:none!important;transition:none!important}}
.ex-agent-fleet .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-fleet .line+.line{border-top:1px solid var(--line)}.ex-agent-fleet button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-fleet .strip{overflow:auto}.ex-agent-fleet .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-fleet .fleet{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px}@container(max-width:535px){.ex-agent-fleet .fleet{display:block}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Fleet</b>
          <span className="push" />
          <small>4 agents / 14 sub-agents · 7 running</small>
          <b>$4.86</b>
        </Row>
        <hr />
        <div className="fleet">
          <div>
            {members.map((s, i) => (
              <button
                className="line"
                key={s}
                aria-pressed={at === i}
                onClick={() => pick(i)}
              >
                <div style={{ flex: 1 }}>
                  <Row>
                    <Sparkle color={colors[i]} size={15} />
                    {s}
                    <span className="push" />
                    <Tag color={i === 3 ? '#29ba79' : colors[0]}>
                      {i === 3 ? 'Done' : 'Running'}
                    </Tag>
                  </Row>
                  <p style={{ margin: '8px 0' }}>
                    {
                      [
                        'Launch the new pricing page by Friday',
                        'Answer 48 open tickets in the queue',
                        'Ship version 2.4 to the App Store',
                        'Write the weekly competitor report',
                      ][i]
                    }
                  </p>
                  <small>
                    {
                      ['1 needs you', '2/4 running', '1 failed', 'All 3 done'][
                        i
                      ]
                    }{' '}
                    · \${[2.16, 1.21, 0.62, 0.87][i]}
                  </small>
                </div>
              </button>
            ))}
          </div>
          <div>
            {at < 0 ? (
              <small>─</small>
            ) : (
              <div className="box">
                <b>{members[at]}</b>
                <hr />
                {[
                  ['Design', 'Copy', 'QA'],
                  ['Triage', 'Billing', 'Product', 'Help'],
                  ['Build', 'Sign', 'Review', 'Deploy'],
                  ['Search', 'Compare', 'Write'],
                ][at].map((s, i) => (
                  <div className="line" key={s}>
                    <Network size={15} />
                    {s}
                    <small className="push">
                      {at === 3 || i === 0 ? 'Complete' : 'In progress'}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
const styles = /* css */ \`.local-agent-graph {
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
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Researcher',
    model: 'Opus 5.5 · $1.33',
    description: 'Find the sources, pull the facts and decide the angle.',
    status: '',
    x: 16,
    y: 19,
    width: 32,
    info: '12 sources and 4 references',
  },
  {
    name: 'Writer',
    model: 'GPT-5 · $0.62',
    description: 'Turn the brief into a first draft in the team’s voice.',
    status: '',
    x: 50,
    y: 19,
    width: 32,
    info: 'Drafted 1,092 words',
  },
  {
    name: 'Reviewer',
    model: 'Gemini Pro',
    description: 'Checks every claim against its source before it ships.',
    status: 'Working',
    x: 84,
    y: 19,
    width: 32,
    info: 'Checking claims against 12 sources',
  },
  {
    name: 'Researcher → Writer',
    model: '4 handoffs',
    description:
      'Reply to churned team\\nHigh priority · 12 sources\\nSupport macro for refunds\\n50 examples · refund policy',
    status: '',
    x: 33,
    y: 72,
    width: 31,
    info: 'Sources attached to each brief',
  },
  {
    name: 'Writer → Reviewer',
    model: '4 handoffs',
    description:
      'Reply to churned team\\nDraft v1 · 1,092 words\\nSupport macro for refunds\\nMacro draft · warm tone',
    status: '',
    x: 67,
    y: 72,
    width: 31,
    info: 'Reviewer received the first draft',
  },
]
const links = [
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
]

export default function AgentHandoff() {
  const [selected, select] = useState(-1)
  const [sent, send] = useState(false)
  return (
    <div className="local-agent-handoff">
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
            {selected === 3 && (
              <button type="button" className="chip" onClick={() => send(true)}>
                {sent ? 'Sent' : 'Pass to reviewer'}
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-handoff {
  width: 100%;
  max-width: 738px;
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
  .blue {
    color: var(--blue);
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
    line-height: 1.9;
  }
  .node {
    background: #1b1b1e;
  }
  .node:nth-of-type(n + 4) .desc {
    padding: 0.7em;
    background: #242427;
  }
  .edges path {
    stroke: var(--blue);
  }
}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
