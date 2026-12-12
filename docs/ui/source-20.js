System.register([],(function(e,t){"use strict";return{execute:(function(){e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const marks = {
  shopify:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E',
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
export default function IntegrationSettings({ onAction }) {
  const [active, A] = useState(true),
    [key, K] = useState(''),
    [site, S] = useState('lumen-studio.com'),
    [tz, T] = useState('Berlin')
  return (
    <div
      className="ex-integration-settings"
      style={{ width: '100%', maxWidth: 490 }}
    >
      <style>{\`.ex-integration-settings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-integration-settings *{box-sizing:border-box;min-width:0}
.ex-integration-settings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-integration-settings :is(button,select,summary){cursor:pointer}
.ex-integration-settings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-integration-settings button:hover,.ex-integration-settings button[aria-pressed=true]{background:#8883}
.ex-integration-settings button:disabled{opacity:.4;cursor:default}
.ex-integration-settings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-integration-settings .primary:hover{opacity:.84}
.ex-integration-settings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-integration-settings .r+.r{margin-top:9px}
.ex-integration-settings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-integration-settings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-integration-settings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-integration-settings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-integration-settings .tabs button[aria-pressed=true],.ex-integration-settings .tabs button:hover{color:inherit;background:#8883}
.ex-integration-settings small,.ex-integration-settings .quiet{color:var(--dim);font-weight:430}
.ex-integration-settings small{font-size:11.5px}
.ex-integration-settings .push{margin-left:auto}
.ex-integration-settings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-integration-settings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-integration-settings progress{accent-color:var(--blue)}
.ex-integration-settings :is(h2,h3,p){margin:0}
.ex-integration-settings button svg{flex:none}
.ex-integration-settings option{background:var(--plate)}
@container(max-width:620px){.ex-integration-settings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-integration-settings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-integration-settings *{animation:none!important;transition:none!important}}
.ex-integration-settings label>input,.ex-integration-settings select{width:100%;margin-top:8px}.ex-integration-settings fieldset input{flex:1}.ex-integration-settings fieldset:disabled{opacity:.5}\`}</style>
      <div className="box">
        <Row>
          {logo('shopify')}
          <b>Shopify store</b>
          <small>{active ? 'Connected' : 'Off'}</small>
          <input
            className="push"
            aria-label="Enable integration"
            type="checkbox"
            role="switch"
            checked={active}
            onChange={() => {
              A(!active)
              onAction?.(!active)
            }}
          />
        </Row>
        <hr />
        <fieldset disabled={!active} style={{ border: 0, padding: 0 }}>
          <label>
            API key
            <Row>
              <input
                placeholder="Enter a key"
                type="password"
                value={key}
                onChange={(e) => K(e.target.value)}
              />
              <button onClick={() => K(crypto.randomUUID())}>
                Generate sample key
              </button>
            </Row>
          </label>
          <hr />
          <label>
            Site address
            <input value={site} onChange={(e) => S(e.target.value)} />
          </label>
          <small>
            {/^[a-z0-9.-]+[.][a-z]+$/i.test(site)
              ? '✓ Valid domain'
              : 'Enter a domain name without https://'}
          </small>
          <hr />
          <label>
            Time zone
            <select value={tz} onChange={(e) => T(e.target.value)}>
              {['Berlin', 'London', 'Tokyo', 'Hanoi', 'Toronto'].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </fieldset>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("j",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-judge-bracket {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 640px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function JudgeBracket() {
  const [match, set] = useState(null)
  const names = [
      'Idempotency key',
      'Retry guard',
      'Row lock',
      'No retries',
      'Webhook dedupe',
      'State machine',
      'Button debounce',
      'Refund later',
    ],
    rounds = [
      [0, 1, 2, 3, 4, 5, 6, 7],
      [0, 2, 4, 7],
      [0, 4],
    ],
    scores = [
      [9.1, 6.2, 8.3, 4.1, 8.7, 7.2, 3.8, 5.1],
      [9.2, 8, 8.8, 4.6],
      [9.4, 8.6],
    ]
  return (
    <div className="demo-judge-bracket">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Judge</b>
          <small>Fix duplicate charges when a payment is retried</small>
          <span className="end">Idempotency key wins</span>
        </div>
        <div className="scroll">
          <div
            style={{
              minWidth: 485,
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: '4%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={rounds
                .slice(0, 2)
                .flatMap((r, j) =>
                  r.map((n, k) => [
                    25 + 35 * j,
                    5 + ((k + 0.5) * 95) / r.length,
                    39 + 35 * j,
                    5 + ((Math.floor(k / 2) * 2 + 1) * 95) / r.length,
                    rounds[j + 1].includes(n) ? '#4ea5f2' : '#444',
                  ]),
                )}
            />
            {rounds.map((r, j) => (
              <div key={j}>
                <small>{['QUARTERFINAL', 'SEMIFINAL', 'FINAL'][j]}</small>
                <div
                  className="stack"
                  style={{ height: 320, justifyContent: 'space-around' }}
                >
                  {r.map((n, k) => (
                    <button
                      className="row node"
                      key={n}
                      style={{
                        color: (rounds[j + 1] ?? [0]).includes(n)
                          ? 'white'
                          : '#969699',
                      }}
                      onClick={() => set([j, k - (k % 2)])}
                    >
                      ✦ {names[n]}
                      <b className="end">{scores[j][k]}</b>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        {match && (
          <div className="tile">
            {[0, 1].map((i) => {
              let [j, k] = match
              return (
                <div key={i}>
                  {names[rounds[j][k + i]]}　{scores[j][k + i]} ·{' '}
                  {
                    [
                      'Deduplicates before charging',
                      'Race window during retry',
                      'Serializes competing writes',
                      'Loses legitimate payments',
                      'Catches repeated events',
                      'Requires extra states',
                      'Only protects the client',
                      'Refund comes after the charge',
                    ][rounds[j][k + i]]
                  }
                </div>
              )
            })}
            <button onClick={() => set(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("k",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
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
export default function KpiChart({ onAction }) {
  const [index, focus] = useState(-1)
  const channels = ['Direct', 'Organic', 'Social', 'Partners', 'Other']
  const colors = ['#68bef8', '#ff57a8', '#be77f4', '#2ed2ae', '#ababab']
  const data = [
    [62, 70, 56, 74, 85, 79, 95],
    [51, 44, 61, 68, 54, 64, 59],
    [21, 28, 24, 17, 30, 25, 34],
    [14, 10, 20, 26, 18, 14, 10],
    [3, 6, 4, 7, 9, 10, 14],
  ]
  return (
    <div className="ex-kpi-chart" style={{ width: '100%', maxWidth: 495 }}>
      <style>{\`.ex-kpi-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-kpi-chart *{box-sizing:border-box;min-width:0}
.ex-kpi-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-kpi-chart :is(button,select,summary){cursor:pointer}
.ex-kpi-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-kpi-chart button:hover,.ex-kpi-chart button[aria-pressed=true]{background:#8883}
.ex-kpi-chart button:disabled{opacity:.4;cursor:default}
.ex-kpi-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-kpi-chart .primary:hover{opacity:.84}
.ex-kpi-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-kpi-chart .r+.r{margin-top:9px}
.ex-kpi-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-kpi-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-kpi-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-kpi-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-kpi-chart .tabs button[aria-pressed=true],.ex-kpi-chart .tabs button:hover{color:inherit;background:#8883}
.ex-kpi-chart small,.ex-kpi-chart .quiet{color:var(--dim);font-weight:430}
.ex-kpi-chart small{font-size:11.5px}
.ex-kpi-chart .push{margin-left:auto}
.ex-kpi-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-kpi-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-kpi-chart progress{accent-color:var(--blue)}
.ex-kpi-chart :is(h2,h3,p){margin:0}
.ex-kpi-chart button svg{flex:none}
.ex-kpi-chart option{background:var(--plate)}
@container(max-width:620px){.ex-kpi-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-kpi-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-kpi-chart *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <b>Revenue</b>
        <Row>
          <strong className="big">$96.4k</strong>
          <Tag color="#4aca89">+$7.9k</Tag>
        </Row>
        <br />
        <Plot
          series={index === -1 ? data : [data[index]]}
          colors={index === -1 ? colors : [colors[index]]}
          fill={false}
        />
        <hr />
        <Row>
          {channels.map((name, i) => (
            <button
              key={name}
              style={{ fontSize: 11, padding: '4px 6px', color: colors[i] }}
              onClick={() => focus(index === i ? -1 : i)}
              aria-pressed={index === i}
            >
              {name}
            </button>
          ))}
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Activity } from 'lucide-react'
const styles = \`.demo-latency-range {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`

export default function LatencyRange() {
  const [open, toggle] = useState(false)
  const data = [
      2.2, 2.3, 2.6, 3.1, 3.1, 3.1, 3.9, 2.7, 2.1, 1.9, 2, 1.9, 1.6, 1.7, 1.8,
      1.8,
    ],
    [index, set] = useState(15),
    high = data[index],
    low = +(high * 0.42).toFixed(1)
  return (
    <div className="demo-latency-range">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Activity size={16} color="#ff5ba6" />
          <b>Support agent latency</b>
          <button
            className="node end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Open →'}
          </button>
        </div>
        <div
          className="panel stack"
          style={{ minHeight: 142, justifyContent: 'center' }}
        >
          <div className="row">
            <div style={{ width: '39%' }}>
              <small>NOW · {high}s</small>
              <div
                className="big"
                style={{ fontSize: '1.32em', marginTop: 10 }}
              >
                {low} – {high}s
              </div>
              <small>{high > 2.5 ? 'Above target' : 'Stable range'}</small>
            </div>
            <div className="grow">
              <div
                className="row"
                style={{
                  height: 92,
                  gap: 2,
                  background:
                    'linear-gradient(transparent 37%,#cb4593 38%,transparent 39%)',
                }}
              >
                {data.map((n, i) => (
                  <button
                    key={i}
                    aria-label={'Hour ' + (i + 9)}
                    className="grow"
                    onClick={() => set(i)}
                    style={{ height: '100%', position: 'relative', padding: 0 }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        width: 5,
                        borderRadius: 3,
                        left: '25%',
                        bottom: n * 10 + '%',
                        height: n * 15 + '%',
                        background:
                          i === index
                            ? '#289aff'
                            : n > 2.5
                              ? 'linear-gradient(salmon,#ee4a9a ' +
                                ((n - 2.5) * 100) / (n * 0.6) +
                                '%,#255269 0)'
                              : '#255269',
                      }}
                    />
                  </button>
                ))}
              </div>
              <small
                className="row"
                style={{ justifyContent: 'space-between' }}
              >
                09<span>12</span>
                <span>16</span>
                <span>20</span>00
              </small>
            </div>
          </div>
          {open && (
            <div className="rule">
              Hour {(index + 9) % 24}:00　·　p50 {low}s　·　p95 {high}
              s　·　Target 2.5s
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-memory-graph {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
    }
  }
  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function MemoryGraph() {
  const [active, set] = useState(0),
    [detail, select] = useState(''),
    [runs, replay] = useState(0),
    left = [
      'Likes dark mockups|redesign-drafts.fig',
      'Redesign ships Dec 4|kickoff-notes.docx',
      'Prefers short answers|Chat · Feedback',
      'Product designer at Lumen|maya-cv.pdf',
      'Q4 design budget €48k|Finance · Notion',
    ],
    right = [
      'Vercel|Deployed a preview',
      'Notion|Read standup notes',
      'GitHub|Opened PR #482',
      'Linear|Listed redesign issues',
      'Figma|Reviewed a draft',
    ],
    names = ['Assistant']
  function list(data) {
    return (
      <div className="stack">
        {data.map((x) => (
          <button
            className="node"
            style={{ padding: 9 }}
            key={x}
            aria-pressed={detail === x}
            onClick={() => select(x)}
          >
            <b>◈　{x.split('|')[0]}</b>
            <br />
            <small>{x.split('|')[1]}</small>
          </button>
        ))}
      </div>
    )
  }
  return (
    <div className="demo-memory-graph">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>What Assistant knows and can reach</b>
          <small className="end">5 memories · 5 tools</small>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            alignItems: 'center',
            gap: '7%',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires
            paths={[
              ...left.map((x, i) => [25, 10 + 20 * i, 45, 50]),
              ...right.map((x, i) => [
                54,
                50,
                76,
                ((i + 0.5) * 100) / right.length,
                i > 0 && right.length === 4 ? '#444' : '#388ad2',
              ]),
            ]}
          />
          {list(left)}
          <div className="node">
            <b>⠿　{names[active]}</b>
            <p>
              <small>Personal assistant</small>
            </p>
          </div>
          {list(right)}
        </div>
        {detail && (
          <div className="tile row wrap">
            {detail.replace('|', ' · ')}
            <button className="end" onClick={() => select('')}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-memory-panel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
export default function MemoryPanel() {
  const [enabled, toggle] = useState(true),
    [filter, set] = useState(0),
    [query, search] = useState(''),
    [edit, select] = useState(-1),
    [undo, backup] = useState(null)
  const [items, save] = useState(
      [
        'Prefers TypeScript examples over plain JavaScript',
        'Likes short answers first, details only when asked',
        'Designs with Inter and a 4px spacing grid',
        'Product designer and front-end developer at a small studio',
        'Ships with React, Vite and Tailwind',
        'Works in Central European Time',
        'Pricing launch in December',
        'Redesign the workspace',
      ].map((text, i) => ({
        text,
        paused: i === 1,
        group: i < 3 ? 1 : i < 6 ? 2 : 3,
      })),
    ),
    labels = ['All', 'Preferences', 'Work', 'Projects']
  function update(i, patch) {
    backup(items)
    save(
      patch
        ? items.map((v, k) => (k === i ? { ...v, ...patch } : v))
        : items.filter((_, k) => k !== i),
    )
    select(-1)
  }
  return (
    <div className="demo-memory-panel">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Memory　{items.length}</b>
          <label className="end">
            Use memory{' '}
            <input
              type="checkbox"
              checked={enabled}
              onChange={() => toggle(!enabled)}
            />
          </label>
        </div>
        <Tabs labels={labels} value={filter} onChange={set} />
        <input
          placeholder="Search memories…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <div
          className="rule stack scroll"
          style={{ maxHeight: 275, opacity: enabled ? 1 : 0.5 }}
        >
          {items.map(
            (m, i) =>
              (!filter || m.group === filter) &&
              m.text.toLowerCase().includes(query.toLowerCase()) && (
                <div key={i}>
                  {items[i - 1]?.group !== m.group && (
                    <small>{labels[m.group].toUpperCase()}</small>
                  )}
                  {edit === i ? (
                    <form
                      className="tile"
                      onSubmit={(e) => {
                        e.preventDefault()
                        update(i, { text: e.target.elements.memory.value })
                      }}
                    >
                      <input
                        style={{ width: '100%' }}
                        defaultValue={m.text}
                        name="memory"
                        autoFocus
                        required
                      />
                      <button>Save</button>
                      <button
                        type="button"
                        onClick={() => update(i, { paused: !m.paused })}
                      >
                        {m.paused ? 'Resume' : 'Pause'}
                      </button>
                      <button type="button" onClick={() => update(i, null)}>
                        Forget
                      </button>
                    </form>
                  ) : (
                    <button disabled={!enabled} onClick={() => select(i)}>
                      {m.text}
                      <br />
                      <small>
                        From chat · Oct {12 - i}　{m.paused ? 'Paused' : ''}
                      </small>
                    </button>
                  )}
                </div>
              ),
          )}
        </div>
        <div className="row rule">
          <button
            disabled={!enabled}
            onClick={() => {
              save([{ text: '', group: filter || 1 }, ...items])
              search('')
              select(0)
            }}
          >
            ＋ New memory
          </button>
          {undo && (
            <button
              className="end"
              onClick={() => {
                save(undo)
                backup(null)
                select(-1)
              }}
            >
              Undo
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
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
export default function MeteringChart({ onAction }) {
  const [at, A] = useState(20),
    calls = [
      1800, 2200, 2800, 2750, 3100, 2150, 2420, 2510, 2600, 1700, 990, 3300,
      3100, 1450, 2360, 2320, 1780, 2180, 2460, 3100, 2228,
    ]
  return (
    <div className="ex-metering-chart" style={{ width: '100%', maxWidth: 635 }}>
      <style>{\`.ex-metering-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-metering-chart *{box-sizing:border-box;min-width:0}
.ex-metering-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-metering-chart :is(button,select,summary){cursor:pointer}
.ex-metering-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-metering-chart button:hover,.ex-metering-chart button[aria-pressed=true]{background:#8883}
.ex-metering-chart button:disabled{opacity:.4;cursor:default}
.ex-metering-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-metering-chart .primary:hover{opacity:.84}
.ex-metering-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-metering-chart .r+.r{margin-top:9px}
.ex-metering-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-metering-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-metering-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-metering-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-metering-chart .tabs button[aria-pressed=true],.ex-metering-chart .tabs button:hover{color:inherit;background:#8883}
.ex-metering-chart small,.ex-metering-chart .quiet{color:var(--dim);font-weight:430}
.ex-metering-chart small{font-size:11.5px}
.ex-metering-chart .push{margin-left:auto}
.ex-metering-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-metering-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-metering-chart progress{accent-color:var(--blue)}
.ex-metering-chart :is(h2,h3,p){margin:0}
.ex-metering-chart button svg{flex:none}
.ex-metering-chart option{background:var(--plate)}
@container(max-width:620px){.ex-metering-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-metering-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-metering-chart *{animation:none!important;transition:none!important}}
.ex-metering-chart .columns{margin:18px 0 6px;height:205px;display:flex;align-items:flex-end;justify-content:space-evenly;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 33%)}.ex-metering-chart .columns button{padding:0;width:2.5%;border-radius:5px 5px 0 0;transition:height .35s}\`}</style>
      <div className="box">
        <Row>
          <b>API calls</b>
          <Tag color="#ff6ab0">● Real-time</Tag>
          <small className="push">Sep 1 – Sep 21</small>
        </Row>
        <Row>
          <small>Total volume</small>$53,838　<small>Sep {at + 1}</small>
          {calls[at].toLocaleString()} calls
        </Row>
        <div className="columns">
          {calls.map((v, i) => (
            <button
              aria-label={'Sep ' + (i + 1) + ' · ' + v}
              onPointerEnter={() => A(i)}
              onFocus={() => A(i)}
              key={i}
              style={{
                height: v / 42 + '%',
                background:
                  'linear-gradient(hsl(' +
                  (188 + 90 * Math.sin(i * 0.15)) +
                  ' 58% 75%),#6776ff33)',
                opacity: at === i ? 1 : 0.75,
              }}
            />
          ))}
        </div>
        <Row style={{ justifyContent: 'space-around' }}>
          <small>Sep 5</small>
          <small>Sep 11</small>
          <small>Sep 17</small>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function ModelPicker({ onAction }) {
  const [sel, S] = useState(1),
    [open, O] = useState(true),
    [at, A] = useState(0)
  const models = [
    ['Opus 5.5', 'Hardest problems', 2, 5, 5],
    ['Sonnet 5.5', 'Everyday work', 4, 4, 3],
    ['Haiku 5.5', 'Quick and light', 5, 2, 1],
    ['Auto', 'Picks per message', 3, 4, 2],
  ]
  return (
    <div className="ex-model-picker" style={{ width: '100%', maxWidth: 350 }}>
      <style>{\`.ex-model-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-picker *{box-sizing:border-box;min-width:0}
.ex-model-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-picker :is(button,select,summary){cursor:pointer}
.ex-model-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-picker button:hover,.ex-model-picker button[aria-pressed=true]{background:#8883}
.ex-model-picker button:disabled{opacity:.4;cursor:default}
.ex-model-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-picker .primary:hover{opacity:.84}
.ex-model-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-picker .r+.r{margin-top:9px}
.ex-model-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-picker .tabs button[aria-pressed=true],.ex-model-picker .tabs button:hover{color:inherit;background:#8883}
.ex-model-picker small,.ex-model-picker .quiet{color:var(--dim);font-weight:430}
.ex-model-picker small{font-size:11.5px}
.ex-model-picker .push{margin-left:auto}
.ex-model-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-picker progress{accent-color:var(--blue)}
.ex-model-picker :is(h2,h3,p){margin:0}
.ex-model-picker button svg{flex:none}
.ex-model-picker option{background:var(--plate)}
@container(max-width:620px){.ex-model-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-picker *{animation:none!important;transition:none!important}}
.ex-model-picker .model{width:100%;border:0;background:none;gap:10px}\`}</style>
      <div className="box">
        <Row>
          <button onClick={() => O(!open)}>{models[sel][0]} ⌄</button>
          <button
            className="push primary"
            onClick={() => onAction?.(models[sel][0])}
          >
            ↑
          </button>
        </Row>
        {open && (
          <>
            <hr />
            <Row>
              <small>MODEL</small>
              <small className="push">SPEED　QUALITY　COST</small>
            </Row>
            {models.map(([name, hint, ...bars], i) => (
              <button
                key={name}
                className="model"
                aria-pressed={at === i}
                onPointerEnter={() => A(i)}
                onFocus={() => A(i)}
                onClick={() => {
                  S(i)
                  O(false)
                }}
              >
                <div style={{ flex: 1, textAlign: 'left' }}>
                  {name}
                  {i === sel ? ' ✓' : ''}
                  <br />
                  <small>{hint}</small>
                </div>
                {bars.map((v, j) => (
                  <div key={j} style={{ display: 'flex', gap: 2 }}>
                    {Array.from({ length: 5 }, (_, k) => (
                      <span
                        key={k}
                        style={{
                          height: 5,
                          width: 5,
                          background: k < v && at === i ? '#479eff' : '#8885',
                        }}
                      />
                    ))}
                  </div>
                ))}
              </button>
            ))}
            <hr />
            {['Extended thinking', 'Web search'].map((t) => (
              <label key={t} className="r">
                {t}
                <input type="checkbox" role="switch" className="push" />
              </label>
            ))}
            <hr />
            <small>
              {6 - models[at][2]}s first token · \${models[at][4] * 5} / M tokens
            </small>
          </>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
