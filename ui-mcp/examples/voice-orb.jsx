'use client'
import React, { useState } from 'react'
export default function VoiceOrb({ onAction }) {
  const [state, S] = useState(0)
  const points = Array.from({ length: 420 }, (_, i) => {
    const y = 1 - (2 * i) / 420,
      r = Math.sqrt(1 - y * y),
      a = i * 2.39996
    return [r * Math.cos(a), y, r * Math.sin(a)]
  })
  return (
    <div className="ex-voice-orb" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-voice-orb{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-voice-orb *{box-sizing:border-box;min-width:0}
.ex-voice-orb :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-voice-orb :is(button,select,summary){cursor:pointer}
.ex-voice-orb button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-voice-orb button:hover,.ex-voice-orb button[aria-pressed=true]{background:#8883}
.ex-voice-orb button:disabled{opacity:.4;cursor:default}
.ex-voice-orb .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-voice-orb .primary:hover{opacity:.84}
.ex-voice-orb .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-voice-orb .r+.r{margin-top:9px}
.ex-voice-orb .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-voice-orb .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-voice-orb .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-voice-orb .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-voice-orb .tabs button[aria-pressed=true],.ex-voice-orb .tabs button:hover{color:inherit;background:#8883}
.ex-voice-orb small,.ex-voice-orb .quiet{color:var(--dim);font-weight:430}
.ex-voice-orb small{font-size:11.5px}
.ex-voice-orb .push{margin-left:auto}
.ex-voice-orb .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-voice-orb hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-voice-orb progress{accent-color:var(--blue)}
.ex-voice-orb :is(h2,h3,p){margin:0}
.ex-voice-orb button svg{flex:none}
.ex-voice-orb option{background:var(--plate)}
@container(max-width:620px){.ex-voice-orb .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-voice-orb .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-voice-orb *{animation:none!important;transition:none!important}}
.ex-voice-orb .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-voice-orb .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-voice-orb .art button{font-size:inherit}.ex-voice-orb .art small{font-size:.85em}.ex-voice-orb .art button{background:none;border:0;display:block;width:100%;font-size:2.5cqw}.ex-voice-orb .art svg{animation:voice-orb-spin 20s linear infinite}.ex-voice-orb circle{transition:cy .55s,cx .55s}@keyframes voice-orb-spin{50%{transform:rotate(180deg) scale(1.09)}100%{transform:rotate(360deg)}}`}</style>
      <div className="art">
        <button onClick={() => S((state + 1) % 3)}>
          <svg
            viewBox="-70 -70 140 140"
            style={{
              width: '35cqw',
              display: 'block',
              margin: 'auto',
              overflow: 'visible',
              animationDuration: state === 1 ? '4s' : '20s',
            }}
          >
            {points.map(([x, y, z], i) => (
              <circle
                key={i}
                cx={state === 2 ? Math.sin(i) * 60 : x * 53}
                cy={state === 2 ? Math.sin(i * 1.25) * 14 : y * 53}
                r={1.15 + 0.6 * z}
                fill={i % 6 ? 'currentColor' : '#529dff'}
                opacity={0.58 + 0.4 * z}
              />
            ))}
          </svg>
          {['Listening…', 'Thinking…', 'Speaking…'][state]}
        </button>
      </div>
    </div>
  )
}
