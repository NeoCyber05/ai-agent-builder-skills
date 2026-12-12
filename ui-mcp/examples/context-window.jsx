'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['System prompt', '4.2'],
  ['Tools', '12.8'],
  ['Files', '36.7'],
  ['Conversation', '30.4'],
  ['Memory', '3.9'],
]

export default function ContextWindow() {
  const [selected, select] = useState(-1)
  const [fresh, set] = useState(false)
  return (
    <div className="local-context-window">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Context window</b>
          <small className="end chip">✳ claude-sonnet-5-5</small>
        </div>
        <div className="line">
          <b style={{ fontSize: '1.8em' }}>{fresh ? '17.0K' : '88.0K'}</b>
          <small>of 200K tokens</small>
          <span className="chip end">{fresh ? 9 : 44}%</span>
        </div>
        <div className="grid">
          {Array.from({ length: 216 }, (_, i) => (
            <i
              key={i}
              style={{
                background:
                  i < (fresh ? 18 : 95)
                    ? colors[
                        i < 5 ? 0 : i < 18 ? 7 : i < 58 ? 1 : i < 91 ? 2 : 5
                      ]
                    : '#303033',
              }}
            />
          ))}
        </div>
        {rows.map(([s, v], i) => (
          <button
            type="button"
            key={s}
            className="line item"
            onClick={() => select(selected === i ? -1 : i)}
          >
            <Dot i={[0, 7, 1, 2, 5][i]} />
            {s}
            {i === 2 ? ' ⌄' : ''}
            <span className="end">{fresh && i > 1 ? 0 : v}K</span>
          </button>
        ))}
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {fresh && selected > 1
              ? 'Empty'
              : [
                  'System instructions',
                  '14 tool definitions',
                  'cart.ts · pricing.ts · receipt.tsx',
                  '11 recent messages',
                  'Saved preferences',
                ][selected]}
          </Detail>
        )}
        <div className="line foot">
          <small style={{ color: 'var(--green)' }}>Saved 78.2K tokens</small>
          <button
            type="button"
            className="chip end"
            onClick={() => set(!fresh)}
          >
            {fresh ? 'Restore' : 'New chat →'}
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-context-window {
  width: 100%;
  max-width: 362px;
  margin: auto;
  container-type: inline-size;
  font:
    500 13px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(13px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(36, 1fr);
    gap: 2px;
    margin: 1em 0;
  }
  .grid i {
    aspect-ratio: 1;
    background: #333;
    border-radius: 2px;
  }
}
`
