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
export default function LiveSession({ onAction }) {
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
  const [who, W] = useState(0),
    [messages, M] = useState([
      [2, 'I drafted the copy for the three plans.'],
      [2, 'Do any caps scale on the paid tiers?'],
      [1, 'Team includes 10 seats, Pro covers one.'],
      [2, 'I will include the seat count.'],
    ]),
    [text, D] = useState('')
  return (
    <div className="ex-live-session" style={{ width: '100%', maxWidth: 945 }}>
      <style>{`.ex-live-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-live-session *{box-sizing:border-box;min-width:0}
.ex-live-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-live-session :is(button,select,summary){cursor:pointer}
.ex-live-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-live-session button:hover,.ex-live-session button[aria-pressed=true]{background:#8883}
.ex-live-session button:disabled{opacity:.4;cursor:default}
.ex-live-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-live-session .primary:hover{opacity:.84}
.ex-live-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-live-session .r+.r{margin-top:9px}
.ex-live-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-live-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-live-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-live-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-live-session .tabs button[aria-pressed=true],.ex-live-session .tabs button:hover{color:inherit;background:#8883}
.ex-live-session small,.ex-live-session .quiet{color:var(--dim);font-weight:430}
.ex-live-session small{font-size:11.5px}
.ex-live-session .push{margin-left:auto}
.ex-live-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-live-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-live-session progress{accent-color:var(--blue)}
.ex-live-session :is(h2,h3,p){margin:0}
.ex-live-session button svg{flex:none}
.ex-live-session option{background:var(--plate)}
@container(max-width:620px){.ex-live-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-live-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-live-session *{animation:none!important;transition:none!important}}
.ex-live-session .session{display:grid;grid-template-columns:1.7fr 1fr;gap:18px}@container(max-width:580px){.ex-live-session .session{grid-template-columns:auto}}`}</style>
      <div className="session">
        <div>
          <Tabs value={who} set={W} names="Everyone|Researcher|Writer" />
          <hr />
          {messages.map(
            ([n, t], i) =>
              (!who || n === who || n === 0) && (
                <div style={{ marginBottom: 15 }} key={i}>
                  <Row>
                    <Tag>✦</Tag>
                    {n ? names[n] : 'You'}
                    <small>14:0{i}</small>
                  </Row>
                  <p className="box">{t}</p>
                </div>
              ),
          )}
          <form
            className="r"
            onSubmit={(e) => {
              e.preventDefault()
              if (text.trim()) {
                M([...messages, [0, text]])
                D('')
                onAction?.(text)
              }
            }}
          >
            <input
              style={{ flex: 1 }}
              value={text}
              onChange={(e) => D(e.target.value)}
              placeholder="Message the team"
            />
            <button>Send ↑</button>
          </form>
        </div>
        <div>
          <div className="box">
            <b>Team plan</b>
            <hr />
            {steps.slice(0, 4).map((t, i) => (
              <label key={t} className="r">
                <input
                  type="checkbox"
                  checked={statuses[i] === 'Done'}
                  onChange={() =>
                    S(
                      statuses.map((s, j) =>
                        i === j ? (s === 'Done' ? 'Running' : 'Done') : s,
                      ),
                    )
                  }
                />
                {t}
              </label>
            ))}
          </div>
          <br />
          <div className="box">
            <b>Shared context</b>
            <div className="big">
              65.3k <small>of 200k tokens</small>
            </div>
            <Meter v={33} />
            <hr />
            System prompt　4.2k
            <br />
            Tools　10.5k
            <br />
            Files　19.2k
          </div>
        </div>
      </div>
    </div>
  )
}
