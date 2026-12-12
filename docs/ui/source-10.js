System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Folder } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  {
    name: 'Claude Code',
    model: '2 updates',
    description: '',
    status: '',
    x: 12,
    y: 5,
    width: 23,
    info: 'Support inbox and Billing API',
  },
  {
    name: 'Kenny',
    model: '2 updates',
    description: '',
    status: '',
    x: 37,
    y: 5,
    width: 23,
    info: 'Support inbox and Onboarding',
  },
  {
    name: 'Codex',
    model: '2 updates',
    description: '',
    status: '',
    x: 63,
    y: 5,
    width: 23,
    info: 'Billing API and Onboarding',
  },
  {
    name: 'Keth',
    model: '1 update',
    description: '',
    status: '',
    x: 88,
    y: 5,
    width: 23,
    info: 'Design system',
  },
  {
    name: 'Support inbox',
    model: 'Intercom',
    description: 'Fixed the refund macro',
    status: '',
    x: 12,
    y: 48,
    width: 24,
    info: '3 new replies ready for review',
  },
  {
    name: 'Billing API',
    model: 'GitHub',
    description: 'Sign off on Stripe v2 migration',
    status: 'Review',
    x: 37,
    y: 48,
    width: 24,
    info: 'Migration ready to merge',
  },
  {
    name: 'Onboarding',
    model: 'Linear',
    description: 'Split ENG-212 into 3 subtasks',
    status: '',
    x: 63,
    y: 48,
    width: 24,
    info: 'New onboarding checklist subtasks',
  },
  {
    name: 'Design system',
    model: 'Figma',
    description: 'Documented the new Button states',
    status: '',
    x: 88,
    y: 48,
    width: 24,
    info: 'Published hover and focus states',
  },
  {
    name: 'Replies',
    model: '3 today · Active',
    description: '',
    status: '',
    x: 12,
    y: 94,
    width: 23,
    info: 'Intercom · 3 replies',
  },
  {
    name: 'Pull requests',
    model: '1 open',
    description: '',
    status: '',
    x: 37,
    y: 94,
    width: 23,
    info: 'GitHub · Stripe v2 migration',
  },
  {
    name: 'Tickets',
    model: '3 today · 91%',
    description: '',
    status: '',
    x: 63,
    y: 94,
    width: 23,
    info: 'Linear · ENG-212',
  },
  {
    name: 'Docs',
    model: '2 today · Welcome',
    description: '',
    status: '',
    x: 88,
    y: 94,
    width: 23,
    info: 'Figma · Button documentation',
  },
]
const links = [
  [0, 4, 3],
  [0, 5, 3],
  [1, 4, 1],
  [1, 6, 1],
  [2, 5],
  [2, 6],
  [3, 7, 2],
  [4, 8],
  [5, 9],
  [6, 10],
  [7, 11],
]

