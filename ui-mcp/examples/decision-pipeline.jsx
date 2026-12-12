'use client'
import {
  MessagesSquare,
  ScanSearch,
  CircleCheck,
  Split,
  Route,
  CreditCard,
} from 'lucide-react'
import React, { useState } from 'react'

const styles = `.demo-decision-pipeline {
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
`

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
