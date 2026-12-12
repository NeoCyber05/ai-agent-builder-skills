'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
export default function CommentsPanel({ onAction }) {
  const [tab, T] = useState(0),
    [text, S] = useState(''),
    [rows, R] = useState([
      '/edit Rename “customers” to “members” on the pricing page.',
      'Should we mention the launch discount in the hero?',
    ])
  function resolve(t, i) {
    R(rows.filter((_, j) => j !== i))
    onAction?.(t)
  }
  return (
    <div className="ex-comments-panel" style={{ width: '100%', maxWidth: 400 }}>
      <style>{`.ex-comments-panel{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-comments-panel *{box-sizing:border-box;min-width:0}
.ex-comments-panel :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-comments-panel :is(button,select,summary){cursor:pointer}
.ex-comments-panel button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-comments-panel button:hover,.ex-comments-panel button[aria-pressed=true]{background:#8883}
.ex-comments-panel button:disabled{opacity:.4;cursor:default}
.ex-comments-panel .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-comments-panel .primary:hover{opacity:.84}
.ex-comments-panel .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-comments-panel .r+.r{margin-top:9px}
.ex-comments-panel .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-comments-panel .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-comments-panel .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-comments-panel .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-comments-panel .tabs button[aria-pressed=true],.ex-comments-panel .tabs button:hover{color:inherit;background:#8883}
.ex-comments-panel small,.ex-comments-panel .quiet{color:var(--dim);font-weight:430}
.ex-comments-panel small{font-size:11.5px}
.ex-comments-panel .push{margin-left:auto}
.ex-comments-panel .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-comments-panel hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-comments-panel progress{accent-color:var(--blue)}
.ex-comments-panel :is(h2,h3,p){margin:0}
.ex-comments-panel button svg{flex:none}
.ex-comments-panel option{background:var(--plate)}
@container(max-width:620px){.ex-comments-panel .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-comments-panel .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-comments-panel *{animation:none!important;transition:none!important}}
.ex-comments-panel .tabs{margin-top:10px}`}</style>
      <div className="box">
        <Row>
          <b>Comments</b>
          <small className="push">{rows.length} open</small>
        </Row>
        <Tabs names="All|Questions|Edits" value={tab} set={T} />
        {rows.map((t, i) =>
          !tab || (tab === 2 ? t.startsWith('/edit') : t.endsWith('?')) ? (
            <div key={i}>
              <hr />
              <Row>
                <b>
                  {t.startsWith('/edit') ? 'Mara Lindqvist' : 'Jonas Weber'}
                </b>
                <small className="push">{i + 2} min ago</small>
              </Row>
              <p style={{ margin: '8px 0' }}>{t}</p>
              <button onClick={() => resolve(t, i)}>
                {t.startsWith('/edit') ? '▷ Run edit' : '✓ Resolve'}
              </button>
            </div>
          ) : null,
        )}
        <hr />
        <form
          className="r"
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) {
              R([...rows, text])
              S('')
              T(0)
            }
          }}
        >
          <input
            aria-label="Add comment"
            placeholder="Add a comment or /edit…"
            style={{ flex: 1 }}
            value={text}
            onChange={(e) => S(e.target.value)}
          />
          <button disabled={!text.trim()}>↑</button>
        </form>
      </div>
    </div>
  )
}
