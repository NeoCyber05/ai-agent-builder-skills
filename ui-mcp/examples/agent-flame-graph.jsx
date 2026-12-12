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
export default function AgentFlameGraph({ onAction }) {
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
  const [mode, M] = useState(0),
    [q, Q] = useState('')
  const runs = [
      'Orchestrator',
      'Planner',
      'Researcher',
      'Coder',
      'Docs',
      'Test runner',
      'Search',
      'Read',
      'Patch',
      'Repro',
      'Refactor',
      'Run tests',
      'Review',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-agent-flame-graph"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{`.ex-agent-flame-graph{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-flame-graph *{box-sizing:border-box;min-width:0}
.ex-agent-flame-graph :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-flame-graph :is(button,select,summary){cursor:pointer}
.ex-agent-flame-graph button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-flame-graph button:hover,.ex-agent-flame-graph button[aria-pressed=true]{background:#8883}
.ex-agent-flame-graph button:disabled{opacity:.4;cursor:default}
.ex-agent-flame-graph .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-flame-graph .primary:hover{opacity:.84}
.ex-agent-flame-graph .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-flame-graph .r+.r{margin-top:9px}
.ex-agent-flame-graph .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-flame-graph .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-flame-graph .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-flame-graph .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-flame-graph .tabs button[aria-pressed=true],.ex-agent-flame-graph .tabs button:hover{color:inherit;background:#8883}
.ex-agent-flame-graph small,.ex-agent-flame-graph .quiet{color:var(--dim);font-weight:430}
.ex-agent-flame-graph small{font-size:11.5px}
.ex-agent-flame-graph .push{margin-left:auto}
.ex-agent-flame-graph .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-flame-graph hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-flame-graph progress{accent-color:var(--blue)}
.ex-agent-flame-graph :is(h2,h3,p){margin:0}
.ex-agent-flame-graph button svg{flex:none}
.ex-agent-flame-graph option{background:var(--plate)}
@container(max-width:620px){.ex-agent-flame-graph .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-flame-graph .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-flame-graph *{animation:none!important;transition:none!important}}
.ex-agent-flame-graph .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-flame-graph .line+.line{border-top:1px solid var(--line)}.ex-agent-flame-graph button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-flame-graph .strip{overflow:auto}.ex-agent-flame-graph .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-flame-graph .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-flame-graph .span{height:30px;display:flex;align-items:center}.ex-agent-flame-graph .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Ship v2.4</b>
          <span className="push" />
          <Tabs names="Time|Tokens|Cost" value={mode} set={M} />
        </Row>
        <hr />
        <Row>
          <small>
            {at < 0 ? 'Run · select a span' : runs[at] + ' · ' + (5 + at) + 's'}
          </small>
          <input
            type="search"
            className="push"
            placeholder="Filter calls"
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {['0s', '15s', '30s', '45s', '1m', '1m 15s'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = [0, 1, 20, 46, 31, 67, 3, 20, 48, 74, 80, 87, 91][
                  i
                ],
                width = [100, 18, 25, 54, 13, 32, 12, 10, 16, 24, 16, 12, 6][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div
                  key={s}
                  className="span"
                  style={{
                    position: 'absolute',
                    left: start + '%',
                    width: width + '%',
                    top: 40 + [0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 4, 5, 6][i] * 28,
                  }}
                >
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: 0,
                        width: '100%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {s}{' '}
                      {mode === 2
                        ? '$' + (width * 0.01).toFixed(2)
                        : mode
                          ? width + 'k'
                          : width + 's'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {at >= 0 && (
          <Tag>
            {runs[at]} · {agents[at % 6]} · {at === 8 ? 'Failed' : 'Complete'}
          </Tag>
        )}
      </div>
    </div>
  )
}
