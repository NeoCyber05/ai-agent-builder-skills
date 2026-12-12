'use client'
import React from 'react'
export default function GradientText({ onAction }) {
  return (
    <div className="ex-gradient-text" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-gradient-text{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-gradient-text *{box-sizing:border-box;min-width:0}
.ex-gradient-text :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-gradient-text :is(button,select,summary){cursor:pointer}
.ex-gradient-text button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-gradient-text button:hover,.ex-gradient-text button[aria-pressed=true]{background:#8883}
.ex-gradient-text button:disabled{opacity:.4;cursor:default}
.ex-gradient-text .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-gradient-text .primary:hover{opacity:.84}
.ex-gradient-text .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-gradient-text .r+.r{margin-top:9px}
.ex-gradient-text .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-gradient-text .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-gradient-text .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-gradient-text .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-gradient-text .tabs button[aria-pressed=true],.ex-gradient-text .tabs button:hover{color:inherit;background:#8883}
.ex-gradient-text small,.ex-gradient-text .quiet{color:var(--dim);font-weight:430}
.ex-gradient-text small{font-size:11.5px}
.ex-gradient-text .push{margin-left:auto}
.ex-gradient-text .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-gradient-text hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-gradient-text progress{accent-color:var(--blue)}
.ex-gradient-text :is(h2,h3,p){margin:0}
.ex-gradient-text button svg{flex:none}
.ex-gradient-text option{background:var(--plate)}
@container(max-width:620px){.ex-gradient-text .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-gradient-text .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-gradient-text *{animation:none!important;transition:none!important}}
.ex-gradient-text .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-gradient-text .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-gradient-text .art button{font-size:inherit}.ex-gradient-text .art small{font-size:.85em}.ex-gradient-text h2{font-size:8cqw;line-height:1.03;letter-spacing:-.06em;text-align:center}.ex-gradient-text em{font-style:normal;background:linear-gradient(90deg,#58adff,#d682f7,#ff807a,#fada6d,#58adff) 0%/200% auto;background-clip:text;color:transparent;animation:gradient-text-shine 4s linear infinite}@keyframes gradient-text-shine{to{background-position:200%}}`}</style>
      <div className="art">
        <h2>
          Interfaces people
          <br />
          actually <em>feel.</em>
        </h2>
      </div>
    </div>
  )
}
