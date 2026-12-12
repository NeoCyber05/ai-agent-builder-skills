'use client'

import React, { useState } from 'react'
import { X, UserRound, GitBranch, Triangle, Bot } from 'lucide-react'
const actors = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
const colors = [
  '#d4d4db',
  '#6aa4ef',
  '#bf89ff',
  '#48c9db',
  '#a4a5ae',
  '#d4d4db',
]
const messages = [
  [0, 0, 1, 'Fix the checkout crash', 'Sent the initial bug report'],
  [2, 1, 1, 'Plan: find, patch, preview', 'Created three tasks'],
  [3, 1, 2, 'Find the cause', 'Assigned root cause analysis'],
  [3, 1, 3, 'Prepare a branch', 'Assigned implementation'],
  [5, 2, 4, 'search_code("emptyCart")', 'Searched the checkout repository'],
  [6, 4, 2, '3 matches', 'cart.ts · checkout.ts · cart.test.ts'],
  [7, 2, 3, 'Fix null check', 'Reported an empty cart edge case'],
  [8, 3, 5, 'Open preview', 'Requested a preview deployment'],
]
const pos = (i) => ((i + 0.5) * 100) / actors.length
export default function AgentSequence({ onAction }) {
  const [selected, select] = useState(-1)
  const message = messages[selected]
  return (
    <div className="diagram-sequence">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <b>Fix the checkout crash</b>
          <span className="push" style={{ color: 'var(--blue)' }}>
            3 working
          </span>
          <small>{messages.length} messages</small>
          <small>0:08</small>
        </div>
        <div className="sequence">
          <div className="participants">
            {actors.map((name, i) => {
              const Icon = [UserRound, Bot, Bot, Bot, GitBranch, Triangle][i]
              return (
                <div key={name} className="actor">
                  <b>
                    <Icon color={colors[i]} size="1.15em" />
                    {name}
                  </b>
                </div>
              )
            })}
          </div>
          <div className="parallel">
            <span>PAR</span>
          </div>
          {messages.map(([time, from, to, label], i) => {
            const left = pos(Math.min(from, to)),
              right = pos(Math.max(from, to))
            const color = colors[from]
            return (
              <button
                type="button"
                key={label}
                className={
                  'message ' +
                  (from === to ? 'self' : from > to ? 'return' : '')
                }
                aria-pressed={selected === i}
                onClick={() => {
                  select(i === selected ? -1 : i)
                  onAction?.(i)
                }}
                style={{
                  '--accent': color,
                  '--from': left + '%',
                  '--to': right + '%',
                }}
              >
                <small className="time">0:0{time}</small>
                <small className="mobile">
                  {actors[from]} → {actors[to]}
                </small>
                <i className="link" />
                <span className="caption">{label}</span>
              </button>
            )
          })}
        </div>
        {message && (
          <div className="summary" role="status">
            <span>
              <b>
                {actors[message[1]]} → {actors[message[2]]}
              </b>{' '}
              · {message[4]}
            </span>
            <button
              type="button"
              aria-label="Close message"
              onClick={() => select(-1)}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.diagram-sequence {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  .sequence {
    font-size: clamp(10.5px, 1.77cqw, 13px);
    position: relative;
    margin: 0 0 0 2.6em;
  }
  .participants {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    height: 3em;
  }
  .actor {
    display: flex;
    justify-content: center;
  }
  .actor:after {
    content: "";
    position: absolute;
    top: 2em;
    bottom: 0;
    border-left: 1px dashed #4c4c53;
  }
  .actor b {
    background: #232327;
    height: 2em;
    display: flex;
    align-items: center;
    gap: 0.35em;
    border-radius: 0.5em;
    box-shadow: 0 2px 5px #0002;
    padding: 0 0.6em;
    font-size: 0.91em;
  }
  .parallel {
    position: absolute;
    top: 10.4em;
    left: 21.5%;
    width: 57%;
    height: 12.8em;
    border: 1px solid var(--line);
    border-radius: 0.7em;
  }
  .parallel span {
    position: absolute;
    top: -0.6em;
    left: 0.4em;
    font-size: 0.81em;
    background: #303035;
    color: var(--dim);
    padding: 0 0.4em;
    border-radius: 0.3em;
  }
  .message {
    position: relative;
    display: block;
    width: 100%;
    height: 3.25em;
    outline-offset: -1px;
  }
  .message:nth-of-type(2) {
    margin-bottom: 1em;
  }
  .time {
    position: absolute;
    left: -2.55em;
    top: 0.77em;
    font-variant-numeric: tabular-nums;
  }
  .caption {
    position: absolute;
    left: calc((var(--from) + var(--to)) / 2);
    transform: translateX(-50%);
    top: 0.4em;
    background: color-mix(in srgb, var(--accent) 12%, var(--bg));
    color: var(--accent);
    font-size: 0.92em;
    white-space: nowrap;
    padding: 0.15em 0.45em;
    border-radius: 0.35em;
  }
  .link {
    position: absolute;
    left: var(--from);
    width: calc(var(--to) - var(--from));
    top: 2.12em;
    border-bottom: 1px solid var(--accent);
  }
  .link:after {
    content: "";
    position: absolute;
    right: 0;
    top: -3px;
    border: solid transparent;
    border-width: 3.5px 0 3.5px 5px;
    border-left-color: var(--accent);
  }
  .link:before {
    content: "";
    position: absolute;
    left: -2px;
    top: -0.85em;
    height: 1.65em;
    width: 4px;
    background: color-mix(in srgb, var(--accent) 36%, var(--bg));
    border-radius: 3px;
  }
  .return .link {
    transform: scaleX(-1);
    border-bottom-style: dashed;
  }
  .self .link {
    width: 1.65em;
    height: 1.65em;
    top: 0.6em;
    border: 1px solid var(--accent);
    border-left: none;
    border-radius: 0 0.5em 0.5em 0;
  }
  .self .link:after {
    top: auto;
    bottom: -4px;
    left: 0;
    right: auto;
    transform: rotate(180deg);
  }
  .self .link:before {
    top: 0;
  }
  .self .caption {
    left: calc(var(--from) + 2.25em);
    top: 0.7em;
    transform: none;
  }
  .message:hover,
  .message[aria-pressed="true"] {
    background: #ffffff08;
  }
  .message[aria-pressed="true"] .caption {
    outline: 1px solid var(--accent);
  }
  .mobile {
    display: none;
  }
  @container (max-width:525px) {
    .sequence {
      margin: 0;
    }
    .participants,
    .parallel,
    .link {
      display: none;
    }
    .mobile {
      display: block;
    }
    .time {
      left: auto;
      right: 0.6em;
    }
    .message {
      height: auto;
      text-align: left;
      margin: 0.45em 0 !important;
      padding: 0.6em 0.8em;
      background: #25252a;
      border-left: 2px solid var(--accent);
    }
    .message .caption,
    .message.self .caption {
      position: static;
      display: inline-block;
      transform: none;
      margin-top: 0.2em;
      font-size: 1.08em;
    }
  }
}
`
