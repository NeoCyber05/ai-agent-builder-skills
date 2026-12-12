'use client'
import React, { useState } from 'react'

const styles = `.demo-flow-builder {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .blue {
    color: #59adff;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
`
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
export default function FlowBuilder() {
  const [steps, set] = useState([
      ['Tell sales', 'Create deal'],
      ['Send welcome email', 'Wait', 'Send tips email'],
    ]),
    [branch, toggle] = useState(1)
  return (
    <div className="demo-flow-builder">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Onboard new signups</b>
          <small>{steps.flat().length + 3} steps</small>
          <button className="strong end" onClick={() => toggle(1 - branch)}>
            ▷ Run test
          </button>
        </div>
        <div className="grid">
          {steps.map((items, i) => (
            <div className="stack center" key={i}>
              <span className="blue">{i ? 'Self-serve' : 'Enterprise'}</span>
              {items.map((name, j) => (
                <React.Fragment key={j}>
                  <button
                    onClick={() =>
                      set(
                        steps.map((list, k) =>
                          k === i
                            ? [
                                ...list.slice(0, j),
                                'New step',
                                ...list.slice(j),
                              ]
                            : list,
                        ),
                      )
                    }
                  >
                    ＋
                  </button>
                  <div
                    className="node stack"
                    style={{ opacity: branch === i ? 1 : 0.48 }}
                  >
                    <input
                      aria-label="Step name"
                      defaultValue={name}
                      key={name}
                    />
                    <small>
                      {i ? 'Gmail · from Flo' : 'Slack · #new-accounts'}　
                      {branch === i ? '✓ Passed' : 'Skipped'}
                    </small>
                    <Bar value={branch === i ? 100 : 0} />
                  </div>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
