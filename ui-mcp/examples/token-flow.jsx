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
export default function TokenFlow({ onAction }) {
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
        'System prompt|14K|$0.07',
        'You|8K|$0.03',
        'Agent turns|12K|$0.05',
        'Tool results|154K|$0.73',
        'Files|91K|$0.38',
        'Memory|22K|$0.12',
      ],
      ['Claude Sonnet|181K|$1.08', 'GPT-5|52K|$0.26', 'Gemini Flash|68K|$0.04'],
      [
        'Answer delivered|244K|$1.17',
        'Retried|55K|$0.20',
        'Cancelled|2K|$0.01',
      ],
    ],
    edges = [
      [0, 0, 1, 0, 1, 2],
      [0, 0, 1, 1, 1, 0.56],
      [0, 0, 1, 2, 1, 0.76],
      [0, 1, 1, 0, 2, 2],
      [0, 1, 1, 1, 2, 0.56],
      [0, 1, 1, 2, 2, 0.76],
      [0, 2, 1, 0, 0, 3],
      [0, 2, 1, 1, 0, 0.8400000000000001],
      [0, 2, 1, 2, 0, 1.1400000000000001],
      [0, 3, 1, 0, 4, 26],
      [0, 3, 1, 1, 4, 7.280000000000001],
      [0, 3, 1, 2, 4, 9.88],
      [0, 4, 1, 0, 3, 16],
      [0, 4, 1, 1, 3, 4.48],
      [0, 4, 1, 2, 3, 6.08],
      [0, 5, 1, 0, 0, 4],
      [0, 5, 1, 1, 0, 1.12],
      [0, 5, 1, 2, 0, 1.52],
      [1, 0, 2, 0, 4, 25],
      [1, 0, 2, 1, 3, 7],
      [1, 1, 2, 0, 4, 7],
      [1, 1, 2, 1, 3, 3],
      [1, 2, 2, 0, 4, 10],
      [1, 2, 2, 2, 2, 1],
    ]
  const [tab, T] = useState(0)
  const pos = (col, row) => [
    109 + col * 271,
    225 +
      (row - (columns[col].length - 1) / 2) *
        Math.min(78, 444 / columns[col].length),
  ]
  const active = (x, y) => x * 10 + y
  const related = ([x, y, a, b, c]) =>
    at < 0 || [active(x, y), active(a, b)].includes(at)

  return (
    <div className="ex-token-flow" style={{ width: '100%', maxWidth: 810 }}>
      <style>{`.ex-token-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-flow *{box-sizing:border-box;min-width:0}
.ex-token-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-flow :is(button,select,summary){cursor:pointer}
.ex-token-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-flow button:hover,.ex-token-flow button[aria-pressed=true]{background:#8883}
.ex-token-flow button:disabled{opacity:.4;cursor:default}
.ex-token-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-flow .primary:hover{opacity:.84}
.ex-token-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-flow .r+.r{margin-top:9px}
.ex-token-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-flow .tabs button[aria-pressed=true],.ex-token-flow .tabs button:hover{color:inherit;background:#8883}
.ex-token-flow small,.ex-token-flow .quiet{color:var(--dim);font-weight:430}
.ex-token-flow small{font-size:11.5px}
.ex-token-flow .push{margin-left:auto}
.ex-token-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-flow progress{accent-color:var(--blue)}
.ex-token-flow :is(h2,h3,p){margin:0}
.ex-token-flow button svg{flex:none}
.ex-token-flow option{background:var(--plate)}
@container(max-width:620px){.ex-token-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-flow *{animation:none!important;transition:none!important}}
.ex-token-flow .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-flow .line+.line{border-top:1px solid var(--line)}.ex-token-flow button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-flow .strip{overflow:auto}.ex-token-flow .dot{width:7px;height:7px;border-radius:2px;flex:none}
.ex-token-flow .strip b{display:block;line-height:1.15;font-size:12px}
.ex-token-flow .meter{height:3px;margin-top:4px;background:#8882;border-radius:4px;overflow:hidden}
.ex-token-flow .meter i{display:block;height:100%;border-radius:4px;transition:width .3s}
.ex-token-flow .strip button:hover{border-color:#48acff}
@container(max-width:486px){.ex-token-flow .strip b{font-size:11px}.ex-token-flow .strip small{font-size:10px}.ex-token-flow .strip button{padding:6px 4px!important;overflow-wrap:anywhere}}
`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Answer a refund question</b>
          <span className="push" />
          <Tabs names="Tokens|$" value={tab} set={T} />
        </Row>
        <hr />
        <p>
          <b className="big">{tab ? '$1.38' : '301K'}</b>{' '}
          <small>{tab ? 'cost' : 'tokens'} · last run 301K</small>
        </p>
        <div className="strip">
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 450,
              margin: 'auto',
            }}
          >
            <svg
              viewBox="0 0 760 450"
              width="100%"
              height="450"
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
                    strokeWidth={
                      tab
                        ? (w *
                            parseFloat(columns[x][y].split('|')[2].slice(1)) *
                            301) /
                          (parseFloat(columns[x][y].split('|')[1]) * 1.38)
                        : w
                    }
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
                    aria-pressed={at === active(x, y)}
                    key={active(x, y)}
                    style={{
                      position: 'absolute',
                      left: left / 7.6 + '%',
                      top,
                      transform: 'translate(-50%,-50%)',
                      width: '27%',
                      display: 'block',
                      textAlign: 'left',
                      padding: '8px 9px',
                      color: 'inherit',
                      background: 'light-dark(#f7f8fa,#2b2c30)',
                      outline:
                        at === active(x, y) ? '2px solid var(--blue)' : '',
                    }}
                    onClick={() => pick(active(x, y))}
                  >
                    <b>{name}</b>
                    {qty && (
                      <div>
                        <small>
                          {tab ? fee : qty} ·{' '}
                          {Math.round(
                            (parseFloat(tab ? fee.slice(1) : qty) /
                              (tab ? 1.38 : 301)) *
                              100,
                          )}
                          %
                        </small>
                        <div className="meter">
                          <i
                            style={{
                              background: colors[(x * 2 + y) % colors.length],
                              width:
                                Math.max(
                                  1,
                                  (parseFloat(tab ? fee.slice(1) : qty) /
                                    (tab ? 1.38 : 301)) *
                                    100,
                                ) + '%',
                            }}
                          />
                        </div>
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
