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
    name: 'Planning',
    model: '2 visits · 2s',
    description: '',
    status: '',
    x: 14,
    y: 23,
    width: 21,
    info: 'Transitions to Calling tool',
  },
  {
    name: 'Calling tool',
    model: 'Not reached',
    description: '',
    status: '',
    x: 38,
    y: 23,
    width: 21,
    info: 'Transitions to Reading results',
  },
  {
    name: 'Reading results',
    model: 'Not reached',
    description: '',
    status: '',
    x: 62,
    y: 23,
    width: 21,
    info: 'Transitions to Writing answer',
  },
  {
    name: 'Writing answer',
    model: 'Not reached',
    description: '',
    status: '',
    x: 86,
    y: 23,
    width: 21,
    info: 'Transitions to Done',
  },
  {
    name: 'Recalling memory',
    model: '1 visit · 3s',
    description: '',
    status: '',
    x: 14,
    y: 54,
    width: 21,
    info: 'Transitions to Planning',
  },
  {
    name: 'Waiting for you',
    model: 'Not reached',
    description: '',
    status: '',
    x: 38,
    y: 54,
    width: 21,
    info: 'Transitions to Calling tool',
  },
  {
    name: 'Running tests',
    model: 'Not reached',
    description: '',
    status: '',
    x: 62,
    y: 54,
    width: 21,
    info: 'Transitions to Fixing error',
  },
  {
    name: 'Done',
    model: 'Not reached',
    description: '',
    status: '',
    x: 86,
    y: 54,
    width: 21,
    info: 'Transitions to end',
  },
  {
    name: 'Delegating',
    model: 'Not reached',
    description: '',
    status: '',
    x: 38,
    y: 85,
    width: 21,
    info: 'Transitions to Calling tool',
  },
  {
    name: 'Fixing error',
    model: 'Not reached',
    description: '',
    status: '',
    x: 62,
    y: 85,
    width: 21,
    info: 'Transitions to Running tests',
  },
]
const links = [
  [0, 1],
  [0, 4],
  [1, 2],
  [1, 5],
  [1, 8],
  [2, 3],
  [2, 6],
  [3, 7],
  [6, 9],
  [8, 9],
]

