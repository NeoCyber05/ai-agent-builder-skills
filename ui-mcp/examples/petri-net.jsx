'use client'
import React, { useState } from 'react'

const styles = `.demo-petri-net {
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:11px!important;gap:6px}
& .node:disabled{opacity:1}
& .node[data-status=done]{border-color:#335c4d;background:#1d2b28}
& .node[data-status=ready]{border-color:#428cc7;background:#1b2c3e}
& .node[data-status=locked]{color:#b3b5be}
& .panel{padding:16px}
& .scroll{padding:3px}
& .node .token{font-size:11px;display:flex;gap:4px;align-items:center;min-height:16px}
& .node .token i{display:inline-block;width:9px;height:9px;border-radius:50%;border:1px solid #72788a}
& .node .token i.full{background:#65d9a6;border-color:#49aa84}
@container(max-width:500px){& .node{padding:7px!important;font-size:11px}& .node small{font-size:10px}}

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
              gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
              minWidth: 0,
              gap: '16px 7%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              links={dependencies.flatMap((sources, i) =>
                sources.map((j) => [
                  j,
                  i,
                  done.includes(j) ? '#62d7a5' : '#51637a',
                ]),
              )}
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
                  data-port={i}
                  className="node stack"
                  data-status={past ? 'done' : ready ? 'ready' : 'locked'}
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
                  <div className="token">
                    {(dependencies[i].length ? dependencies[i] : [-1]).map(
                      (n) => (
                        <i
                          className={
                            !past && (n === -1 || done.includes(n))
                              ? 'full'
                              : ''
                          }
                          key={n}
                        />
                      ),
                    )}{' '}
                    <small>
                      {past ? 'Consumed' : ready ? 'Ready' : 'Waiting'}
                    </small>
                  </div>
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
