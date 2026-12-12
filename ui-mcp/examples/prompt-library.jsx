'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function PromptLibrary({ onAction }) {
  const templates = [
    [
      'Summarize a meeting',
      'Summarize {planning} with {the team}. List decisions and owners.',
    ],
    [
      'Write release notes',
      'Write release notes for {Relay} {2.4} for {existing users}. Keep the tone {friendly} and group changes into New, Improved and Fixed.',
    ],
    ['Explain an error', 'Explain {this timeout} to {a beginner}.'],
    ['Draft a cold email', 'Write to {Priya} about {our new launch}.'],
  ]
  const [at, A] = useState(1),
    [q, Q] = useState(''),
    [values, V] = useState({}),
    [done, D] = useState('')
  const parts = templates[at][1].split(/[{}]/)
  const text = parts.map((t, i) => values[at + '-' + i] ?? t).join('')
  return (
    <div className="ex-prompt-library" style={{ width: '100%', maxWidth: 680 }}>
      <style>{`.ex-prompt-library{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-prompt-library *{box-sizing:border-box;min-width:0}
.ex-prompt-library :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-prompt-library :is(button,select,summary){cursor:pointer}
.ex-prompt-library button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-prompt-library button:hover,.ex-prompt-library button[aria-pressed=true]{background:#8883}
.ex-prompt-library button:disabled{opacity:.4;cursor:default}
.ex-prompt-library .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-prompt-library .primary:hover{opacity:.84}
.ex-prompt-library .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-prompt-library .r+.r{margin-top:9px}
.ex-prompt-library .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-prompt-library .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-prompt-library .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-prompt-library .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-prompt-library .tabs button[aria-pressed=true],.ex-prompt-library .tabs button:hover{color:inherit;background:#8883}
.ex-prompt-library small,.ex-prompt-library .quiet{color:var(--dim);font-weight:430}
.ex-prompt-library small{font-size:11.5px}
.ex-prompt-library .push{margin-left:auto}
.ex-prompt-library .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-prompt-library hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-prompt-library progress{accent-color:var(--blue)}
.ex-prompt-library :is(h2,h3,p){margin:0}
.ex-prompt-library button svg{flex:none}
.ex-prompt-library option{background:var(--plate)}
@container(max-width:620px){.ex-prompt-library .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-prompt-library .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-prompt-library *{animation:none!important;transition:none!important}}
.ex-prompt-library .split{display:grid;grid-template-columns:32% 1fr;gap:15px}.ex-prompt-library .split input{margin:3px 0}.ex-prompt-library p{overflow-wrap:anywhere}@container(max-width:480px){.ex-prompt-library .split{grid-template-columns:1fr}}`}</style>
      <div className="box">
        <div className="split">
          <div>
            <b>Prompts</b>
            <input
              value={q}
              onChange={(e) => Q(e.target.value)}
              placeholder="Search templates…"
            />
            {templates.map(
              ([name], i) =>
                name.toLowerCase().includes(q.toLowerCase()) && (
                  <button
                    style={{ display: 'block', marginTop: 5 }}
                    key={name}
                    aria-pressed={i === at}
                    onClick={() => {
                      D('')
                      A(i)
                    }}
                  >
                    {name}
                  </button>
                ),
            )}
          </div>
          <div>
            <b>{templates[at][0]}</b>
            <br />
            <br />
            {parts.map((t, i) =>
              i % 2 ? (
                <input
                  aria-label={'Variable ' + i}
                  key={i}
                  style={{
                    width: (values[at + '-' + i] ?? t).length + 3 + 'ch',
                    background: '#4477dd44',
                    padding: 4,
                  }}
                  value={values[at + '-' + i] ?? t}
                  onChange={(e) => {
                    V({ ...values, [at + '-' + i]: e.target.value })
                    D('')
                  }}
                />
              ) : (
                t
              ),
            )}
            <hr />
            <small>PREVIEW</small>
            <p className="box">{text}</p>
          </div>
        </div>
        <hr />
        <Row>
          <small>~{Math.ceil(text.length / 4)} tokens</small>
          <button
            className="push"
            onClick={async () => {
              await navigator.clipboard.writeText(text)
              D('Copied')
            }}
          >
            {done || 'Copy'}
          </button>
          <button
            className="primary"
            onClick={() => {
              onAction?.(text)
              D('Selected')
            }}
          >
            Use prompt →
          </button>
        </Row>
      </div>
    </div>
  )
}
