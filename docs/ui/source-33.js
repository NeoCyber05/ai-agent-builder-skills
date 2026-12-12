System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
      <style>{\`.ex-agent-gallery{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-gallery .front{animation:agent-gallery-in .4s ease}@keyframes agent-gallery-in{from{opacity:.4;transform:translateX(8px)}}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function AgentOverview({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  const [expanded, E] = useState(-1)
  const names = [
    'Tool calls',
    'Time this week',
    'Tokens per run',
    'Response time',
    'Customer migration',
    'Next run',
  ]
  return (
    <div className="ex-agent-overview" style={{ width: '100%', maxWidth: 970 }}>
      <style>{\`.ex-agent-overview{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-overview *{box-sizing:border-box;min-width:0}
.ex-agent-overview :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-overview :is(button,select,summary){cursor:pointer}
.ex-agent-overview button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-overview button:hover,.ex-agent-overview button[aria-pressed=true]{background:#8883}
.ex-agent-overview button:disabled{opacity:.4;cursor:default}
.ex-agent-overview .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-overview .primary:hover{opacity:.84}
.ex-agent-overview .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-overview .r+.r{margin-top:9px}
.ex-agent-overview .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-overview .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-overview .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-overview .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-overview .tabs button[aria-pressed=true],.ex-agent-overview .tabs button:hover{color:inherit;background:#8883}
.ex-agent-overview small,.ex-agent-overview .quiet{color:var(--dim);font-weight:430}
.ex-agent-overview small{font-size:11.5px}
.ex-agent-overview .push{margin-left:auto}
.ex-agent-overview .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-overview hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-overview progress{accent-color:var(--blue)}
.ex-agent-overview :is(h2,h3,p){margin:0}
.ex-agent-overview button svg{flex:none}
.ex-agent-overview option{background:var(--plate)}
@container(max-width:620px){.ex-agent-overview .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-overview .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-overview *{animation:none!important;transition:none!important}}
\`}</style>
      <Grid n={expanded < 0 ? 2 : 1}>
        {names.map(
          (name, i) =>
            (expanded < 0 || expanded === i) && (
              <div className="box" key={name}>
                <Row>
                  <Tag>✦</Tag>
                  <b>{name}</b>
                  <button
                    className="push"
                    onClick={() => E(i === expanded ? -1 : i)}
                  >
                    {expanded === i ? 'Back' : 'Open →'}
                  </button>
                </Row>
                <hr />
                <div className="big">
                  {
                    [
                      '1,818 calls',
                      '46h 00m',
                      '166k avg',
                      '0.7 – 1.7s',
                      'Postgres → Supabase',
                      '10:30 AM',
                    ][i]
                  }
                </div>
                {i === 0 ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(20,1fr)',
                      gap: 6,
                    }}
                  >
                    {Array.from({ length: 80 }, (_, n) => (
                      <div
                        key={n}
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 20,
                          background: ['#ff9452', '#409aff', '#666', '#9160dc'][
                            Math.floor(Math.sin(n) * 98 + 100) % 4
                          ],
                        }}
                      />
                    ))}
                  </div>
                ) : i === 1 ? (
                  <div style={{ display: 'flex', gap: 2 }}>
                    {Array.from({ length: 46 }, (_, j) => (
                      <span
                        key={j}
                        style={{
                          flex: 1,
                          height: 24,
                          background: [
                            '#459afd',
                            '#b489ef',
                            '#eb82b4',
                            '#eebb68',
                          ][Math.floor(j / 14)],
                        }}
                      />
                    ))}
                  </div>
                ) : i < 4 ? (
                  <Spark
                    values={line(i, 25)}
                    bars
                    color={i === 2 ? '#48be81' : '#34779d'}
                  />
                ) : (
                  <>
                    <small>
                      {i === 4
                        ? 'Transfer · 58%'
                        : 'Next scheduled run · in 12 min'}
                    </small>
                    <Meter v={i === 4 ? 58 : 34} />
                  </>
                )}
                {expanded === i && (
                  <>
                    <hr />
                    <Plot series={[line(i, 20)]} unit="" />
                  </>
                )}
              </div>
            ),
        )}
      </Grid>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Plus,
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function SettingsMembersScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function meter(value, i = 0) {
    return (
      <div className="rail">
        <span
          style={{ width: value + '%', background: colors[i % colors.length] }}
        />
      </div>
    )
  }
  function tabs(labels, key = 'tab') {
    return (
      <div className="row wrap" style={{ gap: 2 }}>
        {labels.split('|').map((x, i) => (
          <button
            key={x}
            aria-pressed={(state[key] || 0) === i}
            className={(state[key] || 0) === i ? 'active' : 'ghost'}
            onClick={() => put(key, i)}
          >
            {x}
          </button>
        ))}
      </div>
    )
  }
  function search(label = 'Search…') {
    return (
      <input
        type="search"
        style={{ width: 175 }}
        placeholder={label}
        aria-label={label}
        value={state.query || ''}
        onChange={(e) => put('query', e.target.value)}
      />
    )
  }
  function stats(labels) {
    return (
      <div className="grid" style={{ '--unit': '110px' }}>
        {labels.split('|').map((item, i) => {
          let [k, v, d] = item.split(':')
          return (
            <div className="box" key={k}>
              <small>{k}</small>
              <div className="row wrap">
                <h2>{v}</h2>
                <small
                  style={{
                    color: d?.startsWith('-') ? 'var(--red)' : 'var(--green)',
                  }}
                >
                  {d}
                </small>
              </div>
            </div>
          )
        })}
      </div>
    )
  }
  function choose(key, options) {
    return (
      <select
        aria-label={key}
        value={state[key] ?? options.split('|')[0]}
        onChange={(e) => put(key, e.target.value)}
      >
        {options.split('|').map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Alex Morgan|Jonas Weber|Maria Klein|Lea Braun|Tom Fischer|Sam Miller'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-settings-members">
      <style>{\`.workspace-settings-members{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-settings-members{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Members') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Members' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="center stack">
            <h1>Members & teams</h1>
            <small>Invite people and decide what they can access.</small>
            {tabs('Members|Teams')}
            {stats(
              'Members:' +
                data.length +
                '|Seats:' +
                data.length +
                ' of 10|Admins:2',
            )}
            <div className="bar">
              {search('Search name or email')}
              <button className="primary" onClick={() => put('dialog', true)}>
                <Plus size={13} />
                Invite members
              </button>
              {state.dialog && (
                <div className="pop">
                  <form
                    className="box stack"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (state.name?.trim())
                        setState((s) => ({
                          ...s,
                          added: [...(s.added || []), s.name.trim()],
                          selected: data.length,
                          dialog: false,
                          name: '',
                          query: '',
                          tab: 0,
                        }))
                    }}
                  >
                    <h2>Invite members</h2>
                    <input
                      autoFocus
                      aria-label="Name"
                      placeholder="Name"
                      required
                      value={state.name || ''}
                      onChange={(e) => put('name', e.target.value)}
                    />
                    <div className="between">
                      <button
                        type="button"
                        onClick={() => put('dialog', false)}
                      >
                        Cancel
                      </button>
                      <button className="primary">Create</button>
                    </div>
                  </form>
                </div>
              )}
            </div>
            <div className="list">
              {(tab ? ['Engineering', 'Design', 'Operations'] : data).map(
                (x, j) =>
                  matches(x) && (
                    <div className="item" key={j}>
                      {mark(x, j)}
                      <span className="fill">
                        {x}
                        <small>
                          {tab
                            ? j + 2 + ' members'
                            : x.split(' ')[0].toLowerCase() + '@acme.com'}
                        </small>
                      </span>
                      {choose(
                        x,
                        j < 2 ? 'Admin|Member|Viewer' : 'Member|Viewer|Admin',
                      )}
                      {choose(x + 'plan', 'Business|Pro|Free')}
                      <div className="fill hide-small">
                        {meter(66 - j * 7, j)}
                      </div>
                    </div>
                  ),
              )}
            </div>
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Settings ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Members</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function SettingsPreferencesScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function toggle(key, initial = false) {
    let on = state[key] ?? initial
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={key}
        className="toggle"
        onClick={() => put(key, !on)}
      />
    )
  }
  function choose(key, options) {
    return (
      <select
        aria-label={key}
        value={state[key] ?? options.split('|')[0]}
        onChange={(e) => put(key, e.target.value)}
      >
        {options.split('|').map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())

  return (
    <div className="workspace-settings-preferences">
      <style>{\`.workspace-settings-preferences{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-settings-preferences{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Preferences') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Preferences' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="center" style={{ maxWidth: 570 }}>
            <h1>Preferences</h1>
            <small>Manage your personal preferences.</small>
            <h3>Models</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Default model<small></small>
                </div>
                {choose('Default model', 'Claude Sonnet 5.5|Auto|GPT-6')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Image model<small></small>
                </div>
                {choose('Image model', 'GPT Image 2|Auto')}
              </div>
            </div>
            <h3></h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Language<small></small>
                </div>
                {choose('Language', 'English|German|Vietnamese')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Appearance<small></small>
                </div>
                {choose('Appearance', 'System|Light|Dark')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Find app actions on its own<small></small>
                </div>
                {toggle('Find app actions on its own', false)}
              </div>
            </div>
            <h3>Chat tools</h3>
            <div className="grid">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Web search<small></small>
                </div>
                {toggle('Web search', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Image generation<small></small>
                </div>
                {toggle('Image generation', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Memory<small></small>
                </div>
                {toggle('Memory', false)}
              </div>
            </div>
            <h3>Custom instructions</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <textarea
                  style={{ width: '100%' }}
                  placeholder="What should your assistant know?"
                  rows={5}
                  value={state['What should your assistant know?'] || ''}
                  onChange={(e) =>
                    put('What should your assistant know?', e.target.value)
                  }
                />
              </div>
            </div>
            <h3>Memories</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Forget saved details<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Forget saved details')}
                >
                  {state['Forget saved details']
                    ? 'Done'
                    : 'Forget saved details'}
                </button>
              </div>
            </div>
            {state.confirm && (
              <div className="pop">
                <div className="box stack">
                  <h2>{state.confirm}?</h2>
                  <p>This change applies to the local preview.</p>
                  {state.confirm === 'Delete workspace' && (
                    <input
                      placeholder="Type the workspace name"
                      onChange={(e) => put('verify', e.target.value)}
                    />
                  )}
                  <div className="between">
                    <button onClick={() => put('confirm', null)}>Cancel</button>
                    <button
                      disabled={
                        state.confirm === 'Delete workspace' &&
                        state.verify !== (state['Workspace name'] ?? 'Acme')
                      }
                      onClick={() => {
                        put(state.confirm, true)
                        put('confirm', null)
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Settings ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>
                Return to Preferences
              </button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function SettingsPrivacyScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function toggle(key, initial = false) {
    let on = state[key] ?? initial
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={key}
        className="toggle"
        onClick={() => put(key, !on)}
      />
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())

  return (
    <div className="workspace-settings-privacy">
      <style>{\`.workspace-settings-privacy{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-settings-privacy{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Privacy') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Privacy' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="center" style={{ maxWidth: 570 }}>
            <h1>Privacy</h1>
            <small>Decide what you share and where you’re signed in.</small>
            <h3>Data and cookies</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Ad measurement<small></small>
                </div>
                {toggle('Ad measurement', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Product analytics<small></small>
                </div>
                {toggle('Product analytics', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Improve models with my chats<small></small>
                </div>
                {toggle('Improve models with my chats', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Cookies on this browser<small></small>
                </div>
                {toggle('Cookies on this browser', true)}
              </div>
            </div>
            <h3>Emails</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Product updates<small></small>
                </div>
                {toggle('Product updates', true)}
              </div>
            </div>
            <h3>Active sessions</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Chrome on macOS · This device<small></small>
                </div>
                {toggle('Chrome on macOS · This device', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Safari on iPhone<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Safari on iPhone')}
                >
                  {state['Safari on iPhone'] ? 'Done' : 'Sign out'}
                </button>
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Desktop app on Windows<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Desktop app on Windows')}
                >
                  {state['Desktop app on Windows'] ? 'Done' : 'Sign out'}
                </button>
              </div>
            </div>
            <h3>Shared chats</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Share via public links<small></small>
                </div>
                {toggle('Share via public links', false)}
              </div>
            </div>
            <h3>Danger zone</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Export chats<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Export chats')}
                >
                  {state['Export chats'] ? 'Done' : 'Export chats'}
                </button>
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Delete all chats<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Delete all chats')}
                >
                  {state['Delete all chats'] ? 'Done' : 'Delete all chats'}
                </button>
              </div>
            </div>
            {state.confirm && (
              <div className="pop">
                <div className="box stack">
                  <h2>{state.confirm}?</h2>
                  <p>This change applies to the local preview.</p>
                  {state.confirm === 'Delete workspace' && (
                    <input
                      placeholder="Type the workspace name"
                      onChange={(e) => put('verify', e.target.value)}
                    />
                  )}
                  <div className="between">
                    <button onClick={() => put('confirm', null)}>Cancel</button>
                    <button
                      disabled={
                        state.confirm === 'Delete workspace' &&
                        state.verify !== (state['Workspace name'] ?? 'Acme')
                      }
                      onClick={() => {
                        put(state.confirm, true)
                        put('confirm', null)
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Settings ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Privacy</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function SettingsProfileScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function choose(key, options) {
    return (
      <select
        aria-label={key}
        value={state[key] ?? options.split('|')[0]}
        onChange={(e) => put(key, e.target.value)}
      >
        {options.split('|').map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())

  return (
    <div className="workspace-settings-profile">
      <style>{\`.workspace-settings-profile{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-settings-profile{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Profile') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Profile' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="center" style={{ maxWidth: 570 }}>
            <h1>Profile</h1>
            <small>Manage your personal details.</small>
            <h3></h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Profile picture<small></small>
                </div>
                <label className="row">
                  {state.photo ? (
                    <img
                      width="32"
                      height="32"
                      alt="Workspace avatar"
                      src={state.photo}
                    />
                  ) : (
                    mark('AM')
                  )}
                  <span className="tag">Upload</span>
                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        const reader = new FileReader()
                        reader.onload = () => put('photo', reader.result)
                        reader.readAsDataURL(e.target.files[0])
                      }
                    }}
                  />
                </label>
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  First name<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="First name"
                  value={state['First name'] ?? 'Alex'}
                  onChange={(e) => put('First name', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Last name<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Last name"
                  value={state['Last name'] ?? 'Morgan'}
                  onChange={(e) => put('Last name', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Role<small>Help us tailor the assistant to your work</small>
                </div>
                {choose('Role', 'Choose your role|Designer|Engineer|Manager')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Email<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Email"
                  value={state['Email'] ?? 'alex@acme.com'}
                  onChange={(e) => put('Email', e.target.value)}
                />
              </div>
            </div>
            <h3>Time preferences</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Timezone<small></small>
                </div>
                {choose(
                  'Timezone',
                  'Europe/Vienna|Asia/Saigon|America/New_York',
                )}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Start week on<small></small>
                </div>
                {choose('Start week on', 'Monday|Sunday')}
              </div>
            </div>
            <h3>Personal context</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <textarea
                  style={{ width: '100%' }}
                  placeholder="Describe what you do and how you work…"
                  rows={5}
                  value={state['Describe what you do and how you work…'] || ''}
                  onChange={(e) =>
                    put(
                      'Describe what you do and how you work…',
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>
            <h3>Password</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Current password<small></small>
                </div>
                <input
                  type="password"
                  style={{ width: '45%' }}
                  aria-label="Current password"
                  value={state['Current password'] ?? ''}
                  onChange={(e) => put('Current password', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  New password<small></small>
                </div>
                <input
                  type="password"
                  style={{ width: '45%' }}
                  aria-label="New password"
                  value={state['New password'] ?? ''}
                  onChange={(e) => put('New password', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Change password<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Change password')}
                >
                  {state['Change password'] ? 'Done' : 'Change password'}
                </button>
              </div>
            </div>
            {state.confirm && (
              <div className="pop">
                <div className="box stack">
                  <h2>{state.confirm}?</h2>
                  <p>This change applies to the local preview.</p>
                  {state.confirm === 'Delete workspace' && (
                    <input
                      placeholder="Type the workspace name"
                      onChange={(e) => put('verify', e.target.value)}
                    />
                  )}
                  <div className="between">
                    <button onClick={() => put('confirm', null)}>Cancel</button>
                    <button
                      disabled={
                        state.confirm === 'Delete workspace' &&
                        state.verify !== (state['Workspace name'] ?? 'Acme')
                      }
                      onClick={() => {
                        put(state.confirm, true)
                        put('confirm', null)
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Settings ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Profile</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function SettingsSecurityScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function toggle(key, initial = false) {
    let on = state[key] ?? initial
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={key}
        className="toggle"
        onClick={() => put(key, !on)}
      />
    )
  }
  function choose(key, options) {
    return (
      <select
        aria-label={key}
        value={state[key] ?? options.split('|')[0]}
        onChange={(e) => put(key, e.target.value)}
      >
        {options.split('|').map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())

  return (
    <div className="workspace-settings-security">
      <style>{\`.workspace-settings-security{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-settings-security{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Security') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Security' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="center" style={{ maxWidth: 570 }}>
            <h1>Security</h1>
            <small>Decide who can sign in to your workspace.</small>
            <h3>Email domains</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  acme.com<small></small>
                </div>
                {toggle('acme.com', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  acme.io<small></small>
                </div>
                {toggle('acme.io', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Add domain<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Add domain"
                  value={state['Add domain'] ?? ''}
                  onChange={(e) => put('Add domain', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Join by domain<small></small>
                </div>
                {toggle('Join by domain', true)}
              </div>
            </div>
            <h3>Sign-in</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Require single sign-on (SAML)<small></small>
                </div>
                {toggle('Require single sign-on (SAML)', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Two-step verification
                  <small>Use an authenticator app to verify sign-ins</small>
                </div>
                {toggle('Two-step verification', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Session length<small></small>
                </div>
                {choose('Session length', '20 days|7 days|24 hours')}
              </div>
            </div>
            <h3>Identity provider</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Audience URI<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Audience URI"
                  value={state['Audience URI'] ?? 'https://example.org/saml'}
                  onChange={(e) => put('Audience URI', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  ACS URL<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="ACS URL"
                  value={state['ACS URL'] ?? 'https://example.org/acs'}
                  onChange={(e) => put('ACS URL', e.target.value)}
                />
              </div>
            </div>
            <h3>IP allowlist</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Restrict sign-in by IP<small></small>
                </div>
                {toggle('Restrict sign-in by IP', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Allowed ranges<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Allowed ranges"
                  value={state['Allowed ranges'] ?? ''}
                  onChange={(e) => put('Allowed ranges', e.target.value)}
                />
              </div>
            </div>
            <h3>Danger zone</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Sign everyone out<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Sign everyone out')}
                >
                  {state['Sign everyone out'] ? 'Done' : 'Sign everyone out'}
                </button>
              </div>
            </div>
            {state.confirm && (
              <div className="pop">
                <div className="box stack">
                  <h2>{state.confirm}?</h2>
                  <p>This change applies to the local preview.</p>
                  {state.confirm === 'Delete workspace' && (
                    <input
                      placeholder="Type the workspace name"
                      onChange={(e) => put('verify', e.target.value)}
                    />
                  )}
                  <div className="between">
                    <button onClick={() => put('confirm', null)}>Cancel</button>
                    <button
                      disabled={
                        state.confirm === 'Delete workspace' &&
                        state.verify !== (state['Workspace name'] ?? 'Acme')
                      }
                      onClick={() => {
                        put(state.confirm, true)
                        put('confirm', null)
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Settings ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Security</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("w",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Plus,
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function WorkflowBuilderScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function pill(text, i = 0) {
    return (
      <span className="tag" style={{ color: colors[i % colors.length] }}>
        {text}
      </span>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'New signup|Document upload|Classify customer|Enrich company|Branch|Notify team|Create record'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-workflow-builder">
      <style>{\`.workspace-workflow-builder{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-workflow-builder{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Workflow Builder') === x ? 'active' : 'ghost'
                  }
                  onClick={() =>
                    put('nav', x === 'Workflow Builder' ? null : x)
                  }
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body dots stack">
          <div className="between">
            <b>Customer onboarding</b>
            <div className="row">
              <button
                aria-label="Zoom out"
                onClick={() =>
                  put('zoom', Math.max(65, (state.zoom || 100) - 10))
                }
              >
                −
              </button>
              <button
                aria-label="Zoom in"
                onClick={() =>
                  put('zoom', Math.min(120, (state.zoom || 100) + 10))
                }
              >
                +
              </button>
              <button
                className="primary"
                onClick={() => {
                  put('running', true)
                  put('done', false)
                  setTimeout(() => {
                    put('running', false)
                    put('done', true)
                  }, 1800)
                }}
                disabled={state.running}
              >
                {state.running ? 'Running…' : 'Run'}
              </button>
            </div>
          </div>
          <div
            style={{
              margin: 'auto',
              width: '95%',
              padding: '30px 0',
              transform: 'scale(' + (state.zoom || 100) / 100 + ')',
            }}
          >
            <button
              className="box stack"
              style={{ margin: '0 auto' }}
              onClick={() => put('selected', 0)}
            >
              <b>{data[0]}</b>
              {pill(
                state.running ? 'Running' : state.done ? 'Completed' : 'Ready',
                state.done ? 2 : 0,
              )}
            </button>
            <div
              style={{
                width: '50%',
                height: 27,
                borderRight: '1px solid var(--line)',
              }}
            />
            <div
              className="grid"
              style={{
                '--unit': '190px',
                borderTop: '1px solid var(--line)',
                paddingTop: 13,
              }}
            >
              {data.slice(1).map((x, j) => (
                <button
                  className="box stack"
                  key={j}
                  style={{
                    alignItems: 'start',
                    border:
                      '1px solid ' +
                      (selected === j + 1 ? 'var(--blue)' : 'var(--line)'),
                  }}
                  onClick={() => put('selected', j + 1)}
                >
                  <div className="row">
                    {mark(x, j)}
                    <b>{x}</b>
                  </div>
                  <small>
                    {state[x] ||
                      [
                        'Read source data',
                        'Check the input',
                        'Prepare a summary',
                        'Review results',
                      ][j % 4]}
                  </small>
                  {pill(
                    state.done
                      ? 'Done'
                      : state.running
                        ? 'Running'
                        : j === 0
                          ? 'Needs you'
                          : 'Queued',
                    state.done ? 2 : j === 0 ? 3 : 0,
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="box stack">
            <div className="between">
              <b>{current}</b>
              {pill(state.done ? 'Completed' : 'Trace', 2)}
            </div>
            <div className="row">
              <input
                className="fill"
                placeholder="Step instructions"
                value={state[current] || ''}
                onChange={(e) => put(current, e.target.value)}
              />
              <button onClick={() => put('fixed' + current, true)}>
                {state['fixed' + current] ? 'Approved' : 'Approve'}
              </button>
            </div>
          </div>
        </section>
        <aside className="details stack">
          <b>Nodes</b>
          {[
            'New signup',
            'Document upload',
            'Schedule',
            'Webhook',
            'AI agent',
            'HTTP request',
            'Calculator',
            'File parser',
            'Branch',
            'Merge',
            'Wait',
            'Loop',
            'Database',
            'Notification',
            'Send email',
          ].map((x) => (
            <button
              key={x}
              className="item"
              style={{ paddingBlock: 5 }}
              onClick={() => put('added', [...(state.added || []), x])}
            >
              <Plus size={12} />
              {x}
            </button>
          ))}
        </aside>
        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Northwind ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>
                Return to Workflow Builder
              </button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
