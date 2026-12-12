System.register([],(function(e,t){"use strict";return{execute:(function(){e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function MissionTimeline({ onAction }) {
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
      className="ex-mission-timeline"
      style={{ width: '100%', maxWidth: 960 }}
    >
      <style>{\`.ex-mission-timeline{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-mission-timeline *{box-sizing:border-box;min-width:0}
.ex-mission-timeline :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-mission-timeline :is(button,select,summary){cursor:pointer}
.ex-mission-timeline button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-mission-timeline button:hover,.ex-mission-timeline button[aria-pressed=true]{background:#8883}
.ex-mission-timeline button:disabled{opacity:.4;cursor:default}
.ex-mission-timeline .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-mission-timeline .primary:hover{opacity:.84}
.ex-mission-timeline .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-mission-timeline .r+.r{margin-top:9px}
.ex-mission-timeline .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-mission-timeline .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-mission-timeline .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-mission-timeline .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-mission-timeline .tabs button[aria-pressed=true],.ex-mission-timeline .tabs button:hover{color:inherit;background:#8883}
.ex-mission-timeline small,.ex-mission-timeline .quiet{color:var(--dim);font-weight:430}
.ex-mission-timeline small{font-size:11.5px}
.ex-mission-timeline .push{margin-left:auto}
.ex-mission-timeline .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-mission-timeline hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-mission-timeline progress{accent-color:var(--blue)}
.ex-mission-timeline :is(h2,h3,p){margin:0}
.ex-mission-timeline button svg{flex:none}
.ex-mission-timeline option{background:var(--plate)}
@container(max-width:620px){.ex-mission-timeline .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-mission-timeline .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-mission-timeline *{animation:none!important;transition:none!important}}
.ex-mission-timeline .agentsGrid{display:grid;grid-template-columns:2fr 1fr;gap:10px}@container(max-width:630px){.ex-mission-timeline .agentsGrid{grid-template-columns:1fr}}\`}</style>
      <Row>
        <b>Mission timeline</b>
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
          <Grid n={1}>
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
                    <div
                      style={{
                        background: colors[statuses[i]] + '33',
                        marginLeft: i * 6 + '%',
                        padding: 5,
                        borderRadius: 5,
                      }}
                    >
                      {steps[i]}
                    </div>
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
`},Symbol.toStringTag,{value:"Module"}))),e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function RevenueChat({ onAction }) {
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
  const [messages, R] = useState(['How did revenue develop last quarter?']),
    [q, Q] = useState('')
  return (
    <div className="ex-revenue-chat" style={{ width: '100%', maxWidth: 750 }}>
      <style>{\`.ex-revenue-chat{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-revenue-chat *{box-sizing:border-box;min-width:0}
.ex-revenue-chat :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-revenue-chat :is(button,select,summary){cursor:pointer}
.ex-revenue-chat button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-revenue-chat button:hover,.ex-revenue-chat button[aria-pressed=true]{background:#8883}
.ex-revenue-chat button:disabled{opacity:.4;cursor:default}
.ex-revenue-chat .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-revenue-chat .primary:hover{opacity:.84}
.ex-revenue-chat .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-revenue-chat .r+.r{margin-top:9px}
.ex-revenue-chat .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-revenue-chat .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-revenue-chat .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-revenue-chat .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-revenue-chat .tabs button[aria-pressed=true],.ex-revenue-chat .tabs button:hover{color:inherit;background:#8883}
.ex-revenue-chat small,.ex-revenue-chat .quiet{color:var(--dim);font-weight:430}
.ex-revenue-chat small{font-size:11.5px}
.ex-revenue-chat .push{margin-left:auto}
.ex-revenue-chat .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-revenue-chat hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-revenue-chat progress{accent-color:var(--blue)}
.ex-revenue-chat :is(h2,h3,p){margin:0}
.ex-revenue-chat button svg{flex:none}
.ex-revenue-chat option{background:var(--plate)}
@container(max-width:620px){.ex-revenue-chat .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-revenue-chat .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-revenue-chat *{animation:none!important;transition:none!important}}
\`}</style>
      <div style={{ textAlign: 'right' }}>
        <span className="box">{messages.at(-1)}</span>
      </div>
      <br />
      <p>
        ✦　Revenue closed at $1.24M, up 18% year over year. Growth peaked in
        August and then settled above last quarter.
      </p>
      <br />
      <Grid n={3}>
        {['Revenue', 'New MRR', 'Churn'].map((t, i) => (
          <button
            style={{ display: 'block', textAlign: 'left' }}
            key={t}
            onClick={() => M(i)}
            aria-pressed={metric === i}
          >
            <small>{t}</small>
            <h2>{['$1.24M', '$86K', '2.1%'][i]}</h2>
          </button>
        ))}
      </Grid>
      <br />
      <div className="box">
        <Row>
          Weekly totals <Tag>This year</Tag>
          <small>Last year</small>
        </Row>
        <Plot
          series={[line(metric, 14), line(metric + 2, 14)]}
          colors={['#42aaff', '#82858c']}
          labels={['Jul', 'Aug', 'Sep']}
        />
      </div>
      <br />
      <form
        className="r"
        onSubmit={(e) => {
          e.preventDefault()
          if (!q.trim()) return
          M(/churn/i.test(q) ? 2 : /mrr/i.test(q) ? 1 : 0)
          R([...messages, q])
          onAction?.(q)
          Q('')
        }}
      >
        <input
          style={{ flex: 1 }}
          placeholder="Ask about revenue, MRR or churn"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <button>↑</button>
      </form>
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
export default function RunInspector({ onAction }) {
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
  return (
    <div className="ex-run-inspector" style={{ width: '100%', maxWidth: 970 }}>
      <style>{\`.ex-run-inspector{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-run-inspector *{box-sizing:border-box;min-width:0}
.ex-run-inspector :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-run-inspector :is(button,select,summary){cursor:pointer}
.ex-run-inspector button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-run-inspector button:hover,.ex-run-inspector button[aria-pressed=true]{background:#8883}
.ex-run-inspector button:disabled{opacity:.4;cursor:default}
.ex-run-inspector .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-run-inspector .primary:hover{opacity:.84}
.ex-run-inspector .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-run-inspector .r+.r{margin-top:9px}
.ex-run-inspector .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-run-inspector .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-run-inspector .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-run-inspector .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-run-inspector .tabs button[aria-pressed=true],.ex-run-inspector .tabs button:hover{color:inherit;background:#8883}
.ex-run-inspector small,.ex-run-inspector .quiet{color:var(--dim);font-weight:430}
.ex-run-inspector small{font-size:11.5px}
.ex-run-inspector .push{margin-left:auto}
.ex-run-inspector .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-run-inspector hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-run-inspector progress{accent-color:var(--blue)}
.ex-run-inspector :is(h2,h3,p){margin:0}
.ex-run-inspector button svg{flex:none}
.ex-run-inspector option{background:var(--plate)}
@container(max-width:620px){.ex-run-inspector .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-run-inspector .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-run-inspector *{animation:none!important;transition:none!important}}
\`}</style>
      <b>✦　Launch the new pricing page by Friday</b>
      <hr />
      <Grid n={6}>
        {[
          'Duration',
          'Cost',
          'Tokens',
          'Model calls',
          'Tool calls',
          'Limits',
        ].map((t, i) => (
          <div key={t}>
            <small>{t}</small>
            <h3>{['1m 22s', '$0.42', '106k', 5, 14, 1][i]}</h3>
          </div>
        ))}
      </Grid>
      <br />
      {[
        [0, 5],
        [1, 2, 3],
      ].map((group, j) => (
        <React.Fragment key={j}>
          {!!j && (
            <div
              style={{
                height: 32,
                border: '1px solid #3798fa',
                margin: '0 17%',
                borderBottom: 0,
              }}
            />
          )}
          <Grid n={group.length}>
            {group.map((i) => (
              <div className="box" key={i}>
                <button
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => A(active === i ? null : i)}
                >
                  {names[i]}
                  <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                </button>
                <small>{steps[i]}</small>
                <hr />
                {['Load context', 'Inspect files', 'Prepare result'].map(
                  (t, j) => (
                    <Row key={t}>
                      <small>{t}</small>
                      <div style={{ width: '24%', marginLeft: 'auto' }}>
                        <Meter v={32 + j * 22 - i * 3} />
                      </div>
                      {j + 2}.{i}s
                    </Row>
                  ),
                )}
                {active === i && (
                  <>
                    <hr />
                    <code>
                      Trace #0{i} · {steps[i]}
                    </code>
                    <button onClick={() => resolve(i)}>Continue</button>
                  </>
                )}
              </div>
            ))}
          </Grid>
        </React.Fragment>
      ))}
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function TaskBoard({ onAction }) {
  const [tasks, T] = useState(
    [
      'Add the launch banner',
      'Campaign messaging',
      'Follow up with beta customers',
      'Review homepage copy',
      'Run event tests',
      'Publish release notes',
      'Stage checkout',
      'Rework dashboard',
      'Dark mode for dashboard',
      'Audit forms',
    ].map((title, i) => ({
      id: i,
      title,
      status: Math.floor(i / 3),
      label: ['Design', 'Billing', 'Web'][i % 3],
    })),
  )
  const [q, Q] = useState(''),
    [label, L] = useState(''),
    [at, A] = useState(null),
    [compact, C] = useState(false)
  const groups = ['Todo', 'In review', 'In progress', 'Done']
  const active = tasks.find((t) => t.id === at)
  function save(id, attrs) {
    const next = tasks.map((t) => (t.id === id ? { ...t, ...attrs } : t))
    T(next)
    onAction?.(next)
  }
  return (
    <div className="ex-task-board" style={{ width: '100%', maxWidth: 980 }}>
      <style>{\`.ex-task-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-task-board *{box-sizing:border-box;min-width:0}
.ex-task-board :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-task-board :is(button,select,summary){cursor:pointer}
.ex-task-board button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-task-board button:hover,.ex-task-board button[aria-pressed=true]{background:#8883}
.ex-task-board button:disabled{opacity:.4;cursor:default}
.ex-task-board .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-task-board .primary:hover{opacity:.84}
.ex-task-board .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-task-board .r+.r{margin-top:9px}
.ex-task-board .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-task-board .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-task-board .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-task-board .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-task-board .tabs button[aria-pressed=true],.ex-task-board .tabs button:hover{color:inherit;background:#8883}
.ex-task-board small,.ex-task-board .quiet{color:var(--dim);font-weight:430}
.ex-task-board small{font-size:11.5px}
.ex-task-board .push{margin-left:auto}
.ex-task-board .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-task-board hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-task-board progress{accent-color:var(--blue)}
.ex-task-board :is(h2,h3,p){margin:0}
.ex-task-board button svg{flex:none}
.ex-task-board option{background:var(--plate)}
@container(max-width:620px){.ex-task-board .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-task-board .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-task-board *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <b>Product / Sprint 12</b>
        <input
          className="push"
          placeholder="Search tasks"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <select value={label} onChange={(e) => L(e.target.value)}>
          <option value="">All labels</option>
          <option>Design</option>
          <option>Billing</option>
          <option>Web</option>
        </select>
        <button aria-pressed={compact} onClick={() => C(!compact)}>
          Compact
        </button>
      </Row>
      <hr />
      {active && (
        <div className="box">
          <Row>
            <input
              style={{ flex: 1 }}
              value={active.title}
              aria-label="Task title"
              onChange={(e) => save(at, { title: e.target.value })}
            />
            <select
              value={active.status}
              onChange={(e) => save(at, { status: +e.target.value })}
            >
              {groups.map((g, n) => (
                <option key={g} value={n}>
                  {g}
                </option>
              ))}
            </select>
            <button onClick={() => A(null)}>Close</button>
          </Row>
        </div>
      )}
      <Grid n={4}>
        {groups.map((g, n) => (
          <div
            className="box"
            key={g}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              save(+e.dataTransfer.getData('text/plain'), { status: n })
            }}
          >
            <Row>
              <b>{g}</b>
              <button
                className="push"
                aria-label={'Add to ' + g}
                onClick={() => {
                  const id = Date.now()
                  T([
                    ...tasks,
                    { id, title: 'New task', status: n, label: label || 'Web' },
                  ])
                  Q('')
                  A(id)
                }}
              >
                ＋
              </button>
            </Row>
            {tasks
              .filter(
                (t) =>
                  t.status === n &&
                  (!label || t.label === label) &&
                  t.title.toLowerCase().includes(q.toLowerCase()),
              )
              .map((t) => (
                <button
                  draggable
                  key={t.id}
                  onDragStart={(e) =>
                    e.dataTransfer.setData('text/plain', String(t.id))
                  }
                  onClick={() => A(t.id)}
                  style={{
                    marginTop: 10,
                    padding: 10,
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {t.title}
                  {!compact && (
                    <>
                      <br />
                      <small>NW-{297 + (t.id % 100)} · Sep 24</small>
                      <br />
                      <Tag>{t.label}</Tag>
                    </>
                  )}
                </button>
              ))}
          </div>
        ))}
      </Grid>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
