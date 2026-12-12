'use client'
import React, { useState } from 'react'
import { Activity } from 'lucide-react'
const styles = `.demo-latency-range {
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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

export default function LatencyRange() {
  const [open, toggle] = useState(false)
  const data = [
      2.2, 2.3, 2.6, 3.1, 3.1, 3.1, 3.9, 2.7, 2.1, 1.9, 2, 1.9, 1.6, 1.7, 1.8,
      1.8,
    ],
    [index, set] = useState(15),
    high = data[index],
    low = +(high * 0.42).toFixed(1)
  return (
    <div className="demo-latency-range">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Activity size={16} color="#ff5ba6" />
          <b>Support agent latency</b>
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
          <div className="row">
            <div style={{ width: '39%' }}>
              <small>NOW · {high}s</small>
              <div
                className="big"
                style={{ fontSize: '1.32em', marginTop: 10 }}
              >
                {low} – {high}s
              </div>
              <small>{high > 2.5 ? 'Above target' : 'Stable range'}</small>
            </div>
            <div className="grow">
              <div
                className="row"
                style={{
                  height: 92,
                  gap: 2,
                  background:
                    'linear-gradient(transparent 37%,#cb4593 38%,transparent 39%)',
                }}
              >
                {data.map((n, i) => (
                  <button
                    key={i}
                    aria-label={'Hour ' + (i + 9)}
                    className="grow"
                    onClick={() => set(i)}
                    style={{ height: '100%', position: 'relative', padding: 0 }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        width: 5,
                        borderRadius: 3,
                        left: '25%',
                        bottom: n * 10 + '%',
                        height: n * 15 + '%',
                        background:
                          i === index
                            ? '#289aff'
                            : n > 2.5
                              ? 'linear-gradient(salmon,#ee4a9a ' +
                                ((n - 2.5) * 100) / (n * 0.6) +
                                '%,#255269 0)'
                              : '#255269',
                      }}
                    />
                  </button>
                ))}
              </div>
              <small
                className="row"
                style={{ justifyContent: 'space-between' }}
              >
                09<span>12</span>
                <span>16</span>
                <span>20</span>00
              </small>
            </div>
          </div>
          {open && (
            <div className="rule">
              Hour {(index + 9) % 24}:00　·　p50 {low}s　·　p95 {high}
              s　·　Target 2.5s
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
