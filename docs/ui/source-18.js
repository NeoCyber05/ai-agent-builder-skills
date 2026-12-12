System.register([],(function(e,t){"use strict";return{execute:(function(){e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-decision-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 610px;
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
  & .grow {
    flex: 1;
    min-width: 0;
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
  & .warn {
    color: #ffb455;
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
export default function DecisionTree() {
  const [choice, set] = useState(0),
    [answer, send] = useState('')
  const options = ['Offer 15% instead', 'Ask the VP', 'Accept 25%']
  const paths = [
    ['Only with 2 years · $71.4k', 'One year · renews at full price'],
    ['Send the call notes', 'Share usage and margin'],
    ['$63k a year · needs sign-off'],
  ]
  return (
    <div className="demo-decision-tree">
      <style>{styles}</style>
      <div className="stack">
        <b>
          ⚯　Decisions　<small>2 waiting for you</small>
        </b>
        <div
          className="row mobile-stack"
          style={{
            gap: 22,
            position: 'relative',
            isolation: 'isolate',
            minHeight: 260,
          }}
        >
          <Wires
            paths={[
              [24, 50, 44, 30],
              [24, 50, 44, 50],
              [24, 50, 44, 70],
              [50, 30 + choice * 20, 84, 50],
            ]}
          />
          <div className="node grow">
            <span className="warn">Medium risk</span>
            <p>Sales agent</p>
            <b>
              Acme wants 25% off their $84k renewal or they’ll switch. How
              should I respond?
            </b>
            <p className="mute">Renewal in 9 days · 212 seats</p>
          </div>
          <div className="stack grow">
            {options.map((a, i) => (
              <button
                className="node"
                key={a}
                aria-pressed={choice === i}
                onClick={() => set(i)}
              >
                {i + 1}　{a}
                {!i && <div className="blue">Agent’s pick</div>}
              </button>
            ))}
            <input
              placeholder="4　Other…"
              onKeyDown={(e) => e.key === 'Enter' && send(e.target.value)}
            />
          </div>
          <div className="stack grow">
            <small>
              {
                [
                  'Tie it to a longer contract?',
                  'What should I send?',
                  'Approval',
                ][choice]
              }
            </small>
            {paths[choice].map((v) => (
              <button className="tile" key={v} onClick={() => send(v)}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <small>
          {answer ? 'Selected · ' + answer : 'Pick a branch, then a response'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-deep-research-progress {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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
export default function DeepResearchProgress() {
  const [step, control] = usePlayback(6, 10, 2500),
    [selected, set] = useState(null)
  const current = selected ?? Math.min(9, step),
    count = Math.floor(step / 2)
  return (
    <div className="demo-deep-research-progress">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Research agent</b>
          <small>Claude Opus 5.5</small>
          <span className="end">1:26</span>
          {control}
        </div>
        <div
          className="grid"
          style={{ position: 'relative', isolation: 'isolate', gap: '8%' }}
        >
          <Wires
            paths={[
              [40, 10 + current * 9, 60, 15 + Math.floor(current / 2) * 18],
            ]}
          />
          <div className="stack">
            <small>Sources</small>
            {[
              'Agentforce pricing',
              'Breeze agents and credits',
              'Notion AI in Business',
              'Agents in Linear',
              'Fin’s price per resolution',
              'Agentic pricing report',
              'API pricing',
              'Claude pricing',
              'Customer support',
              'Credit benchmarks',
            ].map((x, i) => (
              <button
                key={x}
                aria-pressed={current === i}
                onClick={() => set(current === i ? null : i)}
              >
                {i < step ? '✓' : '◌'}　{x}
              </button>
            ))}
          </div>
          <div className="stack">
            <small>Report</small>
            {[
              'Pricing models in use',
              'What the big platforms charge',
              'Paying per outcome',
              'Model costs and margins',
              'What to recommend',
            ].map((x, i) => (
              <button
                className="node grow"
                key={x}
                aria-pressed={Math.floor(current / 2) === i}
                onClick={() => set(i * 2)}
              >
                {i + 1}　{x}
                <br />
                <small>
                  {i < count
                    ? '✓ 520 words'
                    : i === count
                      ? 'Writing…'
                      : 'Waiting for sources'}
                </small>
              </button>
            ))}
          </div>
        </div>
        <div className="rule">
          Sources {step}/10　Citations {step * 2}　Words {count * 520}　　
          {count}/5 sections
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-delegate-board {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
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

export default function DelegateBoard() {
  const tasks = [
      'Write release notes',
      'Fix flaky checkout test',
      'Summarize churn calls',
      'Update pricing page',
      'Clean up CRM duplicates',
    ],
    minutes = [12, 20, 15, 10, 18]
  const [owners, assign] = useState([-1, -1, -1, -1, -1]),
    [active, set] = useState(0)
  function place(i, target) {
    assign(owners.map((v, k) => (i === k ? target : v)))
  }
  return (
    <div className="demo-delegate-board">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>✦　Delegate</b>
          <small>Drag a task onto an agent</small>
          <button
            className="end"
            onClick={() => {
              const load = [8, 0, 24, 0]
              assign(
                minutes.map((m) => {
                  const i = load.indexOf(Math.min(...load))
                  load[i] += m
                  return i
                }),
              )
            }}
          >
            Auto ◉
          </button>
        </div>
        <div className="row rule" style={{ alignItems: 'stretch' }}>
          <div className="tile stack" style={{ width: '37%' }}>
            Unassigned　{owners.filter((x) => x < 0).length}
            {tasks.map(
              (x, i) =>
                owners[i] < 0 && (
                  <button
                    className="node"
                    key={x}
                    draggable
                    onDragStart={(e) =>
                      e.dataTransfer.setData('text/plain', String(i))
                    }
                    aria-pressed={active === i}
                    onClick={() => set(i)}
                  >
                    {x}
                    <br />
                    <small>~{minutes[i]} min</small>
                  </button>
                ),
            )}
          </div>
          <div className="stack grow">
            <small>Agents</small>
            {['Researcher', 'Writer', 'Coder', 'Ops'].map((name, i) => {
              const busy =
                [8, 0, 24, 0][i] +
                minutes.reduce((s, m, k) => s + (owners[k] === i ? m : 0), 0)
              return (
                <div
                  className="grow"
                  key={name}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) =>
                    place(Number(e.dataTransfer.getData('text/plain')), i)
                  }
                >
                  <button
                    className="row"
                    style={{ width: '100%' }}
                    onClick={() => place(active, i)}
                  >
                    ✦ {name}
                    <small className="end">
                      {busy ? busy + ' min queued' : 'Free'}
                    </small>
                  </button>
                  <small>
                    {
                      [
                        'Competitor scan',
                        '',
                        'Refactor auth · Upgrade SDK',
                        '',
                      ][i]
                    }
                  </small>
                  {tasks.map(
                    (x, k) =>
                      owners[k] === i && (
                        <button
                          className="blue"
                          key={x}
                          onClick={() => place(k, -1)}
                        >
                          {x} ×
                        </button>
                      ),
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-diff-timeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 550px;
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
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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
export default function DiffTimeline() {
  const [file, set] = useState(1)
  return (
    <div className="demo-diff-timeline">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Frontend agent · PR #214</b>
          <b className="end ok">+222</b>
          <b className="bad">−74</b>
        </div>
        <small>
          Editing{' '}
          {
            [
              'app/page.tsx',
              'components/landing-page.tsx',
              'components/hero.tsx',
              'components/pricing.tsx',
              'lib/brand.ts',
              'app/layout.tsx',
            ][file]
          }
        </small>
        <svg viewBox="0 0 500 170">
          {[20, 60, 100, 140].map((y) => (
            <path
              key={y}
              d={'M0 ' + y + 'h500'}
              stroke="#444"
              strokeDasharray="2 4"
            />
          ))}
          {[
            '0,140 30,130 50,100 90,98 120,77 190,74 210,65 280,61 310,49 337,49 355,40',
            '0,140 90,140 104,128 160,125 177,120 230,120 245,117 308,117 339,108 355,108',
          ].map((p, i) => (
            <polyline
              points={p}
              key={p}
              stroke={i ? 'salmon' : '#70db9b'}
              fill="none"
              strokeWidth="2"
            />
          ))}
        </svg>
        {[
          'app/page.tsx',
          'components/landing-page.tsx',
          'components/hero.tsx',
          'components/pricing.tsx',
          'lib/brand.ts',
          'app/layout.tsx',
        ].map((x, i) => {
          let a = [36, 74, 70, 26, 16, 0][i],
            b = [10, 14, 6, 40, 4, 0][i]
          return (
            <button
              key={x}
              className="row"
              aria-pressed={file === i}
              onClick={() => set(i)}
            >
              <span className="grow clip">{x}</span>
              <div style={{ width: '36%' }}>
                <Bar
                  value={a + b}
                  color={
                    'linear-gradient(90deg,#68be8c ' +
                    (a * 100) / (a + b || 1) +
                    '%,salmon 0)'
                  }
                />
              </div>
              <span className="ok">+{a}</span>
              <span className="bad">−{b}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useEffect } from 'react'
import { Files, File } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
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
export default function Dropzone({ onAction }) {
  const [files, F] = useState([
    { name: 'Q3 Report.pdf', size: 1540000, pct: 100 },
    { name: 'Product Demo.mp4', size: 31e6, pct: 0 },
  ])
  const [drag, D] = useState(false)
  const add = (ls) => {
    const next = Array.from(ls).map((f) => ({
      name: f.name,
      size: f.size,
      pct: 0,
    }))
    F((a) => [...a, ...next])
    onAction?.(ls)
  }
  useEffect(() => {
    if (!files.some((x) => x.pct < 100 && x.size <= 25e6)) return
    const t = setTimeout(
      () =>
        F((prev) =>
          prev.map((x) =>
            x.size > 25e6 ? x : { ...x, pct: Math.min(100, x.pct + 8) },
          ),
        ),
      160,
    )
    return () => clearTimeout(t)
  }, [files])
  return (
    <div className="ex-dropzone" style={{ width: '100%', maxWidth: 450 }}>
      <style>{\`.ex-dropzone{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-dropzone *{box-sizing:border-box;min-width:0}
.ex-dropzone :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-dropzone :is(button,select,summary){cursor:pointer}
.ex-dropzone button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-dropzone button:hover,.ex-dropzone button[aria-pressed=true]{background:#8883}
.ex-dropzone button:disabled{opacity:.4;cursor:default}
.ex-dropzone .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-dropzone .primary:hover{opacity:.84}
.ex-dropzone .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-dropzone .r+.r{margin-top:9px}
.ex-dropzone .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-dropzone .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-dropzone .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-dropzone .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-dropzone .tabs button[aria-pressed=true],.ex-dropzone .tabs button:hover{color:inherit;background:#8883}
.ex-dropzone small,.ex-dropzone .quiet{color:var(--dim);font-weight:430}
.ex-dropzone small{font-size:11.5px}
.ex-dropzone .push{margin-left:auto}
.ex-dropzone .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-dropzone hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-dropzone progress{accent-color:var(--blue)}
.ex-dropzone :is(h2,h3,p){margin:0}
.ex-dropzone button svg{flex:none}
.ex-dropzone option{background:var(--plate)}
@container(max-width:620px){.ex-dropzone .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-dropzone .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-dropzone *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <label
          style={{
            display: 'grid',
            placeItems: 'center',
            gap: 8,
            padding: 28,
            border: '2px dashed #8885',
            borderRadius: 12,
            background: drag ? '#3baaff22' : '',
            cursor: 'pointer',
          }}
          onDragOver={(e) => {
            e.preventDefault()
            D(true)
          }}
          onDragLeave={() => D(false)}
          onDrop={(e) => {
            e.preventDefault()
            D(false)
            add(e.dataTransfer.files)
          }}
        >
          <Files size={28} />
          <b>Drop files here or browse</b>
          <small>Up to 25 MB each · local preview</small>
          <input
            style={{ width: '100%' }}
            type="file"
            multiple
            onChange={(e) => add(e.target.files)}
          />
        </label>
        {files.map((x, i) => (
          <div key={i}>
            <hr />
            <Row>
              <File size={17} />
              <div>
                {x.name}
                <br />
                <small>{(x.size / 1e6).toFixed(2)} MB</small>
              </div>
              <span className="push">
                {x.size > 25e6
                  ? 'Too large'
                  : x.pct === 100
                    ? '✓'
                    : x.pct + '%'}
              </span>
              <button onClick={() => F(files.filter((_, j) => i !== j))}>
                ×
              </button>
            </Row>
            {x.size <= 25e6 && x.pct < 100 && <Meter v={x.pct} />}
          </div>
        ))}
        <hr />
        <Row>
          {files.filter((x) => x.pct === 100).length} of {files.length} ready
          <button className="push" onClick={() => F([])}>
            Clear
          </button>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { ChartColumn } from 'lucide-react'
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
export default function ExperimentCard({ onAction }) {
  const [metric, M] = useState(0),
    [winner, W] = useState(null)
  const values = [
    [4.2, 4.7],
    [28, 34],
    [23, 21],
  ][metric]
  return (
    <div
      className="ex-experiment-card"
      style={{ width: '100%', maxWidth: 380 }}
    >
      <style>{\`.ex-experiment-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-experiment-card *{box-sizing:border-box;min-width:0}
.ex-experiment-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-experiment-card :is(button,select,summary){cursor:pointer}
.ex-experiment-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-experiment-card button:hover,.ex-experiment-card button[aria-pressed=true]{background:#8883}
.ex-experiment-card button:disabled{opacity:.4;cursor:default}
.ex-experiment-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-experiment-card .primary:hover{opacity:.84}
.ex-experiment-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-experiment-card .r+.r{margin-top:9px}
.ex-experiment-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-experiment-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-experiment-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-experiment-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-experiment-card .tabs button[aria-pressed=true],.ex-experiment-card .tabs button:hover{color:inherit;background:#8883}
.ex-experiment-card small,.ex-experiment-card .quiet{color:var(--dim);font-weight:430}
.ex-experiment-card small{font-size:11.5px}
.ex-experiment-card .push{margin-left:auto}
.ex-experiment-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-experiment-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-experiment-card progress{accent-color:var(--blue)}
.ex-experiment-card :is(h2,h3,p){margin:0}
.ex-experiment-card button svg{flex:none}
.ex-experiment-card option{background:var(--plate)}
@container(max-width:620px){.ex-experiment-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-experiment-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-experiment-card *{animation:none!important;transition:none!important}}
.ex-experiment-card .box{transition:box-shadow .3s}.ex-experiment-card .box:hover{box-shadow:0 12px 35px #0003}\`}</style>
      <div className="box">
        <Row>
          <ChartColumn size={22} />
          <b>Signup button copy</b>
          <Tag color="#5dbd83">{winner || 'Running'}</Tag>
        </Row>
        <p style={{ margin: '10px 0' }}>
          <small>Day 9 of 14</small>
        </p>
        <Tabs names="Conversion|Revenue|Bounce" value={metric} set={M} />
        {['Start free trial', 'Try it free'].map((t, i) => (
          <button
            key={t}
            style={{
              width: '100%',
              display: 'block',
              marginTop: 10,
              textAlign: 'left',
            }}
            onClick={() => {
              W('Winner ' + (i ? 'B' : 'A'))
              onAction?.(i)
            }}
          >
            <Row>
              <Tag>{i ? 'B' : 'A'}</Tag>
              {t}
              <span className="push">
                {values[i]}
                {metric === 1 ? ' USD' : '%'}
              </span>
            </Row>
            <br />
            <Meter
              v={(values[i] / Math.max(...values)) * 100}
              color={i ? '#35a6ed' : '#888'}
            />
          </button>
        ))}
        <hr />
        <small>Pick a winner</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-extraction-review {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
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
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
export default function ExtractionReview() {
  const [field, set] = useState(0),
    [cases, save] = useState([
      'vendor_id · V-1128 → V-1182',
      'plan · Starter → Growth',
    ]),
    [doc, select] = useState(0)
  const fields = [
      'order_id',
      'product',
      'issue',
      'wants_refund',
      'email',
      'order_total',
      'photo_attached',
    ],
    values = [
      [
        '48213',
        'Glass lamp',
        'damaged',
        'true',
        'sam@ortega.example',
        '189.00',
        'Not in input',
      ],
      [
        '20418',
        'Desk',
        'late',
        'false',
        'alex@acme.example',
        '240.00',
        'Not in input',
      ],
      [
        '29105',
        'Monitor',
        'damaged',
        'true',
        'mia@acme.example',
        '300.00',
        'Not in input',
      ],
    ][doc],
    colors = [
      '#50b8ff',
      '#b686ff',
      '#46cba8',
      '#ff9830',
      '#ea5a98',
      '#aaa',
      '#aaa',
    ]
  return (
    <div className="demo-extraction-review">
      <style>{styles}</style>
      <div className="stack">
        <Tabs
          labels={['Broken lamp', 'Invoice INV-20418', 'Acme MSA v3']}
          value={doc}
          onChange={select}
        />
        <div
          className="row mobile-stack"
          style={{ gap: '6%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={colors
              .slice(0, 5)
              .map((c, j) => [
                30,
                45 + j * 3,
                37,
                18 + j * 12,
                c,
                j === field ? 2 : 1,
              ])}
          />
          <div className="grow node">
            <b>▣　Intercom</b>
            <small>　Input</small>
            <div className="tile">
              <b>My order arrived {values[2]}</b>
              <p>Sam Ortega · Order help · 2m ago</p>Hey, my order{' '}
              {values.slice(0, 3).map((v, j) => (
                <button
                  style={{ color: colors[j] }}
                  key={v}
                  aria-pressed={field === j}
                  onClick={() => set(j)}
                >
                  {v}
                </button>
              ))}
              .{' '}
              {doc === 1
                ? 'When will it arrive?'
                : 'I’d like my money back please.'}
              <p style={{ color: colors[4] }}>Contact {values[4]}</p>
            </div>
          </div>
          <div className="node grow stack">
            <b>⠿　Field extractor</b>
            <small>Typed output · 5/7 from input</small>
            {fields.map((x, j) => (
              <button
                key={x}
                className="row wrap"
                aria-pressed={field === j}
                onClick={() => set(j)}
              >
                <span style={{ color: colors[j] }}>{x}</span>
                <span className="end">{values[j]}</span>
              </button>
            ))}
          </div>
          <div className="node grow stack">
            <small>{fields[field]}</small>
            <b>{values[field]}</b>Where it came from
            <div className="tile">
              {field === 6
                ? 'Unknown'
                : field === 5
                  ? 'Orders'
                  : 'Intercom · Order help'}
            </div>
            <button onClick={() => set((field + 1) % 7)}>✓ Looks right</button>
            <button
              onClick={() =>
                save([...cases, fields[field] + ' · ' + values[field]])
              }
            >
              ⚐ Mark as wrong
            </button>
          </div>
        </div>
        <div className="panel stack">
          <b>Failure cases　{cases.length}</b>
          {cases.map((s, j) => (
            <small key={j}>{s}</small>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-fallback-chain {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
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
export default function FallbackChain() {
  const [step, control] = usePlayback(0, 3, 2300)
  return (
    <div className="demo-fallback-chain">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Summarize support ticket</b>
          <small className="end">Attempt {Math.min(3, step + 1)} of 4</small>
          {control}
        </div>
        <div
          className="panel row"
          style={{ position: 'relative', isolation: 'isolate', gap: '7%' }}
        >
          <Wires
            paths={[0, 1, 2, 3].flatMap((i) => [
              [
                15,
                50,
                32,
                15 + 23 * i,
                i < Math.min(step, 2)
                  ? 'salmon'
                  : i === Math.min(step, 2)
                    ? '#48abff'
                    : '#444',
              ],
              [
                67,
                15 + 23 * i,
                86,
                50,
                i === 2 && step === 3 ? '#68db98' : '#444',
              ],
            ])}
          />
          <div className="tile wide">Request</div>
          <div className="grow stack">
            {['Claude Opus 5.5', 'GPT-6', 'Gemini 3.8 Pro', 'Grok 4'].map(
              (x, i) => (
                <div key={x} className="tile stack">
                  <b>{x}</b>
                  <small>
                    {i < step
                      ? ['Timeout', 'Unavailable', 'Answered'][i]
                      : i === step && step !== 3
                        ? 'Trying…'
                        : 'Waiting'}
                  </small>
                  <Bar
                    value={i < step ? 100 : i === step && step < 3 ? 36 : 0}
                    color={
                      i < step ? (i === 2 ? '#64db94' : 'salmon') : '#49aaff'
                    }
                  />
                </div>
              ),
            )}
          </div>
          <div className="tile">{step === 3 ? 'Answered' : 'Response'}</div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
