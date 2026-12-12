System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React from 'react'
export default function ApricotGradient({ onAction }) {
  return (
    <div
      className="ex-apricot-gradient"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{\`.ex-apricot-gradient{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-apricot-gradient *{box-sizing:border-box;min-width:0}
.ex-apricot-gradient :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-apricot-gradient :is(button,select,summary){cursor:pointer}
.ex-apricot-gradient button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-apricot-gradient button:hover,.ex-apricot-gradient button[aria-pressed=true]{background:#8883}
.ex-apricot-gradient button:disabled{opacity:.4;cursor:default}
.ex-apricot-gradient .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-apricot-gradient .primary:hover{opacity:.84}
.ex-apricot-gradient .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-apricot-gradient .r+.r{margin-top:9px}
.ex-apricot-gradient .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-apricot-gradient .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-apricot-gradient .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-apricot-gradient .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-apricot-gradient .tabs button[aria-pressed=true],.ex-apricot-gradient .tabs button:hover{color:inherit;background:#8883}
.ex-apricot-gradient small,.ex-apricot-gradient .quiet{color:var(--dim);font-weight:430}
.ex-apricot-gradient small{font-size:11.5px}
.ex-apricot-gradient .push{margin-left:auto}
.ex-apricot-gradient .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-apricot-gradient hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-apricot-gradient progress{accent-color:var(--blue)}
.ex-apricot-gradient :is(h2,h3,p){margin:0}
.ex-apricot-gradient button svg{flex:none}
.ex-apricot-gradient option{background:var(--plate)}
@container(max-width:620px){.ex-apricot-gradient .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-apricot-gradient .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-apricot-gradient *{animation:none!important;transition:none!important}}
.ex-apricot-gradient .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-apricot-gradient .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-apricot-gradient .art button{font-size:inherit}.ex-apricot-gradient .art small{font-size:.85em}.ex-apricot-gradient .art{background:#101013}.ex-apricot-gradient .sky{position:absolute;inset:-38% -25% -30%;filter:blur(5cqw);transform:rotate(-16deg)}.ex-apricot-gradient .sky i{position:absolute;inset:15% 5%;background:#f56539;border-radius:50% 50% 18% 80%;animation:apricot-gradient-roll 11s ease-in-out infinite alternate}.ex-apricot-gradient .sky i:nth-child(2){background:#ffcf97;inset:40% 12% 19% 24%;animation-delay:-6s}.ex-apricot-gradient .sky i:last-child{background:#b62646;inset:55% 26% -5% -10%;animation-delay:-9s}.ex-apricot-gradient .art:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.22' filter='url(%23grain)'/%3E%3C/svg%3E") 0 0/160px;mix-blend-mode:overlay}@keyframes apricot-gradient-roll{to{transform:translate(14%,-22%) skew(30deg) scale(1.25,.74)}}\`}</style>
      <div className="art">
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
      <style>{\`.ex-blur-crossfade{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-blur-crossfade .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-blur-crossfade .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-blur-crossfade .art button{font-size:inherit}.ex-blur-crossfade .art small{font-size:.85em}.ex-blur-crossfade .page{min-height:18cqw;animation:blur-crossfade-blur .45s ease-out}@keyframes blur-crossfade-blur{from{opacity:0;filter:blur(12px);transform:translateY(8px)}}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React from 'react'
export default function GradientFloor({ onAction }) {
  return (
    <div className="ex-gradient-floor" style={{ width: '100%', maxWidth: 630 }}>
      <style>{\`.ex-gradient-floor{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-gradient-floor *{box-sizing:border-box;min-width:0}
.ex-gradient-floor :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-gradient-floor :is(button,select,summary){cursor:pointer}
.ex-gradient-floor button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-gradient-floor button:hover,.ex-gradient-floor button[aria-pressed=true]{background:#8883}
.ex-gradient-floor button:disabled{opacity:.4;cursor:default}
.ex-gradient-floor .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-gradient-floor .primary:hover{opacity:.84}
.ex-gradient-floor .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-gradient-floor .r+.r{margin-top:9px}
.ex-gradient-floor .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-gradient-floor .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-gradient-floor .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-gradient-floor .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-gradient-floor .tabs button[aria-pressed=true],.ex-gradient-floor .tabs button:hover{color:inherit;background:#8883}
.ex-gradient-floor small,.ex-gradient-floor .quiet{color:var(--dim);font-weight:430}
.ex-gradient-floor small{font-size:11.5px}
.ex-gradient-floor .push{margin-left:auto}
.ex-gradient-floor .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-gradient-floor hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-gradient-floor progress{accent-color:var(--blue)}
.ex-gradient-floor :is(h2,h3,p){margin:0}
.ex-gradient-floor button svg{flex:none}
.ex-gradient-floor option{background:var(--plate)}
@container(max-width:620px){.ex-gradient-floor .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-gradient-floor .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-gradient-floor *{animation:none!important;transition:none!important}}
.ex-gradient-floor .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-gradient-floor .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-gradient-floor .art button{font-size:inherit}.ex-gradient-floor .art small{font-size:.85em}.ex-gradient-floor .art{background:#101013}.ex-gradient-floor .sky{position:absolute;inset:72% -20% -25%;filter:blur(5cqw);transform:rotate(0deg)}.ex-gradient-floor .sky i{position:absolute;inset:15% 5%;background:#4475ee;border-radius:50% 50% 18% 80%;animation:gradient-floor-roll 11s ease-in-out infinite alternate}.ex-gradient-floor .sky i:nth-child(2){background:#ff7799;inset:40% 12% 19% 24%;animation-delay:-6s}.ex-gradient-floor .sky i:last-child{background:#7638af;inset:55% 26% -5% -10%;animation-delay:-9s}.ex-gradient-floor .art:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.22' filter='url(%23grain)'/%3E%3C/svg%3E") 0 0/160px;mix-blend-mode:overlay}@keyframes gradient-floor-roll{to{transform:translate(14%,-15%) skew(30deg) scale(1.25,.74)}}\`}</style>
      <div className="art">
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React from 'react'
export default function GradientText({ onAction }) {
  return (
    <div className="ex-gradient-text" style={{ width: '100%', maxWidth: 630 }}>
      <style>{\`.ex-gradient-text{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-gradient-text .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-gradient-text .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-gradient-text .art button{font-size:inherit}.ex-gradient-text .art small{font-size:.85em}.ex-gradient-text h2{font-size:8cqw;line-height:1.03;letter-spacing:-.06em;text-align:center}.ex-gradient-text em{font-style:normal;background:linear-gradient(90deg,#58adff,#d682f7,#ff807a,#fada6d,#58adff) 0%/200% auto;background-clip:text;color:transparent;animation:gradient-text-shine 4s linear infinite}@keyframes gradient-text-shine{to{background-position:200%}}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React from 'react'
export default function IrisGradient({ onAction }) {
  return (
    <div className="ex-iris-gradient" style={{ width: '100%', maxWidth: 630 }}>
      <style>{\`.ex-iris-gradient{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-iris-gradient *{box-sizing:border-box;min-width:0}
.ex-iris-gradient :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-iris-gradient :is(button,select,summary){cursor:pointer}
.ex-iris-gradient button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-iris-gradient button:hover,.ex-iris-gradient button[aria-pressed=true]{background:#8883}
.ex-iris-gradient button:disabled{opacity:.4;cursor:default}
.ex-iris-gradient .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-iris-gradient .primary:hover{opacity:.84}
.ex-iris-gradient .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-iris-gradient .r+.r{margin-top:9px}
.ex-iris-gradient .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-iris-gradient .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-iris-gradient .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-iris-gradient .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-iris-gradient .tabs button[aria-pressed=true],.ex-iris-gradient .tabs button:hover{color:inherit;background:#8883}
.ex-iris-gradient small,.ex-iris-gradient .quiet{color:var(--dim);font-weight:430}
.ex-iris-gradient small{font-size:11.5px}
.ex-iris-gradient .push{margin-left:auto}
.ex-iris-gradient .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-iris-gradient hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-iris-gradient progress{accent-color:var(--blue)}
.ex-iris-gradient :is(h2,h3,p){margin:0}
.ex-iris-gradient button svg{flex:none}
.ex-iris-gradient option{background:var(--plate)}
@container(max-width:620px){.ex-iris-gradient .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-iris-gradient .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-iris-gradient *{animation:none!important;transition:none!important}}
.ex-iris-gradient .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-iris-gradient .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-iris-gradient .art button{font-size:inherit}.ex-iris-gradient .art small{font-size:.85em}.ex-iris-gradient .art{background:#101013}.ex-iris-gradient .sky{position:absolute;inset:-38% -25% -30%;filter:blur(5cqw);transform:rotate(-16deg)}.ex-iris-gradient .sky i{position:absolute;inset:15% 5%;background:#6a40ff;border-radius:50% 50% 18% 80%;animation:iris-gradient-roll 11s ease-in-out infinite alternate}.ex-iris-gradient .sky i:nth-child(2){background:#acacf8;inset:40% 12% 19% 24%;animation-delay:-6s}.ex-iris-gradient .sky i:last-child{background:#3a149c;inset:55% 26% -5% -10%;animation-delay:-9s}.ex-iris-gradient .art:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.22' filter='url(%23grain)'/%3E%3C/svg%3E") 0 0/160px;mix-blend-mode:overlay}@keyframes iris-gradient-roll{to{transform:translate(14%,-22%) skew(30deg) scale(1.25,.74)}}\`}</style>
      <div className="art">
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React from 'react'
export default function LagoonGradient({ onAction }) {
  return (
    <div
      className="ex-lagoon-gradient"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{\`.ex-lagoon-gradient{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-lagoon-gradient *{box-sizing:border-box;min-width:0}
.ex-lagoon-gradient :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-lagoon-gradient :is(button,select,summary){cursor:pointer}
.ex-lagoon-gradient button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-lagoon-gradient button:hover,.ex-lagoon-gradient button[aria-pressed=true]{background:#8883}
.ex-lagoon-gradient button:disabled{opacity:.4;cursor:default}
.ex-lagoon-gradient .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-lagoon-gradient .primary:hover{opacity:.84}
.ex-lagoon-gradient .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-lagoon-gradient .r+.r{margin-top:9px}
.ex-lagoon-gradient .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-lagoon-gradient .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-lagoon-gradient .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-lagoon-gradient .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-lagoon-gradient .tabs button[aria-pressed=true],.ex-lagoon-gradient .tabs button:hover{color:inherit;background:#8883}
.ex-lagoon-gradient small,.ex-lagoon-gradient .quiet{color:var(--dim);font-weight:430}
.ex-lagoon-gradient small{font-size:11.5px}
.ex-lagoon-gradient .push{margin-left:auto}
.ex-lagoon-gradient .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-lagoon-gradient hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-lagoon-gradient progress{accent-color:var(--blue)}
.ex-lagoon-gradient :is(h2,h3,p){margin:0}
.ex-lagoon-gradient button svg{flex:none}
.ex-lagoon-gradient option{background:var(--plate)}
@container(max-width:620px){.ex-lagoon-gradient .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-lagoon-gradient .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-lagoon-gradient *{animation:none!important;transition:none!important}}
.ex-lagoon-gradient .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-lagoon-gradient .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-lagoon-gradient .art button{font-size:inherit}.ex-lagoon-gradient .art small{font-size:.85em}.ex-lagoon-gradient .art{background:#101013}.ex-lagoon-gradient .sky{position:absolute;inset:-38% -25% -30%;filter:blur(5cqw);transform:rotate(-16deg)}.ex-lagoon-gradient .sky i{position:absolute;inset:15% 5%;background:#059d99;border-radius:50% 50% 18% 80%;animation:lagoon-gradient-roll 11s ease-in-out infinite alternate}.ex-lagoon-gradient .sky i:nth-child(2){background:#a4ffe5;inset:40% 12% 19% 24%;animation-delay:-6s}.ex-lagoon-gradient .sky i:last-child{background:#042f68;inset:55% 26% -5% -10%;animation-delay:-9s}.ex-lagoon-gradient .art:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.22' filter='url(%23grain)'/%3E%3C/svg%3E") 0 0/160px;mix-blend-mode:overlay}@keyframes lagoon-gradient-roll{to{transform:translate(14%,-22%) skew(30deg) scale(1.25,.74)}}\`}</style>
      <div className="art">
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
      <style>{\`.ex-tilt-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-tilt-card .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-tilt-card .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-tilt-card .art button{font-size:inherit}.ex-tilt-card .art small{font-size:.85em}.ex-tilt-card .bank{color:white;width:65%;aspect-ratio:1.6;border:1px solid #fff5;border-radius:3cqw;box-shadow:0 4cqw 7cqw #0004;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;transition:transform .15s ease-out;letter-spacing:.1em}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
