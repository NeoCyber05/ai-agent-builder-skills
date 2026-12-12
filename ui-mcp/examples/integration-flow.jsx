'use client'
import React, { useState, useEffect } from 'react'
const marks = {
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'clickup-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20311%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGEobEabCc%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%237612fa%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2340ddff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGMrRN4bVF%22%20x1%3D%220%25%22%20x2%3D%22100%25%22%20y1%3D%22118.01%25%22%20y2%3D%22118.01%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fa12e3%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22gold%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGEobEabCc)%22%20d%3D%22m0%20238.388l47.24-36.553c25.098%2033.087%2051.764%2048.337%2081.444%2048.337c29.523%200%2055.435-15.07%2079.401-47.896L256%20237.947c-34.582%2047.336-77.556%2072.346-127.316%2072.346c-49.6%200-92.991-24.85-128.684-71.905%22%2F%3E%3Cpath%20fill%3D%22url(%23SVGMrRN4bVF)%22%20d%3D%22M128.534%2079.52L44.45%20152.707L5.583%20107.176L128.712%200l122.157%20107.255l-39.046%2045.372z%22%2F%3E%3C%2Fsvg%3E',
  'google-gmail-2020':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20193%22%3E%3Cpath%20fill%3D%22%234285f4%22%20d%3D%22M58.182%20192.05V93.14L27.507%2065.077L0%2049.504v125.091c0%209.658%207.825%2017.455%2017.455%2017.455z%22%2F%3E%3Cpath%20fill%3D%22%2334a853%22%20d%3D%22M197.818%20192.05h40.727c9.659%200%2017.455-7.826%2017.455-17.455V49.505l-31.156%2017.837l-27.026%2025.798z%22%2F%3E%3Cpath%20fill%3D%22%23ea4335%22%20d%3D%22m58.182%2093.14l-4.174-38.647l4.174-36.989L128%2069.868l69.818-52.364l4.669%2034.992l-4.669%2040.644L128%20145.504z%22%2F%3E%3Cpath%20fill%3D%22%23fbbc04%22%20d%3D%22M197.818%2017.504V93.14L256%2049.504V26.231c0-21.585-24.64-33.89-41.89-20.945z%22%2F%3E%3Cpath%20fill%3D%22%23c5221f%22%20d%3D%22m0%2049.504l26.759%2020.07L58.182%2093.14V17.504L41.89%205.286C24.61-7.66%200%204.646%200%2026.23z%22%2F%3E%3C%2Fsvg%3E',
  'linear-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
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
export default function IntegrationFlow({ onAction }) {
  const [beat, B] = useState(0),
    [pause, P] = useState(false)
  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => B((x) => (x + 1) % 120), 1200)
    return () => clearInterval(id)
  }, [pause])
  const list = [
    ['Slack', logo('slack-icon')],
    ['ClickUp', logo('clickup-icon')],
    ['Gmail', logo('google-gmail-2020')],
    ['Linear', logo('linear-icon')],
    ['Notion', logo('notion-icon')],
  ]
  return (
    <div
      className="ex-integration-flow"
      style={{ width: '100%', maxWidth: 630 }}
    >
      <style>{`.ex-integration-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-integration-flow *{box-sizing:border-box;min-width:0}
.ex-integration-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-integration-flow :is(button,select,summary){cursor:pointer}
.ex-integration-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-integration-flow button:hover,.ex-integration-flow button[aria-pressed=true]{background:#8883}
.ex-integration-flow button:disabled{opacity:.4;cursor:default}
.ex-integration-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-integration-flow .primary:hover{opacity:.84}
.ex-integration-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-integration-flow .r+.r{margin-top:9px}
.ex-integration-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-integration-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-integration-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-integration-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-integration-flow .tabs button[aria-pressed=true],.ex-integration-flow .tabs button:hover{color:inherit;background:#8883}
.ex-integration-flow small,.ex-integration-flow .quiet{color:var(--dim);font-weight:430}
.ex-integration-flow small{font-size:11.5px}
.ex-integration-flow .push{margin-left:auto}
.ex-integration-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-integration-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-integration-flow progress{accent-color:var(--blue)}
.ex-integration-flow :is(h2,h3,p){margin:0}
.ex-integration-flow button svg{flex:none}
.ex-integration-flow option{background:var(--plate)}
@container(max-width:620px){.ex-integration-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-integration-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-integration-flow *{animation:none!important;transition:none!important}}
.ex-integration-flow .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-integration-flow .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-integration-flow .art button{font-size:inherit}.ex-integration-flow .art small{font-size:.85em}.ex-integration-flow .art{background:radial-gradient(at 32% 20%,#bc512c,transparent 72%),linear-gradient(#9d4658,#141315)}.ex-integration-flow .art .glass{color:white;background:#171719bb;border-radius:60px}.ex-integration-flow .beam{height:2px;position:absolute;left:34%;width:22%;background:linear-gradient(90deg,transparent,white,transparent);animation:integration-flow-flow 1.3s linear infinite}.ex-integration-flow .art button{position:absolute;width:36%;height:15%;transition:top .55s,left .55s,opacity .5s;font-size:2cqw}.ex-integration-flow button small{color:#ccc}@keyframes integration-flow-flow{from{transform:translateX(-40%);opacity:0}to{transform:translateX(38%);opacity:1}}`}</style>
      <div className="art">
        <div
          className="glass"
          style={{ position: 'absolute', left: '6%', borderRadius: 60 }}
        >
          Data Analysis　✺
        </div>
        <div className="beam" />
        {list.map(([name, icon], i) => {
          const offset = ((i - (beat % 5) + 7) % 5) - 2
          return (
            <button
              className="glass"
              key={name}
              style={{
                left: 56 + offset ** 2 * 3 + '%',
                top: 43 + offset * 23 + '%',
                opacity: offset === 0 ? 1 : 0.46,
              }}
              onClick={() => {
                B(i)
                P(!pause)
              }}
            >
              {icon}
              <div>
                API Integration
                <br />
                <small>{name}</small>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
