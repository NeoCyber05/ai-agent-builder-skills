'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function Combobox({ onAction }) {
  const [q, Q] = useState(''),
    [selected, S] = useState([]),
    [at, A] = useState(0),
    [open, O] = useState(true)
  const rows = [
    'Maya Chen|Product Designer',
    'Jonas Weber|Design Lead',
    'Priya Raman|Brand Designer',
    'Sara Okafor|Staff Engineer',
    'Leo Martins|Frontend',
    'Iris Park|DevOps',
  ].filter((x) => x.toLowerCase().includes(q.toLowerCase()))
  const pick = (x) => {
    const next = selected.includes(x)
      ? selected.filter((t) => t !== x)
      : [...selected, x]
    S(next)
    onAction?.(next)
  }
  return (
    <div className="ex-combobox" style={{ width: '100%', maxWidth: 400 }}>
      <style>{`.ex-combobox{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-combobox *{box-sizing:border-box;min-width:0}
.ex-combobox :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-combobox :is(button,select,summary){cursor:pointer}
.ex-combobox button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-combobox button:hover,.ex-combobox button[aria-pressed=true]{background:#8883}
.ex-combobox button:disabled{opacity:.4;cursor:default}
.ex-combobox .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-combobox .primary:hover{opacity:.84}
.ex-combobox .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-combobox .r+.r{margin-top:9px}
.ex-combobox .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-combobox .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-combobox .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-combobox .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-combobox .tabs button[aria-pressed=true],.ex-combobox .tabs button:hover{color:inherit;background:#8883}
.ex-combobox small,.ex-combobox .quiet{color:var(--dim);font-weight:430}
.ex-combobox small{font-size:11.5px}
.ex-combobox .push{margin-left:auto}
.ex-combobox .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-combobox hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-combobox progress{accent-color:var(--blue)}
.ex-combobox :is(h2,h3,p){margin:0}
.ex-combobox button svg{flex:none}
.ex-combobox option{background:var(--plate)}
@container(max-width:620px){.ex-combobox .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-combobox .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-combobox *{animation:none!important;transition:none!important}}
.ex-combobox button,.ex-combobox input{border:0}.ex-combobox input{flex:1}.ex-combobox .box{margin-top:7px}.ex-combobox .box>small{display:block;margin:14px 0 5px}`}</style>
      <b>Reviewers</b>
      <div className="box">
        <Row>
          {selected.map((x) => (
            <button key={x} onClick={() => pick(x)}>
              {x.split('|')[0]} ×
            </button>
          ))}
          <input
            aria-label="Find reviewers"
            placeholder="Add reviewers…"
            value={q}
            onFocus={() => O(true)}
            onChange={(e) => {
              Q(e.target.value)
              A(0)
              O(true)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') O(false)
              if (rows.length && e.key === 'Enter') pick(rows[at])
              if (rows.length && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
                e.preventDefault()
                A(
                  (at + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) %
                    rows.length,
                )
              }
            }}
          />
          <button
            className="push"
            aria-expanded={open}
            onClick={() => O(!open)}
          >
            ⌄
          </button>
        </Row>
        {open && (
          <>
            {rows.map((x, i) => {
              const [name, role] = x.split('|')
              return (
                <React.Fragment key={x}>
                  {(i === 0 || role === 'Staff Engineer') && (
                    <small>
                      {/Designer|Lead/.test(role) ? 'DESIGN' : 'ENGINEERING'}
                    </small>
                  )}
                  <button
                    style={{
                      justifyContent: 'flex-start',
                      width: '100%',
                      background: at === i ? '#8882' : 'none',
                    }}
                    onMouseEnter={() => A(i)}
                    onClick={() => pick(x)}
                  >
                    <b>
                      {name
                        .split(' ')
                        .map((t) => t[0])
                        .join('')}
                    </b>{' '}
                    {name} <small>{role}</small>
                    {selected.includes(x) && ' ✓'}
                  </button>
                </React.Fragment>
              )
            })}
            {!rows.length && 'No reviewers found'}
            <hr />
            <Row>
              {selected.length} selected
              <small className="push">↑ ↓ to move　Enter to select</small>
            </Row>
          </>
        )}
      </div>
    </div>
  )
}
