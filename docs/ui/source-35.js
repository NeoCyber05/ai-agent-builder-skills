System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Plus, Paperclip, Bot, Mic, MousePointer2 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentMode({ onAction }) {
  const [on, A] = useState(false),
    [text, T] = useState('')
  return (
    <div className="ex-agent-mode" style={{ width: '100%', maxWidth: 630 }}>
      <style>{\`.ex-agent-mode{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-mode *{box-sizing:border-box;min-width:0}
.ex-agent-mode :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-mode :is(button,select,summary){cursor:pointer}
.ex-agent-mode button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-mode button:hover,.ex-agent-mode button[aria-pressed=true]{background:#8883}
.ex-agent-mode button:disabled{opacity:.4;cursor:default}
.ex-agent-mode .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-mode .primary:hover{opacity:.84}
.ex-agent-mode .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-mode .r+.r{margin-top:9px}
.ex-agent-mode .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-mode .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-mode .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-mode .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-mode .tabs button[aria-pressed=true],.ex-agent-mode .tabs button:hover{color:inherit;background:#8883}
.ex-agent-mode small,.ex-agent-mode .quiet{color:var(--dim);font-weight:430}
.ex-agent-mode small{font-size:11.5px}
.ex-agent-mode .push{margin-left:auto}
.ex-agent-mode .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-mode hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-mode progress{accent-color:var(--blue)}
.ex-agent-mode :is(h2,h3,p){margin:0}
.ex-agent-mode button svg{flex:none}
.ex-agent-mode option{background:var(--plate)}
@container(max-width:620px){.ex-agent-mode .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-mode .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-mode *{animation:none!important;transition:none!important}}
.ex-agent-mode .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-agent-mode .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-agent-mode .art button{font-size:inherit}.ex-agent-mode .art small{font-size:.85em}.ex-agent-mode .art{background:radial-gradient(at 0 60%,#405eae,transparent),linear-gradient(#10111b,#384383)}.ex-agent-mode .glass{position:absolute;left:18%;width:95%;padding:5cqw;border-radius:7cqw;font-size:3.3cqw}.ex-agent-mode input{display:block;background:none;border:0;font-size:5cqw;margin-bottom:5cqw;padding:0}.ex-agent-mode .pointer{position:absolute;left:72%;top:85%;animation:agent-mode-move 4s infinite ease-in-out;pointer-events:none}.ex-agent-mode button[aria-pressed=true]{background:#416cbe;color:white}@keyframes agent-mode-move{45%,58%{transform:translate(-14cqw,-14cqw) scale(.82)}}\`}</style>
      <div className="art">
        <div className="glass">
          <input
            placeholder="Ask anything"
            value={text}
            onChange={(e) => T(e.target.value)}
          />
          <Row>
            <Plus />
            <Paperclip size={17} />
            <button
              aria-pressed={on}
              onClick={() => {
                A(!on)
                onAction?.(!on)
              }}
            >
              <Bot size={19} /> Agent {on ? 'on' : ''}
            </button>
            <Mic size={17} />
          </Row>
        </div>
        <span className="pointer">
          <MousePointer2 size={36} fill="#38384e" color="#fff" />
        </span>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
export default function GlassFolder({ onAction }) {
  const [open, O] = useState(false)
  return (
    <div className="ex-glass-folder" style={{ width: '100%', maxWidth: 630 }}>
      <style>{\`.ex-glass-folder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-glass-folder *{box-sizing:border-box;min-width:0}
.ex-glass-folder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-glass-folder :is(button,select,summary){cursor:pointer}
.ex-glass-folder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-glass-folder button:hover,.ex-glass-folder button[aria-pressed=true]{background:#8883}
.ex-glass-folder button:disabled{opacity:.4;cursor:default}
.ex-glass-folder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-glass-folder .primary:hover{opacity:.84}
.ex-glass-folder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-glass-folder .r+.r{margin-top:9px}
.ex-glass-folder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-glass-folder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-glass-folder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-glass-folder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-glass-folder .tabs button[aria-pressed=true],.ex-glass-folder .tabs button:hover{color:inherit;background:#8883}
.ex-glass-folder small,.ex-glass-folder .quiet{color:var(--dim);font-weight:430}
.ex-glass-folder small{font-size:11.5px}
.ex-glass-folder .push{margin-left:auto}
.ex-glass-folder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-glass-folder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-glass-folder progress{accent-color:var(--blue)}
.ex-glass-folder :is(h2,h3,p){margin:0}
.ex-glass-folder button svg{flex:none}
.ex-glass-folder option{background:var(--plate)}
@container(max-width:620px){.ex-glass-folder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-glass-folder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-glass-folder *{animation:none!important;transition:none!important}}
.ex-glass-folder .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glass-folder .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glass-folder .art button{font-size:inherit}.ex-glass-folder .art small{font-size:.85em}.ex-glass-folder .art{perspective:700px}.ex-glass-folder button.folder{position:relative;width:38%;height:47%;background:linear-gradient(160deg,#51a5df,#0c466d);border-radius:2.5cqw;box-shadow:0 3cqw 5cqw #0006;transform-style:preserve-3d}
.ex-glass-folder .folder:before{content:'';position:absolute;left:0;top:-2cqw;width:36%;height:4cqw;background:#51a5df;border-radius:2cqw 3cqw 0 0}
.ex-glass-folder .sheet,.ex-glass-folder .cover{position:absolute;bottom:0;border-radius:2cqw;transition:transform .55s cubic-bezier(.2,.7,.3,1)}
.ex-glass-folder .sheet{width:80%;height:89%;background:#263643;transform:rotate(5deg);color:#8196a8;padding:1cqw}
.ex-glass-folder .sheet:nth-child(2){background:#334658;transform:rotate(-5deg)}
.ex-glass-folder .cover{inset:13% 0 0;background:linear-gradient(#71ceff55,#0970ad88);backdrop-filter:blur(2cqw);box-shadow:inset 0 0 2cqw #8bd4ff99;transform-origin:bottom}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .cover{transform:rotateX(-40deg)}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:first-child{transform:translate(4cqw,-9cqw) rotate(16deg)}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:nth-child(2){transform:translate(-5cqw,-6cqw) rotate(-15deg)}\`}</style>
      <div className="art">
        <button
          aria-label="Open folder"
          aria-pressed={open}
          className="folder"
          onClick={() => O(!open)}
        >
          <span className="sheet">Brief</span>
          <span className="sheet">Design</span>
          <span className="cover" />
        </button>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
      <style>{\`.ex-glow-keyboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-glow-keyboard .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glow-keyboard .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glow-keyboard .art button{font-size:inherit}.ex-glow-keyboard .art small{font-size:.85em}.ex-glow-keyboard .art{background:#111113;color:white}.ex-glow-keyboard .art:before{content:'';position:absolute;inset:32% -15% -25%;z-index:-1;background:radial-gradient(ellipse at 48% 72%,#ffd2ee 0%,#fb68aa 10%,#fa653986 25%,transparent 42%),linear-gradient(transparent 40%,#aa346788 56%,#5a8ffe 76%,white 85%);filter:blur(4cqw);animation:glow-keyboard-glow 7s infinite alternate ease-in-out}@keyframes glow-keyboard-glow{to{transform:translateX(9%) scale(1.27,.89)}}.ex-glow-keyboard .glass{margin-bottom:3cqw}.ex-glow-keyboard center button{width:7.4cqw;height:7cqw;margin:.4cqw;border-radius:1.35cqw;padding:0;background:#ffffff16;box-shadow:inset 0 1px #ffffff50;backdrop-filter:blur(6px)}.ex-glow-keyboard center button[aria-pressed=true]{background:#ffffff88;box-shadow:0 0 5cqw #acd9ff}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { MousePointer2 } from 'lucide-react'
export default function InspectAgentCard({ onAction }) {
  const [at, A] = useState(1)
  return (
    <div
      className="ex-inspect-agent-card"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{\`.ex-inspect-agent-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-inspect-agent-card .inspect small,.ex-inspect-agent-card .inspect span{position:absolute;background:#408aff;color:white;top:-2.5cqw;padding:1px 5px;font-size:1.8cqw;border-radius:3px}.ex-inspect-agent-card .inspect span{right:0;top:90%}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { MousePointer2 } from 'lucide-react'
export default function InspectComposer({ onAction }) {
  const [at, A] = useState(1)
  return (
    <div
      className="ex-inspect-composer"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{\`.ex-inspect-composer{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-inspect-composer *{box-sizing:border-box;min-width:0}
.ex-inspect-composer :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-inspect-composer :is(button,select,summary){cursor:pointer}
.ex-inspect-composer button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-inspect-composer button:hover,.ex-inspect-composer button[aria-pressed=true]{background:#8883}
.ex-inspect-composer button:disabled{opacity:.4;cursor:default}
.ex-inspect-composer .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-inspect-composer .primary:hover{opacity:.84}
.ex-inspect-composer .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-inspect-composer .r+.r{margin-top:9px}
.ex-inspect-composer .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-inspect-composer .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-inspect-composer .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-inspect-composer .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-inspect-composer .tabs button[aria-pressed=true],.ex-inspect-composer .tabs button:hover{color:inherit;background:#8883}
.ex-inspect-composer small,.ex-inspect-composer .quiet{color:var(--dim);font-weight:430}
.ex-inspect-composer small{font-size:11.5px}
.ex-inspect-composer .push{margin-left:auto}
.ex-inspect-composer .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-inspect-composer hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-inspect-composer progress{accent-color:var(--blue)}
.ex-inspect-composer :is(h2,h3,p){margin:0}
.ex-inspect-composer button svg{flex:none}
.ex-inspect-composer option{background:var(--plate)}
@container(max-width:620px){.ex-inspect-composer .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-inspect-composer .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-inspect-composer *{animation:none!important;transition:none!important}}
.ex-inspect-composer .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-inspect-composer .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-inspect-composer .art button{font-size:inherit}.ex-inspect-composer .art small{font-size:.85em}.ex-inspect-composer .inspect{width:66%;transform:perspective(500px) rotateX(21deg) rotateZ(-3deg);border:1px dashed #ea546777;border-radius:3cqw;padding:2cqw;background:#1112;box-shadow:0 4cqw 9cqw #0003}
.ex-inspect-composer .inspect button{width:100%;height:11cqw;margin:1cqw 0;border:1px dashed transparent;justify-content:start;opacity:.32;position:relative;background:#8882}
.ex-inspect-composer .inspect button[aria-pressed=true]{border-color:#499bff;background:linear-gradient(#398cff30 10%,transparent 10%,transparent 90%,#398cff30 90%);opacity:1}
.ex-inspect-composer .inspect small,.ex-inspect-composer .inspect span{position:absolute;background:#408aff;color:white;top:-2.5cqw;padding:1px 5px;font-size:1.8cqw;border-radius:3px}.ex-inspect-composer .inspect span{right:0;top:90%}\`}</style>
      <div className="art">
        <div className="inspect">
          {[
            '＋　 Auto　⌄　　　　　　　　↑',
            'Ask the agents to ship the new pricing page',
            'Work in a folder　　Connect apps',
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
                  <small>{['Frame', 'Message', 'Body'][i]}</small>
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useEffect } from 'react'
const marks = {
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'clickup-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20311%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGEobEabCc%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%237612fa%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2340ddff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGMrRN4bVF%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fa12e3%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22gold%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGEobEabCc)%22%20d%3D%22m0%20238.388l47.24-36.553c25.098%2033.087%2051.764%2048.337%2081.444%2048.337c29.523%200%2055.435-15.07%2079.401-47.896L256%20237.947c-34.582%2047.336-77.556%2072.346-127.316%2072.346c-49.6%200-92.991-24.85-128.684-71.905%22%2F%3E%3Cpath%20fill%3D%22url(%23SVGMrRN4bVF)%22%20d%3D%22M128.534%2079.52L44.45%20152.707L5.583%20107.176L128.712%200l122.157%20107.255l-39.046%2045.372z%22%2F%3E%3C%2Fsvg%3E',
  'google-gmail-2020':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20193%22%3E%3Cpath%20fill%3D%22%234285f4%22%20d%3D%22M58.182%20192.05V93.14L27.507%2065.077L0%2049.504v125.091c0%209.658%207.825%2017.455%2017.455%2017.455z%22%2F%3E%3Cpath%20fill%3D%22%2334a853%22%20d%3D%22M197.818%20192.05h40.727c9.659%200%2017.455-7.826%2017.455-17.455V49.505l-31.156%2017.837l-27.026%2025.798z%22%2F%3E%3Cpath%20fill%3D%22%23ea4335%22%20d%3D%22m58.182%2093.14l-4.174-38.647l4.174-36.989L128%2069.868l69.818-52.364l4.669%2034.992l-4.669%2040.644L128%20145.504z%22%2F%3E%3Cpath%20fill%3D%22%23fbbc04%22%20d%3D%22M197.818%2017.504V93.14L256%2049.504V26.231c0-21.585-24.64-33.89-41.89-20.945z%22%2F%3E%3Cpath%20fill%3D%22%23c5221f%22%20d%3D%22m0%2049.504l26.759%2020.07L58.182%2093.14V17.504L41.89%205.286C24.61-7.66%200%204.646%200%2026.23z%22%2F%3E%3C%2Fsvg%3E',
  'linear-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
export default function IntegrationFlow({ onAction }) {
  const [beat, B] = useState(0),
    [pause, P] = useState(false)
  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => B((x) => (x + 1) % 120), 1200)
    return () => clearInterval(id)
  }, [pause])
  const list = [
    ['Slack', logo('slack-icon')],
    ['ClickUp', logo('clickup-icon')],
    ['Gmail', logo('google-gmail-2020')],
    ['Linear', logo('linear-icon')],
    ['Notion', logo('notion-icon')],
  ]
  return (
    <div
      className="ex-integration-flow"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{\`.ex-integration-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-integration-flow *{box-sizing:border-box;min-width:0}
.ex-integration-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-integration-flow :is(button,select,summary){cursor:pointer}
.ex-integration-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-integration-flow button:hover,.ex-integration-flow button[aria-pressed=true]{background:#8883}
.ex-integration-flow button:disabled{opacity:.4;cursor:default}
.ex-integration-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-integration-flow .primary:hover{opacity:.84}
.ex-integration-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-integration-flow .r+.r{margin-top:9px}
.ex-integration-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-integration-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-integration-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-integration-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-integration-flow .tabs button[aria-pressed=true],.ex-integration-flow .tabs button:hover{color:inherit;background:#8883}
.ex-integration-flow small,.ex-integration-flow .quiet{color:var(--dim);font-weight:430}
.ex-integration-flow small{font-size:11.5px}
.ex-integration-flow .push{margin-left:auto}
.ex-integration-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-integration-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-integration-flow progress{accent-color:var(--blue)}
.ex-integration-flow :is(h2,h3,p){margin:0}
.ex-integration-flow button svg{flex:none}
.ex-integration-flow option{background:var(--plate)}
@container(max-width:620px){.ex-integration-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-integration-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-integration-flow *{animation:none!important;transition:none!important}}
.ex-integration-flow .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-integration-flow .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-integration-flow .art button{font-size:inherit}.ex-integration-flow .art small{font-size:.85em}.ex-integration-flow .art{background:radial-gradient(at 32% 20%,#bc512c,transparent 72%),linear-gradient(#9d4658,#141315)}.ex-integration-flow .art .glass{color:white;background:#171719bb;border-radius:60px}.ex-integration-flow .beam{height:2px;position:absolute;left:34%;width:22%;background:linear-gradient(90deg,transparent,white,transparent);animation:integration-flow-flow 1.3s linear infinite}.ex-integration-flow .art button{position:absolute;width:36%;height:15%;transition:top .55s,left .55s,opacity .5s;font-size:2cqw}.ex-integration-flow button small{color:#ccc}@keyframes integration-flow-flow{from{transform:translateX(-40%);opacity:0}to{transform:translateX(38%);opacity:1}}\`}</style>
      <div className="art">
        <div
          className="glass"
          style={{ position: 'absolute', left: '6%', borderRadius: 60 }}
        >
          Data Analysis　✺
        </div>
        <div className="beam" />
        {list.map(([name, icon], i) => {
          const offset = ((i - (beat % 5) + 7) % 5) - 2
          return (
            <button
              className="glass"
              key={name}
              style={{
                left: 56 + offset ** 2 * 3 + '%',
                top: 43 + offset * 23 + '%',
                opacity: offset === 0 ? 1 : 0.46,
              }}
              onClick={() => {
                B(i)
                P(!pause)
              }}
            >
              {icon}
              <div>
                API Integration
                <br />
                <small>{name}</small>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useEffect } from 'react'
const marks = {
  'deepseek-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20189%22%3E%3Cpath%20fill%3D%22%234d6bfe%22%20d%3D%22M253.314%2015.812c-2.711-1.329-3.88%201.203-5.465%202.49c-.542.414-1.001.954-1.46%201.452c-3.963%204.232-8.594%207.013-14.643%206.68c-8.845-.497-16.396%202.284-23.071%209.048c-1.419-8.341-6.133-13.322-13.309-16.517c-3.754-1.66-7.55-3.32-10.179-6.931c-1.836-2.572-2.336-5.436-3.254-8.258c-.584-1.702-1.168-3.445-3.13-3.736c-2.127-.331-2.961%201.452-3.796%202.947c-3.337%206.101-4.63%2012.824-4.506%2019.63c.292%2015.315%206.759%2027.515%2019.608%2036.19c1.46.995%201.836%201.99%201.377%203.444c-.876%202.988-1.92%205.893-2.837%208.88c-.584%201.91-1.46%202.325-3.504%201.494c-7.051-2.945-13.142-7.304-18.524-12.574c-9.136-8.84-17.397-18.592-27.701-26.228a121%20121%200%200%200-7.343-5.022c-10.513-10.209%201.377-18.593%204.13-19.588c2.879-1.038%201.002-4.607-8.302-4.565s-17.814%203.154-28.66%207.304c-1.586.623-3.255%201.079-4.966%201.452c-9.845-1.867-20.066-2.283-30.747-1.079c-20.108%202.241-36.17%2011.745-47.976%2027.972C.872%2059.802-2.466%2081.963%201.623%20105.079c4.297%2024.36%2016.729%2044.53%2035.837%2060.301c19.816%2016.35%2042.637%2024.36%2068.67%2022.825c15.81-.913%2033.416-3.029%2053.275-19.837c5.005%202.49%2010.262%203.486%2018.982%204.233c6.717.623%2013.183-.332%2018.19-1.369c7.842-1.66%207.3-8.923%204.464-10.25c-22.988-10.708-17.94-6.35-22.529-9.878c11.681-13.82%2029.287-28.18%2036.17-74.702c.543-3.693.084-6.018%200-9.006c-.041-1.825.376-2.53%202.462-2.739c5.757-.664%2011.348-2.24%2016.48-5.062c14.893-8.134%2020.9-21.498%2022.318-37.517c.21-2.449-.041-4.98-2.628-6.266M123.526%20159.985c-22.278-17.513-33.083-23.282-37.547-23.033c-4.172.25-3.42%205.022-2.503%208.135c.96%203.07%202.211%205.187%203.963%207.884c1.21%201.785%202.045%204.44-1.21%206.433c-7.175%204.44-19.65-1.494-20.234-1.784c-14.518-8.55-26.658-19.839-35.21-35.276c-8.261-14.858-13.058-30.794-13.851-47.81c-.21-4.107%201-5.56%205.09-6.307c5.38-.996%2010.93-1.204%2016.311-.416C61.073%2071.131%2080.43%2081.3%2096.66%2097.401c9.261%209.172%2016.27%2020.129%2023.488%2030.836c7.676%2011.37%2015.936%2022.203%2026.45%2031.084c3.712%203.112%206.674%205.478%209.511%207.221c-8.552.955-22.82%201.163-32.582-6.557m10.68-68.684a3.27%203.27%200%200%201%203.296-3.278c.418%200%20.793.082%201.127.206c.46.167.876.416%201.21.789c.584.581.918%201.41.918%202.283a3.267%203.267%200%200%201-3.296%203.278c-1.835%200-3.254-1.452-3.254-3.278m33.167%2017.016c-2.128.872-4.255%201.618-6.3%201.701c-3.17.166-6.633-1.121-8.51-2.698c-2.92-2.449-5.006-3.817-5.882-8.092c-.376-1.826-.167-4.649.167-6.267c.75-3.486-.084-5.726-2.545-7.76c-2.003-1.661-4.548-2.117-7.343-2.117c-1.043%200-2.002-.457-2.712-.83c-1.168-.581-2.127-2.034-1.21-3.818c.293-.58%201.711-1.992%202.045-2.24c3.797-2.16%208.177-1.453%2012.224.165c3.755%201.535%206.592%204.358%2010.68%208.341c4.172%204.814%204.923%206.143%207.3%209.753c1.879%202.822%203.59%205.727%204.757%209.048c.71%202.075-.209%203.776-2.67%204.814z%22%2F%3E%3C%2Fsvg%3E',
  'openai-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20260%22%3E%3Cpath%20d%3D%22M239.184%20106.203a64.72%2064.72%200%200%200-5.576-53.103C219.452%2028.459%20191%2015.784%20163.213%2021.74A65.586%2065.586%200%200%200%2052.096%2045.22a64.72%2064.72%200%200%200-43.23%2031.36c-14.31%2024.602-11.061%2055.634%208.033%2076.74a64.67%2064.67%200%200%200%205.525%2053.102c14.174%2024.65%2042.644%2037.324%2070.446%2031.36a64.72%2064.72%200%200%200%2048.754%2021.744c28.481.025%2053.714-18.361%2062.414-45.481a64.77%2064.77%200%200%200%2043.229-31.36c14.137-24.558%2010.875-55.423-8.083-76.483m-97.56%20136.338a48.4%2048.4%200%200%201-31.105-11.255l1.535-.87l51.67-29.825a8.6%208.6%200%200%200%204.247-7.367v-72.85l21.845%2012.636c.218.111.37.32.409.563v60.367c-.056%2026.818-21.783%2048.545-48.601%2048.601M37.158%20197.93a48.35%2048.35%200%200%201-5.781-32.589l1.534.921l51.722%2029.826a8.34%208.34%200%200%200%208.441%200l63.181-36.425v25.221a.87.87%200%200%201-.358.665l-52.335%2030.184c-23.257%2013.398-52.97%205.431-66.404-17.803M23.549%2085.38a48.5%2048.5%200%200%201%2025.58-21.333v61.39a8.29%208.29%200%200%200%204.195%207.316l62.874%2036.272l-21.845%2012.636a.82.82%200%200%201-.767%200L41.353%20151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466%2041.695l-63.08-36.63L161.73%2077.86a.82.82%200%200%201%20.768%200l52.233%2030.184a48.6%2048.6%200%200%201-7.316%2087.635v-61.391a8.54%208.54%200%200%200-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39%208.39%200%200%200-8.492%200L99.98%2099.808V74.587a.72.72%200%200%201%20.307-.665l52.233-30.133a48.652%2048.652%200%200%201%2072.236%2050.391zM88.061%20139.097l-21.845-12.585a.87.87%200%200%201-.41-.614V65.685a48.652%2048.652%200%200%201%2079.757-37.346l-1.535.87l-51.67%2029.825a8.6%208.6%200%200%200-4.246%207.367zm11.868-25.58L128.067%2097.3l28.188%2016.218v32.434l-28.086%2016.218l-28.188-16.218z%22%2F%3E%3C%2Fsvg%3E',
  'claude-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20257%22%3E%3Cpath%20fill%3D%22%23d97757%22%20d%3D%22m50.228%20170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0%20125.796l.583-3.759l5.12-3.434l7.324.648l16.202%201.101l24.304%201.685l17.629%201.037l26.118%202.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527%207.323l20.35%2015.75L94.817%2091.9l3.889%203.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42%200l10.63%201.426l4.472%203.888l6.61%2015.101l10.694%2023.786l16.591%2032.34l4.861%209.592l2.592%208.879l.973%202.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222%202.981l5.12%207.324l-.713%204.73l-3.046%2019.768l-5.962%2030.98l-3.889%2020.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1%2012.055l-3.628%2012.443l-11.342%2014.388l-9.398%2012.184l-13.48%2018.147l-8.426%2014.518l.778%201.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88%204.148l.971%204.213l-3.5%208.62l-20.998%205.184l-24.628%204.926l-36.682%208.685l-.454.324l.519.648l16.526%201.555l7.065.389h17.304l32.21%202.398l8.426%205.574l5.055%206.805l-.843%205.184l-12.962%206.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666%2011.406l21.387%2019.314l26.767%2024.887l1.36%206.157l-3.434%204.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73%206.935l25.017%2037.59l1.296%2011.536l-1.814%203.76l-6.481%202.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194%2077.448l-3.37%203.953l-7.778%202.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295%2020.999l-23.267%2031.433l-18.406%2019.702l-4.407%201.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07%20198.125l-12.055%201.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z%22%2F%3E%3C%2Fsvg%3E',
  'google-gemini-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22SVGqoIxVV2h%22%20width%3D%2239.274%22%20height%3D%2243.217%22%20x%3D%22-19.824%22%20y%3D%2213.152%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%222.46%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGOahAkcjC%22%20width%3D%2284.868%22%20height%3D%2285.688%22%20x%3D%22-15.001%22%20y%3D%22-40.257%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%2211.891%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGyT4fLePl%22%20width%3D%2279.454%22%20height%3D%2290.917%22%20x%3D%22-20.776%22%20y%3D%2211.927%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%2210.109%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGonSETbRF%22%20width%3D%2279.731%22%20height%3D%2281.505%22%20x%3D%22-19.845%22%20y%3D%2215.459%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%2210.109%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGSN7ofz6B%22%20width%3D%2275.117%22%20height%3D%2273.758%22%20x%3D%2229.832%22%20y%3D%22-11.552%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%229.606%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGHvbpPvOn%22%20width%3D%2278.135%22%20height%3D%2278.758%22%20x%3D%22-38.583%22%20y%3D%22-16.253%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%228.706%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVG7JmfweRd%22%20width%3D%2278.877%22%20height%3D%2277.539%22%20x%3D%228.107%22%20y%3D%22-5.966%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%227.775%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGgGkiybCN%22%20width%3D%2256.272%22%20height%3D%2251.81%22%20x%3D%2213.587%22%20y%3D%22-18.488%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%226.957%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGxEY6lcrm%22%20width%3D%2270.856%22%20height%3D%2269.306%22%20x%3D%22-15.526%22%20y%3D%22-31.297%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%225.876%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22SVGMZLCp0yD%22%20width%3D%2255.502%22%20height%3D%2251.571%22%20x%3D%22-14.168%22%20y%3D%2220.964%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_10859_4895%22%20stdDeviation%3D%227.273%22%2F%3E%3C%2Ffilter%3E%3ClinearGradient%20id%3D%22SVG1oAMmOOu%22%20x1%3D%2218.447%22%20x2%3D%2252.153%22%20y1%3D%2243.42%22%20y2%3D%2215.004%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%234893fc%22%2F%3E%3Cstop%20offset%3D%22.27%22%20stop-color%3D%22%234893fc%22%2F%3E%3Cstop%20offset%3D%22.777%22%20stop-color%3D%22%23969dff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23bd99fe%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M228.265%20114.441c-19.721-8.49-36.974-20.134-51.776-34.927c-14.792-14.789-26.436-32.056-34.93-51.779a154%20154%200%200%201-7.884-23.295A5.86%205.86%200%200%200%20127.999%200a5.86%205.86%200%200%200-5.674%204.44a154%20154%200%200%201-7.882%2023.295c-8.494%2019.723-20.141%2036.99-34.929%2051.779c-14.794%2014.793-32.058%2026.437-51.779%2034.927a154%20154%200%200%201-23.297%207.889A5.855%205.855%200%200%200%200%20127.999a5.86%205.86%200%200%200%204.438%205.678a154%20154%200%200%201%2023.297%207.886c19.721%208.49%2036.978%2020.139%2051.779%2034.93c14.795%2014.789%2026.435%2032.055%2034.929%2051.774a154%20154%200%200%201%207.882%2023.297a5.854%205.854%200%200%200%205.674%204.436a5.85%205.85%200%200%200%205.676-4.436a154%20154%200%200%201%207.884-23.297q12.742-29.58%2034.93-51.774c14.793-14.791%2032.055-26.44%2051.776-34.93a154%20154%200%200%201%2023.297-7.886a5.86%205.86%200%200%200%204.438-5.678a5.855%205.855%200%200%200-4.438-5.669a154.4%20154.4%200%200%201-23.297-7.889%22%2F%3E%3Cg%20filter%3D%22url(%23SVGqoIxVV2h)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2214.407%22%20cy%3D%2216.95%22%20fill%3D%22%23ffe432%22%20rx%3D%2214.407%22%20ry%3D%2216.95%22%20transform%3D%22rotate(19.552%20-44.576%20-16.496)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGOahAkcjC)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2227.433%22%20cy%3D%222.587%22%20fill%3D%22%23fc413d%22%20rx%3D%2218.652%22%20ry%3D%2219.062%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGyT4fLePl)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2218.951%22%20cy%3D%2257.386%22%20fill%3D%22%2300b95c%22%20rx%3D%2219.493%22%20ry%3D%2225.253%22%20transform%3D%22rotate(-2.799%2018.951%2057.386)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGyT4fLePl)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2218.951%22%20cy%3D%2257.386%22%20fill%3D%22%2300b95c%22%20rx%3D%2219.493%22%20ry%3D%2225.253%22%20transform%3D%22rotate(-2.799%2018.951%2057.386)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGonSETbRF)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2220.02%22%20cy%3D%2256.211%22%20fill%3D%22%2300b95c%22%20rx%3D%2219.107%22%20ry%3D%2221.035%22%20transform%3D%22rotate(-31.318%2020.02%2056.211)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGSN7ofz6B)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2267.391%22%20cy%3D%2225.327%22%20fill%3D%22%233186ff%22%20rx%3D%2218.346%22%20ry%3D%2217.667%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGHvbpPvOn)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2221.222%22%20cy%3D%2222.384%22%20fill%3D%22%23fbbc04%22%20rx%3D%2221.222%22%20ry%3D%2222.384%22%20transform%3D%22rotate(37.252%209.752%20-8.009)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVG7JmfweRd)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2224.469%22%20cy%3D%2222.604%22%20fill%3D%22%233186ff%22%20rx%3D%2224.469%22%20ry%3D%2222.604%22%20transform%3D%22rotate(34.51%2019.587%2064.852)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGgGkiybCN)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cpath%20fill%3D%22%23749bff%22%20d%3D%22M54.984-2.336c2.833%203.852-.808%2011.34-8.131%2016.727s-15.557%206.631-18.39%202.78c-2.833-3.853.807-11.342%208.13-16.728s15.558-6.631%2018.39-2.78%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGxEY6lcrm)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2219.902%22%20cy%3D%223.356%22%20fill%3D%22%23fc413d%22%20rx%3D%2227.971%22%20ry%3D%2217.388%22%20transform%3D%22rotate(-42.848%2019.902%203.356)%22%2F%3E%3C%2Fg%3E%3Cg%20filter%3D%22url(%23SVGMZLCp0yD)%22%20mask%3D%22url(%23SVGWpw6Gcvj)%22%20transform%3D%22translate(-.101%20-.049)scale(3.9436)%22%3E%3Cellipse%20cx%3D%2213.583%22%20cy%3D%2246.75%22%20fill%3D%22%23ffee48%22%20rx%3D%2214.989%22%20ry%3D%228.717%22%20transform%3D%22rotate(35.592%2013.583%2046.75)%22%2F%3E%3C%2Fg%3E%3Cmask%20id%3D%22SVGWpw6Gcvj%22%20width%3D%2265%22%20height%3D%2265%22%20x%3D%220%22%20y%3D%220%22%20maskUnits%3D%22userSpaceOnUse%22%20style%3D%22mask-type%3Aalpha%22%3E%3Cpath%20d%3D%22M32.447%200c.68%200%201.273.465%201.439%201.125a39%2039%200%200%200%201.999%205.905q3.23%207.5%208.854%2013.125q5.627%205.626%2013.125%208.855a39%2039%200%200%200%205.906%201.999c.66.166%201.124.758%201.124%201.438s-.464%201.273-1.125%201.439a39%2039%200%200%200-5.905%201.999q-7.5%203.23-13.125%208.854q-5.625%205.627-8.854%2013.125a39%2039%200%200%200-2%205.906a1.485%201.485%200%200%201-1.438%201.124c-.68%200-1.272-.464-1.438-1.125a39%2039%200%200%200-2-5.905q-3.227-7.5-8.854-13.125q-5.625-5.625-13.125-8.854a39%2039%200%200%200-5.905-2A1.485%201.485%200%200%201%200%2032.448c0-.68.465-1.272%201.125-1.438a39%2039%200%200%200%205.905-2q7.5-3.228%2013.125-8.854q5.626-5.624%208.855-13.125a39%2039%200%200%200%201.999-5.905A1.485%201.485%200%200%201%2032.447%200%22%2F%3E%3Cpath%20fill%3D%22url(%23SVG1oAMmOOu)%22%20d%3D%22M32.447%200c.68%200%201.273.465%201.439%201.125a39%2039%200%200%200%201.999%205.905q3.23%207.5%208.854%2013.125q5.627%205.626%2013.125%208.855a39%2039%200%200%200%205.906%201.999c.66.166%201.124.758%201.124%201.438s-.464%201.273-1.125%201.439a39%2039%200%200%200-5.905%201.999q-7.5%203.23-13.125%208.854q-5.625%205.627-8.854%2013.125a39%2039%200%200%200-2%205.906a1.485%201.485%200%200%201-1.438%201.124c-.68%200-1.272-.464-1.438-1.125a39%2039%200%200%200-2-5.905q-3.227-7.5-8.854-13.125q-5.625-5.625-13.125-8.854a39%2039%200%200%200-5.905-2A1.485%201.485%200%200%201%200%2032.448c0-.68.465-1.272%201.125-1.438a39%2039%200%200%200%205.905-2q7.5-3.228%2013.125-8.854q5.626-5.624%208.855-13.125a39%2039%200%200%200%201.999-5.905A1.485%201.485%200%200%201%2032.447%200%22%2F%3E%3C%2Fmask%3E%3C%2Fsvg%3E',
  'mistral-ai-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20233%22%3E%3Cpath%20d%3D%22M186.182%200h46.545v46.545h-46.545z%22%2F%3E%3Cpath%20fill%3D%22%23f7d046%22%20d%3D%22M209.455%200H256v46.545h-46.545z%22%2F%3E%3Cpath%20d%3D%22M0%200h46.545v46.545H0zm0%2046.545h46.545V93.09H0zm0%2046.546h46.545v46.545H0zm0%2046.545h46.545v46.545H0zm0%2046.546h46.545v46.545H0z%22%2F%3E%3Cpath%20fill%3D%22%23f7d046%22%20d%3D%22M23.273%200h46.545v46.545H23.273z%22%2F%3E%3Cpath%20fill%3D%22%23f2a73b%22%20d%3D%22M209.455%2046.545H256V93.09h-46.545zm-186.182%200h46.545V93.09H23.273z%22%2F%3E%3Cpath%20d%3D%22M139.636%2046.545h46.545V93.09h-46.545z%22%2F%3E%3Cpath%20fill%3D%22%23f2a73b%22%20d%3D%22M162.909%2046.545h46.545V93.09h-46.545zm-93.091%200h46.545V93.09H69.818z%22%2F%3E%3Cpath%20fill%3D%22%23ee792f%22%20d%3D%22M116.364%2093.091h46.545v46.545h-46.545zm46.545%200h46.545v46.545h-46.545zm-93.091%200h46.545v46.545H69.818z%22%2F%3E%3Cpath%20d%3D%22M93.091%20139.636h46.545v46.545H93.091z%22%2F%3E%3Cpath%20fill%3D%22%23eb5829%22%20d%3D%22M116.364%20139.636h46.545v46.545h-46.545z%22%2F%3E%3Cpath%20fill%3D%22%23ee792f%22%20d%3D%22M209.455%2093.091H256v46.545h-46.545zm-186.182%200h46.545v46.545H23.273z%22%2F%3E%3Cpath%20d%3D%22M186.182%20139.636h46.545v46.545h-46.545z%22%2F%3E%3Cpath%20fill%3D%22%23eb5829%22%20d%3D%22M209.455%20139.636H256v46.545h-46.545z%22%2F%3E%3Cpath%20d%3D%22M186.182%20186.182h46.545v46.545h-46.545z%22%2F%3E%3Cpath%20fill%3D%22%23eb5829%22%20d%3D%22M23.273%20139.636h46.545v46.545H23.273z%22%2F%3E%3Cpath%20fill%3D%22%23ea3326%22%20d%3D%22M209.455%20186.182H256v46.545h-46.545zm-186.182%200h46.545v46.545H23.273z%22%2F%3E%3C%2Fsvg%3E',
  'qwen-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20253%22%3E%3Cpath%20fill%3D%22%23623ae7%22%20d%3D%22M129.263%200a6.75%206.75%200%200%201%205.88%203.374l15.256%2026.424l65.258-.482a6.75%206.75%200%200%201%205.892%203.373l16.843%2029.172a6.75%206.75%200%200%201-.038%206.811l-15.569%2026.29a6.7%206.7%200%200%201-.887%201.182l33.195%2056.28a6.75%206.75%200%200%201%20.021%206.72l-16.94%2029.706a6.75%206.75%200%200%201-5.86%203.405h-30.513l-32.21%2056.756a6.75%206.75%200%200%201-5.868%203.417h-33.686a6.75%206.75%200%200%201-5.88-3.438l-15.022-26.7l-67.31.06a6.75%206.75%200%200%201-5.831-3.343l-17.256-29.523a6.75%206.75%200%200%201-.018-6.777l15.256-26.425L.929%20100.008a6.75%206.75%200%200%201-.025-6.79l16.843-29.172a6.75%206.75%200%200%201%205.917-3.374l30.553.339a6.7%206.7%200%200%201%201.789.262L89.258%203.562a6.75%206.75%200%200%201%205.81-3.379z%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m180.679%2097.445l36.108.025l33.198%2058.74h-34.51l-17.266-30.239l-68.54%20119.948l-17.218-29.263zM57.85%2066.893l69.028%20118.902l-17.872%2030.86l-67.905-.622l17.255-29.887l34.82.166L23.567%2066.981zm37.24-60.8l17.256%2029.887l-17.554%2030.07l138.147-.616l-17.064%2029.733l-137.896.33L59.917%2066.05z%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
export default function ModelMenu({ onAction }) {
  const [beat, B] = useState(0),
    [pause, P] = useState(false)
  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => B((x) => (x + 1) % 120), 1200)
    return () => clearInterval(id)
  }, [pause])
  const models = [
    ['DeepSeek', logo('deepseek-icon')],
    ['GPT', logo('openai-icon')],
    ['Claude Opus', logo('claude-icon')],
    ['Gemini', logo('google-gemini-icon')],
    ['Mistral Large', logo('mistral-ai-icon')],
    ['Qwen', logo('qwen-icon')],
  ]
  return (
    <div className="ex-model-menu" style={{ width: '100%', maxWidth: 630 }}>
      <style>{\`.ex-model-menu{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-menu *{box-sizing:border-box;min-width:0}
.ex-model-menu :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-menu :is(button,select,summary){cursor:pointer}
.ex-model-menu button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-menu button:hover,.ex-model-menu button[aria-pressed=true]{background:#8883}
.ex-model-menu button:disabled{opacity:.4;cursor:default}
.ex-model-menu .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-menu .primary:hover{opacity:.84}
.ex-model-menu .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-menu .r+.r{margin-top:9px}
.ex-model-menu .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-menu .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-menu .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-menu .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-menu .tabs button[aria-pressed=true],.ex-model-menu .tabs button:hover{color:inherit;background:#8883}
.ex-model-menu small,.ex-model-menu .quiet{color:var(--dim);font-weight:430}
.ex-model-menu small{font-size:11.5px}
.ex-model-menu .push{margin-left:auto}
.ex-model-menu .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-menu hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-menu progress{accent-color:var(--blue)}
.ex-model-menu :is(h2,h3,p){margin:0}
.ex-model-menu button svg{flex:none}
.ex-model-menu option{background:var(--plate)}
@container(max-width:620px){.ex-model-menu .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-menu .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-menu *{animation:none!important;transition:none!important}}
.ex-model-menu .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-model-menu .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-model-menu .art button{font-size:inherit}.ex-model-menu .art small{font-size:.85em}.ex-model-menu .art button{width:100%;background:none;justify-content:start;height:6.6cqw;gap:12px;border:1px solid transparent;border-radius:0;padding:1cqw 3cqw}.ex-model-menu .art button[aria-pressed=true]{background:linear-gradient(90deg,#ef519735,transparent);border-block-color:#ed69ad66}\`}</style>
      <div className="art">
        <div className="glass" style={{ width: '57%', paddingInline: 0 }}>
          <small style={{ paddingLeft: 12 }}>Best models</small>
          {models.map(([name, icon], i) => (
            <button
              key={name}
              aria-pressed={i === beat % 6}
              onClick={() => {
                P(true)
                B(i)
                onAction?.(name)
              }}
            >
              {icon}
              {name}
              {i === beat % 6 && <span className="push">✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("o",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useEffect } from 'react'
const marks = {
  'google-gmail-2020':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20193%22%3E%3Cpath%20fill%3D%22%234285f4%22%20d%3D%22M58.182%20192.05V93.14L27.507%2065.077L0%2049.504v125.091c0%209.658%207.825%2017.455%2017.455%2017.455z%22%2F%3E%3Cpath%20fill%3D%22%2334a853%22%20d%3D%22M197.818%20192.05h40.727c9.659%200%2017.455-7.826%2017.455-17.455V49.505l-31.156%2017.837l-27.026%2025.798z%22%2F%3E%3Cpath%20fill%3D%22%23ea4335%22%20d%3D%22m58.182%2093.14l-4.174-38.647l4.174-36.989L128%2069.868l69.818-52.364l4.669%2034.992l-4.669%2040.644L128%20145.504z%22%2F%3E%3Cpath%20fill%3D%22%23fbbc04%22%20d%3D%22M197.818%2017.504V93.14L256%2049.504V26.231c0-21.585-24.64-33.89-41.89-20.945z%22%2F%3E%3Cpath%20fill%3D%22%23c5221f%22%20d%3D%22m0%2049.504l26.759%2020.07L58.182%2093.14V17.504L41.89%205.286C24.61-7.66%200%204.646%200%2026.23z%22%2F%3E%3C%2Fsvg%3E',
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
export default function OutreachBranches({ onAction }) {
  const [beat, B] = useState(0),
    [pause, P] = useState(false)
  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => B((x) => (x + 1) % 120), 1200)
    return () => clearInterval(id)
  }, [pause])
  return (
    <div
      className="ex-outreach-branches"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{\`.ex-outreach-branches{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-outreach-branches *{box-sizing:border-box;min-width:0}
.ex-outreach-branches :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-outreach-branches :is(button,select,summary){cursor:pointer}
.ex-outreach-branches button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-outreach-branches button:hover,.ex-outreach-branches button[aria-pressed=true]{background:#8883}
.ex-outreach-branches button:disabled{opacity:.4;cursor:default}
.ex-outreach-branches .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-outreach-branches .primary:hover{opacity:.84}
.ex-outreach-branches .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-outreach-branches .r+.r{margin-top:9px}
.ex-outreach-branches .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-outreach-branches .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-outreach-branches .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-outreach-branches .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-outreach-branches .tabs button[aria-pressed=true],.ex-outreach-branches .tabs button:hover{color:inherit;background:#8883}
.ex-outreach-branches small,.ex-outreach-branches .quiet{color:var(--dim);font-weight:430}
.ex-outreach-branches small{font-size:11.5px}
.ex-outreach-branches .push{margin-left:auto}
.ex-outreach-branches .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-outreach-branches hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-outreach-branches progress{accent-color:var(--blue)}
.ex-outreach-branches :is(h2,h3,p){margin:0}
.ex-outreach-branches button svg{flex:none}
.ex-outreach-branches option{background:var(--plate)}
@container(max-width:620px){.ex-outreach-branches .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-outreach-branches .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-outreach-branches *{animation:none!important;transition:none!important}}
.ex-outreach-branches .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-outreach-branches .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-outreach-branches .art button{font-size:inherit}.ex-outreach-branches .art small{font-size:.85em}.ex-outreach-branches .logos{display:flex;gap:7cqw;position:absolute;top:53%}.ex-outreach-branches .logos button{height:15cqw;width:15cqw;border-radius:4cqw;transition:.6s}.ex-outreach-branches .logos img{width:8cqw;height:8cqw}.ex-outreach-branches .logos button[aria-pressed=true]{transform:scale(1.2);box-shadow:0 2cqw 4cqw #ea89744d}@keyframes branches-pulse{from{stroke-dashoffset:25}to{stroke-dashoffset:-213}}\`}</style>
      <div className="art">
        <svg
          viewBox="0 0 450 280"
          style={{ width: '100%', position: 'absolute' }}
        >
          {[-1, 0, 1].map((i, n) => (
            <g key={i}>
              {[false, true].map((lit) => (
                <path
                  key={String(lit)}
                  d={
                    'M225 45 C225 104 ' +
                    (225 + i * 108) +
                    ' 69 ' +
                    (225 + i * 108) +
                    ' 164'
                  }
                  fill="none"
                  stroke={lit ? '#f6a3bd' : '#8886'}
                  strokeDasharray={lit ? '18 220' : undefined}
                  style={
                    lit
                      ? {
                          animation:
                            'branches-pulse 2s linear ' +
                            n * 0.6 +
                            's infinite',
                        }
                      : {}
                  }
                />
              ))}
            </g>
          ))}
        </svg>
        <div className="logos">
          {[
            logo('google-gmail-2020'),
            logo('slack-icon'),
            logo('notion-icon'),
          ].map((icon, i) => (
            <button
              key={i}
              className="glass"
              aria-label={['Gmail', 'Slack', 'Notion'][i]}
              aria-pressed={beat % 3 === i}
              onClick={() => {
                B(i)
                P(!pause)
              }}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
