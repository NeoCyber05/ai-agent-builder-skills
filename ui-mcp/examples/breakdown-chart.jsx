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
      <style>{`.ex-breakdown-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-breakdown-chart .stack{display:flex;align-items:end;justify-content:space-around;height:190px;margin:14px auto;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 20%)}.ex-breakdown-chart .stack button{flex-direction:column-reverse;padding:0;gap:0;width:5%;overflow:hidden}.ex-breakdown-chart .stack span{display:block;width:100%}.ex-breakdown-chart .entry{display:grid;grid-template-columns:2fr repeat(6,1fr);padding:6px 0;border-top:1px solid #8883;font-size:clamp(9px,2.3cqw,13px)}.ex-breakdown-chart .entry small{font-size:inherit}`}</style>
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
