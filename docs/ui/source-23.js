System.register([],(function(e,t){"use strict";return{execute:(function(){e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-response-stream {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 16px/1.45 "Inter Variable",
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
  & .blue {
    color: #59adff;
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
export default function ResponseStream() {
  const [text, edit] = useState(''),
    [queue, save] = useState(''),
    [mode, set] = useState(1),
    [steer, send] = useState(''),
    [ask, toggle] = useState(true)
  const words =
    'Roll the new billing page out in three steps. First, ship it behind a flag to the internal team for a week and monitor checkout completion. Next, enable it for 5% of customers. Compare errors and payment success rates against the old page. Finally, increase traffic in stages while keeping rollback available.'.split(
      ' ',
    )
  const [step, advance, reset] = usePlayback(20, words.length, 340)
  return (
    <div className="demo-response-stream">
      <style>{styles}</style>
      <div
        className="stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && advance.props.children === 'Pause')
            advance.props.onClick()
        }}
      >
        <div className="tile end" style={{ maxWidth: '80%', marginBottom: 15 }}>
          How should we roll out the new billing page?
        </div>
        <div className="row">
          <span className="mark">⠿</span>
          <b>Atlas</b>
          <span className="mute">
            {step === words.length
              ? 'Done'
              : advance.props.children === 'Pause'
                ? 'Writing'
                : 'Stopped'}
          </span>
        </div>
        <div style={{ marginLeft: 24 }}>
          {words.slice(0, step).join(' ')}
          <span className="blue">{step < words.length ? ' ▏' : ''}</span>
          {steer && <p className="blue">↳ {steer}</p>}
        </div>
        <div className="row" style={{ marginLeft: 24 }}>
          <button className="tile" onClick={advance.props.onClick}>
            {advance.props.children === 'Pause'
              ? '□ Stop　Esc'
              : advance.props.children}
          </button>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-review-center {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
  & .center {
    text-align: center;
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
export default function ReviewCenter() {
  const tasks = [
      'Redline §7.2 Limitation of liability',
      'Pay INV-2207 from Acme',
      'Split customers.name into fields',
      'Rotate the Stripe API keys',
      'Refund order #4821 for Maya',
      'Tag 14 tickets as Billing',
      'Bump stripe-js to 4.2.1',
      'Post release notes',
    ],
    [queue, save] = useState(tasks.map((_, i) => i)),
    [filter, set] = useState(0),
    [editing, edit] = useState(false),
    [drafts, update] = useState([
      'Each party’s total liability is limited to fees paid in the 24 months before the claim.',
      'Invoice for $240 due Friday.',
      'Backfill first and last name fields.',
      'Prepare replacement keys and verify integration.',
      'Return $38 to the original card.',
      'Apply the billing label to selected conversations.',
      'Update package and run checkout tests.',
      'Share the draft with the product team.',
    ])
  const shown = queue.filter(
      (i) =>
        filter === 0 ||
        (filter === 1 && i === 0) ||
        (filter === 2 && [1, 3, 4].includes(i)),
    ),
    current = shown[0],
    [action, log] = useState('')
  function decide(x) {
    if (current === undefined) return
    edit(false)
    log(x + ' · ' + tasks[current])
    save([
      ...queue.filter((i) => i !== current),
      ...(x === 'Skipped' ? [current] : []),
    ])
  }
  return (
    <div className="demo-review-center">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (editing) return
          const key = e.key.toLowerCase()
          if (key === 'e') edit(true)
          else if (['a', 'r', 's'].includes(key))
            decide({ a: 'Approved', r: 'Rejected', s: 'Skipped' }[key])
        }}
      >
        <div className="row">
          <b>◉ Review center</b>
          <small>{8 - queue.length} of 8 reviewed · oldest 14m</small>
        </div>
        <div
          className="rule grid mobile-stack"
          style={{ gridTemplateColumns: 'minmax(0,36%) minmax(0,1fr)' }}
        >
          <div className="stack">
            <Tabs
              labels={['All', 'High risk', 'Unsure']}
              value={filter}
              onChange={set}
            />
            {shown.map((i) => (
              <button
                key={i}
                className="clip"
                aria-pressed={i === current}
                onClick={() => {
                  edit(false)
                  save([i, ...queue.filter((k) => k !== i)])
                }}
              >
                ✦　{tasks[i]}
              </button>
            ))}
          </div>
          {current !== undefined ? (
            <div className="stack tile">
              <b>
                {
                  [
                    'Legal',
                    'Finance',
                    'Data',
                    'Ops',
                    'Support',
                    'Triage',
                    'Coder',
                    'Writer',
                  ][current]
                }{' '}
                agent
              </b>
              <p>{tasks[current]}</p>
              <small>
                {current === 0
                  ? 'Why · Northwind requested unlimited liability. The playbook caps it at twelve months.'
                  : 'Review this proposed action before continuing.'}
              </small>
              {editing ? (
                <textarea
                  autoFocus
                  rows={4}
                  value={drafts[current]}
                  onChange={(e) =>
                    update(
                      drafts.map((s, i) =>
                        current === i ? e.target.value : s,
                      ),
                    )
                  }
                />
              ) : (
                <p>{drafts[current]}</p>
              )}
              <div className="row wrap">
                <button className="strong" onClick={() => decide('Approved')}>
                  Approve
                </button>
                <button onClick={() => edit(!editing)}>
                  {editing ? 'Save' : 'Edit'}
                </button>
                <button onClick={() => decide('Rejected')}>Reject</button>
                <button onClick={() => decide('Skipped')}>Skip</button>
              </div>
            </div>
          ) : (
            <small>Queue clear</small>
          )}
        </div>
        <small>{action}</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-rewind-branches {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 620px;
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
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .blue {
    color: #59adff;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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
export default function RewindBranches() {
  const [step, control, reset] = usePlayback(23, 33),
    [branch, set] = useState(1)
  return (
    <div className="demo-rewind-branches">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>↶　Migrate billing to Stripe v2</b>
          <small>Attempt {branch + 1}</small>
          <span className="end">0:{step} / 0:33</span>
          {control}
        </div>
        <div className="chart stack rule" style={{ minHeight: 165 }}>
          <small>0:00　　　　　 0:10　　　　　 0:20　　　　　　 0:30</small>
          <b>⠿ Attempt 1</b>
          <div className="row wrap">
            {[
              'Read schema',
              'Write migration',
              'Run migration',
              'Drop old table',
            ].map((x, i) => (
              <button
                className={i < 2 ? 'blue tile' : 'mute tile'}
                key={x}
                onClick={() => {
                  set(branch + 1)
                  reset(5 + i * 6)
                }}
              >
                {x}
              </button>
            ))}
            <small className="bad">× 12 tests fail</small>
          </div>
          <div style={{ marginLeft: '37%', color: '#c78bff' }}>
            ╰── Attempt {branch + 1}
            <div className="tile">
              {step < 20
                ? 'Add backfill'
                : step < 33
                  ? 'Run migration'
                  : '✓ Tests passed'}
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: (step / 40) * 100 + '%',
              height: '100%',
              borderLeft: '1px solid #438ad1',
              pointerEvents: 'none',
            }}
          />
        </div>
        <div className="tile stack">
          <small>Context　200k window</small>
          {[49, 46, branch > 1 ? 38 : 0].map((v, i) => (
            <div className="row" key={i}>
              ⠿ Attempt {i + 1}
              <div className="grow">
                <Bar value={v / 2} color={i ? '#8766a5' : '#428fcd'} />
              </div>
              {v}k
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-root-cause-tree {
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-run-controls {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 525px;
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
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
export default function RunControls() {
  const [text, edit] = useState(''),
    [queue, save] = useState('Add a short FAQ at the end'),
    [mode, set] = useState(1),
    [steer, send] = useState(''),
    [ask, toggle] = useState(true)
  const words =
    'Subject — Meet the new dashboard. Hi team, starting Monday every run, its cost and anything waiting on your review live on one page. Open it from the sidebar, pin the views you use most and tell us what is missing in #feedback. Thanks for testing the beta with us.'.split(
      ' ',
    )
  const [step, advance, reset] = usePlayback(33, words.length, 340)
  return (
    <div className="demo-run-controls">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && advance.props.children === 'Pause')
            advance.props.onClick()
        }}
      >
        <div className="tile end" style={{ maxWidth: '80%', marginBottom: 15 }}>
          Draft the launch email for the new dashboard – friendly, under 120
          words, no jargon.
        </div>
        <div className="row">
          <span className="mark">⠿</span>
          <b>Launch writer</b>
          <span className="mute">
            {step === words.length
              ? 'Done'
              : advance.props.children === 'Pause'
                ? 'Writing'
                : 'Stopped'}
          </span>
        </div>
        <div style={{ marginLeft: 24 }}>
          {words.slice(0, step).join(' ')}
          <span className="blue">{step < words.length ? ' ▏' : ''}</span>
          {steer && <p className="blue">↳ {steer}</p>}
        </div>
        <div className="tile stack">
          {queue && (
            <div className="row">
              {queue}
              <button className="end" onClick={() => save('')}>
                Next ×
              </button>
            </div>
          )}
          <input
            placeholder="Steer the agent, or queue what’s next…"
            value={text}
            onChange={(e) => edit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && text) {
                send(text)
                edit('')
              }
            }}
          />
          <div className="row wrap">
            <Tabs labels={['Chat', 'Act']} value={mode} onChange={set} />
            <button onClick={() => toggle(!ask)}>
              {ask ? 'Ask first' : 'Auto'}
            </button>
            {text && (
              <button
                onClick={() => {
                  save(text)
                  edit('')
                }}
              >
                Queue
              </button>
            )}
            <small className="end">
              {Math.round((step * 100) / words.length)}%
            </small>
            <button className="tile" onClick={advance.props.onClick}>
              {advance.props.children === 'Pause'
                ? '□ Stop　Esc'
                : advance.props.children}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Route } from 'lucide-react'
const styles = \`.demo-run-transit {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
export default function RunTransit() {
  const [open, toggle] = useState(false)
  const [step, control] = usePlayback(380, 700, 1000),
    left = 700 - step
  return (
    <div className="demo-run-transit">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Route size={16} color="#44bfff" />
          <b>Customer migration</b>
          <button
            className="node end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Open →'}
          </button>
        </div>
        <div
          className="panel stack"
          style={{ minHeight: 142, justifyContent: 'center' }}
        >
          <div className="row">
            <div>
              <b>Postgres</b>
              <br />
              <small>prod-eu-1</small>
            </div>
            <span className="grow" style={{ borderTop: '1px solid #444' }} />
            <small>
              ETA · {Math.floor(left / 60)}m {left % 60}s
            </small>
            <span className="grow" style={{ borderTop: '1px solid #444' }} />
            <div>
              <b>Supabase</b>
              <br />
              <small>eu-central-1</small>
            </div>
          </div>
          <div style={{ position: 'relative', marginTop: 10 }}>
            <Bar
              value={step / 7}
              height={22}
              color="linear-gradient(110deg,#169bcf,#8fcfff,#3497ff)"
            />
            <span
              style={{
                position: 'absolute',
                left: 'max(0%,calc(' + step / 7 + '% - 18px))',
                top: 1,
              }}
            >
              ⠿
            </span>
          </div>
          {open && (
            <div className="rule">
              {step * 100} / 70,000 customers　{control}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Calendar } from 'lucide-react'
const styles = \`.demo-run-window {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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

export default function RunWindow() {
  const [open, toggle] = useState(false)
  const [start, move] = useState(30),
    [duration, resize] = useState(60),
    now = 62
  function time(v) {
    let n = 510 + v
    return (
      String(Math.floor(n / 60)).padStart(2, '0') +
      ':' +
      String(n % 60).padStart(2, '0')
    )
  }
  return (
    <div className="demo-run-window">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Calendar size={16} color="#ff6456" />
          <b>Nightly reindex</b>
          <button
            className="node end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Open →'}
          </button>
        </div>
        <div
          className="panel stack"
          style={{ minHeight: 142, justifyContent: 'center' }}
        >
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <small>08:30</small>
            <b>{time(start)}</b>
            <b>{time(start + duration)}</b>
            <small>11:30</small>
          </div>
          <div
            className="chart"
            style={{ height: 38, backgroundColor: '#262628' }}
          >
            <div
              style={{
                position: 'absolute',
                left: start / 1.8 + '%',
                width: duration / 1.8 + '%',
                background: 'linear-gradient(110deg,#fd6db5,#8a3539)',
                borderRadius: 7,
                lineHeight: '38px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}
            >
              ⠿ Indexer　▏
            </div>
            <input
              aria-label="Window start"
              type="range"
              min={0}
              max={180 - duration}
              value={start}
              onChange={(e) => move(+e.target.value)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                opacity: 0,
                cursor: 'grab',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: now / 1.8 + '%',
                height: '100%',
                borderLeft: '2px solid white',
                pointerEvents: 'none',
              }}
            />
          </div>
          <div className="row">
            Reindex search · {duration}m{' '}
            <span className="end" style={{ color: '#fb62b3' }}>
              {now < start
                ? 'Scheduled'
                : now >= start + duration
                  ? 'Finished'
                  : 'Running · ' + (start + duration - now) + 'm left'}
            </span>
          </div>
          {open && (
            <div className="rule">
              <label>
                Duration
                <input
                  type="range"
                  min="15"
                  max={180 - start}
                  step={1}
                  value={duration}
                  onChange={(e) => resize(+e.target.value)}
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Database,
  Wallet,
  ChartColumn,
  GitBranch,
  Users,
  ChevronDown,
  Pause,
  Play,
  Check,
  CircleAlert,
  Activity,
} from 'lucide-react'
const tasks = [
  [Database, 'Index workspace', 'Writing embeddings', 72, '#76baff'],
  [Wallet, 'Refund review', 'Approve a $240 refund', null, '#ffc066'],
  [ChartColumn, 'Weekly report', 'Checking numbers', 46, '#56dbbb'],
  [GitBranch, 'Dependency upgrade', 'Running 212 tests', 31, '#bc9cff'],
  [Users, 'Lead enrichment', 'Finding titles', 88, '#ef92ac'],
]
export default function RunningNow() {
  const [open, toggle] = useState(true)
  const [paused, setPaused] = useState([3])
  const [refund, review] = useState('pending')
  const [details, expand] = useState(false)
  const approved = refund === 'approved'
  return (
    <section className="run-monitor">
      <style>{css}</style>
      <button
        className="run-summary"
        type="button"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Activity size={17} color="#66dfb7" />
        {4 - paused.length} running
        {!approved && <span>1 needs you</span>}
        <ChevronDown
          size={16}
          style={{ transform: open ? 'rotate(180deg)' : '' }}
        />
      </button>
      {open && (
        <div className="run-list">
          <header>
            Background tasks <span>{tasks.length}</span>
          </header>
          {tasks.map(([Icon, name, step, percent, tint], i) => {
            const waiting = percent === null
            const stop = paused.includes(i)
            return (
              <div key={name} className="run-job" style={{ '--accent': tint }}>
                <div className="job-icon">
                  <Icon size={18} />
                </div>
                <div className="job-copy">
                  <b>{name}</b>
                  <small>
                    {waiting && approved
                      ? 'Refund approved'
                      : stop
                        ? 'Paused · ' + percent + '%'
                        : step}
                  </small>
                  {details && !waiting && <small>{percent}% complete</small>}
                </div>
                {waiting ? (
                  approved ? (
                    <Check size={17} color="#66dfb7" />
                  ) : (
                    <button
                      type="button"
                      className="review"
                      onClick={() =>
                        review(refund === 'review' ? 'pending' : 'review')
                      }
                    >
                      <CircleAlert size={14} />{' '}
                      {refund === 'review' ? 'Close' : 'Review'}
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    aria-label={(stop ? 'Resume ' : 'Pause ') + name}
                    title={stop ? 'Resume' : 'Pause'}
                    onClick={() =>
                      setPaused(
                        stop ? paused.filter((x) => x !== i) : [...paused, i],
                      )
                    }
                  >
                    {stop ? <Play size={15} /> : <Pause size={15} />}
                  </button>
                )}
                {waiting && refund === 'review' && (
                  <div className="run-refund">
                    Order #4021 · duplicate charge{' '}
                    <button type="button" onClick={() => review('approved')}>
                      Approve $240
                    </button>
                  </div>
                )}
                {!waiting && (
                  <div className="run-progress">
                    <div
                      style={{
                        width: percent + '%',
                        background: stop ? '#777e89' : tint,
                      }}
                    />
                  </div>
                )}
              </div>
            )
          })}
          <button
            type="button"
            className="run-all"
            aria-expanded={details}
            onClick={() => expand(!details)}
          >
            {details ? 'Hide progress' : 'Show progress'}
          </button>
        </div>
      )}
    </section>
  )
}
const css = /* css */ \`
.run-monitor{width:min(440px,100%);font:500 13px/1.4 system-ui,sans-serif;letter-spacing:-.012em;color:light-dark(#19202a,#f1f3f8);--surface:light-dark(white,#1b1e25);--stroke:#838ea52f;--dim:light-dark(#596276,#aab2c0);text-align:left;container-type:inline-size}
.run-monitor button,.run-monitor header,.run-monitor .job-icon{display:flex;align-items:center;justify-content:center;gap:7px}
.run-monitor button{border:1px solid var(--stroke);background:#949db40c;color:inherit;font:inherit;border-radius:8px;padding:7px;cursor:pointer;transition:background .15s}
.run-monitor button:hover{background:#9aa7bb26}
.run-monitor .run-summary{background:var(--surface);border-radius:24px;margin:0 0 10px auto;padding:8px 14px}
.run-summary span,.run-monitor button.review{color:light-dark(#8f5100,#ffbe63);border:none;border-radius:6px;background:#ed9b241a;font-size:12px;padding:4px 7px}
.run-list{background:var(--surface);border:1px solid var(--stroke);border-radius:16px;padding:0 17px;box-shadow:0 12px 28px #0001}
.run-monitor header{justify-content:start;padding:15px 0;font-weight:650;font-size:14px}
.run-monitor header span{font-size:12px;padding:2px 6px;border-radius:5px;background:var(--stroke)}
.run-job{display:grid;grid-template-columns:34px 1fr auto;gap:6px 12px;align-items:center;padding:13px 0;border-top:1px solid var(--stroke)}
.run-job .job-icon{color:var(--accent);background:color-mix(in srgb,currentColor 12%,transparent);border-radius:10px;height:34px}
.run-job b{font-weight:620}
.run-job small{display:block;font-size:12px;color:var(--dim);margin-top:2px}
.run-job .run-progress{grid-column:2;border-radius:5px;height:3px;background:var(--stroke)}
.run-job .run-progress div{height:100%;border-radius:inherit}
.run-job .run-refund{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#ed9b2412;padding:8px;border-radius:8px;font-size:12px}
.run-monitor button.run-all{width:100%;border:none;border-top:1px solid var(--stroke);color:var(--dim);border-radius:0;padding:13px;background:transparent}
.run-monitor button.run-all:hover{color:inherit}
@container(max-width:340px){.run-monitor .run-list{padding:0 10px}.run-job{gap:7px}.run-job small{font-size:11px}.run-monitor .review svg{display:none}}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
