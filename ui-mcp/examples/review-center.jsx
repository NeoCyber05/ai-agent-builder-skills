'use client'
import React, { useState } from 'react'

const styles = `.demo-review-center {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
  & .center {
    text-align: center;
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
export default function ReviewCenter() {
  const tasks = [
      'Redline §7.2 Limitation of liability',
      'Pay INV-2207 from Acme',
      'Split customers.name into fields',
      'Rotate the Stripe API keys',
      'Refund order #4821 for Maya',
      'Tag 14 tickets as Billing',
      'Bump stripe-js to 4.2.1',
      'Post release notes',
    ],
    [queue, save] = useState(tasks.map((_, i) => i)),
    [filter, set] = useState(0),
    [editing, edit] = useState(false),
    [drafts, update] = useState([
      'Each party’s total liability is limited to fees paid in the 24 months before the claim.',
      'Invoice for $240 due Friday.',
      'Backfill first and last name fields.',
      'Prepare replacement keys and verify integration.',
      'Return $38 to the original card.',
      'Apply the billing label to selected conversations.',
      'Update package and run checkout tests.',
      'Share the draft with the product team.',
    ])
  const shown = queue.filter(
      (i) =>
        filter === 0 ||
        (filter === 1 && i === 0) ||
        (filter === 2 && [1, 3, 4].includes(i)),
    ),
    current = shown[0],
    [action, log] = useState('')
  function decide(x) {
    if (current === undefined) return
    edit(false)
    log(x + ' · ' + tasks[current])
    save([
      ...queue.filter((i) => i !== current),
      ...(x === 'Skipped' ? [current] : []),
    ])
  }
  return (
    <div className="demo-review-center">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (editing) return
          const key = e.key.toLowerCase()
          if (key === 'e') edit(true)
          else if (['a', 'r', 's'].includes(key))
            decide({ a: 'Approved', r: 'Rejected', s: 'Skipped' }[key])
        }}
      >
        <div className="row">
          <b>◉ Review center</b>
          <small>{8 - queue.length} of 8 reviewed · oldest 14m</small>
        </div>
        <div
          className="rule grid mobile-stack"
          style={{ gridTemplateColumns: 'minmax(0,36%) minmax(0,1fr)' }}
        >
          <div className="stack">
            <Tabs
              labels={['All', 'High risk', 'Unsure']}
              value={filter}
              onChange={set}
            />
            {shown.map((i) => (
              <button
                key={i}
                className="clip"
                aria-pressed={i === current}
                onClick={() => {
                  edit(false)
                  save([i, ...queue.filter((k) => k !== i)])
                }}
              >
                ✦　{tasks[i]}
              </button>
            ))}
          </div>
          {current !== undefined ? (
            <div className="stack tile">
              <b>
                {
                  [
                    'Legal',
                    'Finance',
                    'Data',
                    'Ops',
                    'Support',
                    'Triage',
                    'Coder',
                    'Writer',
                  ][current]
                }{' '}
                agent
              </b>
              <p>{tasks[current]}</p>
              <small>
                {current === 0
                  ? 'Why · Northwind requested unlimited liability. The playbook caps it at twelve months.'
                  : 'Review this proposed action before continuing.'}
              </small>
              {editing ? (
                <textarea
                  autoFocus
                  rows={4}
                  value={drafts[current]}
                  onChange={(e) =>
                    update(
                      drafts.map((s, i) =>
                        current === i ? e.target.value : s,
                      ),
                    )
                  }
                />
              ) : (
                <p>{drafts[current]}</p>
              )}
              <div className="row wrap">
                <button className="strong" onClick={() => decide('Approved')}>
                  Approve
                </button>
                <button onClick={() => edit(!editing)}>
                  {editing ? 'Save' : 'Edit'}
                </button>
                <button onClick={() => decide('Rejected')}>Reject</button>
                <button onClick={() => decide('Skipped')}>Skip</button>
              </div>
            </div>
          ) : (
            <small>Queue clear</small>
          )}
        </div>
        <small>{action}</small>
      </div>
    </div>
  )
}
