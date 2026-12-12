'use client'
import React, { useState } from 'react'

const styles = `.demo-diff-timeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 550px;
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
  & .bad {
    color: #ff8478;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
export default function DiffTimeline() {
  const [file, set] = useState(1)
  return (
    <div className="demo-diff-timeline">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Frontend agent · PR #214</b>
          <b className="end ok">+222</b>
          <b className="bad">−74</b>
        </div>
        <small>
          Editing{' '}
          {
            [
              'app/page.tsx',
              'components/landing-page.tsx',
              'components/hero.tsx',
              'components/pricing.tsx',
              'lib/brand.ts',
              'app/layout.tsx',
            ][file]
          }
        </small>
        <svg viewBox="0 0 500 170">
          {[20, 60, 100, 140].map((y) => (
            <path
              key={y}
              d={'M0 ' + y + 'h500'}
              stroke="#444"
              strokeDasharray="2 4"
            />
          ))}
          {[
            '0,140 30,130 50,100 90,98 120,77 190,74 210,65 280,61 310,49 337,49 355,40',
            '0,140 90,140 104,128 160,125 177,120 230,120 245,117 308,117 339,108 355,108',
          ].map((p, i) => (
            <polyline
              points={p}
              key={p}
              stroke={i ? 'salmon' : '#70db9b'}
              fill="none"
              strokeWidth="2"
            />
          ))}
        </svg>
        {[
          'app/page.tsx',
          'components/landing-page.tsx',
          'components/hero.tsx',
          'components/pricing.tsx',
          'lib/brand.ts',
          'app/layout.tsx',
        ].map((x, i) => {
          let a = [36, 74, 70, 26, 16, 0][i],
            b = [10, 14, 6, 40, 4, 0][i]
          return (
            <button
              key={x}
              className="row"
              aria-pressed={file === i}
              onClick={() => set(i)}
            >
              <span className="grow clip">{x}</span>
              <div style={{ width: '36%' }}>
                <Bar
                  value={a + b}
                  color={
                    'linear-gradient(90deg,#68be8c ' +
                    (a * 100) / (a + b || 1) +
                    '%,salmon 0)'
                  }
                />
              </div>
              <span className="ok">+{a}</span>
              <span className="bad">−{b}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
