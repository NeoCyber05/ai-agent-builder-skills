'use client'
import React, { useState } from 'react'

const styles = `.demo-scheduled-runs {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
export default function ScheduledRuns() {
  const tasks = [
      'Public API docs',
      'Fix the flaky checkout suite',
      'Support themes for October',
      'Split billing into a service',
      'November changelog',
      'Upgrade to React 19',
      'Triage 120 open issues',
      'Ship the v3.0 release',
      'Q4 metrics report',
      'Rebuild help center search',
    ],
    loads = [45, 35, 25, 90, 20, 30, 25, 60, 40, 20]
  const [slots, save] = useState([-1, -1, -1, -1, -1, 0, 1, 2, 3, 7]),
    [active, set] = useState(0),
    [mode, toggle] = useState(0)
  function used(slot, data) {
    return data.reduce((n, v, i) => n + (v === slot ? loads[i] : 0), 0)
  }
  function assign(id) {
    if (used(id, slots) + loads[active] <= 100)
      save(slots.map((x, i) => (i === active ? id : x)))
  }
  function auto() {
    const next = [...slots]
    next.forEach((x, i) => {
      if (x < 0)
        next[i] =
          Array.from({ length: 9 }, (_, j) => j).find(
            (j) => used(j, next) + loads[i] <= 100,
          ) ?? -1
    })
    save(next)
  }
  function cards(id) {
    return tasks.map(
      (x, i) =>
        slots[i] === id && (
          <button
            className="node stack"
            key={x}
            aria-pressed={id === -1 && active === i}
            onClick={(e) => {
              e.stopPropagation()
              set(i)
              if (id !== -1) save(slots.map((v, k) => (k === i ? -1 : v)))
            }}
          >
            <b>{x}</b>
            <small>Codex · {loads[i]}%</small>
          </button>
        ),
    )
  }
  return (
    <div className="demo-scheduled-runs">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>This week</b>
          <small>5-hour sessions</small>
          <span className="end" />
          <Tabs
            labels={['✦ Auto', 'Manual']}
            value={mode}
            onChange={(i) => {
              toggle(i)
              if (!i) auto()
            }}
          />
        </div>
        <div className="scroll">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 5,
              minWidth: 490,
            }}
          >
            <div
              className="stack panel"
              style={{ gridRow: 'span 4', padding: 5 }}
            >
              To schedule　{slots.filter((x) => x < 0).length}
              {cards(-1)}
            </div>
            {['TUE 27', 'WED 28', 'THU 29'].map((d) => (
              <small key={d}>{d}</small>
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <div
                className="tile stack"
                key={i}
                onClick={() => assign(i)}
                style={{ minHeight: 94, cursor: 'pointer', padding: 4 }}
              >
                {cards(i)}
                <div style={{ marginTop: 'auto' }}>
                  <Bar value={used(i, slots)} color="#777" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
