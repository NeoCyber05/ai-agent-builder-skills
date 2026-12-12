'use client'
import React, { useState } from 'react'

const styles = `.demo-delegate-board {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .blue {
    color: #59adff;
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

export default function DelegateBoard() {
  const tasks = [
      'Write release notes',
      'Fix flaky checkout test',
      'Summarize churn calls',
      'Update pricing page',
      'Clean up CRM duplicates',
    ],
    minutes = [12, 20, 15, 10, 18]
  const [owners, assign] = useState([-1, -1, -1, -1, -1]),
    [active, set] = useState(0)
  function place(i, target) {
    assign(owners.map((v, k) => (i === k ? target : v)))
  }
  return (
    <div className="demo-delegate-board">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>✦　Delegate</b>
          <small>Drag a task onto an agent</small>
          <button
            className="end"
            onClick={() => {
              const load = [8, 0, 24, 0]
              assign(
                minutes.map((m) => {
                  const i = load.indexOf(Math.min(...load))
                  load[i] += m
                  return i
                }),
              )
            }}
          >
            Auto ◉
          </button>
        </div>
        <div className="row rule" style={{ alignItems: 'stretch' }}>
          <div className="tile stack" style={{ width: '37%' }}>
            Unassigned　{owners.filter((x) => x < 0).length}
            {tasks.map(
              (x, i) =>
                owners[i] < 0 && (
                  <button
                    className="node"
                    key={x}
                    draggable
                    onDragStart={(e) =>
                      e.dataTransfer.setData('text/plain', String(i))
                    }
                    aria-pressed={active === i}
                    onClick={() => set(i)}
                  >
                    {x}
                    <br />
                    <small>~{minutes[i]} min</small>
                  </button>
                ),
            )}
          </div>
          <div className="stack grow">
            <small>Agents</small>
            {['Researcher', 'Writer', 'Coder', 'Ops'].map((name, i) => {
              const busy =
                [8, 0, 24, 0][i] +
                minutes.reduce((s, m, k) => s + (owners[k] === i ? m : 0), 0)
              return (
                <div
                  className="grow"
                  key={name}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) =>
                    place(Number(e.dataTransfer.getData('text/plain')), i)
                  }
                >
                  <button
                    className="row"
                    style={{ width: '100%' }}
                    onClick={() => place(active, i)}
                  >
                    ✦ {name}
                    <small className="end">
                      {busy ? busy + ' min queued' : 'Free'}
                    </small>
                  </button>
                  <small>
                    {
                      [
                        'Competitor scan',
                        '',
                        'Refactor auth · Upgrade SDK',
                        '',
                      ][i]
                    }
                  </small>
                  {tasks.map(
                    (x, k) =>
                      owners[k] === i && (
                        <button
                          className="blue"
                          key={x}
                          onClick={() => place(k, -1)}
                        >
                          {x} ×
                        </button>
                      ),
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
