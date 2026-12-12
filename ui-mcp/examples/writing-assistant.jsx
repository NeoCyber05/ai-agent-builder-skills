'use client'
import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  Check,
  Copy,
  FileText,
  Mic,
  PenLine,
  Reply,
  RotateCcw,
  Scissors,
  SpellCheck,
  Smile,
} from 'lucide-react'

const ideas = [
  { icon: Scissors, label: 'Tighten the intro' },
  { icon: Smile, label: 'Make it friendlier' },
  { icon: SpellCheck, label: 'Fix grammar and tone' },
  { icon: Reply, label: 'Draft a reply to Mira' },
]
const replies = {
  'Tighten the intro':
    'Hi team, our new dashboard goes live on Monday. It shows every run, its cost and what still needs your review, in one place.',
  'Make it friendlier':
    'Hi all! Big news: the new dashboard lands on Monday. You can finally see every run and what is waiting on you, all on one screen.',
  'Fix grammar and tone':
    'Hello team, the new dashboard will launch on Monday. It brings runs, costs and pending reviews together on a single page.',
  'Draft a reply to Mira':
    'Thanks Mira, Monday works for us. I will share the walkthrough on Friday so the team can try it before launch.',
}
const spoken = 'Write a short note thanking the beta testers'
const still = () =>
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Writing() {
  const [draft, setDraft] = useState('')
  const [ask, setAsk] = useState('')
  const [reply, setReply] = useState('')
  const [shown, setShown] = useState(0)
  const [listening, setListening] = useState(false)
  const [state, setState] = useState(null)
  const [round, setRound] = useState(0)
  const timer = useRef(null)

  // Words appear a few at a time; reduced motion shows the reply at once.
  useEffect(() => {
    if (!reply) return
    const words = reply.split(' ').length
    if (still()) return setShown(words)
    setShown(0)
    const id = setInterval(
      () =>
        setShown((n) => {
          if (n + 1 >= words) clearInterval(id)
          return n + 1
        }),
      45,
    )
    return () => clearInterval(id)
  }, [reply, round])
  useEffect(() => () => clearInterval(timer.current), [])

  function send(text) {
    const value = text.trim()
    if (!value) return
    setAsk(value)
    setReply(
      replies[value] ??
        'Thank you for testing the beta so closely. Your notes shaped the approval flow and the new run history. We could not have shipped it without you.',
    )
    setDraft('')
    setState(null)
  }
  function dictate() {
    clearInterval(timer.current)
    if (listening) return setListening(false)
    setListening(true)
    let n = 0
    timer.current = setInterval(() => {
      n += 1
      setDraft(spoken.split(' ').slice(0, n).join(' '))
      if (n >= spoken.split(' ').length) {
        clearInterval(timer.current)
        setListening(false)
      }
    }, 160)
  }
  const streaming = reply && shown < reply.split(' ').length

  return (
    <div className="local-writing">
      <style>{styles}</style>
      <section className="surface">
        <header>
          <span className="logo">
            <PenLine size={15} />
          </span>
          <span>
            <b>Quill</b>
            <small>Writing assistant</small>
          </span>
          <span className="doc">
            <FileText size={13} /> Launch email
          </span>
        </header>

        <div className="body" aria-live="polite">
          {ask ? (
            <>
              <p className="ask">{ask}</p>
              <div className="reply">
                <p>
                  {reply.split(' ').slice(0, shown).join(' ')}
                  {streaming && <i className="caret" />}
                </p>
                {!streaming && (
                  <div className="tools">
                    <button
                      className="insert"
                      onClick={() => setState('inserted')}
                    >
                      <Check size={14} />
                      {state === 'inserted' ? 'Inserted' : 'Insert'}
                    </button>
                    <button
                      title="Try again"
                      onClick={() => setRound(round + 1)}
                    >
                      <RotateCcw size={14} />
                    </button>
                    <button
                      title={state === 'copied' ? 'Copied' : 'Copy'}
                      onClick={async () => {
                        await navigator.clipboard?.writeText(reply.trim())
                        setState('copied')
                      }}
                    >
                      {state === 'copied' ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                    <button className="back" onClick={() => setAsk('')}>
                      New request
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="hello">What should we work on?</p>
              <div className="ideas">
                {ideas.map(({ icon: Icon, label }) => (
                  <button key={label} onClick={() => send(label)}>
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <form
          className={listening ? 'listening' : ''}
          onSubmit={(e) => {
            e.preventDefault()
            send(draft)
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={listening ? 'Listening…' : 'Ask Quill to write…'}
            aria-label="Message"
          />
          <button
            type="button"
            className="mic"
            aria-pressed={listening}
            title={listening ? 'Stop dictation' : 'Dictate'}
            onClick={dictate}
          >
            <Mic size={15} />
          </button>
          <button className="send" title="Send" disabled={!draft.trim()}>
            <ArrowUp size={15} />
          </button>
        </form>
      </section>
    </div>
  )
}

const styles = /* css */ `.local-writing {
  width: 100%;
  max-width: 380px;
  margin: auto;
  font:
    400 14px/1.5 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.01em;
  color: light-dark(#18181b, #ececef);
  text-align: left;
  --line: light-dark(#e2e2e6, #2f2f34);
  --gray: light-dark(#6b6b73, #9d9da5);
  --accent: light-dark(#0e8f79, #5fc9b5);
  --out: cubic-bezier(0.23, 1, 0.32, 1);
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    position: relative;
    display: grid;
    border: 1px solid light-dark(#ececef, #2b2b30);
    border-radius: 16px;
    overflow: hidden;
    background:
      radial-gradient(120% 60% at 50% 120%, #5fc9b51f, transparent 70%),
      light-dark(#ffffff, #18181a);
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
  }
  button {
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active:not(:disabled) {
    transform: scale(0.97);
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }
  header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-bottom: 1px solid var(--line);
  }
  header b,
  header small {
    display: block;
  }
  header b {
    font-size: 14px;
    font-weight: 600;
  }
  header small {
    font-size: 12px;
    color: var(--gray);
  }
  .logo {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    color: light-dark(#ffffff, #0d1f1c);
    background: var(--accent);
  }
  .doc {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 8px;
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 12px;
    color: var(--gray);
  }
  .body {
    min-height: 236px;
    padding: 18px 14px 12px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 12px;
  }
  .hello {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .ideas {
    display: grid;
    gap: 4px;
  }
  .ideas button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 9px;
    text-align: left;
    color: light-dark(#3f3f46, #d4d4d9);
  }
  .ideas svg {
    color: var(--accent);
  }
  .ask {
    align-self: flex-end;
    max-width: 85%;
    padding: 7px 11px;
    border-radius: 12px 12px 4px 12px;
    background: light-dark(#efeff1, #2a2a2f);
  }
  .reply {
    display: grid;
    gap: 10px;
    padding: 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: light-dark(#f6f6f7, #1e1e21);
  }
  .caret {
    display: inline-block;
    width: 2px;
    height: 1em;
    margin-left: 2px;
    vertical-align: -2px;
    background: var(--accent);
    animation: blink 1s steps(2) infinite;
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 2px;
    color: var(--gray);
  }
  .tools button {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 8px;
    border-radius: 7px;
    font-size: 13px;
  }
  .tools .insert {
    color: light-dark(#ffffff, #0d1f1c);
    background: var(--accent);
    font-weight: 500;
  }
  .tools .back {
    margin-left: auto;
  }
  form {
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0 10px 10px;
    padding: 5px 5px 5px 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: light-dark(#f1f1f3, #121214);
    transition: border-color 0.2s ease;
  }
  form.listening {
    border-color: #5fc9b580;
  }
  input {
    flex: 1;
    height: 30px;
  }
  input:focus-visible {
    outline: 0;
  }
  form:focus-within {
    border-color: light-dark(#c9c9cf, #45454c);
  }
  .mic,
  .send {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    color: var(--gray);
  }
  .mic[aria-pressed='true'] {
    color: var(--accent);
    background: #5fc9b51f;
  }
  .send {
    color: light-dark(#ffffff, #0d1f1c);
    background: light-dark(#18181b, #ececef);
  }
  .send:disabled {
    cursor: default;
    color: light-dark(#a1a1aa, #6a6a72);
    background: light-dark(#ececef, #26262a);
  }
  @keyframes blink {
    to {
      opacity: 0;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .ideas button:hover,
    .tools button:not(.insert):hover,
    .mic:hover {
      background: light-dark(#0000000a, #ffffff0d);
      color: light-dark(#18181b, #ececef);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .caret {
      animation: none;
    }
  }
}`
