'use client'
import React, { useState } from 'react'

const styles = `.demo-extraction-review {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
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
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
export default function ExtractionReview() {
  const [field, set] = useState(0),
    [cases, save] = useState([
      'vendor_id · V-1128 → V-1182',
      'plan · Starter → Growth',
    ]),
    [doc, select] = useState(0)
  const fields = [
      'order_id',
      'product',
      'issue',
      'wants_refund',
      'email',
      'order_total',
      'photo_attached',
    ],
    values = [
      [
        '48213',
        'Glass lamp',
        'damaged',
        'true',
        'sam@ortega.example',
        '189.00',
        'Not in input',
      ],
      [
        '20418',
        'Desk',
        'late',
        'false',
        'alex@acme.example',
        '240.00',
        'Not in input',
      ],
      [
        '29105',
        'Monitor',
        'damaged',
        'true',
        'mia@acme.example',
        '300.00',
        'Not in input',
      ],
    ][doc],
    colors = [
      '#50b8ff',
      '#b686ff',
      '#46cba8',
      '#ff9830',
      '#ea5a98',
      '#aaa',
      '#aaa',
    ]
  return (
    <div className="demo-extraction-review">
      <style>{styles}</style>
      <div className="stack">
        <Tabs
          labels={['Broken lamp', 'Invoice INV-20418', 'Acme MSA v3']}
          value={doc}
          onChange={select}
        />
        <div
          className="row mobile-stack"
          style={{ gap: '6%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={colors
              .slice(0, 5)
              .map((c, j) => [
                30,
                45 + j * 3,
                37,
                18 + j * 12,
                c,
                j === field ? 2 : 1,
              ])}
          />
          <div className="grow node">
            <b>▣　Intercom</b>
            <small>　Input</small>
            <div className="tile">
              <b>My order arrived {values[2]}</b>
              <p>Sam Ortega · Order help · 2m ago</p>Hey, my order{' '}
              {values.slice(0, 3).map((v, j) => (
                <button
                  style={{ color: colors[j] }}
                  key={v}
                  aria-pressed={field === j}
                  onClick={() => set(j)}
                >
                  {v}
                </button>
              ))}
              .{' '}
              {doc === 1
                ? 'When will it arrive?'
                : 'I’d like my money back please.'}
              <p style={{ color: colors[4] }}>Contact {values[4]}</p>
            </div>
          </div>
          <div className="node grow stack">
            <b>⠿　Field extractor</b>
            <small>Typed output · 5/7 from input</small>
            {fields.map((x, j) => (
              <button
                key={x}
                className="row wrap"
                aria-pressed={field === j}
                onClick={() => set(j)}
              >
                <span style={{ color: colors[j] }}>{x}</span>
                <span className="end">{values[j]}</span>
              </button>
            ))}
          </div>
          <div className="node grow stack">
            <small>{fields[field]}</small>
            <b>{values[field]}</b>Where it came from
            <div className="tile">
              {field === 6
                ? 'Unknown'
                : field === 5
                  ? 'Orders'
                  : 'Intercom · Order help'}
            </div>
            <button onClick={() => set((field + 1) % 7)}>✓ Looks right</button>
            <button
              onClick={() =>
                save([...cases, fields[field] + ' · ' + values[field]])
              }
            >
              ⚐ Mark as wrong
            </button>
          </div>
        </div>
        <div className="panel stack">
          <b>Failure cases　{cases.length}</b>
          {cases.map((s, j) => (
            <small key={j}>{s}</small>
          ))}
        </div>
      </div>
    </div>
  )
}
