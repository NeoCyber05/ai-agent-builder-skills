'use client'
import React, { useEffect, useState } from 'react'
import {
  Check,
  CreditCard,
  Globe,
  Hand,
  Lock,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'

// Each step points the agent's cursor at one target on the mock page (in %).
const steps = [
  { label: 'Open the cart', target: 'cart', x: 82, y: 14 },
  { label: 'Fill in the shipping address', target: 'address', x: 30, y: 42 },
  { label: 'Choose standard delivery', target: 'delivery', x: 30, y: 66 },
  {
    label: 'Pay $48.20 with Visa •• 4242',
    target: 'pay',
    x: 77,
    y: 84,
    ask: true,
  },
]

export default function BrowserSession() {
  const [step, setStep] = useState(0)
  const [mode, setMode] = useState('agent') // agent | paused | you | done | stopped
  const current = steps[Math.min(step, steps.length - 1)]
  const waiting = mode === 'agent' && current.ask

  useEffect(() => {
    if (mode !== 'agent' || current.ask) return
    const timer = setTimeout(() => setStep((s) => s + 1), 1700)
    return () => clearTimeout(timer)
  }, [mode, step, current.ask])

  function restart() {
    setStep(0)
    setMode('agent')
  }
  const status = {
    agent: waiting ? 'Waiting for you' : 'Agent is browsing',
    paused: 'Paused',
    you: 'You are in control',
    done: 'Order placed',
    stopped: 'Stopped before paying',
  }[mode]

  return (
    <div className="local-browser-session">
      <style>{styles}</style>
      <div className="surface">
        <header className="line bar">
          <span className={'pill ' + (waiting ? 'ask' : mode)}>
            <i />
            {status}
          </span>
          <span className="url line fill">
            <Lock size="0.9em" />
            shop.example.com/checkout
          </span>
          {mode === 'agent' || mode === 'paused' ? (
            <>
              <button
                type="button"
                className="ghost"
                aria-label={mode === 'paused' ? 'Resume agent' : 'Pause agent'}
                title={mode === 'paused' ? 'Resume' : 'Pause'}
                onClick={() => setMode(mode === 'paused' ? 'agent' : 'paused')}
              >
                {mode === 'paused' ? <Play size="1em" /> : <Pause size="1em" />}
              </button>
              <button
                type="button"
                className="ghost"
                onClick={() => setMode('you')}
              >
                <Hand size="1em" /> Take over
              </button>
            </>
          ) : mode === 'you' ? (
            <button
              type="button"
              className="cta"
              onClick={() => setMode('agent')}
            >
              Hand back
            </button>
          ) : (
            <button type="button" className="ghost" onClick={restart}>
              <RotateCcw size="1em" /> Replay
            </button>
          )}
        </header>

        <div className="body">
          <div
            className={'page' + (mode === 'you' ? ' yours' : '')}
            aria-hidden="true"
          >
            <div className="row head">
              <b>Northwind Supply</b>
              <span className={'box' + hot('cart')}>Cart · 3</span>
            </div>
            <div className={'box field' + hot('address')}>
              <small>Ship to</small>
              {step >= 1 ? 'Mira Park, 14 Rua Augusta, Lisbon' : ''}
              {step === 1 && mode === 'agent' && <span className="caret" />}
            </div>
            <div className={'box field' + hot('delivery')}>
              <small>Delivery</small>
              {step >= 2 ? 'Standard · Thu 14 Jan' : ''}
            </div>
            <div className="row foot">
              <span>Total $48.20</span>
              <span className={'box buy' + hot('pay')}>Pay now</span>
            </div>
            {mode !== 'you' && mode !== 'done' && mode !== 'stopped' && (
              <span
                className="cursor"
                style={{ left: current.x + '%', top: current.y + '%' }}
              >
                <MousePointer2 size="1.2em" fill="currentColor" />
                <span>Agent</span>
              </span>
            )}
          </div>

          <ol className="steps">
            {steps.map((s, i) => {
              const done = i < step || mode === 'done'
              const active = i === step && !done
              return (
                <li
                  key={s.label}
                  className={done ? 'done' : active ? 'active' : ''}
                  aria-current={active ? 'step' : undefined}
                >
                  <span className="dot">
                    {done ? <Check size="0.8em" /> : i + 1}
                  </span>
                  {s.label}
                </li>
              )
            })}
          </ol>
        </div>

        {waiting && (
          <div
            className="ask-box line enter"
            role="alertdialog"
            aria-label="Approve payment"
          >
            <CreditCard size="1.3em" />
            <div className="fill">
              <b>Pay $48.20 to Northwind Supply?</b>
              <small>
                Visa •• 4242 · the agent stops here until you answer
              </small>
            </div>
            <button
              type="button"
              className="ghost"
              onClick={() => setMode('stopped')}
            >
              Stop
            </button>
            <button
              type="button"
              className="cta"
              onClick={() => {
                setStep(steps.length)
                setMode('done')
              }}
            >
              Approve
            </button>
          </div>
        )}
        {mode === 'you' && (
          <p className="note line enter">
            <Globe size="1em" /> The agent is watching, not acting. Hand back
            when you are done.
          </p>
        )}
      </div>
    </div>
  )

  function hot(target) {
    return mode !== 'you' && mode !== 'done' && current.target === target
      ? ' hot'
      : ''
  }
}

const styles = /* css */ `.local-browser-session {
  width: 100%;
  max-width: 640px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.45 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.015em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #333338;
  --shade: #2a2a2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --pink: #f472b6;
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  --move: cubic-bezier(0.77, 0, 0.175, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #19191b;
    border: 1px solid #29292d;
    border-radius: 1em;
    padding: 0.9em;
    display: grid;
    gap: 0.8em;
  }
  p {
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
    white-space: nowrap;
    transition:
      background-color 0.15s ease,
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
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .ghost {
    padding: 0.45em 0.65em;
    color: #c9c9ce;
  }
  .cta {
    padding: 0.45em 0.85em;
    background: #f2f2f3;
    color: #151518;
    font-weight: 600;
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover {
      background: #ffffff0f;
      color: white;
    }
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
    padding: 0.25em 0.65em;
    border-radius: 99px;
    font-size: 0.86em;
    white-space: nowrap;
    background: #57b3ff1a;
    color: var(--blue);
  }
  .pill i {
    width: 0.5em;
    height: 0.5em;
    border-radius: 50%;
    background: currentColor;
  }
  .pill.agent i {
    animation: browser-session-pulse 1.6s ease-in-out infinite;
  }
  .pill.ask {
    background: #f472b61f;
    color: var(--pink);
  }
  .pill.you {
    background: #ffb3471f;
    color: var(--orange);
  }
  .pill.done {
    background: #64d9911f;
    color: var(--green);
  }
  .pill.paused,
  .pill.stopped {
    background: var(--shade);
    color: var(--gray);
  }
  .url {
    padding: 0.35em 0.7em;
    border-radius: 0.5em;
    background: #111113;
    color: var(--gray);
    font-size: 0.88em;
    overflow: hidden;
    white-space: nowrap;
  }
  .body {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
    gap: 0.8em;
  }
  .page {
    position: relative;
    display: grid;
    gap: 0.6em;
    padding: 0.9em;
    border-radius: 0.7em;
    background: #f4f4f6;
    color: #1b1b1f;
    border: 2px solid transparent;
    transition: border-color 0.2s ease;
  }
  .page.yours {
    border-color: var(--orange);
  }
  .page .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.6em;
  }
  .page small {
    display: block;
    color: #6b6b73;
  }
  .page .box {
    border: 1px solid #d9d9de;
    background: white;
    border-radius: 0.45em;
    padding: 0.35em 0.6em;
    transition:
      box-shadow 0.2s ease,
      border-color 0.2s ease;
  }
  .page .field {
    min-height: 3.1em;
  }
  .page .buy {
    background: #1b1b1f;
    color: white;
    border-color: #1b1b1f;
  }
  .page .hot {
    border-color: var(--blue);
    box-shadow: 0 0 0 3px #57b3ff55;
  }
  .caret {
    display: inline-block;
    width: 1px;
    height: 1em;
    margin-left: 1px;
    vertical-align: -0.15em;
    background: #1b1b1f;
    animation: browser-session-blink 1s steps(2) infinite;
  }
  .cursor {
    position: absolute;
    display: flex;
    align-items: flex-start;
    color: var(--blue);
    pointer-events: none;
    transition:
      left 0.7s var(--move),
      top 0.7s var(--move);
  }
  .cursor span {
    margin: 1.1em 0 0 -0.2em;
    padding: 0.1em 0.45em;
    border-radius: 0.35em;
    background: var(--blue);
    color: #08131f;
    font-size: 0.75em;
    font-weight: 600;
  }
  .steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    align-content: start;
    gap: 0.35em;
  }
  .steps li {
    display: flex;
    align-items: center;
    gap: 0.55em;
    padding: 0.4em 0.5em;
    border-radius: 0.5em;
    color: var(--gray);
    font-size: 0.92em;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }
  .steps .active {
    background: #ffffff0d;
    color: white;
  }
  .steps .done {
    color: #c9c9ce;
  }
  .dot {
    display: grid;
    place-items: center;
    flex: none;
    width: 1.5em;
    height: 1.5em;
    border-radius: 50%;
    background: var(--shade);
    font-size: 0.8em;
  }
  .done .dot {
    background: var(--green);
    color: #0f2a1a;
  }
  .active .dot {
    background: var(--blue);
    color: #08131f;
  }
  .ask-box {
    padding: 0.75em 0.85em;
    border-radius: 0.75em;
    border: 1px solid #f472b666;
    background: #f472b60d;
    color: var(--pink);
  }
  .ask-box b {
    display: block;
    color: #ececef;
  }
  .note {
    color: var(--orange);
    font-size: 0.9em;
  }
  .enter {
    animation: browser-session-in 0.24s var(--out) both;
  }
  @keyframes browser-session-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @keyframes browser-session-pulse {
    50% {
      opacity: 0.35;
    }
  }
  @keyframes browser-session-blink {
    to {
      opacity: 0;
    }
  }
  @container (max-width: 520px) {
    .body {
      grid-template-columns: minmax(0, 1fr);
    }
    .url {
      display: none;
    }
    .ask-box {
      flex-wrap: wrap;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .cursor {
      transition: none;
    }
    .pill.agent i,
    .caret {
      animation: none;
    }
    .enter {
      animation-name: browser-session-fade;
    }
    button:active {
      transform: none;
    }
    @keyframes browser-session-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`
