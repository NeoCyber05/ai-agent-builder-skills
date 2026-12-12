'use client'
import React, { useRef, useState } from 'react'
import {
  Check,
  CornerDownLeft,
  RotateCcw,
  SquareTerminal,
  X,
} from 'lucide-react'

const command = 'rm -rf .cache/build && npm test'
const choices = [
  { id: 'once', label: 'Yes' },
  {
    id: 'always',
    label: (
      <>
        Yes, and don’t ask again for <code>rm -rf .cache/*</code> in this
        project
      </>
    ),
  },
  { id: 'deny', label: 'No, and tell the agent what to do instead' },
]

export default function ToolConfirm() {
  const [active, setActive] = useState(0)
  const [decision, decide] = useState(null)
  const [note, setNote] = useState('')
  const [asking, setAsking] = useState(false)
  const rows = useRef([])
  const noteField = useRef(null)

  function move(index) {
    const next = (index + choices.length) % choices.length
    setActive(next)
    rows.current[next]?.focus()
  }
  function choose(index) {
    setActive(index)
    if (choices[index].id === 'deny') {
      setAsking(true)
      requestAnimationFrame(() => noteField.current?.focus())
    } else decide({ choice: choices[index].id })
  }
  function onKeyDown(e) {
    if (e.target === noteField.current) return
    if (e.key === 'ArrowDown') move(active + 1)
    else if (e.key === 'ArrowUp') move(active - 1)
    else if (/^[1-3]$/.test(e.key)) choose(Number(e.key) - 1)
    else if (e.key === 'Escape') choose(2)
    else return
    e.preventDefault()
  }
  function reset() {
    decide(null)
    setNote('')
    setAsking(false)
    setActive(0)
  }

  return (
    <div className="local-tool-confirm">
      <style>{styles}</style>
      <div className="surface">
        <p className="say">
          <i className="dot" />
          The build cache is stale. I’ll clear it and rerun the test suite.
        </p>

        {decision ? (
          <div className="enter">
            <div className="ran line" role="status">
              {decision.choice === 'deny' ? (
                <X className="bad" size="1.1em" />
              ) : (
                <Check className="good" size="1.1em" />
              )}
              <span className="fill">
                {decision.choice === 'deny' ? 'Declined ' : 'Ran '}
                <code>{command}</code>
                <small>
                  {decision.choice === 'always'
                    ? ' · always allowed in this project'
                    : decision.choice === 'once'
                      ? ' · allowed once'
                      : decision.note
                        ? ` · “${decision.note}”`
                        : ''}
                </small>
              </span>
              <button type="button" className="ghost" onClick={reset}>
                <RotateCcw size="1em" /> Ask again
              </button>
            </div>
            <p className="say">
              <i className="dot" />
              {decision.choice === 'deny'
                ? decision.note
                  ? 'Understood. I’ll follow that and check with you before deleting anything.'
                  : 'Okay, I won’t run it. What should I do instead?'
                : '48 tests passed in 6.2 s. The flaky checkout test is gone.'}
            </p>
          </div>
        ) : (
          <section
            className="box enter"
            aria-labelledby="tool-confirm-title"
            onKeyDown={onKeyDown}
          >
            <header className="line">
              <SquareTerminal size="1.15em" />
              <b id="tool-confirm-title" className="fill">
                Run command
              </b>
              <span className="chip warn">Deletes files</span>
            </header>
            <pre className="cmd">
              <span className="fade">$ </span>
              {command}
            </pre>
            <small>in ~/shop-api · Bash · 30 s timeout</small>
            <p className="ask">Do you want to run this command?</p>
            <div role="group" aria-label="Your answer" className="choices">
              {choices.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  ref={(el) => (rows.current[i] = el)}
                  className="choice"
                  aria-current={active === i ? 'true' : undefined}
                  tabIndex={active === i ? 0 : -1}
                  onFocus={() => setActive(i)}
                  onClick={() => choose(i)}
                >
                  <span className="caret" aria-hidden="true">
                    ›
                  </span>
                  <kbd>{i + 1}</kbd>
                  <span className="fill">{c.label}</span>
                  {c.id === 'deny' && <kbd>Esc</kbd>}
                </button>
              ))}
            </div>
            {asking && (
              <form
                className="note line enter"
                onSubmit={(e) => {
                  e.preventDefault()
                  decide({ choice: 'deny', note: note.trim() })
                }}
              >
                <input
                  ref={noteField}
                  aria-label="Tell the agent what to do instead"
                  placeholder="e.g. Only clear .cache/build/tmp"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      e.stopPropagation()
                      setAsking(false)
                      move(2)
                    }
                  }}
                />
                <button type="submit" className="cta">
                  Send <CornerDownLeft size="0.95em" />
                </button>
              </form>
            )}
            <small className="hint">↑ ↓ to move · Enter or 1–3 to answer</small>
          </section>
        )}
      </div>
    </div>
  )
}

const styles = /* css */ `.local-tool-confirm {
  width: 100%;
  max-width: 600px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.45 "Inter Variable",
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
  --green: light-dark(#16884a, #64d991);
  --orange: light-dark(#b35f00, #ffb347);
  --red: light-dark(#cf2f3c, #f37077);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: light-dark(#ffffff, #19191b);
    border: 1px solid light-dark(#e2e2e6, #29292d);
    border-radius: 1em;
    padding: 1.1em;
    display: grid;
    gap: 0.9em;
    overflow-wrap: anywhere;
  }
  p {
    margin: 0;
  }
  button,
  input {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: 0;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button {
    cursor: pointer;
    border-radius: 0.5em;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active {
    transform: scale(0.97);
  }
  .choice:active {
    transform: scale(0.985);
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  svg {
    flex-shrink: 0;
  }
  b {
    font-weight: 620;
  }
  small,
  .fade {
    color: var(--gray);
  }
  small {
    font-size: 0.86em;
  }
  code,
  kbd,
  .cmd {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: 0.86em;
  }
  code,
  kbd {
    padding: 0.1em 0.4em;
    border-radius: 0.35em;
    background: var(--shade);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .say {
    display: flex;
    gap: 0.65em;
    color: light-dark(#3f3f46, #d6d6da);
  }
  .dot {
    flex: none;
    width: 0.5em;
    height: 0.5em;
    margin-top: 0.45em;
    border-radius: 50%;
    background: var(--gray);
  }
  .box {
    border: 1px solid color-mix(in srgb, var(--orange) 45%, var(--line));
    border-radius: 0.85em;
    padding: 0.95em;
    display: grid;
    gap: 0.55em;
    background: color-mix(in srgb, var(--orange) 4%, light-dark(#f6f6f7, #1d1d20));
  }
  .chip {
    font-size: 0.8em;
    padding: 0.2em 0.55em;
    border-radius: 0.4em;
  }
  .warn {
    color: var(--orange);
    background: #ffb3471a;
  }
  .good {
    color: var(--green);
  }
  .bad {
    color: var(--red);
  }
  .cmd {
    margin: 0.1em 0 0;
    padding: 0.7em 0.8em;
    border-radius: 0.55em;
    background: light-dark(#f1f1f3, #111113);
    border: 1px solid var(--line);
    white-space: pre-wrap;
    font-size: 0.92em;
  }
  .ask {
    margin-top: 0.35em;
    font-weight: 600;
  }
  .choices {
    display: grid;
    gap: 0.15em;
  }
  .choice {
    display: flex;
    align-items: center;
    gap: 0.6em;
    padding: 0.5em 0.6em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  .choice .caret {
    width: 0.6em;
    color: var(--blue);
    opacity: 0;
    transition: opacity 0.15s ease;
  }
  .choice[aria-current="true"] {
    background: light-dark(#0000000a, #ffffff0f);
    color: light-dark(#18181b, white);
  }
  .choice[aria-current="true"] .caret {
    opacity: 1;
  }
  @media (hover: hover) and (pointer: fine) {
    .choice:hover,
    .ghost:hover {
      background: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .note input {
    flex: 1;
    background: var(--shade);
    padding: 0.55em 0.75em;
    border-radius: 0.5em;
  }
  .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
    font-weight: 600;
    padding: 0.55em 0.85em;
  }
  .ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.35em 0.6em;
    color: var(--gray);
    font-size: 0.88em;
  }
  .ran {
    padding: 0.6em 0.75em;
    border: 1px solid var(--line);
    border-radius: 0.7em;
    background: light-dark(#f6f6f7, #1d1d20);
    margin-bottom: 0.9em;
  }
  .hint {
    padding-left: 0.6em;
  }
  .enter {
    animation: tool-confirm-in 0.24s var(--out) both;
  }
  @keyframes tool-confirm-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @container (max-width: 440px) {
    .surface {
      font-size: min(15px, 3.6cqw);
      padding: 0.85em;
    }
    .hint {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter {
      animation-name: tool-confirm-fade;
    }
    button:active,
    .choice:active {
      transform: none;
    }
    @keyframes tool-confirm-fade {
      from {
        opacity: 0;
      }
    }
  }
}
`
