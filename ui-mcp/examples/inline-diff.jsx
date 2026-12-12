'use client'
import React, { useState } from 'react'

const styles = `.demo-inline-diff {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 15px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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
`

export default function InlineDiff() {
  const [history, set] = useState([true, true, true]),
    edits = [
      ['We’re happy to announce that the', 'the'],
      ['two times', 'twice'],
      ['Please let us know what you think.', 'Let us know what you think!'],
    ]
  const index = history.length
  function part(i) {
    const [old, next] = edits[i]
    return index === i ? (
      <>
        <del className="bad">{old}</del> <span className="ok">{next}</span>
      </>
    ) : history[i] === false ? (
      old
    ) : (
      next
    )
  }
  function review(ok) {
    if (index < 3) set([...history, ok])
  }
  return (
    <div className="demo-inline-diff">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return
          if (e.key === 'Enter') review(true)
          if (e.key === 'Escape') review(false)
        }}
      >
        <span className="mute">✦　Suggested by AI · Make it shorter</span>
        <div style={{ lineHeight: 2 }}>
          Hi everyone, {part(0)} new dashboard is now available for all users.
          It loads {part(1)} as fast, and you can now export any report to CSV
          in one click. {part(2)}
        </div>
        <div className="row rule wrap">
          {index === 3 ? (
            <b>✓　All changes reviewed</b>
          ) : (
            <>
              <button className="strong" onClick={() => review(true)}>
                Accept
              </button>
              <button onClick={() => review(false)}>Reject</button>
            </>
          )}
          <button
            className="end"
            disabled={!index}
            onClick={() => set(history.slice(0, -1))}
          >
            ↶ Undo
          </button>
        </div>
      </div>
    </div>
  )
}
