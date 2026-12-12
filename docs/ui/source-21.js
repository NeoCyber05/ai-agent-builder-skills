System.register([],(function(e,t){"use strict";return{execute:(function(){e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-model-router {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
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
export default function ModelRouter() {
  const [policy, set] = useState(1),
    models = ['Claude Opus 5.5', 'GPT-5.5', 'Gemini 3 Flash', 'Grok 5 Fast'],
    colors = ['#e25e4c', '#eabf21', '#55c28b', '#1c94ff'],
    prices = [0.0126, 0.0048, 0.0006, 0.002],
    shares = [
      [2, 9, 70, 19],
      [17, 42, 27, 14],
      [62, 25, 7, 6],
    ][policy]
  return (
    <div className="demo-model-router">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Model router</b>
          <span className="end ok">● chat-prod</span>
        </div>
        <div className="row wrap">
          <small>Blended cost · Live policy</small>
          <span className="end" />
          <Tabs
            value={policy}
            onChange={set}
            labels={['Cost', 'Balanced', 'Quality']}
          />
        </div>
        <div>
          <b className="big">
            $
            {shares
              .reduce((s, x, i) => s + (prices[i] * x) / 100, 0)
              .toFixed(4)}
          </b>{' '}
          <small>/ 1K tokens</small>
        </div>
        <div
          style={{
            position: 'relative',
            isolation: 'isolate',
            margin: '20px 0',
          }}
        >
          <Wires
            paths={shares.map((s, i) => [
              1,
              50,
              57,
              12.5 + i * 25,
              colors[i],
              1 + s / 10,
            ])}
          />
          {models.map((x, i) => (
            <div key={x} style={{ marginLeft: '57%', lineHeight: '32px' }}>
              <span style={{ color: colors[i] }}>●　✦ </span>
              {x}
            </div>
          ))}
        </div>
        <div className="row">
          <b>Routes</b>
          <small className="end">Share　　 p95　　 $ / 1K</small>
        </div>
        {models.map((x, i) => (
          <div className="row" key={x}>
            <span className="grow">{x}</span>
            <div style={{ width: '15%' }}>
              <Bar value={shares[i]} color={colors[i]} />
            </div>
            <small>
              {shares[i]}%　{[2.16, 1.34, 0.51, 0.74][i]}s　$
              {prices[i].toFixed(4)}
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function ModelUsage({ onAction }) {
  const [metric, M] = useState(0),
    [detail, D] = useState('Tasks across all models')
  const rows = [
    ['Anthropic', '#fc5543', 4.06, 'Opus|Sonnet|Haiku'],
    ['OpenAI', '#f8be0d', 2.76, 'GPT|Mini|Nano'],
    ['Google', '#61ca94', 1.98, 'Pro|Flash|Lite'],
    ['xAI', '#028fff', 0.96, 'Grok|Mini|Fast'],
  ]
  const shown = (n) =>
    [
      n.toFixed(2) + 'M',
      '$' + (n * 112).toFixed(2),
      Math.round(n * 3380) + ' requests',
    ][metric]
  return (
    <div className="ex-model-usage" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-model-usage{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-usage *{box-sizing:border-box;min-width:0}
.ex-model-usage :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-usage :is(button,select,summary){cursor:pointer}
.ex-model-usage button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-usage button:hover,.ex-model-usage button[aria-pressed=true]{background:#8883}
.ex-model-usage button:disabled{opacity:.4;cursor:default}
.ex-model-usage .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-usage .primary:hover{opacity:.84}
.ex-model-usage .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-usage .r+.r{margin-top:9px}
.ex-model-usage .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-usage .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-usage .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-usage .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-usage .tabs button[aria-pressed=true],.ex-model-usage .tabs button:hover{color:inherit;background:#8883}
.ex-model-usage small,.ex-model-usage .quiet{color:var(--dim);font-weight:430}
.ex-model-usage small{font-size:11.5px}
.ex-model-usage .push{margin-left:auto}
.ex-model-usage .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-usage hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-usage progress{accent-color:var(--blue)}
.ex-model-usage :is(h2,h3,p){margin:0}
.ex-model-usage button svg{flex:none}
.ex-model-usage option{background:var(--plate)}
@container(max-width:620px){.ex-model-usage .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-usage .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-usage *{animation:none!important;transition:none!important}}
.ex-model-usage .chart{height:270px;display:flex;align-items:end;margin-top:10px;background:repeating-linear-gradient(#8882 0 1px,transparent 1px 33%)}.ex-model-usage .chart>div{width:25%;text-align:center}.ex-model-usage .chart button{margin:2px auto;padding:0;width:54%;display:block;border:0;border-radius:2px}\`}</style>
      <div className="box">
        <Row>
          This week <b>{shown(9.76)}</b>
          <Tag color="#4cd08d">+38%</Tag>
          <div className="push">
            <Tabs
              names="Tokens|Cost|Requests"
              value={metric}
              set={(i) => {
                M(i)
                D('Tasks across all models')
              }}
            />
          </div>
        </Row>
        <div className="chart">
          {rows.map(([name, c, total, models], i) => (
            <div key={name}>
              <small>{shown(total)}</small>
              {models.split('|').map((model, j) => {
                let v = total * [0.18, 0.28, 0.54][j]
                return (
                  <button
                    key={j}
                    aria-label={model}
                    onFocus={() => D(name + ' · ' + model + ' · ' + shown(v))}
                    onPointerEnter={() =>
                      D(name + ' · ' + model + ' · ' + shown(v))
                    }
                    style={{
                      background: c,
                      opacity: 0.45 + j * 0.27,
                      height: v * (40 + metric * 4) * Math.pow(0.9, i * metric),
                    }}
                  />
                )
              })}
              <small>{name}</small>
            </div>
          ))}
        </div>
        <hr />
        {detail}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-parallel-attempts {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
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
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
function usePlayback(start, total, ms = 1000) {
  const [step, setStep] = React.useState(start),
    [playing, setPlaying] = React.useState(true)
  React.useEffect(() => {
    if (playing && step < total) {
      const t = setTimeout(() => setStep(step + 1), ms)
      return () => clearTimeout(t)
    }
  }, [step, playing, total, ms])
  const control = (
    <button
      onClick={() => {
        if (step === total) setStep(0)
        setPlaying(step === total || !playing)
      }}
    >
      {step === total ? 'Replay' : playing ? 'Pause' : 'Resume'}
    </button>
  )
  return [step, control, setStep]
}
export default function ParallelAttempts() {
  const [step, control] = usePlayback(0, 12, 900),
    progress = [56, 70, 53].map((v, i) =>
      Math.min(100, v + step * [5, 6, 4][i]),
    ),
    done = progress.filter((x) => x === 100).length
  return (
    <div className="demo-parallel-attempts">
      <style>{styles}</style>
      <div className="stack">
        <div className="row wrap">
          <b>☷　Best of 3</b>
          <small>Fix the flaky checkout test</small>
          <span className="end">{done} of 3 done</span>
          {control}
        </div>
        {['Opus 5.5', 'GPT-6 Sol', 'Gemini 3.8 Pro'].map((x, i) => (
          <div className="node row" key={x}>
            <div style={{ width: '45%' }}>
              <b>✦ {x}</b>{' '}
              <small>
                {
                  [
                    'Add a retry with backoff',
                    'Mock the payment API',
                    'Wait for the network',
                  ][i]
                }
              </small>
              <br />
              <span className="blue">
                {progress[i] < 100
                  ? 'Running tests ' + Math.floor(progress[i] / 5) + '/20'
                  : 'Score ' + [8.1, 9.4, 7.5][i]}
              </span>
            </div>
            <div className="grow">
              <Bar
                value={progress[i]}
                color={progress[i] < 100 ? '#417caa' : '#62c690'}
              />
            </div>
            {progress[i]}%
            <small>\${(0.17 + i * 0.02 + step * 0.01).toFixed(2)}</small>
          </div>
        ))}
        {done === 3 && <b className="ok">✓ GPT-6 Sol selected · 9.4</b>}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { GitBranch } from 'lucide-react'
const styles = \`.demo-permission-request {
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
export default function PermissionRequest() {
  const [scope, set] = useState(0),
    [result, decide] = useState(''),
    options = ['Just once', '1 hour', 'Always']
  return (
    <div className="demo-permission-request">
      <style>{styles}</style>
      <div className="panel stack">
        {result ? (
          <div className="row">
            Push to main · {result}
            <button className="end" onClick={() => decide('')}>
              {result === 'Denied' ? 'Review' : 'Revoke'}
            </button>
          </div>
        ) : (
          <>
            <div className="row">
              <GitBranch size={19} />
              <div>
                <b>Coder</b> wants to <b>push to main</b>
                <br />
                <small>acme/web</small>
              </div>
              <span className="end warn">⚠ Risky</span>
            </div>
            <p style={{ marginLeft: 30 }}>
              The fix for the flaky checkout test passed review and all 214
              checks.
            </p>
            <small className="rule">What will happen　3</small>
            {[
              'src/checkout/cart.ts',
              'tests/checkout.spec.ts',
              'Deploys to production after the merge',
            ].map((x, i) => (
              <div className="row" key={x}>
                ▧　{x}
                <span className="end ok">{['+12', '+31', ''][i]}</span>
                <span className="bad">{['−4', '−2', ''][i]}</span>
              </div>
            ))}
            <div className="rule">
              <Tabs labels={options} value={scope} onChange={set} />
            </div>
            <div className="row">
              <button className="end" onClick={() => decide('Denied')}>
                Deny
              </button>
              <button className="strong" onClick={() => decide(options[scope])}>
                Allow {['once', '1 hour', 'always'][scope]} ↵
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-petri-net {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:11px!important;gap:6px}
& .node:disabled{opacity:1}
& .node[data-status=done]{border-color:#335c4d;background:#1d2b28}
& .node[data-status=ready]{border-color:#428cc7;background:#1b2c3e}
& .node[data-status=locked]{color:#b3b5be}
& .panel{padding:16px}
& .scroll{padding:3px}
& .node .token{font-size:11px;display:flex;gap:4px;align-items:center;min-height:16px}
& .node .token i{display:inline-block;width:9px;height:9px;border-radius:50%;border:1px solid #72788a}
& .node .token i.full{background:#65d9a6;border-color:#49aa84}
@container(max-width:500px){& .node{padding:7px!important;font-size:11px}& .node small{font-size:10px}}

}
\`

function Wires({ links, vertical = false }) {
  const ref = React.useRef(null)
  const [lines, setLines] = useState([])
  React.useLayoutEffect(() => {
    const frame = ref.current.parentElement
    const nodes = Array.from(frame.querySelectorAll('[data-port]'))
    function draw() {
      const area = ref.current.getBoundingClientRect()
      if (!area.width || !area.height) return
      const sx = ref.current.clientWidth / area.width,
        sy = ref.current.clientHeight / area.height
      const bounds = new Map(
        nodes.map((node) => {
          const r = node.getBoundingClientRect()
          return [
            node.dataset.port,
            {
              left: (r.left - area.left) * sx,
              right: (r.right - area.left) * sx,
              top: (r.top - area.top) * sy,
              bottom: (r.bottom - area.top) * sy,
            },
          ]
        }),
      )
      const paths = []
      for (const [from, to, color = '#449fea', caption = ''] of links) {
        const a = bounds.get(String(from)),
          b = bounds.get(String(to))
        if (!a || !b) continue
        const down = vertical || (b.top >= a.bottom && b.left < a.right)
        const x = down ? (a.left + a.right) / 2 : a.right,
          y = down ? a.bottom : (a.top + a.bottom) / 2
        const X = down ? (b.left + b.right) / 2 : b.left,
          Y = down ? b.top : (b.top + b.bottom) / 2
        const mx = (x + X) / 2,
          my = (y + Y) / 2
        const d = down
          ? 'M' + x + ' ' + y + ' V' + my + ' H' + X + ' V' + Y
          : 'M' +
            x +
            ' ' +
            y +
            ' C' +
            mx +
            ' ' +
            y +
            ' ' +
            mx +
            ' ' +
            Y +
            ' ' +
            X +
            ' ' +
            Y
        paths.push({ x, y, X, Y, d, color, caption, mx, my })
      }
      setLines(paths)
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(frame)
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [links, vertical])
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {lines.map(({ x, y, X, Y, d, color, caption, mx, my }, i) => (
        <g key={i} stroke={color} strokeWidth="1.35" fill="#1c1d20">
          <path d={d} fill="none" strokeLinejoin="round" />
          <circle cx={x} cy={y} r="2.5" />
          <circle cx={X} cy={Y} r="2.5" />
          {caption && (
            <text
              x={mx}
              y={my + 3}
              fontSize="10"
              textAnchor="middle"
              stroke="#1c1d20"
              strokeWidth="5"
              paintOrder="stroke"
              fill={color}
            >
              {caption}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}
export default function PetriNet() {
  const [done, set] = useState([1, 2]),
    nodes = [
      'Build API',
      'Build UI',
      'Write docs',
      'Integrate',
      'Review docs',
      'Release',
    ],
    dependencies = [[], [], [], [0, 1], [2], [3, 4]]
  return (
    <div className="demo-petri-net">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Ship v2.4</b>
          <small className="end">{done.length}/6 fired</small>
          <button onClick={() => set([])}>Reset</button>
        </div>
        <div className="scroll">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
              minWidth: 0,
              gap: '16px 7%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              links={dependencies.flatMap((sources, i) =>
                sources.map((j) => [
                  j,
                  i,
                  done.includes(j) ? '#62d7a5' : '#51637a',
                ]),
              )}
            />
            {nodes.map((x, i) => {
              const count = dependencies[i].filter((v) =>
                  done.includes(v),
                ).length,
                ready = count === dependencies[i].length,
                past = done.includes(i)
              return (
                <button
                  key={x}
                  data-port={i}
                  className="node stack"
                  data-status={past ? 'done' : ready ? 'ready' : 'locked'}
                  disabled={past || !ready}
                  onClick={() => set([...done, i])}
                  style={{
                    gridArea: [
                      [1, 1],
                      [2, 1],
                      [3, 1],
                      [2, 2],
                      [3, 2],
                      [2, 3],
                    ][i].join('/'),
                    padding: 10,
                  }}
                >
                  <small>
                    {
                      [
                        'Backend',
                        'Frontend',
                        'Docs',
                        'QA',
                        'Review',
                        'Release',
                      ][i]
                    }{' '}
                    agent
                  </small>
                  <b>{x}</b>
                  <div className="token">
                    {(dependencies[i].length ? dependencies[i] : [-1]).map(
                      (n) => (
                        <i
                          className={
                            !past && (n === -1 || done.includes(n))
                              ? 'full'
                              : ''
                          }
                          key={n}
                        />
                      ),
                    )}{' '}
                    <small>
                      {past ? 'Consumed' : ready ? 'Ready' : 'Waiting'}
                    </small>
                  </div>
                  <span className={past ? 'ok' : 'blue'}>
                    {past
                      ? '✓ Done'
                      : ready
                        ? i === 5
                          ? 'Approve'
                          : '● Fire'
                        : count + '/' + dependencies[i].length + ' inputs'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
