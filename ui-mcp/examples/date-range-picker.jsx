'use client'
import React, { useState } from 'react'
import { CalendarDays } from 'lucide-react'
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
export default function DateRangePicker({ onAction }) {
  const [left, L] = useState(10),
    [range, R] = useState([13, 42]),
    [preset, P] = useState(3),
    [compare, C] = useState(0),
    [pending, B] = useState(null),
    [hover, H] = useState(null),
    [saved, S] = useState(false)
  const date = (i) => new Date(2026, 10, i)
  const fmt = (i) =>
    date(i).toLocaleDateString('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  const shown =
    pending === null ? range : [pending, hover ?? pending].sort((a, b) => a - b)
  function pick(i) {
    S(false)
    P(-1)
    if (pending === null) {
      B(i)
      H(i)
    } else {
      R([pending, i].sort((a, b) => a - b))
      B(null)
    }
  }
  return (
    <div
      className="ex-date-range-picker"
      style={{ width: '100%', maxWidth: 625 }}
    >
      <style>{`.ex-date-range-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-date-range-picker *{box-sizing:border-box;min-width:0}
.ex-date-range-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-date-range-picker :is(button,select,summary){cursor:pointer}
.ex-date-range-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-date-range-picker button:hover,.ex-date-range-picker button[aria-pressed=true]{background:#8883}
.ex-date-range-picker button:disabled{opacity:.4;cursor:default}
.ex-date-range-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-date-range-picker .primary:hover{opacity:.84}
.ex-date-range-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-date-range-picker .r+.r{margin-top:9px}
.ex-date-range-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-date-range-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-date-range-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-date-range-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-date-range-picker .tabs button[aria-pressed=true],.ex-date-range-picker .tabs button:hover{color:inherit;background:#8883}
.ex-date-range-picker small,.ex-date-range-picker .quiet{color:var(--dim);font-weight:430}
.ex-date-range-picker small{font-size:11.5px}
.ex-date-range-picker .push{margin-left:auto}
.ex-date-range-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-date-range-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-date-range-picker progress{accent-color:var(--blue)}
.ex-date-range-picker :is(h2,h3,p){margin:0}
.ex-date-range-picker button svg{flex:none}
.ex-date-range-picker option{background:var(--plate)}
@container(max-width:620px){.ex-date-range-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-date-range-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-date-range-picker *{animation:none!important;transition:none!important}}
.ex-date-range-picker .picker-grid{display:grid;grid-template-columns:100px 1fr 1fr;gap:10px}.ex-date-range-picker .days{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-top:10px}.ex-date-range-picker .picker-grid button{background:transparent;border:0;padding:5px;font-size:12px}.ex-date-range-picker .days button.primary{background:#f4f4f4;color:#111}@container(max-width:550px){.ex-date-range-picker .picker-grid{grid-template-columns:1fr}}`}</style>
      <div className="box">
        <Row>
          <CalendarDays size={17} />
          {fmt(shown[0])} – {fmt(shown[1])}
          <button className="push" onClick={() => L(left - 1)}>
            ‹
          </button>
          <button onClick={() => L(left + 1)}>›</button>
        </Row>
        <hr />
        <div className="picker-grid">
          <div>
            {[
              'Today',
              'Yesterday',
              'Last 7 days',
              'Last 30 days',
              'Last 90 days',
              'This month',
              'Last month',
            ].map((t, i) => (
              <button
                key={t}
                aria-pressed={preset === i}
                onClick={() => {
                  S(false)
                  B(null)
                  L(i === 4 ? 8 : 10)
                  P(i)
                  R(
                    [
                      [42, 42],
                      [41, 41],
                      [36, 42],
                      [13, 42],
                      [-47, 42],
                      [31, 42],
                      [1, 30],
                    ][i],
                  )
                }}
              >
                {t}
              </button>
            ))}
          </div>
          {[left, left + 1].map((m) => {
            const first = new Date(2026, m, 1)
            const n = Math.round((first - date(1)) / 86400000) + 1
            return (
              <div key={m}>
                <center>{fmt(n)}</center>
                <div className="days">
                  {'MTWTFSS'.split('').map((x, i) => (
                    <small key={i}>{x}</small>
                  ))}
                  {Array.from(
                    { length: new Date(2026, m + 1, 0).getDate() },
                    (_, i) => (
                      <button
                        key={i}
                        onMouseEnter={() => H(n + i)}
                        onClick={() => pick(n + i)}
                        className={shown.includes(n + i) ? 'primary' : ''}
                        aria-pressed={n + i >= shown[0] && n + i <= shown[1]}
                        style={{
                          gridColumnStart:
                            i === 0
                              ? ((first.getDay() + 6) % 7) + 1
                              : undefined,
                        }}
                      >
                        {i + 1}
                      </button>
                    ),
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <hr />
        <Row>
          <Tabs
            names="Off|Previous period|Previous year"
            value={compare}
            set={C}
          />
          <button
            className="primary push"
            onClick={() => {
              S(true)
              onAction?.({ range, compare })
            }}
            disabled={pending !== null}
          >
            {saved ? 'Applied ✓' : 'Apply'}
          </button>
        </Row>
      </div>
    </div>
  )
}
