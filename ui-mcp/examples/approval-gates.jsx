'use client'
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
const styles = /* css */ `.local-approval-gates {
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
`
