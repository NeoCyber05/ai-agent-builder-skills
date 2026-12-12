System.register([],(function(e,t){"use strict";return{execute:(function(){e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
  upload: [CloudUpload, '#5ed39e', 'Report uploaded', 'Shared with Finance', 'View'],
  sync: [RefreshCw, '#ffb454', 'Sync paused', 'Drive asked to re-connect', 'Retry'],
}
const life = 6000
let next = 4

export default function Toaster({ onAction }) {
  const [toasts, setToasts] = useState([
    // Seed toasts stay until dismissed so the stack is visible on first paint.
    { id: 1, kind: 'sync', sticky: true },
    { id: 2, kind: 'save', sticky: true },
    { id: 3, kind: 'upload', sticky: true },
  ])
  const [open, setOpen] = useState(false)
  const paused = useRef(false)
  const close = (id) => setToasts((list) => list.filter((t) => t.id !== id))
  const push = (kind) => {
    setToasts((list) => [...list, { id: next++, kind, at: Date.now() }].slice(-4))
    onAction?.(kind)
  }
  // Expire toasts while the stack is not hovered; restart their clocks after a hover.
  useEffect(() => {
    const timer = setInterval(() => {
      if (paused.current) return
      setToasts((list) => list.filter((t) => t.sticky || Date.now() - t.at < life))
    }, 250)
    return () => clearInterval(timer)
  }, [])
  const hover = (on) => {
    paused.current = on
    setOpen(on)
    if (!on) setToasts((list) => list.map((t) => ({ ...t, at: Date.now() })))
  }
  const shown = toasts.slice().reverse()

  return (
    <div className="ex-toaster">
      <style>{css}</style>
      <div className="tt-doc">
        <header>
          <b>Q3 Board Report</b>
          <small>Edited just now</small>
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
          <button type="button" className="danger" onClick={() => push('delete')}>
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>
      <ol
        className="tt-stack"
        data-open={open || undefined}
        style={{ '--count': shown.length }}
        onMouseEnter={() => hover(true)}
        onMouseLeave={() => hover(false)}
        onFocus={() => hover(true)}
        onBlur={() => hover(false)}
        aria-live="polite"
      >
        {shown.map((toast, depth) => {
          const [Icon, tint, title, text, action] = kinds[toast.kind]
          const Lead = toast.kind === 'sync' ? TriangleAlert : toast.kind === 'upload' ? CircleCheck : Icon
          return (
            <li key={toast.id} style={{ '--i': depth, '--tint': tint }} aria-hidden={!open && depth > 0}>
              <span className="tt-icon">
                {toast.kind === 'save' ? <Loader size={16} className="spin" /> : <Lead size={16} />}
              </span>
              <span className="tt-copy">
                <b>{title}</b>
                <small>{text}</small>
              </span>
              {action && (
                <button type="button" className="tt-act" onClick={() => close(toast.id)}>
                  {action}
                </button>
              )}
              <button type="button" className="tt-x" aria-label="Dismiss" onClick={() => close(toast.id)}>
                <X size={13} />
              </button>
              {!toast.sticky && (
                <i className="tt-time" style={{ animationPlayState: open ? 'paused' : 'running' }} key={toast.at} />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const css = \`
.ex-toaster{--plate:light-dark(#fff,#1c1d21);--ink:light-dark(#18181b,#f1f2f4);--dim:light-dark(#6b6b73,#a3a6ad);--line:light-dark(#e4e4e8,#2f3138);width:min(100%,420px);display:grid;gap:16px;font:500 13px/1.45 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:var(--ink);text-align:left}
.ex-toaster *{box-sizing:border-box;min-width:0}
.ex-toaster button{font:inherit;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px}
.tt-doc{background:var(--plate);border:1px solid var(--line);border-radius:14px;padding:14px}
.tt-doc header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.tt-doc small,.tt-copy small{color:var(--dim);font-size:12px;font-weight:450}
.tt-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tt-actions button{border:1px solid var(--line);background:light-dark(#f6f6f8,#24262b);padding:8px 6px;transition:background .2s}
.tt-actions button:hover{background:light-dark(#ececf0,#2d3036)}
.tt-actions .danger{color:#ff7a85}
.tt-stack{list-style:none;margin:0;padding:24px 0 0;display:grid;align-content:end}
.tt-stack li{grid-area:1/1;align-self:end;position:relative;display:flex;align-items:center;gap:11px;padding:12px 12px 14px;border-radius:13px;background:var(--plate);border:1px solid var(--line);box-shadow:0 10px 30px -12px #0008;overflow:hidden;
 transform:translateY(calc(var(--i) * -12px)) scale(calc(1 - var(--i) * .05));z-index:calc(10 - var(--i));transition:transform .4s cubic-bezier(.2,.9,.3,1),opacity .3s;animation:tt-in .45s cubic-bezier(.2,.9,.3,1)}
.tt-stack[data-open] li{transform:translateY(calc(var(--i) * -100% - var(--i) * 8px))}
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function TokenBudget({ onAction }) {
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
  const [open, O] = useState(false),
    data = [
      170, 151, 75, 128, 212, 203, 285, 168, 190, 124, 159, 131, 108, 149, 184,
      165, 182, 104, 199, 156, 202, 166, 112, 152, 183, 169, 153, 123,
    ]
  return (
    <div className="ex-token-budget" style={{ width: '100%', maxWidth: 490 }}>
      <style>{\`.ex-token-budget{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-budget *{box-sizing:border-box;min-width:0}
.ex-token-budget :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-budget :is(button,select,summary){cursor:pointer}
.ex-token-budget button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-budget button:hover,.ex-token-budget button[aria-pressed=true]{background:#8883}
.ex-token-budget button:disabled{opacity:.4;cursor:default}
.ex-token-budget .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-budget .primary:hover{opacity:.84}
.ex-token-budget .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-budget .r+.r{margin-top:9px}
.ex-token-budget .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-budget .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-budget .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-budget .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-budget .tabs button[aria-pressed=true],.ex-token-budget .tabs button:hover{color:inherit;background:#8883}
.ex-token-budget small,.ex-token-budget .quiet{color:var(--dim);font-weight:430}
.ex-token-budget small{font-size:11.5px}
.ex-token-budget .push{margin-left:auto}
.ex-token-budget .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-budget hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-budget progress{accent-color:var(--blue)}
.ex-token-budget :is(h2,h3,p){margin:0}
.ex-token-budget button svg{flex:none}
.ex-token-budget option{background:var(--plate)}
@container(max-width:620px){.ex-token-budget .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-budget .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-budget *{animation:none!important;transition:none!important}}
.ex-token-budget .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-budget .line+.line{border-top:1px solid var(--line)}.ex-token-budget button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-budget .strip{overflow:auto}.ex-token-budget .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Research agent tokens</b>
          <button className="push" onClick={() => O(!open)}>
            {open ? 'Close' : 'Open →'}
          </button>
        </Row>
        <hr />
        <Row>
          <b className="big">
            {at < 0
              ? Math.round(data.reduce((a, b) => a + b) / data.length)
              : data[at]}
            K
          </b>
          <small>{at < 0 ? 'avg / run' : 'run ' + (at + 1)}</small>
          <small className="push">Limit · 250K</small>
          <Tag color={colors[2]}>1 over budget</Tag>
        </Row>
        <div
          style={{
            display: 'flex',
            alignItems: 'end',
            height: 120,
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 20,
              width: '100%',
              borderTop: '1px dashed #e34391',
            }}
          />
          {data.map((v, i) => (
            <button
              key={i}
              title={v + 'k'}
              onClick={() => pick(i)}
              style={{
                padding: 0,
                margin: '0 0.8%',
                flex: 1,
                height: v * 0.4,
                background:
                  v > 250
                    ? colors[2]
                    : [colors[4], colors[0], colors[1], colors[3]][i % 4],
              }}
            />
          ))}
        </div>
        <hr />
        <Row>
          {['Opus 5.5', 'GPT-5', 'Gemini Pro', 'Haiku'].map((s, i) => (
            <Tag
              key={s}
              color={[colors[4], colors[0], colors[1], colors[3]][i]}
            >
              {s}
            </Tag>
          ))}
        </Row>
        {open && <p>Peak · 285K tokens on run 7 · 35K above limit</p>}
      </div>
    </div>
  )
}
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
export default function TokenFlow({ onAction }) {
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
        'System prompt|14K|$0.07',
        'You|8K|$0.03',
        'Agent turns|12K|$0.05',
        'Tool results|154K|$0.73',
        'Files|91K|$0.38',
        'Memory|22K|$0.12',
      ],
      ['Claude Sonnet|181K|$1.08', 'GPT-5|52K|$0.26', 'Gemini Flash|68K|$0.04'],
      [
        'Answer delivered|244K|$1.17',
        'Retried|55K|$0.20',
        'Cancelled|2K|$0.01',
      ],
    ],
    edges = [
      [0, 0, 1, 0, 1, 2],
      [0, 0, 1, 1, 1, 0.56],
      [0, 0, 1, 2, 1, 0.76],
      [0, 1, 1, 0, 2, 2],
      [0, 1, 1, 1, 2, 0.56],
      [0, 1, 1, 2, 2, 0.76],
      [0, 2, 1, 0, 0, 3],
      [0, 2, 1, 1, 0, 0.8400000000000001],
      [0, 2, 1, 2, 0, 1.1400000000000001],
      [0, 3, 1, 0, 4, 26],
      [0, 3, 1, 1, 4, 7.280000000000001],
      [0, 3, 1, 2, 4, 9.88],
      [0, 4, 1, 0, 3, 16],
      [0, 4, 1, 1, 3, 4.48],
      [0, 4, 1, 2, 3, 6.08],
      [0, 5, 1, 0, 0, 4],
      [0, 5, 1, 1, 0, 1.12],
      [0, 5, 1, 2, 0, 1.52],
      [1, 0, 2, 0, 4, 25],
      [1, 0, 2, 1, 3, 7],
      [1, 1, 2, 0, 4, 7],
      [1, 1, 2, 1, 3, 3],
      [1, 2, 2, 0, 4, 10],
      [1, 2, 2, 2, 2, 1],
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
    <div className="ex-token-flow" style={{ width: '100%', maxWidth: 810 }}>
      <style>{\`.ex-token-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-flow *{box-sizing:border-box;min-width:0}
.ex-token-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-flow :is(button,select,summary){cursor:pointer}
.ex-token-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-flow button:hover,.ex-token-flow button[aria-pressed=true]{background:#8883}
.ex-token-flow button:disabled{opacity:.4;cursor:default}
.ex-token-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-flow .primary:hover{opacity:.84}
.ex-token-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-flow .r+.r{margin-top:9px}
.ex-token-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-flow .tabs button[aria-pressed=true],.ex-token-flow .tabs button:hover{color:inherit;background:#8883}
.ex-token-flow small,.ex-token-flow .quiet{color:var(--dim);font-weight:430}
.ex-token-flow small{font-size:11.5px}
.ex-token-flow .push{margin-left:auto}
.ex-token-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-flow progress{accent-color:var(--blue)}
.ex-token-flow :is(h2,h3,p){margin:0}
.ex-token-flow button svg{flex:none}
.ex-token-flow option{background:var(--plate)}
@container(max-width:620px){.ex-token-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-flow *{animation:none!important;transition:none!important}}
.ex-token-flow .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-flow .line+.line{border-top:1px solid var(--line)}.ex-token-flow button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-flow .strip{overflow:auto}.ex-token-flow .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Answer a refund question</b>
          <span className="push" />
          <Tabs names="Tokens|$" value={tab} set={T} />
        </Row>
        <hr />
        <p>
          <b className="big">{tab ? '$1.38' : '301K'}</b>{' '}
          <small>{tab ? 'cost' : 'tokens'} · last run 301K</small>
        </p>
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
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
export default function TokenForecast({ onAction }) {
  const [year, Y] = useState(0),
    [at, A] = useState(16)
  const data = [
    1, 1, 1.2, 1.3, 1.5, 1.7, 2, 2.2, 2.5, 2.9, 3.2, 3.7, 4, 4.8, 5.7, 6.4, 7.4,
    8, 8.4, 8.8, 9.1, 9.4, 9.7, 9.8,
  ]
  const path = (a, b) =>
    data
      .slice(a, b)
      .map((v, i) => (i + a) * 20 + ',' + (190 - v * 15))
      .join(' ')
  return (
    <div className="ex-token-forecast" style={{ width: '100%', maxWidth: 610 }}>
      <style>{\`.ex-token-forecast{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-forecast *{box-sizing:border-box;min-width:0}
.ex-token-forecast :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-forecast :is(button,select,summary){cursor:pointer}
.ex-token-forecast button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-forecast button:hover,.ex-token-forecast button[aria-pressed=true]{background:#8883}
.ex-token-forecast button:disabled{opacity:.4;cursor:default}
.ex-token-forecast .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-forecast .primary:hover{opacity:.84}
.ex-token-forecast .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-forecast .r+.r{margin-top:9px}
.ex-token-forecast .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-forecast .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-forecast .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-forecast .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-forecast .tabs button[aria-pressed=true],.ex-token-forecast .tabs button:hover{color:inherit;background:#8883}
.ex-token-forecast small,.ex-token-forecast .quiet{color:var(--dim);font-weight:430}
.ex-token-forecast small{font-size:11.5px}
.ex-token-forecast .push{margin-left:auto}
.ex-token-forecast .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-forecast hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-forecast progress{accent-color:var(--blue)}
.ex-token-forecast :is(h2,h3,p){margin:0}
.ex-token-forecast button svg{flex:none}
.ex-token-forecast option{background:var(--plate)}
@container(max-width:620px){.ex-token-forecast .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-forecast .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-forecast *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>Agent Token Forecast 2026</b>
          <div className="push">
            <Tabs names="6 months|12 months" value={year} set={Y} />
          </div>
        </Row>
        <svg
          viewBox="0 0 460 210"
          style={{ width: '100%' }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            A(
              Math.max(
                0,
                Math.min(23, Math.round(((e.clientX - r.left) / r.width) * 23)),
              ),
            )
          }}
        >
          {[10, 55, 100, 145, 190].map((y) => (
            <path key={y} d={'M0 ' + y + 'h460'} stroke="#8883" />
          ))}
          <polygon points="320,79 460,9 460,72" fill="#b189ff24" />
          <polyline points={path(0, 13)} fill="none" stroke="#9794c8" />
          <polyline
            points={path(12, 17)}
            fill="none"
            stroke="#ff5599"
            strokeWidth="2"
          />
          <polyline
            points={path(16, 24)}
            strokeDasharray="4 4"
            fill="none"
            stroke="#b589ff"
          />
          <path d={'M' + at * 20 + ' 5v185'} stroke="#8887" />
          <circle cx={at * 20} cy={190 - data[at] * 15} r="4" fill="#ff739a" />
        </svg>
        <Row style={{ justifyContent: 'space-between' }}>
          {(year ? 'Jan Mar May Jul Sep Nov' : 'Jul Aug Sep Oct Nov Dec')
            .split(' ')
            .map((t) => (
              <small key={t}>{t}</small>
            ))}
        </Row>
        <hr />
        <Grid n={3}>
          {['Selected period', 'Year-end forecast', 'Since rollout'].map(
            (t, i) => (
              <div className="box" key={t}>
                <small>{t}</small>
                <h2>{[data[at] + 'M', '9.8M', '+80%'][i]}</h2>
              </div>
            ),
          )}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-tool-access-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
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
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
    }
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
export default function ToolAccessMap() {
  const [active, set] = useState(1),
    [detail, select] = useState(''),
    [runs, replay] = useState(0),
    left = [
      'GitHub|Last call 7.8s',
      'Terminal|Last call 10s',
      'Stripe|Last call 5.2s',
      'Figma|Last call 1.2s',
      'Database|Last call 280ms',
    ],
    right = [
      'Web search|Not used yet',
      'Notion|No access',
      'Slack|No access',
      'HubSpot|No access',
    ],
    names = ['Researcher', 'Coder', 'Writer', 'Analyst']
  function list(data) {
    return (
      <div className="stack">
        {data.map((x) => (
          <button
            className="node"
            style={{ padding: 9 }}
            key={x}
            aria-pressed={detail === x}
            onClick={() => select(x)}
          >
            <b>◈　{x.split('|')[0]}</b>
            <br />
            <small>{x.split('|')[1]}</small>
          </button>
        ))}
      </div>
    )
  }
  return (
    <div className="demo-tool-access-map">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Tool access</b>
          <small className="end">6/9 tools · {10 + runs} calls</small>
        </div>
        <Tabs labels={names} value={active} onChange={set} />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            alignItems: 'center',
            gap: '7%',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires
            paths={[
              ...left.map((x, i) => [25, 10 + 20 * i, 45, 50]),
              ...right.map((x, i) => [
                54,
                50,
                76,
                ((i + 0.5) * 100) / right.length,
                i > 0 && right.length === 4 ? '#444' : '#388ad2',
              ]),
            ]}
          />
          {list(left)}
          <div className="node">
            <b>⠿　{names[active]}</b>
            <p>
              <small>
                {
                  [
                    'Research pricing',
                    'Build the pricing page and wire up checkout',
                    'Draft copy',
                    'Check margins',
                  ][active]
                }
              </small>
            </p>
          </div>
          {list(right)}
        </div>
        {detail && (
          <div className="tile row wrap">
            {detail.replace('|', ' · ')}
            {left.includes(detail) && (
              <button onClick={() => replay(runs + 1)}>Replay · {runs}</button>
            )}
            <button className="end" onClick={() => select('')}>
              Close
            </button>
          </div>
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
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
export default function ToolActivity({ onAction }) {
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
  const [open, O] = useState(false),
    data = [
      170, 151, 75, 128, 212, 203, 285, 168, 190, 124, 159, 131, 108, 149, 184,
      165, 182, 104, 199, 156, 202, 166, 112, 152, 183, 169, 153, 123,
    ]
  return (
    <div className="ex-tool-activity" style={{ width: '100%', maxWidth: 490 }}>
      <style>{\`.ex-tool-activity{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-activity *{box-sizing:border-box;min-width:0}
.ex-tool-activity :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-activity :is(button,select,summary){cursor:pointer}
.ex-tool-activity button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-activity button:hover,.ex-tool-activity button[aria-pressed=true]{background:#8883}
.ex-tool-activity button:disabled{opacity:.4;cursor:default}
.ex-tool-activity .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-activity .primary:hover{opacity:.84}
.ex-tool-activity .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-activity .r+.r{margin-top:9px}
.ex-tool-activity .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-activity .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-activity .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-activity .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-activity .tabs button[aria-pressed=true],.ex-tool-activity .tabs button:hover{color:inherit;background:#8883}
.ex-tool-activity small,.ex-tool-activity .quiet{color:var(--dim);font-weight:430}
.ex-tool-activity small{font-size:11.5px}
.ex-tool-activity .push{margin-left:auto}
.ex-tool-activity .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-activity hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-activity progress{accent-color:var(--blue)}
.ex-tool-activity :is(h2,h3,p){margin:0}
.ex-tool-activity button svg{flex:none}
.ex-tool-activity option{background:var(--plate)}
@container(max-width:620px){.ex-tool-activity .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-activity .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-activity *{animation:none!important;transition:none!important}}
.ex-tool-activity .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-activity .line+.line{border-top:1px solid var(--line)}.ex-tool-activity button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-activity .strip{overflow:auto}.ex-tool-activity .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Research agent activity</b>
          <button className="push" onClick={() => O(!open)}>
            {open ? 'Close' : 'Open →'}
          </button>
        </Row>
        <hr />
        <Grid>
          <div>
            <small>{at < 0 ? 'TODAY · 132' : 'DAY ' + ((at % 14) + 1)}</small>
            <p>
              <b className="big">{at < 0 ? '1,902' : data[at % 28]}</b> calls
            </p>
            <small>14 days · 5 tools</small>
          </div>
          <div
            style={{
              display: 'grid',
              gap: 6,
              gridTemplateColumns: 'repeat(14,1fr)',
            }}
          >
            {Array.from({ length: 70 }, (_, i) => (
              <button
                key={i}
                aria-label={
                  'Inspect tool ' +
                  (Math.floor(i / 14) + 1) +
                  ' day ' +
                  ((i % 14) + 1)
                }
                style={{
                  background: [0, 2, 1, 4, 3].map((j) => colors[j])[
                    Math.floor(i / 14)
                  ],
                  opacity:
                    at === i
                      ? 1
                      : data[i % 28] < 105 + Math.floor(i / 14) * 20
                        ? 0.16
                        : 0.85,
                  padding: 0,
                  height: 9,
                  borderRadius: 4,
                }}
                onClick={() => pick(i)}
              />
            ))}
          </div>
        </Grid>
        {open &&
          ['Search', 'Read', 'Fetch', 'Write', 'Shell'].map((s, i) => (
            <div className="line" key={s}>
              {s}
              <span className="push">{[620, 475, 355, 302, 150][i]}</span>
            </div>
          ))}
      </div>
    </div>
  )
}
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
export default function ToolCallsNetwork({ onAction }) {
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
      'shell.run · pnpm test',
      'browser.open · staging',
      'gpt-5 mini · audit',
      'github.create_pull_request',
      'claude-sonnet · draft',
      'notion.fetch_page',
      'github.search_code',
      'claude-opus · review',
      'gemini-pro · check',
      'browser.open · app',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-tool-calls-network"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{\`.ex-tool-calls-network{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-calls-network *{box-sizing:border-box;min-width:0}
.ex-tool-calls-network :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-calls-network :is(button,select,summary){cursor:pointer}
.ex-tool-calls-network button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-calls-network button:hover,.ex-tool-calls-network button[aria-pressed=true]{background:#8883}
.ex-tool-calls-network button:disabled{opacity:.4;cursor:default}
.ex-tool-calls-network .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-calls-network .primary:hover{opacity:.84}
.ex-tool-calls-network .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-calls-network .r+.r{margin-top:9px}
.ex-tool-calls-network .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-calls-network .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-calls-network .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-calls-network .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-calls-network .tabs button[aria-pressed=true],.ex-tool-calls-network .tabs button:hover{color:inherit;background:#8883}
.ex-tool-calls-network small,.ex-tool-calls-network .quiet{color:var(--dim);font-weight:430}
.ex-tool-calls-network small{font-size:11.5px}
.ex-tool-calls-network .push{margin-left:auto}
.ex-tool-calls-network .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-calls-network hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-calls-network progress{accent-color:var(--blue)}
.ex-tool-calls-network :is(h2,h3,p){margin:0}
.ex-tool-calls-network button svg{flex:none}
.ex-tool-calls-network option{background:var(--plate)}
@container(max-width:620px){.ex-tool-calls-network .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-calls-network .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-calls-network *{animation:none!important;transition:none!important}}
.ex-tool-calls-network .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-calls-network .line+.line{border-top:1px solid var(--line)}.ex-tool-calls-network button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-calls-network .strip{overflow:auto}.ex-tool-calls-network .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-tool-calls-network .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-tool-calls-network .span{height:30px;display:flex;align-items:center}.ex-tool-calls-network .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>All 30</b>
          <Tabs names="All|Tools|LLM|Errors" value={mode} set={M} />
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
              const start = (i * 80) / runs.length,
                width = 6 + (i % 4) * 3
              const color = colors[i === 8 ? 2 : i % 5]
              if (
                !s.toLowerCase().includes(q.toLowerCase()) ||
                (mode === 3 && i !== 1) ||
                (mode === 2 && ![2, 4, 7, 8].includes(i)) ||
                (mode === 1 && [2, 4, 7, 8].includes(i))
              )
                return null
              return (
                <div key={s} className="span" style={{}}>
                  <small style={{ width: '32%', color: 'inherit' }}>
                    {s} {i === 8 ? ' !' : ''}
                  </small>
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
                      {width}s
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
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function TraceWaterfall({ onAction }) {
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
      'Plan the launch',
      'Researcher',
      'Writer',
      'Coder',
      'Create branch',
      'Write pricing page',
      'Create price',
      'Run checkout tests',
      'Fix coupon handling',
      'Run tests again',
      'Open pull request',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-trace-waterfall"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{\`.ex-trace-waterfall{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-trace-waterfall *{box-sizing:border-box;min-width:0}
.ex-trace-waterfall :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-trace-waterfall :is(button,select,summary){cursor:pointer}
.ex-trace-waterfall button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-trace-waterfall button:hover,.ex-trace-waterfall button[aria-pressed=true]{background:#8883}
.ex-trace-waterfall button:disabled{opacity:.4;cursor:default}
.ex-trace-waterfall .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-trace-waterfall .primary:hover{opacity:.84}
.ex-trace-waterfall .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-trace-waterfall .r+.r{margin-top:9px}
.ex-trace-waterfall .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-trace-waterfall .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-trace-waterfall .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-trace-waterfall .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-trace-waterfall .tabs button[aria-pressed=true],.ex-trace-waterfall .tabs button:hover{color:inherit;background:#8883}
.ex-trace-waterfall small,.ex-trace-waterfall .quiet{color:var(--dim);font-weight:430}
.ex-trace-waterfall small{font-size:11.5px}
.ex-trace-waterfall .push{margin-left:auto}
.ex-trace-waterfall .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-trace-waterfall hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-trace-waterfall progress{accent-color:var(--blue)}
.ex-trace-waterfall :is(h2,h3,p){margin:0}
.ex-trace-waterfall button svg{flex:none}
.ex-trace-waterfall option{background:var(--plate)}
@container(max-width:620px){.ex-trace-waterfall .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-trace-waterfall .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-trace-waterfall *{animation:none!important;transition:none!important}}
.ex-trace-waterfall .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-trace-waterfall .line+.line{border-top:1px solid var(--line)}.ex-trace-waterfall button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-trace-waterfall .strip{overflow:auto}.ex-trace-waterfall .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-trace-waterfall .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-trace-waterfall .span{height:30px;display:flex;align-items:center}.ex-trace-waterfall .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Trace</b>
          <small>Launch the new pricing page by Friday</small>
          <span className="push" />
          <Tag>Live</Tag>
        </Row>
        <hr />
        <Row>
          {[
            'Duration · 1m 13s',
            'Cost · $0.49',
            'Tokens · 99.7K',
            'Tool calls · 12',
            'Errors · 1',
          ].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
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
              const start = (i * 80) / runs.length,
                width = [100, 12, 34, 33, 63, 4, 21, 8, 8, 10, 8, 9][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div key={s} className="span" style={{}}>
                  <small style={{ width: '32%', color: 'inherit' }}>
                    {s} {i === 8 ? ' !' : ''}
                  </small>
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
                      {width}s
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
