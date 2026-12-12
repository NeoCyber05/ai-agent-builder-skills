System.register([],(function(e,t){"use strict";return{execute:(function(){e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-petri-net {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
              gridTemplateColumns: 'repeat(3,1fr)',
              minWidth: 450,
              gap: '18px 12%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={[
                [20, 16, 45, 50],
                [20, 50, 45, 50],
                [20, 84, 45, 84],
                [58, 50, 80, 50],
                [58, 84, 80, 50],
              ]}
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
                  className="node stack"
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
                    ⠿{' '}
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-plan-vs-actual {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 585px;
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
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

export default function PlanVsActual() {
  const [focus, set] = useState(-1),
    planned = [20, 40, 60, 30, 45, 35, 15],
    actual = [16, 52, 85, 28, 38, 55, 14]
  return (
    <div className="demo-plan-vs-actual">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>☷ Plan vs actual</b>
          <small>Ship the pricing page</small>
          <span className="end">3:32 / 2:55</span>
          <span className="warn">+38s behind</span>
        </div>
        <div className="rule">
          <div className="row">
            <small>STEP</small>
            <small className="end">
              0:30　　 1:00　　 1:30　　 2:00　　 2:30　　 3:00
            </small>
          </div>
          {[
            'Read the brief',
            'Draft the copy',
            'Build the layout',
            'Write the tests',
            'Wire up Stripe',
            'Run tests and fix',
            'Open the pull request',
          ].map((x, i) => {
            const delta = actual[i] - planned[i]
            return (
              <button
                className="row"
                key={x}
                aria-pressed={i === focus}
                onClick={() => set(i)}
                style={{ width: '100%' }}
              >
                <span style={{ width: '29%' }}>✓ {x}</span>
                <div className="grow chart" style={{ height: 18 }}>
                  <div
                    style={{
                      position: 'absolute',
                      top: 4,
                      left: [0, 7, 7, 28, 39, 55, 72][i] + '%',
                      height: 11,
                      width: actual[i] / 2.7 + '%',
                      background: delta > 0 ? '#835022' : '#564568',
                      outline: '1px dashed #888',
                    }}
                  />
                </div>
                <small className={delta > 0 ? 'warn' : 'ok'}>
                  {delta > 0 ? '+' : ''}
                  {delta}s
                </small>
              </button>
            )
          })}
        </div>
        <small className="rule">
          {focus < 0
            ? '▢ Plan　■ Actual　■ Over plan　　ETA 3:33'
            : 'Planned ' + planned[focus] + 's · Actual ' + actual[focus] + 's'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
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
export default function ProjectCard({ onAction }) {
  const [open, O] = useState(false),
    [done, D] = useState([0, 1, 2])
  return (
    <div className="ex-project-card" style={{ width: '100%', maxWidth: 390 }}>
      <style>{\`.ex-project-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-project-card *{box-sizing:border-box;min-width:0}
.ex-project-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-project-card :is(button,select,summary){cursor:pointer}
.ex-project-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-project-card button:hover,.ex-project-card button[aria-pressed=true]{background:#8883}
.ex-project-card button:disabled{opacity:.4;cursor:default}
.ex-project-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-project-card .primary:hover{opacity:.84}
.ex-project-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-project-card .r+.r{margin-top:9px}
.ex-project-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-project-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-project-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-project-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-project-card .tabs button[aria-pressed=true],.ex-project-card .tabs button:hover{color:inherit;background:#8883}
.ex-project-card small,.ex-project-card .quiet{color:var(--dim);font-weight:430}
.ex-project-card small{font-size:11.5px}
.ex-project-card .push{margin-left:auto}
.ex-project-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-project-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-project-card progress{accent-color:var(--blue)}
.ex-project-card :is(h2,h3,p){margin:0}
.ex-project-card button svg{flex:none}
.ex-project-card option{background:var(--plate)}
@container(max-width:620px){.ex-project-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-project-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-project-card *{animation:none!important;transition:none!important}}
\`}</style>
      <div
        className="box"
        onPointerEnter={() => O(true)}
        onPointerLeave={() => O(false)}
      >
        <button
          onClick={() => O(true)}
          style={{
            textAlign: 'left',
            width: '100%',
            background: 'none',
            border: 0,
            padding: 0,
          }}
        >
          <span
            style={{
              borderRadius: '50%',
              padding: 3,
              background:
                'conic-gradient(#249cff ' +
                done.length * 72 +
                'deg,#8884 0deg)',
            }}
          >
            <span
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 30,
                height: 30,
                background: 'var(--plate)',
                borderRadius: 30,
              }}
            >
              {done.length}
            </span>
          </span>
          <div>
            Onboarding flow
            <br />
            <Tag color="#ddb242">
              {done.length === 5 ? 'Complete' : 'In progress'}
            </Tag>{' '}
            <small>Due Oct 24</small>
          </div>
          <span className="push">Ⓜ Ⓙ Ⓟ</span>
        </button>
        {open && (
          <>
            <hr />
            {[
              'Outline milestones',
              'Prepare copy',
              'Create mockups',
              'Review forms',
              'Ship release',
            ].map((t, i) => (
              <label className="r" key={t}>
                <input
                  type="checkbox"
                  checked={done.includes(i)}
                  onChange={() =>
                    D(
                      done.includes(i)
                        ? done.filter((j) => j !== i)
                        : [...done, i],
                    )
                  }
                />
                {t}
              </label>
            ))}
            <button onClick={() => O(false)}>Close</button>
          </>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-prompt-history {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 540px;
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
  & .blue {
    color: #59adff;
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

export default function PromptHistory() {
  const [versions, set] = useState([
      'Draft a launch email for our new pricing',
      'Make it shorter',
      'Add a line about the free tier',
      'Make it more playful',
    ]),
    [active, select] = useState(-1)
  const [draft, edit] = useState('')
  return (
    <div className="demo-prompt-history">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⚯ Prompt history</b>
          <small>Launch email</small>
          <small className="end">
            {versions.length} prompts · {versions.length - 2} versions
          </small>
        </div>
        {versions.map((v, i) => (
          <div
            key={i}
            style={{
              borderLeft: '1px solid #438bd8',
              marginLeft: i > 2 ? 15 : 0,
            }}
          >
            <button
              className="row"
              style={{
                width: '100%',
                opacity: i > 0 && i < versions.length - 1 ? 0.56 : 1,
              }}
              onClick={() => {
                select(i)
                edit(v)
              }}
            >
              <span className="blue">⠿</span>
              {v}
              <small className="end wide">
                launch-email.docx　$0.0{(i % 4) + 1}
              </small>
            </button>
            {active === i && (
              <form
                className="row tile"
                onSubmit={(e) => {
                  e.preventDefault()
                  set([...versions, draft])
                  select(-1)
                }}
              >
                <input
                  className="grow"
                  value={draft}
                  required
                  onChange={(e) => edit(e.target.value)}
                />
                <button>Branch</button>
                <button type="button" onClick={() => select(-1)}>
                  ×
                </button>
              </form>
            )}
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
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
