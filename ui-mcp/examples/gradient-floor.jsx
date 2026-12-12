'use client'
import React from 'react'
export default function GradientFloor({ onAction }) {
  return (
    <div className="ex-gradient-floor" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-gradient-floor{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-gradient-floor .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-gradient-floor .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-gradient-floor .art button{font-size:inherit}.ex-gradient-floor .art small{font-size:.85em}.ex-gradient-floor .art{background:#101013}.ex-gradient-floor .sky{position:absolute;inset:72% -20% -25%;filter:blur(5cqw);transform:rotate(0deg)}.ex-gradient-floor .sky i{position:absolute;inset:15% 5%;background:#4475ee;border-radius:50% 50% 18% 80%;animation:gradient-floor-roll 11s ease-in-out infinite alternate}.ex-gradient-floor .sky i:nth-child(2){background:#ff7799;inset:40% 12% 19% 24%;animation-delay:-6s}.ex-gradient-floor .sky i:last-child{background:#7638af;inset:55% 26% -5% -10%;animation-delay:-9s}.ex-gradient-floor .art:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.22' filter='url(%23grain)'/%3E%3C/svg%3E") 0 0/160px;mix-blend-mode:overlay}@keyframes gradient-floor-roll{to{transform:translate(14%,-15%) skew(30deg) scale(1.25,.74)}}`}</style>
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
