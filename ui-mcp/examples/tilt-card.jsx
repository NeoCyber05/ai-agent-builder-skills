'use client'
import React, { useState } from 'react'
import { Layers, Wifi, Cpu } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function TiltCard({ onAction }) {
  const [p, P] = useState([50, 50])
  return (
    <div className="ex-tilt-card" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-tilt-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tilt-card *{box-sizing:border-box;min-width:0}
.ex-tilt-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tilt-card :is(button,select,summary){cursor:pointer}
.ex-tilt-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tilt-card button:hover,.ex-tilt-card button[aria-pressed=true]{background:#8883}
.ex-tilt-card button:disabled{opacity:.4;cursor:default}
.ex-tilt-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tilt-card .primary:hover{opacity:.84}
.ex-tilt-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tilt-card .r+.r{margin-top:9px}
.ex-tilt-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tilt-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tilt-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tilt-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tilt-card .tabs button[aria-pressed=true],.ex-tilt-card .tabs button:hover{color:inherit;background:#8883}
.ex-tilt-card small,.ex-tilt-card .quiet{color:var(--dim);font-weight:430}
.ex-tilt-card small{font-size:11.5px}
.ex-tilt-card .push{margin-left:auto}
.ex-tilt-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tilt-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tilt-card progress{accent-color:var(--blue)}
.ex-tilt-card :is(h2,h3,p){margin:0}
.ex-tilt-card button svg{flex:none}
.ex-tilt-card option{background:var(--plate)}
@container(max-width:620px){.ex-tilt-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tilt-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tilt-card *{animation:none!important;transition:none!important}}
.ex-tilt-card .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-tilt-card .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-tilt-card .art button{font-size:inherit}.ex-tilt-card .art small{font-size:.85em}.ex-tilt-card .bank{color:white;width:65%;aspect-ratio:1.6;border:1px solid #fff5;border-radius:3cqw;box-shadow:0 4cqw 7cqw #0004;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;transition:transform .15s ease-out;letter-spacing:.1em}`}</style>
      <div className="art">
        <div
          className="bank"
          tabIndex={0}
          onFocus={() => P([65, 30])}
          onBlur={() => P([50, 50])}
          onPointerMove={(e) => {
            const b = e.currentTarget.getBoundingClientRect()
            P([
              ((e.clientX - b.left) / b.width) * 100,
              ((e.clientY - b.top) / b.height) * 100,
            ])
          }}
          onPointerLeave={() => P([50, 50])}
          style={{
            transform:
              'perspective(750px) rotateX(' +
              (50 - p[1]) * 0.4 +
              'deg) rotateY(' +
              (p[0] - 50) * 0.44 +
              'deg)',
            background:
              'radial-gradient(circle at ' +
              p[0] +
              '% ' +
              p[1] +
              '%,#ffffff75,transparent 50%),linear-gradient(125deg,#206be5,#3436ac 40%,#795ce7 65%,#282348)',
          }}
        >
          <Row>
            <Layers /> Studio <Wifi className="push" />
          </Row>
          <Cpu size="6cqw" color="#e6d9bd" />
          <Row>••••　••••　••••　4821</Row>
          <Row>
            Alex Morgan <b className="push">VISA</b>
          </Row>
        </div>
      </div>
    </div>
  )
}
