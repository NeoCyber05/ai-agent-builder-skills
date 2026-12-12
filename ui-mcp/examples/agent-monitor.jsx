'use client'
import React, { useState } from 'react'
import { ChevronsUpDown, GitBranch, Terminal, FileText } from 'lucide-react'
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
  ['Built the preview in 41s', '2.7s'],
  ['Drafted the release notes', '2.8s'],
  ['Compared 38 commits', '2.4s'],
  ['Checked release branch', '0.9s'],
  ['Read release brief', '0.8s'],
]

export default function AgentMonitor() {
  const [decision, decide] = useState('')
  const [expanded, expand] = useState(false)
  return (
    <div className="local-agent-monitor">
      <style>{styles}</style>
      <div className="surface">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && !decision) {
              if (e.key === 'Escape') decide('Declined')
              if (e.key === 'Enter') decide('Allowed')
            }
          }}
        >
          <div className="line wrap head">
            <span style={{ color: '#fa8e61', fontSize: '1.45em' }}>✳</span>
            <div className="fill">
              <b>Claude Opus 5.5</b>
              <small>Release agent · web</small>
            </div>
            <span>$0.060</span>
            <Badge color="#ffcc44">{decision || '● Needs you'}</Badge>
            <button
              type="button"
              onClick={() => expand(!expanded)}
              aria-label="Toggle log"
            >
              <ChevronsUpDown size="1em" />
            </button>
          </div>
          <div className="line panel">
            <GitBranch size="1em" />
            <b>Ready to ship</b>
            <code className="fill">gh release create v3.0</code>
            <small>0:15</small>
          </div>
          <div className="line head">
            {rows.map(([s]) => (
              <i key={s} className="fill meter" />
            ))}
            <Dot i={3} />
          </div>
          {rows.slice(0, expanded ? 5 : 3).map(([s, t], i) => (
            <div key={s} className="item line fade">
              {i === 0 ? (
                <Terminal size="1em" />
              ) : i === 1 ? (
                <FileText size="1em" />
              ) : (
                <GitBranch size="1em" />
              )}
              {s}
              <small className="end">{t}</small>
            </div>
          ))}
          <div className="line wrap" style={{ marginTop: '1em' }}>
            {decision ? (
              <button type="button" className="chip" onClick={() => decide('')}>
                Reset
              </button>
            ) : (
              <>
                <button type="button" onClick={() => decide('Declined')}>
                  Decline <kbd>Esc</kbd>
                </button>
                <button
                  type="button"
                  className="cta"
                  onClick={() => decide('Allowed')}
                >
                  Allow ↵
                </button>
              </>
            )}
            <small className="end">4/6</small>
            <button type="button" onClick={() => expand(!expanded)}>
              Log ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-monitor {
  width: 100%;
  max-width: 548px;
  margin: auto;
  container-type: inline-size;
  font:
    500 19px/1.4 "Inter Variable",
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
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
      font-size: min(19px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .panel {
    background: #393324;
    margin-bottom: 1em;
    padding: 0.55em;
  }
  .panel code {
    background: #1c1c1d;
  }
  .fill small {
    display: block;
  }
  .meter {
    height: 0.4em;
  }
  .surface {
    border: 1px solid #303034;
    box-shadow: 0 12px 24px #0003;
  }
}
`
