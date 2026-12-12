System.register([],(function(e,i){"use strict";return{execute:(function(){e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function ClientContext({ onAction }) {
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
  const [client, C] = useState(0),
    [notes, N] = useState([
      [
        'CFO requested the monthly report in EUR.',
        'Reviewed project milestones.',
        'Added the Q3 forecast.',
      ],
      ['Updated onboarding plan.'],
    ]),
    [text, D] = useState(''),
    [filter, F] = useState(''),
    [tab, T] = useState(0)
  return (
    <div className="ex-client-context" style={{ width: '100%', maxWidth: 930 }}>
      <style>{\`.ex-client-context{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-client-context *{box-sizing:border-box;min-width:0}
.ex-client-context :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-client-context :is(button,select,summary){cursor:pointer}
.ex-client-context button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-client-context button:hover,.ex-client-context button[aria-pressed=true]{background:#8883}
.ex-client-context button:disabled{opacity:.4;cursor:default}
.ex-client-context .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-client-context .primary:hover{opacity:.84}
.ex-client-context .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-client-context .r+.r{margin-top:9px}
.ex-client-context .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-client-context .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-client-context .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-client-context .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-client-context .tabs button[aria-pressed=true],.ex-client-context .tabs button:hover{color:inherit;background:#8883}
.ex-client-context small,.ex-client-context .quiet{color:var(--dim);font-weight:430}
.ex-client-context small{font-size:11.5px}
.ex-client-context .push{margin-left:auto}
.ex-client-context .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-client-context hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-client-context progress{accent-color:var(--blue)}
.ex-client-context :is(h2,h3,p){margin:0}
.ex-client-context button svg{flex:none}
.ex-client-context option{background:var(--plate)}
@container(max-width:620px){.ex-client-context .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-client-context .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-client-context *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <Tag>◆</Tag>
        <h2>{client ? 'Lumen Labs' : 'Northwind Logistics'}</h2>
        <small className="push">Synced 3m ago</small>
        <button
          onClick={() => {
            C(1 - client)
            F('')
            D('')
          }}
        >
          Switch client
        </button>
      </Row>
      <hr />
      <Grid n={4}>
        {['MRR', 'Cash', 'Gross margin', 'Net burn'].map((name, i) => (
          <div className="box" key={name}>
            <small>{name}</small>
            <h2>
              {
                (client
                  ? ['$67k', '$882k', '52%', '$32k']
                  : ['€48.2k', '€612k', '64.1%', '€36k'])[i]
              }
            </h2>
            <Spark values={line(i + client)} h={32} />
          </div>
        ))}
      </Grid>
      <hr />
      <Row>
        <Tabs names="Context|Reports|Financials|Settings" value={tab} set={T} />
        <input
          className="push"
          placeholder="Search"
          value={filter}
          onChange={(e) => F(e.target.value)}
        />
      </Row>
      <br />
      {tab === 0 ? (
        <>
          <div className="box">
            <textarea
              style={{ width: '100%' }}
              placeholder="Add a goal, request or decision…"
              value={text}
              onChange={(e) => D(e.target.value)}
            />
            <button
              disabled={!text.trim()}
              onClick={() => {
                N(notes.map((a, i) => (client === i ? [text, ...a] : a)))
                D('')
                F('')
              }}
            >
              ＋ Add context
            </button>
          </div>
          {notes[client]
            .filter((n) => n.toLowerCase().includes(filter.toLowerCase()))
            .map((t, i) => (
              <div key={i}>
                <hr />
                <small>{i % 2 ? 'Jonas Weber' : 'Lena Hart'} · Today</small>
                <p>{t}</p>
              </div>
            ))}
        </>
      ) : tab === 3 ? (
        <label>
          <input type="checkbox" defaultChecked /> Monthly reports
        </label>
      ) : (
        <Plot series={[line(client + tab, 20)]} />
      )}
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function InvoiceCredit({ onAction }) {
  const [view, V] = useState(0),
    [sel, S] = useState([0]),
    [saved, D] = useState(false)
  const products = [
    ['Platform subscription', 4999],
    ['Team seats', 3200],
    ['Data processing', 3160.68],
  ]
  const money = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  const total = products.reduce(
    (n, [, v], i) => (!view || sel.includes(i) ? n + v : n),
    0,
  )
  return (
    <div className="ex-invoice-credit" style={{ width: '100%', maxWidth: 760 }}>
      <style>{\`.ex-invoice-credit{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-invoice-credit *{box-sizing:border-box;min-width:0}
.ex-invoice-credit :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-invoice-credit :is(button,select,summary){cursor:pointer}
.ex-invoice-credit button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-invoice-credit button:hover,.ex-invoice-credit button[aria-pressed=true]{background:#8883}
.ex-invoice-credit button:disabled{opacity:.4;cursor:default}
.ex-invoice-credit .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-invoice-credit .primary:hover{opacity:.84}
.ex-invoice-credit .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-invoice-credit .r+.r{margin-top:9px}
.ex-invoice-credit .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-invoice-credit .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-invoice-credit .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-invoice-credit .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-invoice-credit .tabs button[aria-pressed=true],.ex-invoice-credit .tabs button:hover{color:inherit;background:#8883}
.ex-invoice-credit small,.ex-invoice-credit .quiet{color:var(--dim);font-weight:430}
.ex-invoice-credit small{font-size:11.5px}
.ex-invoice-credit .push{margin-left:auto}
.ex-invoice-credit .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-invoice-credit hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-invoice-credit progress{accent-color:var(--blue)}
.ex-invoice-credit :is(h2,h3,p){margin:0}
.ex-invoice-credit button svg{flex:none}
.ex-invoice-credit option{background:var(--plate)}
@container(max-width:620px){.ex-invoice-credit .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-invoice-credit .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-invoice-credit *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <Tabs names="Invoice|Credit note" value={view} set={V} />
        <button className="push" onClick={() => window.print()}>
          Print
        </button>
        <button
          disabled={!total}
          onClick={() => {
            if (view) {
              D(true)
              onAction?.(sel)
            } else V(1)
          }}
        >
          {view
            ? saved
              ? 'Credit recorded'
              : 'Issue credit'
            : 'Credit invoice'}
        </button>
      </Row>
      <br />
      <div className="box">
        <Row>
          <b className="big">
            {view ? '−' : ''}
            {money(total)}
          </b>
          <b className="push">● Lumen Labs, Inc.</b>
        </Row>
        <small>Due 31 Oct 2026</small>
        <br />
        <br />
        <Grid>
          <div>
            <small>FROM</small>
            <h3>Lumen Labs, Inc.</h3>Bristol
            <br />
            United Kingdom
          </div>
          <div>
            <small>TO</small>
            <h3>Northwind Logistics</h3>Hamburg
            <br />
            Germany
          </div>
        </Grid>
        <hr />
        <small>TERMS</small>
        <p>Invoice no　INV-2041</p>
        <p>Invoice date　1 Oct 2026</p>
        <hr />
        {products.map(([name, n], i) => (
          <label key={name} className="r">
            {!!view && (
              <input
                type="checkbox"
                checked={sel.includes(i)}
                onChange={() => {
                  D(false)
                  S(sel.includes(i) ? sel.filter((j) => j !== i) : [...sel, i])
                }}
              />
            )}
            {name}
            <b className="push">{money(n)}</b>
          </label>
        ))}
        <hr />
        <Row>
          Total<b className="push">{money(total)}</b>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("k",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function KpiBoard({ onAction }) {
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
  const [compare, C] = useState(false)
  const labels = ['Total revenue', 'Emails sent', 'Refunds']
  const data = ['$6,061.00', '50,786', '107']
  return (
    <div className="ex-kpi-board" style={{ width: '100%', maxWidth: 940 }}>
      <style>{\`.ex-kpi-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-kpi-board *{box-sizing:border-box;min-width:0}
.ex-kpi-board :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-kpi-board :is(button,select,summary){cursor:pointer}
.ex-kpi-board button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-kpi-board button:hover,.ex-kpi-board button[aria-pressed=true]{background:#8883}
.ex-kpi-board button:disabled{opacity:.4;cursor:default}
.ex-kpi-board .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-kpi-board .primary:hover{opacity:.84}
.ex-kpi-board .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-kpi-board .r+.r{margin-top:9px}
.ex-kpi-board .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-kpi-board .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-kpi-board .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-kpi-board .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-kpi-board .tabs button[aria-pressed=true],.ex-kpi-board .tabs button:hover{color:inherit;background:#8883}
.ex-kpi-board small,.ex-kpi-board .quiet{color:var(--dim);font-weight:430}
.ex-kpi-board small{font-size:11.5px}
.ex-kpi-board .push{margin-left:auto}
.ex-kpi-board .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-kpi-board hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-kpi-board progress{accent-color:var(--blue)}
.ex-kpi-board :is(h2,h3,p){margin:0}
.ex-kpi-board button svg{flex:none}
.ex-kpi-board option{background:var(--plate)}
@container(max-width:620px){.ex-kpi-board .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-kpi-board .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-kpi-board *{animation:none!important;transition:none!important}}
.ex-kpi-board .chartbox{display:grid;grid-template-columns:3fr 1fr;gap:10px}@container(max-width:620px){.ex-kpi-board .chartbox{grid-template-columns:1fr}}\`}</style>
      <Row>
        <h3>Dashboard</h3>
        <div className="push">
          <Tabs names="Week|Month|Quarter" value={period} set={P} />
        </div>
        <a
          download="metrics.csv"
          href={
            'data:text/csv,' +
            encodeURIComponent(
              [
                'Metric,Value',
                ...labels.map((l, i) => l + ',' + data[i].replaceAll(',', '')),
              ].join('\\n'),
            )
          }
        >
          Export ↓
        </a>
      </Row>
      <br />
      <Grid n={labels.length}>
        {labels.map((t, i) => (
          <button
            key={t}
            aria-pressed={i === metric}
            style={{ textAlign: 'left', display: 'block' }}
            onClick={() => M(i)}
          >
            <small>{t}</small>
            <div className="big">{data[i]}</div>
            <Tag color={i === 3 ? '#f47759' : '#5ac98b'}>
              {i === 3 ? '↓' : '↑'} {12 - i * 2 + period}%
            </Tag>
            <Spark values={line(i, 23)} />
          </button>
        ))}
      </Grid>
      <br />
      <div className="chartbox">
        <div className="box">
          <Row>
            <b>{labels[metric]}</b>
            <div className="push">
              <Tabs names="Line|Area|Bars" value={kind} set={K} />
            </div>
            <label>
              <input
                type="checkbox"
                checked={compare}
                onChange={() => C(!compare)}
              />
              Compare
            </label>
          </Row>
          <br />
          <Plot
            series={compare ? [line(metric), line(metric + 4)] : [line(metric)]}
            bars={kind === 2}
            fill={kind === 1}
            height={250}
            labels={['Start', period ? 'This period' : 'This week', 'Today']}
          />
        </div>
        <div className="box">
          <b>Pro license</b>
          <hr />
          <small>Licenses sold</small>
          <div className="big">883</div>
          <Spark h={135} values={line(4, 19)} />
          <small>Last period · 785</small>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function LiveSession({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  const [who, W] = useState(0),
    [messages, M] = useState([
      [2, 'I drafted the copy for the three plans.'],
      [2, 'Do any caps scale on the paid tiers?'],
      [1, 'Team includes 10 seats, Pro covers one.'],
      [2, 'I will include the seat count.'],
    ]),
    [text, D] = useState('')
  return (
    <div className="ex-live-session" style={{ width: '100%', maxWidth: 945 }}>
      <style>{\`.ex-live-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-live-session *{box-sizing:border-box;min-width:0}
.ex-live-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-live-session :is(button,select,summary){cursor:pointer}
.ex-live-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-live-session button:hover,.ex-live-session button[aria-pressed=true]{background:#8883}
.ex-live-session button:disabled{opacity:.4;cursor:default}
.ex-live-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-live-session .primary:hover{opacity:.84}
.ex-live-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-live-session .r+.r{margin-top:9px}
.ex-live-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-live-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-live-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-live-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-live-session .tabs button[aria-pressed=true],.ex-live-session .tabs button:hover{color:inherit;background:#8883}
.ex-live-session small,.ex-live-session .quiet{color:var(--dim);font-weight:430}
.ex-live-session small{font-size:11.5px}
.ex-live-session .push{margin-left:auto}
.ex-live-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-live-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-live-session progress{accent-color:var(--blue)}
.ex-live-session :is(h2,h3,p){margin:0}
.ex-live-session button svg{flex:none}
.ex-live-session option{background:var(--plate)}
@container(max-width:620px){.ex-live-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-live-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-live-session *{animation:none!important;transition:none!important}}
.ex-live-session .session{display:grid;grid-template-columns:1.7fr 1fr;gap:18px}@container(max-width:580px){.ex-live-session .session{grid-template-columns:auto}}\`}</style>
      <div className="session">
        <div>
          <Tabs value={who} set={W} names="Everyone|Researcher|Writer" />
          <hr />
          {messages.map(
            ([n, t], i) =>
              (!who || n === who || n === 0) && (
                <div style={{ marginBottom: 15 }} key={i}>
                  <Row>
                    <Tag>✦</Tag>
                    {n ? names[n] : 'You'}
                    <small>14:0{i}</small>
                  </Row>
                  <p className="box">{t}</p>
                </div>
              ),
          )}
          <form
            className="r"
            onSubmit={(e) => {
              e.preventDefault()
              if (text.trim()) {
                M([...messages, [0, text]])
                D('')
                onAction?.(text)
              }
            }}
          >
            <input
              style={{ flex: 1 }}
              value={text}
              onChange={(e) => D(e.target.value)}
              placeholder="Message the team"
            />
            <button>Send ↑</button>
          </form>
        </div>
        <div>
          <div className="box">
            <b>Team plan</b>
            <hr />
            {steps.slice(0, 4).map((t, i) => (
              <label key={t} className="r">
                <input
                  type="checkbox"
                  checked={statuses[i] === 'Done'}
                  onChange={() =>
                    S(
                      statuses.map((s, j) =>
                        i === j ? (s === 'Done' ? 'Running' : 'Done') : s,
                      ),
                    )
                  }
                />
                {t}
              </label>
            ))}
          </div>
          <br />
          <div className="box">
            <b>Shared context</b>
            <div className="big">
              65.3k <small>of 200k tokens</small>
            </div>
            <Meter v={33} />
            <hr />
            System prompt　4.2k
            <br />
            Tools　10.5k
            <br />
            Files　19.2k
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function MetricsDashboard({ onAction }) {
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
  const [compare, C] = useState(false)
  const labels = ['Revenue', 'Orders', 'Avg. order', 'Refund rate']
  const data = ['$299,774', '4,547', '$65.93', '1.2%']
  return (
    <div
      className="ex-metrics-dashboard"
      style={{ width: '100%', maxWidth: 940 }}
    >
      <style>{\`.ex-metrics-dashboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-metrics-dashboard *{box-sizing:border-box;min-width:0}
.ex-metrics-dashboard :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-metrics-dashboard :is(button,select,summary){cursor:pointer}
.ex-metrics-dashboard button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-metrics-dashboard button:hover,.ex-metrics-dashboard button[aria-pressed=true]{background:#8883}
.ex-metrics-dashboard button:disabled{opacity:.4;cursor:default}
.ex-metrics-dashboard .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-metrics-dashboard .primary:hover{opacity:.84}
.ex-metrics-dashboard .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-metrics-dashboard .r+.r{margin-top:9px}
.ex-metrics-dashboard .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-metrics-dashboard .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-metrics-dashboard .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-metrics-dashboard .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-metrics-dashboard .tabs button[aria-pressed=true],.ex-metrics-dashboard .tabs button:hover{color:inherit;background:#8883}
.ex-metrics-dashboard small,.ex-metrics-dashboard .quiet{color:var(--dim);font-weight:430}
.ex-metrics-dashboard small{font-size:11.5px}
.ex-metrics-dashboard .push{margin-left:auto}
.ex-metrics-dashboard .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-metrics-dashboard hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-metrics-dashboard progress{accent-color:var(--blue)}
.ex-metrics-dashboard :is(h2,h3,p){margin:0}
.ex-metrics-dashboard button svg{flex:none}
.ex-metrics-dashboard option{background:var(--plate)}
@container(max-width:620px){.ex-metrics-dashboard .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-metrics-dashboard .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-metrics-dashboard *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <h3>Sales</h3>
        <div className="push">
          <Tabs names="Week|Month|Quarter" value={period} set={P} />
        </div>
        <a
          download="metrics.csv"
          href={
            'data:text/csv,' +
            encodeURIComponent(
              [
                'Metric,Value',
                ...labels.map((l, i) => l + ',' + data[i].replaceAll(',', '')),
              ].join('\\n'),
            )
          }
        >
          Export ↓
        </a>
      </Row>
      <br />
      <Grid n={labels.length}>
        {labels.map((t, i) => (
          <button
            key={t}
            aria-pressed={i === metric}
            style={{ textAlign: 'left', display: 'block' }}
            onClick={() => M(i)}
          >
            <small>{t}</small>
            <div className="big">{data[i]}</div>
            <Tag color={i === 3 ? '#f47759' : '#5ac98b'}>
              {i === 3 ? '↓' : '↑'} {12 - i * 2 + period}%
            </Tag>
          </button>
        ))}
      </Grid>
      <br />
      <div className="chartbox">
        <div className="box">
          <Row>
            <b>{labels[metric]}</b>
            <div className="push">
              <Tabs names="Line|Area|Bars" value={kind} set={K} />
            </div>
            <label>
              <input
                type="checkbox"
                checked={compare}
                onChange={() => C(!compare)}
              />
              Compare
            </label>
          </Row>
          <br />
          <Plot
            series={compare ? [line(metric), line(metric + 4)] : [line(metric)]}
            bars={kind === 2}
            fill={kind === 1}
            height={250}
            labels={['Start', period ? 'This period' : 'This week', 'Today']}
          />
        </div>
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
export default function MissionControl({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  const [filter, F] = useState(0),
    filters = ['All', 'Running', 'Needs you', 'Failed']
  return (
    <div
      className="ex-mission-control"
      style={{ width: '100%', maxWidth: 960 }}
    >
      <style>{\`.ex-mission-control{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-mission-control *{box-sizing:border-box;min-width:0}
.ex-mission-control :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-mission-control :is(button,select,summary){cursor:pointer}
.ex-mission-control button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-mission-control button:hover,.ex-mission-control button[aria-pressed=true]{background:#8883}
.ex-mission-control button:disabled{opacity:.4;cursor:default}
.ex-mission-control .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-mission-control .primary:hover{opacity:.84}
.ex-mission-control .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-mission-control .r+.r{margin-top:9px}
.ex-mission-control .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-mission-control .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-mission-control .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-mission-control .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-mission-control .tabs button[aria-pressed=true],.ex-mission-control .tabs button:hover{color:inherit;background:#8883}
.ex-mission-control small,.ex-mission-control .quiet{color:var(--dim);font-weight:430}
.ex-mission-control small{font-size:11.5px}
.ex-mission-control .push{margin-left:auto}
.ex-mission-control .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-mission-control hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-mission-control progress{accent-color:var(--blue)}
.ex-mission-control :is(h2,h3,p){margin:0}
.ex-mission-control button svg{flex:none}
.ex-mission-control option{background:var(--plate)}
@container(max-width:620px){.ex-mission-control .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-mission-control .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-mission-control *{animation:none!important;transition:none!important}}
.ex-mission-control .agentsGrid{display:grid;grid-template-columns:2fr 1fr;gap:10px}@container(max-width:630px){.ex-mission-control .agentsGrid{grid-template-columns:1fr}}\`}</style>
      <Row>
        <b>Mission control</b>
        <div className="push">
          <Tabs names={filters.join('|')} value={filter} set={F} />
        </div>
      </Row>
      <br />
      <div className="box">
        <b>Since you last looked</b>
        <Plot
          series={[
            [3, 20, 72, 21, 11, 38, 8, 3, 9, 83, 25, 3, 35, 43, 29, 4, 9, 55],
          ]}
          height={92}
          labels={['1:20', '1:35', 'Now']}
          colors={['#aaa']}
          unit=""
        />
      </div>
      <br />
      <div className="agentsGrid">
        <div className="box">
          <b>Agents</b>
          <hr />
          <Grid n={2}>
            {names.map(
              (name, i) =>
                (!filter || statuses[i] === filters[filter]) && (
                  <button
                    key={name}
                    style={{ display: 'block', textAlign: 'left' }}
                    onClick={() => A(i)}
                    aria-pressed={active === i}
                  >
                    <Row>
                      <b>{name}</b>
                      <span className="push">
                        <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                      </span>
                    </Row>
                    <small>{steps[i]}</small>
                    <br />
                    <Meter v={statuses[i] === 'Done' ? 100 : 28 + i * 9} />
                  </button>
                ),
            )}
          </Grid>
        </div>
        <div className="box">
          <b>{active === null ? 'Needs you' : names[active]}</b>
          <hr />
          {steps.map(
            (t, i) =>
              (active === null
                ? ['Needs you', 'Failed'].includes(statuses[i])
                : i === active) && (
                <div className="box" key={t}>
                  {t}
                  <br />
                  <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                  {statuses[i] !== 'Done' && (
                    <button onClick={() => resolve(i)}>
                      {statuses[i] === 'Failed'
                        ? 'Retry'
                        : statuses[i] === 'Running'
                          ? 'Finish'
                          : 'Approve'}
                    </button>
                  )}
                </div>
              ),
          )}
          {active !== null && <button onClick={() => A(null)}>Close</button>}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Activity, CircleAlert, Check, Clock3, X } from 'lucide-react'
const lanes = [
  ['Launch lead', 'Plan launch', 0, 60, 'Running'],
  ['Research', 'Compare pricing', 6, 54, 'Running'],
  ['Writer', 'Write copy', 24, 36, 'Running'],
  ['Release', 'Merge checkout fix', 10, 33, 'Needs you'],
  ['Support', 'Refund customer', 38, 18, 'Needs you'],
  ['Ops', 'Rotate keys', 31, 19, 'Failed'],
  ['Designer', 'Prepare assets', 1, 28, 'Done'],
]
const palette = {
  Running: '#57b9ff',
  'Needs you': '#ffba68',
  Failed: '#ff797b',
  Done: '#59dbaf',
}
const filters = ['All', ...Object.keys(palette)]
const time = (minutes) =>
  minutes === 60 ? '10:00' : '09:' + String(minutes).padStart(2, '0')
export default function MissionTimeline({ onAction }) {
  const [status, update] = useState(lanes.map((row) => row[4]))
  const [filter, show] = useState('All')
  const [focus, pick] = useState(null)
  const ids = lanes
    .map((_, i) => i)
    .filter((i) => filter === 'All' || status[i] === filter)
  const queue =
    focus !== null
      ? [focus]
      : ids.filter((i) => ['Needs you', 'Failed'].includes(status[i]))
  function resolve(i) {
    update(
      status.map((s, j) =>
        j !== i ? s : s === 'Running' ? 'Done' : 'Running',
      ),
    )
    pick(null)
    onAction?.(i)
  }
  return (
    <section className="missions-clock">
      <style>{css}</style>
      <div className="mc-wrap">
        <header>
          <Activity size={19} color="#57b9ff" />
          <b>Mission timeline</b>
          <div>
            {filters.map((f) => (
              <button
                type="button"
                key={f}
                aria-pressed={filter === f}
                onClick={() => {
                  show(f)
                  pick(null)
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </header>
        <div className="mc-layout">
          <div className="mc-chart">
            <div className="mc-row mc-scale">
              <strong>{ids.length} agents</strong>
              <div>
                {[0, 15, 30, 45, 60].map((t) => (
                  <small key={t}>{time(t)}</small>
                ))}
              </div>
            </div>
            <div className="mc-row mc-hist">
              <small>Active</small>
              <div>
                {Array.from({ length: 60 }, (_, t) => {
                  const count = ids.filter(
                    (i) => lanes[i][2] <= t && lanes[i][2] + lanes[i][3] > t,
                  ).length
                  return (
                    <i
                      key={t}
                      title={time(t) + ' · ' + count + ' agents'}
                      style={{ height: (count / lanes.length) * 100 + '%' }}
                    />
                  )
                })}
              </div>
            </div>
            {ids.map((i) => {
              const [name, task, start, duration] = lanes[i]
              return (
                <button
                  className="mc-row mc-lane"
                  key={i}
                  style={{ '--lane': palette[status[i]] }}
                  aria-pressed={focus === i}
                  type="button"
                  onClick={() => pick(i === focus ? null : i)}
                  title={task + ' · ' + status[i]}
                >
                  <strong>{name}</strong>
                  <span>
                    <span
                      style={{
                        left: (start / 60) * 100 + '%',
                        width: (duration / 60) * 100 + '%',
                      }}
                    >
                      {task}
                    </span>
                  </span>
                </button>
              )
            })}
            {!ids.length && <p>No agents match this filter.</p>}
          </div>
          <aside>
            <header>
              {focus === null ? (
                <>
                  <CircleAlert size={16} />
                  Review queue <small>{queue.length}</small>
                </>
              ) : (
                <>
                  Task details
                  <button
                    aria-label="Close details"
                    type="button"
                    onClick={() => pick(null)}
                  >
                    <X size={16} />
                  </button>
                </>
              )}
            </header>
            {queue.map((i) => (
              <div className="mc-decision" key={i}>
                <small style={{ color: palette[status[i]] }}>
                  {lanes[i][0]} · {status[i]}
                </small>
                <b>{lanes[i][1]}</b>
                <small>
                  <Clock3 size={12} />
                  {time(lanes[i][2])} · {lanes[i][3]} min
                </small>
                {status[i] !== 'Done' && (
                  <button type="button" onClick={() => resolve(i)}>
                    {status[i] === 'Failed'
                      ? 'Retry'
                      : status[i] === 'Running'
                        ? 'Finish'
                        : 'Approve'}
                  </button>
                )}
              </div>
            ))}
            {!queue.length && (
              <p>
                <Check size={16} /> Nothing to review
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
const css = /* css */ \`
.missions-clock{container-type:inline-size;width:min(100%,1040px);font:500 13px/1.45 system-ui,sans-serif;letter-spacing:-.01em;text-align:left;font-variant-numeric:tabular-nums;color:#f0f2f6;--dim:#a5aebe;--line:#ffffff14}
.missions-clock *{box-sizing:border-box;min-width:0}
.missions-clock .mc-wrap{background:#171a20;border-radius:16px;padding:clamp(12px,2.4cqw,24px)}
.missions-clock :is(header,header div,small,p){display:flex;align-items:center;gap:7px}
.missions-clock header{font-size:15px;font-weight:640;flex-wrap:wrap}
.missions-clock header div{margin-left:auto;gap:3px;flex-wrap:wrap}
.missions-clock :is(small,p){color:var(--dim);font-weight:450;font-size:12px}
.missions-clock button{border:0;background:#ffffff0e;color:inherit;border-radius:7px;cursor:pointer;font:inherit;font-size:12px;padding:6px 10px}
.missions-clock header div button{background:transparent;color:var(--dim)}
.missions-clock button:is(:hover,[aria-pressed=true]){background:#ffffff14;color:white}
.mc-layout{display:grid;grid-template-columns:1fr 25%;gap:18px;margin-top:20px}
.missions-clock .mc-row{display:grid;width:100%;align-items:center;grid-template-columns:106px 1fr}
.mc-scale>div,.mc-hist>div{display:flex;align-items:end;justify-content:space-between}
.mc-hist{margin:12px 0 18px}
.mc-hist>div{height:46px;gap:2px}
.mc-hist i{flex:1;background:linear-gradient(#6bc6ff,#286fba);border-radius:2px 2px 0 0;transition:height .24s}
.missions-clock .mc-lane{text-align:left;background:none;padding:0;border-top:1px solid var(--line);border-radius:0}
.mc-lane strong{display:flex;align-items:center;gap:7px;font-weight:550}
.mc-lane strong:before{content:'';background:var(--lane);width:7px;height:7px;border-radius:50%}
.mc-lane>span{position:relative;display:block;height:48px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 25%);border-right:1px solid var(--line)}
.mc-lane>span>span{position:absolute;top:9px;background:color-mix(in srgb,var(--lane) 15%,#171a20);border-left:3px solid var(--lane);padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:5px}
.missions-clock aside{border-radius:12px;background:#20242c;padding:15px}
.missions-clock aside header{font-size:13px}
.missions-clock aside header :is(button,small){margin-left:auto}
.mc-decision{border-top:1px solid var(--line);padding-top:12px;margin-top:12px;display:grid;gap:5px}
.mc-decision button{justify-self:start;margin-top:4px}
@container(max-width:760px){.mc-layout{grid-template-columns:1fr}.missions-clock header div{margin-left:0}.missions-clock header div button{padding:6px}.missions-clock .mc-row{grid-template-columns:88px 1fr}.mc-scale small{font-size:10px}}
@container(max-width:480px){.missions-clock .mc-row{grid-template-columns:1fr}.mc-row.mc-lane{padding-top:9px}.mc-lane>span{height:42px}.mc-lane>span>span{padding:4px}.mc-row>strong,.mc-hist>small{margin-bottom:5px}}
@media(prefers-reduced-motion:reduce){.mc-hist i{transition:none}}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const marks = {
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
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
export default function PricingPlans({ onAction }) {
  const [year, Y] = useState(1),
    [selected, S] = useState(-1)
  return (
    <div className="ex-pricing-plans" style={{ width: '100%', maxWidth: 910 }}>
      <style>{\`.ex-pricing-plans{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-pricing-plans *{box-sizing:border-box;min-width:0}
.ex-pricing-plans :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-pricing-plans :is(button,select,summary){cursor:pointer}
.ex-pricing-plans button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-pricing-plans button:hover,.ex-pricing-plans button[aria-pressed=true]{background:#8883}
.ex-pricing-plans button:disabled{opacity:.4;cursor:default}
.ex-pricing-plans .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-pricing-plans .primary:hover{opacity:.84}
.ex-pricing-plans .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-pricing-plans .r+.r{margin-top:9px}
.ex-pricing-plans .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-pricing-plans .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-pricing-plans .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-pricing-plans .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-pricing-plans .tabs button[aria-pressed=true],.ex-pricing-plans .tabs button:hover{color:inherit;background:#8883}
.ex-pricing-plans small,.ex-pricing-plans .quiet{color:var(--dim);font-weight:430}
.ex-pricing-plans small{font-size:11.5px}
.ex-pricing-plans .push{margin-left:auto}
.ex-pricing-plans .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-pricing-plans hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-pricing-plans progress{accent-color:var(--blue)}
.ex-pricing-plans :is(h2,h3,p){margin:0}
.ex-pricing-plans button svg{flex:none}
.ex-pricing-plans option{background:var(--plate)}
@container(max-width:620px){.ex-pricing-plans .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-pricing-plans .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-pricing-plans *{animation:none!important;transition:none!important}}
\`}</style>
      <center>
        <h2>Choose your plan</h2>
        <p className="quiet">Start with a 14-day trial</p>
        <br />
        <Tabs names="Monthly|Yearly −20%" value={year} set={Y} />
      </center>
      <br />
      <Grid n={3}>
        {['Starter', 'Growth', 'Scale'].map((name, i) => (
          <div key={name} className="box">
            <Row>
              {name}
              {i === 1 && <Tag>Popular</Tag>}
            </Row>
            <div className="big">
              \${' '}
              {
                [
                  [30, 99, 249],
                  [24, 79, 199],
                ][year][i]
              }{' '}
              <small>per month</small>
            </div>
            <small>Billed {year ? 'annually' : 'monthly'}</small>
            <br />
            <br />
            <button
              style={{ width: '100%' }}
              className={i === 1 ? 'primary' : ''}
              onClick={() => {
                S(i)
                onAction?.({ name, year })
              }}
            >
              {selected === i ? 'Selected ✓' : 'Start free trial'}
            </button>
            <hr />
            {['Monthly visitors', 'Seats', 'Workspaces'].map((t, j) => (
              <Row key={t}>
                {t}
                <b className="push">
                  {
                    [
                      ['10k', '100k', '1M'],
                      [2, 10, 'Unlimited'],
                      [1, 3, 10],
                    ][j][i]
                  }
                </b>
              </Row>
            ))}
            <hr />
            <details open>
              <summary>Plan details</summary>
              <br />
              <Row>
                {logo('notion-icon')}
                {logo('slack-icon')}
                {logo('figma')}
              </Row>
              <hr />✓ Unlimited dashboards
              <br />✓ Custom domains
              <br />
              {i > 0 && '✓ API access'}
            </details>
          </div>
        ))}
      </Grid>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
