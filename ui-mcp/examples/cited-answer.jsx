'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function CitedAnswer({ onAction }) {
  const [at, F] = useState(1),
    [follow, Q] = useState(false)
  const refs = [
    [
      'Tokenwise',
      'How the cache works',
      'Prompt caching saves time by reusing computation from the beginning of each request. ',
    ],
    [
      'Latency Notes',
      'Designing cache-friendly prompts',
      'Keep the first part identical. Place shared tools, rules and documents first, then append the details that change. ',
    ],
    [
      'Inference Weekly',
      'Performance measurement',
      'Compare the time to first token before and after your changes.',
    ],
  ]
  return (
    <div className="ex-cited-answer" style={{ width: '100%', maxWidth: 460 }}>
      <style>{`.ex-cited-answer{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-cited-answer *{box-sizing:border-box;min-width:0}
.ex-cited-answer :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-cited-answer :is(button,select,summary){cursor:pointer}
.ex-cited-answer button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-cited-answer button:hover,.ex-cited-answer button[aria-pressed=true]{background:#8883}
.ex-cited-answer button:disabled{opacity:.4;cursor:default}
.ex-cited-answer .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-cited-answer .primary:hover{opacity:.84}
.ex-cited-answer .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-cited-answer .r+.r{margin-top:9px}
.ex-cited-answer .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-cited-answer .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-cited-answer .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-cited-answer .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-cited-answer .tabs button[aria-pressed=true],.ex-cited-answer .tabs button:hover{color:inherit;background:#8883}
.ex-cited-answer small,.ex-cited-answer .quiet{color:var(--dim);font-weight:430}
.ex-cited-answer small{font-size:11.5px}
.ex-cited-answer .push{margin-left:auto}
.ex-cited-answer .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-cited-answer hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-cited-answer progress{accent-color:var(--blue)}
.ex-cited-answer :is(h2,h3,p){margin:0}
.ex-cited-answer button svg{flex:none}
.ex-cited-answer option{background:var(--plate)}
@container(max-width:620px){.ex-cited-answer .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-cited-answer .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-cited-answer *{animation:none!important;transition:none!important}}
.ex-cited-answer button{padding:3px 6px;font-size:12px}`}</style>
      <div className="box">
        <small>▥　3 sources · 12 pages read</small>
        <p style={{ lineHeight: 1.8, margin: '15px 0' }}>
          {refs.map(([name, , text], i) => (
            <span
              key={name}
              style={{ background: at === i ? '#5e95fe35' : '' }}
            >
              {text}
              <button
                onMouseEnter={() => F(i)}
                onFocus={() => F(i)}
                onClick={() => F(i)}
              >
                {i + 1}
              </button>{' '}
            </span>
          ))}
        </p>
        <Row>
          {refs.map(([name], i) => (
            <button key={name} aria-pressed={at === i} onClick={() => F(i)}>
              {name}
            </button>
          ))}
        </Row>
        <hr />
        <small>{refs[at][0]}</small>
        <h3>{refs[at][1]}</h3>
        <hr />
        <Row>
          <small>Quote from {refs[at][0]}</small>
          <button className="push" onClick={() => Q(!follow)}>
            Follow up →
          </button>
        </Row>
        {follow && (
          <textarea
            aria-label="Question"
            key={at}
            defaultValue={refs[at][2]}
            style={{ width: '100%' }}
          />
        )}
      </div>
    </div>
  )
}
