'use client'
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
                <span>Up to ${answer.content.budget}</span>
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
              onChange={(e) => set('budget', e.target.value.replace(/\D/g, ''))}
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

const styles = /* css */ `.local-input-request {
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
`
