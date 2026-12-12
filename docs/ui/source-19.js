System.register([],(function(e,t){"use strict";return{execute:(function(){e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-extraction-review {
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:10px}
& .node .row{padding:6px 5px;gap:4px}
& .node .row[aria-pressed=true]{background:#283949}
& .node .tile{margin-top:9px}
& .node .tile button{padding:2px 4px}
& .node .tile p{margin:9px 0}
@container(max-width:590px){& .mobile-stack{display:grid;grid-template-columns:1fr;gap:10px!important}& .mobile-stack>svg{display:none}}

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
            links={[
              ...colors
                .slice(0, 5)
                .map((c, i) => [7, i, i === field ? c : c + '88']),
              [field, 8, colors[field]],
            ]}
          />
          <div className="grow node" data-port={7}>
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
                data-port={j}
                className="row wrap"
                aria-pressed={field === j}
                onClick={() => set(j)}
              >
                <span style={{ color: colors[j] }}>{x}</span>
                <span className="end">{values[j]}</span>
              </button>
            ))}
          </div>
          <div className="node grow stack" data-port={8}>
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-fallback-chain {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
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
& .panel{background:#191a1d}
& .panel .tile{padding:12px}
& .panel .tile[data-active=true]{border-color:#437cb4;background:#202b38}
@container(max-width:460px){& .panel.row{display:grid;grid-template-columns:1fr;gap:12px!important}& .panel svg{display:none}}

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
            links={[0, 1, 2, 3].flatMap((i) => [
              [
                4,
                i,
                i < Math.min(step, 2)
                  ? 'salmon'
                  : i === Math.min(step, 2)
                    ? '#48abff'
                    : '#46505e',
              ],
              [i, 5, i === 2 && step === 3 ? '#68db98' : '#46505e'],
            ])}
          />
          <div className="tile" data-port={4}>
            Request
          </div>
          <div className="grow stack">
            {['Claude Opus 5.5', 'GPT-6', 'Gemini 3.8 Pro', 'Grok 4'].map(
              (x, i) => (
                <div
                  key={x}
                  className="tile stack"
                  data-port={i}
                  data-active={i === Math.min(step, 2)}
                >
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
          <div className="tile" data-port={5}>
            {step === 3 ? 'Answered' : 'Response'}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-fan-out-grid {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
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
export default function FanOutGrid() {
  const [step, control] = usePlayback(63, 240, 140),
    [cell, set] = useState(null)
  const running = Math.min(13, 240 - step)
  return (
    <div className="demo-fan-out-grid">
      <style>{styles}</style>
      <div className="stack">
        <div className="row wrap">
          <b>⚯ Fan-out</b> Enrich 240 leads{' '}
          <span className="end">
            {step}/240　\${(step * 0.0145).toFixed(2)}
          </span>
          {control}
        </div>
        <div className="panel stack">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(9px,1fr))',
              gap: 3,
            }}
          >
            {Array.from({ length: 240 }, (_, i) => (
              <button
                key={i}
                title={'Lead ' + (i + 1)}
                onClick={() => set(i)}
                style={{
                  aspectRatio: 1,
                  padding: 0,
                  borderRadius: 2,
                  background:
                    i < step
                      ? '#35594a'
                      : i < step + running
                        ? i % 5
                          ? '#275280'
                          : '#985637'
                        : '#2b2b2e',
                  outline: cell === i ? '1px solid white' : 'none',
                }}
              />
            ))}
          </div>
          <small>
            ■ {step} done　■ {running} processing　
            {cell !== null &&
              'Lead ' +
                (cell + 1) +
                ' · ' +
                (cell < step
                  ? 'Done'
                  : cell < step + running
                    ? 'Processing'
                    : 'Queued')}
          </small>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-feedback-memory {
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
  & .strong {
    background: #eee;
    color: #17171a;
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
export default function FeedbackMemory() {
  const [status, set] = useState('New'),
    [focus, select] = useState(-1)
  return (
    <div className="demo-feedback-memory">
      <style>{styles}</style>
      <div className="panel">
        <div className="row">
          Your feedback
          <small className="end">⠿ Writer is learning · {status}</small>
        </div>
        <div
          className="row"
          style={{ gap: '13%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={[
              [40, 10, 60, 30],
              [40, 30, 60, 50, '#a678ff'],
              [40, 50, 60, 30],
              [40, 70, 60, 70, '#e34b94'],
            ]}
          />
          <div className="grow stack">
            {[
              'Use her name, not Dear customer',
              'Don’t promise a refund date',
              'Again Dear customer — use names',
              'Way too long, nobody reads this',
              'Replies should fit a phone screen',
            ].map((s, i) => (
              <button
                key={s}
                className="tile"
                onClick={() => select([0, 1, 0, 2, 2][i])}
              >
                <b>{['Maya Chen', 'Jonas Weber', 'Priya Raman'][i % 3]}</b>
                <small>　Intercom</small>
                <div>“{s}”</div>
              </button>
            ))}
          </div>
          <div className="grow stack">
            {[
              'Greet customers by first name',
              'Never promise refund dates',
              'Keep replies under 120 words',
            ].map((s, i) => (
              <div
                className="tile"
                style={{ outline: i === focus ? '1px solid #379cff' : 'none' }}
                key={s}
              >
                <b>{s}</b>
                <div>
                  {i < 2 ? (
                    <small>
                      {['Tone · 2 corrections', 'Refunds · 1 correction'][i]}
                    </small>
                  ) : status === 'New' ? (
                    <>
                      <button className="strong" onClick={() => set('Kept')}>
                        Keep
                      </button>
                      <button onClick={() => set('Forgotten')}>Forget</button>
                    </>
                  ) : (
                    <button onClick={() => set('New')}>{status} · Undo</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import {
  MessageSquareText,
  Database,
  Mail,
  Timer,
  Plus,
  Play,
  Trash2,
} from 'lucide-react'
import React, { useState } from 'react'

const styles = \`.demo-flow-builder {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .blue {
    color: #59adff;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
& .grid{gap:7%;position:relative;padding-top:22px}
& .grid::before{content:"";position:absolute;inset:0 23.25% auto;height:22px;border:1px solid #537496;border-bottom:none;border-radius:9px 9px 0 0}
& .lane{display:flex;flex-direction:column;align-items:center;position:relative;min-width:0}
& .lane strong{border-radius:24px;padding:4px 12px;background:#27394e;color:#83c8ff}
& .lane .node{width:100%;padding:12px;transition:opacity .2s}
& .lane .node input{font-weight:620;width:100%;padding:0}
& .lane .node button{padding:4px;color:#9e9fa6}
& .lane .node button:hover{color:#fa9787}
& .lane .node .active{color:#68d99e}
& .insert{height:41px;display:grid;place-items:center;background:linear-gradient(#496c97,#496c97) center/1px 100% no-repeat}
& .insert button{display:grid;place-items:center;padding:3px;border:1px solid #4d6381;background:#1f252d;border-radius:50%;color:#80c3ff}
& .insert button:hover{background:#265683}
& .lane[data-active=false] .node{opacity:.66}
& .lane[data-active=false] strong{background:#29292d;color:#afb1ba}
& .strong{display:flex;align-items:center;gap:6px;padding:7px 12px}
& .strong:hover{background:#cfe4ff;color:#111}
@container(max-width:390px){& .lane .node{padding:7px}& .lane .row>svg{display:none}& .lane .node small{font-size:10px}& .grid{gap:4%}}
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

export default function FlowBuilder() {
  const [steps, setSteps] = useState([
    ['Tell sales', 'Create deal'],
    ['Send welcome email', 'Wait', 'Send tips email'],
  ])
  const [branch, choose] = useState(1),
    [run, setRun] = useState(0)
  const operations = [
    ['Tell sales', MessageSquareText, 'Slack · #new-accounts'],
    ['Create deal', Database, 'CRM · Inbound pipeline'],
    ['Send welcome email', Mail, 'Gmail · From Flo'],
    ['Wait', Timer, '2 days'],
    ['Send tips email', Mail, 'Gmail · 3 quick wins'],
  ]
  function update(i, j, count, ...replacement) {
    setSteps((prev) =>
      prev.map((list, k) =>
        i === k
          ? [...list.slice(0, j), ...replacement, ...list.slice(j + count)]
          : list,
      ),
    )
  }
  function insert(i, j) {
    return (
      <div className="insert">
        <button
          aria-label="Insert step"
          onClick={() => update(i, j, 0, 'New step')}
        >
          <Plus size={13} />
        </button>
      </div>
    )
  }
  return (
    <div className="demo-flow-builder">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Onboard new signups</b>
          <small>{steps.flat().length} steps</small>
          <button
            className="strong end"
            onClick={() => {
              choose(1 - branch)
              setRun(run + 1)
            }}
          >
            <Play size={12} />
            Run test
          </button>
        </div>
        <div className="center" style={{ marginTop: 12 }}>
          <small>Account type</small>
        </div>
        <div className="grid">
          {steps.map((list, i) => (
            <div key={i} className="lane" data-active={i === branch}>
              <strong>{i ? 'Self-serve' : 'Enterprise'}</strong>
              {list.map((name, j) => {
                const [, Icon, detail] = operations.find(
                  (x) => x[0] === name,
                ) || [name, Mail, 'Custom step']
                return (
                  <React.Fragment key={j}>
                    {insert(i, j)}
                    <div className="node stack">
                      <div className="row">
                        <Icon size={16} color="#86b3e8" />
                        <input
                          value={name}
                          aria-label="Step name"
                          onChange={(e) => update(i, j, 1, e.target.value)}
                        />
                        <button
                          aria-label={'Delete ' + name}
                          onClick={() => update(i, j, 1)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <small>{detail}</small>
                      <div className="row">
                        <small className={i === branch ? 'active' : ''}>
                          {i === branch ? '✓ Passed' : 'Skipped'}
                        </small>
                        <div style={{ flex: 1 }}>
                          <Bar value={i === branch ? 100 : 0} height={3} />
                        </div>
                        <small>
                          {i === branch
                            ? (0.6 + j * 0.1).toFixed(1) + 's'
                            : '—'}
                        </small>
                      </div>
                    </div>
                  </React.Fragment>
                )
              })}
              {insert(i, list.length)}
            </div>
          ))}
        </div>
        {run > 0 && (
          <small aria-live="polite">
            Run {run} · {steps[branch].length} steps passed on{' '}
            {branch ? 'Self-serve' : 'Enterprise'}
          </small>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-guardrail-funnel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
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
  & .ok {
    color: #68d79b;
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
export default function GuardrailFunnel() {
  const [period, set] = useState(1),
    [focus, select] = useState(3),
    [allowed, allow] = useState(false)
  const stages = [
    'Requests',
    'Input check',
    'PII redacted',
    'Tool call allowed',
    'Output check',
    'Delivered',
  ]
  return (
    <div className="demo-guardrail-funnel">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>Guardrails</b>
          <small>Support agent</small>
          <span className="end ok">● Live</span>
          <Tabs labels={['1h', '24h', '7d']} value={period} onChange={set} />
        </div>
        {stages.map((name, i) => {
          let n = [18253, 16649, 16649, 15736, 15247, 15247][i],
            ratio = n / 18253
          return (
            <button
              key={name}
              className="row"
              aria-pressed={i === focus}
              onClick={() => select(i)}
            >
              <span style={{ width: '35%' }}>
                {name}
                <br />
                <small>
                  {
                    [
                      'Came in',
                      'Blocked',
                      'Personal data',
                      'Scopes',
                      'Rejected',
                      'Reached user',
                    ][i]
                  }
                </small>
              </span>
              <span className="grow">
                <div style={{ margin: 'auto', width: ratio ** 2 * 100 + '%' }}>
                  <Bar
                    value={100}
                    height={15}
                    color={i === 5 ? '#345247' : '#283d50'}
                  />
                </div>
              </span>
              <span>
                {Math.round(n * [1 / 24, 1, 7][period]).toLocaleString('en-US')}
                <br />
                <small>{(ratio * 100).toFixed(1)}%</small>
              </span>
            </button>
          )
        })}
        <div className="rule">{stages[focus]}</div>
        <div className="tile">
          {
            [
              'Incoming support requests',
              '1,604 blocked prompts',
              '2,932 redactions',
              'refunds.create · Over the $500 limit',
              '489 rejected answers',
              '15,247 delivered answers',
            ][focus]
          }
          {focus === 3 && (
            <button onClick={() => allow(!allowed)}>
              {allowed ? 'Revoke' : 'Allow once'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-handoff-relay {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 455px;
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
export default function HandoffRelay() {
  const [step, control, set] = usePlayback(3, 4, 1800),
    names = ['Triage', 'Researcher', 'Writer', 'Reviewer']
  return (
    <div className="demo-handoff-relay">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Handoff Relay</b>
          <small className="end">
            {(step * 2.625).toFixed(1)}s　\${(0.0925 * step).toFixed(2)}
          </small>
          {control}
        </div>
        <small>Summarize churn drivers from Q2 tickets</small>
        <div
          className="row"
          style={{
            margin: '24px 0',
            justifyContent: 'space-between',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires paths={[[10, 24, 90, 24]]} />
          {names.map((x, i) => (
            <button
              className="center"
              key={x}
              onClick={() => set(i)}
              style={{ padding: 0, opacity: i > step ? 0.4 : 1 }}
            >
              <span
                className="node"
                style={{
                  display: 'inline-block',
                  fontSize: 20,
                  color: ['#469bff', '#bf7bff', '#ff8e41', '#5fdd96'][i],
                }}
              >
                ⠿
              </span>
              <div>{x}</div>
              <small>{['Router', 'Analyst', 'Author', 'Approver'][i]}</small>
            </button>
          ))}
        </div>
        <div className="stack rule">
          {[
            'Read Q2 ticket sample',
            'Grouped churn reasons',
            'Draft v1 attached',
            'Checking citations',
            'Policy scan clean',
            'Posting to #cx-insights',
            'Reviewer signed off',
          ]
            .slice(Math.max(0, step - 2), step + 3)
            .map((x, i) => (
              <div className="row" key={x}>
                <span className="ok">⠿</span>
                {x}
                <small className="end">
                  {Math.max(0, step * 2.625 - (4 - i) * 0.6).toFixed(1)}s
                </small>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
