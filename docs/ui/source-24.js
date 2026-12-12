System.register([],(function(e,t){"use strict";return{execute:(function(){e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
