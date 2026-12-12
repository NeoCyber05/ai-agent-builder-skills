System.register([],(function(e,t){"use strict";return{execute:(function(){e("r",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-rerank-list {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 390px;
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
export default function RerankList() {
  const [step, control] = usePlayback(1, 6, 1300),
    [selected, set] = useState(-1),
    rows = [
      'Billing › Payment methods',
      'Billing › Pending holds',
      'Pricing',
      'Charged twice on the 1st',
      'Refunds',
      'Invoices › Proration',
    ],
    scores = [0.22, 0.93, 0.12, 0.98, 0.62, 0.34],
    order = [0, 1, 2, 3, 4, 5]
  if (step === 6) order.sort((a, b) => scores[b] - scores[a])
  return (
    <div className="demo-rerank-list">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Reranker</b>
          <small className="end">Reranking {step}/6</small>
          {control}
        </div>
        <b>⌕　Why was my card charged twice?</b>
        <div className="tile stack">
          <small>6 chunks　　　　　　Relevance</small>
          {order.map((i, k) => (
            <button
              className="row"
              key={i}
              aria-pressed={selected === i}
              onClick={() => set(i)}
              style={{
                borderTop:
                  step === 6 && k === 3 ? '1px dashed #56bcff' : 'none',
                opacity: step === 6 && k > 2 ? 0.5 : 1,
              }}
            >
              {k + 1}
              <div className="grow">
                <b>{rows[i]}</b>
                <div className={selected === i ? '' : 'clip'}>
                  <small>
                    {
                      [
                        'Add a card under Settings → Billing.',
                        'A pending hold may appear beside the charge.',
                        'Plans are billed monthly.',
                        'One charge was temporary and disappeared.',
                        'Refunds take 5–10 business days.',
                        'Mid-month upgrades add prorated charges.',
                      ][i]
                    }
                  </small>
                </div>
              </div>
              <div style={{ width: '12%' }}>
                <Bar
                  value={scores[i] * 100}
                  color={i < step ? '#368fdb' : '#666'}
                />
              </div>
              {scores[i].toFixed(2)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
`},Symbol.toStringTag,{value:"Module"})))})}}));
