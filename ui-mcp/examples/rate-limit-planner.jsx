'use client'
import React, { useState } from 'react'

const styles = `.demo-rate-limit-planner {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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

export default function RateLimitPlanner() {
  const [times, set] = useState([3, 8, 9, 12]),
    loads = [46, 82, 74, 36],
    colors = ['#888', '#ad71ef', '#41bfb7', '#e549a0']
  const values = Array.from({ length: 49 }, (_, i) =>
      times.reduce(
        (sum, t, k) =>
          sum + loads[k] * Math.max(0, 1 - Math.abs(t - i / 2) / 3),
        0,
      ),
    ),
    peak = Math.round(Math.max(...values))
  return (
    <div className="demo-rate-limit-planner">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>Rate limit</b>
          <span className={'end ' + (peak > 120 ? 'bad' : 'ok')}>
            Peak {peak}k
          </span>
          <button className="tile" onClick={() => set([3, 8, 13, 18])}>
            Spread out
          </button>
        </div>
        <small>4 runs · 41M tokens · 120k / min</small>
        <svg viewBox="0 0 500 150">
          <path d="M110 44H495" stroke="salmon" strokeDasharray="2 4" />
          <polyline
            points={values
              .map((v, i) => 110 + i * 8 + ',' + (140 - v * 0.8))
              .join(' ')}
            fill="none"
            stroke="#ba80ff"
            strokeWidth="2"
          />
          <text x="69" y="48" fill="salmon" fontSize="11">
            120k
          </text>
        </svg>
        {times.map((t, i) => (
          <label className="row" key={i}>
            <span style={{ width: '25%' }}>
              {
                [
                  'Inbox triage',
                  'Lead research',
                  'Report writer',
                  'Code review',
                ][i]
              }
            </span>
            {(6 + t) % 24}:00
            <input
              className="grow"
              style={{ accentColor: colors[i] }}
              type="range"
              min="0"
              max="22"
              value={t}
              onChange={(e) =>
                set(times.map((v, k) => (i === k ? +e.target.value : v)))
              }
            />
            {loads[i]}k
          </label>
        ))}
        <small>
          {peak > 120
            ? 'Over limit · separate overlapping runs'
            : 'All runs under limit'}
        </small>
      </div>
    </div>
  )
}
