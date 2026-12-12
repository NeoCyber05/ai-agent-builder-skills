System.register([],(function(e,t){"use strict";return{execute:(function(){e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-running-now {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`

export default function RunningNow() {
  const [open, toggle] = useState(true),
    [statuses, set] = useState([1, 2, 1, 0, 1]),
    [review, show] = useState(false),
    [expanded, expand] = useState(false)
  return (
    <div className="demo-running-now">
      <style>{styles}</style>
      <div className="stack">
        <div className="panel row">
          <b>◩　Acme / Agents</b>
          <button
            className="end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            ◉ {statuses.filter((x) => x === 1).length} running　·　
            {statuses.includes(2) ? '1 needs you' : 'All clear'}{' '}
            {open ? '⌃' : '⌄'}
          </button>
        </div>
        {open && (
          <div
            className="panel stack end"
            style={{ width: expanded ? '100%' : 'min(100%,310px)' }}
          >
            <small>BACKGROUND TASKS　5</small>
            {[
              'Ingest pipeline',
              'Refund review',
              'Weekly report',
              'Dependency upgrade',
              'Lead enrichment',
            ].map((x, i) => (
              <div className="row" key={x}>
                <span className={statuses[i] === 2 ? 'warn' : 'ok'}>◷</span>
                <div className="grow">
                  <b>{x}</b>
                  <br />
                  <small>
                    {statuses[i] === 0 ? 'Paused · ' : ''}
                    {
                      [
                        'Writing the index',
                        'Approve a $240 refund',
                        'Checking numbers',
                        'Running 212 tests',
                        'Finding titles',
                      ][i]
                    }
                  </small>
                </div>
                <button
                  disabled={statuses[i] === 3}
                  onClick={() =>
                    statuses[i] === 2
                      ? show(!review)
                      : set(statuses.map((v, k) => (k === i ? 1 - v : v)))
                  }
                >
                  {['Resume', 'Pause', 'Open', 'Approved'][statuses[i]]}
                </button>
              </div>
            ))}
            {review && (
              <button
                className="strong"
                onClick={() => {
                  set(statuses.map((x) => (x === 2 ? 3 : x)))
                  show(false)
                }}
              >
                Approve $240 refund
              </button>
            )}
            <button className="rule" onClick={() => expand(!expanded)}>
              {expanded ? 'Collapse' : 'Open Tasks　›'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-scheduled-runs {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
export default function ScheduledRuns() {
  const tasks = [
      'Public API docs',
      'Fix the flaky checkout suite',
      'Support themes for October',
      'Split billing into a service',
      'November changelog',
      'Upgrade to React 19',
      'Triage 120 open issues',
      'Ship the v3.0 release',
      'Q4 metrics report',
      'Rebuild help center search',
    ],
    loads = [45, 35, 25, 90, 20, 30, 25, 60, 40, 20]
  const [slots, save] = useState([-1, -1, -1, -1, -1, 0, 1, 2, 3, 7]),
    [active, set] = useState(0),
    [mode, toggle] = useState(0)
  function used(slot, data) {
    return data.reduce((n, v, i) => n + (v === slot ? loads[i] : 0), 0)
  }
  function assign(id) {
    if (used(id, slots) + loads[active] <= 100)
      save(slots.map((x, i) => (i === active ? id : x)))
  }
  function auto() {
    const next = [...slots]
    next.forEach((x, i) => {
      if (x < 0)
        next[i] =
          Array.from({ length: 9 }, (_, j) => j).find(
            (j) => used(j, next) + loads[i] <= 100,
          ) ?? -1
    })
    save(next)
  }
  function cards(id) {
    return tasks.map(
      (x, i) =>
        slots[i] === id && (
          <button
            className="node stack"
            key={x}
            aria-pressed={id === -1 && active === i}
            onClick={(e) => {
              e.stopPropagation()
              set(i)
              if (id !== -1) save(slots.map((v, k) => (k === i ? -1 : v)))
            }}
          >
            <b>{x}</b>
            <small>Codex · {loads[i]}%</small>
          </button>
        ),
    )
  }
  return (
    <div className="demo-scheduled-runs">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>This week</b>
          <small>5-hour sessions</small>
          <span className="end" />
          <Tabs
            labels={['✦ Auto', 'Manual']}
            value={mode}
            onChange={(i) => {
              toggle(i)
              if (!i) auto()
            }}
          />
        </div>
        <div className="scroll">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 5,
              minWidth: 490,
            }}
          >
            <div
              className="stack panel"
              style={{ gridRow: 'span 4', padding: 5 }}
            >
              To schedule　{slots.filter((x) => x < 0).length}
              {cards(-1)}
            </div>
            {['TUE 27', 'WED 28', 'THU 29'].map((d) => (
              <small key={d}>{d}</small>
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <div
                className="tile stack"
                key={i}
                onClick={() => assign(i)}
                style={{ minHeight: 94, cursor: 'pointer', padding: 4 }}
              >
                {cards(i)}
                <div style={{ marginTop: 'auto' }}>
                  <Bar value={used(i, slots)} color="#777" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Circle } from 'lucide-react'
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
export default function SelfReviewLoop({ onAction }) {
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
  const round = at < 0 ? 2 : at,
    scores = [58, 74, 91]
  return (
    <div
      className="ex-self-review-loop"
      style={{ width: '100%', maxWidth: 680 }}
    >
      <style>{\`.ex-self-review-loop{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-self-review-loop *{box-sizing:border-box;min-width:0}
.ex-self-review-loop :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-self-review-loop :is(button,select,summary){cursor:pointer}
.ex-self-review-loop button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-self-review-loop button:hover,.ex-self-review-loop button[aria-pressed=true]{background:#8883}
.ex-self-review-loop button:disabled{opacity:.4;cursor:default}
.ex-self-review-loop .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-self-review-loop .primary:hover{opacity:.84}
.ex-self-review-loop .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-self-review-loop .r+.r{margin-top:9px}
.ex-self-review-loop .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-self-review-loop .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-self-review-loop .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-self-review-loop .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-self-review-loop .tabs button[aria-pressed=true],.ex-self-review-loop .tabs button:hover{color:inherit;background:#8883}
.ex-self-review-loop small,.ex-self-review-loop .quiet{color:var(--dim);font-weight:430}
.ex-self-review-loop small{font-size:11.5px}
.ex-self-review-loop .push{margin-left:auto}
.ex-self-review-loop .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-self-review-loop hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-self-review-loop progress{accent-color:var(--blue)}
.ex-self-review-loop :is(h2,h3,p){margin:0}
.ex-self-review-loop button svg{flex:none}
.ex-self-review-loop option{background:var(--plate)}
@container(max-width:620px){.ex-self-review-loop .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-self-review-loop .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-self-review-loop *{animation:none!important;transition:none!important}}
.ex-self-review-loop .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-self-review-loop .line+.line{border-top:1px solid var(--line)}.ex-self-review-loop button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-self-review-loop .strip{overflow:auto}.ex-self-review-loop .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Self-review</b>
          <small>Launch email for Pricing v2</small>
          <span className="push" />
          <Tag color="#2abd77">
            {round === 2 ? 'Passed in 3 rounds' : 'Revision ' + (round + 1)}
          </Tag>
        </Row>
        <hr />
        <Grid>
          <div
            style={{
              position: 'relative',
              maxWidth: 240,
              margin: 'auto',
              width: '100%',
            }}
          >
            <svg viewBox="0 0 200 200">
              {scores.map((s, i) => (
                <circle
                  key={s}
                  cx={100}
                  cy={100}
                  r={65 + i * 12}
                  fill="none"
                  stroke={i > round ? '#8883' : colors[i % 2]}
                  strokeWidth="4"
                  strokeDasharray={s + ' 100'}
                  pathLength="100"
                  transform="rotate(-90 100 100)"
                />
              ))}
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeContent: 'center',
                textAlign: 'center',
              }}
            >
              <b className="big">{scores[round]}</b>
              {round === 2 ? 'Passed' : 'Review'}
            </div>
          </div>
          <div>
            <Row>
              <Tag>Writer</Tag>
              <Tag color={colors[1]}>Critic</Tag>
            </Row>
            {[
              'Too long, no price in the subject',
              'Tone too formal for our list',
              'Clear, on brand, one call to action',
            ].map((s, i) => (
              <button
                className="line"
                aria-pressed={round === i}
                key={s}
                onClick={() => pick(i)}
              >
                <Circle size={13} color={i === 2 ? '#2abd77' : colors[1]} />
                {s}
                <b className="push">{scores[i]}</b>
              </button>
            ))}
            <hr />
            <small>
              {
                [
                  'Our new pricing options are here',
                  'Introducing the new $19 plan',
                  'Meet Pro. More room for $19.',
                ][round]
              }
            </small>
          </div>
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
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
export default function SetupGuide({ onAction }) {
  const [done, D] = useState(['Verify your email']),
    [open, O] = useState(0)
  const groups = [
    [
      'Set up your workspace',
      'Choose a workspace name',
      'Invite teammates',
      'Connect your calendar',
    ],
    ['Set up billing', 'Select a plan', 'Add billing details'],
    ['Verify your account', 'Verify your email'],
  ]
  return (
    <div className="ex-setup-guide" style={{ width: '100%', maxWidth: 390 }}>
      <style>{\`.ex-setup-guide{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-setup-guide *{box-sizing:border-box;min-width:0}
.ex-setup-guide :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-setup-guide :is(button,select,summary){cursor:pointer}
.ex-setup-guide button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-setup-guide button:hover,.ex-setup-guide button[aria-pressed=true]{background:#8883}
.ex-setup-guide button:disabled{opacity:.4;cursor:default}
.ex-setup-guide .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-setup-guide .primary:hover{opacity:.84}
.ex-setup-guide .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-setup-guide .r+.r{margin-top:9px}
.ex-setup-guide .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-setup-guide .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-setup-guide .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-setup-guide .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-setup-guide .tabs button[aria-pressed=true],.ex-setup-guide .tabs button:hover{color:inherit;background:#8883}
.ex-setup-guide small,.ex-setup-guide .quiet{color:var(--dim);font-weight:430}
.ex-setup-guide small{font-size:11.5px}
.ex-setup-guide .push{margin-left:auto}
.ex-setup-guide .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-setup-guide hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-setup-guide progress{accent-color:var(--blue)}
.ex-setup-guide :is(h2,h3,p){margin:0}
.ex-setup-guide button svg{flex:none}
.ex-setup-guide option{background:var(--plate)}
@container(max-width:620px){.ex-setup-guide .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-setup-guide .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-setup-guide *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>Setup guide</b>
          <small className="push">{done.length}/6</small>
        </Row>
        <br />
        <Meter v={(done.length * 100) / 6} />
        <hr />
        {groups.map(([title, ...rows], i) => (
          <div className={open === i ? 'box' : ''} key={title}>
            <button
              aria-expanded={open === i}
              onClick={() => O(open === i ? -1 : i)}
              style={{
                width: '100%',
                justifyContent: 'space-between',
                background: 'none',
                border: 0,
                textDecoration: rows.every((t) => done.includes(t))
                  ? 'line-through'
                  : '',
              }}
            >
              {title} <ChevronDown size={14} />
            </button>
            {i === open &&
              rows.map((t) => (
                <label
                  className="r"
                  key={t}
                  style={{
                    textDecoration: done.includes(t) ? 'line-through' : 'none',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={done.includes(t)}
                    onChange={() =>
                      D(
                        done.includes(t)
                          ? done.filter((x) => x !== t)
                          : [...done, t],
                      )
                    }
                  />
                  {t}
                </label>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-source-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function SourceMap() {
  const [field, set] = useState(0),
    [cases, save] = useState([
      'vendor_id · V-1128 → V-1182',
      'plan · Starter → Growth',
    ]),
    [doc, select] = useState(0)
  const fields = [
      'order_id',
      'product',
      'issue',
      'wants_refund',
      'email',
      'order_total',
      'photo_attached',
    ],
    values = [
      [
        '48213',
        'Glass lamp',
        'damaged',
        'true',
        'sam@ortega.example',
        '189.00',
        'Not in input',
      ],
      [
        '20418',
        'Desk',
        'late',
        'false',
        'alex@acme.example',
        '240.00',
        'Not in input',
      ],
      [
        '29105',
        'Monitor',
        'damaged',
        'true',
        'mia@acme.example',
        '300.00',
        'Not in input',
      ],
    ][doc],
    colors = [
      '#50b8ff',
      '#b686ff',
      '#46cba8',
      '#ff9830',
      '#ea5a98',
      '#aaa',
      '#aaa',
    ]
  return (
    <div className="demo-source-map">
      <style>{styles}</style>
      <div className="stack">
        <div
          className="row mobile-stack"
          style={{ gap: '6%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={colors
              .slice(0, 5)
              .map((c, j) => [
                46,
                45 + j * 3,
                54,
                18 + j * 12,
                c,
                j === field ? 2 : 1,
              ])}
          />
          <div className="grow node">
            <b>▣　Intercom</b>
            <small>　Input</small>
            <div className="tile">
              <b>My order arrived {values[2]}</b>
              <p>Sam Ortega · Order help · 2m ago</p>Hey, my order{' '}
              {values.slice(0, 3).map((v, j) => (
                <button
                  style={{ color: colors[j] }}
                  key={v}
                  aria-pressed={field === j}
                  onClick={() => set(j)}
                >
                  {v}
                </button>
              ))}
              .{' '}
              {doc === 1
                ? 'When will it arrive?'
                : 'I’d like my money back please.'}
              <p style={{ color: colors[4] }}>Contact {values[4]}</p>
            </div>
          </div>
          <div className="node grow stack">
            <b>⠿　Field extractor</b>
            <small>Typed output · 5/7 from input</small>
            {fields.map((x, j) => (
              <button
                key={x}
                className="row wrap"
                aria-pressed={field === j}
                onClick={() => set(j)}
              >
                <span style={{ color: colors[j] }}>{x}</span>
                <span className="end">{values[j]}</span>
              </button>
            ))}
          </div>
        </div>
        <small style={{ color: colors[field] }}>
          {fields[field]}　→　{values[field]}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
export default function StatCard({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  return (
    <div className="ex-stat-card" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-stat-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-stat-card *{box-sizing:border-box;min-width:0}
.ex-stat-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-stat-card :is(button,select,summary){cursor:pointer}
.ex-stat-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-stat-card button:hover,.ex-stat-card button[aria-pressed=true]{background:#8883}
.ex-stat-card button:disabled{opacity:.4;cursor:default}
.ex-stat-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-stat-card .primary:hover{opacity:.84}
.ex-stat-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-stat-card .r+.r{margin-top:9px}
.ex-stat-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-stat-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-stat-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-stat-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-stat-card .tabs button[aria-pressed=true],.ex-stat-card .tabs button:hover{color:inherit;background:#8883}
.ex-stat-card small,.ex-stat-card .quiet{color:var(--dim);font-weight:430}
.ex-stat-card small{font-size:11.5px}
.ex-stat-card .push{margin-left:auto}
.ex-stat-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-stat-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-stat-card progress{accent-color:var(--blue)}
.ex-stat-card :is(h2,h3,p){margin:0}
.ex-stat-card button svg{flex:none}
.ex-stat-card option{background:var(--plate)}
@container(max-width:620px){.ex-stat-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-stat-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-stat-card *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <b>Usage</b>
        <div className="push">
          <Tabs names="7D|30D" value={period} set={P} />
        </div>
      </Row>
      <br />
      <Grid>
        {stats.map((name, i) => (
          <div key={name} className="box">
            <small>{name}</small>
            <div className="big">{values[i]}</div>
            <Tag color={i === 3 ? '#ef8261' : '#49bf8a'}>
              {['↑ 16.5%', '↑ 8.2%', '↓ 6.1%', '↑ 12.3%'][i]}
            </Tag>{' '}
            <small>vs last week</small>
            <br />
            <br />
            <Spark values={line(i)} bars={i === 1} />
          </div>
        ))}
      </Grid>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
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
export default function StepperForm({ onAction }) {
  const [step, S] = useState(0),
    [fields, F] = useState(['Northwind Studio', '', 'Starter'])
  const labels = [
    'Workspace name',
    'Teammate email',
    'Subscription',
    'Review details',
  ]
  return (
    <div className="ex-stepper-form" style={{ width: '100%', maxWidth: 450 }}>
      <style>{\`.ex-stepper-form{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-stepper-form *{box-sizing:border-box;min-width:0}
.ex-stepper-form :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-stepper-form :is(button,select,summary){cursor:pointer}
.ex-stepper-form button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-stepper-form button:hover,.ex-stepper-form button[aria-pressed=true]{background:#8883}
.ex-stepper-form button:disabled{opacity:.4;cursor:default}
.ex-stepper-form .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-stepper-form .primary:hover{opacity:.84}
.ex-stepper-form .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-stepper-form .r+.r{margin-top:9px}
.ex-stepper-form .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-stepper-form .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-stepper-form .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-stepper-form .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-stepper-form .tabs button[aria-pressed=true],.ex-stepper-form .tabs button:hover{color:inherit;background:#8883}
.ex-stepper-form small,.ex-stepper-form .quiet{color:var(--dim);font-weight:430}
.ex-stepper-form small{font-size:11.5px}
.ex-stepper-form .push{margin-left:auto}
.ex-stepper-form .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-stepper-form hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-stepper-form progress{accent-color:var(--blue)}
.ex-stepper-form :is(h2,h3,p){margin:0}
.ex-stepper-form button svg{flex:none}
.ex-stepper-form option{background:var(--plate)}
@container(max-width:620px){.ex-stepper-form .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-stepper-form .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-stepper-form *{animation:none!important;transition:none!important}}
\`}</style>
      <form
        className="box"
        onSubmit={(e) => {
          e.preventDefault()
          if (step === 3) onAction?.(fields)
          S(step === 4 ? 0 : step + 1)
        }}
      >
        <Row>
          {['Workspace', 'Team', 'Plan', 'Review'].map((x, i) => (
            <small
              key={x}
              style={{
                flex: 1,
                borderTop: '3px solid ' + (step >= i ? '#48aaff' : '#8884'),
                paddingTop: 7,
              }}
            >
              {i < step ? '✓' : i + 1} {x}
            </small>
          ))}
        </Row>
        <br />
        <h3>{labels[step] || 'Workspace ready'}</h3>
        <br />
        {step < 2 ? (
          <input
            key={step}
            style={{ width: '100%' }}
            type={step ? 'email' : 'text'}
            aria-label={labels[step]}
            required
            value={fields[step]}
            onChange={(e) =>
              F(fields.map((t, i) => (step === i ? e.target.value : t)))
            }
          />
        ) : step === 2 ? (
          <Tabs
            names="Starter|Growth|Scale"
            value={['Starter', 'Growth', 'Scale'].indexOf(fields[2])}
            set={(i) =>
              F([fields[0], fields[1], ['Starter', 'Growth', 'Scale'][i]])
            }
          />
        ) : (
          fields.map((t, i) => (
            <p key={i}>
              {labels[i]} · {t}
            </p>
          ))
        )}
        {step === 0 && (
          <p>
            <small>
              Workspace URL · /{fields[0].toLowerCase().replaceAll(' ', '-')}
            </small>
          </p>
        )}
        <br />
        <hr />
        <Row>
          {step > 0 && step < 4 && (
            <button type="button" onClick={() => S(step - 1)}>
              Back
            </button>
          )}
          <button type="submit" className="primary push">
            {step === 4 ? 'Restart' : step === 3 ? 'Create' : 'Continue'}
          </button>
        </Row>
      </form>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function ThreatModel({ onAction }) {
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
      ['Customer|Web chat'],
      [
        'Help docs|Vector index',
        'Support agent|Tool access',
        'Customers|Postgres',
      ],
      ['Claude|Model provider', 'Stripe|Payments', 'Slack|Support'],
    ],
    edges = [
      [0, 0, 1, 1, 0],
      [1, 1, 1, 0, 5],
      [1, 1, 1, 2, 5],
      [1, 1, 2, 0, 2],
      [1, 1, 2, 1, 0],
      [1, 1, 2, 2, 3],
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
    <div className="ex-threat-model" style={{ width: '100%', maxWidth: 810 }}>
      <style>{\`.ex-threat-model{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-threat-model *{box-sizing:border-box;min-width:0}
.ex-threat-model :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-threat-model :is(button,select,summary){cursor:pointer}
.ex-threat-model button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-threat-model button:hover,.ex-threat-model button[aria-pressed=true]{background:#8883}
.ex-threat-model button:disabled{opacity:.4;cursor:default}
.ex-threat-model .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-threat-model .primary:hover{opacity:.84}
.ex-threat-model .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-threat-model .r+.r{margin-top:9px}
.ex-threat-model .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-threat-model .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-threat-model .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-threat-model .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-threat-model .tabs button[aria-pressed=true],.ex-threat-model .tabs button:hover{color:inherit;background:#8883}
.ex-threat-model small,.ex-threat-model .quiet{color:var(--dim);font-weight:430}
.ex-threat-model small{font-size:11.5px}
.ex-threat-model .push{margin-left:auto}
.ex-threat-model .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-threat-model hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-threat-model progress{accent-color:var(--blue)}
.ex-threat-model :is(h2,h3,p){margin:0}
.ex-threat-model button svg{flex:none}
.ex-threat-model option{background:var(--plate)}
@container(max-width:620px){.ex-threat-model .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-threat-model .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-threat-model *{animation:none!important;transition:none!important}}
.ex-threat-model .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-threat-model .line+.line{border-top:1px solid var(--line)}.ex-threat-model button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-threat-model .strip{overflow:auto}.ex-threat-model .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Threat model</b>
          <small className="push">Trust boundaries</small>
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
                      width: x === 1 && false ? 120 : 174,
                      display: 'block',
                      textAlign: 'left',
                      padding: '8px 12px',
                      color: false && x === 1 ? colors[(y % 3) + 2] : 'inherit',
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
            ? 'Select a node to inspect connections'
            : columns[Math.floor(at / 10)][at % 10].split('|')[0] +
              ' · ' +
              edges.filter(related).length +
              ' connections'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
