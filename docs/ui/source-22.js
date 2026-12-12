System.register([],(function(e,t){"use strict";return{execute:(function(){e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function PromptLibrary({ onAction }) {
  const templates = [
    [
      'Summarize a meeting',
      'Summarize {planning} with {the team}. List decisions and owners.',
    ],
    [
      'Write release notes',
      'Write release notes for {Relay} {2.4} for {existing users}. Keep the tone {friendly} and group changes into New, Improved and Fixed.',
    ],
    ['Explain an error', 'Explain {this timeout} to {a beginner}.'],
    ['Draft a cold email', 'Write to {Priya} about {our new launch}.'],
  ]
  const [at, A] = useState(1),
    [q, Q] = useState(''),
    [values, V] = useState({}),
    [done, D] = useState('')
  const parts = templates[at][1].split(/[{}]/)
  const text = parts.map((t, i) => values[at + '-' + i] ?? t).join('')
  return (
    <div className="ex-prompt-library" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-prompt-library{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-prompt-library *{box-sizing:border-box;min-width:0}
.ex-prompt-library :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-prompt-library :is(button,select,summary){cursor:pointer}
.ex-prompt-library button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-prompt-library button:hover,.ex-prompt-library button[aria-pressed=true]{background:#8883}
.ex-prompt-library button:disabled{opacity:.4;cursor:default}
.ex-prompt-library .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-prompt-library .primary:hover{opacity:.84}
.ex-prompt-library .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-prompt-library .r+.r{margin-top:9px}
.ex-prompt-library .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-prompt-library .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-prompt-library .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-prompt-library .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-prompt-library .tabs button[aria-pressed=true],.ex-prompt-library .tabs button:hover{color:inherit;background:#8883}
.ex-prompt-library small,.ex-prompt-library .quiet{color:var(--dim);font-weight:430}
.ex-prompt-library small{font-size:11.5px}
.ex-prompt-library .push{margin-left:auto}
.ex-prompt-library .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-prompt-library hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-prompt-library progress{accent-color:var(--blue)}
.ex-prompt-library :is(h2,h3,p){margin:0}
.ex-prompt-library button svg{flex:none}
.ex-prompt-library option{background:var(--plate)}
@container(max-width:620px){.ex-prompt-library .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-prompt-library .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-prompt-library *{animation:none!important;transition:none!important}}
.ex-prompt-library .split{display:grid;grid-template-columns:32% 1fr;gap:15px}.ex-prompt-library .split input{margin:3px 0}.ex-prompt-library p{overflow-wrap:anywhere}@container(max-width:480px){.ex-prompt-library .split{grid-template-columns:1fr}}\`}</style>
      <div className="box">
        <div className="split">
          <div>
            <b>Prompts</b>
            <input
              value={q}
              onChange={(e) => Q(e.target.value)}
              placeholder="Search templates…"
            />
            {templates.map(
              ([name], i) =>
                name.toLowerCase().includes(q.toLowerCase()) && (
                  <button
                    style={{ display: 'block', marginTop: 5 }}
                    key={name}
                    aria-pressed={i === at}
                    onClick={() => {
                      D('')
                      A(i)
                    }}
                  >
                    {name}
                  </button>
                ),
            )}
          </div>
          <div>
            <b>{templates[at][0]}</b>
            <br />
            <br />
            {parts.map((t, i) =>
              i % 2 ? (
                <input
                  aria-label={'Variable ' + i}
                  key={i}
                  style={{
                    width: (values[at + '-' + i] ?? t).length + 3 + 'ch',
                    background: '#4477dd44',
                    padding: 4,
                  }}
                  value={values[at + '-' + i] ?? t}
                  onChange={(e) => {
                    V({ ...values, [at + '-' + i]: e.target.value })
                    D('')
                  }}
                />
              ) : (
                t
              ),
            )}
            <hr />
            <small>PREVIEW</small>
            <p className="box">{text}</p>
          </div>
        </div>
        <hr />
        <Row>
          <small>~{Math.ceil(text.length / 4)} tokens</small>
          <button
            className="push"
            onClick={async () => {
              await navigator.clipboard.writeText(text)
              D('Copied')
            }}
          >
            {done || 'Copy'}
          </button>
          <button
            className="primary"
            onClick={() => {
              onAction?.(text)
              D('Selected')
            }}
          >
            Use prompt →
          </button>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-rate-limit-planner {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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

export default function RateLimitPlanner() {
  const [times, set] = useState([3, 8, 9, 12]),
    loads = [46, 82, 74, 36],
    colors = ['#888', '#ad71ef', '#41bfb7', '#e549a0']
  const values = Array.from({ length: 49 }, (_, i) =>
      times.reduce(
        (sum, t, k) =>
          sum + loads[k] * Math.max(0, 1 - Math.abs(t - i / 2) / 3),
        0,
      ),
    ),
    peak = Math.round(Math.max(...values))
  return (
    <div className="demo-rate-limit-planner">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>Rate limit</b>
          <span className={'end ' + (peak > 120 ? 'bad' : 'ok')}>
            Peak {peak}k
          </span>
          <button className="tile" onClick={() => set([3, 8, 13, 18])}>
            Spread out
          </button>
        </div>
        <small>4 runs · 41M tokens · 120k / min</small>
        <svg viewBox="0 0 500 150">
          <path d="M110 44H495" stroke="salmon" strokeDasharray="2 4" />
          <polyline
            points={values
              .map((v, i) => 110 + i * 8 + ',' + (140 - v * 0.8))
              .join(' ')}
            fill="none"
            stroke="#ba80ff"
            strokeWidth="2"
          />
          <text x="69" y="48" fill="salmon" fontSize="11">
            120k
          </text>
        </svg>
        {times.map((t, i) => (
          <label className="row" key={i}>
            <span style={{ width: '25%' }}>
              {
                [
                  'Inbox triage',
                  'Lead research',
                  'Report writer',
                  'Code review',
                ][i]
              }
            </span>
            {(6 + t) % 24}:00
            <input
              className="grow"
              style={{ accentColor: colors[i] }}
              type="range"
              min="0"
              max="22"
              value={t}
              onChange={(e) =>
                set(times.map((v, k) => (i === k ? +e.target.value : v)))
              }
            />
            {loads[i]}k
          </label>
        ))}
        <small>
          {peak > 120
            ? 'Over limit · separate overlapping runs'
            : 'All runs under limit'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-reasoning-summary {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
export default function ReasoningSummary() {
  const [open, toggle] = useState(false),
    [focus, set] = useState(-1),
    times = [3.3, 2.2, 1.6, 1.8],
    colors = ['#ff4e3a', '#e4b822', '#60c794', '#239eff']
  return (
    <div className="demo-reasoning-summary">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <span className="mark">⠿</span>Reasoning<b className="end">8.9s</b>
        </div>
        <div className="row" style={{ gap: 2, margin: '10px 0' }}>
          {times.map((v, i) => (
            <div key={v} style={{ flex: v }}>
              <Bar value={100} color={colors[i]} height={8} />
            </div>
          ))}
        </div>
        <div className="grid">
          {['Search', 'Analyze', 'Code', 'Test'].map((x, i) => (
            <button
              key={x}
              className="row"
              aria-pressed={focus === i}
              onClick={() => set(focus === i ? -1 : i)}
            >
              <span style={{ color: colors[i] }}>◈</span>
              {x}
              <b className="end">{times[i]}s</b>
            </button>
          ))}
        </div>
        <div className="rule stack">
          {['Claude Opus 5.5', 'Grok 5', 'GPT-5.5'].map((x, i) => (
            <div
              className="row"
              key={x}
              style={{
                opacity: focus === -1 || Math.min(2, focus) === i ? 1 : 0.4,
              }}
            >
              ✦ {x}
              <small className="end">
                {['Researching 3.3s', 'Analyzing 2.2s', 'Solving 3.4s'][i]}
              </small>
            </div>
          ))}
        </div>
        <button className="rule" onClick={() => toggle(!open)}>
          ◉ ◈ ◍ ◇　Searched 24 sources　☷
        </button>
        {open && <small>GitHub · 9　Notion · 6　Linear · 5　Figma · 4</small>}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-repo-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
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
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
export default function RepoMap() {
  const [filter, set] = useState(-1),
    [file, select] = useState(null),
    files =
      'layout.tsx page.ts page.tsx auth.ts session.ts auth.test.ts session.test.ts home.tsx route.ts login.spec.ts LoginForm.tsx Sidebar.tsx Dialog.tsx api.ts db.ts auth.md package.json Header.tsx Toast.tsx utils.ts setup.md README.md index.ts'.split(
        ' ',
      ),
    colors = ['#3b3248', '#2a4049', '#32433c', '#2d2d30']
  return (
    <div className="demo-repo-map">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>▱ acme/web</b>
          <small>feat/token-refresh</small>
          <small className="end">12 of 23 files changed</small>
        </div>
        <Tabs
          value={filter}
          onChange={(i) => set(filter === i ? -1 : i)}
          labels={['⠿ Auth agent', '⠿ UI agent', '⠿ Test agent']}
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(9,minmax(0,1fr))',
            gridAutoFlow: 'dense',
            gridAutoRows: 43,
            gap: 3,
          }}
        >
          {files.map((f, i) => {
            const a = i % 2 ? 3 : i % 3
            return (
              <button
                key={f}
                className="clip"
                style={{
                  gridColumn: 'span ' + (i % 3 === 0 ? 2 : 1),
                  gridRow: 'span ' + (i % 4 < 2 ? 2 : 1),
                  background: colors[a],
                  padding: 4,
                  opacity: filter < 0 || filter === a ? 1 : 0.4,
                  outline: file === i ? '1px dashed #569cff' : 'none',
                }}
                onClick={() => select(i)}
              >
                {f}
                <br />
                <small>
                  {a === 3 ? 90 + i * 7 + ' lines' : '+' + (i + 12) + ' −' + i}
                </small>
              </button>
            )
          })}
        </div>
        {file !== null && (
          <small>
            src/{files[file]} · {90 + file * 7} lines
          </small>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-rerank-list {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 390px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
export default function RerankList() {
  const [step, control] = usePlayback(1, 6, 1300),
    [selected, set] = useState(-1),
    rows = [
      'Billing › Payment methods',
      'Billing › Pending holds',
      'Pricing',
      'Charged twice on the 1st',
      'Refunds',
      'Invoices › Proration',
    ],
    scores = [0.22, 0.93, 0.12, 0.98, 0.62, 0.34],
    order = [0, 1, 2, 3, 4, 5]
  if (step === 6) order.sort((a, b) => scores[b] - scores[a])
  return (
    <div className="demo-rerank-list">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Reranker</b>
          <small className="end">Reranking {step}/6</small>
          {control}
        </div>
        <b>⌕　Why was my card charged twice?</b>
        <div className="tile stack">
          <small>6 chunks　　　　　　Relevance</small>
          {order.map((i, k) => (
            <button
              className="row"
              key={i}
              aria-pressed={selected === i}
              onClick={() => set(i)}
              style={{
                borderTop:
                  step === 6 && k === 3 ? '1px dashed #56bcff' : 'none',
                opacity: step === 6 && k > 2 ? 0.5 : 1,
              }}
            >
              {k + 1}
              <div className="grow">
                <b>{rows[i]}</b>
                <div className={selected === i ? '' : 'clip'}>
                  <small>
                    {
                      [
                        'Add a card under Settings → Billing.',
                        'A pending hold may appear beside the charge.',
                        'Plans are billed monthly.',
                        'One charge was temporary and disappeared.',
                        'Refunds take 5–10 business days.',
                        'Mid-month upgrades add prorated charges.',
                      ][i]
                    }
                  </small>
                </div>
              </div>
              <div style={{ width: '12%' }}>
                <Bar
                  value={scores[i] * 100}
                  color={i < step ? '#368fdb' : '#666'}
                />
              </div>
              {scores[i].toFixed(2)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-response-stream {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 16px/1.45 "Inter Variable",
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
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
export default function ResponseStream() {
  const [text, edit] = useState(''),
    [queue, save] = useState(''),
    [mode, set] = useState(1),
    [steer, send] = useState(''),
    [ask, toggle] = useState(true)
  const words =
    'Roll the new billing page out in three steps. First, ship it behind a flag to the internal team for a week and monitor checkout completion. Next, enable it for 5% of customers. Compare errors and payment success rates against the old page. Finally, increase traffic in stages while keeping rollback available.'.split(
      ' ',
    )
  const [step, advance, reset] = usePlayback(20, words.length, 340)
  return (
    <div className="demo-response-stream">
      <style>{styles}</style>
      <div
        className="stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && advance.props.children === 'Pause')
            advance.props.onClick()
        }}
      >
        <div className="tile end" style={{ maxWidth: '80%', marginBottom: 15 }}>
          How should we roll out the new billing page?
        </div>
        <div className="row">
          <span className="mark">⠿</span>
          <b>Atlas</b>
          <span className="mute">
            {step === words.length
              ? 'Done'
              : advance.props.children === 'Pause'
                ? 'Writing'
                : 'Stopped'}
          </span>
        </div>
        <div style={{ marginLeft: 24 }}>
          {words.slice(0, step).join(' ')}
          <span className="blue">{step < words.length ? ' ▏' : ''}</span>
          {steer && <p className="blue">↳ {steer}</p>}
        </div>
        <div className="row" style={{ marginLeft: 24 }}>
          <button className="tile" onClick={advance.props.onClick}>
            {advance.props.children === 'Pause'
              ? '□ Stop　Esc'
              : advance.props.children}
          </button>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-review-center {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
  & .center {
    text-align: center;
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
export default function ReviewCenter() {
  const tasks = [
      'Redline §7.2 Limitation of liability',
      'Pay INV-2207 from Acme',
      'Split customers.name into fields',
      'Rotate the Stripe API keys',
      'Refund order #4821 for Maya',
      'Tag 14 tickets as Billing',
      'Bump stripe-js to 4.2.1',
      'Post release notes',
    ],
    [queue, save] = useState(tasks.map((_, i) => i)),
    [filter, set] = useState(0),
    [editing, edit] = useState(false),
    [drafts, update] = useState([
      'Each party’s total liability is limited to fees paid in the 24 months before the claim.',
      'Invoice for $240 due Friday.',
      'Backfill first and last name fields.',
      'Prepare replacement keys and verify integration.',
      'Return $38 to the original card.',
      'Apply the billing label to selected conversations.',
      'Update package and run checkout tests.',
      'Share the draft with the product team.',
    ])
  const shown = queue.filter(
      (i) =>
        filter === 0 ||
        (filter === 1 && i === 0) ||
        (filter === 2 && [1, 3, 4].includes(i)),
    ),
    current = shown[0],
    [action, log] = useState('')
  function decide(x) {
    if (current === undefined) return
    edit(false)
    log(x + ' · ' + tasks[current])
    save([
      ...queue.filter((i) => i !== current),
      ...(x === 'Skipped' ? [current] : []),
    ])
  }
  return (
    <div className="demo-review-center">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (editing) return
          const key = e.key.toLowerCase()
          if (key === 'e') edit(true)
          else if (['a', 'r', 's'].includes(key))
            decide({ a: 'Approved', r: 'Rejected', s: 'Skipped' }[key])
        }}
      >
        <div className="row">
          <b>◉ Review center</b>
          <small>{8 - queue.length} of 8 reviewed · oldest 14m</small>
        </div>
        <div
          className="rule grid mobile-stack"
          style={{ gridTemplateColumns: 'minmax(0,36%) minmax(0,1fr)' }}
        >
          <div className="stack">
            <Tabs
              labels={['All', 'High risk', 'Unsure']}
              value={filter}
              onChange={set}
            />
            {shown.map((i) => (
              <button
                key={i}
                className="clip"
                aria-pressed={i === current}
                onClick={() => {
                  edit(false)
                  save([i, ...queue.filter((k) => k !== i)])
                }}
              >
                ✦　{tasks[i]}
              </button>
            ))}
          </div>
          {current !== undefined ? (
            <div className="stack tile">
              <b>
                {
                  [
                    'Legal',
                    'Finance',
                    'Data',
                    'Ops',
                    'Support',
                    'Triage',
                    'Coder',
                    'Writer',
                  ][current]
                }{' '}
                agent
              </b>
              <p>{tasks[current]}</p>
              <small>
                {current === 0
                  ? 'Why · Northwind requested unlimited liability. The playbook caps it at twelve months.'
                  : 'Review this proposed action before continuing.'}
              </small>
              {editing ? (
                <textarea
                  autoFocus
                  rows={4}
                  value={drafts[current]}
                  onChange={(e) =>
                    update(
                      drafts.map((s, i) =>
                        current === i ? e.target.value : s,
                      ),
                    )
                  }
                />
              ) : (
                <p>{drafts[current]}</p>
              )}
              <div className="row wrap">
                <button className="strong" onClick={() => decide('Approved')}>
                  Approve
                </button>
                <button onClick={() => edit(!editing)}>
                  {editing ? 'Save' : 'Edit'}
                </button>
                <button onClick={() => decide('Rejected')}>Reject</button>
                <button onClick={() => decide('Skipped')}>Skip</button>
              </div>
            </div>
          ) : (
            <small>Queue clear</small>
          )}
        </div>
        <small>{action}</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-rewind-branches {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 620px;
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
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .blue {
    color: #59adff;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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
export default function RewindBranches() {
  const [step, control, reset] = usePlayback(23, 33),
    [branch, set] = useState(1)
  return (
    <div className="demo-rewind-branches">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>↶　Migrate billing to Stripe v2</b>
          <small>Attempt {branch + 1}</small>
          <span className="end">0:{step} / 0:33</span>
          {control}
        </div>
        <div className="chart stack rule" style={{ minHeight: 165 }}>
          <small>0:00　　　　　 0:10　　　　　 0:20　　　　　　 0:30</small>
          <b>⠿ Attempt 1</b>
          <div className="row wrap">
            {[
              'Read schema',
              'Write migration',
              'Run migration',
              'Drop old table',
            ].map((x, i) => (
              <button
                className={i < 2 ? 'blue tile' : 'mute tile'}
                key={x}
                onClick={() => {
                  set(branch + 1)
                  reset(5 + i * 6)
                }}
              >
                {x}
              </button>
            ))}
            <small className="bad">× 12 tests fail</small>
          </div>
          <div style={{ marginLeft: '37%', color: '#c78bff' }}>
            ╰── Attempt {branch + 1}
            <div className="tile">
              {step < 20
                ? 'Add backfill'
                : step < 33
                  ? 'Run migration'
                  : '✓ Tests passed'}
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: (step / 40) * 100 + '%',
              height: '100%',
              borderLeft: '1px solid #438ad1',
              pointerEvents: 'none',
            }}
          />
        </div>
        <div className="tile stack">
          <small>Context　200k window</small>
          {[49, 46, branch > 1 ? 38 : 0].map((v, i) => (
            <div className="row" key={i}>
              ⠿ Attempt {i + 1}
              <div className="grow">
                <Bar value={v / 2} color={i ? '#8766a5' : '#428fcd'} />
              </div>
              {v}k
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
