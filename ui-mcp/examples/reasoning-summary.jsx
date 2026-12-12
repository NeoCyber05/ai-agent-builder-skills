'use client'
import React, { useState } from 'react'

const styles = `.demo-reasoning-summary {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
export default function ReasoningSummary() {
  const [open, toggle] = useState(false),
    [focus, set] = useState(-1),
    times = [3.3, 2.2, 1.6, 1.8],
    colors = ['#ff4e3a', '#e4b822', '#60c794', '#239eff']
  return (
    <div className="demo-reasoning-summary">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <span className="mark">⠿</span>Reasoning<b className="end">8.9s</b>
        </div>
        <div className="row" style={{ gap: 2, margin: '10px 0' }}>
          {times.map((v, i) => (
            <div key={v} style={{ flex: v }}>
              <Bar value={100} color={colors[i]} height={8} />
            </div>
          ))}
        </div>
        <div className="grid">
          {['Search', 'Analyze', 'Code', 'Test'].map((x, i) => (
            <button
              key={x}
              className="row"
              aria-pressed={focus === i}
              onClick={() => set(focus === i ? -1 : i)}
            >
              <span style={{ color: colors[i] }}>◈</span>
              {x}
              <b className="end">{times[i]}s</b>
            </button>
          ))}
        </div>
        <div className="rule stack">
          {['Claude Opus 5.5', 'Grok 5', 'GPT-5.5'].map((x, i) => (
            <div
              className="row"
              key={x}
              style={{
                opacity: focus === -1 || Math.min(2, focus) === i ? 1 : 0.4,
              }}
            >
              ✦ {x}
              <small className="end">
                {['Researching 3.3s', 'Analyzing 2.2s', 'Solving 3.4s'][i]}
              </small>
            </div>
          ))}
        </div>
        <button className="rule" onClick={() => toggle(!open)}>
          ◉ ◈ ◍ ◇　Searched 24 sources　☷
        </button>
        {open && <small>GitHub · 9　Notion · 6　Linear · 5　Figma · 4</small>}
      </div>
    </div>
  )
}
