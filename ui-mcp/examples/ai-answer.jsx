'use client'
import React, { useState } from 'react'
import {
  Check,
  Copy,
  CornerDownRight,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react'
import logos from '@iconify-json/logos/icons.json'

const sources = [
  {
    app: 'Datadog',
    logo: 'datadog',
    title: 'Checkout p95 latency',
    detail: '420 ms → 2.8 s at 14:05',
  },
  {
    app: 'Sentry',
    logo: 'sentry-icon',
    title: 'TimeoutError in payments-api',
    detail: '1,284 events since 14:06',
  },
  {
    app: 'GitHub',
    logo: 'github-icon',
    title: '#4821 Retry card authorization',
    detail: 'Merged 14:02 by Sam Ly',
  },
  {
    app: 'Slack',
    logo: 'slack-icon',
    title: '#inc-checkout',
    detail: 'Rollback confirmed at 14:53',
  },
]
// Each part is text or the index of the source it cites.
const summary = [
  'Checkout p95 rose from 420 ms to 2.8 s at 14:05 on Tuesday, three minutes after PR #4821 shipped',
  0,
  2,
  '. The new retry wraps card authorization without a timeout, so a slow call to the payment provider now waits three times before it fails',
  1,
  '.',
]
const points = [
  ['Cause', 'Retry with no timeout in authorizeCard', 2],
  ['Impact', '6.2% of checkouts timed out for 48 minutes', 0],
  ['Fix', 'Rolled back at 14:53. Mira is adding a 2 s timeout', 3],
]
const followUps = [
  'Which customers were affected?',
  'Draft the incident summary',
]

function Logo({ name }) {
  const icon = logos.icons[name]
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    (icon.width || logos.width) +
    ' ' +
    (icon.height || logos.height) +
    '">' +
    icon.body +
    '</svg>'
  return (
    <img alt="" src={'data:image/svg+xml,' + encodeURIComponent(svg)} />
  )
}

export default function Answer() {
  const [active, setActive] = useState(null)
  const [copied, setCopied] = useState(false)
  const [vote, setVote] = useState(null)
  const text =
    summary.filter((part) => typeof part === 'string').join('') +
    '\n' +
    points.map(([k, v]) => '- ' + k + ': ' + v).join('\n')
  const cite = (i, key) => (
    <button
      key={key}
      className={'cite' + (active === i ? ' on' : '')}
      aria-label={'Source ' + (i + 1) + ': ' + sources[i].title}
      onMouseEnter={() => setActive(i)}
      onFocus={() => setActive(i)}
      onClick={() => setActive(active === i ? null : i)}
    >
      {i + 1}
    </button>
  )

  return (
    <div className="local-ai-answer">
      <style>{styles}</style>
      <article className="surface">
        <h3>Why did checkout get slow on Tuesday?</h3>
        <ol className="sources" aria-label="Sources">
          {sources.map((s, i) => (
            <li key={s.app}>
              <button
                className={'ref' + (active === i ? ' on' : '')}
                aria-pressed={active === i}
                onClick={() => setActive(active === i ? null : i)}
              >
                <span className="app">
                  <span className="mark">
                    <Logo name={s.logo} />
                  </span>
                  {s.app}
                  <span className="num">{i + 1}</span>
                </span>
                <span className="title">
                  {active === i ? s.detail : s.title}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <p className="label">
          <Sparkles size={14} /> Answer
        </p>
        <p className="body">
          {summary.map((part, i) =>
            typeof part === 'string' ? part : cite(part, i),
          )}
        </p>
        <ul className="points">
          {points.map(([k, v, s]) => (
            <li key={k}>
              <b>{k}</b>
              <span>
                {v} {cite(s, k)}
              </span>
            </li>
          ))}
        </ul>

        <div className="actions">
          <button
            title={copied ? 'Copied' : 'Copy answer'}
            onClick={async () => {
              await navigator.clipboard?.writeText(text)
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <button title="Regenerate">
            <RotateCcw size={16} />
          </button>
          <button
            title="Good answer"
            aria-pressed={vote === 'up'}
            onClick={() => setVote(vote === 'up' ? null : 'up')}
          >
            <ThumbsUp size={16} />
          </button>
          <button
            title="Bad answer"
            aria-pressed={vote === 'down'}
            onClick={() => setVote(vote === 'down' ? null : 'down')}
          >
            <ThumbsDown size={16} />
          </button>
        </div>

        <div className="follow">
          {followUps.map((f) => (
            <button key={f}>
              <CornerDownRight size={14} />
              {f}
            </button>
          ))}
        </div>
      </article>
    </div>
  )
}

const styles = /* css */ `.local-ai-answer {
  width: 100%;
  max-width: 600px;
  margin: auto;
  font:
    400 14px/1.55 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.01em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #303035);
  --gray: light-dark(#6b6b73, #9d9da5);
  --blue: light-dark(#0b6bcb, #6cb6ff);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 16px;
    padding: 20px;
    display: grid;
    gap: 14px;
  }
  h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  p,
  ul,
  ol {
    margin: 0;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    padding: 0;
    cursor: pointer;
    text-align: inherit;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active {
    transform: scale(0.97);
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  .sources {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(118px, 1fr));
    gap: 8px;
  }
  .ref {
    width: 100%;
    height: 100%;
    display: grid;
    gap: 6px;
    align-content: start;
    padding: 10px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: light-dark(#f6f6f7, #1f1f22);
  }
  .ref:active {
    transform: scale(0.985);
  }
  .ref.on {
    border-color: #6cb6ff80;
    background: #6cb6ff14;
  }
  .app {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: var(--gray);
  }
  .mark {
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    background: #fff;
    flex-shrink: 0;
  }
  .mark img {
    width: 13px;
    height: 13px;
  }
  .num {
    margin-left: auto;
    font-size: 11px;
  }
  .title {
    font-size: 13px;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 500;
    color: var(--blue);
  }
  .body {
    color: light-dark(#3f3f46, #dcdce0);
  }
  .cite {
    display: inline-grid;
    place-items: center;
    min-width: 18px;
    height: 18px;
    margin: 0 1px 0 3px;
    padding: 0 4px;
    border-radius: 5px;
    background: light-dark(#ececef, #2b2b30);
    color: var(--gray);
    font-size: 11px;
    font-weight: 600;
    vertical-align: 1px;
  }
  .cite.on {
    background: var(--blue);
    color: #0b1520;
  }
  .points {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 6px;
  }
  .points li {
    display: grid;
    grid-template-columns: 58px 1fr;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    background: light-dark(#f6f6f7, #1f1f22);
  }
  .points b {
    font-weight: 500;
    color: var(--gray);
  }
  .actions {
    display: flex;
    gap: 2px;
    color: var(--gray);
  }
  .actions button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 8px;
  }
  .actions [aria-pressed='true'] {
    color: var(--blue);
  }
  .follow {
    display: grid;
    gap: 4px;
    padding-top: 10px;
    border-top: 1px solid var(--line);
  }
  .follow button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border-radius: 8px;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  .follow svg {
    color: var(--gray);
  }
  @media (hover: hover) and (pointer: fine) {
    .ref:hover {
      border-color: light-dark(#c9c9cf, #45454c);
    }
    .actions button:hover,
    .follow button:hover {
      background: light-dark(#0000000a, #ffffff0d);
      color: light-dark(#18181b, #ececef);
    }
  }
}`
