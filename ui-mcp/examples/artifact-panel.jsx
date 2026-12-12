'use client'
import React, { useEffect, useState } from 'react'
import {
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  FileCode2,
} from 'lucide-react'

// Each version is what the agent wrote after one request.
const versions = [
  {
    ask: 'Make a pricing card for the Team plan',
    reply: 'Here is a first version of the Team plan card.',
    yearly: false,
    accent: false,
    code: [
      '<PlanCard',
      '  name="Team"',
      '  price={24}',
      '  features={features}',
      '/>',
    ],
  },
  {
    ask: 'Add a monthly / yearly switch',
    reply: 'Added a billing switch. Yearly shows the discounted price.',
    yearly: true,
    accent: false,
    code: [
      '<PlanCard',
      '  name="Team"',
      '  price={yearly ? 19 : 24}',
      '  billing={<BillingSwitch />}',
      '  features={features}',
      '/>',
    ],
  },
  {
    ask: 'Highlight it as the recommended plan',
    reply: 'Marked it as recommended with an accent border and badge.',
    yearly: true,
    accent: true,
    code: [
      '<PlanCard',
      '  name="Team"',
      '  badge="Recommended"',
      '  tone="accent"',
      '  price={yearly ? 19 : 24}',
      '  billing={<BillingSwitch />}',
      '/>',
    ],
  },
]

