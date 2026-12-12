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
export default function TokenBudget({ onAction }) {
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
  const [open, O] = useState(false),
    data = [
      170, 151, 75, 128, 212, 203, 285, 168, 190, 124, 159, 131, 108, 149, 184,
      165, 182, 104, 199, 156, 202, 166, 112, 152, 183, 169, 153, 123,
    ]
  return (
    <div className="ex-token-budget" style={{ width: '100%', maxWidth: 490 }}>
      <style>{`.ex-token-budget{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-budget *{box-sizing:border-box;min-width:0}
.ex-token-budget :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-budget :is(button,select,summary){cursor:pointer}
.ex-token-budget button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-budget button:hover,.ex-token-budget button[aria-pressed=true]{background:#8883}
.ex-token-budget button:disabled{opacity:.4;cursor:default}
.ex-token-budget .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-budget .primary:hover{opacity:.84}
.ex-token-budget .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-budget .r+.r{margin-top:9px}
.ex-token-budget .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-budget .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-budget .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-budget .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-budget .tabs button[aria-pressed=true],.ex-token-budget .tabs button:hover{color:inherit;background:#8883}
.ex-token-budget small,.ex-token-budget .quiet{color:var(--dim);font-weight:430}
.ex-token-budget small{font-size:11.5px}
.ex-token-budget .push{margin-left:auto}
.ex-token-budget .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-budget hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-budget progress{accent-color:var(--blue)}
.ex-token-budget :is(h2,h3,p){margin:0}
.ex-token-budget button svg{flex:none}
.ex-token-budget option{background:var(--plate)}
@container(max-width:620px){.ex-token-budget .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-budget .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-budget *{animation:none!important;transition:none!important}}
.ex-token-budget .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-budget .line+.line{border-top:1px solid var(--line)}.ex-token-budget button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-budget .strip{overflow:auto}.ex-token-budget .dot{width:7px;height:7px;border-radius:2px;flex:none}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Research agent tokens</b>
          <button className="push" onClick={() => O(!open)}>
            {open ? 'Close' : 'Open →'}
          </button>
        </Row>
        <hr />
        <Row>
          <b className="big">
            {at < 0
              ? Math.round(data.reduce((a, b) => a + b) / data.length)
              : data[at]}
            K
          </b>
          <small>{at < 0 ? 'avg / run' : 'run ' + (at + 1)}</small>
          <small className="push">Limit · 250K</small>
          <Tag color={colors[2]}>1 over budget</Tag>
        </Row>
        <div
          style={{
            display: 'flex',
            alignItems: 'end',
            height: 120,
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 20,
              width: '100%',
              borderTop: '1px dashed #e34391',
            }}
          />
          {data.map((v, i) => (
            <button
              key={i}
              title={v + 'k'}
              onClick={() => pick(i)}
              style={{
                padding: 0,
                margin: '0 0.8%',
                flex: 1,
                height: v * 0.4,
                background:
                  v > 250
                    ? colors[2]
                    : [colors[4], colors[0], colors[1], colors[3]][i % 4],
              }}
            />
          ))}
        </div>
        <hr />
        <Row>
          {['Opus 5.5', 'GPT-5', 'Gemini Pro', 'Haiku'].map((s, i) => (
            <Tag
              key={s}
              color={[colors[4], colors[0], colors[1], colors[3]][i]}
            >
              {s}
            </Tag>
          ))}
        </Row>
        {open && <p>Peak · 285K tokens on run 7 · 35K above limit</p>}
      </div>
    </div>
  )
}
