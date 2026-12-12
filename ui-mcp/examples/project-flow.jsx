'use client'
import React, { useState, useEffect } from 'react'
const marks = {
  'google-gmail-2020':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20193%22%3E%3Cpath%20fill%3D%22%234285f4%22%20d%3D%22M58.182%20192.05V93.14L27.507%2065.077L0%2049.504v125.091c0%209.658%207.825%2017.455%2017.455%2017.455z%22%2F%3E%3Cpath%20fill%3D%22%2334a853%22%20d%3D%22M197.818%20192.05h40.727c9.659%200%2017.455-7.826%2017.455-17.455V49.505l-31.156%2017.837l-27.026%2025.798z%22%2F%3E%3Cpath%20fill%3D%22%23ea4335%22%20d%3D%22m58.182%2093.14l-4.174-38.647l4.174-36.989L128%2069.868l69.818-52.364l4.669%2034.992l-4.669%2040.644L128%20145.504z%22%2F%3E%3Cpath%20fill%3D%22%23fbbc04%22%20d%3D%22M197.818%2017.504V93.14L256%2049.504V26.231c0-21.585-24.64-33.89-41.89-20.945z%22%2F%3E%3Cpath%20fill%3D%22%23c5221f%22%20d%3D%22m0%2049.504l26.759%2020.07L58.182%2093.14V17.504L41.89%205.286C24.61-7.66%200%204.646%200%2026.23z%22%2F%3E%3C%2Fsvg%3E',
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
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
export default function ProjectFlow({ onAction }) {
  const [beat, B] = useState(0),
    [pause, P] = useState(false)
  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => B((x) => (x + 1) % 120), 1200)
    return () => clearInterval(id)
  }, [pause])
  return (
    <div className="ex-project-flow" style={{ width: '100%', maxWidth: 630 }}>
      <style>{`.ex-project-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-project-flow *{box-sizing:border-box;min-width:0}
.ex-project-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-project-flow :is(button,select,summary){cursor:pointer}
.ex-project-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-project-flow button:hover,.ex-project-flow button[aria-pressed=true]{background:#8883}
.ex-project-flow button:disabled{opacity:.4;cursor:default}
.ex-project-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-project-flow .primary:hover{opacity:.84}
.ex-project-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-project-flow .r+.r{margin-top:9px}
.ex-project-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-project-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-project-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-project-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-project-flow .tabs button[aria-pressed=true],.ex-project-flow .tabs button:hover{color:inherit;background:#8883}
.ex-project-flow small,.ex-project-flow .quiet{color:var(--dim);font-weight:430}
.ex-project-flow small{font-size:11.5px}
.ex-project-flow .push{margin-left:auto}
.ex-project-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-project-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-project-flow progress{accent-color:var(--blue)}
.ex-project-flow :is(h2,h3,p){margin:0}
.ex-project-flow button svg{flex:none}
.ex-project-flow option{background:var(--plate)}
@container(max-width:620px){.ex-project-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-project-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-project-flow *{animation:none!important;transition:none!important}}
.ex-project-flow .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-project-flow .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-project-flow .art button{font-size:inherit}.ex-project-flow .art small{font-size:.85em}.ex-project-flow .art img{width:3cqw;height:3cqw}.ex-project-flow .art button{font-size:2cqw}`}</style>
      <div className="art">
        <svg
          viewBox="0 0 480 300"
          style={{ position: 'absolute', width: '100%' }}
        >
          <path
            d="M240 30V150H110V195 M240 150H365V195 M240 100H376"
            stroke="#7dbaff"
            fill="none"
          />
        </svg>
        {[
          'Task · Web Design',
          'Create wireframes',
          'Project manager',
          'Client notes',
        ].map((t, i) => (
          <button
            className="glass"
            key={t}
            onClick={() => {
              P(true)
              B(i)
            }}
            style={{
              position: 'absolute',
              top: [19, 61, 61, 25][i] + '%',
              left: [33, 6, 58, 72][i] + '%',
              width: i === 3 ? '25%' : '33%',
              display: 'block',
              textAlign: 'left',
              opacity: beat % 4 === i ? 1 : 0.62,
              boxShadow: beat % 4 === i ? '0 0 20px #468fff44' : 'none',
            }}
          >
            {t}
            <br />
            {i < 3 && (
              <>
                <small>Assigned to team</small>
                <Row>
                  {logo('google-gmail-2020')}
                  {logo('slack-icon')}
                  {logo('figma')}
                </Row>
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
