System.register([],(function(e,t){"use strict";return{execute:(function(){e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import {
  MessagesSquare,
  Split,
  Braces,
  CreditCard,
  Mail,
  Bug,
  UserRoundCheck,
} from 'lucide-react'
import React, { useState } from 'react'

const styles = \`.demo-decision-loop {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 670px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .editor{display:grid;grid-template-columns:1fr 1.12fr .92fr;gap:6%;align-items:center;position:relative}
& .route{display:flex;align-items:center;gap:8px;padding-block:12px}
& .route.active{border-color:#428a73;background:#1b322d}
& .node input[type=range]{width:100%;padding:0;accent-color:#439ef5;height:10px}
& .tag{background:#21364a;color:#74bfff;padding:3px 6px;border-radius:4px;display:inline-block}
& .amount{background:#21364a;width:54px;color:#78c9ff;padding:4px}
& .ruleLine{display:flex;justify-content:space-between;gap:6px;align-items:center}
& .route svg{color:#67b2ff}
@container(max-width:540px){& .editor{display:flex;flex-direction:column;gap:22px;align-items:stretch}& .routes{display:grid;grid-template-columns:1fr 1fr}& .editor>svg{display:none}}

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
export default function DecisionLoop() {
  const [score, setScore] = useState(94),
    [amount, setAmount] = useState(38)
  const route = score < 85 || amount > 50 ? 3 : 0
  return (
    <div className="demo-decision-loop">
      <style>{styles}</style>
      <div className="editor">
        <Wires
          links={[
            [0, 1],
            [1, 2],
            ...[0, 1, 2, 3].map((i) => [
              2,
              i + 3,
              i === route ? '#53c8a2' : '#384755',
            ]),
          ]}
        />

        <div className="node stack" data-port="0">
          <div className="row">
            <MessagesSquare size={17} color="#58afff" />
            <div>
              <b>Intercom</b>
              <br />
              <small>Input</small>
            </div>
          </div>
          <div className="tile stack">
            <b>Charged twice for my plan</b>
            <small>
              Hi, I see two charges of \${amount} on my card this morning. Can
              you refund one of them?
            </small>
            <label>
              Amount \${' '}
              <input
                className="amount"
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(Math.max(1, +e.target.value))}
              />
            </label>
            <small>Plan Pro · Refunds 0</small>
          </div>
        </div>
        <div className="stack" style={{ gap: 28 }}>
          <div data-port="1" className="node stack">
            <div className="row">
              <Split size={16} color="#68b5ff" />
              <b>Ticket triage</b>
            </div>
            <small>Claude Haiku 5.5 · Typed output</small>
            <div className="tile stack">
              <div className="ruleLine">
                <b>Refund</b>
                <span className="tag">{score}%</span>
              </div>
              <input
                aria-label="Refund confidence"
                type="range"
                value={score}
                onChange={(e) => setScore(+e.target.value)}
              />
              <small>Reply · {100 - score}%</small>
            </div>
          </div>
          <div data-port="2" className="node stack">
            <div className="row">
              <Braces size={16} color="#c38cff" />
              <b>Rules</b>
            </div>
            <div className="tile stack">
              {['Score ≥ 0.85', 'Amount ≤ $50', 'Refunds < 2'].map(
                (text, i) => {
                  const ok = [score >= 85, amount <= 50, true][i]
                  return (
                    <div key={text} className="ruleLine">
                      <small>{text}</small>
                      <b style={{ color: ok ? '#6dd6a1' : '#ff8587' }}>
                        {ok ? '✓' : '×'}
                      </b>
                    </div>
                  )
                },
              )}
            </div>
            <b className="ok">{route ? 'Ask a person' : 'Act alone'}</b>
          </div>
        </div>
        <div className="stack routes">
          {['Refund', 'Reply', 'Bug report', 'Human review'].map((title, i) => {
            const Icon = [CreditCard, Mail, Bug, UserRoundCheck][i]
            return (
              <div
                key={title}
                data-port={i + 3}
                className={'node route ' + (route === i ? 'active' : '')}
              >
                <Icon size={15} />
                <div>
                  <b>{title}</b>
                  <br />
                  <small>
                    {['Stripe', 'Help center', 'Linear', 'Support team'][i]}
                  </small>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import {
  MessagesSquare,
  ScanSearch,
  CircleCheck,
  Split,
  Route,
  CreditCard,
} from 'lucide-react'
import React, { useState } from 'react'

const styles = \`.demo-decision-pipeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .flow{gap:48px 8%}
& .flow .node{padding:12px;gap:10px}
& .flow .tile{flex:1}
& .flow .tile p{margin:5px 0 0}
& .flow .row svg{color:#68b6fc}
& .toolbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
& .toolbar button{background:#ffffff0d;border:1px solid #ffffff14}
@container(max-width:535px){& .flow{grid-template-columns:repeat(2,minmax(0,1fr));gap:38px 13%}& .flow .node{padding:8px}}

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
      <div className="toolbar">
        <div>
          <b>Refund pipeline</b>　<small>{step} of 6 steps</small>
        </div>
        {control}
      </div>
      <div className="flow">
        <Wires
          links={['text', '$38', 'true', 'true', 'route'].map((label, i) => [
            i,
            i + 1,
            i < step ? '#5bb6ff' : '#4b6279',
            i < step ? label : '',
          ])}
        />
        {nodes.map(([label, q, a], i) => (
          <button
            className="node stack"
            data-port={i}
            key={label}
            aria-pressed={focus === i}
            onClick={() => set(i === focus ? -1 : i)}
          >
            <div className="row">
              {React.createElement(
                [
                  MessagesSquare,
                  ScanSearch,
                  CircleCheck,
                  Split,
                  Route,
                  CreditCard,
                ][i],
                { size: 15 },
              )}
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
                ? 'Typed output · ' + (i < step ? a : 'Pending')
                : i < step
                  ? '0.' + (42 - i * 3) + ' ms　 $0.00002'
                  : 'Waiting'}
            </small>
          </button>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-decision-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 610px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .decision{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6%;align-items:center;position:relative}
& .choice,.decision input{padding:13px 10px}
& .decision input{border:1px dashed #42444c;background:#1c1d20}
& .decision .warn{display:inline-block;padding:2px 6px;border-radius:4px;background:#403020}
& .decision .node p{margin:8px 0}
& .decision .tile[aria-pressed=true]{background:#203a35;color:#70dbb1;border-color:#3c886e}
& .decision .tile{line-height:1.6;text-align:left;padding:11px}
@container(max-width:515px){& .decision{display:flex;flex-direction:column;align-items:stretch;gap:14px}& .decision>svg{display:none}}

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
          ⚯　Decisions　
          <small>{answer ? 'Response selected' : 'Waiting for you'}</small>
        </b>
        <div className="decision">
          <Wires
            links={[
              [0, 1, choice === 0 ? '#4bafff' : '#415063'],
              [0, 2, choice === 1 ? '#4bafff' : '#415063'],
              [0, 3, choice === 2 ? '#4bafff' : '#415063'],
              ...paths[choice].map((_, i) => [choice + 1, 4 + i]),
            ]}
          />
          <div className="node grow" data-port="0">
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
                className="node choice"
                data-port={i + 1}
                key={a}
                aria-pressed={choice === i}
                onClick={() => {
                  set(i)
                  send('')
                }}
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
            {paths[choice].map((v, i) => (
              <button
                className="tile"
                key={v}
                data-port={i + 4}
                aria-pressed={answer === v}
                onClick={() => send(v)}
              >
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
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-deep-research-progress {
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .grid .stack button{background:#242529}
& .grid .stack button[aria-pressed=true]{background:#20364e;color:#9dccff}
& .grid .stack small{padding-left:4px}
@container(max-width:440px){& .grid .stack button{padding:5px;font-size:11px}}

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
          <Wires links={[[current, 10 + Math.floor(current / 2)]]} />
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
                data-port={i}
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
                data-port={i + 10}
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
