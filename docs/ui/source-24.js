System.register([],(function(e,t){"use strict";return{execute:(function(){e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:10px}
& .node .row{padding:6px 5px;gap:4px}
& .node .row[aria-pressed=true]{background:#283949}
& .node .tile{margin-top:9px}
& .node .tile button{padding:2px 4px}
& .node .tile p{margin:9px 0}
@container(max-width:430px){& .mobile-stack{display:grid;grid-template-columns:1fr;gap:10px!important}& .mobile-stack>svg{display:none}}

}
\`

function Wires({ links, vertical = false }) {
  const ref = React.useRef(null)
  const [lines, setLines] = useState([])
  React.useLayoutEffect(() => {
    const frame = ref.current.parentElement
    const nodes = Array.from(frame.querySelectorAll('[data-port]'))
    function draw() {
      const area = ref.current.getBoundingClientRect()
      if (!area.width || !area.height) return
      const sx = ref.current.clientWidth / area.width,
        sy = ref.current.clientHeight / area.height
      const bounds = new Map(
        nodes.map((node) => {
          const r = node.getBoundingClientRect()
          return [
            node.dataset.port,
            {
              left: (r.left - area.left) * sx,
              right: (r.right - area.left) * sx,
              top: (r.top - area.top) * sy,
              bottom: (r.bottom - area.top) * sy,
            },
          ]
        }),
      )
      const paths = []
      for (const [from, to, color = '#449fea', caption = ''] of links) {
        const a = bounds.get(String(from)),
          b = bounds.get(String(to))
        if (!a || !b) continue
        const down = vertical || (b.top >= a.bottom && b.left < a.right)
        const x = down ? (a.left + a.right) / 2 : a.right,
          y = down ? a.bottom : (a.top + a.bottom) / 2
        const X = down ? (b.left + b.right) / 2 : b.left,
          Y = down ? b.top : (b.top + b.bottom) / 2
        const mx = (x + X) / 2,
          my = (y + Y) / 2
        const d = down
          ? 'M' + x + ' ' + y + ' V' + my + ' H' + X + ' V' + Y
          : 'M' +
            x +
            ' ' +
            y +
            ' C' +
            mx +
            ' ' +
            y +
            ' ' +
            mx +
            ' ' +
            Y +
            ' ' +
            X +
            ' ' +
            Y
        paths.push({ x, y, X, Y, d, color, caption, mx, my })
      }
      setLines(paths)
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(frame)
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [links, vertical])
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {lines.map(({ x, y, X, Y, d, color, caption, mx, my }, i) => (
        <g key={i} stroke={color} strokeWidth="1.35" fill="#1c1d20">
          <path d={d} fill="none" strokeLinejoin="round" />
          <circle cx={x} cy={y} r="2.5" />
          <circle cx={X} cy={Y} r="2.5" />
          {caption && (
            <text
              x={mx}
              y={my + 3}
              fontSize="10"
              textAnchor="middle"
              stroke="#1c1d20"
              strokeWidth="5"
              paintOrder="stroke"
              fill={color}
            >
              {caption}
            </text>
          )}
        </g>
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
            links={[
              ...colors
                .slice(0, 5)
                .map((c, i) => [7, i, i === field ? c : c + '88']),
            ]}
          />
          <div className="grow node" data-port={7}>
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
                data-port={j}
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
import {
  ShieldCheck,
  ShieldAlert,
  MessagesSquare,
  Database,
  Bot,
  Cloud,
  ArrowRight,
  Check,
} from 'lucide-react'
const nodes = [
  [
    MessagesSquare,
    'Web chat',
    'Customer request',
    'The customer asks about the status of an order.',
  ],
  [
    Bot,
    'Support agent',
    'Message + order ID',
    'Only the support agent can query the customer record.',
  ],
  [
    Database,
    'Customer records',
    'Order details',
    'The lookup returns the shipping status and customer email.',
  ],
  [
    Cloud,
    'Model provider',
    'Draft reply',
    'The external provider receives the prompt for the reply.',
  ],
]
export default function ThreatModel({ onAction }) {
  const [redact, protect] = useState(false)
  const [active, pick] = useState(3)
  const Status = redact ? ShieldCheck : ShieldAlert
  return (
    <section
      className="flow-audit"
      style={{ '--alert': redact ? '#51dbac' : '#ff9386' }}
    >
      <style>{css}</style>
      <div className="fa-body">
        <header>
          <Status size={18} />
          Data flow <span>{redact ? 'Protected' : '1 privacy issue'}</span>
        </header>
        <div className="fa-diagram">
          <div className="fa-zone">
            <small>Workspace</small>
            <div className="fa-pair">
              {node(0)}
              <ArrowRight size={17} />
              {node(1)}
            </div>
            <div className="fa-query">
              <span>Order ID</span>
              <span>Lookup</span>
            </div>
            {node(2)}
          </div>
          <div className="fa-route">
            <span>{redact ? 'Masked' : 'Email'}</span>
            <ArrowRight size={17} />
          </div>
          <div className="fa-zone fa-external">
            <small>Third party</small>
            {node(3)}
          </div>
        </div>
        <div className="fa-description" aria-live="polite">
          <b>{nodes[active][1]}</b> {nodes[active][3]}
        </div>
        <div className="fa-fix">
          <div>
            <b>
              {redact ? 'Email hidden' : 'Email sent outside the workspace'}
            </b>
            <code>{redact ? '[redacted]' : 'mira@example.org'}</code>
          </div>
          <button
            type="button"
            aria-pressed={redact}
            onClick={() => protect(!redact)}
          >
            {redact && <Check size={15} />}
            {redact ? 'Undo' : 'Redact email'}
          </button>
        </div>
      </div>
    </section>
  )
  function node(i) {
    const [Icon, label, caption] = nodes[i]
    return (
      <button
        type="button"
        aria-pressed={active === i}
        onClick={() => {
          pick(i)
          onAction?.(i)
        }}
      >
        <Icon size={18} />
        <b>{label}</b>
        <small>{caption}</small>
      </button>
    )
  }
}
const css = /* css */ \`
.flow-audit{container-type:inline-size;width:min(100%,740px);font:500 13px/1.5 system-ui,sans-serif;text-align:left;letter-spacing:-.01em;color:#f1f3f7;--line:#ffffff1f;--sub:#acb5c6}
.flow-audit *{box-sizing:border-box;min-width:0}
.flow-audit .fa-body{background:#191d24;padding:clamp(12px,3cqw,21px);border:1px solid var(--line);border-radius:17px}
.flow-audit header,.flow-audit .fa-fix{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.flow-audit header{font-size:15px;font-weight:650}
.flow-audit header svg,.flow-audit header span,.flow-audit .fa-route,.flow-audit .fa-fix b{color:var(--alert)}
.flow-audit header span{margin-left:auto;font-size:12px}
.flow-audit .fa-diagram{display:grid;grid-template-columns:2fr 76px 1fr;margin:18px 0 12px}
.flow-audit .fa-zone{border:1px dashed #879bb64d;border-radius:12px;padding:12px;background:radial-gradient(#8394a51c 1px,transparent 1px) 0 0/14px 14px}
.flow-audit .fa-zone>small{display:block;margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em;font-size:10px;font-weight:650}
.flow-audit .fa-pair{display:grid;grid-template-columns:1fr 24px 1fr;align-items:center;justify-items:center;color:#7cbbfc}
.flow-audit button{cursor:pointer;background:#242933;color:#f5f6fa;border-radius:9px;padding:12px;border:1px solid var(--line);font:inherit;display:flex;gap:5px;align-items:center}
.flow-audit .fa-zone button{width:100%;flex-direction:column;font-size:12px}
.flow-audit .fa-zone button:is(:hover,[aria-pressed=true]){background:#2a323d;border-color:#74baff}
.flow-audit button svg{color:#74baff}
.flow-audit .fa-external button svg{color:var(--alert)}
.flow-audit small,.flow-audit .fa-description{font-size:11px;color:var(--sub)}
.flow-audit .fa-route{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:62px;align-self:start;font-size:11px}
.flow-audit .fa-query{height:37px;width:48%;margin-left:auto;display:flex;justify-content:center;align-items:center;gap:10px;font-size:10px;color:#82bcfb;background:linear-gradient(#69aeff,#69aeff) center/1px 100% no-repeat}
.flow-audit .fa-zone>button{width:48%;margin-left:auto}
.flow-audit .fa-external>button{width:100%}
.flow-audit .fa-description{font-size:12px;margin:14px 0}
.flow-audit .fa-description b{color:#eff2f8;margin-right:6px}
.flow-audit .fa-fix{background:color-mix(in srgb,var(--alert) 8%,transparent);padding:13px;border-radius:10px;justify-content:space-between;font-size:12px}
.flow-audit .fa-fix button{padding:7px 11px;background:#eff2f6;color:#141821;font-weight:650}
.flow-audit .fa-fix button:hover{background:white}
.flow-audit code{display:block;margin-top:5px}
@container(max-width:600px){.flow-audit .fa-diagram{grid-template-columns:1fr}.flow-audit .fa-route{margin:8px}.flow-audit .fa-route svg{transform:rotate(90deg)}.flow-audit .fa-query{width:100%}.flow-audit .fa-zone>button{width:100%}.flow-audit .fa-zone button{padding:9px 5px}.flow-audit .fa-zone{padding:8px}.flow-audit .fa-pair button{height:100%}}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useEffect, useRef, useState } from 'react'
import {
  CircleCheck,
  CloudUpload,
  Loader,
  RefreshCw,
  Save,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react'

const kinds = {
  save: [Save, '#58b8ff', 'Draft saved', 'Q3 Board Report · v4', null],
  delete: [Trash2, '#ff7a85', 'File deleted', 'forecast-old.xlsx', 'Undo'],
  upload: [
    CloudUpload,
    '#5ed39e',
    'Report uploaded',
    'Shared with Finance',
    'View',
  ],
  sync: [
    RefreshCw,
    '#ffb454',
    'Sync paused',
    'Drive asked to re-connect',
    'Retry',
  ],
}
const life = 6000

export default function Toaster({ onAction }) {
  const [toasts, setToasts] = useState([
    // Seed toasts stay until dismissed so the stack is visible on first paint.
    { id: 1, kind: 'sync', sticky: true },
    { id: 2, kind: 'save', sticky: true },
    { id: 3, kind: 'upload', sticky: true },
  ])
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false),
    next = useRef(4)
  const [message, setMessage] = useState('Edited just now')
  const close = (id) => setToasts((list) => list.filter((t) => t.id !== id))
  const push = (kind) => {
    const item = { id: next.current++, kind, at: Date.now() }
    setToasts((list) => [...list, item].slice(-4))
    onAction?.(kind)
  }
  // Expire toasts while the stack is not hovered; restart their clocks after a hover.
  useEffect(() => {
    if (toasts.every((t) => t.sticky)) return
    const timer = setInterval(() => {
      if (hovered || open) return
      setToasts((list) => {
        const visible = list.filter((t) => t.sticky || Date.now() - t.at < life)
        return visible.length === list.length ? list : visible
      })
    }, 250)
    return () => clearInterval(timer)
  }, [toasts, hovered, open])
  const hover = (on) => {
    setHovered(on)
    if (!on) setToasts((list) => list.map((t) => ({ ...t, at: Date.now() })))
  }
  useEffect(() => {
    if (toasts.length < 2) setOpen(false)
  }, [toasts.length])
  const shown = toasts.slice().reverse()

  return (
    <div className="ex-toaster">
      <style>{css}</style>
      <div className="tt-doc">
        <header>
          <b>Q3 Board Report</b>
          <small aria-live="polite">{message}</small>
        </header>
        <div className="tt-actions">
          <button type="button" onClick={() => push('save')}>
            <Save size={15} /> Save
          </button>
          <button type="button" onClick={() => push('upload')}>
            <CloudUpload size={15} /> Upload
          </button>
          <button type="button" onClick={() => push('sync')}>
            <RefreshCw size={15} /> Sync
          </button>
          <button
            type="button"
            className="danger"
            onClick={() => push('delete')}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>
      {shown.length > 1 && (
        <button
          className="tt-toggle"
          type="button"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open)
            hover(false)
          }}
        >
          {open ? 'Collapse' : 'Show all'} · {shown.length} notifications
        </button>
      )}
      <ol
        className="tt-stack"
        data-open={open || undefined}
        style={{ '--count': shown.length }}
        onMouseEnter={() => hover(true)}
        onMouseLeave={(e) => {
          if (!e.currentTarget.contains(document.activeElement)) hover(false)
        }}
        onFocus={() => hover(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) hover(false)
        }}
        aria-live="polite"
      >
        {shown.map((toast, depth) => {
          const [Icon, tint, title, text, action] = kinds[toast.kind]
          const Lead =
            toast.kind === 'sync'
              ? TriangleAlert
              : toast.kind === 'upload'
                ? CircleCheck
                : Icon
          return (
            <li
              key={toast.id}
              style={{ '--i': depth, '--tint': tint }}
              inert={!open && depth > 0}
            >
              <span className="tt-icon">
                {toast.kind === 'save' ? (
                  <Loader size={16} className="spin" />
                ) : (
                  <Lead size={16} />
                )}
              </span>
              <span className="tt-copy">
                <b>{title}</b>
                <small>{text}</small>
              </span>
              {action && (
                <button
                  type="button"
                  className="tt-act"
                  onClick={() => {
                    close(toast.id)
                    setMessage(
                      {
                        sync: 'Drive reconnected',
                        delete: 'File restored',
                        upload: 'Viewing shared report',
                      }[toast.kind],
                    )
                    onAction?.(action)
                  }}
                >
                  {action}
                </button>
              )}
              <button
                type="button"
                className="tt-x"
                aria-label="Dismiss"
                onClick={() => close(toast.id)}
              >
                <X size={13} />
              </button>
              {!toast.sticky && (
                <i
                  className="tt-time"
                  style={{
                    animationPlayState: open || hovered ? 'paused' : 'running',
                  }}
                  key={toast.at}
                />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const css = \`
.ex-toaster{--plate:light-dark(#fff,#1c1d21);--ink:light-dark(#18181b,#f1f2f4);--dim:light-dark(#6b6b73,#a3a6ad);--line:light-dark(#e4e4e8,#2f3138);container-type:inline-size;width:min(100%,420px);display:grid;gap:16px;font:500 13px/1.45 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:var(--ink);text-align:left}
.ex-toaster *{box-sizing:border-box;min-width:0}
.ex-toaster button{font:inherit;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px}
.tt-doc{background:var(--plate);border:1px solid var(--line);border-radius:14px;padding:14px}
.tt-doc header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.tt-doc small,.tt-copy small{color:var(--dim);font-size:12px;font-weight:450}
.tt-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tt-actions button{border:1px solid var(--line);background:light-dark(#f6f6f8,#24262b);padding:8px 6px;transition:background .2s}
.tt-actions button:hover{background:light-dark(#ececf0,#2d3036)}
.tt-actions .danger{color:#ff7a85}
.tt-stack{list-style:none;margin:0;padding:24px 0 0;display:grid;align-content:start}
.tt-stack li{grid-area:1/1;align-self:end;position:relative;display:flex;align-items:center;gap:11px;padding:12px 12px 14px;border-radius:13px;background:var(--plate);border:1px solid var(--line);box-shadow:0 10px 30px -12px #0008;overflow:hidden;
 transform:translateY(calc(var(--i) * -12px)) scale(calc(1 - var(--i) * .05));z-index:calc(10 - var(--i));transition:transform .4s cubic-bezier(.2,.9,.3,1),opacity .3s;animation:tt-in .45s cubic-bezier(.2,.9,.3,1)}
.tt-stack[data-open]{padding-top:0;gap:8px}.tt-stack[data-open] li{grid-area:auto;transform:none}.tt-stack:not([data-open]) li:not(:first-child){pointer-events:none}.ex-toaster .tt-toggle{background:none;border:0;justify-self:end;color:var(--dim);font-size:12px;padding:4px 6px}.ex-toaster .tt-toggle:hover{background:#8882;color:var(--ink)}
.tt-stack li>*{transition:opacity .25s}
.tt-stack:not([data-open]) li:not(:first-child)>*{opacity:0}
.tt-stack:not([data-open]) li:nth-child(n+4){opacity:0}
.tt-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;flex:none;color:var(--tint);background:color-mix(in srgb,var(--tint) 16%,transparent)}
.tt-copy{display:grid;flex:1}
.tt-act{border:1px solid var(--line);background:none;padding:5px 10px;font-size:12px}
.tt-act:hover{background:light-dark(#f1f1f4,#2a2c31)}
.tt-x{border:0;background:none;color:var(--dim);padding:4px}
.tt-x:hover{color:var(--ink)}
.tt-time{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--tint);transform-origin:left;animation:tt-life \${life}ms linear forwards;opacity:.7}
.ex-toaster .spin{animation:tt-spin 1.4s linear 2;}
@keyframes tt-in{from{transform:translateY(24px) scale(.96);opacity:0}}
@keyframes tt-life{to{transform:scaleX(0)}}
@keyframes tt-spin{to{transform:rotate(360deg)}}
@container (max-width:380px){.tt-actions{grid-template-columns:repeat(2,1fr)}}
@media(prefers-reduced-motion:reduce){.ex-toaster *{animation:none!important;transition:none!important}}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
