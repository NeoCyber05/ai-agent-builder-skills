System.register([],(function(e,t){"use strict";return{execute:(function(){e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
\r
const styles = \`.demo-plan-vs-actual {\r
  container-type: inline-size;\r
  color-scheme: dark;\r
  max-width: 585px;\r
  width: 100%;\r
  margin: auto;\r
  color: #ededee;\r
  font:\r
    500 12px/1.45 "Inter Variable",\r
    Inter,\r
    system-ui,\r
    sans-serif;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
  text-align: left;\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(button, input, select, textarea) {\r
    font: inherit;\r
    color: inherit;\r
    letter-spacing: inherit;\r
    border: 0;\r
    background: transparent;\r
    border-radius: 6px;\r
    padding: 4px 7px;\r
    min-width: 0;\r
  }\r
  & button {\r
    text-align: inherit;\r
    cursor: pointer;\r
    transition: background 0.15s;\r
  }\r
  & button:hover,\r
  & button[aria-pressed="true"] {\r
    background-color: #ffffff14;\r
    color: white;\r
  }\r
  & button:disabled {\r
    opacity: 0.45;\r
    cursor: default;\r
  }\r
  & small {\r
    color: #a3a3aa;\r
    font-size: 0.9em;\r
  }\r
  & b {\r
    font-weight: 620;\r
  }\r
  & svg {\r
    flex-shrink: 0;\r
  }\r
  & .row {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    min-width: 0;\r
  }\r
  & .wrap {\r
    flex-wrap: wrap;\r
  }\r
  & .end {\r
    margin-left: auto;\r
  }\r
  & .grow {\r
    flex: 1;\r
    min-width: 0;\r
  }\r
  & .stack {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 7px;\r
  }\r
  & .panel {\r
    border: 1px solid #2c2c30;\r
    background: #1d1d1f;\r
    border-radius: 13px;\r
    padding: 14px;\r
    box-shadow: 0 3px 8px #0001;\r
  }\r
  & .rule {\r
    border-top: 1px solid #353539;\r
    padding-top: 10px;\r
    margin-top: 10px;\r
  }\r
  & .ok {\r
    color: #68d79b;\r
  }\r
  & .warn {\r
    color: #ffb455;\r
  }\r
  & .chart {\r
    position: relative;\r
    background: repeating-linear-gradient(\r
      90deg,\r
      #ffffff12 0 1px,\r
      transparent 1px 16.667%\r
    );\r
  }\r
\r
\r
& .timeline{display:grid;grid-template-columns:29% minmax(0,1fr) 36px;align-items:center;gap:6px;padding:0 4px;min-height:32px;text-align:left}\r
& .timeline>:last-child{text-align:right}\r
& .scale{display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}\r
& .scale small{font-size:10px}\r
& .timeline .chart{height:100%;min-height:32px}\r
& .timeline .chart::after{content:"";position:absolute;top:0;bottom:0;left:88.75%;border-left:1px solid #5eafea}\r
& .timeline .chart::before{content:"";position:absolute;top:0;bottom:0;left:72.92%;border-left:1px dashed #87858e}\r
& .duration,& .planned{position:absolute;top:50%;transform:translateY(-50%);height:11px;border-radius:3px}\r
& .planned{border:1px dashed #aba6b4;z-index:1;height:15px}\r
@container(max-width:410px){& .scale small:nth-child(even){visibility:hidden}& .timeline{font-size:11px}}\r
@container (max-width:460px) {\r
    & .panel {\r
      padding: 10px;\r
    }\r
    & .row {\r
      gap: 5px;\r
    }\r
    & .mobile-stack {\r
      grid-template-columns: 1fr;\r
      display: grid;\r
    }\r
    & .wide {\r
      display: none;\r
    }\r
  }\r
}\r
\`\r
\r
export default function PlanVsActual() {\r
  const [focus, set] = useState(-1),\r
    planned = [20, 40, 60, 30, 45, 35, 15],\r
    actual = [16, 52, 85, 28, 38, 55, 19]\r
  return (\r
    <div className="demo-plan-vs-actual">\r
      <style>{styles}</style>\r
      <div className="panel stack">\r
        <div className="row wrap">\r
          <b>☷ Plan vs actual</b>\r
          <small>Ship the pricing page</small>\r
          <span className="end">3:33 / 2:55</span>\r
          <span className="warn">+38s behind</span>\r
        </div>\r
        <div className="rule">\r
          <div className="timeline">\r
            <small>STEP</small>\r
            <div className="scale">\r
              {['0:00', '0:40', '1:20', '2:00', '2:40', '3:20'].map((t) => (\r
                <small key={t}>{t}</small>\r
              ))}\r
            </div>\r
            <small>Δ</small>\r
          </div>\r
          {[\r
            'Read the brief',\r
            'Draft the copy',\r
            'Build the layout',\r
            'Write the tests',\r
            'Wire up Stripe',\r
            'Run tests and fix',\r
            'Open the pull request',\r
          ].map((x, i) => {\r
            const delta = actual[i] - planned[i]\r
            return (\r
              <button\r
                className="timeline"\r
                key={x}\r
                aria-pressed={i === focus}\r
                onClick={() => set(i)}\r
                style={{ width: '100%' }}\r
              >\r
                <span>✓ {x}</span>\r
                <div className="chart">\r
                  <div\r
                    className="planned"\r
                    style={{\r
                      left: [0, 20, 20, 80, 80, 125, 160][i] / 2.4 + '%',\r
                      width: planned[i] / 2.4 + '%',\r
                    }}\r
                  />\r
                  <div\r
                    className="duration"\r
                    style={{\r
                      left: [0, 16, 16, 101, 101, 139, 194][i] / 2.4 + '%',\r
                      width: actual[i] / 2.4 + '%',\r
                      background:\r
                        'linear-gradient(to right,#805fb9 ' +\r
                        (planned[i] / actual[i]) * 100 +\r
                        '%,#c08038 0)',\r
                    }}\r
                  />\r
                </div>\r
                <small className={delta > 0 ? 'warn' : 'ok'}>\r
                  {delta > 0 ? '+' : ''}\r
                  {delta}s\r
                </small>\r
              </button>\r
            )\r
          })}\r
        </div>\r
        <small className="rule">\r
          {focus < 0\r
            ? '□ Plan　Actual · purple　Over plan · amber　　ETA 3:33'\r
            : 'Planned ' + planned[focus] + 's · Actual ' + actual[focus] + 's'}\r
        </small>\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
