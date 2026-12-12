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
.ex-agent-mode .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-agent-mode .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-agent-mode .art button{font-size:inherit}.ex-agent-mode .art small{font-size:.85em}.ex-agent-mode .art{background:radial-gradient(at 0 60%,#405eae,transparent),linear-gradient(#10111b,#384383)}.ex-agent-mode .glass{position:absolute;left:7%;width:86%;padding:4cqw;border-radius:5cqw;font-size:3cqw}.ex-agent-mode input{display:block;background:none;border:0;width:100%;font-size:4cqw;margin-bottom:5cqw;padding:0}.ex-agent-mode .pointer{position:absolute;left:49%;top:79%;animation:agent-mode-move 4s infinite ease-in-out;pointer-events:none}.ex-agent-mode button[aria-pressed=true]{background:#416cbe;color:white}@keyframes agent-mode-move{45%,58%{transform:translate(-14cqw,-14cqw) scale(.82)}}\`}</style>
      <div className="art">
        <div className="glass">
          <input
            placeholder="Ask anything"
            value={text}
            onChange={(e) => T(e.target.value)}
          />
          <Row>
            <Plus size={17} />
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
            <Mic size={17} style={{ marginLeft: 'auto' }} />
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
`},Symbol.toStringTag,{value:"Module"}))),e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function RevenueChat({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  const [messages, R] = useState(['How did revenue develop last quarter?']),
    [q, Q] = useState('')
  return (
    <div className="ex-revenue-chat" style={{ width: '100%', maxWidth: 750 }}>
      <style>{\`.ex-revenue-chat{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-revenue-chat *{box-sizing:border-box;min-width:0}
.ex-revenue-chat :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-revenue-chat :is(button,select,summary){cursor:pointer}
.ex-revenue-chat button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-revenue-chat button:hover,.ex-revenue-chat button[aria-pressed=true]{background:#8883}
.ex-revenue-chat button:disabled{opacity:.4;cursor:default}
.ex-revenue-chat .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-revenue-chat .primary:hover{opacity:.84}
.ex-revenue-chat .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-revenue-chat .r+.r{margin-top:9px}
.ex-revenue-chat .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-revenue-chat .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-revenue-chat .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-revenue-chat .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-revenue-chat .tabs button[aria-pressed=true],.ex-revenue-chat .tabs button:hover{color:inherit;background:#8883}
.ex-revenue-chat small,.ex-revenue-chat .quiet{color:var(--dim);font-weight:430}
.ex-revenue-chat small{font-size:11.5px}
.ex-revenue-chat .push{margin-left:auto}
.ex-revenue-chat .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-revenue-chat hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-revenue-chat progress{accent-color:var(--blue)}
.ex-revenue-chat :is(h2,h3,p){margin:0}
.ex-revenue-chat button svg{flex:none}
.ex-revenue-chat option{background:var(--plate)}
@container(max-width:620px){.ex-revenue-chat .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-revenue-chat .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-revenue-chat *{animation:none!important;transition:none!important}}
\`}</style>
      <div style={{ textAlign: 'right' }}>
        <span className="box">{messages.at(-1)}</span>
      </div>
      <br />
      <p>
        ✦　Revenue closed at $1.24M, up 18% year over year. Growth peaked in
        August and then settled above last quarter.
      </p>
      <br />
      <Grid n={3}>
        {['Revenue', 'New MRR', 'Churn'].map((t, i) => (
          <button
            style={{ display: 'block', textAlign: 'left' }}
            key={t}
            onClick={() => M(i)}
            aria-pressed={metric === i}
          >
            <small>{t}</small>
            <h2>{['$1.24M', '$86K', '2.1%'][i]}</h2>
          </button>
        ))}
      </Grid>
      <br />
      <div className="box">
        <Row>
          Weekly totals <Tag>This year</Tag>
          <small>Last year</small>
        </Row>
        <Plot
          series={[line(metric, 14), line(metric + 2, 14)]}
          colors={['#42aaff', '#82858c']}
          labels={['Jul', 'Aug', 'Sep']}
        />
      </div>
      <br />
      <form
        className="r"
        onSubmit={(e) => {
          e.preventDefault()
          if (!q.trim()) return
          M(/churn/i.test(q) ? 2 : /mrr/i.test(q) ? 1 : 0)
          R([...messages, q])
          onAction?.(q)
          Q('')
        }}
      >
        <input
          style={{ flex: 1 }}
          placeholder="Ask about revenue, MRR or churn"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <button>↑</button>
      </form>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Meter({ v, color = '#46aaff' }) {
  return (
    <div
      style={{
        height: 5,
        borderRadius: 10,
        background: '#8883',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: color,
          width: v + '%',
          height: '100%',
          transition: 'width .3s',
        }}
      />
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function RunInspector({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  return (
    <div className="ex-run-inspector" style={{ width: '100%', maxWidth: 970 }}>
      <style>{\`.ex-run-inspector{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-run-inspector *{box-sizing:border-box;min-width:0}
.ex-run-inspector :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-run-inspector :is(button,select,summary){cursor:pointer}
.ex-run-inspector button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-run-inspector button:hover,.ex-run-inspector button[aria-pressed=true]{background:#8883}
.ex-run-inspector button:disabled{opacity:.4;cursor:default}
.ex-run-inspector .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-run-inspector .primary:hover{opacity:.84}
.ex-run-inspector .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-run-inspector .r+.r{margin-top:9px}
.ex-run-inspector .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-run-inspector .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-run-inspector .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-run-inspector .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-run-inspector .tabs button[aria-pressed=true],.ex-run-inspector .tabs button:hover{color:inherit;background:#8883}
.ex-run-inspector small,.ex-run-inspector .quiet{color:var(--dim);font-weight:430}
.ex-run-inspector small{font-size:11.5px}
.ex-run-inspector .push{margin-left:auto}
.ex-run-inspector .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-run-inspector hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-run-inspector progress{accent-color:var(--blue)}
.ex-run-inspector :is(h2,h3,p){margin:0}
.ex-run-inspector button svg{flex:none}
.ex-run-inspector option{background:var(--plate)}
@container(max-width:620px){.ex-run-inspector .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-run-inspector .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-run-inspector *{animation:none!important;transition:none!important}}
\`}</style>
      <b>✦　Launch the new pricing page by Friday</b>
      <hr />
      <Grid n={6}>
        {[
          'Duration',
          'Cost',
          'Tokens',
          'Model calls',
          'Tool calls',
          'Limits',
        ].map((t, i) => (
          <div key={t}>
            <small>{t}</small>
            <h3>{['1m 22s', '$0.42', '106k', 5, 14, 1][i]}</h3>
          </div>
        ))}
      </Grid>
      <br />
      {[
        [0, 5],
        [1, 2, 3],
      ].map((group, j) => (
        <React.Fragment key={j}>
          {!!j && (
            <div
              style={{
                height: 32,
                border: '1px solid #3798fa',
                margin: '0 17%',
                borderBottom: 0,
              }}
            />
          )}
          <Grid n={group.length}>
            {group.map((i) => (
              <div className="box" key={i}>
                <button
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => A(active === i ? null : i)}
                >
                  {names[i]}
                  <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                </button>
                <small>{steps[i]}</small>
                <hr />
                {['Load context', 'Inspect files', 'Prepare result'].map(
                  (t, j) => (
                    <Row key={t}>
                      <small>{t}</small>
                      <div style={{ width: '24%', marginLeft: 'auto' }}>
                        <Meter v={32 + j * 22 - i * 3} />
                      </div>
                      {j + 2}.{i}s
                    </Row>
                  ),
                )}
                {active === i && (
                  <>
                    <hr />
                    <code>
                      Trace #0{i} · {steps[i]}
                    </code>
                    <button onClick={() => resolve(i)}>Continue</button>
                  </>
                )}
              </div>
            ))}
          </Grid>
        </React.Fragment>
      ))}
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function TaskBoard({ onAction }) {
  const [tasks, T] = useState(
    [
      'Add the launch banner',
      'Campaign messaging',
      'Follow up with beta customers',
      'Review homepage copy',
      'Run event tests',
      'Publish release notes',
      'Stage checkout',
      'Rework dashboard',
      'Dark mode for dashboard',
      'Audit forms',
    ].map((title, i) => ({
      id: i,
      title,
      status: Math.floor(i / 3),
      label: ['Design', 'Billing', 'Web'][i % 3],
    })),
  )
  const [q, Q] = useState(''),
    [label, L] = useState(''),
    [at, A] = useState(null),
    [compact, C] = useState(false)
  const groups = ['Todo', 'In review', 'In progress', 'Done']
  const active = tasks.find((t) => t.id === at)
  function save(id, attrs) {
    const next = tasks.map((t) => (t.id === id ? { ...t, ...attrs } : t))
    T(next)
    onAction?.(next)
  }
  return (
    <div className="ex-task-board" style={{ width: '100%', maxWidth: 980 }}>
      <style>{\`.ex-task-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-task-board *{box-sizing:border-box;min-width:0}
.ex-task-board :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-task-board :is(button,select,summary){cursor:pointer}
.ex-task-board button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-task-board button:hover,.ex-task-board button[aria-pressed=true]{background:#8883}
.ex-task-board button:disabled{opacity:.4;cursor:default}
.ex-task-board .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-task-board .primary:hover{opacity:.84}
.ex-task-board .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-task-board .r+.r{margin-top:9px}
.ex-task-board .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-task-board .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-task-board .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-task-board .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-task-board .tabs button[aria-pressed=true],.ex-task-board .tabs button:hover{color:inherit;background:#8883}
.ex-task-board small,.ex-task-board .quiet{color:var(--dim);font-weight:430}
.ex-task-board small{font-size:11.5px}
.ex-task-board .push{margin-left:auto}
.ex-task-board .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-task-board hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-task-board progress{accent-color:var(--blue)}
.ex-task-board :is(h2,h3,p){margin:0}
.ex-task-board button svg{flex:none}
.ex-task-board option{background:var(--plate)}
@container(max-width:620px){.ex-task-board .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-task-board .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-task-board *{animation:none!important;transition:none!important}}
\`}</style>
      <Row>
        <b>Product / Sprint 12</b>
        <input
          className="push"
          placeholder="Search tasks"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <select value={label} onChange={(e) => L(e.target.value)}>
          <option value="">All labels</option>
          <option>Design</option>
          <option>Billing</option>
          <option>Web</option>
        </select>
        <button aria-pressed={compact} onClick={() => C(!compact)}>
          Compact
        </button>
      </Row>
      <hr />
      {active && (
        <div className="box">
          <Row>
            <input
              style={{ flex: 1 }}
              value={active.title}
              aria-label="Task title"
              onChange={(e) => save(at, { title: e.target.value })}
            />
            <select
              value={active.status}
              onChange={(e) => save(at, { status: +e.target.value })}
            >
              {groups.map((g, n) => (
                <option key={g} value={n}>
                  {g}
                </option>
              ))}
            </select>
            <button onClick={() => A(null)}>Close</button>
          </Row>
        </div>
      )}
      <Grid n={4}>
        {groups.map((g, n) => (
          <div
            className="box"
            key={g}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              save(+e.dataTransfer.getData('text/plain'), { status: n })
            }}
          >
            <Row>
              <b>{g}</b>
              <button
                className="push"
                aria-label={'Add to ' + g}
                onClick={() => {
                  const id = Date.now()
                  T([
                    ...tasks,
                    { id, title: 'New task', status: n, label: label || 'Web' },
                  ])
                  Q('')
                  A(id)
                }}
              >
                ＋
              </button>
            </Row>
            {tasks
              .filter(
                (t) =>
                  t.status === n &&
                  (!label || t.label === label) &&
                  t.title.toLowerCase().includes(q.toLowerCase()),
              )
              .map((t) => (
                <button
                  draggable
                  key={t.id}
                  onDragStart={(e) =>
                    e.dataTransfer.setData('text/plain', String(t.id))
                  }
                  onClick={() => A(t.id)}
                  style={{
                    marginTop: 10,
                    padding: 10,
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {t.title}
                  {!compact && (
                    <>
                      <br />
                      <small>NW-{297 + (t.id % 100)} · Sep 24</small>
                      <br />
                      <Tag>{t.label}</Tag>
                    </>
                  )}
                </button>
              ))}
          </div>
        ))}
      </Grid>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
