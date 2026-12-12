'use client'
import React from 'react'
export default function LagoonGradient({ onAction }) {
  return (
    <div
      className="ex-lagoon-gradient"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{`.ex-lagoon-gradient{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-lagoon-gradient .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-lagoon-gradient .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-lagoon-gradient .art button{font-size:inherit}.ex-lagoon-gradient .art small{font-size:.85em}.ex-lagoon-gradient .art{background:#101013}.ex-lagoon-gradient .sky{position:absolute;inset:-38% -25% -30%;filter:blur(5cqw);transform:rotate(-16deg)}.ex-lagoon-gradient .sky i{position:absolute;inset:15% 5%;background:#059d99;border-radius:50% 50% 18% 80%;animation:lagoon-gradient-roll 11s ease-in-out infinite alternate}.ex-lagoon-gradient .sky i:nth-child(2){background:#a4ffe5;inset:40% 12% 19% 24%;animation-delay:-6s}.ex-lagoon-gradient .sky i:last-child{background:#042f68;inset:55% 26% -5% -10%;animation-delay:-9s}.ex-lagoon-gradient .art:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.22' filter='url(%23grain)'/%3E%3C/svg%3E") 0 0/160px;mix-blend-mode:overlay}@keyframes lagoon-gradient-roll{to{transform:translate(14%,-22%) skew(30deg) scale(1.25,.74)}}`}</style>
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
