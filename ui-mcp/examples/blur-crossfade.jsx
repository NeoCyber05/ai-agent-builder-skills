'use client'
import React, { useState } from 'react'
import { Layers } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function BlurCrossfade({ onAction }) {
  const [step, S] = useState(0)
  return (
    <div className="ex-blur-crossfade" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-blur-crossfade{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-blur-crossfade *{box-sizing:border-box;min-width:0}
.ex-blur-crossfade :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-blur-crossfade :is(button,select,summary){cursor:pointer}
.ex-blur-crossfade button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-blur-crossfade button:hover,.ex-blur-crossfade button[aria-pressed=true]{background:#8883}
.ex-blur-crossfade button:disabled{opacity:.4;cursor:default}
.ex-blur-crossfade .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-blur-crossfade .primary:hover{opacity:.84}
.ex-blur-crossfade .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-blur-crossfade .r+.r{margin-top:9px}
.ex-blur-crossfade .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-blur-crossfade .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-blur-crossfade .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-blur-crossfade .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-blur-crossfade .tabs button[aria-pressed=true],.ex-blur-crossfade .tabs button:hover{color:inherit;background:#8883}
.ex-blur-crossfade small,.ex-blur-crossfade .quiet{color:var(--dim);font-weight:430}
.ex-blur-crossfade small{font-size:11.5px}
.ex-blur-crossfade .push{margin-left:auto}
.ex-blur-crossfade .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-blur-crossfade hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-blur-crossfade progress{accent-color:var(--blue)}
.ex-blur-crossfade :is(h2,h3,p){margin:0}
.ex-blur-crossfade button svg{flex:none}
.ex-blur-crossfade option{background:var(--plate)}
@container(max-width:620px){.ex-blur-crossfade .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-blur-crossfade .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-blur-crossfade *{animation:none!important;transition:none!important}}
.ex-blur-crossfade .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-blur-crossfade .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-blur-crossfade .art button{font-size:inherit}.ex-blur-crossfade .art small{font-size:.85em}.ex-blur-crossfade .page{min-height:18cqw;animation:blur-crossfade-blur .45s ease-out}@keyframes blur-crossfade-blur{from{opacity:0;filter:blur(12px);transform:translateY(8px)}}`}</style>
      <div className="art">
        <div className="glass" style={{ width: '74%' }}>
          <Row>
            <Layers /> Release 2.4{' '}
            <small className="push">{step + 1} / 3</small>
          </Row>
          <hr />
          <div key={step} className="page">
            <h2>{['Release notes', 'Review changes', 'Published'][step]}</h2>
            <p>
              {
                [
                  'Faster search, cleaner navigation and new shortcuts.',
                  '3 updates ready for your workspace.',
                  'Version 2.4 is now live.',
                ][step]
              }
            </p>
          </div>
          <Row>
            <button disabled={!step} onClick={() => S(step - 1)}>
              Back
            </button>
            <button
              className="primary push"
              onClick={() => {
                S((step + 1) % 3)
                onAction?.(step)
              }}
            >
              {['Next', 'Publish', 'Restart'][step]}
            </button>
          </Row>
        </div>
      </div>
    </div>
  )
}
