'use client'
import React, { useState, useId } from 'react'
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
export default function KpiChart({ onAction }) {
  const [index, focus] = useState(-1)
  const channels = ['Direct', 'Organic', 'Social', 'Partners', 'Other']
  const colors = ['#68bef8', '#ff57a8', '#be77f4', '#2ed2ae', '#ababab']
  const data = [
    [62, 70, 56, 74, 85, 79, 95],
    [51, 44, 61, 68, 54, 64, 59],
    [21, 28, 24, 17, 30, 25, 34],
    [14, 10, 20, 26, 18, 14, 10],
    [3, 6, 4, 7, 9, 10, 14],
  ]
  return (
    <div className="ex-kpi-chart" style={{ width: '100%', maxWidth: 495 }}>
      <style>{`.ex-kpi-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-kpi-chart *{box-sizing:border-box;min-width:0}
.ex-kpi-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-kpi-chart :is(button,select,summary){cursor:pointer}
.ex-kpi-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-kpi-chart button:hover,.ex-kpi-chart button[aria-pressed=true]{background:#8883}
.ex-kpi-chart button:disabled{opacity:.4;cursor:default}
.ex-kpi-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-kpi-chart .primary:hover{opacity:.84}
.ex-kpi-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-kpi-chart .r+.r{margin-top:9px}
.ex-kpi-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-kpi-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-kpi-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-kpi-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-kpi-chart .tabs button[aria-pressed=true],.ex-kpi-chart .tabs button:hover{color:inherit;background:#8883}
.ex-kpi-chart small,.ex-kpi-chart .quiet{color:var(--dim);font-weight:430}
.ex-kpi-chart small{font-size:11.5px}
.ex-kpi-chart .push{margin-left:auto}
.ex-kpi-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-kpi-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-kpi-chart progress{accent-color:var(--blue)}
.ex-kpi-chart :is(h2,h3,p){margin:0}
.ex-kpi-chart button svg{flex:none}
.ex-kpi-chart option{background:var(--plate)}
@container(max-width:620px){.ex-kpi-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-kpi-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-kpi-chart *{animation:none!important;transition:none!important}}
`}</style>
      <div className="box">
        <b>Revenue</b>
        <Row>
          <strong className="big">$96.4k</strong>
          <Tag color="#4aca89">+$7.9k</Tag>
        </Row>
        <br />
        <Plot
          series={index === -1 ? data : [data[index]]}
          colors={index === -1 ? colors : [colors[index]]}
          fill={false}
        />
        <hr />
        <Row>
          {channels.map((name, i) => (
            <button
              key={name}
              style={{ fontSize: 11, padding: '4px 6px', color: colors[i] }}
              onClick={() => focus(index === i ? -1 : i)}
              aria-pressed={index === i}
            >
              {name}
            </button>
          ))}
        </Row>
      </div>
    </div>
  )
}
