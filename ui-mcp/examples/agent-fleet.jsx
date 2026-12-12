'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle, Network } from 'lucide-react'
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
export default function AgentFleet({ onAction }) {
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
  const members = [
    'Launch lead',
    'Support lead',
    'Release manager',
    'Market analyst',
  ]
  return (
    <div className="ex-agent-fleet" style={{ width: '100%', maxWidth: 680 }}>
      <style>{`.ex-agent-fleet{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-fleet *{box-sizing:border-box;min-width:0}
.ex-agent-fleet :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-fleet :is(button,select,summary){cursor:pointer}
.ex-agent-fleet button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-fleet button:hover,.ex-agent-fleet button[aria-pressed=true]{background:#8883}
.ex-agent-fleet button:disabled{opacity:.4;cursor:default}
.ex-agent-fleet .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-fleet .primary:hover{opacity:.84}
.ex-agent-fleet .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-fleet .r+.r{margin-top:9px}
.ex-agent-fleet .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-fleet .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-fleet .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-fleet .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-fleet .tabs button[aria-pressed=true],.ex-agent-fleet .tabs button:hover{color:inherit;background:#8883}
.ex-agent-fleet small,.ex-agent-fleet .quiet{color:var(--dim);font-weight:430}
.ex-agent-fleet small{font-size:11.5px}
.ex-agent-fleet .push{margin-left:auto}
.ex-agent-fleet .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-fleet hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-fleet progress{accent-color:var(--blue)}
.ex-agent-fleet :is(h2,h3,p){margin:0}
.ex-agent-fleet button svg{flex:none}
.ex-agent-fleet option{background:var(--plate)}
@container(max-width:620px){.ex-agent-fleet .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-fleet .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-fleet *{animation:none!important;transition:none!important}}
.ex-agent-fleet .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-fleet .line+.line{border-top:1px solid var(--line)}.ex-agent-fleet button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-fleet .strip{overflow:auto}.ex-agent-fleet .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-fleet .fleet{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px}@container(max-width:535px){.ex-agent-fleet .fleet{display:block}}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Fleet</b>
          <span className="push" />
          <small>4 agents / 14 sub-agents · 7 running</small>
          <b>$4.86</b>
        </Row>
        <hr />
        <div className="fleet">
          <div>
            {members.map((s, i) => (
              <button
                className="line"
                key={s}
                aria-pressed={at === i}
                onClick={() => pick(i)}
              >
                <div style={{ flex: 1 }}>
                  <Row>
                    <Sparkle color={colors[i]} size={15} />
                    {s}
                    <span className="push" />
                    <Tag color={i === 3 ? '#29ba79' : colors[0]}>
                      {i === 3 ? 'Done' : 'Running'}
                    </Tag>
                  </Row>
                  <p style={{ margin: '8px 0' }}>
                    {
                      [
                        'Launch the new pricing page by Friday',
                        'Answer 48 open tickets in the queue',
                        'Ship version 2.4 to the App Store',
                        'Write the weekly competitor report',
                      ][i]
                    }
                  </p>
                  <small>
                    {
                      ['1 needs you', '2/4 running', '1 failed', 'All 3 done'][
                        i
                      ]
                    }{' '}
                    · ${[2.16, 1.21, 0.62, 0.87][i]}
                  </small>
                </div>
              </button>
            ))}
          </div>
          <div>
            {at < 0 ? (
              <small>─</small>
            ) : (
              <div className="box">
                <b>{members[at]}</b>
                <hr />
                {[
                  ['Design', 'Copy', 'QA'],
                  ['Triage', 'Billing', 'Product', 'Help'],
                  ['Build', 'Sign', 'Review', 'Deploy'],
                  ['Search', 'Compare', 'Write'],
                ][at].map((s, i) => (
                  <div className="line" key={s}>
                    <Network size={15} />
                    {s}
                    <small className="push">
                      {at === 3 || i === 0 ? 'Complete' : 'In progress'}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