export default function ArtifactPanel() {
  const [made, setMade] = useState(1)
  const [shown, setShown] = useState(0)
  const [tab, setTab] = useState('preview')
  const [writing, setWriting] = useState(false)
  const [yearly, setYearly] = useState(false)
  const [copied, setCopied] = useState(false)
  const v = versions[shown]

  useEffect(() => {
    if (!writing) return
    const timer = setTimeout(() => {
      setWriting(false)
      setMade(made + 1)
      setShown(made)
    }, 1100)
    return () => clearTimeout(timer)
  }, [writing, made])
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  const next = versions[made]
  return (
    <div className="local-artifact-panel">
      <style>{styles}</style>
      <div className="surface">
        <section className="chat" aria-label="Conversation">
          <div className="log">
            {versions.slice(0, made).map((m, i) => (
              <div key={i} className="turn enter">
                <p className="you">{m.ask}</p>
                <p className="agent">{m.reply}</p>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={shown === i}
                  onClick={() => setShown(i)}
                >
                  <FileCode2 size="1em" /> Team plan card{' '}
                  <small>v{i + 1}</small>
                </button>
              </div>
            ))}
            {writing && (
              <div className="turn enter">
                <p className="you">{next.ask}</p>
                <p className="agent shimmer">Writing v{made + 1}…</p>
              </div>
            )}
          </div>
          <div className="composer line">
            <span className="fill">
              {next ? (
                <button
                  type="button"
                  className="suggest"
                  disabled={writing}
                  onClick={() => setWriting(true)}
                >
                  {next.ask}
                </button>
              ) : (
                <small>
                  All versions written. Switch between them on the right.
                </small>
              )}
            </span>
            <button
              type="button"
              className="send"
              aria-label="Send"
              disabled={!next || writing}
              onClick={() => setWriting(true)}
            >
              <ArrowUp size="1em" />
            </button>
          </div>
        </section>

        <section className="artifact" aria-label="Artifact">
          <header className="line head">
            <b className="fill">Team plan card</b>
            <div className="seg" role="group" aria-label="View">
              <button
                type="button"
                aria-pressed={tab === 'preview'}
                onClick={() => setTab('preview')}
              >
                <Eye size="1em" /> Preview
              </button>
              <button
                type="button"
                aria-pressed={tab === 'code'}
                onClick={() => setTab('code')}
              >
                <Code2 size="1em" /> Code
              </button>
            </div>
          </header>
          <div className="stage" key={shown + tab}>
            {tab === 'code' ? (
              <pre className="code enter">{v.code.join('\n')}</pre>
            ) : (
              <div className={'plan enter' + (v.accent ? ' accent' : '')}>
                <div className="line">
                  <b className="fill">Team</b>
                  {v.accent && <span className="badge">Recommended</span>}
                </div>
                {v.yearly && (
                  <div className="switch" role="group" aria-label="Billing">
                    <button
                      type="button"
                      aria-pressed={!yearly}
                      onClick={() => setYearly(false)}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      aria-pressed={yearly}
                      onClick={() => setYearly(true)}
                    >
                      Yearly
                    </button>
                  </div>
                )}
                <p className="price">
                  ${v.yearly && yearly ? 19 : 24}
                  <small> / seat / month</small>
                </p>
                <ul>
                  <li>
                    <Check size="1em" /> Shared agents and runs
                  </li>
                  <li>
                    <Check size="1em" /> Approvals and audit log
                  </li>
                  <li>
                    <Check size="1em" /> 50k tool calls a month
                  </li>
                </ul>
                <span className="buy">Start trial</span>
              </div>
            )}
          </div>
          <footer className="line foot">
            <button
              type="button"
              className="ghost"
              aria-label="Previous version"
              disabled={shown === 0}
              onClick={() => setShown(shown - 1)}
            >
              <ChevronLeft size="1em" />
            </button>
            <small aria-live="polite">
              Version {shown + 1} of {made}
            </small>
            <button
              type="button"
              className="ghost"
              aria-label="Next version"
              disabled={shown === made - 1}
              onClick={() => setShown(shown + 1)}
            >
              <ChevronRight size="1em" />
            </button>
            <span className="fill" />
            <button
              type="button"
              className="ghost"
              onClick={() => setCopied(true)}
            >
              {copied ? <Check size="1em" /> : <Copy size="1em" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </footer>
        </section>
      </div>
    </div>
  )
}

const styles = /* css */ `.local-artifact-panel {
  width: 100%;
  max-width: 860px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.45 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.015em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #333338);
  --shade: light-dark(#ececef, #2a2a2e);
  --gray: light-dark(#6b6b73, #a0a0a6);
  --blue: light-dark(#0b6bcb, #57b3ff);
  --violet: light-dark(#6b3fd1, #b282ff);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 1em;
    overflow: hidden;
  }
  p,
  ul {
    margin: 0;
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    cursor: pointer;
    border-radius: 0.5em;
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      border-color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active:enabled {
    transform: scale(0.97);
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  svg {
    flex-shrink: 0;
  }
  b {
    font-weight: 620;
  }
  small {
    color: var(--gray);
    font-size: 0.86em;
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
  .fill {
    flex: 1;
  }
  .chat {
    display: flex;
    flex-direction: column;
    gap: 0.8em;
    padding: 1em;
    border-right: 1px solid var(--line);
  }
  .log {
    flex: 1;
    display: grid;
    align-content: start;
    gap: 0.9em;
  }
  .turn {
    display: grid;
    gap: 0.45em;
  }
  .you {
    justify-self: end;
    max-width: 85%;
    padding: 0.45em 0.75em;
    border-radius: 0.8em 0.8em 0.2em 0.8em;
    background: var(--shade);
  }
  .agent {
    color: light-dark(#3f3f46, #d6d6da);
  }
  .shimmer {
    color: var(--gray);
    animation: artifact-panel-pulse 1.2s ease-in-out infinite;
  }
  .chip {
    justify-self: start;
    padding: 0.4em 0.65em;
    border: 1px solid var(--line);
    background: light-dark(#f6f6f7, #1f1f22);
  }
  .chip[aria-pressed="true"] {
    border-color: var(--violet);
    background: #b282ff14;
  }
  .composer {
    padding: 0.4em 0.4em 0.4em 0.6em;
    border-radius: 0.8em;
    background: light-dark(#f6f6f7, #1f1f22);
    border: 1px solid var(--line);
  }
  .suggest {
    color: var(--gray);
    padding: 0.2em 0;
    text-align: left;
  }
  .send {
    display: grid;
    place-items: center;
    width: 2em;
    height: 2em;
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
  }
  .artifact {
    display: flex;
    flex-direction: column;
    background: light-dark(#f1f1f3, #151517);
  }
  .head,
  .foot {
    padding: 0.7em 0.9em;
  }
  .head {
    border-bottom: 1px solid var(--line);
  }
  .foot {
    border-top: 1px solid var(--line);
  }
  .seg {
    display: inline-flex;
    padding: 0.2em;
    border-radius: 0.6em;
    background: var(--shade);
  }
  .seg button {
    padding: 0.3em 0.6em;
    color: var(--gray);
    font-size: 0.9em;
  }
  .seg [aria-pressed="true"] {
    background: light-dark(#dcdce0, #3a3a40);
    color: light-dark(#18181b, white);
  }
  .ghost {
    padding: 0.4em 0.55em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover:enabled,
    .chip:hover,
    .suggest:hover:enabled {
      background-color: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .stage {
    flex: 1;
    display: grid;
    place-items: center;
    padding: 1.4em;
    min-height: 19em;
    background:
      radial-gradient(light-dark(#0000000a, #ffffff0d) 1px, transparent 1.2px) 0 0 / 14px 14px,
      light-dark(#f1f1f3, #151517);
  }
  .code {
    justify-self: stretch;
    margin: 0;
    padding: 1em;
    border-radius: 0.7em;
    background: light-dark(#f1f1f3, #0f0f11);
    border: 1px solid var(--line);
    color: #c7d2fe;
    font: 0.86em/1.7 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    white-space: pre-wrap;
  }
  .plan {
    /* The generated card keeps its own colors in both themes. */
    color-scheme: dark;
    width: min(100%, 17em);
    display: grid;
    gap: 0.7em;
    padding: 1.1em;
    border-radius: 0.9em;
    background: #f7f7f9;
    color: light-dark(#f6f6f7, #1b1b1f);
    border: 2px solid transparent;
  }
  .plan.accent {
    border-color: var(--violet);
    box-shadow: 0 10px 30px -12px #b282ff88;
  }
  .badge {
    padding: 0.15em 0.55em;
    border-radius: 99px;
    background: #ede4ff;
    color: #6b3fd1;
    font-size: 0.8em;
    font-weight: 600;
  }
  .switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 0.2em;
    border-radius: 0.55em;
    background: #e8e8ec;
  }
  .switch button {
    justify-content: center;
    padding: 0.3em;
    color: light-dark(#a1a1aa, #55555d);
    font-size: 0.9em;
  }
  .switch [aria-pressed="true"] {
    background: white;
    color: light-dark(#f6f6f7, #1b1b1f);
    box-shadow: 0 1px 2px #0002;
  }
  .price {
    font-size: 1.9em;
    font-weight: 700;
    letter-spacing: -0.03em;
  }
  .price small {
    font-size: 0.42em;
    font-weight: 500;
    color: light-dark(#9d9da5, #6b6b73);
    letter-spacing: 0;
  }
  .plan ul {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 0.35em;
    font-size: 0.92em;
  }
  .plan li {
    display: flex;
    align-items: center;
    gap: 0.45em;
  }
  .plan li svg {
    color: #2f9e62;
  }
  .buy {
    padding: 0.55em;
    border-radius: 0.55em;
    text-align: center;
    background: light-dark(#f6f6f7, #1b1b1f);
    color: light-dark(#18181b, white);
    font-weight: 600;
  }
  .accent .buy {
    background: #6b3fd1;
  }
  .enter {
    animation: artifact-panel-in 0.26s var(--out) both;
  }
  @keyframes artifact-panel-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @keyframes artifact-panel-pulse {
    50% {
      opacity: 0.45;
    }
  }
  @container (max-width: 600px) {
    .surface {
      grid-template-columns: minmax(0, 1fr);
    }
    .chat {
      border-right: 0;
      border-bottom: 1px solid var(--line);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter {
      animation-name: artifact-panel-fade;
    }
    .shimmer {
      animation: none;
    }
    button:active:enabled {
      transform: none;
    }
    @keyframes artifact-panel-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`
