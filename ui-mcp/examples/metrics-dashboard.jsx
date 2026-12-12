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
      <style>{`.ex-metrics-dashboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}</style>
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
              ].join('\n'),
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
