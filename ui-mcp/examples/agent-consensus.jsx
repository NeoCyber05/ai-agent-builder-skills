'use client'
import React, { useState } from 'react'
import { Grid3X3, Grid2X2 } from 'lucide-react'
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
export default function AgentConsensus({ onAction }) {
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
  const agents = [
    'Architect',
    'Cost agent',
    'Security agent',
    'Data agent',
    'Ops agent',
  ]
  const reasons = [
    'Low latency on aggregations',
    'Compressed storage saves 40%',
    'Keep customer events inside our own VPC',
    'Fast batch inserts',
    'Manage data with fewer replicas',
  ]
  return (
    <div
      className="ex-agent-consensus"
      style={{ width: '100%', maxWidth: 680 }}
    >
      <style>{`.ex-agent-consensus{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-consensus *{box-sizing:border-box;min-width:0}
.ex-agent-consensus :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-consensus :is(button,select,summary){cursor:pointer}
.ex-agent-consensus button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-consensus button:hover,.ex-agent-consensus button[aria-pressed=true]{background:#8883}
.ex-agent-consensus button:disabled{opacity:.4;cursor:default}
.ex-agent-consensus .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-consensus .primary:hover{opacity:.84}
.ex-agent-consensus .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-consensus .r+.r{margin-top:9px}
.ex-agent-consensus .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-consensus .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-consensus .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-consensus .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-consensus .tabs button[aria-pressed=true],.ex-agent-consensus .tabs button:hover{color:inherit;background:#8883}
.ex-agent-consensus small,.ex-agent-consensus .quiet{color:var(--dim);font-weight:430}
.ex-agent-consensus small{font-size:11.5px}
.ex-agent-consensus .push{margin-left:auto}
.ex-agent-consensus .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-consensus hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-consensus progress{accent-color:var(--blue)}
.ex-agent-consensus :is(h2,h3,p){margin:0}
.ex-agent-consensus button svg{flex:none}
.ex-agent-consensus option{background:var(--plate)}
@container(max-width:620px){.ex-agent-consensus .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-consensus .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-consensus *{animation:none!important;transition:none!important}}
.ex-agent-consensus .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-consensus .line+.line{border-top:1px solid var(--line)}.ex-agent-consensus button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-consensus .strip{overflow:auto}.ex-agent-consensus .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-consensus .diagram{display:grid;grid-template-columns:31% 30% 39%;align-items:center;margin-bottom:14px}.ex-agent-consensus .diagram button{height:36px;width:100%;justify-content:flex-start;margin:2px 0;padding:3px;font-size:12px}@container(max-width:420px){.ex-agent-consensus .diagram{grid-template-columns:40% 16% 44%}}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Consensus</b>
          <small>Which database for the analytics events?</small>
          <span className="push" />
          <Tag color="#24bc75">4/5 agree</Tag>
        </Row>
        <hr />
        <div className="diagram">
          <div>
            {agents.map((s, i) => (
              <button key={s} aria-pressed={at === i} onClick={() => pick(i)}>
                <Grid2X2 color={colors[i]} size={14} />
                {s}
              </button>
            ))}
          </div>
          <svg
            width="100%"
            height="200"
            viewBox="0 0 160 200"
            preserveAspectRatio="none"
          >
            {agents.map((s, i) => (
              <path
                key={s}
                stroke={colors[i]}
                opacity={at < 0 || at === i ? 1 : 0.2}
                strokeDasharray={i === 2 ? '3 3' : ''}
                d={
                  'M0 ' +
                  (20 + i * 40) +
                  ' C80 ' +
                  (20 + i * 40) +
                  ' 80 ' +
                  (i === 2 ? 100 : 32) +
                  ' 160 ' +
                  (i === 2 ? 100 : 32)
                }
                fill="none"
              />
            ))}
          </svg>
          <div>
            {['ClickHouse', 'Postgres + Timescale', 'BigQuery'].map((s, i) => (
              <div key={s} style={{ padding: 9, opacity: i ? 0.62 : 1 }}>
                <b>{s}</b>
                {!i && <Tag color="#25b980">Consensus</Tag>}
                <br />
                <small>
                  {[4, 1, 0][i]} votes ·{' '}
                  {['Column store', 'Self-hosted', 'Managed'][i]}
                </small>
              </div>
            ))}
          </div>
        </div>
        <Tag color={colors[at < 0 ? 2 : at]}>
          {agents[at < 0 ? 2 : at]} · {reasons[at < 0 ? 2 : at]}
        </Tag>
      </div>
    </div>
  )
}
