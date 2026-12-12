'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function ModelPicker({ onAction }) {
  const [sel, S] = useState(1),
    [open, O] = useState(true),
    [at, A] = useState(0)
  const models = [
    ['Opus 5.5', 'Hardest problems', 2, 5, 5],
    ['Sonnet 5.5', 'Everyday work', 4, 4, 3],
    ['Haiku 5.5', 'Quick and light', 5, 2, 1],
    ['Auto', 'Picks per message', 3, 4, 2],
  ]
  return (
    <div className="ex-model-picker" style={{ width: '100%', maxWidth: 350 }}>
      <style>{`.ex-model-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-picker *{box-sizing:border-box;min-width:0}
.ex-model-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-picker :is(button,select,summary){cursor:pointer}
.ex-model-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-picker button:hover,.ex-model-picker button[aria-pressed=true]{background:#8883}
.ex-model-picker button:disabled{opacity:.4;cursor:default}
.ex-model-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-picker .primary:hover{opacity:.84}
.ex-model-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-picker .r+.r{margin-top:9px}
.ex-model-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-picker .tabs button[aria-pressed=true],.ex-model-picker .tabs button:hover{color:inherit;background:#8883}
.ex-model-picker small,.ex-model-picker .quiet{color:var(--dim);font-weight:430}
.ex-model-picker small{font-size:11.5px}
.ex-model-picker .push{margin-left:auto}
.ex-model-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-picker progress{accent-color:var(--blue)}
.ex-model-picker :is(h2,h3,p){margin:0}
.ex-model-picker button svg{flex:none}
.ex-model-picker option{background:var(--plate)}
@container(max-width:620px){.ex-model-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-picker *{animation:none!important;transition:none!important}}
.ex-model-picker .model{width:100%;border:0;background:none;gap:10px}`}</style>
      <div className="box">
        <Row>
          <button onClick={() => O(!open)}>{models[sel][0]} ⌄</button>
          <button
            className="push primary"
            onClick={() => onAction?.(models[sel][0])}
          >
            ↑
          </button>
        </Row>
        {open && (
          <>
            <hr />
            <Row>
              <small>MODEL</small>
              <small className="push">SPEED　QUALITY　COST</small>
            </Row>
            {models.map(([name, hint, ...bars], i) => (
              <button
                key={name}
                className="model"
                aria-pressed={at === i}
                onPointerEnter={() => A(i)}
                onFocus={() => A(i)}
                onClick={() => {
                  S(i)
                  O(false)
                }}
              >
                <div style={{ flex: 1, textAlign: 'left' }}>
                  {name}
                  {i === sel ? ' ✓' : ''}
                  <br />
                  <small>{hint}</small>
                </div>
                {bars.map((v, j) => (
                  <div key={j} style={{ display: 'flex', gap: 2 }}>
                    {Array.from({ length: 5 }, (_, k) => (
                      <span
                        key={k}
                        style={{
                          height: 5,
                          width: 5,
                          background: k < v && at === i ? '#479eff' : '#8885',
                        }}
                      />
                    ))}
                  </div>
                ))}
              </button>
            ))}
            <hr />
            {['Extended thinking', 'Web search'].map((t) => (
              <label key={t} className="r">
                {t}
                <input type="checkbox" role="switch" className="push" />
              </label>
            ))}
            <hr />
            <small>
              {6 - models[at][2]}s first token · ${models[at][4] * 5} / M tokens
            </small>
          </>
        )}
      </div>
    </div>
  )
}
