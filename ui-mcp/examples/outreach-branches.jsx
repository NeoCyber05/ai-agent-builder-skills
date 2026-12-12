'use client'
import React, { useState, useEffect } from 'react'
const marks = {
  'google-gmail-2020':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20193%22%3E%3Cpath%20fill%3D%22%234285f4%22%20d%3D%22M58.182%20192.05V93.14L27.507%2065.077L0%2049.504v125.091c0%209.658%207.825%2017.455%2017.455%2017.455z%22%2F%3E%3Cpath%20fill%3D%22%2334a853%22%20d%3D%22M197.818%20192.05h40.727c9.659%200%2017.455-7.826%2017.455-17.455V49.505l-31.156%2017.837l-27.026%2025.798z%22%2F%3E%3Cpath%20fill%3D%22%23ea4335%22%20d%3D%22m58.182%2093.14l-4.174-38.647l4.174-36.989L128%2069.868l69.818-52.364l4.669%2034.992l-4.669%2040.644L128%20145.504z%22%2F%3E%3Cpath%20fill%3D%22%23fbbc04%22%20d%3D%22M197.818%2017.504V93.14L256%2049.504V26.231c0-21.585-24.64-33.89-41.89-20.945z%22%2F%3E%3Cpath%20fill%3D%22%23c5221f%22%20d%3D%22m0%2049.504l26.759%2020.07L58.182%2093.14V17.504L41.89%205.286C24.61-7.66%200%204.646%200%2026.23z%22%2F%3E%3C%2Fsvg%3E',
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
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
export default function OutreachBranches({ onAction }) {
  const [beat, B] = useState(0),
    [pause, P] = useState(false)
  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => B((x) => (x + 1) % 120), 1200)
    return () => clearInterval(id)
  }, [pause])
  return (
    <div
      className="ex-outreach-branches"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{`.ex-outreach-branches{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-outreach-branches *{box-sizing:border-box;min-width:0}
.ex-outreach-branches :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-outreach-branches :is(button,select,summary){cursor:pointer}
.ex-outreach-branches button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-outreach-branches button:hover,.ex-outreach-branches button[aria-pressed=true]{background:#8883}
.ex-outreach-branches button:disabled{opacity:.4;cursor:default}
.ex-outreach-branches .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-outreach-branches .primary:hover{opacity:.84}
.ex-outreach-branches .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-outreach-branches .r+.r{margin-top:9px}
.ex-outreach-branches .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-outreach-branches .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-outreach-branches .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-outreach-branches .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-outreach-branches .tabs button[aria-pressed=true],.ex-outreach-branches .tabs button:hover{color:inherit;background:#8883}
.ex-outreach-branches small,.ex-outreach-branches .quiet{color:var(--dim);font-weight:430}
.ex-outreach-branches small{font-size:11.5px}
.ex-outreach-branches .push{margin-left:auto}
.ex-outreach-branches .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-outreach-branches hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-outreach-branches progress{accent-color:var(--blue)}
.ex-outreach-branches :is(h2,h3,p){margin:0}
.ex-outreach-branches button svg{flex:none}
.ex-outreach-branches option{background:var(--plate)}
@container(max-width:620px){.ex-outreach-branches .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-outreach-branches .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-outreach-branches *{animation:none!important;transition:none!important}}
.ex-outreach-branches .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-outreach-branches .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-outreach-branches .art button{font-size:inherit}.ex-outreach-branches .art small{font-size:.85em}.ex-outreach-branches .logos{display:flex;gap:7cqw;position:absolute;top:53%}.ex-outreach-branches .logos button{height:15cqw;width:15cqw;border-radius:4cqw;transition:.6s}.ex-outreach-branches .logos img{width:8cqw;height:8cqw}.ex-outreach-branches .logos button[aria-pressed=true]{transform:scale(1.2);box-shadow:0 2cqw 4cqw #ea89744d}@keyframes branches-pulse{from{stroke-dashoffset:25}to{stroke-dashoffset:-213}}`}</style>
      <div className="art">
        <svg
          viewBox="0 0 450 280"
          style={{ width: '100%', position: 'absolute' }}
        >
          {[-1, 0, 1].map((i, n) => (
            <g key={i}>
              {[false, true].map((lit) => (
                <path
                  key={String(lit)}
                  d={
                    'M225 45 C225 104 ' +
                    (225 + i * 108) +
                    ' 69 ' +
                    (225 + i * 108) +
                    ' 164'
                  }
                  fill="none"
                  stroke={lit ? '#f6a3bd' : '#8886'}
                  strokeDasharray={lit ? '18 220' : undefined}
                  style={
                    lit
                      ? {
                          animation:
                            'branches-pulse 2s linear ' +
                            n * 0.6 +
                            's infinite',
                        }
                      : {}
                  }
                />
              ))}
            </g>
          ))}
        </svg>
        <div className="logos">
          {[
            logo('google-gmail-2020'),
            logo('slack-icon'),
            logo('notion-icon'),
          ].map((icon, i) => (
            <button
              key={i}
              className="glass"
              aria-label={['Gmail', 'Slack', 'Notion'][i]}
              aria-pressed={beat % 3 === i}
              onClick={() => {
                B(i)
                P(!pause)
              }}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
