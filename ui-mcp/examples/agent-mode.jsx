'use client'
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
      <style>{`.ex-agent-mode{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-mode .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-agent-mode .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-agent-mode .art button{font-size:inherit}.ex-agent-mode .art small{font-size:.85em}.ex-agent-mode .art{background:radial-gradient(at 0 60%,#405eae,transparent),linear-gradient(#10111b,#384383)}.ex-agent-mode .glass{position:absolute;left:7%;width:86%;padding:4cqw;border-radius:5cqw;font-size:3cqw}.ex-agent-mode input{display:block;background:none;border:0;width:100%;font-size:4cqw;margin-bottom:5cqw;padding:0}.ex-agent-mode .pointer{position:absolute;left:49%;top:79%;animation:agent-mode-move 4s infinite ease-in-out;pointer-events:none}.ex-agent-mode button[aria-pressed=true]{background:#416cbe;color:white}@keyframes agent-mode-move{45%,58%{transform:translate(-14cqw,-14cqw) scale(.82)}}`}</style>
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
