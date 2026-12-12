'use client'
import React, { useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function GlowKeyboard({ onAction }) {
  const sample = 'CREATE A WEEKLY SUMMARY'
  const [n, N] = useState(1),
    [text, T] = useState(null)
  useEffect(() => {
    if (
      text !== null ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const timer = setInterval(
      () => N((i) => (i + 1) % (sample.length + 9)),
      165,
    )
    return () => clearInterval(timer)
  }, [text])
  const value = text ?? sample.slice(0, n)
  return (
    <div className="ex-glow-keyboard" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-glow-keyboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-glow-keyboard *{box-sizing:border-box;min-width:0}
.ex-glow-keyboard :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-glow-keyboard :is(button,select,summary){cursor:pointer}
.ex-glow-keyboard button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-glow-keyboard button:hover,.ex-glow-keyboard button[aria-pressed=true]{background:#8883}
.ex-glow-keyboard button:disabled{opacity:.4;cursor:default}
.ex-glow-keyboard .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-glow-keyboard .primary:hover{opacity:.84}
.ex-glow-keyboard .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-glow-keyboard .r+.r{margin-top:9px}
.ex-glow-keyboard .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-glow-keyboard .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-glow-keyboard .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-glow-keyboard .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-glow-keyboard .tabs button[aria-pressed=true],.ex-glow-keyboard .tabs button:hover{color:inherit;background:#8883}
.ex-glow-keyboard small,.ex-glow-keyboard .quiet{color:var(--dim);font-weight:430}
.ex-glow-keyboard small{font-size:11.5px}
.ex-glow-keyboard .push{margin-left:auto}
.ex-glow-keyboard .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-glow-keyboard hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-glow-keyboard progress{accent-color:var(--blue)}
.ex-glow-keyboard :is(h2,h3,p){margin:0}
.ex-glow-keyboard button svg{flex:none}
.ex-glow-keyboard option{background:var(--plate)}
@container(max-width:620px){.ex-glow-keyboard .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-glow-keyboard .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-glow-keyboard *{animation:none!important;transition:none!important}}
.ex-glow-keyboard .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glow-keyboard .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glow-keyboard .art button{font-size:inherit}.ex-glow-keyboard .art small{font-size:.85em}.ex-glow-keyboard .art{background:#111113;color:white}.ex-glow-keyboard .art:before{content:'';position:absolute;inset:32% -15% -25%;z-index:-1;background:radial-gradient(ellipse at 48% 72%,#ffd2ee 0%,#fb68aa 10%,#fa653986 25%,transparent 42%),linear-gradient(transparent 40%,#aa346788 56%,#5a8ffe 76%,white 85%);filter:blur(4cqw);animation:glow-keyboard-glow 7s infinite alternate ease-in-out}@keyframes glow-keyboard-glow{to{transform:translateX(9%) scale(1.27,.89)}}.ex-glow-keyboard .glass{margin-bottom:3cqw}.ex-glow-keyboard center button{width:7.4cqw;height:7cqw;margin:.4cqw;border-radius:1.35cqw;padding:0;background:#ffffff16;box-shadow:inset 0 1px #ffffff50;backdrop-filter:blur(6px)}.ex-glow-keyboard center button[aria-pressed=true]{background:#ffffff88;box-shadow:0 0 5cqw #acd9ff}`}</style>
      <div className="art">
        <div style={{ width: '85%' }}>
          <div className="glass">
            <Row>
              <Sparkles size={18} />
              {value.toLowerCase() || 'Ask anything…'}
              <button
                className="push"
                title="Replay"
                onClick={() => {
                  N(0)
                  T(null)
                }}
              >
                ↻
              </button>
            </Row>
          </div>
          {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((keys) => (
            <center key={keys}>
              {[...keys].map((k) => (
                <button
                  key={k}
                  onClick={() => T((text ?? '').slice(-23) + k)}
                  aria-pressed={value.endsWith(k)}
                >
                  {k}
                </button>
              ))}
            </center>
          ))}
        </div>
      </div>
    </div>
  )
}
