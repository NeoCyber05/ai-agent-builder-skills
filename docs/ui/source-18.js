System.register([],(function(e,t){"use strict";return{execute:(function(){e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Plus } from 'lucide-react'
const styles = \`.demo-decision-card {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 420px;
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
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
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

export default function DecisionCard() {
  const [page, setPage] = useState(0),
    [answers, save] = useState({}),
    [draft, edit] = useState('')
  const questions = [
    'Which queue should the ingest service use?',
    'How should we handle bad events?',
    'Approve this ingest pipeline?',
  ]
  const choices = [
    [
      ['Kafka', 'A durable log that can replay after a bad deploy'],
      ['SQS', 'Managed, nothing to run, but no replay'],
      ['Postgres queue', 'The database you have may struggle with bursts'],
      ['NATS JetStream', 'Light, with replay and a smaller community'],
    ],
    [
      ['Retry', 'Try three times before moving on'],
      ['Dead letter queue', 'Save failures for review'],
    ],
    [
      ['Approve', 'Proceed with these settings'],
      ['Decline', 'Leave the pipeline unchanged'],
    ],
  ][page]
  function choose(v) {
    save({ ...answers, [page]: v })
    edit('')
    setPage((page + 1) % 3)
  }
  return (
    <div className="demo-decision-card">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b className="warn">Needs you</b>
          <small>Ingest pipeline</small>
          <span className="end" />
          <button onClick={() => setPage((page + 2) % 3)}>‹</button>
          {page + 1} of 3
          <button onClick={() => setPage((page + 1) % 3)}>›</button>
          <button onClick={() => setPage((page + 1) % 3)}>Later</button>
        </div>
        <b>{questions[page]}</b>
        {choices.map(([a, b], i) => (
          <button
            className="row"
            key={a}
            aria-pressed={answers[page] === a}
            onClick={() => choose(a)}
          >
            <span>{i + 1}</span>
            <div>
              <b>{a}</b>
              <br />
              <small>{b}</small>
            </div>
            {i === 0 && !page && <small className="end">Recommended</small>}
          </button>
        ))}
        <input
          placeholder="Something else…"
          value={draft}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && draft && choose(draft)}
        />
      </div>
      <div className="panel stack">
        <input
          placeholder="Ask for anything…"
          value={draft}
          onChange={(e) => edit(e.target.value)}
        />
        <div className="row">
          <Plus size={14} />
          <small>
            {Object.values(answers).join(' · ') || 'Request approval'}
          </small>
          <b className="end">Auto</b>
          <button disabled={!draft} onClick={() => choose(draft)}>
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-decision-loop {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 670px;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
export default function DecisionLoop() {
  const [score, setScore] = useState(94),
    [amount, setAmount] = useState(38)
  const route = score < 85 || amount > 50 ? 3 : 0
  return (
    <div className="demo-decision-loop">
      <style>{styles}</style>
      <div
        className="row mobile-stack"
        style={{ position: 'relative', isolation: 'isolate', gap: 20 }}
      >
        <Wires
          paths={[
            [26, 50, 42, 25],
            [50, 20, 50, 80],
            [60, 70, 78, route ? 85 : 15],
          ]}
        />
        <div className="node grow stack">
          <b>▣　Intercom</b>
          <small>Input</small>
          <div className="tile">
            <b>Charged twice for my plan</b>
            <p>
              Hi, I see two charges of {amount} dollars on my card. Can you
              refund one?
            </p>
            <label className="blue">
              Amount $
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(+e.target.value)}
                style={{ width: 60 }}
              />
            </label>
            Pro · Refunds 0
          </div>
        </div>
        <div className="stack grow">
          <div className="node stack">
            <b>⠿　Ticket triage</b>
            <small>Claude Haiku 5.5 · Typed output</small>
            <div className="tile">Choice　Refund　{score}%</div>
            <input
              aria-label="Refund confidence"
              type="range"
              value={score}
              onChange={(e) => setScore(+e.target.value)}
            />
            Reply {100 - score}%
          </div>
          <div className="node stack">
            <b>Rules</b>
            <div className="tile">
              IF　score ≥ 0.85　{score >= 85 ? '✓' : '×'}
              <p>AND　amount ≤ 50　{amount <= 50 ? '✓' : '×'}</p>AND　refunds
              &lt; 2　✓
            </div>
            <b className="ok">{route ? 'Ask a person' : 'Act alone'}</b>
          </div>
        </div>
        <div className="stack grow">
          {[
            'Refund · Stripe',
            'Reply · Help center',
            'Bug report · Linear',
            'Human review · Support',
          ].map((x, i) => (
            <div className={'node ' + (route === i ? 'blue' : 'mute')} key={x}>
              {x}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-decision-pipeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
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
  & .ok {
    color: #68d79b;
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
  & .flow {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 44px 7%;
    isolation: isolate;
    position: relative;
  }
  & .flow button {
    padding: 10px;
  }
  @container (max-width:430px) {
    & .flow {
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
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
export default function DecisionPipeline() {
  const [step, control] = usePlayback(4, 6, 1800),
    [focus, set] = useState(-1)
  const nodes = [
    ['Intercom', 'Charged twice for my plan', 'I see two charges of $38'],
    ['Extract', 'Amount and plan', '$38 · Pro'],
    ['Check', 'Charged twice?', 'true · 0.97'],
    ['Infer', 'In refund policy?', 'true · 0.92'],
    ['Route', 'Where to send it?', 'Refund'],
    ['Refund $38', 'Result', 'Refund issued'],
  ]
  return (
    <div className="demo-decision-pipeline">
      <style>{styles}</style>
      <div className="flow">
        <Wires
          paths={[
            [25, 22, 75, 22],
            [85, 35, 15, 65],
            [25, 77, 75, 77],
          ]}
        />
        {nodes.map(([label, q, a], i) => (
          <button
            className="node stack"
            key={label}
            aria-pressed={focus === i}
            onClick={() => set(i === focus ? -1 : i)}
          >
            <div className="row">
              <b>{label}</b>
              <span className="end ok">
                {i < step ? '✓' : i === step ? '◌' : '·'}
              </span>
            </div>
            <div className="tile">
              <small>{q}</small>
              <p>{i < step ? a : '—'}</p>
            </div>
            <small>
              {focus === i
                ? 'Typed output · ' + a
                : i < step
                  ? '0.' + (42 - i * 3) + ' ms　 $0.00002'
                  : 'Waiting'}
            </small>
          </button>
        ))}
      </div>
      <div className="center">{control}</div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-decision-table {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .line {
    display: grid;
    grid-template-columns: 4% 13% 13% 16% 10% 14% 12% 18%;
    width: 100%;
    padding: 9px 5px;
    border-bottom: 1px solid #353539;
    color: #aaa;
  }
  & .line[aria-pressed="true"] {
    background: #263b32;
    border-left: 2px solid #6edc9b;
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

export default function DecisionTable() {
  const [rule, set] = useState(0)
  const rules = [
    ['> 500', '–', '–', '–', 'Review', '#refunds', 'Large refunds'],
    ['≤ 50', '–', '–', '≤ 30', 'Approve', 'Refund', 'Small and recent'],
    ['51–500', 'Gold', '–', '≤ 60', 'Approve', 'Refund', 'Loyal customer'],
    ['–', '–', 'Lost', '≤ 30', 'Approve', 'Refund', 'Photo required'],
    ['–', '–', 'Changed', '> 14', 'Reject', 'Reply', 'Outside window'],
    ['–', '–', '–', '> 60', 'Reject', 'Reply', 'Too late'],
    ['–', '–', '–', '–', 'Review', 'Ticket', 'Anything else'],
  ]
  return (
    <div className="demo-decision-table">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Refund approval</b> v3
          <small className="end">7 rules　First</small>
        </div>
        <div className="tile row wrap">
          ◉　Noah Bennett <small>Gmail · Order #4790</small>
          <span className="end">Amount $820　Silver　Lost　5 days</span>
        </div>
        <div className="scroll">
          <div style={{ minWidth: 460 }}>
            <div className="line">
              {[
                'F',
                'Amount',
                'Tier',
                'Reason',
                'Days',
                'Decision',
                'Next step',
                'Note',
              ].map((x) => (
                <b key={x}>{x}</b>
              ))}
            </div>
            {rules.map((r, i) => (
              <button
                key={i}
                className="line"
                aria-pressed={i === rule}
                onClick={() => set(i)}
              >
                {i + 1}
                {r.map((v, j) => (
                  <span
                    key={j}
                    className={
                      j === 4
                        ? i > 3 && i < 6
                          ? 'bad'
                          : v === 'Review'
                            ? 'warn'
                            : 'ok'
                        : ''
                    }
                  >
                    {v}
                  </span>
                ))}
              </button>
            ))}
          </div>
        </div>
        <div className="rule">
          Rule {rule + 1} → {rules[rule].slice(4).join(' · ')}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
