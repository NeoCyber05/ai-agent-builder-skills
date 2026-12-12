'use client'
import React, { useState } from 'react'
import { Grid3X3, SlidersHorizontal } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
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
export default function VoiceSession({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [play, P] = useState(true)
  const [speed, S] = useState(1)
  return (
    <div className="ex-voice-session" style={{ width: '100%', maxWidth: 510 }}>
      <style>{`.ex-voice-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-voice-session *{box-sizing:border-box;min-width:0}
.ex-voice-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-voice-session :is(button,select,summary){cursor:pointer}
.ex-voice-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-voice-session button:hover,.ex-voice-session button[aria-pressed=true]{background:#8883}
.ex-voice-session button:disabled{opacity:.4;cursor:default}
.ex-voice-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-voice-session .primary:hover{opacity:.84}
.ex-voice-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-voice-session .r+.r{margin-top:9px}
.ex-voice-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-voice-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-voice-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-voice-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-voice-session .tabs button[aria-pressed=true],.ex-voice-session .tabs button:hover{color:inherit;background:#8883}
.ex-voice-session small,.ex-voice-session .quiet{color:var(--dim);font-weight:430}
.ex-voice-session small{font-size:11.5px}
.ex-voice-session .push{margin-left:auto}
.ex-voice-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-voice-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-voice-session progress{accent-color:var(--blue)}
.ex-voice-session :is(h2,h3,p){margin:0}
.ex-voice-session button svg{flex:none}
.ex-voice-session option{background:var(--plate)}
@container(max-width:620px){.ex-voice-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-voice-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-voice-session *{animation:none!important;transition:none!important}}
.ex-voice-session .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-voice-session .line+.line{border-top:1px solid var(--line)}.ex-voice-session button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-voice-session .strip{overflow:auto}.ex-voice-session .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-voice-session p{margin:13px 0}@keyframes voice-session-wave{to{transform:scaleY(.35)}}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Atlas</b>
          <small>Billing support</small>
          <button
            className="push"
            aria-label="Session settings"
            onClick={() => pick(0)}
          >
            <SlidersHorizontal size={15} />
          </button>
        </Row>
        <hr />
        {at === 0 && (
          <label>
            Speed{' '}
            <select value={speed} onChange={(e) => S(Number(e.target.value))}>
              <option>1</option>
              <option>2</option>
            </select>
          </label>
        )}
        <Row>
          Turn 6 <Tag>{play ? 'Thinking' : 'Paused'}</Tag>
        </Row>
        <p>
          Atlas　The renewal ran before the switch was applied. I’ll fix that.
        </p>
        <p>Maya　Thanks. I think April was charged twice too.</p>
        {['Maya', 'Atlas'].map((s, i) => (
          <Row key={s}>
            <small>{s}</small>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flex: 1,
                height: 52,
                gap: 2,
              }}
            >
              {Array.from({ length: 70 }, (_, j) => (
                <div
                  key={j}
                  style={{
                    flex: 1,
                    height: (i ? j > 40 : j < 32)
                      ? 4 + Math.abs(Math.sin(j * 4) * Math.sin(j / 6)) * 28
                      : 2,
                    background: i ? colors[0] : '#888',
                    animation:
                      'KEY-wave ' +
                      0.8 / speed +
                      's ease-in-out -' +
                      j * 0.09 +
                      's infinite alternate',
                    animationPlayState: play ? 'running' : 'paused',
                  }}
                />
              ))}
            </div>
          </Row>
        ))}
        <hr />
        <Row>
          <b className="big">3,055</b> ms <small>voice to voice</small>
          <button className="push" onClick={() => P(!play)}>
            {play ? 'Pause' : 'Resume'}
          </button>
        </Row>
        <Meter v={72} />
      </div>
    </div>
  )
}
