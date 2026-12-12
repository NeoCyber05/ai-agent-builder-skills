'use client'
import React, { useState } from 'react'

const styles = `.demo-memory-panel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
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
export default function MemoryPanel() {
  const [enabled, toggle] = useState(true),
    [filter, set] = useState(0),
    [query, search] = useState(''),
    [edit, select] = useState(-1),
    [undo, backup] = useState(null)
  const [items, save] = useState(
      [
        'Prefers TypeScript examples over plain JavaScript',
        'Likes short answers first, details only when asked',
        'Designs with Inter and a 4px spacing grid',
        'Product designer and front-end developer at a small studio',
        'Ships with React, Vite and Tailwind',
        'Works in Central European Time',
        'Pricing launch in December',
        'Redesign the workspace',
      ].map((text, i) => ({
        text,
        paused: i === 1,
        group: i < 3 ? 1 : i < 6 ? 2 : 3,
      })),
    ),
    labels = ['All', 'Preferences', 'Work', 'Projects']
  function update(i, patch) {
    backup(items)
    save(
      patch
        ? items.map((v, k) => (k === i ? { ...v, ...patch } : v))
        : items.filter((_, k) => k !== i),
    )
    select(-1)
  }
  return (
    <div className="demo-memory-panel">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Memory　{items.length}</b>
          <label className="end">
            Use memory{' '}
            <input
              type="checkbox"
              checked={enabled}
              onChange={() => toggle(!enabled)}
            />
          </label>
        </div>
        <Tabs labels={labels} value={filter} onChange={set} />
        <input
          placeholder="Search memories…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <div
          className="rule stack scroll"
          style={{ maxHeight: 275, opacity: enabled ? 1 : 0.5 }}
        >
          {items.map(
            (m, i) =>
              (!filter || m.group === filter) &&
              m.text.toLowerCase().includes(query.toLowerCase()) && (
                <div key={i}>
                  {items[i - 1]?.group !== m.group && (
                    <small>{labels[m.group].toUpperCase()}</small>
                  )}
                  {edit === i ? (
                    <form
                      className="tile"
                      onSubmit={(e) => {
                        e.preventDefault()
                        update(i, { text: e.target.elements.memory.value })
                      }}
                    >
                      <input
                        style={{ width: '100%' }}
                        defaultValue={m.text}
                        name="memory"
                        autoFocus
                        required
                      />
                      <button>Save</button>
                      <button
                        type="button"
                        onClick={() => update(i, { paused: !m.paused })}
                      >
                        {m.paused ? 'Resume' : 'Pause'}
                      </button>
                      <button type="button" onClick={() => update(i, null)}>
                        Forget
                      </button>
                    </form>
                  ) : (
                    <button disabled={!enabled} onClick={() => select(i)}>
                      {m.text}
                      <br />
                      <small>
                        From chat · Oct {12 - i}　{m.paused ? 'Paused' : ''}
                      </small>
                    </button>
                  )}
                </div>
              ),
          )}
        </div>
        <div className="row rule">
          <button
            disabled={!enabled}
            onClick={() => {
              save([{ text: '', group: filter || 1 }, ...items])
              search('')
              select(0)
            }}
          >
            ＋ New memory
          </button>
          {undo && (
            <button
              className="end"
              onClick={() => {
                save(undo)
                backup(null)
                select(-1)
              }}
            >
              Undo
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
