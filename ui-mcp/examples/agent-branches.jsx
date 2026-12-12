'use client'
import React, { useState } from 'react'
import { X, GitBranch, Play, Pause } from 'lucide-react'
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
function Meter({ value, color = '#44adff' }) {
  return (
    <div className="meter">
      <i style={{ width: value + '%', background: color }} />
    </div>
  )
}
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
  [
    'Report lead',
    'Write the draft',
    '53',
    '28',
    '30k',
    'Waited for 3 summaries',
  ],
  [
    'Market research',
    'Read 12 sources',
    '9',
    '24',
    '119k',
    'Sent market summary',
  ],
  [
    'Fact check',
    'Check 18 claims',
    '83',
    '17',
    '30k',
    'Validated final report',
  ],
  ['Competitors', 'Compare pricing', '21', '26', '81k', '5 sites compared'],
  [
    'Customer voice',
    'Cluster 1,784 tickets',
    '6',
    '33',
    '55k',
    'Extracted top themes',
  ],
  ['Style edit', 'Tone', '83', '12', '11k', 'Copy review'],
]

export default function AgentBranches() {
  const [selected, select] = useState(-1)
  const [paused, pause] = useState(false)
  return (
    <div className="local-agent-branches">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <GitBranch size="1em" />
          <b>Q4 market report</b>
          <small>Report lead at work</small>
          <span className="end">0:57 / 1:04</span>
          <button
            type="button"
            aria-label={paused ? 'Resume' : 'Pause'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size="1em" /> : <Pause size="1em" />}
          </button>
        </div>
        <div className="timeline">
          <div className="line">
            <div className="who" />
            <div
              className="line fill"
              style={{ justifyContent: 'space-between' }}
            >
              {['−45s', '−30s', '−15s', 'now'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </div>
            <div className="duration" />
          </div>
          {rows.map(([name, label, left, width, time, note], i) => (
            <div key={name} className="lane line">
              <div className="who">
                <Dot i={i} /> {name}
              </div>
              <div className="track">
                {i > 0 && (
                  <i
                    style={{
                      position: 'absolute',
                      height: i * 100 + '%',
                      width: '3%',
                      border: '1px solid ' + colors[i],
                      borderWidth: '0 1px 1px 0',
                      bottom: '50%',
                      left: (i === 2 || i === 5 ? 78 : 50) + '%',
                      borderRadius: '0 0 .6em 0',
                    }}
                  />
                )}
                <button
                  type="button"
                  className="span"
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                  title={label + ' · ' + note}
                  style={{
                    left: left + '%',
                    width: width + '%',
                    color: colors[i % 8],
                    backgroundColor: colors[i % 8] + '21',
                    opacity: paused ? 0.55 : 1,
                  }}
                >
                  <span>{label}</span>
                </button>
              </div>
              <small className="duration">{time}</small>
            </div>
          ))}
        </div>
        <div className="line foot head">
          Context<small className="end">200k window each</small>
        </div>
        <div className="cols" style={{ '--columns': 2 }}>
          {rows.map(([name, , , , t], i) => (
            <div className="line" key={name}>
              <Dot i={i} />
              {name}
              <div className="fill">
                <Meter value={parseInt(t) / 2} color={colors[i]} />
              </div>
              {t}
            </div>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected][1]}</b> · {rows[selected][5]}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-branches {
  width: 100%;
  max-width: 726px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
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
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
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
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .track {
    height: 3em;
  }
  .track:before {
    content: "";
    position: absolute;
    top: 50%;
    width: 100%;
    border-top: 1px dashed #606065;
  }
  .span {
    font-size: 0.82em;
  }
  .lane {
    border: 0;
  }
  .surface .cols {
    font-size: 0.9em;
  }
}
`
