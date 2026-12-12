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
export default function TokenForecast({ onAction }) {
  const [year, Y] = useState(0),
    [at, A] = useState(16)
  const data = [
    1, 1, 1.2, 1.3, 1.5, 1.7, 2, 2.2, 2.5, 2.9, 3.2, 3.7, 4, 4.8, 5.7, 6.4, 7.4,
    8, 8.4, 8.8, 9.1, 9.4, 9.7, 9.8,
  ]
  const path = (a, b) =>
    data
      .slice(a, b)
      .map((v, i) => (i + a) * 20 + ',' + (190 - v * 15))
      .join(' ')
  return (
    <div className="ex-token-forecast" style={{ width: '100%', maxWidth: 610 }}>
      <style>{`.ex-token-forecast{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-forecast *{box-sizing:border-box;min-width:0}
.ex-token-forecast :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-forecast :is(button,select,summary){cursor:pointer}
.ex-token-forecast button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-forecast button:hover,.ex-token-forecast button[aria-pressed=true]{background:#8883}
.ex-token-forecast button:disabled{opacity:.4;cursor:default}
.ex-token-forecast .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-forecast .primary:hover{opacity:.84}
.ex-token-forecast .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-forecast .r+.r{margin-top:9px}
.ex-token-forecast .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-forecast .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-forecast .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-forecast .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-forecast .tabs button[aria-pressed=true],.ex-token-forecast .tabs button:hover{color:inherit;background:#8883}
.ex-token-forecast small,.ex-token-forecast .quiet{color:var(--dim);font-weight:430}
.ex-token-forecast small{font-size:11.5px}
.ex-token-forecast .push{margin-left:auto}
.ex-token-forecast .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-forecast hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-forecast progress{accent-color:var(--blue)}
.ex-token-forecast :is(h2,h3,p){margin:0}
.ex-token-forecast button svg{flex:none}
.ex-token-forecast option{background:var(--plate)}
@container(max-width:620px){.ex-token-forecast .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-forecast .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-forecast *{animation:none!important;transition:none!important}}
`}</style>
      <div className="box">
        <Row>
          <b>Agent Token Forecast 2026</b>
          <div className="push">
            <Tabs names="6 months|12 months" value={year} set={Y} />
          </div>
        </Row>
        <svg
          viewBox="0 0 460 210"
          style={{ width: '100%' }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            A(
              Math.max(
                0,
                Math.min(23, Math.round(((e.clientX - r.left) / r.width) * 23)),
              ),
            )
          }}
        >
          {[10, 55, 100, 145, 190].map((y) => (
            <path key={y} d={'M0 ' + y + 'h460'} stroke="#8883" />
          ))}
          <polygon points="320,79 460,9 460,72" fill="#b189ff24" />
          <polyline points={path(0, 13)} fill="none" stroke="#9794c8" />
          <polyline
            points={path(12, 17)}
            fill="none"
            stroke="#ff5599"
            strokeWidth="2"
          />
          <polyline
            points={path(16, 24)}
            strokeDasharray="4 4"
            fill="none"
            stroke="#b589ff"
          />
          <path d={'M' + at * 20 + ' 5v185'} stroke="#8887" />
          <circle cx={at * 20} cy={190 - data[at] * 15} r="4" fill="#ff739a" />
        </svg>
        <Row style={{ justifyContent: 'space-between' }}>
          {(year ? 'Jan Mar May Jul Sep Nov' : 'Jul Aug Sep Oct Nov Dec')
            .split(' ')
            .map((t) => (
              <small key={t}>{t}</small>
            ))}
        </Row>
        <hr />
        <Grid n={3}>
          {['Selected period', 'Year-end forecast', 'Since rollout'].map(
            (t, i) => (
              <div className="box" key={t}>
                <small>{t}</small>
                <h2>{[data[at] + 'M', '9.8M', '+80%'][i]}</h2>
              </div>
            ),
          )}
        </Grid>
      </div>
    </div>
  )
}
