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
      <style>{`.ex-revenue-chat{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}</style>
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