export default function AgentBoard() {
  const [selected, select] = useState(-1)
  const [approved, approve] = useState(false)
  return (
    <div className="local-agent-board">
      <style>{styles}</style>
      <div className="surface">
        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                {i > 7 ? (
                  <Folder fill="#4cb1ff" color="#4cb1ff" size="1.5em" />
                ) : (
                  <Dot i={i} />
                )}
                <div>
                  <b>{name}</b>
                  <small>{model}</small>
                </div>
              </div>
              {description && (
                <>
                  <div
                    className="desc"
                    style={{
                      background: i === 5 && !approved ? '#391f21' : '#2b2b2d',
                    }}
                  >
                    <small>{rows[i - 4].name}</small>
                    {description}
                  </div>
                  <div className="ticks">
                    {Array.from({ length: 12 }, (_, j) => (
                      <i
                        key={j}
                        style={{ background: j > 9 ? colors[i] : '#313135' }}
                      />
                    ))}
                  </div>
                  <small>
                    {status && !approved
                      ? 'Needs you · Review'
                      : i === 5
                        ? 'Approved'
                        : '2 updates'}
                  </small>
                </>
              )}
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected === 5 && (
              <button
                type="button"
                className="chip"
                onClick={() => approve(!approved)}
              >
                {approved ? 'Reset' : 'Approve'}
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-board {
  width: 100%;
  max-width: 647px;
  margin: auto;
  container-type: inline-size;
  font:
    500 10px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(10px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(10px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 32em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 36.8em;
    }
  }
  .node .desc {
    padding: 0.7em;
    height: 6em;
    border-radius: 0.4em;
  }
  .ticks {
    display: flex;
    gap: 0.15em;
    margin: 0.6em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.15em;
  }
  .node {
    padding: 0.62em;
  }
  @container (max-width:450px) {
    .diagram {
      height: 41em;
    }
    .node {
      font-size: 0.9em;
    }
    .node .desc {
      height: 9em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, GitBranch, Play, Pause } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Meter({ value, color = '#44adff' }) {
  return (
    <div className="meter">
      <i style={{ width: value + '%', background: color }} />
    </div>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  [
    'Report lead',
    'Write the draft',
    '53',
    '28',
    '30k',
    'Waited for 3 summaries',
  ],
  [
    'Market research',
    'Read 12 sources',
    '9',
    '24',
    '119k',
    'Sent market summary',
  ],
  [
    'Fact check',
    'Check 18 claims',
    '83',
    '17',
    '30k',
    'Validated final report',
  ],
  ['Competitors', 'Compare pricing', '21', '26', '81k', '5 sites compared'],
  [
    'Customer voice',
    'Cluster 1,784 tickets',
    '6',
    '33',
    '55k',
    'Extracted top themes',
  ],
  ['Style edit', 'Tone', '83', '12', '11k', 'Copy review'],
]

export default function AgentBranches() {
  const [selected, select] = useState(-1)
  const [paused, pause] = useState(false)
  return (
    <div className="local-agent-branches">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <GitBranch size="1em" />
          <b>Q4 market report</b>
          <small>Report lead at work</small>
          <span className="end">0:57 / 1:04</span>
          <button
            type="button"
            aria-label={paused ? 'Resume' : 'Pause'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size="1em" /> : <Pause size="1em" />}
          </button>
        </div>
        <div className="timeline">
          <div className="line">
            <div className="who" />
            <div
              className="line fill"
              style={{ justifyContent: 'space-between' }}
            >
              {['−45s', '−30s', '−15s', 'now'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </div>
            <div className="duration" />
          </div>
          {rows.map(([name, label, left, width, time, note], i) => (
            <div key={name} className="lane line">
              <div className="who">
                <Dot i={i} /> {name}
              </div>
              <div className="track">
                {i > 0 && (
                  <i
                    style={{
                      position: 'absolute',
                      height: i * 100 + '%',
                      width: '3%',
                      border: '1px solid ' + colors[i],
                      borderWidth: '0 1px 1px 0',
                      bottom: '50%',
                      left: (i === 2 || i === 5 ? 78 : 50) + '%',
                      borderRadius: '0 0 .6em 0',
                    }}
                  />
                )}
                <button
                  type="button"
                  className="span"
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                  title={label + ' · ' + note}
                  style={{
                    left: left + '%',
                    width: width + '%',
                    color: colors[i % 8],
                    backgroundColor: colors[i % 8] + '21',
                    opacity: paused ? 0.55 : 1,
                  }}
                >
                  <span>{label}</span>
                </button>
              </div>
              <small className="duration">{time}</small>
            </div>
          ))}
        </div>
        <div className="line foot head">
          Context<small className="end">200k window each</small>
        </div>
        <div className="cols" style={{ '--columns': 2 }}>
          {rows.map(([name, , , , t], i) => (
            <div className="line" key={name}>
              <Dot i={i} />
              {name}
              <div className="fill">
                <Meter value={parseInt(t) / 2} color={colors[i]} />
              </div>
              {t}
            </div>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected][1]}</b> · {rows[selected][5]}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-branches {
  width: 100%;
  max-width: 726px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .track {
    height: 3em;
  }
  .track:before {
    content: "";
    position: absolute;
    top: 50%;
    width: 100%;
    border-top: 1px dashed #606065;
  }
  .span {
    font-size: 0.82em;
  }
  .lane {
    border: 0;
  }
  .surface .cols {
    font-size: 0.9em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, GitBranch, Hash, FileText, PenTool, RotateCcw } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['Read the brief', '', '0:09'],
  ['Scaffolded the pricing page', '4 files', '0:30'],
  ['Wrote the plan copy', '1 file', '0:47'],
  ['Built the pricing table', '3 files', '1:21'],
  ['Added Stripe checkout', '5 files', '2:02'],
  ['Tests failing – 4 of 12', '', '2:28'],
  ['Switched to Stripe Elements', '3 files', '3:06'],
]

export default function AgentCheckpoints() {
  const [selected, select] = useState(-1)
  const [active, setActive] = useState(6)
  return (
    <div className="local-agent-checkpoints">
      <style>{styles}</style>
      <div className="surface">
        <div className="line wrap head">
          <GitBranch size="1em" />
          <b>Checkpoints</b>
          <span className="fade">Ship the pricing page</span>
          <small className="end">7 checkpoints · 2 attempts · $0.54</small>
        </div>
        <div className="rail">
          {rows.map(([name, files, time], i) => (
            <button
              type="button"
              aria-pressed={selected === i}
              className={
                'item line ' +
                ((active === 6 && [4, 5].includes(i)) || i > active
                  ? 'muted'
                  : '')
              }
              key={name}
              onClick={() => select(i)}
            >
              <span
                className="point"
                style={{
                  marginRight: '1.2em',
                  marginLeft: i === 6 ? '1em' : 0,
                }}
              >
                {i === active ? '●' : '•'}
              </span>
              {i === 0 ? (
                <Hash size="1em" color="#42cba2" />
              ) : i === 1 || i === 5 ? (
                <GitBranch size="1em" />
              ) : i === 2 ? (
                <FileText size="1em" />
              ) : i === 3 ? (
                <PenTool size="1em" color="#ef638d" />
              ) : (
                <Badge color="#a594ff">S</Badge>
              )}
              <span className="fill">
                {name}{' '}
                {i === 5 ? (
                  <Badge color="#ff8866">Failed</Badge>
                ) : i === 6 ? (
                  <Badge>Attempt 2</Badge>
                ) : null}
              </span>
              {files && <small className="hide">▰ {files}</small>}
              <small style={{ width: '3em', textAlign: 'right' }}>{time}</small>
            </button>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <button
              type="button"
              className="chip"
              onClick={() => {
                setActive(selected)
                select(-1)
              }}
            >
              <RotateCcw size="1em" />
              Restore {rows[selected][0]}
            </button>
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-checkpoints { width:100%; max-width:578px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .wrap{flex-wrap:wrap} .end{margin-left:auto} .fade{color:var(--gray)} .muted{opacity:.5} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .hide{display:none} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .point{font-size:.9em;background:#1d1d20}.rail .item:last-child:before{content:"";position:absolute;left:.58em;height:6em;bottom:1em;width:1em;border:solid var(--blue);border-width:1px 1px 0 0;border-radius:0 1em 0 0} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Grid2X2 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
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
export default function AgentConsensus({ onAction }) {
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
  const agents = [
    'Architect',
    'Cost agent',
    'Security agent',
    'Data agent',
    'Ops agent',
  ]
  const reasons = [
    'Low latency on aggregations',
    'Compressed storage saves 40%',
    'Keep customer events inside our own VPC',
    'Fast batch inserts',
    'Manage data with fewer replicas',
  ]
  return (
    <div
      className="ex-agent-consensus"
      style={{ width: '100%', maxWidth: 680 }}
    >
      <style>{\`.ex-agent-consensus{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-consensus *{box-sizing:border-box;min-width:0}
.ex-agent-consensus :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-consensus :is(button,select,summary){cursor:pointer}
.ex-agent-consensus button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-consensus button:hover,.ex-agent-consensus button[aria-pressed=true]{background:#8883}
.ex-agent-consensus button:disabled{opacity:.4;cursor:default}
.ex-agent-consensus .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-consensus .primary:hover{opacity:.84}
.ex-agent-consensus .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-consensus .r+.r{margin-top:9px}
.ex-agent-consensus .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-consensus .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-consensus .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-consensus .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-consensus .tabs button[aria-pressed=true],.ex-agent-consensus .tabs button:hover{color:inherit;background:#8883}
.ex-agent-consensus small,.ex-agent-consensus .quiet{color:var(--dim);font-weight:430}
.ex-agent-consensus small{font-size:11.5px}
.ex-agent-consensus .push{margin-left:auto}
.ex-agent-consensus .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-consensus hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-consensus progress{accent-color:var(--blue)}
.ex-agent-consensus :is(h2,h3,p){margin:0}
.ex-agent-consensus button svg{flex:none}
.ex-agent-consensus option{background:var(--plate)}
@container(max-width:620px){.ex-agent-consensus .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-consensus .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-consensus *{animation:none!important;transition:none!important}}
.ex-agent-consensus .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-consensus .line+.line{border-top:1px solid var(--line)}.ex-agent-consensus button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-consensus .strip{overflow:auto}.ex-agent-consensus .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-consensus .diagram{display:grid;grid-template-columns:31% 30% 39%;align-items:center;margin-bottom:14px}.ex-agent-consensus .diagram button{height:36px;width:100%;justify-content:flex-start;margin:2px 0;padding:3px;font-size:12px}@container(max-width:420px){.ex-agent-consensus .diagram{grid-template-columns:40% 16% 44%}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Consensus</b>
          <small>Which database for the analytics events?</small>
          <span className="push" />
          <Tag color="#24bc75">4/5 agree</Tag>
        </Row>
        <hr />
        <div className="diagram">
          <div>
            {agents.map((s, i) => (
              <button key={s} aria-pressed={at === i} onClick={() => pick(i)}>
                <Grid2X2 color={colors[i]} size={14} />
                {s}
              </button>
            ))}
          </div>
          <svg
            width="100%"
            height="200"
            viewBox="0 0 160 200"
            preserveAspectRatio="none"
          >
            {agents.map((s, i) => (
              <path
                key={s}
                stroke={colors[i]}
                opacity={at < 0 || at === i ? 1 : 0.2}
                strokeDasharray={i === 2 ? '3 3' : ''}
                d={
                  'M0 ' +
                  (20 + i * 40) +
                  ' C80 ' +
                  (20 + i * 40) +
                  ' 80 ' +
                  (i === 2 ? 100 : 32) +
                  ' 160 ' +
                  (i === 2 ? 100 : 32)
                }
                fill="none"
              />
            ))}
          </svg>
          <div>
            {['ClickHouse', 'Postgres + Timescale', 'BigQuery'].map((s, i) => (
              <div key={s} style={{ padding: 9, opacity: i ? 0.62 : 1 }}>
                <b>{s}</b>
                {!i && <Tag color="#25b980">Consensus</Tag>}
                <br />
                <small>
                  {[4, 1, 0][i]} votes ·{' '}
                  {['Column store', 'Self-hosted', 'Managed'][i]}
                </small>
              </div>
            ))}
          </div>
        </div>
        <Tag color={colors[at < 0 ? 2 : at]}>
          {agents[at < 0 ? 2 : at]} · {reasons[at < 0 ? 2 : at]}
        </Tag>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Meter({ value, color = '#44adff' }) {
  return (
    <div className="meter">
      <i style={{ width: value + '%', background: color }} />
    </div>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  {
    name: 'Lead',
    model: 'Claude Opus',
    description: 'Watching the patch',
    status: 'Working',
    x: 50,
    y: 14,
    width: 30,
    info: 'Assigned the crash to Researcher',
  },
  {
    name: 'Researcher',
    model: 'Claude Sonnet',
    description: 'Found the cause',
    status: 'Done',
    x: 17,
    y: 47,
    width: 29,
    info: 'Confirmed empty cart triggers the crash',
  },
  {
    name: 'Coder',
    model: 'Claude Sonnet',
    description: 'Writing 2 tests',
    status: 'Working',
    x: 50,
    y: 47,
    width: 29,
    info: 'Received the empty cart fix from Lead',
  },
  {
    name: 'Reviewer',
    model: 'Claude Opus',
    description: 'Waiting for work',
    status: 'Idle',
    x: 83,
    y: 47,
    width: 29,
    info: 'Waiting for a patch from Coder',
  },
  {
    name: 'Web search',
    model: '',
    description: 'Found 3 matches',
    status: 'Done',
    x: 19,
    y: 75,
    width: 28,
    info: 'Three related issues in the tracker',
  },
  {
    name: 'Linter',
    model: '',
    description: 'Linting 3 files',
    status: '',
    x: 52,
    y: 75,
    width: 28,
    info: 'No errors in checkout.ts',
  },
  {
    name: 'Docs writer',
    model: '',
    description: 'Idle',
    status: '',
    x: 84,
    y: 75,
    width: 27,
    info: 'Watching for approval from Reviewer',
  },
  {
    name: 'Test runner',
    model: '',
    description: 'Waiting for build',
    status: '',
    x: 52,
    y: 95,
    width: 28,
    info: 'Run checkout test suite',
  },
]
const links = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4, 1],
  [2, 5],
  [2, 7],
  [3, 6, 5],
]

export default function AgentCrew() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-crew">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Fix the checkout crash</b>
          <small className="end">3 working　 8 agents</small>
        </div>

        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b>
                  <small>{model}</small>
                </div>
                {status && (
                  <Badge
                    color={
                      status === 'Working'
                        ? colors[0]
                        : status === 'Done'
                          ? colors[5]
                          : '#aaaabb'
                    }
                  >
                    {status}
                  </Badge>
                )}
              </div>
              <div className="desc">{description}</div>
              <div className="line">
                <div className="fill">
                  <Meter
                    value={[29, 52, 56, 3, 41, 41, 5, 0][i]}
                    color={colors[i]}
                  />
                </div>
                <small>
                  {
                    [
                      '58k / 200k',
                      '104k / 200k',
                      '112k / 200k',
                      '6k / 200k',
                      '26k / 64k',
                      '13k / 32k',
                      '6k / 128k',
                      '0 / 32k',
                    ][i]
                  }
                </small>
              </div>
              {i < 4 && (
                <small className="foot">
                  {
                    [
                      '↳ Researcher · Root cause',
                      '↳ Web search · 3 matches',
                      '↳ Lead · Guard empty carts',
                      '↳ Awaiting patch',
                    ][i]
                  }
                </small>
              )}
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-crew {
  width: 100%;
  max-width: 760px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 36em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 41.4em;
    }
  }
  .surface {
    background: #202023;
    border: none;
  }
  .node {
    background: #1c1c1e;
  }
  .node .foot {
    font-size: 0.82em;
  }
  .node .desc {
    margin-bottom: 0.5em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Check } from 'lucide-react'
const marks = {
  'anthropic-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20176%22%3E%3Cpath%20fill%3D%22%23181818%22%20d%3D%22m147.487%200l70.081%20175.78H256L185.919%200zM66.183%20106.221l23.98-61.774l23.98%2061.774zM70.07%200L0%20175.78h39.18l14.33-36.914h73.308l14.328%2036.914h39.179L110.255%200z%22%2F%3E%3C%2Fsvg%3E',
  'google-gmail':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20204%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGHzDbHcwG%22%20x1%3D%22165%22%20x2%3D%22165%22%20y1%3D%2244%22%20y2%3D%22166%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%2360d673%22%2F%3E%3Cstop%20offset%3D%22.17%22%20stop-color%3D%22%2342c868%22%2F%3E%3Cstop%20offset%3D%22.39%22%20stop-color%3D%22%230ebc5f%22%2F%3E%3Cstop%20offset%3D%22.62%22%20stop-color%3D%22%2300a9bb%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%233c90ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVG41ATXboZ%22%20x1%3D%228%22%20x2%3D%22184%22%20y1%3D%2246.13%22%20y2%3D%2246.13%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%22.08%22%20stop-color%3D%22%23ff63a0%22%2F%3E%3Cstop%20offset%3D%22.3%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.65%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fc5c30%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%23feb10c%22%2F%3E%3Cstop%20offset%3D%22.91%22%20stop-color%3D%22%23fec700%22%2F%3E%3Cstop%20offset%3D%22.96%22%20stop-color%3D%22%23ffdb0f%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGHzDbHcwG)%22%20d%3D%22M146%2044h38v110c0%206.627-5.373%2012-12%2012h-20a6%206%200%200%201-6-6z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3Cpath%20fill%3D%22%23fc413d%22%20d%3D%22M55.273%2026.182H0v160c0%209.638%207.816%2017.454%2017.455%2017.454h29.09a8.727%208.727%200%200%200%208.728-8.728z%22%2F%3E%3Cpath%20fill%3D%22url(%23SVG41ATXboZ)%22%20d%3D%22M39.226%2030.456c-8.033-6.752-20.018-5.714-26.77%202.319c-6.752%208.032-5.714%2020.017%202.319%2026.77l76.078%2063.949a8%208%200%200%200%2010.295%200l76.078-63.95c8.032-6.752%209.07-18.737%202.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96%2078.18z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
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
export default function AgentCursors({ onAction }) {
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
  const [accepted, accept] = useState(false)
  const [tab, T] = useState(0)
  return (
    <div className="ex-agent-cursors" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-cursors{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-cursors *{box-sizing:border-box;min-width:0}
.ex-agent-cursors :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-cursors :is(button,select,summary){cursor:pointer}
.ex-agent-cursors button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-cursors button:hover,.ex-agent-cursors button[aria-pressed=true]{background:#8883}
.ex-agent-cursors button:disabled{opacity:.4;cursor:default}
.ex-agent-cursors .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-cursors .primary:hover{opacity:.84}
.ex-agent-cursors .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-cursors .r+.r{margin-top:9px}
.ex-agent-cursors .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-cursors .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-cursors .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-cursors .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-cursors .tabs button[aria-pressed=true],.ex-agent-cursors .tabs button:hover{color:inherit;background:#8883}
.ex-agent-cursors small,.ex-agent-cursors .quiet{color:var(--dim);font-weight:430}
.ex-agent-cursors small{font-size:11.5px}
.ex-agent-cursors .push{margin-left:auto}
.ex-agent-cursors .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-cursors hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-cursors progress{accent-color:var(--blue)}
.ex-agent-cursors :is(h2,h3,p){margin:0}
.ex-agent-cursors button svg{flex:none}
.ex-agent-cursors option{background:var(--plate)}
@container(max-width:620px){.ex-agent-cursors .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-cursors .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-cursors *{animation:none!important;transition:none!important}}
.ex-agent-cursors .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-cursors .line+.line{border-top:1px solid var(--line)}.ex-agent-cursors button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-cursors .strip{overflow:auto}.ex-agent-cursors .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-cursors article{padding:20px 12px 0 28px}.ex-agent-cursors article>*{margin-bottom:16px;position:relative}.ex-agent-cursors i{position:absolute;left:-27px;background:white;padding:3px;border-radius:50%;display:flex;animation:agent-cursors-cursor 4s ease infinite alternate}.ex-agent-cursors pre{padding:15px;background:#8881}.ex-agent-cursors mark{background:#8884;color:inherit;border-right:2px solid}@keyframes agent-cursors-cursor{to{transform:translateY(23px)}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Product / Launches</b>
          <span className="push" />
          <small>{accepted ? 0 : 2} suggestions</small>
          <button className="primary" onClick={() => accept(!accepted)}>
            {accepted ? 'Undo' : 'Accept all'}
          </button>
        </Row>
        <hr />
        <Tabs names="Doc|Table" value={tab} set={T} />
        {tab ? (
          <>
            {['Headline · plan', 'Rollout · Nov 16'].map((s) => (
              <div className="line" key={s}>
                <Check size={15} />
                {s}
                <small className="push">
                  {accepted ? 'Approved' : 'Pending'}
                </small>
              </div>
            ))}
          </>
        ) : (
          <article>
            <h2>
              Pulse 2.0 – launch {!accepted && <s>brief</s>} <mark>plan</mark>
            </h2>
            <p>
              <i>{logo('anthropic-icon')}</i>Teams lose 38% of their week to
              status updates. Pulse turns that work into a short daily brief, so
              nobody has to be the one.
            </p>
            <Grid>
              <div
                style={{
                  borderRadius: 8,
                  background: 'linear-gradient(120deg,#7773,#aaa4)',
                }}
              />
              <p>
                The brief itself is one calm screen a team lead reads on Monday
                morning. Short, current and written from the work.
              </p>
            </Grid>
            <h3>Rollout</h3>
            <pre>
              <i>{logo('google-gmail')}</i>const rollout = &#123;
              <br /> waitlist: "Nov 2",
              <br /> everyone: {!accepted && <s>Nov 30</s>} <mark>Nov 16</mark>
              <br />
              &#125;
            </pre>
          </article>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, LayoutGrid, List, Folder, FolderOpen } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentFinder({ onAction }) {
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
  const [q, Q] = useState(''),
    [list, L] = useState(false)
  const names = [
    'Planner',
    'Coder',
    'Writer',
    'Reviewer',
    'Release',
    'Support Agent',
  ]
  return (
    <div className="ex-agent-finder" style={{ width: '100%', maxWidth: 810 }}>
      <style>{\`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-finder *{box-sizing:border-box;min-width:0}
.ex-agent-finder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-finder :is(button,select,summary){cursor:pointer}
.ex-agent-finder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-finder button:hover,.ex-agent-finder button[aria-pressed=true]{background:#8883}
.ex-agent-finder button:disabled{opacity:.4;cursor:default}
.ex-agent-finder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-finder .primary:hover{opacity:.84}
.ex-agent-finder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-finder .r+.r{margin-top:9px}
.ex-agent-finder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-finder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-finder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-finder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-finder .tabs button[aria-pressed=true],.ex-agent-finder .tabs button:hover{color:inherit;background:#8883}
.ex-agent-finder small,.ex-agent-finder .quiet{color:var(--dim);font-weight:430}
.ex-agent-finder small{font-size:11.5px}
.ex-agent-finder .push{margin-left:auto}
.ex-agent-finder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-finder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-finder progress{accent-color:var(--blue)}
.ex-agent-finder :is(h2,h3,p){margin:0}
.ex-agent-finder button svg{flex:none}
.ex-agent-finder option{background:var(--plate)}
@container(max-width:620px){.ex-agent-finder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-finder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-finder *{animation:none!important;transition:none!important}}
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Launch v2.4</b>
          <span className="push" />
          <button aria-label="View" onClick={() => L(!list)}>
            {list ? <LayoutGrid size={14} /> : <List size={14} />}
          </button>
          <input
            style={{ width: 120 }}
            placeholder="Search"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <hr />
        <div className="folders">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: list
                ? '1fr'
                : 'repeat(auto-fit,minmax(85px,1fr))',
              alignContent: 'start',
            }}
          >
            {names.map(
              (s, i) =>
                s.toLowerCase().includes(q.toLowerCase()) && (
                  <button
                    style={{
                      flexDirection: list ? 'row' : 'column',
                      border: 0,
                      background: at === i ? '#4395f533' : 'transparent',
                    }}
                    key={s}
                    onClick={() => pick(i)}
                  >
                    <Folder
                      fill="#56b6f7"
                      stroke="#5fbcff"
                      size={list ? 22 : 44}
                    />
                    {s}
                  </button>
                ),
            )}
          </div>
          <div
            style={{
              textAlign: 'center',
              padding: 16,
              background: 'var(--wash)',
            }}
          >
            <FolderOpen fill="#56b6f7" color="#56b6f7" size={55} />
            <h3>{names[at] || 'Launch v2.4'}</h3>
            <small>Running for 1 h 48 min</small>
            <hr />
            {['Agents', 'Tool calls', 'Failed calls', 'Tokens'].map((s, i) => (
              <Row key={s}>
                <small>{s}</small>
                <b className="push">
                  {
                    [
                      at < 0 ? 15 : 1,
                      15 + (at + 1) * 4,
                      1,
                      279224 - 32000 * (at + 1),
                    ][i]
                  }
                </b>
              </Row>
            ))}
          </div>
        </div>
        <hr />
        <small>Launch v2.4 / {names[at] || '6 items'}</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle } from 'lucide-react'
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
export default function AgentFindings({ onAction }) {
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
  const people = ['Auditor', 'Fuzzer', 'Prover', 'Gas review']
  const findings = [
    'totalSupply can differ from the sum of balances',
    'Owner can mint without a cap',
    'Loop reads storage on every pass',
    'Return value of transfer not checked',
  ]
  return (
    <div className="ex-agent-findings" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-findings *{box-sizing:border-box;min-width:0}
.ex-agent-findings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-findings :is(button,select,summary){cursor:pointer}
.ex-agent-findings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-findings button:hover,.ex-agent-findings button[aria-pressed=true]{background:#8883}
.ex-agent-findings button:disabled{opacity:.4;cursor:default}
.ex-agent-findings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-findings .primary:hover{opacity:.84}
.ex-agent-findings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-findings .r+.r{margin-top:9px}
.ex-agent-findings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-findings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-findings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-findings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-findings .tabs button[aria-pressed=true],.ex-agent-findings .tabs button:hover{color:inherit;background:#8883}
.ex-agent-findings small,.ex-agent-findings .quiet{color:var(--dim);font-weight:430}
.ex-agent-findings small{font-size:11.5px}
.ex-agent-findings .push{margin-left:auto}
.ex-agent-findings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-findings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-findings progress{accent-color:var(--blue)}
.ex-agent-findings :is(h2,h3,p){margin:0}
.ex-agent-findings button svg{flex:none}
.ex-agent-findings option{background:var(--plate)}
@container(max-width:620px){.ex-agent-findings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-findings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-findings *{animation:none!important;transition:none!important}}
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Verification</b>
          <small>32 of 64 checks</small>
          <span className="push" />
          <Tag color="#fa8061">2 critical</Tag>
          <Tag color="#faa527">2 warnings</Tag>
        </Row>
        <hr />
        {people.map((s, i) => (
          <button
            className="line"
            key={s}
            aria-pressed={at === i}
            onClick={() => pick(i)}
          >
            <Sparkle size={15} color={colors[i]} />
            <span>
              {s}
              <br />
              <small>
                {
                  [
                    'Checking access control on mint',
                    'Shrinking a failing case',
                    'Checking balance conservation',
                    'Checking loop costs',
                  ][i]
                }
              </small>
            </span>
            <div className="push" style={{ width: '24%' }}>
              <Meter v={[46, 50, 42, 70][i]} />
            </div>
            <small>{['11/24', '9/18', '5/12', '7/10'][i]}</small>
          </button>
        ))}
        <hr />
        <small>LATEST FINDINGS</small>
        {findings.map(
          (s, i) =>
            (at < 0 || [2, 0, 3, 1][i] === at) && (
              <details key={s}>
                <summary style={{ padding: '10px 0' }}>
                  <Tag color={colors[(i % 2) + 2]}>{i % 2 ? '!' : '×'}</Tag> {s}
                </summary>
                <small>
                  {people[[2, 0, 3, 1][i]]} · Token.sol · line {24 + i * 15}
                </small>
              </details>
            ),
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
