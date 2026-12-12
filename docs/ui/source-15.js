System.register([],(function(e,t){"use strict";return{execute:(function(){e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function BillingSchedule({ onAction }) {
  const [date, D] = useState('2026-01-01'),
    [duration, T] = useState('Milestone'),
    [rows, R] = useState([{ name: 'Set-up fee', repeats: 1, price: 4999 }]),
    [discount, S] = useState(null),
    [min, M] = useState(null)
  const amount = (first) =>
    Math.max(
      +min,
      rows.reduce((n, r) => n + r.price * (first ? 1 : r.repeats), 0) *
        (1 - discount / 100),
    ).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  function update(i, key, val) {
    R(rows.map((r, j) => (i === j ? { ...r, [key]: val } : r)))
  }
  return (
    <div
      className="ex-billing-schedule"
      style={{ width: '100%', maxWidth: 580 }}
    >
      <style>{\`.ex-billing-schedule{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-billing-schedule *{box-sizing:border-box;min-width:0}
.ex-billing-schedule :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-billing-schedule :is(button,select,summary){cursor:pointer}
.ex-billing-schedule button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-billing-schedule button:hover,.ex-billing-schedule button[aria-pressed=true]{background:#8883}
.ex-billing-schedule button:disabled{opacity:.4;cursor:default}
.ex-billing-schedule .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-billing-schedule .primary:hover{opacity:.84}
.ex-billing-schedule .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-billing-schedule .r+.r{margin-top:9px}
.ex-billing-schedule .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-billing-schedule .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-billing-schedule .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-billing-schedule .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-billing-schedule .tabs button[aria-pressed=true],.ex-billing-schedule .tabs button:hover{color:inherit;background:#8883}
.ex-billing-schedule small,.ex-billing-schedule .quiet{color:var(--dim);font-weight:430}
.ex-billing-schedule small{font-size:11.5px}
.ex-billing-schedule .push{margin-left:auto}
.ex-billing-schedule .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-billing-schedule hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-billing-schedule progress{accent-color:var(--blue)}
.ex-billing-schedule :is(h2,h3,p){margin:0}
.ex-billing-schedule button svg{flex:none}
.ex-billing-schedule option{background:var(--plate)}
@container(max-width:620px){.ex-billing-schedule .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-billing-schedule .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-billing-schedule *{animation:none!important;transition:none!important}}
.ex-billing-schedule label>*{width:100%;display:block;margin-top:5px}.ex-billing-schedule .line{display:grid;grid-template-columns:1.4fr 1fr 1fr 28px;gap:5px;align-items:center;margin-bottom:10px}.ex-billing-schedule .line input{background:none;border-color:transparent;padding-inline:4px}\`}</style>
      <div className="box">
        <b>Create a billing schedule</b>
        <p style={{ margin: '8px 0 17px' }}>
          Build-out phase　
          <small>
            {date}　→　{duration}
          </small>
        </p>
        <Grid>
          <label>
            Start date
            <input
              type="date"
              value={date}
              onChange={(e) => D(e.target.value)}
            />
          </label>
          <label>
            Duration
            <select value={duration} onChange={(e) => T(e.target.value)}>
              <option>Milestone</option>
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
          </label>
        </Grid>
        <hr />
        <div className="line">
          <small>NAME</small>
          <small>REPEATS</small>
          <small>PRICE ($)</small>
        </div>
        {rows.map((r, i) => (
          <div className="line" key={i}>
            {Object.keys(r).map((key) => (
              <input
                key={key}
                aria-label={key}
                type={key === 'name' ? 'text' : 'number'}
                min={0}
                value={r[key]}
                onChange={(e) => update(i, key, e.target.value)}
              />
            ))}
            <button
              aria-label="Remove product"
              onClick={() => R(rows.filter((_, j) => j !== i))}
            >
              ×
            </button>
          </div>
        ))}
        <Row>
          <button
            onClick={() =>
              R([...rows, { name: 'Product', repeats: 1, price: 100 }])
            }
          >
            ＋ Add product
          </button>
          <button
            className="push"
            onClick={() => S(discount === null ? 10 : null)}
          >
            Discount %
          </button>
          <button onClick={() => M(min === null ? 100 : null)}>
            Minimum $
          </button>
        </Row>
        {discount !== null && (
          <label>
            Discount %
            <input
              type="number"
              min="0"
              max="100"
              value={discount}
              onChange={(e) => S(Math.min(100, e.target.value))}
            />
          </label>
        )}
        {min !== null && (
          <label>
            Minimum $
            <input
              type="number"
              value={min}
              onChange={(e) => M(e.target.value)}
            />
          </label>
        )}
        <hr />
        <Row>
          <small>First invoice</small>
          <b>{amount(true)}</b>
          <small className="push">Phase total</small>
          <b>{amount(false)}</b>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
  [
    'Research agent',
    'Market scan　　　 Draft brief',
    '0',
    '100',
    '46m',
    'Waiting for source approval',
  ],
  [
    'Code agent',
    'Fix checkout bug　　　 Refactor billing',
    '3',
    '97',
    '21m',
    'Requested merge',
  ],
  [
    'Deploy agent',
    'Build v2.4　　　　　 1h 7m',
    '12',
    '70',
    '1h 33m',
    'Release approval',
  ],
  [
    'Support agent',
    'Answer 14 tickets　　　 Inbox sweep',
    '18',
    '82',
    '14m',
    'Refund confirmation',
  ],
]

export default function BlockedOnYou() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-blocked-on-you">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Blocked on you</b>
          <small className="end">● 1 waiting　 2h 54m lost</small>
        </div>
        <div className="timeline">
          <div className="line">
            <div className="who" />
            <div
              className="line fill"
              style={{ justifyContent: 'space-between' }}
            >
              {['9:00', '10:00', '11:00', 'Now'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </div>
            <div className="duration" />
          </div>
          {rows.map(([name, label, left, width, time, note], i) => (
            <div key={name} className="lane line">
              <div className="who">
                <Dot i={i} /> {name}
              </div>
              <div className="track">
                <i
                  style={{
                    position: 'absolute',
                    left: [24, 43, 27, 49][i] + '%',
                    width: [18, 12, 45, 10][i] + '%',
                    insetBlock: '20%',
                    zIndex: 1,
                    pointerEvents: 'none',
                    background:
                      'repeating-linear-gradient(125deg,#62234588 0 2px,#33192b44 2px 5px)',
                  }}
                />
                <button
                  type="button"
                  className="span"
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                  title={label + ' · ' + note}
                  style={{
                    left: left + '%',
                    width: width + '%',
                    color: colors[i % 8],
                    backgroundColor: colors[i % 8] + '21',
                  }}
                >
                  <span>{label}</span>
                </button>
              </div>
              <small className="duration">{time}</small>
            </div>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected][1]}</b> · {rows[selected][5]}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-blocked-on-you {
  width: 100%;
  max-width: 675px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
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
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .span {
    border-color: #ffffff18;
  }
  .track {
    border-right: 1px solid #ae99e7;
  }
}
\`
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
export default function BreakdownChart({ onAction }) {
  const [measure, M] = useState(0),
    [slice, S] = useState(0),
    [seg, G] = useState(0),
    [hover, H] = useState(null)
  const labels = [
    ['Backlog', 'Todo', 'In progress', 'Review', 'Done', 'Paused'],
    ['Web', 'Mobile', 'Backend', 'Sales', 'Design', 'Ops'],
  ][slice]
  const colors = ['#e66a56', '#ffc844', '#2ba8fb', '#92c8ed', '#ddd']
  const values = [26, 38, 36, 12, 94, 6].map((x, i) =>
    Math.round((slice ? 36 + (i % 3) * 9 - i * 3 : x) * (measure ? 1.8 : 1)),
  )
  const parts = (i) =>
    [0.07, 0.2, 0.24, 0.26, 0.23].map((v, j, a) => a[(i + j + seg) % 5])
  return (
    <div
      className="ex-breakdown-chart"
      style={{ width: '100%', maxWidth: 610 }}
    >
      <style>{\`.ex-breakdown-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-breakdown-chart *{box-sizing:border-box;min-width:0}
.ex-breakdown-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-breakdown-chart :is(button,select,summary){cursor:pointer}
.ex-breakdown-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-breakdown-chart button:hover,.ex-breakdown-chart button[aria-pressed=true]{background:#8883}
.ex-breakdown-chart button:disabled{opacity:.4;cursor:default}
.ex-breakdown-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-breakdown-chart .primary:hover{opacity:.84}
.ex-breakdown-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-breakdown-chart .r+.r{margin-top:9px}
.ex-breakdown-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-breakdown-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-breakdown-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-breakdown-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-breakdown-chart .tabs button[aria-pressed=true],.ex-breakdown-chart .tabs button:hover{color:inherit;background:#8883}
.ex-breakdown-chart small,.ex-breakdown-chart .quiet{color:var(--dim);font-weight:430}
.ex-breakdown-chart small{font-size:11.5px}
.ex-breakdown-chart .push{margin-left:auto}
.ex-breakdown-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-breakdown-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-breakdown-chart progress{accent-color:var(--blue)}
.ex-breakdown-chart :is(h2,h3,p){margin:0}
.ex-breakdown-chart button svg{flex:none}
.ex-breakdown-chart option{background:var(--plate)}
@container(max-width:620px){.ex-breakdown-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-breakdown-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-breakdown-chart *{animation:none!important;transition:none!important}}
.ex-breakdown-chart .stack{display:flex;align-items:end;justify-content:space-around;height:190px;margin:14px auto;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 20%)}.ex-breakdown-chart .stack button{flex-direction:column-reverse;padding:0;gap:0;width:5%;overflow:hidden}.ex-breakdown-chart .stack span{display:block;width:100%}.ex-breakdown-chart .entry{display:grid;grid-template-columns:2fr repeat(6,1fr);padding:6px 0;border-top:1px solid #8883;font-size:clamp(9px,2.3cqw,13px)}.ex-breakdown-chart .entry small{font-size:inherit}\`}</style>
      <div className="box">
        <Row>
          <b>Sprint 24</b>
          <span className="push">
            {values.reduce((a, b) => a + b)} {measure ? 'hours' : 'tasks'}
          </span>
        </Row>
        <br />
        <Grid n={3}>
          {[
            ['Measure', 'Task count', 'Time spent'],
            ['Slice', 'Status', 'Team'],
            ['Segment', 'Priority', 'Size'],
          ].map(([label, a, b], i) => (
            <label key={a}>
              <small>{label}</small>
              <select
                style={{ width: '100%' }}
                onChange={(e) => [M, S, G][i](+e.target.value)}
              >
                <option value="0">{a}</option>
                <option value="1">{b}</option>
              </select>
            </label>
          ))}
        </Grid>
        <div className="stack">
          {values.map((v, i) => (
            <button
              key={i}
              aria-label={labels[i]}
              onPointerEnter={() => H(i)}
              onFocus={() => H(i)}
              style={{
                height: (v / Math.max(...values)) * 90 + '%',
                opacity: hover === null || hover === i ? 1 : 0.6,
              }}
            >
              {parts(i).map((f, j) => (
                <span
                  key={j}
                  style={{ height: f * 100 + '%', background: colors[j] }}
                />
              ))}
            </button>
          ))}
        </div>
        <div className="entry">
          <small>{slice ? 'TEAM' : 'STATUS'}</small>
          <small>Total</small>
          {(seg
            ? ['XS', 'S', 'M', 'L', 'XL']
            : ['Urgent', 'High', 'Med', 'Low', 'None']
          ).map((t, i) => (
            <small key={i} style={{ color: colors[i] }}>
              {t}
            </small>
          ))}
        </div>
        {values.map((v, i) => (
          <div
            className="entry"
            onPointerEnter={() => H(i)}
            onPointerLeave={() => H(null)}
            key={i}
            style={{ background: hover === i ? '#8882' : '' }}
          >
            <span>{labels[i]}</span>
            <b>{v}</b>
            {parts(i).map((f, j, a) => (
              <span key={j}>
                {j === 4
                  ? v - a.slice(0, 4).reduce((n, x) => n + Math.round(x * v), 0)
                  : Math.round(v * f)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function Calendar({ onAction }) {
  const [view, V] = useState(1),
    [start, S] = useState(0),
    [active, A] = useState(null)
  const events = [
    'Standup',
    'Focus time',
    '1:1 Lena and Jonas',
    'Standup',
    'Investor update',
    'Sprint planning',
    'Customer call',
    'Onboarding',
    'Interview',
    'Design review',
  ]
  const day = (n) => new Date(2026, 1, 2 + start + n)
  const fmt = (d) =>
    d.toLocaleDateString('en', { month: 'short', day: 'numeric' })
  const jump = [1, 7, 30, 365][view]
  return (
    <div className="ex-calendar" style={{ width: '100%', maxWidth: 810 }}>
      <style>{\`.ex-calendar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-calendar *{box-sizing:border-box;min-width:0}
.ex-calendar :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-calendar :is(button,select,summary){cursor:pointer}
.ex-calendar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-calendar button:hover,.ex-calendar button[aria-pressed=true]{background:#8883}
.ex-calendar button:disabled{opacity:.4;cursor:default}
.ex-calendar .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-calendar .primary:hover{opacity:.84}
.ex-calendar .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-calendar .r+.r{margin-top:9px}
.ex-calendar .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-calendar .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-calendar .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-calendar .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-calendar .tabs button[aria-pressed=true],.ex-calendar .tabs button:hover{color:inherit;background:#8883}
.ex-calendar small,.ex-calendar .quiet{color:var(--dim);font-weight:430}
.ex-calendar small{font-size:11.5px}
.ex-calendar .push{margin-left:auto}
.ex-calendar .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-calendar hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-calendar progress{accent-color:var(--blue)}
.ex-calendar :is(h2,h3,p){margin:0}
.ex-calendar button svg{flex:none}
.ex-calendar option{background:var(--plate)}
@container(max-width:620px){.ex-calendar .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-calendar .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-calendar *{animation:none!important;transition:none!important}}
.ex-calendar .day{height:422px;position:relative;border-left:1px solid #8882;background:repeating-linear-gradient(#8883 0px 1px,transparent 1px 85px)}.ex-calendar .day button{font-size:12px;display:block;text-align:left;padding:7px}.ex-calendar .day small{display:block}\`}</style>
      <div className="box">
        <Row>
          <b>
            {fmt(day(0))} – {fmt(day(jump - 1))}, {day(0).getFullYear()}
          </b>
          <div className="push">
            <Tabs value={view} set={V} names="Day|Week|Month|Year" />
          </div>
          <button onClick={() => S(start - jump)}>‹</button>
          <button onClick={() => S(0)}>Today</button>
          <button onClick={() => S(start + jump)}>›</button>
        </Row>
        <hr />
        {view < 2 ? (
          <div style={{ overflowX: 'auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '54px repeat(' + (view ? 6 : 1) + ',1fr)',
                minWidth: view ? 640 : 200,
              }}
            >
              <div>
                {['', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM'].map((t, i) => (
                  <div key={i} style={{ height: i ? 85 : 30 }}>
                    <small>{t}</small>
                  </div>
                ))}
              </div>
              {Array.from({ length: view ? 6 : 1 }, (_, i) => (
                <div key={i}>
                  <center style={{ height: 30 }}>{fmt(day(i))}</center>
                  <div className="day">
                    {events.map(
                      (t, j) =>
                        ((j % 5) + (start % 6) + 6) % 6 === (view ? i : 0) && (
                          <button
                            key={j}
                            style={{
                              background: [
                                '#138afa32',
                                '#8565cf42',
                                '#16aa9433',
                                '#e8773933',
                                '#ed466334',
                              ][j % 5],
                              position: 'absolute',
                              left: 3,
                              right: 3,
                              top: (j % 3) * 34 + (j >= 5 ? 169 : 5),
                              height: j % 3 ? 103 : 62,
                            }}
                            onClick={() => A(t + ' · ' + fmt(day(i)))}
                          >
                            {t}
                            <small>
                              {9 +
                                Math.floor(
                                  ((j % 3) * 34 + (j >= 5 ? 169 : 5)) / 85,
                                )}
                              :00
                            </small>
                          </button>
                        ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Grid n={view === 2 ? 7 : 4}>
            {Array.from({ length: view === 2 ? 30 : 12 }, (_, i) => (
              <button
                key={i}
                onClick={() => {
                  S(start + i * (view === 2 ? 1 : 30))
                  V(view - 2)
                }}
              >
                {fmt(day(i * (view === 2 ? 1 : 30)))}
              </button>
            ))}
          </Grid>
        )}
        {active && (
          <Row>
            <b>{active}</b>
            <button className="push" onClick={() => A(null)}>
              Close
            </button>
          </Row>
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
    name: 'Read the claim',
    model: 'Intake agent',
    description: 'Done · 2s',
    status: '',
    x: 16,
    y: 21,
    width: 27,
    info: 'Extracted claim details',
  },
  {
    name: 'Check the cover',
    model: 'Policy agent',
    description: 'Done · 2s',
    status: '',
    x: 16,
    y: 52,
    width: 27,
    info: 'Matched policy and cover',
  },
  {
    name: 'Claim opened',
    model: '',
    description: 'Complete',
    status: '',
    x: 16,
    y: 82,
    width: 27,
    info: 'The claim is ready to assess',
  },
  {
    name: 'Assess the damage',
    model: 'Vision agent',
    description: 'Done · 2s',
    status: '',
    x: 50,
    y: 21,
    width: 27,
    info: 'Photos verified',
  },
  {
    name: 'Price the repair',
    model: 'Estimate agent',
    description: 'Done · 2s',
    status: '',
    x: 50,
    y: 52,
    width: 27,
    info: 'Repair estimate $2,480',
  },
  {
    name: 'Site visit',
    model: 'Thomas Lee',
    description: 'Optional',
    status: '',
    x: 50,
    y: 82,
    width: 27,
    info: 'No site visit required',
  },
  {
    name: 'Approve the payout',
    model: 'Mara Lindqvist',
    description: 'Needs approval',
    status: '',
    x: 84,
    y: 21,
    width: 27,
    info: 'Review repair estimate and coverage',
  },
  {
    name: 'Pay out $2,480',
    model: 'Stripe',
    description: 'Waiting',
    status: '',
    x: 84,
    y: 52,
    width: 27,
    info: 'Needs approval before payout',
  },
  {
    name: 'Claim settled',
    model: '',
    description: 'Waiting',
    status: '',
    x: 84,
    y: 82,
    width: 27,
    info: 'Waiting on settlement',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 5],
  [4, 6],
  [6, 7],
  [7, 8],
]

export default function CaseModel() {
  const [selected, select] = useState(-1)
  const [claim, choose] = useState(0)
  const [accepted, approve] = useState([])
  return (
    <div className="local-case-model">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          {[8621, 8652, 8639].map((n, i) => (
            <button
              type="button"
              className="chip"
              key={i}
              aria-pressed={claim === i}
              onClick={() => choose(i)}
            >
              <Dot i={i} />
              Claim #{n}
            </button>
          ))}
          <small className="end hide">Claim form　 Policy　 Photos</small>
        </div>
        <div className="cols">
          {['Intake', 'Assessment', 'Settlement'].map((s) => (
            <small key={s}>{s}</small>
          ))}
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
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <b>{i === 7 ? 'Pay out $' + [2480, 1600, 3200][claim] : name}</b>
              <small>{model}</small>
              <Badge
                color={
                  i === 6 && !accepted.includes(claim) ? colors[3] : colors[5]
                }
              >
                {i >= 6 && accepted.includes(claim)
                  ? i === 6
                    ? 'Approved'
                    : 'Ready'
                  : description}
              </Badge>
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected === 6 && !accepted.includes(claim) && (
              <button
                type="button"
                className="chip"
                onClick={() => approve([...accepted, claim])}
              >
                Approve
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-case-model {
  width: 100%;
  max-width: 585px;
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
      font-size: min(10px, 4cqw);
      padding: 0.8em;
    }
    .hide {
      display: none;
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
    height: 26em;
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
      height: 29.9em;
    }
  }
  .diagram {
    background: repeating-linear-gradient(
      90deg,
      #ffffff08 0 32%,
      transparent 32% 34%
    );
  }
  .node {
    background: #19191c;
  }
  .node .chip {
    margin-top: 0.45em;
  }
  @container (max-width:440px) {
    .diagram {
      height: 34em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function CitedAnswer({ onAction }) {
  const [at, F] = useState(1),
    [follow, Q] = useState(false)
  const refs = [
    [
      'Tokenwise',
      'How the cache works',
      'Prompt caching saves time by reusing computation from the beginning of each request. ',
    ],
    [
      'Latency Notes',
      'Designing cache-friendly prompts',
      'Keep the first part identical. Place shared tools, rules and documents first, then append the details that change. ',
    ],
    [
      'Inference Weekly',
      'Performance measurement',
      'Compare the time to first token before and after your changes.',
    ],
  ]
  return (
    <div className="ex-cited-answer" style={{ width: '100%', maxWidth: 460 }}>
      <style>{\`.ex-cited-answer{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-cited-answer *{box-sizing:border-box;min-width:0}
.ex-cited-answer :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-cited-answer :is(button,select,summary){cursor:pointer}
.ex-cited-answer button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-cited-answer button:hover,.ex-cited-answer button[aria-pressed=true]{background:#8883}
.ex-cited-answer button:disabled{opacity:.4;cursor:default}
.ex-cited-answer .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-cited-answer .primary:hover{opacity:.84}
.ex-cited-answer .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-cited-answer .r+.r{margin-top:9px}
.ex-cited-answer .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-cited-answer .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-cited-answer .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-cited-answer .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-cited-answer .tabs button[aria-pressed=true],.ex-cited-answer .tabs button:hover{color:inherit;background:#8883}
.ex-cited-answer small,.ex-cited-answer .quiet{color:var(--dim);font-weight:430}
.ex-cited-answer small{font-size:11.5px}
.ex-cited-answer .push{margin-left:auto}
.ex-cited-answer .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-cited-answer hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-cited-answer progress{accent-color:var(--blue)}
.ex-cited-answer :is(h2,h3,p){margin:0}
.ex-cited-answer button svg{flex:none}
.ex-cited-answer option{background:var(--plate)}
@container(max-width:620px){.ex-cited-answer .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-cited-answer .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-cited-answer *{animation:none!important;transition:none!important}}
.ex-cited-answer button{padding:3px 6px;font-size:12px}\`}</style>
      <div className="box">
        <small>▥　3 sources · 12 pages read</small>
        <p style={{ lineHeight: 1.8, margin: '15px 0' }}>
          {refs.map(([name, , text], i) => (
            <span
              key={name}
              style={{ background: at === i ? '#5e95fe35' : '' }}
            >
              {text}
              <button
                onMouseEnter={() => F(i)}
                onFocus={() => F(i)}
                onClick={() => F(i)}
              >
                {i + 1}
              </button>{' '}
            </span>
          ))}
        </p>
        <Row>
          {refs.map(([name], i) => (
            <button key={name} aria-pressed={at === i} onClick={() => F(i)}>
              {name}
            </button>
          ))}
        </Row>
        <hr />
        <small>{refs[at][0]}</small>
        <h3>{refs[at][1]}</h3>
        <hr />
        <Row>
          <small>Quote from {refs[at][0]}</small>
          <button className="push" onClick={() => Q(!follow)}>
            Follow up →
          </button>
        </Row>
        {follow && (
          <textarea
            aria-label="Question"
            key={at}
            defaultValue={refs[at][2]}
            style={{ width: '100%' }}
          />
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Grid2X2, Paperclip } from 'lucide-react'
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
export default function CollaborationStream({ onAction }) {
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
  const [tab, T] = useState(0)
  const people = ['You', 'Writer', 'Orchestrator', 'Coder']
  return (
    <div
      className="ex-collaboration-stream"
      style={{ width: '100%', maxWidth: 530 }}
    >
      <style>{\`.ex-collaboration-stream{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-collaboration-stream *{box-sizing:border-box;min-width:0}
.ex-collaboration-stream :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-collaboration-stream :is(button,select,summary){cursor:pointer}
.ex-collaboration-stream button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-collaboration-stream button:hover,.ex-collaboration-stream button[aria-pressed=true]{background:#8883}
.ex-collaboration-stream button:disabled{opacity:.4;cursor:default}
.ex-collaboration-stream .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-collaboration-stream .primary:hover{opacity:.84}
.ex-collaboration-stream .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-collaboration-stream .r+.r{margin-top:9px}
.ex-collaboration-stream .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-collaboration-stream .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-collaboration-stream .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-collaboration-stream .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-collaboration-stream .tabs button[aria-pressed=true],.ex-collaboration-stream .tabs button:hover{color:inherit;background:#8883}
.ex-collaboration-stream small,.ex-collaboration-stream .quiet{color:var(--dim);font-weight:430}
.ex-collaboration-stream small{font-size:11.5px}
.ex-collaboration-stream .push{margin-left:auto}
.ex-collaboration-stream .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-collaboration-stream hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-collaboration-stream progress{accent-color:var(--blue)}
.ex-collaboration-stream :is(h2,h3,p){margin:0}
.ex-collaboration-stream button svg{flex:none}
.ex-collaboration-stream option{background:var(--plate)}
@container(max-width:620px){.ex-collaboration-stream .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-collaboration-stream .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-collaboration-stream *{animation:none!important;transition:none!important}}
.ex-collaboration-stream .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-collaboration-stream .line+.line{border-top:1px solid var(--line)}.ex-collaboration-stream button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-collaboration-stream .strip{overflow:auto}.ex-collaboration-stream .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-collaboration-stream .msg{border-left:1px solid #8884;padding:15px;margin-left:8px}.ex-collaboration-stream .quote{background:#8882;border-radius:7px;padding:8px;margin:8px 0}.ex-collaboration-stream .msg button{margin-top:8px}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Live</b>
          <Tabs
            names="Everyone|You|Writer|Orchestrator|Coder"
            value={tab}
            set={T}
          />
        </Row>
        <hr />
        {[
          'Check plan limits before we ship.',
          'Copy for the three plans is ready in Notion. Free says no seat limit.',
          'Here is everything you need – copy, prices and the Figma frames.',
          'Updating the pricing table now.',
        ].map(
          (s, i) =>
            (tab === 0 || i === tab - 1) && (
              <div className="msg" key={s}>
                <Row>
                  <Grid2X2 size={14} color={colors[i]} />
                  <b>{people[i]}</b>
                  <small className="push">14:0{i}</small>
                </Row>
                <div className="quote">
                  To{' '}
                  <Tag color={colors[(i + 1) % 4]}>{people[(i + 1) % 4]}</Tag>
                  <p>
                    {
                      [
                        'Check plans',
                        'Draft the copy',
                        'Handoff',
                        'Code changes',
                      ][i]
                    }
                  </p>
                </div>
                <p>{s}</p>
                <button onClick={() => pick(i)}>
                  <Paperclip size={13} />
                  {
                    [
                      'limits.md',
                      'plans-copy.md',
                      'Pricing / Desktop',
                      'pricing.tsx',
                    ][i]
                  }
                </button>
                {at === i && (
                  <pre>
                    {
                      [
                        'Free · 10 seats',
                        'Pro · $19 monthly',
                        '1280 × 840',
                        'const seats = 10',
                      ][i]
                    }
                  </pre>
                )}
              </div>
            ),
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function Combobox({ onAction }) {
  const [q, Q] = useState(''),
    [selected, S] = useState([]),
    [at, A] = useState(0),
    [open, O] = useState(true)
  const rows = [
    'Maya Chen|Product Designer',
    'Jonas Weber|Design Lead',
    'Priya Raman|Brand Designer',
    'Sara Okafor|Staff Engineer',
    'Leo Martins|Frontend',
    'Iris Park|DevOps',
  ].filter((x) => x.toLowerCase().includes(q.toLowerCase()))
  const pick = (x) => {
    const next = selected.includes(x)
      ? selected.filter((t) => t !== x)
      : [...selected, x]
    S(next)
    onAction?.(next)
  }
  return (
    <div className="ex-combobox" style={{ width: '100%', maxWidth: 400 }}>
      <style>{\`.ex-combobox{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-combobox *{box-sizing:border-box;min-width:0}
.ex-combobox :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-combobox :is(button,select,summary){cursor:pointer}
.ex-combobox button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-combobox button:hover,.ex-combobox button[aria-pressed=true]{background:#8883}
.ex-combobox button:disabled{opacity:.4;cursor:default}
.ex-combobox .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-combobox .primary:hover{opacity:.84}
.ex-combobox .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-combobox .r+.r{margin-top:9px}
.ex-combobox .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-combobox .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-combobox .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-combobox .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-combobox .tabs button[aria-pressed=true],.ex-combobox .tabs button:hover{color:inherit;background:#8883}
.ex-combobox small,.ex-combobox .quiet{color:var(--dim);font-weight:430}
.ex-combobox small{font-size:11.5px}
.ex-combobox .push{margin-left:auto}
.ex-combobox .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-combobox hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-combobox progress{accent-color:var(--blue)}
.ex-combobox :is(h2,h3,p){margin:0}
.ex-combobox button svg{flex:none}
.ex-combobox option{background:var(--plate)}
@container(max-width:620px){.ex-combobox .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-combobox .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-combobox *{animation:none!important;transition:none!important}}
.ex-combobox button,.ex-combobox input{border:0}.ex-combobox input{flex:1}.ex-combobox .box{margin-top:7px}.ex-combobox .box>small{display:block;margin:14px 0 5px}\`}</style>
      <b>Reviewers</b>
      <div className="box">
        <Row>
          {selected.map((x) => (
            <button key={x} onClick={() => pick(x)}>
              {x.split('|')[0]} ×
            </button>
          ))}
          <input
            aria-label="Find reviewers"
            placeholder="Add reviewers…"
            value={q}
            onFocus={() => O(true)}
            onChange={(e) => {
              Q(e.target.value)
              A(0)
              O(true)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') O(false)
              if (rows.length && e.key === 'Enter') pick(rows[at])
              if (rows.length && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
                e.preventDefault()
                A(
                  (at + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) %
                    rows.length,
                )
              }
            }}
          />
          <button
            className="push"
            aria-expanded={open}
            onClick={() => O(!open)}
          >
            ⌄
          </button>
        </Row>
        {open && (
          <>
            {rows.map((x, i) => {
              const [name, role] = x.split('|')
              return (
                <React.Fragment key={x}>
                  {(i === 0 || role === 'Staff Engineer') && (
                    <small>
                      {/Designer|Lead/.test(role) ? 'DESIGN' : 'ENGINEERING'}
                    </small>
                  )}
                  <button
                    style={{
                      justifyContent: 'flex-start',
                      width: '100%',
                      background: at === i ? '#8882' : 'none',
                    }}
                    onMouseEnter={() => A(i)}
                    onClick={() => pick(x)}
                  >
                    <b>
                      {name
                        .split(' ')
                        .map((t) => t[0])
                        .join('')}
                    </b>{' '}
                    {name} <small>{role}</small>
                    {selected.includes(x) && ' ✓'}
                  </button>
                </React.Fragment>
              )
            })}
            {!rows.length && 'No reviewers found'}
            <hr />
            <Row>
              {selected.length} selected
              <small className="push">↑ ↓ to move　Enter to select</small>
            </Row>
          </>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
