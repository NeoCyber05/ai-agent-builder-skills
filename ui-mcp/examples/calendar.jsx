'use client'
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
      <style>{`.ex-calendar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-calendar .day{height:422px;position:relative;border-left:1px solid #8882;background:repeating-linear-gradient(#8883 0px 1px,transparent 1px 85px)}.ex-calendar .day button{font-size:12px;display:block;text-align:left;padding:7px}.ex-calendar .day small{display:block}`}</style>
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
