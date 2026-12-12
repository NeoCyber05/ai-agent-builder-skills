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
export default function AgentMetroMap({ onAction }) {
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
      ['Question', '', 'Brief'],
      ['Search', '', 'Split work'],
      ['Read docs', 'Results', '', 'Draft notes'],
      ['', 'Write fix', 'Trace', 'Screenshots'],
      ['', 'Tests', '', 'Proofread'],
      ['', '', 'Review', '', 'Help article'],
      ['', '', 'Staging', 'E2E tests', 'Translate'],
      ['', '', 'Sign-off', 'Load test', 'Publish docs'],
      ['', 'Production'],
    ],
    edges = [
      [0, 0, 1, 0, 3],
      [1, 0, 2, 0, 3],
      [2, 0, 3, 1, 3],
      [0, 2, 1, 2, 0],
      [1, 2, 3, 2, 0],
      [3, 2, 5, 2, 0],
      [1, 2, 2, 1, 1],
      [2, 1, 4, 1, 1],
      [4, 1, 5, 2, 1],
      [1, 2, 2, 3, 2],
      [2, 3, 4, 3, 2],
      [4, 3, 5, 2, 2],
      [4, 3, 5, 4, 0],
      [5, 4, 7, 4, 0],
      [5, 2, 6, 3, 4],
      [6, 3, 7, 3, 4],
      [7, 3, 7, 2, 4],
      [5, 2, 7, 2, 0],
      [7, 2, 8, 1, 0],
    ],
    names = ['Planner', 'Coder', 'Writer', 'Research', 'QA']
  const pos = (col, row) => [
    95 + (col * 570) / (columns.length - 1),
    36 + row * 73,
  ]
  const active = (x, y) => x * 10 + y
  const related = ([x, y, a, b, c]) => at < 0 || c === at

  return (
    <div
      className="ex-agent-metro-map"
      style={{ width: '100%', maxWidth: 810 }}
    >
      <style>{`.ex-agent-metro-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-metro-map *{box-sizing:border-box;min-width:0}
.ex-agent-metro-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-metro-map :is(button,select,summary){cursor:pointer}
.ex-agent-metro-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-metro-map button:hover,.ex-agent-metro-map button[aria-pressed=true]{background:#8883}
.ex-agent-metro-map button:disabled{opacity:.4;cursor:default}
.ex-agent-metro-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-metro-map .primary:hover{opacity:.84}
.ex-agent-metro-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-metro-map .r+.r{margin-top:9px}
.ex-agent-metro-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-metro-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-metro-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-metro-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-metro-map .tabs button[aria-pressed=true],.ex-agent-metro-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-metro-map small,.ex-agent-metro-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-metro-map small{font-size:11.5px}
.ex-agent-metro-map .push{margin-left:auto}
.ex-agent-metro-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-metro-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-metro-map progress{accent-color:var(--blue)}
.ex-agent-metro-map :is(h2,h3,p){margin:0}
.ex-agent-metro-map button svg{flex:none}
.ex-agent-metro-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-metro-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-metro-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-metro-map .train{display:none}.ex-agent-metro-map *{animation:none!important;transition:none!important}}
.ex-agent-metro-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-metro-map .line+.line{border-top:1px solid var(--line)}.ex-agent-metro-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-metro-map .strip{overflow:auto}.ex-agent-metro-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Ship v2.4</b>
          <span className="push" />
          {names.map((s, i) => (
            <button
              style={{ color: colors[i], padding: 4, fontSize: 11 }}
              key={s}
              onClick={() => pick(i)}
            >
              {s}
            </button>
          ))}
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
                const route = 'M' + l + ' ' + t + ' L' + r + ' ' + d
                return (
                  <g key={i}>
                    <path
                      fill="none"
                      stroke={colors[c]}
                      strokeWidth={w || 2}
                      opacity={related(edges[i]) ? 1 : 0.09}
                      d={route}
                    />
                    {related(edges[i]) && [1, 4, 7, 10, 15].includes(i) && (
                      <circle
                        className="train"
                        r="4.5"
                        fill={colors[c]}
                        stroke="var(--plate)"
                      >
                        <animateMotion
                          dur="3s"
                          repeatCount="indefinite"
                          path={route}
                        />
                      </circle>
                    )}
                  </g>
                )
              })}
            </svg>
            {columns.map((col, x) =>
              col.map((s, y) => {
                if (!s) return null
                const [left, top] = pos(x, y)
                const name = s
                return (
                  <button
                    key={active(x, y)}
                    style={{
                      position: 'absolute',
                      left,
                      top,
                      transform: 'translate(-50%,-50%)',
                      borderRadius: '50%',
                      width: 12,
                      height: 12,
                      padding: 0,
                      border: '2px solid var(--blue)',
                      background: 'var(--plate)',
                      outline:
                        at === active(x, y) ? '2px solid var(--blue)' : '',
                    }}
                    onClick={() =>
                      pick(
                        edges.find(
                          (e) =>
                            (e[0] === x && e[1] === y) ||
                            (e[2] === x && e[3] === y),
                        )?.[4] ?? 0,
                      )
                    }
                  >
                    <small
                      style={{
                        position: 'absolute',
                        top: y % 2 ? 14 : -24,
                        whiteSpace: 'nowrap',
                        color: 'inherit',
                      }}
                    >
                      {name}
                    </small>
                  </button>
                )
              }),
            )}
          </div>
        </div>
        <small>
          {at < 0
            ? 'Select a route'
            : names[at] + ' · ' + edges.filter(related).length + ' connections'}
        </small>
      </div>
    </div>
  )
}
