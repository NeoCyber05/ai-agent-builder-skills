'use client'
import React, { useState } from 'react'
import { GitBranch } from 'lucide-react'
const styles = `.demo-permission-request {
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
export default function PermissionRequest() {
  const [scope, set] = useState(0),
    [result, decide] = useState(''),
    options = ['Just once', '1 hour', 'Always']
  return (
    <div className="demo-permission-request">
      <style>{styles}</style>
      <div className="panel stack">
        {result ? (
          <div className="row">
            Push to main · {result}
            <button className="end" onClick={() => decide('')}>
              {result === 'Denied' ? 'Review' : 'Revoke'}
            </button>
          </div>
        ) : (
          <>
            <div className="row">
              <GitBranch size={19} />
              <div>
                <b>Coder</b> wants to <b>push to main</b>
                <br />
                <small>acme/web</small>
              </div>
              <span className="end warn">⚠ Risky</span>
            </div>
            <p style={{ marginLeft: 30 }}>
              The fix for the flaky checkout test passed review and all 214
              checks.
            </p>
            <small className="rule">What will happen　3</small>
            {[
              'src/checkout/cart.ts',
              'tests/checkout.spec.ts',
              'Deploys to production after the merge',
            ].map((x, i) => (
              <div className="row" key={x}>
                ▧　{x}
                <span className="end ok">{['+12', '+31', ''][i]}</span>
                <span className="bad">{['−4', '−2', ''][i]}</span>
              </div>
            ))}
            <div className="rule">
              <Tabs labels={options} value={scope} onChange={set} />
            </div>
            <div className="row">
              <button className="end" onClick={() => decide('Denied')}>
                Deny
              </button>
              <button className="strong" onClick={() => decide(options[scope])}>
                Allow {['once', '1 hour', 'always'][scope]} ↵
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
