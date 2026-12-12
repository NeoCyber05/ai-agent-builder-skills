'use client'
import React, { useState } from 'react'

const styles = `.demo-prompt-history {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 540px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .blue {
    color: #59adff;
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

export default function PromptHistory() {
  const [versions, set] = useState([
      'Draft a launch email for our new pricing',
      'Make it shorter',
      'Add a line about the free tier',
      'Make it more playful',
    ]),
    [active, select] = useState(-1)
  const [draft, edit] = useState('')
  return (
    <div className="demo-prompt-history">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⚯ Prompt history</b>
          <small>Launch email</small>
          <small className="end">
            {versions.length} prompts · {versions.length - 2} versions
          </small>
        </div>
        {versions.map((v, i) => (
          <div
            key={i}
            style={{
              borderLeft: '1px solid #438bd8',
              marginLeft: i > 2 ? 15 : 0,
            }}
          >
            <button
              className="row"
              style={{
                width: '100%',
                opacity: i > 0 && i < versions.length - 1 ? 0.56 : 1,
              }}
              onClick={() => {
                select(i)
                edit(v)
              }}
            >
              <span className="blue">⠿</span>
              {v}
              <small className="end wide">
                launch-email.docx　$0.0{(i % 4) + 1}
              </small>
            </button>
            {active === i && (
              <form
                className="row tile"
                onSubmit={(e) => {
                  e.preventDefault()
                  set([...versions, draft])
                  select(-1)
                }}
              >
                <input
                  className="grow"
                  value={draft}
                  required
                  onChange={(e) => edit(e.target.value)}
                />
                <button>Branch</button>
                <button type="button" onClick={() => select(-1)}>
                  ×
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
