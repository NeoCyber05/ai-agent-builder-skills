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
      <style>{`.ex-agent-overlap-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-overlap-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-overlap-map .line+.line{border-top:1px solid var(--line)}.ex-agent-overlap-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-overlap-map .strip{overflow:auto}.ex-agent-overlap-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}</style>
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
