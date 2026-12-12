'use client'
import React, { useState } from 'react'
import { Calendar } from 'lucide-react'
const styles = `.demo-run-window {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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

export default function RunWindow() {
  const [open, toggle] = useState(false)
  const [start, move] = useState(30),
    [duration, resize] = useState(60),
    now = 62
  function time(v) {
    let n = 510 + v
    return (
      String(Math.floor(n / 60)).padStart(2, '0') +
      ':' +
      String(n % 60).padStart(2, '0')
    )
  }
  return (
    <div className="demo-run-window">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Calendar size={16} color="#ff6456" />
          <b>Nightly reindex</b>
          <button
            className="node end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Open →'}
          </button>
        </div>
        <div
          className="panel stack"
          style={{ minHeight: 142, justifyContent: 'center' }}
        >
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <small>08:30</small>
            <b>{time(start)}</b>
            <b>{time(start + duration)}</b>
            <small>11:30</small>
          </div>
          <div
            className="chart"
            style={{ height: 38, backgroundColor: '#262628' }}
          >
            <div
              style={{
                position: 'absolute',
                left: start / 1.8 + '%',
                width: duration / 1.8 + '%',
                background: 'linear-gradient(110deg,#fd6db5,#8a3539)',
                borderRadius: 7,
                lineHeight: '38px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}
            >
              ⠿ Indexer　▏
            </div>
            <input
              aria-label="Window start"
              type="range"
              min={0}
              max={180 - duration}
              value={start}
              onChange={(e) => move(+e.target.value)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                opacity: 0,
                cursor: 'grab',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: now / 1.8 + '%',
                height: '100%',
                borderLeft: '2px solid white',
                pointerEvents: 'none',
              }}
            />
          </div>
          <div className="row">
            Reindex search · {duration}m{' '}
            <span className="end" style={{ color: '#fb62b3' }}>
              {now < start
                ? 'Scheduled'
                : now >= start + duration
                  ? 'Finished'
                  : 'Running · ' + (start + duration - now) + 'm left'}
            </span>
          </div>
          {open && (
            <div className="rule">
              <label>
                Duration
                <input
                  type="range"
                  min="15"
                  max={180 - start}
                  step={1}
                  value={duration}
                  onChange={(e) => resize(+e.target.value)}
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
