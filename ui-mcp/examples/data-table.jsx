'use client'
import React, { useState } from 'react'
const marks = {
  figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
  'linear-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
  'vercel-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E',
  framer:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20d%3D%22M0%200h256v128H128zm0%20128h128l128%20128H128v128L0%20256z%22%2F%3E%3C%2Fsvg%3E',
  'loom-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23625df5%22%20d%3D%22M256%20113.765h-74.858l64.83-37.43l-14.237-24.667l-64.83%2037.43l37.421-64.825l-24.667-14.246l-37.421%2064.826V0h-28.476v74.86L76.326%2010.027L51.667%2024.266L89.096%2089.09L24.265%2051.668l-14.238%2024.66l64.83%2037.43H0v28.477h74.85l-64.823%2037.43l14.238%2024.667l64.824-37.423l-37.43%2064.825l24.667%2014.239l37.429-64.832V256h28.476v-74.853l37.422%2064.826l24.665-14.239l-37.428-64.832l64.83%2037.43l14.24-24.667l-64.825-37.423h74.85v-28.477zM128%20166.73c-21.472%200-38.876-17.403-38.876-38.876S106.528%2088.977%20128%2088.977s38.875%2017.404%2038.875%2038.876c0%2021.473-17.403%2038.876-38.875%2038.876%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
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
export default function DataTable({ onAction }) {
  const marks = [
    logo('figma'),
    logo('linear-icon'),
    logo('vercel-icon'),
    logo('framer'),
    logo('loom-icon'),
  ]
  const initial = [
    ['Figma', 'Design', 'figma.com', 'Mar 12, 2026'],
    ['Linear', 'Issue tracking', 'linear.app', 'Apr 8, 2026'],
    ['Vercel', 'Hosting', 'vercel.com', 'May 6, 2026'],
    ['Framer', 'Website', 'framer.com', 'Sep 28, 2026'],
    ['Loom', 'Video', 'loom.com', 'Nov 18, 2026'],
  ]
  const [history, H] = useState([initial]),
    [at, A] = useState(0),
    [sel, S] = useState([])
  const rows = history[at]
  function save(next) {
    H([...history.slice(0, at + 1), next])
    A(at + 1)
    S([])
    onAction?.(next)
  }
  function edit(i, j, text) {
    const next = rows.map((r) => r.slice())
    text
      .trimEnd()
      .split('\n')
      .forEach((line, k) =>
        line.split('\t').forEach((cell, n) => {
          if (n + j < 4) (next[i + k] ??= ['', '', '', ''])[n + j] = cell
        }),
      )
    save(next)
  }
  return (
    <div className="ex-data-table" style={{ width: '100%', maxWidth: 760 }}>
      <style>{`.ex-data-table{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-data-table *{box-sizing:border-box;min-width:0}
.ex-data-table :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-data-table :is(button,select,summary){cursor:pointer}
.ex-data-table button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-data-table button:hover,.ex-data-table button[aria-pressed=true]{background:#8883}
.ex-data-table button:disabled{opacity:.4;cursor:default}
.ex-data-table .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-data-table .primary:hover{opacity:.84}
.ex-data-table .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-data-table .r+.r{margin-top:9px}
.ex-data-table .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-data-table .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-data-table .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-data-table .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-data-table .tabs button[aria-pressed=true],.ex-data-table .tabs button:hover{color:inherit;background:#8883}
.ex-data-table small,.ex-data-table .quiet{color:var(--dim);font-weight:430}
.ex-data-table small{font-size:11.5px}
.ex-data-table .push{margin-left:auto}
.ex-data-table .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-data-table hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-data-table progress{accent-color:var(--blue)}
.ex-data-table :is(h2,h3,p){margin:0}
.ex-data-table button svg{flex:none}
.ex-data-table option{background:var(--plate)}
@container(max-width:620px){.ex-data-table .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-data-table .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-data-table *{animation:none!important;transition:none!important}}
.ex-data-table table{width:100%;min-width:570px;border-collapse:collapse;text-align:left}.ex-data-table th,.ex-data-table td{padding:5px;border-bottom:1px solid var(--line)}.ex-data-table th{color:var(--dim);font-weight:500}.ex-data-table td input:not([type=checkbox]){width:100%;background:none;border:0;padding:6px}`}</style>
      <div className="box">
        <Row>
          <Tag>▤</Tag>
          <b>Design Stack</b>
          <button className="push" disabled={!at} onClick={() => A(at - 1)}>
            ↶
          </button>
          <button disabled={at >= history.length - 1} onClick={() => A(at + 1)}>
            ↷
          </button>
        </Row>
        <hr />
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    checked={!!rows.length && rows.length === sel.length}
                    onChange={(e) =>
                      S(e.target.checked ? rows.map((_, i) => i) : [])
                    }
                  />
                </th>
                {['Tool', 'Category', 'Website', 'Renews'].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={i}
                  style={{ background: sel.includes(i) ? '#4baafa1a' : '' }}
                >
                  <td>
                    <input
                      type="checkbox"
                      aria-label={'Select ' + r[0]}
                      checked={sel.includes(i)}
                      onChange={() =>
                        S(
                          sel.includes(i)
                            ? sel.filter((x) => x !== i)
                            : [...sel, i],
                        )
                      }
                    />
                  </td>
                  {r.map((c, j) => (
                    <td key={j}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        {j === 0 && marks[i]}
                        <input
                          key={at + '-' + j}
                          aria-label={'Row ' + i + ' column ' + j}
                          defaultValue={c}
                          onPaste={(e) => {
                            const t = e.clipboardData.getData('text')
                            if (t.includes('\t')) {
                              e.preventDefault()
                              edit(i, j, t)
                            }
                          }}
                          onBlur={(e) => {
                            if (e.target.value !== c) edit(i, j, e.target.value)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') e.target.blur()
                          }}
                          style={{
                            color:
                              j === 1
                                ? [
                                    '#c790fb',
                                    '#60aff3',
                                    '#aaa',
                                    '#ec78bb',
                                    '#54c195',
                                  ][i % 5]
                                : undefined,
                          }}
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <br />
        <Row>
          <button onClick={() => save([...rows, ['New tool', '', '', '']])}>
            ＋ Add row
          </button>
          {!!sel.length && (
            <button
              onClick={() => save(rows.filter((_, i) => !sel.includes(i)))}
            >
              Remove selected
            </button>
          )}
          <small className="push">Click a cell to edit</small>
        </Row>
      </div>
    </div>
  )
}
