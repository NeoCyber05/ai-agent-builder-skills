'use client'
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
const styles = /* css */ `.local-approval-card {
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
`
