'use client'
import {
  MessageSquareText,
  Database,
  Mail,
  Timer,
  Plus,
  Play,
  Trash2,
} from 'lucide-react'
import React, { useState } from 'react'

const styles = `.demo-flow-builder {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .blue {
    color: #59adff;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
& .grid{gap:7%;position:relative;padding-top:22px}
& .grid::before{content:"";position:absolute;inset:0 23.25% auto;height:22px;border:1px solid #537496;border-bottom:none;border-radius:9px 9px 0 0}
& .lane{display:flex;flex-direction:column;align-items:center;position:relative;min-width:0}
& .lane strong{border-radius:24px;padding:4px 12px;background:#27394e;color:#83c8ff}
& .lane .node{width:100%;padding:12px;transition:opacity .2s}
& .lane .node input{font-weight:620;width:100%;padding:0}
& .lane .node button{padding:4px;color:#9e9fa6}
& .lane .node button:hover{color:#fa9787}
& .lane .node .active{color:#68d99e}
& .insert{height:41px;display:grid;place-items:center;background:linear-gradient(#496c97,#496c97) center/1px 100% no-repeat}
& .insert button{display:grid;place-items:center;padding:3px;border:1px solid #4d6381;background:#1f252d;border-radius:50%;color:#80c3ff}
& .insert button:hover{background:#265683}
& .lane[data-active=false] .node{opacity:.66}
& .lane[data-active=false] strong{background:#29292d;color:#afb1ba}
& .strong{display:flex;align-items:center;gap:6px;padding:7px 12px}
& .strong:hover{background:#cfe4ff;color:#111}
@container(max-width:390px){& .lane .node{padding:7px}& .lane .row>svg{display:none}& .lane .node small{font-size:10px}& .grid{gap:4%}}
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

export default function FlowBuilder() {
  const [steps, setSteps] = useState([
    ['Tell sales', 'Create deal'],
    ['Send welcome email', 'Wait', 'Send tips email'],
  ])
  const [branch, choose] = useState(1),
    [run, setRun] = useState(0)
  const operations = [
    ['Tell sales', MessageSquareText, 'Slack · #new-accounts'],
    ['Create deal', Database, 'CRM · Inbound pipeline'],
    ['Send welcome email', Mail, 'Gmail · From Flo'],
    ['Wait', Timer, '2 days'],
    ['Send tips email', Mail, 'Gmail · 3 quick wins'],
  ]
  function update(i, j, count, ...replacement) {
    setSteps((prev) =>
      prev.map((list, k) =>
        i === k
          ? [...list.slice(0, j), ...replacement, ...list.slice(j + count)]
          : list,
      ),
    )
  }
  function insert(i, j) {
    return (
      <div className="insert">
        <button
          aria-label="Insert step"
          onClick={() => update(i, j, 0, 'New step')}
        >
          <Plus size={13} />
        </button>
      </div>
    )
  }
  return (
    <div className="demo-flow-builder">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Onboard new signups</b>
          <small>{steps.flat().length} steps</small>
          <button
            className="strong end"
            onClick={() => {
              choose(1 - branch)
              setRun(run + 1)
            }}
          >
            <Play size={12} />
            Run test
          </button>
        </div>
        <div className="center" style={{ marginTop: 12 }}>
          <small>Account type</small>
        </div>
        <div className="grid">
          {steps.map((list, i) => (
            <div key={i} className="lane" data-active={i === branch}>
              <strong>{i ? 'Self-serve' : 'Enterprise'}</strong>
              {list.map((name, j) => {
                const [, Icon, detail] = operations.find(
                  (x) => x[0] === name,
                ) || [name, Mail, 'Custom step']
                return (
                  <React.Fragment key={j}>
                    {insert(i, j)}
                    <div className="node stack">
                      <div className="row">
                        <Icon size={16} color="#86b3e8" />
                        <input
                          value={name}
                          aria-label="Step name"
                          onChange={(e) => update(i, j, 1, e.target.value)}
                        />
                        <button
                          aria-label={'Delete ' + name}
                          onClick={() => update(i, j, 1)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <small>{detail}</small>
                      <div className="row">
                        <small className={i === branch ? 'active' : ''}>
                          {i === branch ? '✓ Passed' : 'Skipped'}
                        </small>
                        <div style={{ flex: 1 }}>
                          <Bar value={i === branch ? 100 : 0} height={3} />
                        </div>
                        <small>
                          {i === branch
                            ? (0.6 + j * 0.1).toFixed(1) + 's'
                            : '—'}
                        </small>
                      </div>
                    </div>
                  </React.Fragment>
                )
              })}
              {insert(i, list.length)}
            </div>
          ))}
        </div>
        {run > 0 && (
          <small aria-live="polite">
            Run {run} · {steps[branch].length} steps passed on{' '}
            {branch ? 'Self-serve' : 'Enterprise'}
          </small>
        )}
      </div>
    </div>
  )
}
