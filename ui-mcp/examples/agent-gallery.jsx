'use client'
import React, { useState } from 'react'
const marks = {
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
export default function AgentGallery({ onAction }) {
  const [at, A] = useState(2),
    [tab, T] = useState(2)
  const names = [
    'Support triage',
    'Pipeline watch',
    'Churn watch',
    'Growth insights',
    'Client review',
  ]
  const colors = ['#4d6c9e', '#a75984', '#c97839', '#559d87', '#9183bc']
  return (
    <div className="ex-agent-gallery" style={{ width: '100%', maxWidth: 960 }}>
      <style>{`.ex-agent-gallery{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-gallery *{box-sizing:border-box;min-width:0}
.ex-agent-gallery :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-gallery :is(button,select,summary){cursor:pointer}
.ex-agent-gallery button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-gallery button:hover,.ex-agent-gallery button[aria-pressed=true]{background:#8883}
.ex-agent-gallery button:disabled{opacity:.4;cursor:default}
.ex-agent-gallery .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-gallery .primary:hover{opacity:.84}
.ex-agent-gallery .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-gallery .r+.r{margin-top:9px}
.ex-agent-gallery .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-gallery .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-gallery .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-gallery .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-gallery .tabs button[aria-pressed=true],.ex-agent-gallery .tabs button:hover{color:inherit;background:#8883}
.ex-agent-gallery small,.ex-agent-gallery .quiet{color:var(--dim);font-weight:430}
.ex-agent-gallery small{font-size:11.5px}
.ex-agent-gallery .push{margin-left:auto}
.ex-agent-gallery .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-gallery hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-gallery progress{accent-color:var(--blue)}
.ex-agent-gallery :is(h2,h3,p){margin:0}
.ex-agent-gallery button svg{flex:none}
.ex-agent-gallery option{background:var(--plate)}
@container(max-width:620px){.ex-agent-gallery .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-gallery .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-gallery *{animation:none!important;transition:none!important}}
.ex-agent-gallery .front{animation:agent-gallery-in .4s ease}@keyframes agent-gallery-in{from{opacity:.4;transform:translateX(8px)}}`}</style>
      <center>
        <h2>Agents that run your playbook</h2>
        <p className="quiet">Give each agent its tools, context and limits.</p>
      </center>
      <br />
      <div style={{ display: 'flex', gap: '1%' }}>
        {names.map((name, i) =>
          i !== at ? (
            <button
              key={i}
              style={{
                width: '6%',
                background: 'linear-gradient(' + colors[i] + '88,#141416)',
                writingMode: 'vertical-rl',
                padding: 0,
              }}
              onClick={() => A(i)}
            >
              {name}
            </button>
          ) : (
            <div
              key={i}
              className="front"
              style={{
                flex: 1,
                padding: '4%',
                background:
                  'linear-gradient(150deg,' + colors[i] + ',#181819 70%)',
                borderRadius: 12,
              }}
            >
              <div className="box">
                <Row>
                  <span style={{ color: colors[i] }}>◼</span>
                  {name}
                  <small className="push">3m ago</small>
                </Row>
                <hr />
                <h2>{name}</h2>
                <p className="quiet">Checks activity every day</p>
                <br />
                <Grid n={4}>
                  {['Runs', 'Success', 'Time saved', 'Scheduled'].map(
                    (t, n) => (
                      <div key={t}>
                        <small>{t}</small>
                        <br />
                        {[179 + i, 90 + i + '%', i + 1 + 'h', 5 + i][n]}
                      </div>
                    ),
                  )}
                </Grid>
                <hr />
                <Tabs value={tab} set={T} names="Runs|Tools|Context|Settings" />
                <br />
                <br />
                {
                  [
                    <p>Last run · 3 minutes ago · Completed</p>,
                    <Row>
                      {logo('slack-icon')} Slack　{logo('notion-icon')} Notion
                    </Row>,
                    <textarea
                      key={i}
                      placeholder="Agent context"
                      defaultValue={'Review changes for ' + name}
                      style={{ width: '100%' }}
                    />,
                    <label>
                      <input type="checkbox" defaultChecked /> Run daily
                    </label>,
                  ][tab]
                }
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  )
}