export default function AgentStateMachine() {
  const [selected, select] = useState(-1)
  const [active, move] = useState(0)
  return (
    <div className="local-agent-state-machine">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <Dot /> Atlas <small>Claude Opus 5.5</small>
          <button
            type="button"
            className="end"
            onClick={() => move([1, 2, 3, 7, 0, 1, 9, 0, 1, 6][active])}
          >
            <Badge color="#88bcff">
              {active === 7 ? 'Restart' : 'Running · ' + rows[active].name} →
            </Badge>
          </button>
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
                background: i === active ? '#253146' : '#29292c',
                borderColor: i === active ? colors[0] : undefined,
              }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                <Dot i={i} />
                <b>{name}</b>
              </div>
              <small>{active === i ? 'Active' : model}</small>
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
const styles = /* css */ \`.local-agent-state-machine {
  width: 100%;
  max-width: 628px;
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
    height: 29em;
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
      height: 33.349999999999994em;
    }
  }
  .node {
    padding: 1.1em 0.55em;
  }
  .node small {
    padding-left: 2em;
  }
  .edges path {
    stroke: #65656b;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Sparkles, Play, Pause, Check, ArrowUp } from 'lucide-react'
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
const rows = [
  ['Read schema and 14 migrations', '1.4s'],
  ['Plan the split into accounts and profiles', '4.7s'],
  ['Write migration 0142 for Postgres 16', '0.6s'],
  ['Dry run on staging', ''],
  ['Open a pull request for review', ''],
]

export default function AgentSteering() {
  const [paused, pause] = useState(false)
  const [draft, write] = useState('')
  const [notes, setNotes] = useState([
    'Use Postgres 16 syntax – prod isn’t on 17 yet',
  ])
  return (
    <div className="local-agent-steering">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <Sparkles size="1.1em" color="#73bcff" />
          <div className="fill">
            <b>Migrate users table</b>
            <br />
            <small>Opus 5.5 · Step 3 of 5</small>
          </div>
          <Dot />
          {paused ? 'Paused' : 'Running'} · 2m 11s{' '}
          <button
            type="button"
            aria-label={paused ? 'Resume' : 'Pause'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size="1em" /> : <Pause size="1em" />}
          </button>
        </div>
        <div className="rail foot">
          {rows.map(([label, time], i) => (
            <div key={label}>
              <div className="line item">
                <span className={'point ' + (i >= 2 ? 'pending' : '')}>
                  {i < 2 && <Check size="1em" />}
                </span>
                <span className={i > 2 ? 'fade' : ''}>{label}</span>
                <small className="end">{time}</small>
              </div>
              {i === 2 &&
                notes.map((note, j) => (
                  <div className="panel line" key={j}>
                    ↳ {note}
                    <small className="end blue">
                      {paused ? 'Queued' : '✓ Picked up'}
                    </small>
                  </div>
                ))}
            </div>
          ))}
        </div>
        <form
          className="line foot"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) {
              setNotes([...notes, draft])
              write('')
            }
          }}
        >
          <input
            className="fill"
            placeholder="Steer the agent…"
            aria-label="Instruction"
            value={draft}
            onChange={(e) => write(e.target.value)}
          />
          <button
            type="button"
            data-submit
            aria-label="Send instruction"
            className="chip"
            disabled={!draft.trim()}
          >
            <ArrowUp size="1.2em" />
          </button>
        </form>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-steering { width:100%; max-width:434px; margin:auto; container-type:inline-size; font:500 12px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(12px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail:before{top:2em}.rail .panel{margin-left:2em;font-size:.93em} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Timer } from 'lucide-react'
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
  ['Working', '24h 28m', '54'],
  ['Tool calls', '6h 12m', '14'],
  ['Waiting on you', '10h 41m', '24'],
  ['Idle', '3h 39m', '8'],
]

export default function AgentTimeSplit() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-time-split">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <Timer size="1.2em" color="#c082ff" />
          <b>Support agent this week</b>
          <button
            type="button"
            className="chip end"
            onClick={() => select(selected < 0 ? 0 : -1)}
          >
            Open →
          </button>
        </div>
        <div className="panel">
          <div className="line wrap">
            <b style={{ fontSize: '1.4em' }}>45h 00m</b>
            <span className="fill" />
            {rows.map(([s], i) => (
              <button type="button" key={s} onClick={() => select(i)}>
                <Dot i={i} /> <small>{s}</small>
              </button>
            ))}
          </div>
          <div className="ticks">
            {Array.from({ length: 60 }, (_, i) => (
              <i
                key={i}
                style={{
                  background: colors[i < 32 ? 0 : i < 41 ? 1 : i < 55 ? 2 : 3],
                }}
              />
            ))}
          </div>
          <div className="cols" style={{ '--columns': 4 }}>
            {rows.map(([s, time, p], i) => (
              <button
                type="button"
                style={{
                  borderLeft: '2px solid ' + colors[i],
                  paddingLeft: '.6em',
                }}
                key={s}
                onClick={() => select(i)}
              >
                <b>{time}</b>
                <br />
                <small>{p}%</small>
              </button>
            ))}
          </div>
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {rows[selected][0]} · {rows[selected][1]} of 45 hours (
            {rows[selected][2]}%)
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-time-split {
  width: 100%;
  max-width: 555px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.4 "Inter Variable",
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
      font-size: min(15px, 4cqw);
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
    background: #252527;
  }
  .panel {
    background: #1d1d1f;
  }
  .ticks {
    display: flex;
    gap: 2px;
    margin: 1.4em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.55em;
    border-radius: 2px;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React,{useState} from 'react'
import {Activity, ArrowRight} from 'lucide-react'

const lanes=[
 ['Lead','#64c6ff',0,7,'Plan','Locate the checkout entry point.'],
 ['Coder','#48dbaf',7,19,'Patch','Apply tax after the discount.'],
 ['Tester','#ffc266',19,26,'Tests','Run 28 cart tests and verify rounding.'],
 ['Review','#f48caa',26,33,'Diff','Check the change against the brief.'],
 ['Docs','#b49afa',33,40,'Notes','Update the checkout release notes.']
]
export default function AgentTiming(){
 const [selected,select]=useState(1)
 const [name,color,start,end,,note]=lanes[selected]
 return <section className="timing-trace">
 <style>{css}</style>
 <div className="timing-wrap">
 <header><Activity size={18} color="#64c6ff"/>Fix the cart total <small>5 agents · 40s</small></header>
 <div className="timing-axis">{[0,10,20,30,40].map(t=><span key={t}>{t}s</span>)}</div>
 <div className="timing-lanes">
 {lanes.map(([who,tint,from,to,task],i)=><button type="button" key={who} aria-pressed={i===selected} onClick={()=>select(i)} style={{'--signal':tint}}>
 <b>{who}</b>
 <span className="signal">
 <span className="pulse" style={{left:from*2.5+'%',width:(to-from)*2.5+'%'}}><span>{task}</span></span>
 </span>
 <small>{to-from}s</small></button>)}
 </div>
 <footer aria-live="polite"><div style={{color}}>{name} <span>{start}s <ArrowRight size={13}/> {end}s</span></div>{note}</footer>
 </div></section>
}
const css=\`
.timing-trace{width:min(100%,660px);font:500 13px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#f0f3f7;container-type:inline-size;text-align:left}
.timing-trace *{box-sizing:border-box}
.timing-wrap{--label:82px;--duration:42px;border:1px solid #303640;border-radius:17px;background:#171b22;padding:clamp(12px,3.5cqw,22px)}
.timing-trace header,.timing-trace footer div,.timing-trace footer span{display:flex;align-items:center;gap:8px;font-weight:650}
.timing-trace header small,.timing-trace footer span{margin-left:auto}
.timing-trace small,.timing-axis,.timing-trace footer span{font-size:12px;font-weight:450;color:#aab5c4}
.timing-axis{display:flex;justify-content:space-between;margin:20px var(--duration) 6px var(--label);font-size:11px}
.timing-lanes button{background:none;color:inherit;border:0;border-radius:7px;padding:0;text-align:left;width:100%;font:inherit;cursor:pointer;display:grid;grid-template-columns:var(--label) 1fr var(--duration);align-items:center}
.timing-lanes button:is(:hover,[aria-pressed=true]){background:#ffffff08}
.timing-lanes small{text-align:right}
.timing-lanes b{font-weight:530;display:flex;align-items:center;gap:6px}
.timing-lanes b:before{content:'';background:var(--signal);border-radius:50%;width:7px;height:7px}
.timing-lanes .signal{position:relative;height:49px;background:linear-gradient(#343e48,#343e48) 0 35px/100% 1px no-repeat,repeating-linear-gradient(90deg,#ffffff12 0 1px,transparent 1px 25%);border-right:1px solid #ffffff12}
.timing-lanes .pulse{position:absolute;display:grid;place-items:center;top:9px;height:27px;color:var(--signal);background:color-mix(in srgb,currentColor 16%,#171b22);border:2px solid;border-bottom:0;border-radius:5px 5px 0 0;font-size:11px}
.timing-lanes button[aria-pressed=true] .pulse{background:color-mix(in srgb,currentColor 30%,#171b22)}
.timing-lanes button:not(:last-child) .pulse:after{content:'';height:22px;border-right:1px dashed currentColor;position:absolute;top:100%;right:-2px;opacity:.8}
.timing-trace footer{background:#242a33;border-radius:10px;margin-top:14px;padding:12px 14px;color:#bec7d5}
.timing-trace footer div{margin-bottom:4px}
@container(max-width:425px){.timing-wrap{--label:61px;--duration:28px;font-size:11px}.timing-trace small{font-size:10px}.timing-lanes .pulse span{display:none}.timing-trace header{flex-wrap:wrap}}
\``},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Check, FileText } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
const rows = [
  ['Read the bug report', '8s', 'Reviewed the issue and stack trace'],
  ['Reproduce the crash', '34s', 'Confirmed on an empty cart'],
  ['Patch the checkout form', '24s', 'Found the empty-cart case'],
  ['Write the release note', '', 'Document the empty cart guard'],
  ['Open a pull request', '', 'Request review from the checkout team'],
]

