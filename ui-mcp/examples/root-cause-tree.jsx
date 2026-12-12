'use client'
import React, { useState } from 'react'

const styles = `.demo-root-cause-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  & .node {
    overflow-wrap: anywhere;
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
& .node{background:#202126}
@container(max-width:435px){& .node{padding:6px!important;font-size:11px}}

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
export default function RootCauseTree() {
  const [focus, set] = useState(0),
    names = [
      'Coupon ignored',
      'Stripe errors',
      'Stale fixtures',
      'Sent as amount',
      'Cart drops it',
    ],
    descriptions = [
      'Inspect how the discount is calculated.',
      'No errors in the payment log.',
      'Prices match the latest fixtures.',
      'Coupon percentage was passed as a fixed amount.',
      'Cart total includes the discount.',
    ]
  return (
    <div className="demo-root-cause-tree">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>⚯　Root cause</b>
          <small className="end">
            {focus === 3 ? 'Cause confirmed' : 'Investigating'}　5 hypotheses ·
            2 ruled out
          </small>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
            gap: '40px 4%',
            isolation: 'isolate',
            position: 'relative',
          }}
        >
          <Wires
            vertical
            links={[
              [5, 0],
              [5, 1, '#516379'],
              [5, 2, '#516379'],
              [0, 3],
              [0, 4, '#516379'],
            ]}
          />
          <div className="node stack" data-port={5} style={{ gridColumn: 2 }}>
            <b>Checkout tests failing</b>
            <small>checkout.test.ts</small>
            <span className="bad">Failed 4 of 12</span>
          </div>
          {names.map((x, i) => (
            <button
              className="node stack"
              key={x}
              data-port={i}
              style={{ gridColumn: (i % 3) + 1, padding: 9 }}
              aria-pressed={focus === i}
              onClick={() => set(i)}
            >
              {x}
              <small>
                {
                  [
                    'coupon.ts',
                    'stripe.log',
                    'prices.json',
                    'coupon.ts',
                    'total.ts',
                  ][i]
                }
              </small>
              <span className={i === 3 ? 'bad' : 'mute'}>
                {i === 3
                  ? '● Root cause'
                  : i === 0 || i === 4
                    ? 'Checking'
                    : '× Ruled out'}
              </span>
            </button>
          ))}
        </div>
        <div className="tile">{descriptions[focus]}</div>
      </div>
    </div>
  )
}
