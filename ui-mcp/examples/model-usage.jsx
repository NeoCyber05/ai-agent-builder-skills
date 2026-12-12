'use client'
import React, { useState } from 'react'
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
export default function ModelUsage({ onAction }) {
  const [metric, M] = useState(0),
    [detail, D] = useState('Tasks across all models')
  const rows = [
    ['Anthropic', '#fc5543', 4.06, 'Opus|Sonnet|Haiku'],
    ['OpenAI', '#f8be0d', 2.76, 'GPT|Mini|Nano'],
    ['Google', '#61ca94', 1.98, 'Pro|Flash|Lite'],
    ['xAI', '#028fff', 0.96, 'Grok|Mini|Fast'],
  ]
  const shown = (n) =>
    [
      n.toFixed(2) + 'M',
      '$' + (n * 112).toFixed(2),
      Math.round(n * 3380) + ' requests',
    ][metric]
  return (
    <div className="ex-model-usage" style={{ width: '100%', maxWidth: 680 }}>
      <style>{`.ex-model-usage{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-usage *{box-sizing:border-box;min-width:0}
.ex-model-usage :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-usage :is(button,select,summary){cursor:pointer}
.ex-model-usage button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-usage button:hover,.ex-model-usage button[aria-pressed=true]{background:#8883}
.ex-model-usage button:disabled{opacity:.4;cursor:default}
.ex-model-usage .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-usage .primary:hover{opacity:.84}
.ex-model-usage .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-usage .r+.r{margin-top:9px}
.ex-model-usage .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-usage .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-usage .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-usage .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-usage .tabs button[aria-pressed=true],.ex-model-usage .tabs button:hover{color:inherit;background:#8883}
.ex-model-usage small,.ex-model-usage .quiet{color:var(--dim);font-weight:430}
.ex-model-usage small{font-size:11.5px}
.ex-model-usage .push{margin-left:auto}
.ex-model-usage .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-usage hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-usage progress{accent-color:var(--blue)}
.ex-model-usage :is(h2,h3,p){margin:0}
.ex-model-usage button svg{flex:none}
.ex-model-usage option{background:var(--plate)}
@container(max-width:620px){.ex-model-usage .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-usage .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-usage *{animation:none!important;transition:none!important}}
.ex-model-usage .chart{height:270px;display:flex;align-items:end;margin-top:10px;background:repeating-linear-gradient(#8882 0 1px,transparent 1px 33%)}.ex-model-usage .chart>div{width:25%;text-align:center}.ex-model-usage .chart button{margin:2px auto;padding:0;width:54%;display:block;border:0;border-radius:2px}`}</style>
      <div className="box">
        <Row>
          This week <b>{shown(9.76)}</b>
          <Tag color="#4cd08d">+38%</Tag>
          <div className="push">
            <Tabs
              names="Tokens|Cost|Requests"
              value={metric}
              set={(i) => {
                M(i)
                D('Tasks across all models')
              }}
            />
          </div>
        </Row>
        <div className="chart">
          {rows.map(([name, c, total, models], i) => (
            <div key={name}>
              <small>{shown(total)}</small>
              {models.split('|').map((model, j) => {
                let v = total * [0.18, 0.28, 0.54][j]
                return (
                  <button
                    key={j}
                    aria-label={model}
                    onFocus={() => D(name + ' · ' + model + ' · ' + shown(v))}
                    onPointerEnter={() =>
                      D(name + ' · ' + model + ' · ' + shown(v))
                    }
                    style={{
                      background: c,
                      opacity: 0.45 + j * 0.27,
                      height: v * (40 + metric * 4) * Math.pow(0.9, i * metric),
                    }}
                  />
                )
              })}
              <small>{name}</small>
            </div>
          ))}
        </div>
        <hr />
        {detail}
      </div>
    </div>
  )
}
