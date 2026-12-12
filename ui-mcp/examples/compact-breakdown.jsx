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
export default function CompactBreakdown({ onAction }) {
  const [range, R] = useState(0),
    [focus, F] = useState(null)
  const labels = ['Direct', 'Organic search', 'Referrals', 'Social', 'Email']
  const amounts = [4820, 3910, 2240, 1680, 940].map((n) =>
    Math.round(n * [1, 4, 13][range]),
  )
  const total = amounts.reduce((a, b) => a + b)
  const colors = ['#4cbcff', '#2666bb', '#224279', '#3a4764', '#79808a']
  return (
    <div
      className="ex-compact-breakdown"
      style={{ width: '100%', maxWidth: 368 }}
    >
      <style>{`.ex-compact-breakdown{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-compact-breakdown *{box-sizing:border-box;min-width:0}
.ex-compact-breakdown :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-compact-breakdown :is(button,select,summary){cursor:pointer}
.ex-compact-breakdown button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-compact-breakdown button:hover,.ex-compact-breakdown button[aria-pressed=true]{background:#8883}
.ex-compact-breakdown button:disabled{opacity:.4;cursor:default}
.ex-compact-breakdown .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-compact-breakdown .primary:hover{opacity:.84}
.ex-compact-breakdown .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-compact-breakdown .r+.r{margin-top:9px}
.ex-compact-breakdown .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-compact-breakdown .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-compact-breakdown .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-compact-breakdown .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-compact-breakdown .tabs button[aria-pressed=true],.ex-compact-breakdown .tabs button:hover{color:inherit;background:#8883}
.ex-compact-breakdown small,.ex-compact-breakdown .quiet{color:var(--dim);font-weight:430}
.ex-compact-breakdown small{font-size:11.5px}
.ex-compact-breakdown .push{margin-left:auto}
.ex-compact-breakdown .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-compact-breakdown hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-compact-breakdown progress{accent-color:var(--blue)}
.ex-compact-breakdown :is(h2,h3,p){margin:0}
.ex-compact-breakdown button svg{flex:none}
.ex-compact-breakdown option{background:var(--plate)}
@container(max-width:620px){.ex-compact-breakdown .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-compact-breakdown .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-compact-breakdown *{animation:none!important;transition:none!important}}
`}</style>
      <div className="box">
        <Row>
          <b>Revenue by channel</b>
          <div className="push">
            <Tabs names="7d|30d|90d" value={range} set={R} />
          </div>
        </Row>
        <br />
        <Row>
          <strong className="big">${total.toLocaleString()}</strong>
          <Tag color="#4fbe97">↑ 12.4%</Tag>
        </Row>
        <div
          style={{
            display: 'flex',
            margin: '14px 0',
            borderRadius: 5,
            overflow: 'hidden',
            background: '#8882',
          }}
        >
          {amounts.map((v, i) => (
            <span
              key={i}
              style={{
                background: colors[i],
                height: focus === i ? 9 : 6,
                width: (v / total) * 100 + '%',
              }}
            />
          ))}
        </div>
        {labels.map((t, i) => (
          <button
            key={t}
            className="r"
            style={{
              width: '100%',
              background: focus === i ? '#8882' : 'transparent',
              border: 0,
            }}
            onClick={() => F(i)}
            onPointerEnter={() => F(i)}
          >
            <span style={{ color: colors[i] }}>■</span>
            {t}
            <b className="push">${amounts[i].toLocaleString()}</b>
            <small>{Math.round((amounts[i] * 100) / total)}%</small>
          </button>
        ))}
        <hr />
        <small>
          {focus === null ? 'Largest' : 'Selected'} · {labels[focus ?? 0]}
        </small>
      </div>
    </div>
  )
}
