System.register([],(function(e,n){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
    '\\n' +
    points.map(([k, v]) => '- ' + k + ': ' + v).join('\\n')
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

const styles = /* css */ \`.local-ai-answer {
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
}\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useRef, useState } from 'react'
import {
  Plus,
  Hand,
  ChevronDown,
  Mic,
  ArrowUp,
  FolderOpen,
  X,
  Check,
} from 'lucide-react'
import logos from '@iconify-json/logos/icons.json'

const apps = {
  Gmail: 'google-gmail-2020',
  Slack: 'slack-icon',
  ClickUp: 'clickup-icon',
}
function Logo({ name }) {
  const icon = logos.icons[apps[name]]
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    (icon.width || logos.width) +
    ' ' +
    (icon.height || logos.height) +
    '">' +
    icon.body +
    '</svg>'
  return (
    <img
      alt={name}
      width="16"
      height="16"
      src={'data:image/svg+xml,' + encodeURIComponent(svg)}
    />
  )
}

export default function ChatComposer({ onSend }) {
  const [message, draft] = useState(''),
    [model, select] = useState('Auto'),
    [approval, toggle] = useState(false)
  const [menu, open] = useState(''),
    [note, notify] = useState(''),
    [files, attach] = useState([]),
    [folder, choose] = useState(''),
    [connected, connect] = useState([])
  const file = useRef(),
    dir = useRef()
  function submit(e) {
    e.preventDefault()
    if (!message.trim()) return
    onSend?.({ message, model, approval, files, folder, connected })
    notify(
      onSend
        ? 'Sent'
        : (approval ? 'Approval requested' : 'Local preview') + ' · ' + message,
    )
    draft('')
    attach([])
    open('')
  }
  function panel(name, options, current, action) {
    return (
      menu === name && (
        <div className="ac-menu">
          {options.map((opt) => (
            <button key={opt} type="button" onClick={() => action(opt)}>
              {apps[opt] && <Logo name={opt} />}
              {opt}
              {current.includes(opt) && <Check size={14} />}
            </button>
          ))}
          <button type="button" onClick={() => open('')}>
            <X size={14} /> Close
          </button>
        </div>
      )
    )
  }
  const show = (name) => open(menu === name ? '' : name)
  return (
    <form
      className="ac-box"
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === 'Escape') open('')
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) open('')
      }}
    >
      <style>{\`
 .ac-box{width:100%;max-width:640px;background:light-dark(#f6f6f7,#161618);color:light-dark(#626268,#99999c);border:1px solid light-dark(#dedee0,#39393c);box-shadow:0 2px 3px #0002;border-radius:20px;container-type:inline-size;font:500 15px/1.4 'Inter Variable',sans-serif}
 .ac-box button{display:inline-flex;align-items:center;gap:7px;background:none;color:inherit;font:inherit;cursor:pointer;border:none;border-radius:9px;padding:6px;white-space:nowrap}
 .ac-box button:is(:hover,[aria-pressed=true]){background:#8882;color:light-dark(#151518,#fafafa)}
 .ac-write{padding:15px 11px 10px;background:light-dark(white,#1d1d1f);border-radius:19px;box-shadow:0 1px 1px #0002}
 .ac-write textarea{box-sizing:border-box;display:block;background:none;color:light-dark(#19191b,#eee);font:inherit;resize:none;outline:none;border:0;width:100%;height:61px;padding:2px 5px}
 .ac-box:focus-within{border-color:#888}
 .ac-row,.ac-bottom{display:flex;align-items:center;gap:5px}
 .ac-bottom{font-size:14px;padding:4px 10px;justify-content:space-between}
 .ac-box .ac-send,.ac-box .ac-model{color:light-dark(#222,#eee)}
 .ac-box .ac-send{background:light-dark(#222,#fafafa);color:light-dark(#fff,#222)}
 .ac-box .ac-send:disabled{background:#8883;color:#888;cursor:default}
 .ac-box .ac-note{max-width:100%;display:flex;white-space:normal;word-break:break-word;text-align:left;font-size:13px}
 .ac-place{position:relative;display:flex}
 .ac-menu{min-width:135px;display:grid;position:absolute;bottom:100%;right:0;padding:6px;background:light-dark(#fff,#242426);border:1px solid #8884;box-shadow:0 6px 20px #0003;border-radius:13px;z-index:4;font-size:14px}
 @container(max-width:460px){.ac-box .ac-long{display:none}.ac-box .ac-row{gap:0}.ac-box .ac-bottom{padding:4px}.ac-box .ac-model{gap:2px;font-size:13px}}
 \`}</style>
      <input
        hidden
        type="file"
        multiple
        ref={file}
        onChange={(e) => {
          attach(Array.from(e.target.files))
          e.target.value = ''
        }}
      />
      <input
        hidden
        type="file"
        webkitdirectory=""
        ref={dir}
        onChange={(e) => {
          choose(e.target.files[0]?.webkitRelativePath.split('/')[0] || '')
          e.target.value = ''
        }}
      />
      <div className="ac-write">
        {note && (
          <button type="button" className="ac-note" onClick={() => notify('')}>
            {note}
            <X size={14} />
          </button>
        )}
        {files.length > 0 && (
          <button type="button" className="ac-note" onClick={() => attach([])}>
            {files.map((f) => f.name).join(', ')}
            <X size={14} />
          </button>
        )}
        <textarea
          placeholder="Start by typing..."
          aria-label="Message"
          value={message}
          onChange={(e) => draft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing)
              submit(e)
          }}
        />
        <div className="ac-row">
          <button
            type="button"
            title="Attach files"
            onClick={() => file.current.click()}
          >
            <Plus size={19} />
          </button>
          <button
            type="button"
            title="Request approval"
            aria-pressed={approval}
            onClick={() => toggle(!approval)}
          >
            <Hand size={18} />
            <span className="ac-long">Request approval</span>
          </button>
          <div className="ac-place" style={{ marginLeft: 'auto' }}>
            <button
              className="ac-model"
              type="button"
              onClick={() => show('models')}
            >
              {model}
              <ChevronDown size={15} />
            </button>
            {panel('models', ['Auto', 'Fast', 'Reasoning'], [model], (opt) => {
              select(opt)
              open('')
            })}
          </div>
          <button
            type="button"
            title="Voice input"
            onClick={() =>
              notify('Voice input needs a speech provider in your app.')
            }
          >
            <Mic size={19} />
          </button>
          <button className="ac-send" disabled={!message.trim()} title="Send">
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
      <div className="ac-bottom">
        <button
          type="button"
          title={folder || 'Work in a folder'}
          onClick={() => (folder ? choose('') : dir.current.click())}
        >
          <FolderOpen size={18} fill="#31bdff" color="#31bdff" />
          <span className="ac-long">
            {folder ? folder.slice(0, 16) + ' ×' : 'Work in a folder'}
          </span>
        </button>
        <div className="ac-place">
          <button
            type="button"
            title="Connect apps"
            onClick={() => show('apps')}
          >
            <span className="ac-long">
              {connected.length
                ? connected.length + ' selected'
                : 'Connect apps'}
            </span>
            {Object.keys(apps).map((a) => (
              <Logo key={a} name={a} />
            ))}
          </button>
          {panel('apps', Object.keys(apps), connected, (a) =>
            connect(
              connected.includes(a)
                ? connected.filter((x) => x !== a)
                : [...connected, a],
            ),
          )}
        </div>
      </div>
    </form>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useRef, useState } from 'react'
import { Lock, Pencil, Plane, X } from 'lucide-react'

const seats = ['Window', 'Aisle', 'No preference']
const empty = { date: '', seat: 'No preference', budget: '' }

function check(values) {
  const errors = {}
  if (!values.date) errors.date = 'Pick a departure date.'
  else if (values.date < '2027-01-10')
    errors.date = 'The trip starts on 10 Jan 2027 or later.'
  if (values.budget !== '' && !(Number(values.budget) >= 1))
    errors.budget = 'Enter an amount of at least $1, or leave it empty.'
  return errors
}
const pretty = (date) =>
  new Date(date + 'T12:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export default function InputRequest() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [answer, setAnswer] = useState(null)
  const fields = { date: useRef(null), budget: useRef(null) }
  const set = (key, value) => {
    setValues({ ...values, [key]: value })
    if (errors[key]) setErrors({ ...errors, [key]: undefined })
  }

  function submit(e) {
    e.preventDefault()
    const found = check(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return fields[first].current?.focus()
    const content = { date: values.date, seat: values.seat }
    if (values.budget) content.budget = Number(values.budget)
    setAnswer({ action: 'accept', content })
  }

  if (answer)
    return (
      <div className="local-input-request">
        <style>{styles}</style>
        <div className="surface enter" role="status">
          <div className="line">
            <span className={'mark ' + answer.action}>
              {answer.action === 'accept' ? '✓' : '–'}
            </span>
            <b className="fill">
              {answer.action === 'accept'
                ? 'Sent to Travel agent'
                : answer.action === 'decline'
                  ? 'You declined. The agent continues without these details.'
                  : 'Dismissed. The agent will ask again when it needs them.'}
            </b>
            <button
              type="button"
              className="ghost"
              onClick={() => setAnswer(null)}
            >
              <Pencil size="0.95em" /> Edit
            </button>
          </div>
          {answer.content && (
            <div className="chips">
              <span>{pretty(answer.content.date)}</span>
              <span>{answer.content.seat}</span>
              {answer.content.budget && (
                <span>Up to \${answer.content.budget}</span>
              )}
            </div>
          )}
          <code className="wire">{JSON.stringify(answer)}</code>
        </div>
      </div>
    )

  return (
    <div className="local-input-request">
      <style>{styles}</style>
      <form
        className="surface enter"
        noValidate
        onSubmit={submit}
        aria-labelledby="input-request-title"
        aria-describedby="input-request-why"
      >
        <header className="line top">
          <span className="avatar">
            <Plane size="1.05em" />
          </span>
          <div className="fill">
            <b id="input-request-title">Travel agent needs 3 details</b>
            <p id="input-request-why" className="fade">
              To book your Tokyo flight I need a few things that aren’t in your
              profile.
            </p>
          </div>
          <button
            type="button"
            className="icon"
            aria-label="Dismiss request"
            title="Dismiss"
            onClick={() => setAnswer({ action: 'cancel' })}
          >
            <X size="1.1em" />
          </button>
        </header>

        <label className="field">
          <span>
            Departure date <em>Required</em>
          </span>
          <input
            ref={fields.date}
            type="date"
            min="2027-01-10"
            value={values.date}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'input-request-date' : undefined}
            onChange={(e) => set('date', e.target.value)}
          />
          {errors.date && (
            <small id="input-request-date" className="error">
              {errors.date}
            </small>
          )}
        </label>

        <fieldset className="field">
          <legend>Seat</legend>
          <div className="segments">
            {seats.map((seat) => (
              <label key={seat}>
                <input
                  type="radio"
                  name="input-request-seat"
                  value={seat}
                  checked={values.seat === seat}
                  onChange={() => set('seat', seat)}
                />
                <span>{seat}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="field">
          <span>
            Budget cap <em>Optional</em>
          </span>
          <div className="money">
            <span aria-hidden="true">$</span>
            <input
              ref={fields.budget}
              inputMode="numeric"
              placeholder="No limit"
              value={values.budget}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={
                errors.budget ? 'input-request-budget' : undefined
              }
              onChange={(e) => set('budget', e.target.value.replace(/\\D/g, ''))}
            />
          </div>
          {errors.budget && (
            <small id="input-request-budget" className="error">
              {errors.budget}
            </small>
          )}
        </label>

        <footer className="line foot">
          <small className="fill line">
            <Lock size="1em" /> Only Travel agent sees this. Not saved.
          </small>
          <button
            type="button"
            className="ghost"
            onClick={() => setAnswer({ action: 'decline' })}
          >
            Decline
          </button>
          <button type="submit" className="cta">
            Submit
          </button>
        </footer>
      </form>
    </div>
  )
}

const styles = /* css */ \`.local-input-request {
  width: 100%;
  max-width: 500px;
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
    gap: 1em;
    margin: 0;
  }
  p {
    margin: 0.15em 0 0;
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
    border-radius: 0.5em;
    transition:
      background-color 0.15s ease,
      color 0.15s ease,
      transform 0.12s var(--out);
  }
  button:active {
    transform: scale(0.97);
  }
  :focus-visible {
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
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .top {
    align-items: flex-start;
  }
  .fill {
    flex: 1;
  }
  .avatar {
    display: grid;
    place-items: center;
    width: 2.2em;
    height: 2.2em;
    border-radius: 0.65em;
    color: var(--blue);
    background: #57b3ff1a;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 2em;
    height: 2em;
    color: var(--gray);
  }
  .field {
    display: grid;
    gap: 0.4em;
    border: 0;
    padding: 0;
    margin: 0;
  }
  .field > span,
  legend {
    font-size: 0.9em;
    font-weight: 600;
    padding: 0;
    margin-bottom: 0.4em;
  }
  .field > span {
    margin: 0;
  }
  em {
    font-style: normal;
    font-weight: 500;
    color: var(--gray);
    margin-left: 0.4em;
  }
  input[type="date"],
  .money {
    background: var(--shade);
    border: 1px solid transparent;
    border-radius: 0.55em;
    padding: 0.55em 0.75em;
    transition: border-color 0.15s ease;
  }
  .money {
    display: flex;
    gap: 0.35em;
    color: var(--gray);
  }
  .money input {
    flex: 1;
    color: light-dark(#18181b, #ececef);
  }
  .money input:focus-visible {
    outline: none;
  }
  .money:focus-within {
    outline: 2px solid var(--blue);
    outline-offset: 1px;
  }
  .field:has([aria-invalid="true"]) :is(input[type="date"], .money) {
    border-color: var(--red);
  }
  .error {
    color: var(--red);
    animation: input-request-in 0.2s var(--out) both;
  }
  .segments {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.25em;
    padding: 0.25em;
    border-radius: 0.65em;
    background: var(--shade);
  }
  .segments label {
    position: relative;
  }
  .segments input {
    position: absolute;
    opacity: 0;
    inset: 0;
    cursor: pointer;
  }
  .segments span {
    display: block;
    text-align: center;
    padding: 0.4em 0.3em;
    border-radius: 0.45em;
    color: var(--gray);
    font-size: 0.92em;
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }
  .segments input:checked + span {
    background: light-dark(#dcdce0, #3a3a40);
    color: light-dark(#18181b, white);
  }
  .segments input:focus-visible + span {
    outline: 2px solid var(--blue);
  }
  .foot {
    border-top: 1px solid var(--line);
    padding-top: 0.9em;
    flex-wrap: wrap;
  }
  .cta {
    background: light-dark(#18181b, #f2f2f3);
    color: light-dark(#f1f1f3, #151518);
    font-weight: 600;
    padding: 0.55em 1em;
  }
  .ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.55em 0.8em;
    color: light-dark(#3f3f46, #c9c9ce);
  }
  @media (hover: hover) and (pointer: fine) {
    .ghost:hover,
    .icon:hover {
      background: light-dark(#0000000a, #ffffff0f);
      color: light-dark(#18181b, white);
    }
  }
  .mark {
    display: grid;
    place-items: center;
    width: 1.6em;
    height: 1.6em;
    border-radius: 50%;
    font-weight: 700;
    background: var(--shade);
    color: var(--gray);
  }
  .mark.accept {
    color: light-dark(#e3f6ea, #0f2a1a);
    background: var(--green);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4em;
  }
  .chips span {
    padding: 0.25em 0.6em;
    border-radius: 0.45em;
    background: var(--shade);
    font-size: 0.9em;
  }
  .wire {
    display: block;
    padding: 0.6em 0.75em;
    border-radius: 0.55em;
    background: light-dark(#f1f1f3, #111113);
    border: 1px solid var(--line);
    color: var(--gray);
    font: 0.8em/1.5 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    overflow-wrap: anywhere;
  }
  .enter {
    animation: input-request-in 0.24s var(--out) both;
  }
  @keyframes input-request-in {
    from {
      opacity: 0;
      transform: translateY(4px);
      filter: blur(2px);
    }
  }
  @container (max-width: 420px) {
    .surface {
      font-size: min(15px, 3.7cqw);
      padding: 0.85em;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter,
    .error {
      animation-name: input-request-fade;
    }
    button:active {
      transform: none;
    }
    @keyframes input-request-fade {
      from {
        opacity: 0;
      }
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useEffect, useId, useState } from 'react'
import { Check, ChevronDown, RotateCcw, X } from 'lucide-react'

const sources = [
  [
    'Slack',
    '#growth',
    'Signups fell 18% in the 48 hours after Tuesday’s release.',
  ],
  [
    'X',
    '@acme_status',
    'Several users say the Google sign-in button does nothing.',
  ],
  [
    'Notion',
    'Release 4.12',
    'The new sign-up form shipped on Tuesday at 16:00 UTC.',
  ],
  [
    'Wikipedia',
    'OAuth 2.0',
    'The redirect URI must match the one registered with the provider.',
  ],
  [
    'Maps',
    'Signups by region',
    'The drop is steepest in Germany, France and Spain.',
  ],
  [
    'Calendar',
    'Release calendar',
    'No other change went out between Monday and Thursday.',
  ],
  [
    'Mail',
    'Support inbox',
    '23 tickets mention the Google button since Tuesday.',
  ],
]
const steps = [
  'Reading 7 sources about the signup drop',
  'Comparing traffic before and after release 4.12',
  'Matching support tickets to the sign-in error',
  'Putting together a likely cause',
]

function Mark({ name }) {
  if (name === 'Slack')
    return (
      <svg className="ts-logo" viewBox="0 0 20 20">
        {['#36c5f0', '#2eb67d', '#ecb22e', '#e01e5a'].map((color, i) => (
          <g
            key={color}
            fill={color}
            transform={'rotate(' + 90 * i + ' 10 10)'}
          >
            <rect x="2" y="6" width="7.5" height="3.5" rx="1.75" />
            <path d="M9.5 5.5H7.75A1.75 1.75 0 1 1 9.5 3.75Z" />
          </g>
        ))}
      </svg>
    )
  if (name === 'X')
    return (
      <svg
        className="ts-logo"
        style={{ background: '#060606' }}
        viewBox="0 0 20 20"
      >
        <path
          fill="white"
          d="M4 4h3.9l3.2 4.4L15 4h1.3l-4.6 5.2L16.6 16h-4l-3.4-4.8L5 16H3.7l4.9-5.6zm2 1 7.1 10h1.5L7.4 5z"
        />
      </svg>
    )
  if (name === 'Notion')
    return (
      <svg className="ts-logo" viewBox="0 0 20 20">
        <path
          fill="none"
          stroke="black"
          strokeWidth="1.4"
          strokeLinejoin="round"
          d="M2.5 3.5 14 2.6 17.5 5v11.5L6 17.4l-3.5-3zm0 0L6 6l11.5-1M6 6v11.4"
        />
        <text
          x="7"
          y="15"
          fontFamily="Georgia,serif"
          fontWeight="bold"
          fontSize="11"
          fill="black"
        >
          N
        </text>
      </svg>
    )
  return (
    <span
      className="ts-logo"
      style={{
        color:
          { Maps: '#178356', Calendar: '#2563eb', Mail: '#d63535' }[name] ||
          '#131315',
      }}
    >
      {name === 'Calendar' ? '14' : name[0]}
    </span>
  )
}

export default function ThinkingState({ loop = true, onDone }) {
  const id = useId()
  const [elapsed, setElapsed] = useState(0)
  const [open, setOpen] = useState(true)
  const [more, setMore] = useState(false)
  const [selected, select] = useState(null)
  const [reduced, setReduced] = useState(false)
  const end = 10
  const done = elapsed >= end
  const active = Math.floor(elapsed / 2) - 1

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    if (done && (!loop || reduced || selected !== null || more || !open)) return
    const timer = setTimeout(
      () => {
        setElapsed(done ? 0 : elapsed + 1)
        if (elapsed === end - 1) onDone?.(end)
      },
      done ? 3800 : 1000,
    )
    return () => clearTimeout(timer)
  }, [done, elapsed, loop, reduced, more, selected, open, onDone])

  return (
    <div
      className="thinking-trace"
      onKeyDown={(event) => {
        if (event.key === 'Escape') select(null)
      }}
    >
      <style>{\`
.thinking-trace{
  --ts-sub:light-dark(#666870,#a3a3aa);
  --ts-ink:light-dark(#19191e,#ececef);
  --ts-blue:light-dark(#007ac8,#4cbcff);
  --ts-edge:light-dark(#18181b1c,#ffffff16);
  --ts-bg:light-dark(#fff,#1d1d20);
  width:min(100%,490px);
  container-type:inline-size;
  font:500 15px/1.5 'Inter Variable','Segoe UI',system-ui,sans-serif;
  letter-spacing:-.02em;
  color:var(--ts-ink);
}
.thinking-trace *{box-sizing:border-box}
.thinking-trace button{appearance:none;cursor:pointer;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.thinking-trace button:focus-visible{outline:2px solid var(--ts-blue);outline-offset:3px}
.thinking-trace .ts-row,.thinking-trace .ts-toggle{display:flex;align-items:center;gap:12px}
.thinking-trace .ts-top{display:flex;align-items:center;min-height:26px;margin-bottom:17px;color:var(--ts-sub)}
.thinking-trace .ts-toggle{font-weight:600}
.thinking-trace .ts-clock{font-variant-numeric:tabular-nums;font-weight:450;margin-left:-5px}
.thinking-trace .ts-replay{margin-left:12px;display:grid;place-items:center}
.thinking-trace .ts-grid{display:grid;grid-template-columns:repeat(3,4px);gap:2px;margin:0 1px}
.thinking-trace .ts-grid i{background:var(--ts-blue);height:3px;animation:ts-wave 1.35s ease-in-out infinite}
.thinking-trace .ts-history{position:relative;isolation:isolate}
.thinking-trace .ts-node{position:relative;padding:0 0 18px 30px;color:var(--ts-sub);animation:ts-rise .35s ease-out both}
.thinking-trace .ts-node:last-child{padding-bottom:0}
.thinking-trace .ts-node:not(:last-child):before{content:'';position:absolute;left:8px;top:25px;bottom:2px;width:1px;background:light-dark(#d2d3d8,#494950);animation:ts-line .38s ease-out;transform-origin:top}
.thinking-trace .ts-mark{position:absolute;left:0;top:3px;width:17px;height:17px;display:grid;place-items:center}
.thinking-trace .ts-mark i{width:5px;height:5px;background:var(--ts-sub);opacity:.62;border-radius:1px}
.thinking-trace .ts-active .ts-mark i{background:var(--ts-blue);animation:ts-wave 1.1s ease infinite}
.thinking-trace .ts-shine{color:transparent;background:linear-gradient(105deg,var(--ts-sub) 30%,var(--ts-ink) 48%,var(--ts-sub) 66%) 100% 50%/260% 100%;background-clip:text;animation:ts-shine 2.4s linear infinite}
.thinking-trace .ts-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}
.thinking-trace .ts-chip{display:inline-flex;align-items:center;gap:7px;min-height:32px;padding:5px 9px 5px 6px;border:1px solid var(--ts-edge);box-shadow:0 2px 3px #0001;border-radius:8px;background:var(--ts-bg);font-size:14px;color:var(--ts-ink);animation:ts-rise .35s ease backwards}
.thinking-trace .ts-logo{width:17px;height:17px;border-radius:4px;display:inline-grid;place-items:center;background:#fff;font:700 14px/1 Georgia,serif}
.thinking-trace .ts-more{background:transparent;box-shadow:none;color:var(--ts-sub);padding-inline:9px}
.thinking-trace .ts-chip:hover,.thinking-trace .ts-chip[aria-pressed=true]{border-color:var(--ts-blue)}
.thinking-trace .ts-note{display:flex;align-items:start;gap:10px;justify-content:space-between;padding:10px 12px;border-left:2px solid var(--ts-blue);background:#8881;font-size:13px;color:var(--ts-ink);margin-top:10px}
.thinking-trace .ts-done{color:var(--ts-ink)}
.thinking-trace .ts-check{color:var(--ts-blue);animation:ts-rise .3s ease both}
@keyframes ts-rise{from{opacity:0;transform:translateY(5px)}}
@keyframes ts-wave{0%,100%{opacity:.28}45%{opacity:1}}
@keyframes ts-line{from{transform:scaleY(0)}}
@keyframes ts-shine{to{background-position:-55% 50%}}
@container(max-width:400px){
  .thinking-trace .ts-chip{font-size:12px;gap:5px;padding:5px 7px}
  .thinking-trace .ts-node{font-size:14px;padding-left:25px}
}
@media(prefers-reduced-motion:reduce){
  .thinking-trace *,.thinking-trace .ts-node:before{animation:none!important}
  .thinking-trace .ts-shine{background:none;color:var(--ts-ink)}
}
\`}</style>
      <div className="ts-top">
        <button
          className="ts-toggle"
          type="button"
          aria-controls={id}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {done ? (
            <Check className="ts-check" size={18} />
          ) : (
            <span className="ts-grid" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    animationDelay: -((i % 3) + Math.floor(i / 3)) * 0.18 + 's',
                  }}
                />
              ))}
            </span>
          )}
          <span className={done ? '' : 'ts-shine'}>
            {done ? 'Worked for' : 'Thinking'}
          </span>
          <span className="ts-clock">{elapsed}s</span>
          <ChevronDown
            size={14}
            style={{ transform: open ? 'none' : 'rotate(-90deg)' }}
          />
        </button>
        {done && (
          <button
            type="button"
            className="ts-replay"
            aria-label="Replay"
            title="Replay"
            onClick={() => {
              setElapsed(0)
              select(null)
              setMore(false)
              setOpen(true)
            }}
          >
            <RotateCcw size={15} />
          </button>
        )}
      </div>
      <div className="ts-history" id={id} hidden={!open}>
        <div className="ts-node">
          <svg
            className="ts-mark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M11 21a9.5 9.5 0 1 1 10-10M2 11h9m-1-9c-4 6-4 12 0 19m4-19c1.6 2 2.5 4.4 2.7 6.5" />
            <circle cx="16.5" cy="16.5" r="4.5" />
            <path d="m20 20 3 3" />
          </svg>
          <span className={elapsed < 2 ? 'ts-shine' : ''}>
            {elapsed < 2 ? 'Searching' : 'Searched'}
          </span>
          <div className="ts-chips">
            {sources.slice(0, more ? 7 : 4).map(([name, label, note], i) => (
              <button
                key={name}
                type="button"
                className="ts-chip"
                style={{ animationDelay: (i % 4) * 0.09 + 's' }}
                title={note}
                aria-pressed={selected === i}
                onClick={() => select(selected === i ? null : i)}
              >
                <Mark name={name} />
                {name} – {label}
              </button>
            ))}
            <button
              className="ts-chip ts-more"
              type="button"
              aria-expanded={more}
              onClick={() => {
                if (more && selected >= 4) select(null)
                setMore(!more)
              }}
            >
              {more ? 'Show less' : '+3 more'}
            </button>
          </div>
          {selected !== null && (
            <div className="ts-note" role="status">
              {sources[selected][2]}
              <button
                type="button"
                aria-label="Close source"
                onClick={() => select(null)}
              >
                <X size={15} />
              </button>
            </div>
          )}
        </div>
        {steps.slice(0, active + 1).map((step, i) => (
          <div
            key={step}
            className={'ts-node ' + (i === active ? 'ts-active' : '')}
          >
            <span className="ts-mark">
              <i />
            </span>
            <span className={i === active ? 'ts-shine' : ''}>{step}</span>
          </div>
        ))}
        {done && (
          <div className="ts-node ts-done">
            <Check className="ts-mark ts-check" size={17} />
            Finished thinking
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
                        ? \` · “\${decision.note}”\`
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

const styles = /* css */ \`.local-tool-confirm {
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
\`
`},Symbol.toStringTag,{value:"Module"}))),e("w",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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

const styles = /* css */ \`.local-writing {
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
}\`
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { createElement, type ComponentPropsWithRef, type ReactNode } from "react";

/*
 * Badge – a single self-contained file, clean style.
 * A small status label – the one place a status gets its color: a soft tint with matching text, a leading dot or icon,
 * a live dot that pulses softly while something runs, or a round count like 3 or 99+.
 * The styles are injected below, so no extra files are needed.
 */

/** An icon from Hugeicons (e.g. \`import { Clock01Icon } from "@hugeicons/core-free-icons"\`) – drawn inline */
export type HugeIcon = readonly (readonly [string, { readonly [key: string]: string | number }])[];

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger" | "purple";

export type BadgeProps = ComponentPropsWithRef<"span"> & {
  /** neutral: gray, the default · info: blue, running · success: green, done · warning: orange, needs you · danger: red, failed · purple: a kind, like Beta */
  tone?: BadgeTone;
  /** sm: 18px high, 11px text · md: 20px high, 12px text */
  size?: "sm" | "md";
  /** A small dot in the tone's color before the text */
  dot?: boolean;
  /** The dot pulses softly – for running, live and recording states */
  live?: boolean;
  /** An icon before the text: any element (an inline SVG) or a Hugeicons icon object */
  icon?: ReactNode | HugeIcon;
  /** Makes it a round count: the number in place of the text, "99+" above max */
  count?: number;
  /** The highest count shown in full – above it the badge reads max+ */
  max?: number;
};

export function Badge({ tone = "neutral", size = "sm", dot, live, icon, count, max = 99, className, children, ...rest }: BadgeProps) {
  // Unknown values fall back to the defaults instead of an unstyled badge
  const hue = TONES.includes(tone) ? tone : "neutral";
  const scale = size === "md" ? "md" : "sm";
  const isCount = typeof count === "number" && Number.isFinite(count);
  const lead = isCount ? null : live || dot ? "dot" : icon != null && icon !== false ? "icon" : null;
  // Nothing to say – no text, no count, no mark: no empty pill either (e.g. count={NaN} from missing data)
  const empty = !isCount && !lead && (children == null || children === false || children === "");
  if (empty) return null;

  return (
    <>
      {/* React 19 hoists this into <head> once, no matter how many badges render */}
      <style href="ui-badge-clean" precedence="default">
        {css}
      </style>
      <span
        className={["ui-bdgc", className].filter(Boolean).join(" ")}
        data-tone={hue}
        data-size={scale}
        data-count={isCount ? "" : undefined}
        data-lead={lead ?? undefined}
        {...rest}
      >
        {lead === "dot" && <span className="ui-bdgc__dot" data-live={live ? "" : undefined} aria-hidden="true" />}
        {lead === "icon" && (
          <span className="ui-bdgc__icon" aria-hidden="true">
            <Glyph icon={icon} />
          </span>
        )}
        {isCount ? formatCount(count, max) : <span className="ui-bdgc__label">{children}</span>}
      </span>
    </>
  );
}

const TONES: BadgeTone[] = ["neutral", "info", "success", "warning", "danger", "purple"];

/** 7 · 1,234 · 99+ – whole numbers, never below zero, in the reader's own digits */
const formatCount = (count: number, max: number) => {
  const n = Math.max(0, Math.floor(count));
  const top = Math.max(0, Math.floor(Number.isFinite(max) ? max : 99));
  const format = (v: number) => new Intl.NumberFormat().format(v);
  return n > top ? \`\${format(top)}+\` : format(n);
};

const isHugeIcon = (icon: unknown): icon is HugeIcon =>
  Array.isArray(icon) && icon.length > 0 && icon.every((part) => Array.isArray(part) && typeof part[0] === "string");

/** Draws a Hugeicons icon object as an inline SVG at the badge's stroke; anything else is shown as it is */
function Glyph({ icon }: { icon: ReactNode | HugeIcon }) {
  if (!isHugeIcon(icon)) return <>{icon}</>;
  return (
    <svg viewBox="0 0 24 24" fill="none" focusable="false">
      {icon.map(([tag, { key, ...attrs }], i) =>
        createElement(tag, { ...attrs, key: String(key ?? i), ...("strokeWidth" in attrs ? { strokeWidth: STROKE } : null) }),
      )}
    </svg>
  );
}
const STROKE = 2;

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors as variables – override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in … instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { createElement, type ComponentPropsWithRef, type ReactNode } from "react";

/*
 * Badge – a single self-contained file.
 * A small status pill – the one place a status gets its color: a soft tint with matching text, a leading dot or icon,
 * a live dot that pulses softly while something runs, or a round count like 3 or 99+.
 * The styles are injected below, so no extra files are needed.
 */

/** An icon from Hugeicons (e.g. \`import { Clock01Icon } from "@hugeicons/core-free-icons"\`) – drawn inline */
export type HugeIcon = readonly (readonly [string, { readonly [key: string]: string | number }])[];

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger" | "purple";

export type BadgeProps = ComponentPropsWithRef<"span"> & {
  /** neutral: gray, the default · info: blue, running · success: green, done · warning: orange, needs you · danger: red, failed · purple: a kind, like Beta */
  tone?: BadgeTone;
  /** sm: 20px high, 11px text · md: 22px high, 12px text */
  size?: "sm" | "md";
  /** A small dot in the tone's color before the text */
  dot?: boolean;
  /** The dot pulses softly – for running, live and recording states */
  live?: boolean;
  /** An icon before the text: any element (an inline SVG) or a Hugeicons icon object */
  icon?: ReactNode | HugeIcon;
  /** Makes it a round count: the number in place of the text, "99+" above max */
  count?: number;
  /** The highest count shown in full – above it the badge reads max+ */
  max?: number;
};

export function Badge({ tone = "neutral", size = "sm", dot, live, icon, count, max = 99, className, children, ...rest }: BadgeProps) {
  // Unknown values fall back to the defaults instead of an unstyled badge
  const hue = TONES.includes(tone) ? tone : "neutral";
  const scale = size === "md" ? "md" : "sm";
  const isCount = typeof count === "number" && Number.isFinite(count);
  const lead = isCount ? null : live || dot ? "dot" : icon != null && icon !== false ? "icon" : null;
  // Nothing to say – no text, no count, no mark: no empty pill either (e.g. count={NaN} from missing data)
  const empty = !isCount && !lead && (children == null || children === false || children === "");
  if (empty) return null;

  return (
    <>
      {/* React 19 hoists this into <head> once, no matter how many badges render */}
      <style href="ui-badge" precedence="default">
        {css}
      </style>
      <span
        className={["ui-bdg", className].filter(Boolean).join(" ")}
        data-tone={hue}
        data-size={scale}
        data-count={isCount ? "" : undefined}
        data-lead={lead ?? undefined}
        {...rest}
      >
        {lead === "dot" && <span className="ui-bdg__dot" data-live={live ? "" : undefined} aria-hidden="true" />}
        {lead === "icon" && (
          <span className="ui-bdg__icon" aria-hidden="true">
            <Glyph icon={icon} />
          </span>
        )}
        {isCount ? formatCount(count, max) : <span className="ui-bdg__label">{children}</span>}
      </span>
    </>
  );
}

const TONES: BadgeTone[] = ["neutral", "info", "success", "warning", "danger", "purple"];

/** 7 · 1,234 · 99+ – whole numbers, never below zero, in the reader's own digits */
const formatCount = (count: number, max: number) => {
  const n = Math.max(0, Math.floor(count));
  const top = Math.max(0, Math.floor(Number.isFinite(max) ? max : 99));
  const format = (v: number) => new Intl.NumberFormat().format(v);
  return n > top ? \`\${format(top)}+\` : format(n);
};

const isHugeIcon = (icon: unknown): icon is HugeIcon =>
  Array.isArray(icon) && icon.length > 0 && icon.every((part) => Array.isArray(part) && typeof part[0] === "string");

/** Draws a Hugeicons icon object as an inline SVG at the badge's stroke; anything else is shown as it is */
function Glyph({ icon }: { icon: ReactNode | HugeIcon }) {
  if (!isHugeIcon(icon)) return <>{icon}</>;
  return (
    <svg viewBox="0 0 24 24" fill="none" focusable="false">
      {icon.map(([tag, { key, ...attrs }], i) =>
        createElement(tag, { ...attrs, key: String(key ?? i), ...("strokeWidth" in attrs ? { strokeWidth: STROKE } : null) }),
      )}
    </svg>
  );
}
const STROKE = 2;

/* ---------- Styles ---------- */

const css = /* css */ \`
/* Colors as variables – override them on .ui-bdg (see Theming in the docs) */
.ui-bdg {
  --ui-bdg-neutral-bg: var(--aui-subtle, #f0f0f0);
  --ui-bdg-neutral-fg: #616161;
  --ui-bdg-neutral-dot: #a3a3a3;
  --ui-bdg-info-bg: var(--aui-info-soft, #eaf1ff);
  --ui-bdg-info-fg: var(--aui-info, #2456d6);
  --ui-bdg-success-bg: var(--aui-success-soft, #e6f6ed);
  --ui-bdg-success-fg: var(--aui-success, #1e8a4f);
  --ui-bdg-warning-bg: var(--aui-warning-soft, #fff1e0);
  --ui-bdg-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdg-danger-bg: var(--aui-danger-soft, #fdecea);
  --ui-bdg-danger-fg: var(--aui-danger, #c4320a);
  --ui-bdg-purple-bg: #f4ebfd;
  --ui-bdg-purple-fg: #8a35d6;

  --bg: var(--ui-bdg-neutral-bg);
  --fg: var(--ui-bdg-neutral-fg);
  --dot: currentColor;
  --h: 20px;
  --pad: 8px;
  --lead: 6px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: 999px;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdg[data-size="md"] {
  --h: 22px;
  --pad: 9px;
  --lead: 7px;
  --mark: 13px;
  gap: 5px;
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdg[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdg[data-tone="neutral"] { --dot: var(--ui-bdg-neutral-dot); }
.ui-bdg[data-tone="info"] { --bg: var(--ui-bdg-info-bg); --fg: var(--ui-bdg-info-fg); }
.ui-bdg[data-tone="success"] { --bg: var(--ui-bdg-success-bg); --fg: var(--ui-bdg-success-fg); }
.ui-bdg[data-tone="warning"] { --bg: var(--ui-bdg-warning-bg); --fg: var(--ui-bdg-warning-fg); }
.ui-bdg[data-tone="danger"] { --bg: var(--ui-bdg-danger-bg); --fg: var(--ui-bdg-danger-fg); }
.ui-bdg[data-tone="purple"] { --bg: var(--ui-bdg-purple-bg); --fg: var(--ui-bdg-purple-fg); }

/* Long text ends in … instead of pushing the row wider */
.ui-bdg__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdg__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdg__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdg-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdg-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdg__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdg__icon > svg,
.ui-bdg__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdg[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 6px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdg__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdg {
  --ui-bdg-neutral-bg: var(--aui-subtle, #26262a);
  --ui-bdg-neutral-fg: #a1a1a6;
  --ui-bdg-neutral-dot: #6b6b72;
  --ui-bdg-info-bg: var(--aui-info-soft, #16243f);
  --ui-bdg-info-fg: var(--aui-info, #8ab4ff);
  --ui-bdg-success-bg: var(--aui-success-soft, #123020);
  --ui-bdg-success-fg: var(--aui-success, #5fc88a);
  --ui-bdg-warning-bg: var(--aui-warning-soft, #3a2610);
  --ui-bdg-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdg-danger-bg: var(--aui-danger-soft, #3b1c14);
  --ui-bdg-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdg-purple-bg: #2a1c3d;
  --ui-bdg-purple-fg: #c9a2f5;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/*
 * Thinking Loader (clean style) – a small "the model is working" chip, in a single self-contained file.
 * One white chip with hairline shadows, a thin eight-ray spinner in the accent blue and a quiet gray
 * label with a darker band sweeping over it. The label walks through phases (Thinking → Searching
 * the web → …): the old one rolls up and blurs out, the new one rolls in, and the chip glides to its
 * new width. When done, the spinner turns into a check and the label settles on "Thought for 6s".
 * The styles are injected below, so no extra files are needed.
 */

export type ThinkingLoaderProps = {
  /** Labels to walk through, one after another */
  phases?: string[];
  /** Time per phase, in ms */
  interval?: number;
  /** Show a specific phase instead of advancing on a timer – e.g. from your stream events */
  phase?: number;
  /** Start over after the last phase instead of holding it */
  loop?: boolean;
  /** Finished: the spinner turns into a check and the label into doneLabel */
  done?: boolean;
  /** Label once done – a string, or a function that gets the seconds since the loader started */
  doneLabel?: string | ((seconds: number) => string);
  size?: "sm" | "md";
  /** "pill" = bordered capsule, "plain" = just the spinner and the label, e.g. inside a chat bubble */
  variant?: "pill" | "plain";
  className?: string;
};

const DEFAULT_PHASES = ["Thinking", "Searching the web", "Reading sources", "Writing response"];
const RAYS = Array.from({ length: 8 }, (_, i) => i);
// 75s reads "1m 15s", a long run "2h 05m" or "3d 4h"
const took = (s: number) => {
  if (s < 60) return \`\${s}s\`;
  const m = Math.floor(s / 60);
  if (m < 60) return \`\${m}m \${s % 60}s\`;
  const h = Math.floor(m / 60);
  return h < 24 ? \`\${h}h \${String(m % 60).padStart(2, "0")}m\` : \`\${Math.floor(h / 24)}d \${h % 24}h\`;
};

export function ThinkingLoader({
  phases: phasesProp = DEFAULT_PHASES,
  interval: intervalProp = 2200,
  phase,
  loop = false,
  done = false,
  doneLabel = (s) => \`Thought for \${took(s)}\`,
  size = "md",
  variant = "pill",
  className,
}: ThinkingLoaderProps) {
  // An empty or missing list still says something; 0 or NaN never spins the timer every frame
  const given = Array.isArray(phasesProp) ? phasesProp.map((p) => String(p ?? "")) : [];
  const phases = given.length ? given : DEFAULT_PHASES.slice(0, 1);
  const interval = Number.isFinite(intervalProp) && intervalProp > 0 ? Math.max(intervalProp, 200) : 2200;
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(() => Date.now());
  const [seconds, setSeconds] = useState<number | null>(null);

  // Read the clock in the same render that turns done on – and restart it when work starts again
  const elapsed = seconds ?? Math.max(1, Math.round((Date.now() - started) / 1000));
  if (done && seconds === null) setSeconds(elapsed);
  if (!done && seconds !== null) {
    setSeconds(null);
    setStarted(Date.now());
    setStep(0);
  }

  // Advance through the phases on a timer – unless the phase is controlled
  useEffect(() => {
    if (done || (phase !== undefined && Number.isFinite(phase)) || phases.length < 2) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1 < phases.length ? s + 1 : loop ? 0 : s));
    }, interval);
    return () => window.clearInterval(id);
  }, [done, phase, phases.length, interval, loop]);

  const wanted = phase !== undefined && Number.isFinite(phase) ? Math.floor(phase) : step;
  const index = Math.min(Math.max(wanted, 0), Math.max(phases.length - 1, 0));
  const label = String((done ? (typeof doneLabel === "function" ? doneLabel(elapsed) : doneLabel) : phases[index]) ?? "");

  // The label on screen and the one rolling out – swapped during render so both animate in the same frame
  const [shown, setShown] = useState({ key: 0, text: label });
  const [leaving, setLeaving] = useState<{ key: number; text: string } | null>(null);
  if (label !== shown.text) {
    setLeaving(shown);
    setShown({ key: shown.key + 1, text: label });
  }

  // The text box takes the width of the incoming label, so the pill glides to its new size
  const root = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  const measured = useRef(false);
  // Finished from its first render (a "Thought for 12s" line in a chat's history): it never glides, so CSS sizes it and
  // nothing is measured or observed – hundreds of them in a long thread cost no layout. Any change of label leaves this.
  const doneAtMount = useRef(done);
  const still = doneAtMount.current && done && shown.key === 0;
  // Width of the label, capped by the room next to the spinner – a label that doesn't fit ends in "…"
  const fit = useRef(() => {});
  fit.current = () => {
    const r = root.current;
    const b = box.current;
    const c = current.current;
    if (!r || !b || !c) return;
    // Layout pixels (offset/scroll/client), so it stays right inside a CSS zoom or transform (+1 covers rounding)
    const full = c.scrollWidth + 1;
    const parent = r.parentElement;
    // Measured with the box at the label's full width – a parent that wraps around the pill grows with it, so only a
    // container that's really too narrow cuts the label. Without a transition, so the pill still glides from where it was.
    const was = { width: b.style.width, transition: b.style.transition };
    b.style.transition = "none";
    b.style.width = \`\${full}px\`;
    const pad = parent ? getComputedStyle(parent) : null;
    const inner = parent && pad ? parent.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight) : 0;
    const room = parent ? Math.floor(inner - (r.offsetWidth - b.offsetWidth)) : full;
    b.style.width = was.width;
    b.getBoundingClientRect();
    b.style.transition = was.transition;
    const cut = room > 0 && full > room;
    r.toggleAttribute("data-cut", cut);
    b.style.width = \`\${cut ? room : full}px\`;
  };
  useLayoutEffect(() => {
    const b = box.current;
    if (!b || still) return;
    if (!measured.current) b.style.transition = "none";
    fit.current();
    if (!measured.current) {
      b.getBoundingClientRect();
      b.style.transition = "";
      measured.current = true;
    }
  }, [shown.key, still]);
  // A container that narrows or widens gets the label fitted again
  useEffect(() => {
    const parent = root.current?.parentElement;
    if (still || !parent || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => fit.current());
    ro.observe(parent);
    return () => ro.disconnect();
  }, [still]);

  return (
    <span
      ref={root}
      className={["ui-tlc", className].filter(Boolean).join(" ")}
      data-size={size}
      data-variant={variant}
      data-done={done || undefined}
      data-still={still || undefined}
      role="status"
      aria-live="polite"
    >
      {/* React 19 hoists this into <head> once, no matter how many loaders render */}
      <style href="ui-thinking-loader-clean" precedence="default">
        {css}
      </style>

      <span className="ui-tlc__icon" aria-hidden="true">
        <svg className="ui-tlc__spinner" viewBox="0 0 16 16">
          {RAYS.map((i) => (
            <line
              key={i}
              x1="8"
              y1="1.75"
              x2="8"
              y2="4.75"
              transform={\`rotate(\${i * 45} 8 8)\`}
              style={{ animationDelay: \`\${(i - 8) * 100}ms\` }}
            />
          ))}
        </svg>
        <svg className="ui-tlc__check" viewBox="0 0 16 16">
          <path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength={1} />
        </svg>
      </span>

      <span ref={box} className="ui-tlc__text">
        {leaving && (
          <span
            key={leaving.key}
            className="ui-tlc__label ui-tlc__label--out"
            aria-hidden="true"
            dir="auto"
            onAnimationEnd={() => setLeaving(null)}
          >
            {leaving.text}
          </span>
        )}
        <span
          key={shown.key}
          ref={current}
          className={["ui-tlc__label", shown.key > 0 && "ui-tlc__label--in", !done && "ui-tlc__shine"].filter(Boolean).join(" ")}
          data-text={shown.text}
          title={shown.text}
          dir="auto"
        >
          {shown.text}
        </span>
      </span>
    </span>
  );
}

const css = /* css */ \`
.ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tlc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tlc-accent: rgba(0, 96, 226, 0.765);
  --ui-tlc-bg: var(--aui-surface, #ffffff);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tlc-shine: rgba(255, 255, 255, 0.82);
  --ui-tlc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tlc-h: 32px;
  --ui-tlc-font: 13px;
  --ui-tlc-lh: 20px;
  --ui-tlc-icon: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--ui-tlc-h);
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  background: var(--ui-tlc-bg);
  box-shadow: var(--ui-tlc-shadow);
  color: var(--ui-tlc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tlc-font);
  font-weight: 500;
  line-height: var(--ui-tlc-lh);
  letter-spacing: -0.003em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tlc[data-size="sm"] {
  --ui-tlc-h: 26px;
  --ui-tlc-font: 12px;
  --ui-tlc-lh: 16px;
  --ui-tlc-icon: 14px;
  gap: 5px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
}
.ui-tlc[data-variant="plain"] {
  height: auto;
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tlc__icon {
  position: relative;
  flex: none;
  width: var(--ui-tlc-icon);
  height: var(--ui-tlc-icon);
}
.ui-tlc__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tlc-ease);
}
/* Thin rays in the accent blue – they fade one after another, so the spinner turns without rotating */
.ui-tlc__spinner line {
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.2;
  animation: ui-tlc-ray 800ms linear infinite;
}
.ui-tlc__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tlc__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tlc[data-done] .ui-tlc__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tlc[data-done] .ui-tlc__check {
  opacity: 1;
  transform: none;
}
.ui-tlc[data-done] .ui-tlc__check path {
  animation: ui-tlc-draw 360ms var(--ui-tlc-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tlc__text {
  position: relative;
  display: block;
  min-width: 0;
  height: var(--ui-tlc-lh);
  overflow: hidden;
  transition: width 460ms var(--ui-tlc-ease);
}
.ui-tlc__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: var(--ui-tlc-lh);
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "…" – no measuring */
.ui-tlc[data-still] .ui-tlc__text {
  width: auto;
  transition: none;
}
.ui-tlc[data-still] .ui-tlc__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-cut] .ui-tlc__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-done] .ui-tlc__label {
  color: var(--ui-tlc-ink);
}
.ui-tlc__label--in {
  animation: ui-tlc-in 460ms var(--ui-tlc-ease) both;
}
.ui-tlc__label--out {
  animation: ui-tlc-out 320ms var(--ui-tlc-ease) both;
}

/* A darker band sweeping through the gray label while it works */
.ui-tlc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tlc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tlc-sweep 1.6s linear infinite;
  pointer-events: none;
}

@keyframes ui-tlc-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes ui-tlc-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tlc-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tlc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tlc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tlc *,
  .ui-tlc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tlc__spinner line { opacity: 0.6; }
  .ui-tlc__shine::after { display: none; }
  .ui-tlc__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tlc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tlc-accent: var(--aui-blue, #4fb0fe);
  --ui-tlc-bg: var(--aui-surface, #1c1c1e);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-tlc-shine: #ffffff;
}
\`;
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/*
 * Thinking Loader – a small "the model is working" pill, in a single self-contained file.
 * A spinner of eight rays and a label with a light sweeping over it. The label walks through
 * phases (Thinking → Searching the web → …): the old one rolls up and blurs out, the new one
 * rolls in, and the pill glides to its new width. When done, the spinner turns into a check
 * and the label settles on "Thought for 6s".
 * The styles are injected below, so no extra files are needed.
 */

export type ThinkingLoaderProps = {
  /** Labels to walk through, one after another */
  phases?: string[];
  /** Time per phase, in ms */
  interval?: number;
  /** Show a specific phase instead of advancing on a timer – e.g. from your stream events */
  phase?: number;
  /** Start over after the last phase instead of holding it */
  loop?: boolean;
  /** Finished: the spinner turns into a check and the label into doneLabel */
  done?: boolean;
  /** Label once done – a string, or a function that gets the seconds since the loader started */
  doneLabel?: string | ((seconds: number) => string);
  size?: "sm" | "md";
  /** "pill" = bordered capsule, "plain" = just the spinner and the label, e.g. inside a chat bubble */
  variant?: "pill" | "plain";
  className?: string;
};

const DEFAULT_PHASES = ["Thinking", "Searching the web", "Reading sources", "Writing response"];
const RAYS = Array.from({ length: 8 }, (_, i) => i);
// 75s reads "1m 15s", a long run "2h 05m" or "3d 4h"
const took = (s: number) => {
  if (s < 60) return \`\${s}s\`;
  const m = Math.floor(s / 60);
  if (m < 60) return \`\${m}m \${s % 60}s\`;
  const h = Math.floor(m / 60);
  return h < 24 ? \`\${h}h \${String(m % 60).padStart(2, "0")}m\` : \`\${Math.floor(h / 24)}d \${h % 24}h\`;
};

export function ThinkingLoader({
  phases: phasesProp = DEFAULT_PHASES,
  interval: intervalProp = 2200,
  phase,
  loop = false,
  done = false,
  doneLabel = (s) => \`Thought for \${took(s)}\`,
  size = "md",
  variant = "pill",
  className,
}: ThinkingLoaderProps) {
  // An empty or missing list still says something; 0 or NaN never spins the timer every frame
  const given = Array.isArray(phasesProp) ? phasesProp.map((p) => String(p ?? "")) : [];
  const phases = given.length ? given : DEFAULT_PHASES.slice(0, 1);
  const interval = Number.isFinite(intervalProp) && intervalProp > 0 ? Math.max(intervalProp, 200) : 2200;
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(() => Date.now());
  const [seconds, setSeconds] = useState<number | null>(null);

  // Read the clock in the same render that turns done on – and restart it when work starts again
  const elapsed = seconds ?? Math.max(1, Math.round((Date.now() - started) / 1000));
  if (done && seconds === null) setSeconds(elapsed);
  if (!done && seconds !== null) {
    setSeconds(null);
    setStarted(Date.now());
    setStep(0);
  }

  // Advance through the phases on a timer – unless the phase is controlled
  useEffect(() => {
    if (done || (phase !== undefined && Number.isFinite(phase)) || phases.length < 2) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1 < phases.length ? s + 1 : loop ? 0 : s));
    }, interval);
    return () => window.clearInterval(id);
  }, [done, phase, phases.length, interval, loop]);

  const wanted = phase !== undefined && Number.isFinite(phase) ? Math.floor(phase) : step;
  const index = Math.min(Math.max(wanted, 0), Math.max(phases.length - 1, 0));
  const label = String((done ? (typeof doneLabel === "function" ? doneLabel(elapsed) : doneLabel) : phases[index]) ?? "");

  // The label on screen and the one rolling out – swapped during render so both animate in the same frame
  const [shown, setShown] = useState({ key: 0, text: label });
  const [leaving, setLeaving] = useState<{ key: number; text: string } | null>(null);
  if (label !== shown.text) {
    setLeaving(shown);
    setShown({ key: shown.key + 1, text: label });
  }

  // The text box takes the width of the incoming label, so the pill glides to its new size
  const root = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  const measured = useRef(false);
  // Finished from its first render (a "Thought for 12s" line in a chat's history): it never glides, so CSS sizes it and
  // nothing is measured or observed – hundreds of them in a long thread cost no layout. Any change of label leaves this.
  const doneAtMount = useRef(done);
  const still = doneAtMount.current && done && shown.key === 0;
  // Width of the label, capped by the room next to the spinner – a label that doesn't fit ends in "…"
  const fit = useRef(() => {});
  fit.current = () => {
    const r = root.current;
    const b = box.current;
    const c = current.current;
    if (!r || !b || !c) return;
    // Layout pixels (offset/scroll/client), so it stays right inside a CSS zoom or transform (+1 covers rounding)
    const full = c.scrollWidth + 1;
    const parent = r.parentElement;
    // Measured with the box at the label's full width – a parent that wraps around the pill grows with it, so only a
    // container that's really too narrow cuts the label. Without a transition, so the pill still glides from where it was.
    const was = { width: b.style.width, transition: b.style.transition };
    b.style.transition = "none";
    b.style.width = \`\${full}px\`;
    const pad = parent ? getComputedStyle(parent) : null;
    const inner = parent && pad ? parent.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight) : 0;
    const room = parent ? Math.floor(inner - (r.offsetWidth - b.offsetWidth)) : full;
    b.style.width = was.width;
    b.getBoundingClientRect();
    b.style.transition = was.transition;
    const cut = room > 0 && full > room;
    r.toggleAttribute("data-cut", cut);
    b.style.width = \`\${cut ? room : full}px\`;
  };
  useLayoutEffect(() => {
    const b = box.current;
    if (!b || still) return;
    if (!measured.current) b.style.transition = "none";
    fit.current();
    if (!measured.current) {
      b.getBoundingClientRect();
      b.style.transition = "";
      measured.current = true;
    }
  }, [shown.key, still]);
  // A container that narrows or widens gets the label fitted again
  useEffect(() => {
    const parent = root.current?.parentElement;
    if (still || !parent || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => fit.current());
    ro.observe(parent);
    return () => ro.disconnect();
  }, [still]);

  return (
    <span
      ref={root}
      className={["ui-tl", className].filter(Boolean).join(" ")}
      data-size={size}
      data-variant={variant}
      data-done={done || undefined}
      data-still={still || undefined}
      role="status"
      aria-live="polite"
    >
      {/* React 19 hoists this into <head> once, no matter how many loaders render */}
      <style href="ui-thinking-loader" precedence="default">
        {css}
      </style>

      <span className="ui-tl__icon" aria-hidden="true">
        <svg className="ui-tl__spinner" viewBox="0 0 16 16">
          {RAYS.map((i) => (
            <line
              key={i}
              x1="8"
              y1="1.75"
              x2="8"
              y2="4.75"
              transform={\`rotate(\${i * 45} 8 8)\`}
              style={{ animationDelay: \`\${(i - 8) * 100}ms\` }}
            />
          ))}
        </svg>
        <svg className="ui-tl__check" viewBox="0 0 16 16">
          <path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength={1} />
        </svg>
      </span>

      <span ref={box} className="ui-tl__text">
        {leaving && (
          <span
            key={leaving.key}
            className="ui-tl__label ui-tl__label--out"
            aria-hidden="true"
            dir="auto"
            onAnimationEnd={() => setLeaving(null)}
          >
            {leaving.text}
          </span>
        )}
        <span
          key={shown.key}
          ref={current}
          className={["ui-tl__label", shown.key > 0 && "ui-tl__label--in", !done && "ui-tl__shine"].filter(Boolean).join(" ")}
          data-text={shown.text}
          title={shown.text}
          dir="auto"
        >
          {shown.text}
        </span>
      </span>
    </span>
  );
}

const css = /* css */ \`
.ui-tl {
  --ui-tl-ink: var(--aui-ink, #171717);
  --ui-tl-text: var(--aui-muted, #6b6b6b);
  --ui-tl-ray: #171717;
  --ui-tl-bg: var(--aui-surface, #ffffff);
  --ui-tl-line: var(--aui-border, #e7e7e7);
  --ui-tl-shine: rgba(255, 255, 255, 0.82);
  --ui-tl-done: #171717;
  --ui-tl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tl-h: 34px;
  --ui-tl-font: 14px;
  --ui-tl-icon: 15px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  height: var(--ui-tl-h);
  padding: 0 15px 0 12px;
  border-radius: 999px;
  background: var(--ui-tl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  color: var(--ui-tl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tl-font);
  font-weight: 450;
  line-height: 1;
  letter-spacing: -0.006em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tl[data-size="sm"] {
  --ui-tl-h: 28px;
  --ui-tl-font: 13px;
  --ui-tl-icon: 13px;
  gap: 7px;
  padding: 0 12px 0 10px;
}
.ui-tl[data-variant="plain"] {
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tl__icon {
  position: relative;
  flex: none;
  width: var(--ui-tl-icon);
  height: var(--ui-tl-icon);
}
.ui-tl__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tl-ease);
}
.ui-tl__spinner line {
  stroke: var(--ui-tl-ray);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.18;
  animation: ui-tl-ray 800ms linear infinite;
}
.ui-tl__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tl-done);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tl__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tl[data-done] .ui-tl__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tl[data-done] .ui-tl__check {
  opacity: 1;
  transform: none;
}
.ui-tl[data-done] .ui-tl__check path {
  animation: ui-tl-draw 360ms var(--ui-tl-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tl__text {
  position: relative;
  display: block;
  min-width: 0;
  height: 1.3em;
  overflow: hidden;
  transition: width 460ms var(--ui-tl-ease);
}
.ui-tl__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: 1.3em;
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "…" – no measuring */
.ui-tl[data-still] .ui-tl__text {
  width: auto;
  transition: none;
}
.ui-tl[data-still] .ui-tl__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-cut] .ui-tl__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-done] .ui-tl__label {
  color: var(--ui-tl-ink);
}
.ui-tl__label--in {
  animation: ui-tl-in 460ms var(--ui-tl-ease) both;
}
.ui-tl__label--out {
  animation: ui-tl-out 320ms var(--ui-tl-ease) both;
}

/* A soft light sweeping over the label while it works */
.ui-tl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tl-ray {
  0% { opacity: 1; }
  100% { opacity: 0.18; }
}
@keyframes ui-tl-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tl-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tl-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tl *,
  .ui-tl *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tl__spinner line { opacity: 0.6; }
  .ui-tl__shine::after { display: none; }
  .ui-tl__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tl {
  --ui-tl-ink: var(--aui-ink, #ededed);
  --ui-tl-text: var(--aui-muted, #8f8f8f);
  --ui-tl-ray: #ededed;
  --ui-tl-bg: var(--aui-surface, #161618);
  --ui-tl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tl-shine: rgba(255, 255, 255, 0.95);
  --ui-tl-done: #ededed;
}
\`;
`},Symbol.toStringTag,{value:"Module"})))})}}));
