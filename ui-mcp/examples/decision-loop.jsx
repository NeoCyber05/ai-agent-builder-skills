'use client'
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

const styles = `.demo-decision-loop {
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
              Hi, I see two charges of ${amount} on my card this morning. Can
              you refund one of them?
            </small>
            <label>
              Amount ${' '}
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
