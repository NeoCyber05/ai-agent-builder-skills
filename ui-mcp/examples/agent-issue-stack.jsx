'use client'
import React, { useState } from 'react'
import { GitBranch } from 'lucide-react'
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
  [
    'fix/tool-backoff',
    'Researcher loops on a rate-limited tool',
    'github.search_code returns 429 and the Researcher retries without backing off – 2,400 calls in ten minutes.',
    'Urgent',
  ],
  [
    'fix/checkout',
    'Empty carts block checkout',
    'The checkout agent reproduced an empty cart failure and prepared two regression tests.',
    'High',
  ],
  [
    'docs/launch',
    'Document the new plans',
    'The Writer needs the latest limits for Pro and Team before publishing.',
    'Normal',
  ],
]

export default function AgentIssueStack() {
  const [index, show] = useState(0)
  const [paused, pause] = useState(false)
  React.useEffect(() => {
    if (paused) return
    const t = setInterval(() => show((v) => (v + 1) % rows.length), 9000)
    return () => clearInterval(t)
  }, [paused])
  const [branch, title, body, priority] = rows[index]
  return (
    <div className="local-agent-issue-stack">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head fade">
          <Badge color="#b36bed">◔</Badge>
          <GitBranch size="1em" />
          {branch}
          <span className="end">Just now</span>
          <button
            type="button"
            onClick={() => pause(!paused)}
            aria-label="Pause or resume"
          >
            {paused ? '▷' : 'Ⅱ'}
          </button>
        </div>
        <b>{title}</b>
        <p className="fade">{body}</p>
        <div className="line">
          <Dot i={[6, 3, 0][index]} />
          {priority}
          <button
            type="button"
            className="end fade"
            onClick={() => show((index + 1) % rows.length)}
          >
            Watchdog is on it　↠
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-issue-stack {
  width: 100%;
  max-width: 446px;
  margin: auto;
  container-type: inline-size;
  font:
    500 16px/1.4 "Inter Variable",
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
      font-size: min(16px, 4cqw);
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
    padding: 1.35em;
    border-radius: 1.5em;
    box-shadow: 0 12px 30px #0004;
  }
  .surface b {
    font-size: 1.12em;
  }
  .surface p {
    margin: 0.55em 0 1.6em;
  }
}
`
