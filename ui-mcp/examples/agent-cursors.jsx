'use client'
import React, { useState } from 'react'
import { Grid3X3, Check } from 'lucide-react'
const marks = {
  'anthropic-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20176%22%3E%3Cpath%20fill%3D%22%23181818%22%20d%3D%22m147.487%200l70.081%20175.78H256L185.919%200zM66.183%20106.221l23.98-61.774l23.98%2061.774zM70.07%200L0%20175.78h39.18l14.33-36.914h73.308l14.328%2036.914h39.179L110.255%200z%22%2F%3E%3C%2Fsvg%3E',
  'google-gmail':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20204%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGHzDbHcwG%22%20x1%3D%22165%22%20x2%3D%22165%22%20y1%3D%2244%22%20y2%3D%22166%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%2360d673%22%2F%3E%3Cstop%20offset%3D%22.17%22%20stop-color%3D%22%2342c868%22%2F%3E%3Cstop%20offset%3D%22.39%22%20stop-color%3D%22%230ebc5f%22%2F%3E%3Cstop%20offset%3D%22.62%22%20stop-color%3D%22%2300a9bb%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%233c90ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVG41ATXboZ%22%20x1%3D%228%22%20x2%3D%22184%22%20y1%3D%2246.13%22%20y2%3D%2246.13%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%22.08%22%20stop-color%3D%22%23ff63a0%22%2F%3E%3Cstop%20offset%3D%22.3%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.65%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fc5c30%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%23feb10c%22%2F%3E%3Cstop%20offset%3D%22.91%22%20stop-color%3D%22%23fec700%22%2F%3E%3Cstop%20offset%3D%22.96%22%20stop-color%3D%22%23ffdb0f%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGHzDbHcwG)%22%20d%3D%22M146%2044h38v110c0%206.627-5.373%2012-12%2012h-20a6%206%200%200%201-6-6z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3Cpath%20fill%3D%22%23fc413d%22%20d%3D%22M55.273%2026.182H0v160c0%209.638%207.816%2017.454%2017.455%2017.454h29.09a8.727%208.727%200%200%200%208.728-8.728z%22%2F%3E%3Cpath%20fill%3D%22url(%23SVG41ATXboZ)%22%20d%3D%22M39.226%2030.456c-8.033-6.752-20.018-5.714-26.77%202.319c-6.752%208.032-5.714%2020.017%202.319%2026.77l76.078%2063.949a8%208%200%200%200%2010.295%200l76.078-63.95c8.032-6.752%209.07-18.737%202.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96%2078.18z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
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
export default function AgentCursors({ onAction }) {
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
  const [accepted, accept] = useState(false)
  const [tab, T] = useState(0)
  return (
    <div className="ex-agent-cursors" style={{ width: '100%', maxWidth: 680 }}>
      <style>{`.ex-agent-cursors{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-cursors *{box-sizing:border-box;min-width:0}
.ex-agent-cursors :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-cursors :is(button,select,summary){cursor:pointer}
.ex-agent-cursors button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-cursors button:hover,.ex-agent-cursors button[aria-pressed=true]{background:#8883}
.ex-agent-cursors button:disabled{opacity:.4;cursor:default}
.ex-agent-cursors .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-cursors .primary:hover{opacity:.84}
.ex-agent-cursors .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-cursors .r+.r{margin-top:9px}
.ex-agent-cursors .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-cursors .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-cursors .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-cursors .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-cursors .tabs button[aria-pressed=true],.ex-agent-cursors .tabs button:hover{color:inherit;background:#8883}
.ex-agent-cursors small,.ex-agent-cursors .quiet{color:var(--dim);font-weight:430}
.ex-agent-cursors small{font-size:11.5px}
.ex-agent-cursors .push{margin-left:auto}
.ex-agent-cursors .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-cursors hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-cursors progress{accent-color:var(--blue)}
.ex-agent-cursors :is(h2,h3,p){margin:0}
.ex-agent-cursors button svg{flex:none}
.ex-agent-cursors option{background:var(--plate)}
@container(max-width:620px){.ex-agent-cursors .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-cursors .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-cursors *{animation:none!important;transition:none!important}}
.ex-agent-cursors .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-cursors .line+.line{border-top:1px solid var(--line)}.ex-agent-cursors button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-cursors .strip{overflow:auto}.ex-agent-cursors .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-cursors article{padding:20px 12px 0 28px}.ex-agent-cursors article>*{margin-bottom:16px;position:relative}.ex-agent-cursors i{position:absolute;left:-27px;background:white;padding:3px;border-radius:50%;display:flex;animation:agent-cursors-cursor 4s ease infinite alternate}.ex-agent-cursors pre{padding:15px;background:#8881}.ex-agent-cursors mark{background:#8884;color:inherit;border-right:2px solid}@keyframes agent-cursors-cursor{to{transform:translateY(23px)}}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Product / Launches</b>
          <span className="push" />
          <small>{accepted ? 0 : 2} suggestions</small>
          <button className="primary" onClick={() => accept(!accepted)}>
            {accepted ? 'Undo' : 'Accept all'}
          </button>
        </Row>
        <hr />
        <Tabs names="Doc|Table" value={tab} set={T} />
        {tab ? (
          <>
            {['Headline · plan', 'Rollout · Nov 16'].map((s) => (
              <div className="line" key={s}>
                <Check size={15} />
                {s}
                <small className="push">
                  {accepted ? 'Approved' : 'Pending'}
                </small>
              </div>
            ))}
          </>
        ) : (
          <article>
            <h2>
              Pulse 2.0 – launch {!accepted && <s>brief</s>} <mark>plan</mark>
            </h2>
            <p>
              <i>{logo('anthropic-icon')}</i>Teams lose 38% of their week to
              status updates. Pulse turns that work into a short daily brief, so
              nobody has to be the one.
            </p>
            <Grid>
              <div
                style={{
                  borderRadius: 8,
                  background: 'linear-gradient(120deg,#7773,#aaa4)',
                }}
              />
              <p>
                The brief itself is one calm screen a team lead reads on Monday
                morning. Short, current and written from the work.
              </p>
            </Grid>
            <h3>Rollout</h3>
            <pre>
              <i>{logo('google-gmail')}</i>const rollout = &#123;
              <br /> waitlist: "Nov 2",
              <br /> everyone: {!accepted && <s>Nov 30</s>} <mark>Nov 16</mark>
              <br />
              &#125;
            </pre>
          </article>
        )}
      </div>
    </div>
  )
}
