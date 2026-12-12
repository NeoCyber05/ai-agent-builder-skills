'use client'
import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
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
export default function SetupGuide({ onAction }) {
  const [done, D] = useState(['Verify your email']),
    [open, O] = useState(0)
  const groups = [
    [
      'Set up your workspace',
      'Choose a workspace name',
      'Invite teammates',
      'Connect your calendar',
    ],
    ['Set up billing', 'Select a plan', 'Add billing details'],
    ['Verify your account', 'Verify your email'],
  ]
  return (
    <div className="ex-setup-guide" style={{ width: '100%', maxWidth: 390 }}>
      <style>{`.ex-setup-guide{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-setup-guide *{box-sizing:border-box;min-width:0}
.ex-setup-guide :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-setup-guide :is(button,select,summary){cursor:pointer}
.ex-setup-guide button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-setup-guide button:hover,.ex-setup-guide button[aria-pressed=true]{background:#8883}
.ex-setup-guide button:disabled{opacity:.4;cursor:default}
.ex-setup-guide .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-setup-guide .primary:hover{opacity:.84}
.ex-setup-guide .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-setup-guide .r+.r{margin-top:9px}
.ex-setup-guide .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-setup-guide .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-setup-guide .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-setup-guide .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-setup-guide .tabs button[aria-pressed=true],.ex-setup-guide .tabs button:hover{color:inherit;background:#8883}
.ex-setup-guide small,.ex-setup-guide .quiet{color:var(--dim);font-weight:430}
.ex-setup-guide small{font-size:11.5px}
.ex-setup-guide .push{margin-left:auto}
.ex-setup-guide .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-setup-guide hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-setup-guide progress{accent-color:var(--blue)}
.ex-setup-guide :is(h2,h3,p){margin:0}
.ex-setup-guide button svg{flex:none}
.ex-setup-guide option{background:var(--plate)}
@container(max-width:620px){.ex-setup-guide .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-setup-guide .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-setup-guide *{animation:none!important;transition:none!important}}
`}</style>
      <div className="box">
        <Row>
          <b>Setup guide</b>
          <small className="push">{done.length}/6</small>
        </Row>
        <br />
        <Meter v={(done.length * 100) / 6} />
        <hr />
        {groups.map(([title, ...rows], i) => (
          <div className={open === i ? 'box' : ''} key={title}>
            <button
              aria-expanded={open === i}
              onClick={() => O(open === i ? -1 : i)}
              style={{
                width: '100%',
                justifyContent: 'space-between',
                background: 'none',
                border: 0,
                textDecoration: rows.every((t) => done.includes(t))
                  ? 'line-through'
                  : '',
              }}
            >
              {title} <ChevronDown size={14} />
            </button>
            {i === open &&
              rows.map((t) => (
                <label
                  className="r"
                  key={t}
                  style={{
                    textDecoration: done.includes(t) ? 'line-through' : 'none',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={done.includes(t)}
                    onChange={() =>
                      D(
                        done.includes(t)
                          ? done.filter((x) => x !== t)
                          : [...done, t],
                      )
                    }
                  />
                  {t}
                </label>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}
