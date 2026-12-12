'use client'
import React, { useState } from 'react'
import { Plus } from 'lucide-react'
const styles = `.demo-decision-card {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 420px;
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
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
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

export default function DecisionCard() {
  const [page, setPage] = useState(0),
    [answers, save] = useState({}),
    [draft, edit] = useState('')
  const questions = [
    'Which queue should the ingest service use?',
    'How should we handle bad events?',
    'Approve this ingest pipeline?',
  ]
  const choices = [
    [
      ['Kafka', 'A durable log that can replay after a bad deploy'],
      ['SQS', 'Managed, nothing to run, but no replay'],
      ['Postgres queue', 'The database you have may struggle with bursts'],
      ['NATS JetStream', 'Light, with replay and a smaller community'],
    ],
    [
      ['Retry', 'Try three times before moving on'],
      ['Dead letter queue', 'Save failures for review'],
    ],
    [
      ['Approve', 'Proceed with these settings'],
      ['Decline', 'Leave the pipeline unchanged'],
    ],
  ][page]
  function choose(v) {
    save({ ...answers, [page]: v })
    edit('')
    setPage((page + 1) % 3)
  }
  return (
    <div className="demo-decision-card">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b className="warn">Needs you</b>
          <small>Ingest pipeline</small>
          <span className="end" />
          <button onClick={() => setPage((page + 2) % 3)}>‹</button>
          {page + 1} of 3
          <button onClick={() => setPage((page + 1) % 3)}>›</button>
          <button onClick={() => setPage((page + 1) % 3)}>Later</button>
        </div>
        <b>{questions[page]}</b>
        {choices.map(([a, b], i) => (
          <button
            className="row"
            key={a}
            aria-pressed={answers[page] === a}
            onClick={() => choose(a)}
          >
            <span>{i + 1}</span>
            <div>
              <b>{a}</b>
              <br />
              <small>{b}</small>
            </div>
            {i === 0 && !page && <small className="end">Recommended</small>}
          </button>
        ))}
        <input
          placeholder="Something else…"
          value={draft}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && draft && choose(draft)}
        />
      </div>
      <div className="panel stack">
        <input
          placeholder="Ask for anything…"
          value={draft}
          onChange={(e) => edit(e.target.value)}
        />
        <div className="row">
          <Plus size={14} />
          <small>
            {Object.values(answers).join(' · ') || 'Request approval'}
          </small>
          <b className="end">Auto</b>
          <button disabled={!draft} onClick={() => choose(draft)}>
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}
