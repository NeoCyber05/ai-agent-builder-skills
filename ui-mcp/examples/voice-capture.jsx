'use client'
import React, { useState, useEffect } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function VoiceCapture({ onAction }) {
  const [seconds, S] = useState(9),
    [recording, R] = useState(true)
  useEffect(() => {
    if (!recording) return
    const t = setInterval(() => S((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [recording])
  return (
    <div className="ex-voice-capture" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-voice-capture{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-voice-capture *{box-sizing:border-box;min-width:0}
.ex-voice-capture :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-voice-capture :is(button,select,summary){cursor:pointer}
.ex-voice-capture button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-voice-capture button:hover,.ex-voice-capture button[aria-pressed=true]{background:#8883}
.ex-voice-capture button:disabled{opacity:.4;cursor:default}
.ex-voice-capture .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-voice-capture .primary:hover{opacity:.84}
.ex-voice-capture .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-voice-capture .r+.r{margin-top:9px}
.ex-voice-capture .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-voice-capture .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-voice-capture .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-voice-capture .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-voice-capture .tabs button[aria-pressed=true],.ex-voice-capture .tabs button:hover{color:inherit;background:#8883}
.ex-voice-capture small,.ex-voice-capture .quiet{color:var(--dim);font-weight:430}
.ex-voice-capture small{font-size:11.5px}
.ex-voice-capture .push{margin-left:auto}
.ex-voice-capture .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-voice-capture hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-voice-capture progress{accent-color:var(--blue)}
.ex-voice-capture :is(h2,h3,p){margin:0}
.ex-voice-capture button svg{flex:none}
.ex-voice-capture option{background:var(--plate)}
@container(max-width:620px){.ex-voice-capture .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-voice-capture .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-voice-capture *{animation:none!important;transition:none!important}}
.ex-voice-capture .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-voice-capture .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-voice-capture .art button{font-size:inherit}.ex-voice-capture .art small{font-size:.85em}.ex-voice-capture .glass{width:70%;box-shadow:0 3cqw 5cqw #3060bf20}.ex-voice-capture .wave{background:#8881;border-radius:10px;height:14cqw;display:flex;align-items:center;justify-content:space-evenly;margin-bottom:8px}.ex-voice-capture .wave i{width:2px;background:currentColor;border-radius:2px;animation:voice-capture-wave 1s ease-in-out alternate infinite}@keyframes voice-capture-wave{to{transform:scaleY(.2)}}`}</style>
      <div className="art">
        <div className="glass">
          <div className="wave">
            {Array.from({ length: 63 }, (_, i) => (
              <i
                key={i}
                style={{
                  height:
                    3 +
                    Math.abs(Math.sin(i * 43) * Math.sin(i * 0.31)) * 42 +
                    '%',
                  animationDelay: -i * 0.13 + 's',
                  animationPlayState: recording ? 'running' : 'paused',
                }}
              />
            ))}
          </div>
          <Row>
            <span style={{ color: recording ? '#f87671' : '#999' }}>●</span>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
            <button onClick={() => R(!recording)}>
              {recording ? 'Done' : 'Resume'}
            </button>
            <button
              onClick={() => {
                R(false)
                S(0)
              }}
            >
              Cancel
            </button>
          </Row>
        </div>
      </div>
    </div>
  )
}
