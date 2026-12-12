'use client'
import React, { useState } from 'react'
import { Grid3X3, LayoutGrid, List, Folder, FolderOpen } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentFinder({ onAction }) {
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
  const [q, Q] = useState(''),
    [list, L] = useState(false)
  const names = [
    'Planner',
    'Coder',
    'Writer',
    'Reviewer',
    'Release',
    'Support Agent',
  ]
  return (
    <div className="ex-agent-finder" style={{ width: '100%', maxWidth: 810 }}>
      <style>{`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-finder *{box-sizing:border-box;min-width:0}
.ex-agent-finder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-finder :is(button,select,summary){cursor:pointer}
.ex-agent-finder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-finder button:hover,.ex-agent-finder button[aria-pressed=true]{background:#8883}
.ex-agent-finder button:disabled{opacity:.4;cursor:default}
.ex-agent-finder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-finder .primary:hover{opacity:.84}
.ex-agent-finder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-finder .r+.r{margin-top:9px}
.ex-agent-finder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-finder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-finder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-finder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-finder .tabs button[aria-pressed=true],.ex-agent-finder .tabs button:hover{color:inherit;background:#8883}
.ex-agent-finder small,.ex-agent-finder .quiet{color:var(--dim);font-weight:430}
.ex-agent-finder small{font-size:11.5px}
.ex-agent-finder .push{margin-left:auto}
.ex-agent-finder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-finder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-finder progress{accent-color:var(--blue)}
.ex-agent-finder :is(h2,h3,p){margin:0}
.ex-agent-finder button svg{flex:none}
.ex-agent-finder option{background:var(--plate)}
@container(max-width:620px){.ex-agent-finder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-finder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-finder *{animation:none!important;transition:none!important}}
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Launch v2.4</b>
          <span className="push" />
          <button aria-label="View" onClick={() => L(!list)}>
            {list ? <LayoutGrid size={14} /> : <List size={14} />}
          </button>
          <input
            style={{ width: 120 }}
            placeholder="Search"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <hr />
        <div className="folders">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: list
                ? '1fr'
                : 'repeat(auto-fit,minmax(85px,1fr))',
              alignContent: 'start',
            }}
          >
            {names.map(
              (s, i) =>
                s.toLowerCase().includes(q.toLowerCase()) && (
                  <button
                    style={{
                      flexDirection: list ? 'row' : 'column',
                      border: 0,
                      background: at === i ? '#4395f533' : 'transparent',
                    }}
                    key={s}
                    onClick={() => pick(i)}
                  >
                    <Folder
                      fill="#56b6f7"
                      stroke="#5fbcff"
                      size={list ? 22 : 44}
                    />
                    {s}
                  </button>
                ),
            )}
          </div>
          <div
            style={{
              textAlign: 'center',
              padding: 16,
              background: 'var(--wash)',
            }}
          >
            <FolderOpen fill="#56b6f7" color="#56b6f7" size={55} />
            <h3>{names[at] || 'Launch v2.4'}</h3>
            <small>Running for 1 h 48 min</small>
            <hr />
            {['Agents', 'Tool calls', 'Failed calls', 'Tokens'].map((s, i) => (
              <Row key={s}>
                <small>{s}</small>
                <b className="push">
                  {
                    [
                      at < 0 ? 15 : 1,
                      15 + (at + 1) * 4,
                      1,
                      279224 - 32000 * (at + 1),
                    ][i]
                  }
                </b>
              </Row>
            ))}
          </div>
        </div>
        <hr />
        <small>Launch v2.4 / {names[at] || '6 items'}</small>
      </div>
    </div>
  )
}
