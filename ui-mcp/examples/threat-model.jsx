'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function ThreatModel({ onAction }) {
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
      ['Customer|Web chat'],
      [
        'Help docs|Vector index',
        'Support agent|Tool access',
        'Customers|Postgres',
      ],
      ['Claude|Model provider', 'Stripe|Payments', 'Slack|Support'],
    ],
    edges = [
      [0, 0, 1, 1, 0],
      [1, 1, 1, 0, 5],
      [1, 1, 1, 2, 5],
      [1, 1, 2, 0, 2],
      [1, 1, 2, 1, 0],
      [1, 1, 2, 2, 3],
    ],
    names = ['Planner', 'Coder', 'Writer', 'Research', 'QA']
  const [tab, T] = useState(0)
  const pos = (col, row) => [
    95 + (col * 570) / (columns.length - 1),
    204 +
      (row - (columns[col].length - 1) / 2) *
        Math.min(76, 384 / columns[col].length),
  ]
  const active = (x, y) => x * 10 + y
  const related = ([x, y, a, b, c]) =>
    at < 0 || [active(x, y), active(a, b)].includes(at)

  return (
    <div className="ex-threat-model" style={{ width: '100%', maxWidth: 810 }}>
      <style>{`.ex-threat-model{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-threat-model *{box-sizing:border-box;min-width:0}
.ex-threat-model :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-threat-model :is(button,select,summary){cursor:pointer}
.ex-threat-model button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-threat-model button:hover,.ex-threat-model button[aria-pressed=true]{background:#8883}
.ex-threat-model button:disabled{opacity:.4;cursor:default}
.ex-threat-model .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-threat-model .primary:hover{opacity:.84}
.ex-threat-model .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-threat-model .r+.r{margin-top:9px}
.ex-threat-model .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-threat-model .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-threat-model .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-threat-model .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-threat-model .tabs button[aria-pressed=true],.ex-threat-model .tabs button:hover{color:inherit;background:#8883}
.ex-threat-model small,.ex-threat-model .quiet{color:var(--dim);font-weight:430}
.ex-threat-model small{font-size:11.5px}
.ex-threat-model .push{margin-left:auto}
.ex-threat-model .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-threat-model hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-threat-model progress{accent-color:var(--blue)}
.ex-threat-model :is(h2,h3,p){margin:0}
.ex-threat-model button svg{flex:none}
.ex-threat-model option{background:var(--plate)}
@container(max-width:620px){.ex-threat-model .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-threat-model .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-threat-model *{animation:none!important;transition:none!important}}
.ex-threat-model .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-threat-model .line+.line{border-top:1px solid var(--line)}.ex-threat-model button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-threat-model .strip{overflow:auto}.ex-threat-model .dot{width:7px;height:7px;border-radius:2px;flex:none}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Threat model</b>
          <small className="push">Trust boundaries</small>
        </Row>
        <hr />
        <div className="strip">
          <div
            style={{
              position: 'relative',
              width: 760,
              height: 405,
              margin: 'auto',
            }}
          >
            <svg width={760} height={405}>
              {edges.map(([x, y, a, b, c, w], i) => {
                const [l, t] = pos(x, y),
                  [r, d] = pos(a, b)
                return (
                  <path
                    key={i}
                    fill="none"
                    stroke={colors[c]}
                    strokeWidth={w || 2}
                    opacity={related(edges[i]) ? 0.45 : 0.09}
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
                const [name, qty, fee] = s.split('|')
                return (
                  <button
                    key={active(x, y)}
                    style={{
                      position: 'absolute',
                      left,
                      top,
                      transform: 'translate(-50%,-50%)',
                      width: x === 1 && false ? 120 : 174,
                      display: 'block',
                      textAlign: 'left',
                      padding: '8px 12px',
                      color: false && x === 1 ? colors[(y % 3) + 2] : 'inherit',
                      background: 'var(--plate)',
                      outline:
                        at === active(x, y) ? '2px solid var(--blue)' : '',
                    }}
                    onClick={() => pick(active(x, y))}
                  >
                    <b>{name}</b>
                    {qty && (
                      <div>
                        <small>
                          {tab ? fee : qty} {fee && !tab ? ' · ' + fee : ''}
                        </small>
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
            ? 'Select a node to inspect connections'
            : columns[Math.floor(at / 10)][at % 10].split('|')[0] +
              ' · ' +
              edges.filter(related).length +
              ' connections'}
        </small>
      </div>
    </div>
  )
}
