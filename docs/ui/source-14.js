System.register([],(function(e,a){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Check, FileText } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
const rows = [
  ['Read the bug report', '8s', 'Reviewed the issue and stack trace'],
  ['Reproduce the crash', '34s', 'Confirmed on an empty cart'],
  ['Patch the checkout form', '24s', 'Found the empty-cart case'],
  ['Write the release note', '', 'Document the empty cart guard'],
  ['Open a pull request', '', 'Request review from the checkout team'],
]

export default function AgentTrail() {
  const [selected, select] = useState(2)
  const [approved, approve] = useState(false)
  return (
    <div className="local-agent-trail">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Fix the checkout crash</b>
          <span className="end chip">✳ Claude Code</span>
          <span className="fade">{approved ? 5 : 2}/5</span>
        </div>
        <div className="rail">
          {rows.map(([label, time, detail], i) => (
            <div key={label}>
              <button
                type="button"
                className={'line item ' + (selected !== i ? 'fade' : '')}
                onClick={() => select(selected === i ? -1 : i)}
              >
                <span
                  className={'point ' + (i >= 2 && !approved ? 'pending' : '')}
                >
                  {(i < 2 || approved) && <Check size="1em" />}
                </span>
                <FileText size=".9em" />
                <span className="fill">{label}</span>
                {i === 2 && !approved && (
                  <small className="blue">Editing</small>
                )}
                {i === 4 && !approved && (
                  <Badge color="#ffb347">Approval</Badge>
                )}
                <small>{time}</small>
              </button>
              {selected === i && (
                <div className="sub">
                  {detail}
                  {i === 2 && (
                    <>
                      <small className="end"> cart.ts:142</small>
                      <div>
                        Added a guard and 2 tests <small>+18 −3</small>
                      </div>
                    </>
                  )}
                  {i === 4 && (
                    <button
                      type="button"
                      className="chip"
                      onClick={() => approve(!approved)}
                    >
                      {approved ? 'Reset' : 'Approve'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-trail { width:100%; max-width:474px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.3em;padding-left:1.3em;line-height:2;color:var(--gray);font-size:.9em;border-left:1px solid var(--line)} }\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Orchestrator',
    model: 'Opus 5.5',
    description: 'Launch the new pricing page by Friday',
    status: 'Running',
    x: 50,
    y: 13,
    width: 31,
    info: '$1.16 · 48s · 3 subagents',
  },
  {
    name: 'Researcher',
    model: 'Sonnet 5.5',
    description: 'Compare the pricing of five competitors',
    status: 'Running',
    x: 16,
    y: 45,
    width: 31,
    info: '$0.21 · 42s · 2 subagents',
  },
  {
    name: 'Writer',
    model: 'Sonnet 5.5',
    description: 'Write the copy for the three plans',
    status: 'Needs you',
    x: 50,
    y: 45,
    width: 31,
    info: 'Confirm the annual discount',
  },
  {
    name: 'Coder',
    model: 'GPT-5',
    description: 'Build the page and wire up checkout',
    status: 'Running',
    x: 84,
    y: 45,
    width: 31,
    info: '$0.23 · 32s · 1 subagent',
  },
  {
    name: 'Scraper',
    model: 'Gemini Flash',
    description: 'Read Linear, Notion and three more',
    status: '',
    x: 20,
    y: 70,
    width: 30,
    info: '$0.03 · 22s',
  },
  {
    name: 'Analyst',
    model: 'Sonnet 5.5',
    description: 'Summarize reviews that mention price',
    status: 'Done',
    x: 20,
    y: 92,
    width: 30,
    info: '$0.08 · 21s',
  },
  {
    name: 'Tester',
    model: 'GPT-5 mini',
    description: 'Write and run the checkout tests',
    status: 'Running',
    x: 84,
    y: 70,
    width: 31,
    info: '$0.02 · 20s',
  },
]
const links = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4],
  [4, 5],
  [3, 6],
]

export default function AgentTree() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-tree">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>✦　Agents</b>
          <small className="end">
            7 agents　 4 running　 1 needs you　 $1.16
          </small>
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
                  {model && <small>{model}</small>}
                </div>
                {status && (
                  <Badge
                    color={
                      /Working|Running|Calling|Sorting|Active/.test(status)
                        ? colors[0]
                        : /Done|Pass/.test(status)
                          ? colors[5]
                          : /Needs|Review|Blocking|Waiting/.test(status)
                            ? colors[3]
                            : '#acacb2'
                    }
                  >
                    {status}
                  </Badge>
                )}
              </div>
              {description && <div className="desc">{description}</div>}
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
const styles = /* css */ \`.local-agent-tree {
  width: 100%;
  max-width: 675px;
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
  .surface {
    container-type: inline-size;
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 38em;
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
      height: 43.699999999999996em;
    }
  }
  .node {
    background: #1a1a1d;
  }
  .node .desc:after {
    content: "↳  View activity";
    color: #949499;
    font-size: 0.87em;
    display: block;
    margin-top: 0.6em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    name: 'Ryan Brooks',
    model: '',
    description:
      'Find 30 minutes with Marc next week and send him the Q4 budget before we meet.',
    status: '',
    x: 13,
    y: 24,
    width: 26,
    info: 'Request received at 10:04 AM',
  },
  {
    name: 'Assistant',
    model: 'Works in your Google account',
    description:
      'Booking Tue 10:30 – 11:00\\nChecking Marc’s calendar\\nReading budget-q4.xlsx',
    status: 'Working',
    x: 49,
    y: 24,
    width: 38,
    info: 'Calendar is free from 10:30 AM to 11 AM',
  },
  {
    name: 'Uploaded files',
    model: '3 files',
    description:
      'budget-q4.xlsx　48 KB\\nkickoff-brief.docx　8 pages\\nvendor-contract.pdf　12 pages',
    status: '',
    x: 86,
    y: 24,
    width: 28,
    info: 'Matched Q4 budget in the uploaded files',
  },
  {
    name: 'Gmail',
    model: 'Read · send',
    description: 'Sent the weekly digest',
    status: 'Ready',
    x: 16,
    y: 81,
    width: 32,
    info: 'Last sent 2 hours ago',
  },
  {
    name: 'Google Calendar',
    model: 'Read · book',
    description: 'Booking Tue 10:30 – 11:00',
    status: 'Calling',
    x: 50,
    y: 81,
    width: 31,
    info: 'Checking both calendars for conflicts',
  },
  {
    name: 'Google Drive',
    model: 'Read · share',
    description: 'Found the Q3 report',
    status: 'Ready',
    x: 84,
    y: 81,
    width: 32,
    info: 'Last used Monday',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
]

export default function AgentWorkbench() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-workbench">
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
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b>
                  {model && <small>{model}</small>}
                </div>
                {status && (
                  <Badge
                    color={
                      /Working|Running|Calling|Sorting|Active/.test(status)
                        ? colors[0]
                        : /Done|Pass/.test(status)
                          ? colors[5]
                          : /Needs|Review|Blocking|Waiting/.test(status)
                            ? colors[3]
                            : '#acacb2'
                    }
                  >
                    {status}
                  </Badge>
                )}
              </div>
              {description && <div className="desc">{description}</div>}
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
const styles = /* css */ \`.local-agent-workbench {
  width: 100%;
  max-width: 678px;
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
  .surface {
    container-type: inline-size;
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 22em;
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
      height: 25.299999999999997em;
    }
  }
  .node .desc {
    line-height: 1.6;
  }
  .node:first-of-type .desc {
    background: #2a2a2e;
    padding: 0.45em;
    border-radius: 0.45em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Mail } from 'lucide-react'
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

export default function ApprovalCard() {
  const [always, setAlways] = useState(false)
  const [decision, decide] = useState('')
  return (
    <div className="local-approval-card">
      <style>{styles}</style>
      <div className="surface">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (!decision && e.key === 'Escape') decide('Denied')
            if (!decision && e.ctrlKey && e.key === 'Enter') decide('Approved')
          }}
        >
          <div className="line wrap">
            <Mail className="panel" size="2.6em" />
            <div className="fill">
              <b>Send campaign email</b>
              <div className="fade">October product update · Newsletter</div>
            </div>
            <Badge color="#ffcd43">Medium risk</Badge>
          </div>
          <div className="foot line wrap">
            <div style={{ paddingLeft: '.45em' }}>
              {['M', 'J', 'S', 'A'].map((s, i) => (
                <span
                  className="avatar"
                  key={s}
                  style={{ background: colors[[1, 0, 3, 5][i]] + '55' }}
                >
                  {s}
                </span>
              ))}
            </div>
            Mia, Jonas, Sara, Alex <span className="fade">+38 more</span>
          </div>
          <div className="fields">
            <span className="fade">Subject</span>What’s new in October
            <span className="fade">Send</span>Today, 9:00 AM
          </div>
          {decision ? (
            <Detail close={() => decide('')}>
              {decision}{' '}
              {always && decision === 'Approved' ? '· Always allow' : ''}
            </Detail>
          ) : (
            <div className="foot line wrap">
              <label className="line fade">
                <input
                  type="checkbox"
                  checked={always}
                  onChange={(e) => setAlways(e.target.checked)}
                />
                Always allow this action
              </label>
              <button
                type="button"
                className="end"
                onClick={() => decide('Denied')}
              >
                Deny <kbd>Esc</kbd>
              </button>
              <button
                type="button"
                className="cta"
                onClick={() => decide('Approved')}
              >
                Approve <kbd>Ctrl ↵</kbd>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-approval-card {
  width: 100%;
  max-width: 578px;
  margin: auto;
  container-type: inline-size;
  font:
    500 17px/1.4 "Inter Variable",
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
  .wrap {
    flex-wrap: wrap;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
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
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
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
  @container (max-width:440px) {
    .surface {
      font-size: min(17px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .avatar {
    display: inline-grid;
    place-items: center;
    margin-left: -0.45em;
    width: 2.2em;
    height: 2.2em;
    border-radius: 50%;
    font-size: 0.83em;
    border: 2px solid #1d1d20;
  }
  .surface {
    background: #19191b;
  }
  .fields {
    display: grid;
    grid-template-columns: 4.5em 1fr;
    gap: 0.55em;
    margin: 1.15em 0;
  }
  .cta kbd {
    background: #0001;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Lock } from 'lucide-react'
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
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}

export default function ApprovalGates() {
  const [text, edit] = useState(
    'Sign up for free trials at Linear, Notion and Figma with a fresh email and note what each checkout asks for.',
  )
  const [editing, toggle] = useState(false)
  const [open, expand] = useState(false)
  const [decision, decide] = useState('')
  return (
    <div className="local-approval-gates">
      <style>{styles}</style>
      <div className="surface">
        <div className="panel">
          <div className="line">
            <Lock size="1em" />
            <b>Approvals</b>
            <span className="fade">Launch the new pricing page</span>
            <span className="end">
              <Badge color="#ffb452">{decision || 'Waiting on you'}</Badge>
            </span>
          </div>
          <div className="line foot">
            <div className="fill">
              <small>WAITING ON YOU</small>
              <br />
              {decision ? 0 : 1}
            </div>
            <div className="fill">
              <small>DECIDED</small>
              <br />
              {decision ? 4 : 3}/4
            </div>
            <div style={{ flex: 2 }}>
              <small>RUN</small>
              <br />
              {decision || 'Paused – 1 step waits on 1 gate'}
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="line head">
            <Dot /> Researcher · Sub-agent · just now{' '}
            <span className="end">
              <Badge color="#ffb452">{decision || 'Blocking'}</Badge>
            </span>
          </div>
          <b>Start a browser agent</b>
          <p className="fade">Signs up for competitor trials on its own</p>
          <small>PROMPT</small>
          {editing ? (
            <textarea
              rows={4}
              value={text}
              onChange={(e) => edit(e.target.value)}
            />
          ) : (
            <div className="prompt">{text}</div>
          )}
          <button type="button" className="fade" onClick={() => expand(!open)}>
            Full context {open ? '⌃' : '⌄'}
          </button>
          {open && (
            <p>
              Requested by Researcher to compare trial checkout steps. The run
              will pause before any payment.
            </p>
          )}
          <div className="line controls">
            {decision ? (
              <button type="button" onClick={() => decide('')}>
                Reset decision
              </button>
            ) : (
              <>
                <button type="button" onClick={() => toggle(!editing)}>
                  {editing ? 'Save' : '✎ Edit'}
                </button>
                <button
                  type="button"
                  className="end"
                  onClick={() => decide('Rejected')}
                >
                  Reject
                </button>
                <button
                  type="button"
                  disabled={editing || !text.trim()}
                  className="cta"
                  onClick={() => decide('Approved')}
                >
                  Approve
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-approval-gates {
  width: 100%;
  max-width: 518px;
  margin: auto;
  container-type: inline-size;
  font:
    500 13px/1.4 "Inter Variable",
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
  .fade {
    color: var(--gray);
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
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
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
      font-size: min(13px, 4cqw);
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
    background: none;
    border: none;
    padding: 0;
  }
  .panel {
    margin: 1em 0;
    background: #1c1c1e;
  }
  .prompt,
  textarea {
    background: #27272a;
    border-radius: 0.5em;
    padding: 0.8em;
    margin: 0.6em 0;
    width: 100%;
  }
  .controls {
    margin-top: 5em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Lock } from 'lucide-react'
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
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['Read files and docs', ''],
  ['Draft emails', ''],
  ['Update CRM records', 'Risky'],
  ['Send emails', 'Risky'],
  ['Delete files', 'Destructive'],
  ['Spend money', 'Destructive'],
]

export default function AutonomyDial() {
  const [level, change] = useState(1)
  const count = [0, 2, 5][level]
  return (
    <div className="local-autonomy-dial">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <Dot />
          <div>
            <b>Sales agent</b>
            <br />
            <small>What it may do without asking you</small>
          </div>
        </div>
        <div className="cols">
          {['Always ask', 'If risky', 'Full auto'].map((s, i) => (
            <button
              type="button"
              key={s}
              aria-pressed={i === level}
              onClick={() => change(i)}
            >
              {s}
            </button>
          ))}
        </div>
        {[rows.slice(0, count), rows.slice(count)].map((group, j) => (
          <div key={j} className="foot">
            <small>
              {j ? 'Asks you first' : 'Runs on its own'}　{group.length}
            </small>
            {group.map(([s, r]) => (
              <div key={s} className="line item">
                <Dot i={rows.findIndex((row) => row[0] === s) + 1} />
                {s}{' '}
                {r && (
                  <Badge color={r === 'Risky' ? colors[3] : colors[6]}>
                    {r}
                  </Badge>
                )}
                {s === 'Spend money' && <Lock size="1em" className="end" />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-autonomy-dial {
  width: 100%;
  max-width: 360px;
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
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
  .cols {
    background: #262629;
    padding: 0.25em;
    border-radius: 0.5em;
  }
  .cols button {
    text-align: center;
    padding: 0.4em;
    font-size: 0.92em;
  }
  .cols button[aria-pressed="true"] {
    background: #19191b;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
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
const rows = [
  ['Ingest pipeline', 'Answered: Kafka · deploying to staging'],
  ['Weekly report', 'Answered: the whole team · sent'],
  ['Billing sync', 'Retried · synced all 3,900 invoices'],
  ['Auth refactor', 'Opened PR #482 · on staging'],
  ['Usage page', 'Shipped to Northwind'],
  ['Support inbox', 'Answered 14 tickets'],
  ['Search reindex', 'Indexed 7,800 records'],
  ['Docs', 'Published release notes'],
]

export default function AwaySummary() {
  const [selected, select] = useState(-1)
  const [show, showAll] = useState(false)
  const [folded, fold] = useState(false)
  return (
    <div className="local-away-summary">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <b>While you were away</b>
          <span className="fade">· 2h 14m</span>
          <button type="button" className="end" onClick={() => fold(!folded)}>
            <Dot /> 8 done {folded ? '⌄' : ''}
          </button>
        </div>
        {!folded && (
          <>
            <div className="foot">
              {rows.slice(0, show ? 8 : 5).map(([name, action], i) => (
                <div className="line item" key={name}>
                  <CheckCircle2 color="#44afff" size="1.1em" />
                  <div className="fill">
                    <b>{name}</b>
                    <div className="fade">{action}</div>
                    {selected === i && (
                      <small>
                        Run #{482 - i} · Completed {i * 12 + 5} minutes ago
                      </small>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => select(i === selected ? -1 : i)}
                  >
                    {selected === i ? 'Close' : 'Open'}
                  </button>
                </div>
              ))}
            </div>
            <div className="line foot">
              <button type="button" onClick={() => showAll(!show)}>
                {show ? 'Show less' : 'Show 3 more'} ⌄
              </button>
              <button type="button" className="end" onClick={() => fold(true)}>
                ✓ Got it
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-away-summary {
  width: 100%;
  max-width: 635px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.4 "Inter Variable",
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
  .fade {
    color: var(--gray);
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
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
      font-size: min(14px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
  ['AI Act overview', '+18'],
  ['#legal – are support bots minimal risk?', '−13'],
  ['Commission Q&A on the AI Act.pdf', '+16'],
  ['support-bot · model setup', '−7'],
  ['Law firm memo on customer-facing bots', '+18'],
  ['LEGAL-112 · Chatbot risk review', '+6'],
  ['Yes · 88%', ''],
]

export default function BeliefTrail() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-belief-trail">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Belief trail</b>
          <span className="fade fill">
            Does the AI Act apply to our support chatbot?
          </span>
          <Badge color="#71acff">Yes · 88%</Badge>
        </div>
        <small>No　　　 Yes</small>
        {rows.map(([s, v], i) => (
          <button
            type="button"
            className="line item"
            key={s}
            onClick={() => select(i)}
          >
            <span className="trail">
              <i
                style={{
                  left: [57, 47, 62, 55, 69, 79, 79][i] + '%',
                  background: v.startsWith('−') ? colors[2] : colors[0],
                }}
              />
            </span>
            <Dot />{' '}
            <span className="fade">{i === 6 ? 'concluded' : 'read'}</span>
            <span className="chip">{s}</span>
            <span
              className="end"
              style={{ color: v.startsWith('−') ? colors[2] : colors[0] }}
            >
              {v}
            </span>
          </button>
        ))}
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {rows[selected][0]} · Confidence after this step{' '}
            {[68, 55, 71, 64, 82, 88, 88][selected]}%
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-belief-trail {
  width: 100%;
  max-width: 682px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.4 "Inter Variable",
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
  .fade {
    color: var(--gray);
  }
  .blue {
    color: var(--blue);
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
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
      font-size: min(14px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .trail {
    position: relative;
    width: 13%;
    height: 2em;
    flex-shrink: 0;
    border-bottom: 1px dashed #343438;
  }
  .trail i {
    position: absolute;
    width: 0.5em;
    height: 0.5em;
    top: 0.75em;
    border-radius: 50%;
    box-shadow: 0 0 0 2px #1c1c1e;
  }
  .trail i:before {
    content: "";
    position: absolute;
    left: 45%;
    height: 2.8em;
    top: -1.3em;
    border-left: 1px solid var(--blue);
  }
}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
