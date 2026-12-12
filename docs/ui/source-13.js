System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
}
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
export default function AgentSequence({ onAction }) {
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
  const [mode, M] = useState(0),
    [q, Q] = useState('')
  const runs = [
      'Fix the checkout crash',
      'Plan: find, patch, preview',
      'Find the cause',
      'Prepare a branch',
      'search_code("emptyCart")',
      '3 matches',
      'Fix null check',
      'Open preview',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div className="ex-agent-sequence" style={{ width: '100%', maxWidth: 820 }}>
      <style>{\`.ex-agent-sequence{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-sequence *{box-sizing:border-box;min-width:0}
.ex-agent-sequence :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-sequence :is(button,select,summary){cursor:pointer}
.ex-agent-sequence button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-sequence button:hover,.ex-agent-sequence button[aria-pressed=true]{background:#8883}
.ex-agent-sequence button:disabled{opacity:.4;cursor:default}
.ex-agent-sequence .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-sequence .primary:hover{opacity:.84}
.ex-agent-sequence .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-sequence .r+.r{margin-top:9px}
.ex-agent-sequence .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-sequence .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-sequence .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-sequence .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-sequence .tabs button[aria-pressed=true],.ex-agent-sequence .tabs button:hover{color:inherit;background:#8883}
.ex-agent-sequence small,.ex-agent-sequence .quiet{color:var(--dim);font-weight:430}
.ex-agent-sequence small{font-size:11.5px}
.ex-agent-sequence .push{margin-left:auto}
.ex-agent-sequence .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-sequence hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-sequence progress{accent-color:var(--blue)}
.ex-agent-sequence :is(h2,h3,p){margin:0}
.ex-agent-sequence button svg{flex:none}
.ex-agent-sequence option{background:var(--plate)}
@container(max-width:620px){.ex-agent-sequence .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-sequence .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-sequence *{animation:none!important;transition:none!important}}
.ex-agent-sequence .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-sequence .line+.line{border-top:1px solid var(--line)}.ex-agent-sequence button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-sequence .strip{overflow:auto}.ex-agent-sequence .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-sequence .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-sequence .span{height:30px;display:flex;align-items:center}.ex-agent-sequence .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Fix the checkout crash</b>
          <small className="push">3 working · 8 messages</small>
        </Row>
        <hr />
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {agents.map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = [0, 17, 17, 17, 50, 33, 50, 65][i],
                width = [17, 36, 17, 34, 18, 34, 20, 30][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div key={s} className="span" style={{}}>
                  <small>0:0{i}</small>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: start + '%',
                        width: width + '%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {s} →
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {at >= 0 && (
          <Tag>
            {runs[at]} · {agents[at % 6]} · {at === 8 ? 'Failed' : 'Complete'}
          </Tag>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Planning',
    model: '2 visits · 2s',
    description: '',
    status: '',
    x: 14,
    y: 23,
    width: 21,
    info: 'Transitions to Calling tool',
  },
  {
    name: 'Calling tool',
    model: 'Not reached',
    description: '',
    status: '',
    x: 38,
    y: 23,
    width: 21,
    info: 'Transitions to Reading results',
  },
  {
    name: 'Reading results',
    model: 'Not reached',
    description: '',
    status: '',
    x: 62,
    y: 23,
    width: 21,
    info: 'Transitions to Writing answer',
  },
  {
    name: 'Writing answer',
    model: 'Not reached',
    description: '',
    status: '',
    x: 86,
    y: 23,
    width: 21,
    info: 'Transitions to Done',
  },
  {
    name: 'Recalling memory',
    model: '1 visit · 3s',
    description: '',
    status: '',
    x: 14,
    y: 54,
    width: 21,
    info: 'Transitions to Planning',
  },
  {
    name: 'Waiting for you',
    model: 'Not reached',
    description: '',
    status: '',
    x: 38,
    y: 54,
    width: 21,
    info: 'Transitions to Calling tool',
  },
  {
    name: 'Running tests',
    model: 'Not reached',
    description: '',
    status: '',
    x: 62,
    y: 54,
    width: 21,
    info: 'Transitions to Fixing error',
  },
  {
    name: 'Done',
    model: 'Not reached',
    description: '',
    status: '',
    x: 86,
    y: 54,
    width: 21,
    info: 'Transitions to end',
  },
  {
    name: 'Delegating',
    model: 'Not reached',
    description: '',
    status: '',
    x: 38,
    y: 85,
    width: 21,
    info: 'Transitions to Calling tool',
  },
  {
    name: 'Fixing error',
    model: 'Not reached',
    description: '',
    status: '',
    x: 62,
    y: 85,
    width: 21,
    info: 'Transitions to Running tests',
  },
]
const links = [
  [0, 1],
  [0, 4],
  [1, 2],
  [1, 5],
  [1, 8],
  [2, 3],
  [2, 6],
  [3, 7],
  [6, 9],
  [8, 9],
]

export default function AgentStateMachine() {
  const [selected, select] = useState(-1)
  const [active, move] = useState(0)
  return (
    <div className="local-agent-state-machine">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <Dot /> Atlas <small>Claude Opus 5.5</small>
          <button
            type="button"
            className="end"
            onClick={() => move([1, 2, 3, 7, 0, 1, 9, 0, 1, 6][active])}
          >
            <Badge color="#88bcff">
              {active === 7 ? 'Restart' : 'Running · ' + rows[active].name} →
            </Badge>
          </button>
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
                background: i === active ? '#253146' : '#29292c',
                borderColor: i === active ? colors[0] : undefined,
              }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                <Dot i={i} />
                <b>{name}</b>
              </div>
              <small>{active === i ? 'Active' : model}</small>
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-state-machine {
  width: 100%;
  max-width: 628px;
  margin: auto;
  container-type: inline-size;
  font:
    500 10px/1.4 "Inter Variable",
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
      font-size: min(10px, 4cqw);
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
    font-size: min(10px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 29em;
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
      height: 33.349999999999994em;
    }
  }
  .node {
    padding: 1.1em 0.55em;
  }
  .node small {
    padding-left: 2em;
  }
  .edges path {
    stroke: #65656b;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Sparkles, Play, Pause, Check, ArrowUp } from 'lucide-react'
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
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['Read schema and 14 migrations', '1.4s'],
  ['Plan the split into accounts and profiles', '4.7s'],
  ['Write migration 0142 for Postgres 16', '0.6s'],
  ['Dry run on staging', ''],
  ['Open a pull request for review', ''],
]

export default function AgentSteering() {
  const [paused, pause] = useState(false)
  const [draft, write] = useState('')
  const [notes, setNotes] = useState([
    'Use Postgres 16 syntax – prod isn’t on 17 yet',
  ])
  return (
    <div className="local-agent-steering">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <Sparkles size="1.1em" color="#73bcff" />
          <div className="fill">
            <b>Migrate users table</b>
            <br />
            <small>Opus 5.5 · Step 3 of 5</small>
          </div>
          <Dot />
          {paused ? 'Paused' : 'Running'} · 2m 11s{' '}
          <button
            type="button"
            aria-label={paused ? 'Resume' : 'Pause'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size="1em" /> : <Pause size="1em" />}
          </button>
        </div>
        <div className="rail foot">
          {rows.map(([label, time], i) => (
            <div key={label}>
              <div className="line item">
                <span className={'point ' + (i >= 2 ? 'pending' : '')}>
                  {i < 2 && <Check size="1em" />}
                </span>
                <span className={i > 2 ? 'fade' : ''}>{label}</span>
                <small className="end">{time}</small>
              </div>
              {i === 2 &&
                notes.map((note, j) => (
                  <div className="panel line" key={j}>
                    ↳ {note}
                    <small className="end blue">
                      {paused ? 'Queued' : '✓ Picked up'}
                    </small>
                  </div>
                ))}
            </div>
          ))}
        </div>
        <form
          className="line foot"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) {
              setNotes([...notes, draft])
              write('')
            }
          }}
        >
          <input
            className="fill"
            placeholder="Steer the agent…"
            aria-label="Instruction"
            value={draft}
            onChange={(e) => write(e.target.value)}
          />
          <button
            type="button"
            data-submit
            aria-label="Send instruction"
            className="chip"
            disabled={!draft.trim()}
          >
            <ArrowUp size="1.2em" />
          </button>
        </form>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-steering { width:100%; max-width:434px; margin:auto; container-type:inline-size; font:500 12px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(12px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail:before{top:2em}.rail .panel{margin-left:2em;font-size:.93em} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Timer } from 'lucide-react'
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
  ['Working', '24h 28m', '54'],
  ['Tool calls', '6h 12m', '14'],
  ['Waiting on you', '10h 41m', '24'],
  ['Idle', '3h 39m', '8'],
]

export default function AgentTimeSplit() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-time-split">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <Timer size="1.2em" color="#c082ff" />
          <b>Support agent this week</b>
          <button
            type="button"
            className="chip end"
            onClick={() => select(selected < 0 ? 0 : -1)}
          >
            Open →
          </button>
        </div>
        <div className="panel">
          <div className="line wrap">
            <b style={{ fontSize: '1.4em' }}>45h 00m</b>
            <span className="fill" />
            {rows.map(([s], i) => (
              <button type="button" key={s} onClick={() => select(i)}>
                <Dot i={i} /> <small>{s}</small>
              </button>
            ))}
          </div>
          <div className="ticks">
            {Array.from({ length: 60 }, (_, i) => (
              <i
                key={i}
                style={{
                  background: colors[i < 32 ? 0 : i < 41 ? 1 : i < 55 ? 2 : 3],
                }}
              />
            ))}
          </div>
          <div className="cols" style={{ '--columns': 4 }}>
            {rows.map(([s, time, p], i) => (
              <button
                type="button"
                style={{
                  borderLeft: '2px solid ' + colors[i],
                  paddingLeft: '.6em',
                }}
                key={s}
                onClick={() => select(i)}
              >
                <b>{time}</b>
                <br />
                <small>{p}%</small>
              </button>
            ))}
          </div>
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {rows[selected][0]} · {rows[selected][1]} of 45 hours (
            {rows[selected][2]}%)
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-time-split {
  width: 100%;
  max-width: 555px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.4 "Inter Variable",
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
  .wrap {
    flex-wrap: wrap;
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
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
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
      font-size: min(15px, 4cqw);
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
    background: #252527;
  }
  .panel {
    background: #1d1d1f;
  }
  .ticks {
    display: flex;
    gap: 2px;
    margin: 1.4em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.55em;
    border-radius: 2px;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React,{useState} from 'react'
import {Activity, ArrowRight} from 'lucide-react'

const lanes=[
 ['Lead','#64c6ff',0,7,'Plan','Locate the checkout entry point.'],
 ['Coder','#48dbaf',7,19,'Patch','Apply tax after the discount.'],
 ['Tester','#ffc266',19,26,'Tests','Run 28 cart tests and verify rounding.'],
 ['Review','#f48caa',26,33,'Diff','Check the change against the brief.'],
 ['Docs','#b49afa',33,40,'Notes','Update the checkout release notes.']
]
export default function AgentTiming(){
 const [selected,select]=useState(1)
 const [name,color,start,end,,note]=lanes[selected]
 return <section className="timing-trace">
 <style>{css}</style>
 <div className="timing-wrap">
 <header><Activity size={18} color="#64c6ff"/>Fix the cart total <small>5 agents · 40s</small></header>
 <div className="timing-axis">{[0,10,20,30,40].map(t=><span key={t}>{t}s</span>)}</div>
 <div className="timing-lanes">
 {lanes.map(([who,tint,from,to,task],i)=><button type="button" key={who} aria-pressed={i===selected} onClick={()=>select(i)} style={{'--signal':tint}}>
 <b>{who}</b>
 <span className="signal">
 <span className="pulse" style={{left:from*2.5+'%',width:(to-from)*2.5+'%'}}><span>{task}</span></span>
 </span>
 <small>{to-from}s</small></button>)}
 </div>
 <footer aria-live="polite"><div style={{color}}>{name} <span>{start}s <ArrowRight size={13}/> {end}s</span></div>{note}</footer>
 </div></section>
}
const css=\`
.timing-trace{width:min(100%,660px);font:500 13px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#f0f3f7;container-type:inline-size;text-align:left}
.timing-trace *{box-sizing:border-box}
.timing-wrap{--label:82px;--duration:42px;border:1px solid #303640;border-radius:17px;background:#171b22;padding:clamp(12px,3.5cqw,22px)}
.timing-trace header,.timing-trace footer div,.timing-trace footer span{display:flex;align-items:center;gap:8px;font-weight:650}
.timing-trace header small,.timing-trace footer span{margin-left:auto}
.timing-trace small,.timing-axis,.timing-trace footer span{font-size:12px;font-weight:450;color:#aab5c4}
.timing-axis{display:flex;justify-content:space-between;margin:20px var(--duration) 6px var(--label);font-size:11px}
.timing-lanes button{background:none;color:inherit;border:0;border-radius:7px;padding:0;text-align:left;width:100%;font:inherit;cursor:pointer;display:grid;grid-template-columns:var(--label) 1fr var(--duration);align-items:center}
.timing-lanes button:is(:hover,[aria-pressed=true]){background:#ffffff08}
.timing-lanes small{text-align:right}
.timing-lanes b{font-weight:530;display:flex;align-items:center;gap:6px}
.timing-lanes b:before{content:'';background:var(--signal);border-radius:50%;width:7px;height:7px}
.timing-lanes .signal{position:relative;height:49px;background:linear-gradient(#343e48,#343e48) 0 35px/100% 1px no-repeat,repeating-linear-gradient(90deg,#ffffff12 0 1px,transparent 1px 25%);border-right:1px solid #ffffff12}
.timing-lanes .pulse{position:absolute;display:grid;place-items:center;top:9px;height:27px;color:var(--signal);background:color-mix(in srgb,currentColor 16%,#171b22);border:2px solid;border-bottom:0;border-radius:5px 5px 0 0;font-size:11px}
.timing-lanes button[aria-pressed=true] .pulse{background:color-mix(in srgb,currentColor 30%,#171b22)}
.timing-lanes button:not(:last-child) .pulse:after{content:'';height:22px;border-right:1px dashed currentColor;position:absolute;top:100%;right:-2px;opacity:.8}
.timing-trace footer{background:#242a33;border-radius:10px;margin-top:14px;padding:12px 14px;color:#bec7d5}
.timing-trace footer div{margin-bottom:4px}
@container(max-width:425px){.timing-wrap{--label:61px;--duration:28px;font-size:11px}.timing-trace small{font-size:10px}.timing-lanes .pulse span{display:none}.timing-trace header{flex-wrap:wrap}}
\``},Symbol.toStringTag,{value:"Module"})))})}}));
