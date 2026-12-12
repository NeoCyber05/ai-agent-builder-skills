'use client'
import React, { useState, useEffect } from 'react'
import { Grip } from 'lucide-react'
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
export default function ProgressPill({ onAction }) {
  const [value, V] = useState(33),
    [paused, P] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const t = setInterval(() => V((v) => (v >= 110 ? 0 : v + 1)), 120)
    return () => clearInterval(t)
  }, [paused])
  return (
    <div className="ex-progress-pill" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-progress-pill{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-progress-pill *{box-sizing:border-box;min-width:0}
.ex-progress-pill :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-progress-pill :is(button,select,summary){cursor:pointer}
.ex-progress-pill button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-progress-pill button:hover,.ex-progress-pill button[aria-pressed=true]{background:#8883}
.ex-progress-pill button:disabled{opacity:.4;cursor:default}
.ex-progress-pill .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-progress-pill .primary:hover{opacity:.84}
.ex-progress-pill .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-progress-pill .r+.r{margin-top:9px}
.ex-progress-pill .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-progress-pill .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-progress-pill .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-progress-pill .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-progress-pill .tabs button[aria-pressed=true],.ex-progress-pill .tabs button:hover{color:inherit;background:#8883}
.ex-progress-pill small,.ex-progress-pill .quiet{color:var(--dim);font-weight:430}
.ex-progress-pill small{font-size:11.5px}
.ex-progress-pill .push{margin-left:auto}
.ex-progress-pill .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-progress-pill hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-progress-pill progress{accent-color:var(--blue)}
.ex-progress-pill :is(h2,h3,p){margin:0}
.ex-progress-pill button svg{flex:none}
.ex-progress-pill option{background:var(--plate)}
@container(max-width:620px){.ex-progress-pill .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-progress-pill .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-progress-pill *{animation:none!important;transition:none!important}}
.ex-progress-pill .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-progress-pill .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-progress-pill .art button{font-size:inherit}.ex-progress-pill .art small{font-size:.85em}.ex-progress-pill .art button{border-radius:99px;width:68%;text-align:left;gap:12px;box-shadow:0 3cqw 5cqw #4177dd22,0 2cqw 4cqw #0003}`}</style>
      <div className="art">
        <button
          className="glass"
          aria-pressed={paused}
          onClick={() => P(!paused)}
        >
          <Grip size={28} color="#3e8ee9" />
          <div style={{ flex: 1 }}>
            <Row>
              Q3 revenue report
              <span className="push">{Math.min(100, value)}%</span>
            </Row>
            <small>
              {paused
                ? 'Paused'
                : value >= 100
                  ? 'Done'
                  : value < 50
                    ? 'Analyst · Read ' + Math.floor(value * 0.74) + ' sources'
                    : 'Drafting summary'}
            </small>
            <Meter color="#ccc" v={value} />
          </div>
        </button>
      </div>
    </div>
  )
}
