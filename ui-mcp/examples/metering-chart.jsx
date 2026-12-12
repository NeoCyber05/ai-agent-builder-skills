'use client'
import React, { useState } from 'react'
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
export default function MeteringChart({ onAction }) {
  const [at, A] = useState(20),
    calls = [
      1800, 2200, 2800, 2750, 3100, 2150, 2420, 2510, 2600, 1700, 990, 3300,
      3100, 1450, 2360, 2320, 1780, 2180, 2460, 3100, 2228,
    ]
  return (
    <div className="ex-metering-chart" style={{ width: '100%', maxWidth: 635 }}>
      <style>{`.ex-metering-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-metering-chart *{box-sizing:border-box;min-width:0}
.ex-metering-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-metering-chart :is(button,select,summary){cursor:pointer}
.ex-metering-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-metering-chart button:hover,.ex-metering-chart button[aria-pressed=true]{background:#8883}
.ex-metering-chart button:disabled{opacity:.4;cursor:default}
.ex-metering-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-metering-chart .primary:hover{opacity:.84}
.ex-metering-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-metering-chart .r+.r{margin-top:9px}
.ex-metering-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-metering-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-metering-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-metering-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-metering-chart .tabs button[aria-pressed=true],.ex-metering-chart .tabs button:hover{color:inherit;background:#8883}
.ex-metering-chart small,.ex-metering-chart .quiet{color:var(--dim);font-weight:430}
.ex-metering-chart small{font-size:11.5px}
.ex-metering-chart .push{margin-left:auto}
.ex-metering-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-metering-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-metering-chart progress{accent-color:var(--blue)}
.ex-metering-chart :is(h2,h3,p){margin:0}
.ex-metering-chart button svg{flex:none}
.ex-metering-chart option{background:var(--plate)}
@container(max-width:620px){.ex-metering-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-metering-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-metering-chart *{animation:none!important;transition:none!important}}
.ex-metering-chart .columns{margin:18px 0 6px;height:205px;display:flex;align-items:flex-end;justify-content:space-evenly;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 33%)}.ex-metering-chart .columns button{padding:0;width:2.5%;border-radius:5px 5px 0 0;transition:height .35s}`}</style>
      <div className="box">
        <Row>
          <b>API calls</b>
          <Tag color="#ff6ab0">● Real-time</Tag>
          <small className="push">Sep 1 – Sep 21</small>
        </Row>
        <Row>
          <small>Total volume</small>$53,838　<small>Sep {at + 1}</small>
          {calls[at].toLocaleString()} calls
        </Row>
        <div className="columns">
          {calls.map((v, i) => (
            <button
              aria-label={'Sep ' + (i + 1) + ' · ' + v}
              onPointerEnter={() => A(i)}
              onFocus={() => A(i)}
              key={i}
              style={{
                height: v / 42 + '%',
                background:
                  'linear-gradient(hsl(' +
                  (188 + 90 * Math.sin(i * 0.15)) +
                  ' 58% 75%),#6776ff33)',
                opacity: at === i ? 1 : 0.75,
              }}
            />
          ))}
        </div>
        <Row style={{ justifyContent: 'space-around' }}>
          <small>Sep 5</small>
          <small>Sep 11</small>
          <small>Sep 17</small>
        </Row>
      </div>
    </div>
  )
}
