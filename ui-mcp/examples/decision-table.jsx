'use client'
import React, { useState } from 'react'

const styles = `.demo-decision-table {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .line {
    display: grid;
    grid-template-columns: 4% 13% 13% 16% 10% 14% 12% 18%;
    width: 100%;
    padding: 9px 5px;
    border-bottom: 1px solid #353539;
    color: #aaa;
  }
  & .line[aria-pressed="true"] {
    background: #263b32;
    border-left: 2px solid #6edc9b;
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

export default function DecisionTable() {
  const [rule, set] = useState(0)
  const rules = [
    ['> 500', '–', '–', '–', 'Review', '#refunds', 'Large refunds'],
    ['≤ 50', '–', '–', '≤ 30', 'Approve', 'Refund', 'Small and recent'],
    ['51–500', 'Gold', '–', '≤ 60', 'Approve', 'Refund', 'Loyal customer'],
    ['–', '–', 'Lost', '≤ 30', 'Approve', 'Refund', 'Photo required'],
    ['–', '–', 'Changed', '> 14', 'Reject', 'Reply', 'Outside window'],
    ['–', '–', '–', '> 60', 'Reject', 'Reply', 'Too late'],
    ['–', '–', '–', '–', 'Review', 'Ticket', 'Anything else'],
  ]
  return (
    <div className="demo-decision-table">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Refund approval</b> v3
          <small className="end">7 rules　First</small>
        </div>
        <div className="tile row wrap">
          ◉　Noah Bennett <small>Gmail · Order #4790</small>
          <span className="end">Amount $820　Silver　Lost　5 days</span>
        </div>
        <div className="scroll">
          <div style={{ minWidth: 460 }}>
            <div className="line">
              {[
                'F',
                'Amount',
                'Tier',
                'Reason',
                'Days',
                'Decision',
                'Next step',
                'Note',
              ].map((x) => (
                <b key={x}>{x}</b>
              ))}
            </div>
            {rules.map((r, i) => (
              <button
                key={i}
                className="line"
                aria-pressed={i === rule}
                onClick={() => set(i)}
              >
                {i + 1}
                {r.map((v, j) => (
                  <span
                    key={j}
                    className={
                      j === 4
                        ? i > 3 && i < 6
                          ? 'bad'
                          : v === 'Review'
                            ? 'warn'
                            : 'ok'
                        : ''
                    }
                  >
                    {v}
                  </span>
                ))}
              </button>
            ))}
          </div>
        </div>
        <div className="rule">
          Rule {rule + 1} → {rules[rule].slice(4).join(' · ')}
        </div>
      </div>
    </div>
  )
}
