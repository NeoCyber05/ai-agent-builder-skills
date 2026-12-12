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
      <style>{`.ex-stat-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}</style>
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
