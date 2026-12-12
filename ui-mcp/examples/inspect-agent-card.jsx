'use client'
import React, { useState } from 'react'
import { MousePointer2 } from 'lucide-react'
export default function InspectAgentCard({ onAction }) {
  const [at, A] = useState(1)
  return (
    <div
      className="ex-inspect-agent-card"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{`.ex-inspect-agent-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-inspect-agent-card *{box-sizing:border-box;min-width:0}
.ex-inspect-agent-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-inspect-agent-card :is(button,select,summary){cursor:pointer}
.ex-inspect-agent-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-inspect-agent-card button:hover,.ex-inspect-agent-card button[aria-pressed=true]{background:#8883}
.ex-inspect-agent-card button:disabled{opacity:.4;cursor:default}
.ex-inspect-agent-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-inspect-agent-card .primary:hover{opacity:.84}
.ex-inspect-agent-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-inspect-agent-card .r+.r{margin-top:9px}
.ex-inspect-agent-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-inspect-agent-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-inspect-agent-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-inspect-agent-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-inspect-agent-card .tabs button[aria-pressed=true],.ex-inspect-agent-card .tabs button:hover{color:inherit;background:#8883}
.ex-inspect-agent-card small,.ex-inspect-agent-card .quiet{color:var(--dim);font-weight:430}
.ex-inspect-agent-card small{font-size:11.5px}
.ex-inspect-agent-card .push{margin-left:auto}
.ex-inspect-agent-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-inspect-agent-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-inspect-agent-card progress{accent-color:var(--blue)}
.ex-inspect-agent-card :is(h2,h3,p){margin:0}
.ex-inspect-agent-card button svg{flex:none}
.ex-inspect-agent-card option{background:var(--plate)}
@container(max-width:620px){.ex-inspect-agent-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-inspect-agent-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-inspect-agent-card *{animation:none!important;transition:none!important}}
.ex-inspect-agent-card .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-inspect-agent-card .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-inspect-agent-card .art button{font-size:inherit}.ex-inspect-agent-card .art small{font-size:.85em}.ex-inspect-agent-card .inspect{width:66%;transform:perspective(500px) rotateX(21deg) rotateZ(4deg);border:1px dashed #ea546777;border-radius:3cqw;padding:2cqw;background:#1112;box-shadow:0 4cqw 9cqw #0003}
.ex-inspect-agent-card .inspect button{width:100%;height:11cqw;margin:1cqw 0;border:1px dashed transparent;justify-content:start;opacity:.32;position:relative;background:#8882}
.ex-inspect-agent-card .inspect button[aria-pressed=true]{border-color:#499bff;background:linear-gradient(#398cff30 10%,transparent 10%,transparent 90%,#398cff30 90%);opacity:1}
.ex-inspect-agent-card .inspect small,.ex-inspect-agent-card .inspect span{position:absolute;background:#408aff;color:white;top:-2.5cqw;padding:1px 5px;font-size:1.8cqw;border-radius:3px}.ex-inspect-agent-card .inspect span{right:0;top:90%}`}</style>
      <div className="art">
        <div className="inspect">
          {[
            'Researcher　 ·　 Compare five plans',
            '⌘　 Coder　　　　● Running',
            'Build and wire up checkout',
          ].map((text, i) => (
            <button
              key={i}
              aria-pressed={i === at}
              onPointerEnter={() => A(i)}
              onClick={() => A(i)}
            >
              {text}
              {i === at && (
                <>
                  <small>{['Frame', 'Header', 'Body'][i]}</small>
                  <span>W Fill　{260 - i * 12}px</span>
                </>
              )}
            </button>
          ))}
        </div>
        <MousePointer2
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            left: '62%',
            top: 32 + at * 17 + '%',
            transition: '.3s',
          }}
          fill="#333"
          color="#fff"
        />
      </div>
    </div>
  )
}
