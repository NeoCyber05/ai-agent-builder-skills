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
      <style>{`.ex-mission-timeline{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-mission-timeline .agentsGrid{display:grid;grid-template-columns:2fr 1fr;gap:10px}@container(max-width:630px){.ex-mission-timeline .agentsGrid{grid-template-columns:1fr}}`}</style>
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
