System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentOverlapMap({ onAction }) {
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
        'Lena · Codex',
        'Priya · Claude Code',
        'Ava · Claude Code',
        'Eli · Gemini CLI',
        'Sam · Claude Code',
      ],
      [
        'Same files',
        'Out of sync',
        'Contradicts',
        'Contradicts',
        'Same files',
        'Same files',
        'Same work',
        'Same work',
      ],
      [
        'Marco · Gemini CLI',
        'Sam · Codex',
        'Tom · Claude Code',
        'Noah · Codex',
      ],
    ],
    edges = [
      [0, 0, 1, 0, 2],
      [1, 0, 2, 0, 2],
      [0, 1, 1, 1, 3],
      [1, 1, 2, 0, 3],
      [0, 1, 1, 2, 2],
      [1, 2, 2, 1, 2],
      [0, 3, 1, 3, 2],
      [1, 3, 2, 0, 2],
      [0, 0, 1, 4, 5],
      [1, 4, 2, 1, 5],
      [0, 2, 1, 5, 5],
      [1, 5, 2, 2, 5],
      [0, 4, 1, 6, 3],
      [1, 6, 2, 2, 3],
      [0, 3, 1, 7, 3],
      [1, 7, 2, 3, 3],
    ]
  const pos = (col, row) => [
    115 + (col * 530) / (columns.length - 1),
    204 +
      (row - (columns[col].length - 1) / 2) *
        Math.min(76, 384 / columns[col].length),
  ]
  const active = (x, y) => x * 10 + y
  const related = ([x, y, a, b, c]) =>
    at < 0 || [active(x, y), active(a, b)].includes(at)

  return (
    <div
      className="ex-agent-overlap-map"
      style={{ width: '100%', maxWidth: 810 }}
    >
      <style>{\`.ex-agent-overlap-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-overlap-map *{box-sizing:border-box;min-width:0}
.ex-agent-overlap-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-overlap-map :is(button,select,summary){cursor:pointer}
.ex-agent-overlap-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-overlap-map button:hover,.ex-agent-overlap-map button[aria-pressed=true]{background:#8883}
.ex-agent-overlap-map button:disabled{opacity:.4;cursor:default}
.ex-agent-overlap-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-overlap-map .primary:hover{opacity:.84}
.ex-agent-overlap-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-overlap-map .r+.r{margin-top:9px}
.ex-agent-overlap-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-overlap-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-overlap-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-overlap-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-overlap-map .tabs button[aria-pressed=true],.ex-agent-overlap-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-overlap-map small,.ex-agent-overlap-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-overlap-map small{font-size:11.5px}
.ex-agent-overlap-map .push{margin-left:auto}
.ex-agent-overlap-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-overlap-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-overlap-map progress{accent-color:var(--blue)}
.ex-agent-overlap-map :is(h2,h3,p){margin:0}
.ex-agent-overlap-map button svg{flex:none}
.ex-agent-overlap-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-overlap-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-overlap-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-overlap-map *{animation:none!important;transition:none!important}}
.ex-agent-overlap-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-overlap-map .line+.line{border-top:1px solid var(--line)}.ex-agent-overlap-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-overlap-map .strip{overflow:auto}.ex-agent-overlap-map .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Agent overlaps</b>
          <small className="push">Needs a decision · Heads-up · Minor</small>
        </Row>
        <hr />
        <div className="strip" style={{ overflow: 'visible' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 405,
              margin: 'auto',
            }}
          >
            <svg
              width="100%"
              height={405}
              viewBox="0 0 760 405"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {edges.map(([x, y, a, b, c, w], i) => {
                const [l, t] = pos(x, y),
                  [r, d] = pos(a, b)
                return (
                  <path
                    key={i}
                    fill="none"
                    stroke={colors[c]}
                    strokeWidth={at < 0 ? 1.6 : 2.4}
                    opacity={related(edges[i]) ? (at < 0 ? 0.59 : 1) : 0.09}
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
                const [name, model] = s.split(' · ')
                return (
                  <button
                    key={active(x, y)}
                    aria-pressed={at === active(x, y)}
                    style={{
                      position: 'absolute',
                      left: left / 7.6 + '%',
                      top,
                      transform: 'translate(-50%,-50%)',
                      width: x === 1 ? '23%' : '29%',
                      display: 'block',

                      padding: '6px 3px',
                      fontSize: 'clamp(10px,1.85cqw,13px)',
                      textAlign: 'center',
                      color: x === 1 ? colors[edges[2 * y][4]] : 'inherit',
                      background: 'var(--plate)',
                      outline:
                        at === active(x, y) ? '2px solid var(--blue)' : '',
                    }}
                    onClick={() => pick(active(x, y))}
                  >
                    <b>{name}</b>
                    {model && (
                      <div style={{ fontSize: '0.95em', color: 'var(--dim)' }}>
                        {model}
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
            ? 'Jonas is in sync'
            : columns[Math.floor(at / 10)][at % 10].split('|')[0] +
              ' · ' +
              edges.filter(related).length +
              ' connections'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { List, Check, Loader, Play, Pause } from 'lucide-react'
const rows = [
  ['Pull Q3 revenue and ARR', '1.3s'],
  ['Summarize product launches', '1.1s'],
  ['Draft the board memo', '1.3s'],
  ['Build the KPI slides', '0.4s'],
  ['Send the draft to Maya for review', ''],
]

export default function AgentPlan() {
  const [step, setStep] = useState(3)
  const [paused, pause] = useState(false)
  return (
    <div className="local-agent-plan">
      <style>{styles}</style>
      <div className="surface">
        <small className="line">
          <List size="1em" /> Plan · 5 steps
        </small>
        <div className="head" style={{ marginTop: '.5em', fontSize: '1.1em' }}>
          <b>Prepare the Q3 board update</b>
        </div>
        <div className="rail">
          {rows.map(([label, time], i) => (
            <button
              type="button"
              key={label}
              onClick={() => setStep(i + 1)}
              className={'item line ' + (i > step ? 'fade' : '')}
            >
              <span className={'point ' + (i >= step ? 'pending' : '')}>
                {i < step ? (
                  <Check size="1em" />
                ) : i === step ? (
                  <Loader size="1em" />
                ) : (
                  i + 1
                )}
              </span>
              {label}
              <span className="end fade">{time}</span>
            </button>
          ))}
        </div>
        <div className="foot line fade">
          {step === 5
            ? 'Completed'
            : (paused ? 'Paused' : 'Running') + ' · ' + (step + 1) + ' of 5'}
          <span className="fill" />
          {step === 5 ? (
            <button type="button" onClick={() => setStep(0)}>
              Restart
            </button>
          ) : (
            <>
              <button
                type="button"
                aria-label={paused ? 'Resume' : 'Pause'}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play size="1em" /> : <Pause size="1em" />}
              </button>
              <button
                type="button"
                disabled={paused}
                onClick={() => setStep(step + 1)}
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-plan { width:100%; max-width:494px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .item{padding:.65em 0}.rail .point:not(.pending){background:var(--blue);color:white} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
export default function AgentQueue({ onAction }) {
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
  const [paused, P] = useState(false),
    [n, C] = useState(4)
  const tasks = [
    'Score lead · #alpine',
    'Post digest to #support',
    'Summarize ticket #4954',
    'Classify 12 support emails',
  ]
  return (
    <div className="ex-agent-queue" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-queue{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-queue *{box-sizing:border-box;min-width:0}
.ex-agent-queue :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-queue :is(button,select,summary){cursor:pointer}
.ex-agent-queue button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-queue button:hover,.ex-agent-queue button[aria-pressed=true]{background:#8883}
.ex-agent-queue button:disabled{opacity:.4;cursor:default}
.ex-agent-queue .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-queue .primary:hover{opacity:.84}
.ex-agent-queue .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-queue .r+.r{margin-top:9px}
.ex-agent-queue .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-queue .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-queue .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-queue .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-queue .tabs button[aria-pressed=true],.ex-agent-queue .tabs button:hover{color:inherit;background:#8883}
.ex-agent-queue small,.ex-agent-queue .quiet{color:var(--dim);font-weight:430}
.ex-agent-queue small{font-size:11.5px}
.ex-agent-queue .push{margin-left:auto}
.ex-agent-queue .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-queue hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-queue progress{accent-color:var(--blue)}
.ex-agent-queue :is(h2,h3,p){margin:0}
.ex-agent-queue button svg{flex:none}
.ex-agent-queue option{background:var(--plate)}
@container(max-width:620px){.ex-agent-queue .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-queue .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-queue *{animation:none!important;transition:none!important}}
.ex-agent-queue .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-queue .line+.line{border-top:1px solid var(--line)}.ex-agent-queue button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-queue .strip{overflow:auto}.ex-agent-queue .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Queue</b>
          <small>agent-jobs</small>
          <Tag>{paused ? 'Paused' : 'Live'}</Tag>
          <button className="push" onClick={() => P(!paused)}>
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button onClick={() => C(Math.max(1, n - 1))}>−</button>
          {n}
          <button onClick={() => C(Math.min(8, n + 1))}>+</button>
        </Row>
        <hr />
        <Grid n={4}>
          {[
            'Waiting|' + Math.max(0, 4 - n),
            'Running|' + (paused ? 0 : Math.min(n, 4)) + '/' + n,
            'Throughput|' + (paused ? 0 : 82) + '/min',
            'Wait p95|13s',
          ].map((s) => (
            <div key={s}>
              <small>{s.split('|')[0]}</small>
              <h3>{s.split('|')[1]}</h3>
            </div>
          ))}
        </Grid>
        <hr />
        <Grid n={3}>
          <small>
            {n < 4
              ? 'Queued · ' + tasks.slice(n).join(', ')
              : 'Nothing waiting'}
          </small>
          <div>
            {tasks.slice(0, n).map((s, i) => (
              <button key={s} className="line" onClick={() => pick(i)}>
                <Tag color={colors[i]}>{s}</Tag>
                {at === i ? 'Details · 0.5s' : ''}
              </button>
            ))}
          </div>
          <div>
            <Tag color="#32b368">Done · 136</Tag>
            <p />
            <Tag color="#ef6957">Failed · 3</Tag>
          </div>
        </Grid>
        <hr />
        <small>QUEUE DEPTH</small>
        <Plot
          height={100}
          unit=""
          series={[
            [
              30, 42, 25, 8, 10, 0, 6, 40, 30, 24, 18, 7, 24, 63, 52, 23, 6, 19,
              4,
            ],
          ]}
          colors={[colors[1]]}
          labels={['96s ago', 'now']}
        />
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
export default function AgentRecap({ onAction }) {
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
  const [states, S] = useState([0, 0, 1, 2, 2, 2])
  const jobs = [
    'Refund $240 to Acme Corp',
    'Merge the checkout fix',
    'Contact sync to the CRM',
    'Answered support tickets',
    'Closed stale pull requests',
    'Triaged new issues',
  ]
  return (
    <div className="ex-agent-recap" style={{ width: '100%', maxWidth: 780 }}>
      <style>{\`.ex-agent-recap{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-recap *{box-sizing:border-box;min-width:0}
.ex-agent-recap :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-recap :is(button,select,summary){cursor:pointer}
.ex-agent-recap button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-recap button:hover,.ex-agent-recap button[aria-pressed=true]{background:#8883}
.ex-agent-recap button:disabled{opacity:.4;cursor:default}
.ex-agent-recap .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-recap .primary:hover{opacity:.84}
.ex-agent-recap .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-recap .r+.r{margin-top:9px}
.ex-agent-recap .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-recap .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-recap .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-recap .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-recap .tabs button[aria-pressed=true],.ex-agent-recap .tabs button:hover{color:inherit;background:#8883}
.ex-agent-recap small,.ex-agent-recap .quiet{color:var(--dim);font-weight:430}
.ex-agent-recap small{font-size:11.5px}
.ex-agent-recap .push{margin-left:auto}
.ex-agent-recap .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-recap hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-recap progress{accent-color:var(--blue)}
.ex-agent-recap :is(h2,h3,p){margin:0}
.ex-agent-recap button svg{flex:none}
.ex-agent-recap option{background:var(--plate)}
@container(max-width:620px){.ex-agent-recap .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-recap .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-recap *{animation:none!important;transition:none!important}}
.ex-agent-recap .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-recap .line+.line{border-top:1px solid var(--line)}.ex-agent-recap button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-recap .strip{overflow:auto}.ex-agent-recap .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-recap .lane{padding:7px;background:#8881;border-radius:12px}.ex-agent-recap .box .box{padding:10px;margin-top:6px}.ex-agent-recap .lane button{font-size:11px;margin-top:7px}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>While you were away</b>
          <small>Since 6:40 PM</small>
          <small className="push">
            {states.filter((x) => x === 2).length} done ·{' '}
            {states.filter((x) => !x).length} need you
          </small>
        </Row>
        <hr />
        <Plot
          series={[
            [31, 84, 25, 56, 3, 0, 71, 8, 0, 0, 12, 57, 44, 63, 7, 3, 51, 3, 0],
          ]}
          colors={['#aaa']}
          height={90}
          unit=""
          labels={['6:40 PM', '8:00 AM']}
        />
        <hr />
        <Grid n={3}>
          {['Needs you', 'Failed', 'Done'].map((s, i) => (
            <div className="lane" key={s}>
              <small>{s}</small>
              {jobs.map(
                (j, k) =>
                  states[k] === i && (
                    <div className="box" key={j}>
                      {j}
                      <p>
                        <small>
                          {i === 1
                            ? 'Token expired'
                            : i === 0
                              ? 'Awaiting your review'
                              : 'Completed'}{' '}
                          · {k + 1}h ago
                        </small>
                      </p>
                      <button
                        onClick={() => {
                          S(
                            states.map((v, m) =>
                              m === k ? (i === 2 ? 0 : 2) : v,
                            ),
                          )
                          pick(k)
                        }}
                      >
                        {['Approve', 'Retry', 'Undo'][i]}
                      </button>
                    </div>
                  ),
              )}
            </div>
          ))}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
const colors = [\r
  '#44adff',\r
  '#b282ff',\r
  '#f451a5',\r
  '#ffad4f',\r
  '#3bcbba',\r
  '#65d593',\r
  '#f77961',\r
  '#8e97ff',\r
]\r
function Dot({ i = 0 }) {\r
  return <span className="mark" style={{ color: colors[i % colors.length] }} />\r
}\r
function Detail({ children, close }) {\r
  return (\r
    <div className="foot line" role="status">\r
      <span className="fill">{children}</span>\r
      <button type="button" aria-label="Close details" onClick={close}>\r
        <X size="1.2em" />\r
      </button>\r
    </div>\r
  )\r
}\r
const rows = [\r
  ['Migration', '1,284 repos to Node 22', '0', '60', '', 'Late by two weeks'],\r
  [\r
    'Backfill',\r
    'Backfill product embeddings',\r
    '46',\r
    '46',\r
    '',\r
    'Waiting on migration',\r
  ],\r
  [\r
    'Localization',\r
    'Translate docs into 6 languages',\r
    '12',\r
    '58',\r
    '',\r
    '4 languages complete',\r
  ],\r
  [\r
    'Security',\r
    'Security review of 340 pull requests',\r
    '29',\r
    '40',\r
    '',\r
    'Review in progress',\r
  ],\r
  [\r
    'Release',\r
    'Write the v4 release notes',\r
    '72',\r
    '28',\r
    '',\r
    'Depends on security review',\r
  ],\r
  ['Analysis', 'Churn analysis for Q2', '0', '52', '', 'In progress'],\r
]\r
\r
export default function AgentRoadmap() {\r
  const [selected, select] = useState(-1)\r
  return (\r
    <div className="local-agent-roadmap">\r
      <style>{styles}</style>\r
      <div className="surface">\r
        <div className="timeline">\r
          <div className="line">\r
            <div className="who" />\r
            <div\r
              className="line fill"\r
              style={{ justifyContent: 'space-between' }}\r
            >\r
              {['APR　　　', 'MAY　　　', 'JUN　　　', 'JUL　　　', 'AUG'].map(\r
                (s) => (\r
                  <small key={s}>{s}</small>\r
                ),\r
              )}\r
            </div>\r
            <div className="duration" />\r
          </div>\r
          {rows.map(([name, label, left, width, time, note], i) => (\r
            <div key={name} className="lane line">\r
              <div className="who">\r
                <Dot i={i} /> {name}\r
              </div>\r
              <div className="track">\r
                <button\r
                  type="button"\r
                  className="span"\r
                  aria-pressed={i === selected}\r
                  onClick={() => select(i)}\r
                  title={label + ' · ' + note}\r
                  style={{\r
                    left: left + '%',\r
                    width: width + '%',\r
                    color: '#aa9ee0',\r
                    backgroundColor: '#282730',\r
                  }}\r
                >\r
                  <span>{label}</span>\r
                </button>\r
              </div>\r
              <small className="duration">{time}</small>\r
            </div>\r
          ))}\r
        </div>\r
        {selected >= 0 && (\r
          <Detail close={() => select(-1)}>\r
            <b>{rows[selected][1]}</b> · {rows[selected][5]}\r
          </Detail>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
const styles = /* css */ \`.local-agent-roadmap {\r
  width: 100%;\r
  max-width: 754px;\r
  margin: auto;\r
  container-type: inline-size;\r
  font:\r
    500 11px/1.4 "Inter Variable",\r
    Inter,\r
    Arial,\r
    sans-serif;\r
  letter-spacing: -0.022em;\r
  color: #ececef;\r
  color-scheme: dark;\r
  text-align: left;\r
  --line: #343438;\r
  --shade: #2b2b2e;\r
  --gray: #a0a0a6;\r
  --blue: #57b3ff;\r
  --green: #64d991;\r
  --orange: #ffb347;\r
  --red: #f37077;\r
  * {\r
    box-sizing: border-box;\r
    min-width: 0;\r
  }\r
  .surface {\r
    background: #1d1d20;\r
    border-radius: 1em;\r
    padding: 1em;\r
    border: 1px solid #29292d;\r
    overflow-wrap: anywhere;\r
  }\r
  button,\r
  input,\r
  select,\r
  textarea {\r
    font: inherit;\r
    letter-spacing: inherit;\r
    color: inherit;\r
    border: none;\r
    background: transparent;\r
    padding: 0;\r
    text-align: inherit;\r
  }\r
  button,\r
  select {\r
    cursor: pointer;\r
    border-radius: 0.45em;\r
  }\r
  button:enabled:hover,\r
  button[aria-pressed="true"] {\r
    background-color: #ffffff12;\r
    color: white;\r
  }\r
  button:disabled {\r
    opacity: 0.52;\r
  }\r
  button:focus-visible,\r
  input:focus-visible {\r
    outline: 2px solid var(--blue);\r
  }\r
  input:not([type="checkbox"]),\r
  textarea,\r
  select {\r
    background: var(--shade);\r
    padding: 0.45em 0.7em;\r
    border-radius: 0.5em;\r
  }\r
  svg {\r
    flex-shrink: 0;\r
  }\r
  b,\r
  strong {\r
    font-weight: 620;\r
  }\r
  small {\r
    font-size: 0.87em;\r
    color: var(--gray);\r
  }\r
  .line {\r
    display: flex;\r
    align-items: center;\r
    gap: 0.6em;\r
  }\r
  .fill {\r
    flex: 1;\r
  }\r
  .chip,\r
  code,\r
  kbd {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 0.4em;\r
    padding: 0.2em 0.5em;\r
    border-radius: 0.4em;\r
    background: var(--shade);\r
    font-size: 0.88em;\r
  }\r
  .cta,\r
  .cta:enabled:hover {\r
    background: #f2f2f3;\r
    color: #151518;\r
    padding: 0.5em 0.85em;\r
    font-weight: 600;\r
  }\r
  .foot {\r
    border-top: 1px solid var(--line);\r
    margin-top: 0.8em;\r
    padding-top: 0.85em;\r
  }\r
  .meter i {\r
    display: block;\r
    height: 100%;\r
    border-radius: inherit;\r
  }\r
  .cols {\r
    display: grid;\r
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));\r
    gap: 0.8em;\r
  }\r
  .mark {\r
    display: inline-block;\r
    flex-shrink: 0;\r
    width: 0.68em;\r
    height: 0.68em;\r
    border-radius: 2px;\r
    background: currentColor;\r
  }\r
  @container (max-width:440px) {\r
    .surface {\r
      font-size: min(11px, 4cqw);\r
      padding: 0.8em;\r
    }\r
    .line {\r
      gap: 0.4em;\r
    }\r
    .cols {\r
      gap: 0.4em;\r
    }\r
  }\r
  .timeline {\r
    font-size: min(11px, 2.8cqw);\r
  }\r
  .who {\r
    width: 20%;\r
  }\r
  .duration {\r
    width: 10%;\r
    text-align: right;\r
  }\r
  .lane {\r
    border-bottom: 1px solid #36363a;\r
  }\r
  .track {\r
    position: relative;\r
    flex: 1;\r
    height: 3.45em;\r
    background: repeating-linear-gradient(\r
      90deg,\r
      #36363a 0 1px,\r
      transparent 1px 25%\r
    );\r
  }\r
  .span {\r
    position: absolute;\r
    top: 20%;\r
    height: 60%;\r
    border: 1px solid currentColor;\r
    border-radius: 0.35em;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    padding: 0 0.45em;\r
    font-size: 0.91em;\r
  }\r
  .span span {\r
    color: #ededf2;\r
  }\r
  .span[aria-pressed="true"] {\r
    outline: 1px solid currentColor;\r
  }\r
  .duration,\r
  .who {\r
    display: none;\r
  }\r
  .track {\r
    height: 5.2em;\r
  }\r
  .span {\r
    top: 52%;\r
    height: 34%;\r
    overflow: visible;\r
    background-image: repeating-linear-gradient(\r
      135deg,\r
      #494059 0 1px,\r
      transparent 1px 5px\r
    );\r
  }\r
  .span > span {\r
    position: absolute;\r
    bottom: 130%;\r
    left: 0;\r
  }\r
  .lane {\r
    border: 0;\r
  }\r
  .timeline {\r
    position: relative;\r
  }\r
  .timeline:after {\r
    content: "Jun 9";\r
    position: absolute;\r
    left: 55%;\r
    top: 0;\r
    bottom: 0;\r
    border-left: 1px solid #aa9ee0;\r
    color: #aa9ee0;\r
    pointer-events: none;\r
  }\r
}\r
\`\r
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Meter({ value, color = '#44adff' }) {
  return (
    <div className="meter">
      <i style={{ width: value + '%', background: color }} />
    </div>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  {
    name: 'Refund for order #84',
    model: 'marla@northwind.io',
    description: 'I was charged twice for the same order.',
    status: 'New',
    x: 50,
    y: 12,
    width: 34,
    info: 'The payment appeared twice on my card. Can I get a refund?',
  },
  {
    name: 'Router',
    model: 'Claude Haiku',
    description: 'Waiting for requests',
    status: 'Idle',
    x: 50,
    y: 49,
    width: 33,
    info: '98% Billing · 2% Tech support · duplicate charge',
  },
  {
    name: 'Billing',
    model: 'Claude Sonnet',
    description: 'Waiting for work\\n↳ Invoice address change',
    status: '',
    x: 16,
    y: 86,
    width: 31,
    info: 'Invoices, subscriptions and refunds',
  },
  {
    name: 'Tech support',
    model: 'GPT-5',
    description: 'Waiting for work\\n↳ API returns 502',
    status: '',
    x: 50,
    y: 86,
    width: 31,
    info: 'Bug reports and troubleshooting',
  },
  {
    name: 'Sales',
    model: 'Gemini Flash',
    description: 'Waiting for work\\n↳ Nothing yet',
    status: '',
    x: 84,
    y: 86,
    width: 31,
    info: 'Demo requests and pricing',
  },
  {
    name: 'Human',
    model: '',
    description: '',
    status: '',
    x: 76,
    y: 49,
    width: 14,
    info: 'Escalate low-confidence tickets',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
]

export default function AgentRouter() {
  const [selected, select] = useState(-1)
  const [destination, route] = useState('')
  return (
    <div className="local-agent-router">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Support inbox</b>
          <small className="end">2 routed</small>
        </div>

        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{
                left: x + '%',
                top: y + '%',
                width: width + '%',
                borderColor: destination === name ? colors[0] : undefined,
              }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b>
                  <small>{model}</small>
                </div>
                {status && (
                  <Badge color={i === 0 ? colors[2] : colors[0]}>
                    {i === 0 && destination ? 'Routed' : status}
                  </Badge>
                )}
              </div>
              <div className="desc">
                {name === destination ? 'Refund for order #84' : description}
              </div>
              {i === 1 && (
                <>
                  <Meter value={98} />
                  <small>{destination || '98% sure · Billing'}</small>
                </>
              )}
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected >= 2 && (
              <button
                type="button"
                className="chip"
                onClick={() => route(rows[selected].name)}
              >
                Route here
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-router {
  width: 100%;
  max-width: 785px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 34em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 39.099999999999994em;
    }
  }
  .node .desc {
    line-height: 2;
  }
  .node .meter {
    margin-bottom: 0.45em;
  }
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }

  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'

import React, { useState } from 'react'
import { X, UserRound, GitBranch, Triangle, Bot } from 'lucide-react'
const actors = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
const colors = [
  '#d4d4db',
  '#6aa4ef',
  '#bf89ff',
  '#48c9db',
  '#a4a5ae',
  '#d4d4db',
]
const messages = [
  [0, 0, 1, 'Fix the checkout crash', 'Sent the initial bug report'],
  [2, 1, 1, 'Plan: find, patch, preview', 'Created three tasks'],
  [3, 1, 2, 'Find the cause', 'Assigned root cause analysis'],
  [3, 1, 3, 'Prepare a branch', 'Assigned implementation'],
  [5, 2, 4, 'search_code("emptyCart")', 'Searched the checkout repository'],
  [6, 4, 2, '3 matches', 'cart.ts · checkout.ts · cart.test.ts'],
  [7, 2, 3, 'Fix null check', 'Reported an empty cart edge case'],
  [8, 3, 5, 'Open preview', 'Requested a preview deployment'],
]
const pos = (i) => ((i + 0.5) * 100) / actors.length
export default function AgentSequence({ onAction }) {
  const [selected, select] = useState(-1)
  const message = messages[selected]
  return (
    <div className="diagram-sequence">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <b>Fix the checkout crash</b>
          <span className="push" style={{ color: 'var(--blue)' }}>
            3 working
          </span>
          <small>{messages.length} messages</small>
          <small>0:08</small>
        </div>
        <div className="sequence">
          <div className="participants">
            {actors.map((name, i) => {
              const Icon = [UserRound, Bot, Bot, Bot, GitBranch, Triangle][i]
              return (
                <div key={name} className="actor">
                  <b>
                    <Icon color={colors[i]} size="1.15em" />
                    {name}
                  </b>
                </div>
              )
            })}
          </div>
          <div className="parallel">
            <span>PAR</span>
          </div>
          {messages.map(([time, from, to, label], i) => {
            const left = pos(Math.min(from, to)),
              right = pos(Math.max(from, to))
            const color = colors[from]
            return (
              <button
                type="button"
                key={label}
                className={
                  'message ' +
                  (from === to ? 'self' : from > to ? 'return' : '')
                }
                aria-pressed={selected === i}
                onClick={() => {
                  select(i === selected ? -1 : i)
                  onAction?.(i)
                }}
                style={{
                  '--accent': color,
                  '--from': left + '%',
                  '--to': right + '%',
                }}
              >
                <small className="time">0:0{time}</small>
                <small className="mobile">
                  {actors[from]} → {actors[to]}
                </small>
                <i className="link" />
                <span className="caption">{label}</span>
              </button>
            )
          })}
        </div>
        {message && (
          <div className="summary" role="status">
            <span>
              <b>
                {actors[message[1]]} → {actors[message[2]]}
              </b>{' '}
              · {message[4]}
            </span>
            <button
              type="button"
              aria-label="Close message"
              onClick={() => select(-1)}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.diagram-sequence {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  .sequence {
    font-size: clamp(10.5px, 1.77cqw, 13px);
    position: relative;
    margin: 0 0 0 2.6em;
  }
  .participants {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    height: 3em;
  }
  .actor {
    display: flex;
    justify-content: center;
  }
  .actor:after {
    content: "";
    position: absolute;
    top: 2em;
    bottom: 0;
    border-left: 1px dashed #4c4c53;
  }
  .actor b {
    background: #232327;
    height: 2em;
    display: flex;
    align-items: center;
    gap: 0.35em;
    border-radius: 0.5em;
    box-shadow: 0 2px 5px #0002;
    padding: 0 0.6em;
    font-size: 0.91em;
  }
  .parallel {
    position: absolute;
    top: 10.4em;
    left: 21.5%;
    width: 57%;
    height: 12.8em;
    border: 1px solid var(--line);
    border-radius: 0.7em;
  }
  .parallel span {
    position: absolute;
    top: -0.6em;
    left: 0.4em;
    font-size: 0.81em;
    background: #303035;
    color: var(--dim);
    padding: 0 0.4em;
    border-radius: 0.3em;
  }
  .message {
    position: relative;
    display: block;
    width: 100%;
    height: 3.25em;
    outline-offset: -1px;
  }
  .message:nth-of-type(2) {
    margin-bottom: 1em;
  }
  .time {
    position: absolute;
    left: -2.55em;
    top: 0.77em;
    font-variant-numeric: tabular-nums;
  }
  .caption {
    position: absolute;
    left: calc((var(--from) + var(--to)) / 2);
    transform: translateX(-50%);
    top: 0.4em;
    background: color-mix(in srgb, var(--accent) 12%, var(--bg));
    color: var(--accent);
    font-size: 0.92em;
    white-space: nowrap;
    padding: 0.15em 0.45em;
    border-radius: 0.35em;
  }
  .link {
    position: absolute;
    left: var(--from);
    width: calc(var(--to) - var(--from));
    top: 2.12em;
    border-bottom: 1px solid var(--accent);
  }
  .link:after {
    content: "";
    position: absolute;
    right: 0;
    top: -3px;
    border: solid transparent;
    border-width: 3.5px 0 3.5px 5px;
    border-left-color: var(--accent);
  }
  .link:before {
    content: "";
    position: absolute;
    left: -2px;
    top: -0.85em;
    height: 1.65em;
    width: 4px;
    background: color-mix(in srgb, var(--accent) 36%, var(--bg));
    border-radius: 3px;
  }
  .return .link {
    transform: scaleX(-1);
    border-bottom-style: dashed;
  }
  .self .link {
    width: 1.65em;
    height: 1.65em;
    top: 0.6em;
    border: 1px solid var(--accent);
    border-left: none;
    border-radius: 0 0.5em 0.5em 0;
  }
  .self .link:after {
    top: auto;
    bottom: -4px;
    left: 0;
    right: auto;
    transform: rotate(180deg);
  }
  .self .link:before {
    top: 0;
  }
  .self .caption {
    left: calc(var(--from) + 2.25em);
    top: 0.7em;
    transform: none;
  }
  .message:hover,
  .message[aria-pressed="true"] {
    background: #ffffff08;
  }
  .message[aria-pressed="true"] .caption {
    outline: 1px solid var(--accent);
  }
  .mobile {
    display: none;
  }
  @container (max-width:525px) {
    .sequence {
      margin: 0;
    }
    .participants,
    .parallel,
    .link {
      display: none;
    }
    .mobile {
      display: block;
    }
    .time {
      left: auto;
      right: 0.6em;
    }
    .message {
      height: auto;
      text-align: left;
      margin: 0.45em 0 !important;
      padding: 0.6em 0.8em;
      background: #25252a;
      border-left: 2px solid var(--accent);
    }
    .message .caption,
    .message.self .caption {
      position: static;
      display: inline-block;
      transform: none;
      margin-top: 0.2em;
      font-size: 1.08em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'

import React, { useState } from 'react'
import { Grid3X3, X, ChevronRight, RotateCcw } from 'lucide-react'
const states = [
  ['Planning', '#6cabff', 15, 26, [1, 4, 8]],
  ['Calling tool', '#59b6dc', 39, 26, [2, 5]],
  ['Reading results', '#57ccb6', 63, 26, [3, 6, 0]],
  ['Writing answer', '#ff6ca6', 87, 26, [7]],
  ['Recalling memory', '#a189ff', 15, 57, [0]],
  ['Waiting for you', '#f7bd59', 39, 57, [1]],
  ['Running tests', '#b5db77', 63, 57, [3, 9]],
  ['Done', '#66d88d', 87, 57, []],
  ['Delegating', '#f89a58', 39, 88, [1]],
  ['Fixing error', '#f18279', 63, 88, [6]],
]
const routes = [
  [0, 1, 27, 26],
  [1, 2, 51, 26],
  [2, 3, 75, 26],
  [3, 7, 87, 41.5],
  [0, 4, 13, 41.5, 'M13 26V57'],
  [4, 0, 17, 41.5, 'M17 57V26'],
  [1, 5, 37, 41.5, 'M37 26V57'],
  [5, 1, 41, 41.5, 'M41 57V26'],
  [2, 6, 63, 41.5],
  [6, 9, 65, 72.5, 'M65 57V88'],
  [9, 6, 61, 72.5, 'M61 88V57'],
  [2, 0, 39, 6, 'M63 26V8Q63 6 62 6H16Q15 6 15 8V26'],
  [0, 8, 27, 64, 'M15 26H27V86Q27 88 28 88H39'],
  [8, 1, 51, 60, 'M39 88H50Q51 88 51 86V26H39'],
  [6, 3, 75, 46, 'M63 57H74Q75 57 75 55V26H87'],
]
export default function AgentStateMachine() {
  const [history, set] = useState([0, 4, 0])
  const [focus, inspect] = useState(-1)
  const current = history[history.length - 1]
  const choices = states[current][4]
  const count = (a, b) =>
    history.filter((s, i) => s === b && history[i - 1] === a).length
  const move = (n) => {
    set(n === undefined ? [0] : [...history, n])
    inspect(-1)
  }
  return (
    <div className="diagram-state-machine">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <Grid3X3 size={15} color="#55adff" />
          <b>Atlas</b>
          <small>Claude Opus 5.5</small>
          <small className="push">{history.length - 1} transitions</small>
          <button
            type="button"
            className="advance"
            onClick={() => move(choices[0])}
            title={
              choices.length ? 'Go to ' + states[choices[0]][0] : 'Restart'
            }
          >
            {choices.length ? (
              <>
                {current === 5 ? 'Approve' : 'Running'} · {states[current][0]}{' '}
                <ChevronRight size={13} />
              </>
            ) : (
              <>
                Restart <RotateCcw size={13} />
              </>
            )}
          </button>
        </div>
        <div className="scene">
          <svg
            className="wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M1 26H15"
              stroke="#919199"
              vectorEffect="non-scaling-stroke"
            />
            {routes.map(([a, b, , , d]) => (
              <path
                key={a + '-' + b}
                d={
                  d ||
                  'M' +
                    states[a][2] +
                    ' ' +
                    states[a][3] +
                    'L' +
                    states[b][2] +
                    ' ' +
                    states[b][3]
                }
                stroke={
                  count(a, b)
                    ? '#64aeef'
                    : focus === a || focus === b
                      ? '#a7a8ae'
                      : '#55565e'
                }
                vectorEffect="non-scaling-stroke"
                fill="none"
                strokeWidth={count(a, b) ? 1.5 : 1}
              />
            ))}
          </svg>
          <i className="entry" />
          {routes.map(([a, b, x, y]) => (
            <span
              key={a + '-' + b}
              style={{
                left: x + '%',
                top: y + '%',
                color: count(a, b) ? 'var(--blue)' : undefined,
              }}
              className="count"
            >
              {count(a, b)}×
            </span>
          ))}
          {states.map(([name, color, x, y], i) => {
            const visits = history.filter((n) => n === i).length
            return (
              <button
                type="button"
                key={name}
                style={{ left: x + '%', top: y + '%' }}
                className="state"
                aria-pressed={focus === i}
                aria-current={current === i ? 'step' : undefined}
                onClick={() => inspect(i === focus ? -1 : i)}
              >
                <div>
                  <i style={{ color }} />
                  <b>{name}</b>
                </div>
                <small>
                  {visits
                    ? visits + '× · ' + visits * (i === 4 ? 3 : 2) + 's'
                    : 'Not reached'}
                </small>
              </button>
            )
          })}
        </div>
        {focus >= 0 && (
          <div className="summary">
            <div>
              <b>{states[focus][0]}</b>
              <br />
              <small>
                {states[focus][4].length
                  ? 'Next · ' +
                    states[focus][4].map((i) => states[i][0]).join(' / ')
                  : 'Run finished'}
              </small>
            </div>
            {choices.includes(focus) && (
              <button
                type="button"
                className="advance"
                onClick={() => move(focus)}
              >
                Move here
              </button>
            )}
            <button
              type="button"
              aria-label="Close details"
              onClick={() => inspect(-1)}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.diagram-state-machine {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  max-width: 710px;
  .advance {
    display: flex;
    align-items: center;
    gap: 0.25em;
    background: #263548;
    color: #81bfff;
    padding: 0.36em 0.65em;
    font-size: 0.94em;
  }
  .advance:hover {
    background: #31435b;
  }
  .scene {
    height: clamp(310px, 49cqw, 370px);
    font-size: clamp(10px, 1.82cqw, 12px);
  }
  .state,
  .count,
  .entry {
    position: absolute;
    transform: translate(-50%, -50%);
  }
  .entry {
    width: 0.85em;
    height: 0.85em;
    top: 26%;
    left: 1%;
    border-radius: 50%;
    background: #96969b;
  }
  .state {
    width: 19%;
    height: 17%;
    text-align: left;
    background: #2b2b2f;
    border: 1px solid #333438;
    box-shadow: 0 3px 6px #0003;
    border-radius: 0.7em;
    padding: 0 0.7em;
  }
  .state[aria-current="step"] {
    background: linear-gradient(125deg, #263854, #2b2d35);
    border-color: #467db5;
    box-shadow: 0 0 20px #389bff18;
  }
  .state:hover,
  .state[aria-pressed="true"] {
    border-color: #898d9a;
  }
  .state div {
    display: flex;
    gap: 0.5em;
    align-items: center;
  }
  .state i {
    width: 0.5em;
    height: 0.5em;
    border: 1px solid;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .state b {
    font-size: 0.92em;
    font-weight: 550;
  }
  .state small {
    display: block;
    margin: 0.45em 0 0 1em;
    font-size: 0.87em;
  }
  .state[aria-current="step"] small {
    color: #74bcff;
  }
  .count {
    font-size: 0.76em;
    color: #909098;
    background: #303036;
    padding: 0.14em 0.32em;
    border-radius: 0.6em;
    font-variant-numeric: tabular-nums;
  }
  @container (max-width:525px) {
    .scene {
      height: 355px;
    }
    .state {
      padding: 0.4em;
      text-align: center;
      width: 21%;
      height: 19%;
    }
    .state div {
      display: block;
      line-height: 1.16;
    }
    .state i {
      display: none;
    }
    .state small {
      margin: 0.55em 0 0;
      font-size: 0.95em;
    }
    .state b {
      font-size: 1em;
    }
    .count {
      font-size: 0.78em; padding-inline:.1em;
    }
    .count:nth-of-type(-n + 3),.count:nth-of-type(n + 13) {
      display: none;
    }
    .state:nth-of-type(9) b {
      font-size: 0.93em;
    }
    .state:nth-of-type(5) b {
      font-size: 0.93em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
