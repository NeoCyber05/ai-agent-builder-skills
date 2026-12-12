'use client'
import React, { useState } from 'react'

const styles = `.demo-decision-tree {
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
