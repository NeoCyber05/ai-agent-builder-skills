System.register([],(function(e,t){"use strict";return{execute:(function(){e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
            paths={[
              [50, 18, 16, 50],
              [50, 18, 50, 50, '#666'],
              [50, 18, 85, 50, '#666'],
              [16, 50, 16, 84],
              [16, 50, 50, 84, '#666'],
            ]}
          />
          <div className="node stack" style={{ gridColumn: 2 }}>
            <b>Checkout tests failing</b>
            <small>checkout.test.ts</small>
            <span className="bad">Failed 4 of 12</span>
          </div>
          {names.map((x, i) => (
            <button
              className="node stack"
              key={x}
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    [queue, save] = useState('Add a packing list for March weather'),
    [mode, set] = useState(1),
    [steer, send] = useState(''),
    [ask, toggle] = useState(true)
  const words =
    'Day 1 — Alfama and Graça. Start at the Miradouro da Senhora do Monte before the crowds, then walk down through Graça to a late lunch at a tasca near the Feira da Ladra. Day 2 — Belém for pastries and the waterfront. Day 3 — Take a train to Sintra for the gardens.'.split(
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
          Plan four days in Lisbon in March – good food, one day trip, nothing
          too touristy.
        </div>
        <div className="row">
          <span className="mark">⠿</span>
          <b>Trip planner</b>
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-running-now {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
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
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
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

export default function RunningNow() {
  const [open, toggle] = useState(true),
    [statuses, set] = useState([1, 2, 1, 0, 1]),
    [review, show] = useState(false),
    [expanded, expand] = useState(false)
  return (
    <div className="demo-running-now">
      <style>{styles}</style>
      <div className="stack">
        <div className="panel row">
          <b>◩　Acme / Agents</b>
          <button
            className="end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            ◉ {statuses.filter((x) => x === 1).length} running　·　
            {statuses.includes(2) ? '1 needs you' : 'All clear'}{' '}
            {open ? '⌃' : '⌄'}
          </button>
        </div>
        {open && (
          <div
            className="panel stack end"
            style={{ width: expanded ? '100%' : 'min(100%,310px)' }}
          >
            <small>BACKGROUND TASKS　5</small>
            {[
              'Ingest pipeline',
              'Refund review',
              'Weekly report',
              'Dependency upgrade',
              'Lead enrichment',
            ].map((x, i) => (
              <div className="row" key={x}>
                <span className={statuses[i] === 2 ? 'warn' : 'ok'}>◷</span>
                <div className="grow">
                  <b>{x}</b>
                  <br />
                  <small>
                    {statuses[i] === 0 ? 'Paused · ' : ''}
                    {
                      [
                        'Writing the index',
                        'Approve a $240 refund',
                        'Checking numbers',
                        'Running 212 tests',
                        'Finding titles',
                      ][i]
                    }
                  </small>
                </div>
                <button
                  disabled={statuses[i] === 3}
                  onClick={() =>
                    statuses[i] === 2
                      ? show(!review)
                      : set(statuses.map((v, k) => (k === i ? 1 - v : v)))
                  }
                >
                  {['Resume', 'Pause', 'Open', 'Approved'][statuses[i]]}
                </button>
              </div>
            ))}
            {review && (
              <button
                className="strong"
                onClick={() => {
                  set(statuses.map((x) => (x === 2 ? 3 : x)))
                  show(false)
                }}
              >
                Approve $240 refund
              </button>
            )}
            <button className="rule" onClick={() => expand(!expanded)}>
              {expanded ? 'Collapse' : 'Open Tasks　›'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-scheduled-runs {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
export default function ScheduledRuns() {
  const tasks = [
      'Public API docs',
      'Fix the flaky checkout suite',
      'Support themes for October',
      'Split billing into a service',
      'November changelog',
      'Upgrade to React 19',
      'Triage 120 open issues',
      'Ship the v3.0 release',
      'Q4 metrics report',
      'Rebuild help center search',
    ],
    loads = [45, 35, 25, 90, 20, 30, 25, 60, 40, 20]
  const [slots, save] = useState([-1, -1, -1, -1, -1, 0, 1, 2, 3, 7]),
    [active, set] = useState(0),
    [mode, toggle] = useState(0)
  function used(slot, data) {
    return data.reduce((n, v, i) => n + (v === slot ? loads[i] : 0), 0)
  }
  function assign(id) {
    if (used(id, slots) + loads[active] <= 100)
      save(slots.map((x, i) => (i === active ? id : x)))
  }
  function auto() {
    const next = [...slots]
    next.forEach((x, i) => {
      if (x < 0)
        next[i] =
          Array.from({ length: 9 }, (_, j) => j).find(
            (j) => used(j, next) + loads[i] <= 100,
          ) ?? -1
    })
    save(next)
  }
  function cards(id) {
    return tasks.map(
      (x, i) =>
        slots[i] === id && (
          <button
            className="node stack"
            key={x}
            aria-pressed={id === -1 && active === i}
            onClick={(e) => {
              e.stopPropagation()
              set(i)
              if (id !== -1) save(slots.map((v, k) => (k === i ? -1 : v)))
            }}
          >
            <b>{x}</b>
            <small>Codex · {loads[i]}%</small>
          </button>
        ),
    )
  }
  return (
    <div className="demo-scheduled-runs">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>This week</b>
          <small>5-hour sessions</small>
          <span className="end" />
          <Tabs
            labels={['✦ Auto', 'Manual']}
            value={mode}
            onChange={(i) => {
              toggle(i)
              if (!i) auto()
            }}
          />
        </div>
        <div className="scroll">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 5,
              minWidth: 490,
            }}
          >
            <div
              className="stack panel"
              style={{ gridRow: 'span 4', padding: 5 }}
            >
              To schedule　{slots.filter((x) => x < 0).length}
              {cards(-1)}
            </div>
            {['TUE 27', 'WED 28', 'THU 29'].map((d) => (
              <small key={d}>{d}</small>
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <div
                className="tile stack"
                key={i}
                onClick={() => assign(i)}
                style={{ minHeight: 94, cursor: 'pointer', padding: 4 }}
              >
                {cards(i)}
                <div style={{ marginTop: 'auto' }}>
                  <Bar value={used(i, slots)} color="#777" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Circle } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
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
export default function SelfReviewLoop({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const round = at < 0 ? 2 : at,
    scores = [58, 74, 91]
  return (
    <div
      className="ex-self-review-loop"
      style={{ width: '100%', maxWidth: 680 }}
    >
      <style>{\`.ex-self-review-loop{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-self-review-loop *{box-sizing:border-box;min-width:0}
.ex-self-review-loop :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-self-review-loop :is(button,select,summary){cursor:pointer}
.ex-self-review-loop button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-self-review-loop button:hover,.ex-self-review-loop button[aria-pressed=true]{background:#8883}
.ex-self-review-loop button:disabled{opacity:.4;cursor:default}
.ex-self-review-loop .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-self-review-loop .primary:hover{opacity:.84}
.ex-self-review-loop .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-self-review-loop .r+.r{margin-top:9px}
.ex-self-review-loop .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-self-review-loop .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-self-review-loop .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-self-review-loop .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-self-review-loop .tabs button[aria-pressed=true],.ex-self-review-loop .tabs button:hover{color:inherit;background:#8883}
.ex-self-review-loop small,.ex-self-review-loop .quiet{color:var(--dim);font-weight:430}
.ex-self-review-loop small{font-size:11.5px}
.ex-self-review-loop .push{margin-left:auto}
.ex-self-review-loop .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-self-review-loop hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-self-review-loop progress{accent-color:var(--blue)}
.ex-self-review-loop :is(h2,h3,p){margin:0}
.ex-self-review-loop button svg{flex:none}
.ex-self-review-loop option{background:var(--plate)}
@container(max-width:620px){.ex-self-review-loop .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-self-review-loop .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-self-review-loop *{animation:none!important;transition:none!important}}
.ex-self-review-loop .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-self-review-loop .line+.line{border-top:1px solid var(--line)}.ex-self-review-loop button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-self-review-loop .strip{overflow:auto}.ex-self-review-loop .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Self-review</b>
          <small>Launch email for Pricing v2</small>
          <span className="push" />
          <Tag color="#2abd77">
            {round === 2 ? 'Passed in 3 rounds' : 'Revision ' + (round + 1)}
          </Tag>
        </Row>
        <hr />
        <Grid>
          <div
            style={{
              position: 'relative',
              maxWidth: 240,
              margin: 'auto',
              width: '100%',
            }}
          >
            <svg viewBox="0 0 200 200">
              {scores.map((s, i) => (
                <circle
                  key={s}
                  cx={100}
                  cy={100}
                  r={65 + i * 12}
                  fill="none"
                  stroke={i > round ? '#8883' : colors[i % 2]}
                  strokeWidth="4"
                  strokeDasharray={s + ' 100'}
                  pathLength="100"
                  transform="rotate(-90 100 100)"
                />
              ))}
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeContent: 'center',
                textAlign: 'center',
              }}
            >
              <b className="big">{scores[round]}</b>
              {round === 2 ? 'Passed' : 'Review'}
            </div>
          </div>
          <div>
            <Row>
              <Tag>Writer</Tag>
              <Tag color={colors[1]}>Critic</Tag>
            </Row>
            {[
              'Too long, no price in the subject',
              'Tone too formal for our list',
              'Clear, on brand, one call to action',
            ].map((s, i) => (
              <button
                className="line"
                aria-pressed={round === i}
                key={s}
                onClick={() => pick(i)}
              >
                <Circle size={13} color={i === 2 ? '#2abd77' : colors[1]} />
                {s}
                <b className="push">{scores[i]}</b>
              </button>
            ))}
            <hr />
            <small>
              {
                [
                  'Our new pricing options are here',
                  'Introducing the new $19 plan',
                  'Meet Pro. More room for $19.',
                ][round]
              }
            </small>
          </div>
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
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
export default function SetupGuide({ onAction }) {
  const [done, D] = useState(['Verify your email']),
    [open, O] = useState(0)
  const groups = [
    [
      'Set up your workspace',
      'Choose a workspace name',
      'Invite teammates',
      'Connect your calendar',
    ],
    ['Set up billing', 'Select a plan', 'Add billing details'],
    ['Verify your account', 'Verify your email'],
  ]
  return (
    <div className="ex-setup-guide" style={{ width: '100%', maxWidth: 390 }}>
      <style>{\`.ex-setup-guide{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-setup-guide *{box-sizing:border-box;min-width:0}
.ex-setup-guide :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-setup-guide :is(button,select,summary){cursor:pointer}
.ex-setup-guide button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-setup-guide button:hover,.ex-setup-guide button[aria-pressed=true]{background:#8883}
.ex-setup-guide button:disabled{opacity:.4;cursor:default}
.ex-setup-guide .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-setup-guide .primary:hover{opacity:.84}
.ex-setup-guide .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-setup-guide .r+.r{margin-top:9px}
.ex-setup-guide .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-setup-guide .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-setup-guide .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-setup-guide .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-setup-guide .tabs button[aria-pressed=true],.ex-setup-guide .tabs button:hover{color:inherit;background:#8883}
.ex-setup-guide small,.ex-setup-guide .quiet{color:var(--dim);font-weight:430}
.ex-setup-guide small{font-size:11.5px}
.ex-setup-guide .push{margin-left:auto}
.ex-setup-guide .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-setup-guide hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-setup-guide progress{accent-color:var(--blue)}
.ex-setup-guide :is(h2,h3,p){margin:0}
.ex-setup-guide button svg{flex:none}
.ex-setup-guide option{background:var(--plate)}
@container(max-width:620px){.ex-setup-guide .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-setup-guide .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-setup-guide *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>Setup guide</b>
          <small className="push">{done.length}/6</small>
        </Row>
        <br />
        <Meter v={(done.length * 100) / 6} />
        <hr />
        {groups.map(([title, ...rows], i) => (
          <div className={open === i ? 'box' : ''} key={title}>
            <button
              aria-expanded={open === i}
              onClick={() => O(open === i ? -1 : i)}
              style={{
                width: '100%',
                justifyContent: 'space-between',
                background: 'none',
                border: 0,
                textDecoration: rows.every((t) => done.includes(t))
                  ? 'line-through'
                  : '',
              }}
            >
              {title} <ChevronDown size={14} />
            </button>
            {i === open &&
              rows.map((t) => (
                <label
                  className="r"
                  key={t}
                  style={{
                    textDecoration: done.includes(t) ? 'line-through' : 'none',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={done.includes(t)}
                    onChange={() =>
                      D(
                        done.includes(t)
                          ? done.filter((x) => x !== t)
                          : [...done, t],
                      )
                    }
                  />
                  {t}
                </label>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