export default function AgentTrail() {
  const [selected, select] = useState(2)
  const [approved, approve] = useState(false)
  return (
    <div className="local-agent-trail">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Fix the checkout crash</b>
          <span className="end chip">✳ Claude Code</span>
          <span className="fade">{approved ? 5 : 2}/5</span>
        </div>
        <div className="rail">
          {rows.map(([label, time, detail], i) => (
            <div key={label}>
              <button
                type="button"
                className={'line item ' + (selected !== i ? 'fade' : '')}
                onClick={() => select(selected === i ? -1 : i)}
              >
                <span
                  className={'point ' + (i >= 2 && !approved ? 'pending' : '')}
                >
                  {(i < 2 || approved) && <Check size="1em" />}
                </span>
                <FileText size=".9em" />
                <span className="fill">{label}</span>
                {i === 2 && !approved && (
                  <small className="blue">Editing</small>
                )}
                {i === 4 && !approved && (
                  <Badge color="#ffb347">Approval</Badge>
                )}
                <small>{time}</small>
              </button>
              {selected === i && (
                <div className="sub">
                  {detail}
                  {i === 2 && (
                    <>
                      <small className="end"> cart.ts:142</small>
                      <div>
                        Added a guard and 2 tests <small>+18 −3</small>
                      </div>
                    </>
                  )}
                  {i === 4 && (
                    <button
                      type="button"
                      className="chip"
                      onClick={() => approve(!approved)}
                    >
                      {approved ? 'Reset' : 'Approve'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-trail { width:100%; max-width:474px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.3em;padding-left:1.3em;line-height:2;color:var(--gray);font-size:.9em;border-left:1px solid var(--line)} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    y: 13,
    width: 31,
    info: '$1.16 · 48s · 3 subagents',
  },
  {
    name: 'Researcher',
    model: 'Sonnet 5.5',
    description: 'Compare the pricing of five competitors',
    status: 'Running',
    x: 16,
    y: 45,
    width: 31,
    info: '$0.21 · 42s · 2 subagents',
  },
  {
    name: 'Writer',
    model: 'Sonnet 5.5',
    description: 'Write the copy for the three plans',
    status: 'Needs you',
    x: 50,
    y: 45,
    width: 31,
    info: 'Confirm the annual discount',
  },
  {
    name: 'Coder',
    model: 'GPT-5',
    description: 'Build the page and wire up checkout',
    status: 'Running',
    x: 84,
    y: 45,
    width: 31,
    info: '$0.23 · 32s · 1 subagent',
  },
  {
    name: 'Scraper',
    model: 'Gemini Flash',
    description: 'Read Linear, Notion and three more',
    status: '',
    x: 20,
    y: 70,
    width: 30,
    info: '$0.03 · 22s',
  },
  {
    name: 'Analyst',
    model: 'Sonnet 5.5',
    description: 'Summarize reviews that mention price',
    status: 'Done',
    x: 20,
    y: 92,
    width: 30,
    info: '$0.08 · 21s',
  },
  {
    name: 'Tester',
    model: 'GPT-5 mini',
    description: 'Write and run the checkout tests',
    status: 'Running',
    x: 84,
    y: 70,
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
const styles = /* css */ \`.local-agent-tree {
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
    height: 38em;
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
}
\`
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
    name: 'Ryan Brooks',
    model: '',
    description:
      'Find 30 minutes with Marc next week and send him the Q4 budget before we meet.',
    status: '',
    x: 13,
    y: 24,
    width: 26,
    info: 'Request received at 10:04 AM',
  },
  {
    name: 'Assistant',
    model: 'Works in your Google account',
    description:
      'Booking Tue 10:30 – 11:00\\nChecking Marc’s calendar\\nReading budget-q4.xlsx',
    status: 'Working',
    x: 49,
    y: 24,
    width: 38,
    info: 'Calendar is free from 10:30 AM to 11 AM',
  },
  {
    name: 'Uploaded files',
    model: '3 files',
    description:
      'budget-q4.xlsx　48 KB\\nkickoff-brief.docx　8 pages\\nvendor-contract.pdf　12 pages',
    status: '',
    x: 86,
    y: 24,
    width: 28,
    info: 'Matched Q4 budget in the uploaded files',
  },
  {
    name: 'Gmail',
    model: 'Read · send',
    description: 'Sent the weekly digest',
    status: 'Ready',
    x: 16,
    y: 81,
    width: 32,
    info: 'Last sent 2 hours ago',
  },
  {
    name: 'Google Calendar',
    model: 'Read · book',
    description: 'Booking Tue 10:30 – 11:00',
    status: 'Calling',
    x: 50,
    y: 81,
    width: 31,
    info: 'Checking both calendars for conflicts',
  },
  {
    name: 'Google Drive',
    model: 'Read · share',
    description: 'Found the Q3 report',
    status: 'Ready',
    x: 84,
    y: 81,
    width: 32,
    info: 'Last used Monday',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
]

export default function AgentWorkbench() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-workbench">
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
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-workbench {
  width: 100%;
  max-width: 678px;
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
    height: 22em;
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
      height: 25.299999999999997em;
    }
  }
  .node .desc {
    line-height: 1.6;
  }
  .node:first-of-type .desc {
    background: #2a2a2e;
    padding: 0.45em;
    border-radius: 0.45em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Mail } from 'lucide-react'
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

export default function ApprovalCard() {
  const [always, setAlways] = useState(false)
  const [decision, decide] = useState('')
  return (
    <div className="local-approval-card">
      <style>{styles}</style>
      <div className="surface">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (!decision && e.key === 'Escape') decide('Denied')
            if (!decision && e.ctrlKey && e.key === 'Enter') decide('Approved')
          }}
        >
          <div className="line wrap">
            <Mail className="panel" size="2.6em" />
            <div className="fill">
              <b>Send campaign email</b>
              <div className="fade">October product update · Newsletter</div>
            </div>
            <Badge color="#ffcd43">Medium risk</Badge>
          </div>
          <div className="foot line wrap">
            <div style={{ paddingLeft: '.45em' }}>
              {['M', 'J', 'S', 'A'].map((s, i) => (
                <span
                  className="avatar"
                  key={s}
                  style={{ background: colors[[1, 0, 3, 5][i]] + '55' }}
                >
                  {s}
                </span>
              ))}
            </div>
            Mia, Jonas, Sara, Alex <span className="fade">+38 more</span>
          </div>
          <div className="fields">
            <span className="fade">Subject</span>What’s new in October
            <span className="fade">Send</span>Today, 9:00 AM
          </div>
          {decision ? (
            <Detail close={() => decide('')}>
              {decision}{' '}
              {always && decision === 'Approved' ? '· Always allow' : ''}
            </Detail>
          ) : (
            <div className="foot line wrap">
              <label className="line fade">
                <input
                  type="checkbox"
                  checked={always}
                  onChange={(e) => setAlways(e.target.checked)}
                />
                Always allow this action
              </label>
              <button
                type="button"
                className="end"
                onClick={() => decide('Denied')}
              >
                Deny <kbd>Esc</kbd>
              </button>
              <button
                type="button"
                className="cta"
                onClick={() => decide('Approved')}
              >
                Approve <kbd>Ctrl ↵</kbd>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-approval-card {
  width: 100%;
  max-width: 578px;
  margin: auto;
  container-type: inline-size;
  font:
    500 17px/1.4 "Inter Variable",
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
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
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
  @container (max-width:440px) {
    .surface {
      font-size: min(17px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .avatar {
    display: inline-grid;
    place-items: center;
    margin-left: -0.45em;
    width: 2.2em;
    height: 2.2em;
    border-radius: 50%;
    font-size: 0.83em;
    border: 2px solid #1d1d20;
  }
  .surface {
    background: #19191b;
  }
  .fields {
    display: grid;
    grid-template-columns: 4.5em 1fr;
    gap: 0.55em;
    margin: 1.15em 0;
  }
  .cta kbd {
    background: #0001;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
