'use client'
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
      <style>{`.ex-client-context{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}</style>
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
