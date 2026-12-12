'use client'
import React, { useState } from 'react'

const styles = `.demo-guardrail-funnel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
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
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
export default function GuardrailFunnel() {
  const [period, set] = useState(1),
    [focus, select] = useState(3),
    [allowed, allow] = useState(false)
  const stages = [
    'Requests',
    'Input check',
    'PII redacted',
    'Tool call allowed',
    'Output check',
    'Delivered',
  ]
  return (
    <div className="demo-guardrail-funnel">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>Guardrails</b>
          <small>Support agent</small>
          <span className="end ok">● Live</span>
          <Tabs labels={['1h', '24h', '7d']} value={period} onChange={set} />
        </div>
        {stages.map((name, i) => {
          let n = [18253, 16649, 16649, 15736, 15247, 15247][i],
            ratio = n / 18253
          return (
            <button
              key={name}
              className="row"
              aria-pressed={i === focus}
              onClick={() => select(i)}
            >
              <span style={{ width: '35%' }}>
                {name}
                <br />
                <small>
                  {
                    [
                      'Came in',
                      'Blocked',
                      'Personal data',
                      'Scopes',
                      'Rejected',
                      'Reached user',
                    ][i]
                  }
                </small>
              </span>
              <span className="grow">
                <div style={{ margin: 'auto', width: ratio ** 2 * 100 + '%' }}>
                  <Bar
                    value={100}
                    height={15}
                    color={i === 5 ? '#345247' : '#283d50'}
                  />
                </div>
              </span>
              <span>
                {Math.round(n * [1 / 24, 1, 7][period]).toLocaleString('en-US')}
                <br />
                <small>{(ratio * 100).toFixed(1)}%</small>
              </span>
            </button>
          )
        })}
        <div className="rule">{stages[focus]}</div>
        <div className="tile">
          {
            [
              'Incoming support requests',
              '1,604 blocked prompts',
              '2,932 redactions',
              'refunds.create · Over the $500 limit',
              '489 rejected answers',
              '15,247 delivered answers',
            ][focus]
          }
          {focus === 3 && (
            <button onClick={() => allow(!allowed)}>
              {allowed ? 'Revoke' : 'Allow once'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
