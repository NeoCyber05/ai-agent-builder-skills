'use client'
import React, { useState } from 'react'

const styles = `.demo-repo-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
export default function RepoMap() {
  const [filter, set] = useState(-1),
    [file, select] = useState(null),
    files =
      'layout.tsx page.ts page.tsx auth.ts session.ts auth.test.ts session.test.ts home.tsx route.ts login.spec.ts LoginForm.tsx Sidebar.tsx Dialog.tsx api.ts db.ts auth.md package.json Header.tsx Toast.tsx utils.ts setup.md README.md index.ts'.split(
        ' ',
      ),
    colors = ['#3b3248', '#2a4049', '#32433c', '#2d2d30']
  return (
    <div className="demo-repo-map">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>▱ acme/web</b>
          <small>feat/token-refresh</small>
          <small className="end">12 of 23 files changed</small>
        </div>
        <Tabs
          value={filter}
          onChange={(i) => set(filter === i ? -1 : i)}
          labels={['⠿ Auth agent', '⠿ UI agent', '⠿ Test agent']}
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(9,minmax(0,1fr))',
            gridAutoFlow: 'dense',
            gridAutoRows: 43,
            gap: 3,
          }}
        >
          {files.map((f, i) => {
            const a = i % 2 ? 3 : i % 3
            return (
              <button
                key={f}
                className="clip"
                style={{
                  gridColumn: 'span ' + (i % 3 === 0 ? 2 : 1),
                  gridRow: 'span ' + (i % 4 < 2 ? 2 : 1),
                  background: colors[a],
                  padding: 4,
                  opacity: filter < 0 || filter === a ? 1 : 0.4,
                  outline: file === i ? '1px dashed #569cff' : 'none',
                }}
                onClick={() => select(i)}
              >
                {f}
                <br />
                <small>
                  {a === 3 ? 90 + i * 7 + ' lines' : '+' + (i + 12) + ' −' + i}
                </small>
              </button>
            )
          })}
        </div>
        {file !== null && (
          <small>
            src/{files[file]} · {90 + file * 7} lines
          </small>
        )}
      </div>
    </div>
  )
}
