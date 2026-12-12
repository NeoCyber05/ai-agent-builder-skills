System.register([],(function(e,r){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  Plus,\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsMembersScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function mark(name, i = 0) {\r
    const c = colors[i % colors.length]\r
    return (\r
      <span\r
        aria-hidden\r
        className="mark"\r
        style={{ color: c, background: c + '21' }}\r
      >\r
        {name.slice(0, 1).toUpperCase()}\r
      </span>\r
    )\r
  }\r
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function tabs(labels, key = 'tab') {\r
    return (\r
      <div className="row wrap" style={{ gap: 2 }}>\r
        {labels.split('|').map((x, i) => (\r
          <button\r
            key={x}\r
            aria-pressed={(state[key] || 0) === i}\r
            className={(state[key] || 0) === i ? 'active' : 'ghost'}\r
            onClick={() => put(key, i)}\r
          >\r
            {x}\r
          </button>\r
        ))}\r
      </div>\r
    )\r
  }\r
  function search(label = 'Search…') {\r
    return (\r
      <input\r
        type="search"\r
        style={{ width: 175 }}\r
        placeholder={label}\r
        aria-label={label}\r
        value={state.query || ''}\r
        onChange={(e) => put('query', e.target.value)}\r
      />\r
    )\r
  }\r
  function stats(labels) {\r
    return (\r
      <div className="grid" style={{ '--unit': '110px' }}>\r
        {labels.split('|').map((item, i) => {\r
          let [k, v, d] = item.split(':')\r
          return (\r
            <div className="box" key={k}>\r
              <small>{k}</small>\r
              <div className="row wrap">\r
                <h2>{v}</h2>\r
                <small\r
                  style={{\r
                    color: d?.startsWith('-') ? 'var(--red)' : 'var(--green)',\r
                  }}\r
                >\r
                  {d}\r
                </small>\r
              </div>\r
            </div>\r
          )\r
        })}\r
      </div>\r
    )\r
  }\r
  function choose(key, options) {\r
    return (\r
      <select\r
        aria-label={key}\r
        value={state[key] ?? options.split('|')[0]}\r
        onChange={(e) => put(key, e.target.value)}\r
      >\r
        {options.split('|').map((o) => (\r
          <option key={o}>{o}</option>\r
        ))}\r
      </select>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Alex Morgan|Jonas Weber|Maria Klein|Lea Braun|Tom Fischer|Sam Miller'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-settings-members">\r
      <style>{\`.workspace-settings-members{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-members{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Members') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Members' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center stack">\r
            <h1>Members & teams</h1>\r
            <small>Invite people and decide what they can access.</small>\r
            {tabs('Members|Teams')}\r
            {stats(\r
              'Members:' +\r
                data.length +\r
                '|Seats:' +\r
                data.length +\r
                ' of 10|Admins:2',\r
            )}\r
            <div className="bar">\r
              {search('Search name or email')}\r
              <button className="primary" onClick={() => put('dialog', true)}>\r
                <Plus size={13} />\r
                Invite members\r
              </button>\r
              {state.dialog && (\r
                <div className="pop">\r
                  <form\r
                    className="box stack"\r
                    onSubmit={(e) => {\r
                      e.preventDefault()\r
                      if (state.name?.trim())\r
                        setState((s) => ({\r
                          ...s,\r
                          added: [...(s.added || []), s.name.trim()],\r
                          selected: data.length,\r
                          dialog: false,\r
                          name: '',\r
                          query: '',\r
                          tab: 0,\r
                        }))\r
                    }}\r
                  >\r
                    <h2>Invite members</h2>\r
                    <input\r
                      autoFocus\r
                      aria-label="Name"\r
                      placeholder="Name"\r
                      required\r
                      value={state.name || ''}\r
                      onChange={(e) => put('name', e.target.value)}\r
                    />\r
                    <div className="between">\r
                      <button\r
                        type="button"\r
                        onClick={() => put('dialog', false)}\r
                      >\r
                        Cancel\r
                      </button>\r
                      <button className="primary">Create</button>\r
                    </div>\r
                  </form>\r
                </div>\r
              )}\r
            </div>\r
            <div className="list">\r
              {(tab ? ['Engineering', 'Design', 'Operations'] : data).map(\r
                (x, j) =>\r
                  matches(x) && (\r
                    <div className="item" key={j}>\r
                      {mark(x, j)}\r
                      <span className="fill">\r
                        {x}\r
                        <small>\r
                          {tab\r
                            ? j + 2 + ' members'\r
                            : x.split(' ')[0].toLowerCase() + '@acme.com'}\r
                        </small>\r
                      </span>\r
                      {choose(\r
                        x,\r
                        j < 2 ? 'Admin|Member|Viewer' : 'Member|Viewer|Admin',\r
                      )}\r
                      {choose(x + 'plan', 'Business|Pro|Free')}\r
                      <div className="fill hide-small">\r
                        {meter(66 - j * 7, j)}\r
                      </div>\r
                    </div>\r
                  ),\r
              )}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Members</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsPreferencesScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function choose(key, options) {\r
    return (\r
      <select\r
        aria-label={key}\r
        value={state[key] ?? options.split('|')[0]}\r
        onChange={(e) => put(key, e.target.value)}\r
      >\r
        {options.split('|').map((o) => (\r
          <option key={o}>{o}</option>\r
        ))}\r
      </select>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-preferences">\r
      <style>{\`.workspace-settings-preferences{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-preferences{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Preferences') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Preferences' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>Preferences</h1>\r
            <small>Manage your personal preferences.</small>\r
            <h3>Models</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Default model<small></small>\r
                </div>\r
                {choose('Default model', 'Claude Sonnet 5.5|Auto|GPT-6')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Image model<small></small>\r
                </div>\r
                {choose('Image model', 'GPT Image 2|Auto')}\r
              </div>\r
            </div>\r
            <h3></h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Language<small></small>\r
                </div>\r
                {choose('Language', 'English|German|Vietnamese')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Appearance<small></small>\r
                </div>\r
                {choose('Appearance', 'System|Light|Dark')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Find app actions on its own<small></small>\r
                </div>\r
                {toggle('Find app actions on its own', false)}\r
              </div>\r
            </div>\r
            <h3>Chat tools</h3>\r
            <div className="grid">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Web search<small></small>\r
                </div>\r
                {toggle('Web search', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Image generation<small></small>\r
                </div>\r
                {toggle('Image generation', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Memory<small></small>\r
                </div>\r
                {toggle('Memory', false)}\r
              </div>\r
            </div>\r
            <h3>Custom instructions</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <textarea\r
                  style={{ width: '100%' }}\r
                  placeholder="What should your assistant know?"\r
                  rows={5}\r
                  value={state['What should your assistant know?'] || ''}\r
                  onChange={(e) =>\r
                    put('What should your assistant know?', e.target.value)\r
                  }\r
                />\r
              </div>\r
            </div>\r
            <h3>Memories</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Forget saved details<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Forget saved details')}\r
                >\r
                  {state['Forget saved details']\r
                    ? 'Done'\r
                    : 'Forget saved details'}\r
                </button>\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>\r
                Return to Preferences\r
              </button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsPrivacyScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-privacy">\r
      <style>{\`.workspace-settings-privacy{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-privacy{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Privacy') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Privacy' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>Privacy</h1>\r
            <small>Decide what you share and where you’re signed in.</small>\r
            <h3>Data and cookies</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Ad measurement<small></small>\r
                </div>\r
                {toggle('Ad measurement', false)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Product analytics<small></small>\r
                </div>\r
                {toggle('Product analytics', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Improve models with my chats<small></small>\r
                </div>\r
                {toggle('Improve models with my chats', false)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Cookies on this browser<small></small>\r
                </div>\r
                {toggle('Cookies on this browser', true)}\r
              </div>\r
            </div>\r
            <h3>Emails</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Product updates<small></small>\r
                </div>\r
                {toggle('Product updates', true)}\r
              </div>\r
            </div>\r
            <h3>Active sessions</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Chrome on macOS · This device<small></small>\r
                </div>\r
                {toggle('Chrome on macOS · This device', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Safari on iPhone<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Safari on iPhone')}\r
                >\r
                  {state['Safari on iPhone'] ? 'Done' : 'Sign out'}\r
                </button>\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Desktop app on Windows<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Desktop app on Windows')}\r
                >\r
                  {state['Desktop app on Windows'] ? 'Done' : 'Sign out'}\r
                </button>\r
              </div>\r
            </div>\r
            <h3>Shared chats</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Share via public links<small></small>\r
                </div>\r
                {toggle('Share via public links', false)}\r
              </div>\r
            </div>\r
            <h3>Danger zone</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Export chats<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Export chats')}\r
                >\r
                  {state['Export chats'] ? 'Done' : 'Export chats'}\r
                </button>\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Delete all chats<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Delete all chats')}\r
                >\r
                  {state['Delete all chats'] ? 'Done' : 'Delete all chats'}\r
                </button>\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Privacy</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsProfileScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function mark(name, i = 0) {\r
    const c = colors[i % colors.length]\r
    return (\r
      <span\r
        aria-hidden\r
        className="mark"\r
        style={{ color: c, background: c + '21' }}\r
      >\r
        {name.slice(0, 1).toUpperCase()}\r
      </span>\r
    )\r
  }\r
  function choose(key, options) {\r
    return (\r
      <select\r
        aria-label={key}\r
        value={state[key] ?? options.split('|')[0]}\r
        onChange={(e) => put(key, e.target.value)}\r
      >\r
        {options.split('|').map((o) => (\r
          <option key={o}>{o}</option>\r
        ))}\r
      </select>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-profile">\r
      <style>{\`.workspace-settings-profile{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-profile{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Profile') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Profile' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>Profile</h1>\r
            <small>Manage your personal details.</small>\r
            <h3></h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Profile picture<small></small>\r
                </div>\r
                <label className="row">\r
                  {state.photo ? (\r
                    <img\r
                      width="32"\r
                      height="32"\r
                      alt="Workspace avatar"\r
                      src={state.photo}\r
                    />\r
                  ) : (\r
                    mark('AM')\r
                  )}\r
                  <span className="tag">Upload</span>\r
                  <input\r
                    hidden\r
                    type="file"\r
                    accept="image/*"\r
                    onChange={(e) => {\r
                      if (e.target.files[0]) {\r
                        const reader = new FileReader()\r
                        reader.onload = () => put('photo', reader.result)\r
                        reader.readAsDataURL(e.target.files[0])\r
                      }\r
                    }}\r
                  />\r
                </label>\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  First name<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="First name"\r
                  value={state['First name'] ?? 'Alex'}\r
                  onChange={(e) => put('First name', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Last name<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Last name"\r
                  value={state['Last name'] ?? 'Morgan'}\r
                  onChange={(e) => put('Last name', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Role<small>Help us tailor the assistant to your work</small>\r
                </div>\r
                {choose('Role', 'Choose your role|Designer|Engineer|Manager')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Email<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Email"\r
                  value={state['Email'] ?? 'alex@acme.com'}\r
                  onChange={(e) => put('Email', e.target.value)}\r
                />\r
              </div>\r
            </div>\r
            <h3>Time preferences</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Timezone<small></small>\r
                </div>\r
                {choose(\r
                  'Timezone',\r
                  'Europe/Vienna|Asia/Saigon|America/New_York',\r
                )}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Start week on<small></small>\r
                </div>\r
                {choose('Start week on', 'Monday|Sunday')}\r
              </div>\r
            </div>\r
            <h3>Personal context</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <textarea\r
                  style={{ width: '100%' }}\r
                  placeholder="Describe what you do and how you work…"\r
                  rows={5}\r
                  value={state['Describe what you do and how you work…'] || ''}\r
                  onChange={(e) =>\r
                    put(\r
                      'Describe what you do and how you work…',\r
                      e.target.value,\r
                    )\r
                  }\r
                />\r
              </div>\r
            </div>\r
            <h3>Password</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Current password<small></small>\r
                </div>\r
                <input\r
                  type="password"\r
                  style={{ width: '45%' }}\r
                  aria-label="Current password"\r
                  value={state['Current password'] ?? ''}\r
                  onChange={(e) => put('Current password', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  New password<small></small>\r
                </div>\r
                <input\r
                  type="password"\r
                  style={{ width: '45%' }}\r
                  aria-label="New password"\r
                  value={state['New password'] ?? ''}\r
                  onChange={(e) => put('New password', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Change password<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Change password')}\r
                >\r
                  {state['Change password'] ? 'Done' : 'Change password'}\r
                </button>\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Profile</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsSecurityScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function choose(key, options) {\r
    return (\r
      <select\r
        aria-label={key}\r
        value={state[key] ?? options.split('|')[0]}\r
        onChange={(e) => put(key, e.target.value)}\r
      >\r
        {options.split('|').map((o) => (\r
          <option key={o}>{o}</option>\r
        ))}\r
      </select>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-security">\r
      <style>{\`.workspace-settings-security{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-security{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Security') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Security' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>Security</h1>\r
            <small>Decide who can sign in to your workspace.</small>\r
            <h3>Email domains</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  acme.com<small></small>\r
                </div>\r
                {toggle('acme.com', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  acme.io<small></small>\r
                </div>\r
                {toggle('acme.io', false)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Add domain<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Add domain"\r
                  value={state['Add domain'] ?? ''}\r
                  onChange={(e) => put('Add domain', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Join by domain<small></small>\r
                </div>\r
                {toggle('Join by domain', true)}\r
              </div>\r
            </div>\r
            <h3>Sign-in</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Require single sign-on (SAML)<small></small>\r
                </div>\r
                {toggle('Require single sign-on (SAML)', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Two-step verification\r
                  <small>Use an authenticator app to verify sign-ins</small>\r
                </div>\r
                {toggle('Two-step verification', false)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Session length<small></small>\r
                </div>\r
                {choose('Session length', '20 days|7 days|24 hours')}\r
              </div>\r
            </div>\r
            <h3>Identity provider</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Audience URI<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Audience URI"\r
                  value={state['Audience URI'] ?? 'https://example.org/saml'}\r
                  onChange={(e) => put('Audience URI', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  ACS URL<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="ACS URL"\r
                  value={state['ACS URL'] ?? 'https://example.org/acs'}\r
                  onChange={(e) => put('ACS URL', e.target.value)}\r
                />\r
              </div>\r
            </div>\r
            <h3>IP allowlist</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Restrict sign-in by IP<small></small>\r
                </div>\r
                {toggle('Restrict sign-in by IP', false)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Allowed ranges<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Allowed ranges"\r
                  value={state['Allowed ranges'] ?? ''}\r
                  onChange={(e) => put('Allowed ranges', e.target.value)}\r
                />\r
              </div>\r
            </div>\r
            <h3>Danger zone</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Sign everyone out<small></small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Sign everyone out')}\r
                >\r
                  {state['Sign everyone out'] ? 'Done' : 'Sign everyone out'}\r
                </button>\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Security</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("w",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  Plus,\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function WorkflowBuilderScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function mark(name, i = 0) {\r
    const c = colors[i % colors.length]\r
    return (\r
      <span\r
        aria-hidden\r
        className="mark"\r
        style={{ color: c, background: c + '21' }}\r
      >\r
        {name.slice(0, 1).toUpperCase()}\r
      </span>\r
    )\r
  }\r
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'New signup|Document upload|Classify customer|Enrich company|Branch|Notify team|Create record'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-workflow-builder">\r
      <style>{\`.workspace-workflow-builder{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-workflow-builder{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Workflow Builder') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() =>\r
                    put('nav', x === 'Workflow Builder' ? null : x)\r
                  }\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body dots stack">\r
          <div className="between">\r
            <b>Customer onboarding</b>\r
            <div className="row">\r
              <button\r
                aria-label="Zoom out"\r
                onClick={() =>\r
                  put('zoom', Math.max(65, (state.zoom || 100) - 10))\r
                }\r
              >\r
                −\r
              </button>\r
              <button\r
                aria-label="Zoom in"\r
                onClick={() =>\r
                  put('zoom', Math.min(120, (state.zoom || 100) + 10))\r
                }\r
              >\r
                +\r
              </button>\r
              <button\r
                className="primary"\r
                onClick={() => {\r
                  put('running', true)\r
                  put('done', false)\r
                  setTimeout(() => {\r
                    put('running', false)\r
                    put('done', true)\r
                  }, 1800)\r
                }}\r
                disabled={state.running}\r
              >\r
                {state.running ? 'Running…' : 'Run'}\r
              </button>\r
            </div>\r
          </div>\r
          <div\r
            style={{\r
              margin: 'auto',\r
              width: '95%',\r
              padding: '30px 0',\r
              transform: 'scale(' + (state.zoom || 100) / 100 + ')',\r
            }}\r
          >\r
            <button\r
              className="box stack"\r
              style={{ margin: '0 auto' }}\r
              onClick={() => put('selected', 0)}\r
            >\r
              <b>{data[0]}</b>\r
              {pill(\r
                state.running ? 'Running' : state.done ? 'Completed' : 'Ready',\r
                state.done ? 2 : 0,\r
              )}\r
            </button>\r
            <div\r
              style={{\r
                width: '50%',\r
                height: 27,\r
                borderRight: '1px solid var(--line)',\r
              }}\r
            />\r
            <div\r
              className="grid"\r
              style={{\r
                '--unit': '190px',\r
                borderTop: '1px solid var(--line)',\r
                paddingTop: 13,\r
              }}\r
            >\r
              {data.slice(1).map((x, j) => (\r
                <button\r
                  className="box stack"\r
                  key={j}\r
                  style={{\r
                    alignItems: 'start',\r
                    border:\r
                      '1px solid ' +\r
                      (selected === j + 1 ? 'var(--blue)' : 'var(--line)'),\r
                  }}\r
                  onClick={() => put('selected', j + 1)}\r
                >\r
                  <div className="row">\r
                    {mark(x, j)}\r
                    <b>{x}</b>\r
                  </div>\r
                  <small>\r
                    {state[x] ||\r
                      [\r
                        'Read source data',\r
                        'Check the input',\r
                        'Prepare a summary',\r
                        'Review results',\r
                      ][j % 4]}\r
                  </small>\r
                  {pill(\r
                    state.done\r
                      ? 'Done'\r
                      : state.running\r
                        ? 'Running'\r
                        : j === 0\r
                          ? 'Needs you'\r
                          : 'Queued',\r
                    state.done ? 2 : j === 0 ? 3 : 0,\r
                  )}\r
                </button>\r
              ))}\r
            </div>\r
          </div>\r
          <div className="box stack">\r
            <div className="between">\r
              <b>{current}</b>\r
              {pill(state.done ? 'Completed' : 'Trace', 2)}\r
            </div>\r
            <div className="row">\r
              <input\r
                className="fill"\r
                placeholder="Step instructions"\r
                value={state[current] || ''}\r
                onChange={(e) => put(current, e.target.value)}\r
              />\r
              <button onClick={() => put('fixed' + current, true)}>\r
                {state['fixed' + current] ? 'Approved' : 'Approve'}\r
              </button>\r
            </div>\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <b>Nodes</b>\r
          {[\r
            'New signup',\r
            'Document upload',\r
            'Schedule',\r
            'Webhook',\r
            'AI agent',\r
            'HTTP request',\r
            'Calculator',\r
            'File parser',\r
            'Branch',\r
            'Merge',\r
            'Wait',\r
            'Loop',\r
            'Database',\r
            'Notification',\r
            'Send email',\r
          ].map((x) => (\r
            <button\r
              key={x}\r
              className="item"\r
              style={{ paddingBlock: 5 }}\r
              onClick={() => put('added', [...(state.added || []), x])}\r
            >\r
              <Plus size={12} />\r
              {x}\r
            </button>\r
          ))}\r
        </aside>\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Northwind ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>\r
                Return to Workflow Builder\r
              </button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"})))})}}));
