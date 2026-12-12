'use client'
import React, { useState } from 'react'

const styles = `.demo-model-router {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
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
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={`M${x} ${y} C${(x + X) / 2} ${y},${(x + X) / 2} ${Y},${X} ${Y}`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function ModelRouter() {
  const [policy, set] = useState(1),
    models = ['Claude Opus 5.5', 'GPT-5.5', 'Gemini 3 Flash', 'Grok 5 Fast'],
    colors = ['#e25e4c', '#eabf21', '#55c28b', '#1c94ff'],
    prices = [0.0126, 0.0048, 0.0006, 0.002],
    shares = [
      [2, 9, 70, 19],
      [17, 42, 27, 14],
      [62, 25, 7, 6],
    ][policy]
  return (
    <div className="demo-model-router">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Model router</b>
          <span className="end ok">● chat-prod</span>
        </div>
        <div className="row wrap">
          <small>Blended cost · Live policy</small>
          <span className="end" />
          <Tabs
            value={policy}
            onChange={set}
            labels={['Cost', 'Balanced', 'Quality']}
          />
        </div>
        <div>
          <b className="big">
            $
            {shares
              .reduce((s, x, i) => s + (prices[i] * x) / 100, 0)
              .toFixed(4)}
          </b>{' '}
          <small>/ 1K tokens</small>
        </div>
        <div
          style={{
            position: 'relative',
            isolation: 'isolate',
            margin: '20px 0',
          }}
        >
          <Wires
            paths={shares.map((s, i) => [
              1,
              50,
              57,
              12.5 + i * 25,
              colors[i],
              1 + s / 10,
            ])}
          />
          {models.map((x, i) => (
            <div key={x} style={{ marginLeft: '57%', lineHeight: '32px' }}>
              <span style={{ color: colors[i] }}>●　✦ </span>
              {x}
            </div>
          ))}
        </div>
        <div className="row">
          <b>Routes</b>
          <small className="end">Share　　 p95　　 $ / 1K</small>
        </div>
        {models.map((x, i) => (
          <div className="row" key={x}>
            <span className="grow">{x}</span>
            <div style={{ width: '15%' }}>
              <Bar value={shares[i]} color={colors[i]} />
            </div>
            <small>
              {shares[i]}%　{[2.16, 1.34, 0.51, 0.74][i]}s　$
              {prices[i].toFixed(4)}
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}
