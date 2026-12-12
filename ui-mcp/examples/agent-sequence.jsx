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
export default function AgentSequence({ onAction }) {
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
      'Fix the checkout crash',
      'Plan: find, patch, preview',
      'Find the cause',
      'Prepare a branch',
      'search_code("emptyCart")',
      '3 matches',
      'Fix null check',
      'Open preview',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div className="ex-agent-sequence" style={{ width: '100%', maxWidth: 820 }}>
      <style>{`.ex-agent-sequence{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-sequence *{box-sizing:border-box;min-width:0}
.ex-agent-sequence :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-sequence :is(button,select,summary){cursor:pointer}
.ex-agent-sequence button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-sequence button:hover,.ex-agent-sequence button[aria-pressed=true]{background:#8883}
.ex-agent-sequence button:disabled{opacity:.4;cursor:default}
.ex-agent-sequence .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-sequence .primary:hover{opacity:.84}
.ex-agent-sequence .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-sequence .r+.r{margin-top:9px}
.ex-agent-sequence .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-sequence .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-sequence .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-sequence .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-sequence .tabs button[aria-pressed=true],.ex-agent-sequence .tabs button:hover{color:inherit;background:#8883}
.ex-agent-sequence small,.ex-agent-sequence .quiet{color:var(--dim);font-weight:430}
.ex-agent-sequence small{font-size:11.5px}
.ex-agent-sequence .push{margin-left:auto}
.ex-agent-sequence .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-sequence hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-sequence progress{accent-color:var(--blue)}
.ex-agent-sequence :is(h2,h3,p){margin:0}
.ex-agent-sequence button svg{flex:none}
.ex-agent-sequence option{background:var(--plate)}
@container(max-width:620px){.ex-agent-sequence .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-sequence .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-sequence *{animation:none!important;transition:none!important}}
.ex-agent-sequence .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-sequence .line+.line{border-top:1px solid var(--line)}.ex-agent-sequence button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-sequence .strip{overflow:auto}.ex-agent-sequence .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-sequence .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-sequence .span{height:30px;display:flex;align-items:center}.ex-agent-sequence .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Fix the checkout crash</b>
          <small className="push">3 working · 8 messages</small>
        </Row>
        <hr />
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {agents.map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = [0, 17, 17, 17, 50, 33, 50, 65][i],
                width = [17, 36, 17, 34, 18, 34, 20, 30][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div key={s} className="span" style={{}}>
                  <small>0:0{i}</small>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: start + '%',
                        width: width + '%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {s} →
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
