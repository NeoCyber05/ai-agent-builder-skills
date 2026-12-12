'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
export default function StepperForm({ onAction }) {
  const [step, S] = useState(0),
    [fields, F] = useState(['Northwind Studio', '', 'Starter'])
  const labels = [
    'Workspace name',
    'Teammate email',
    'Subscription',
    'Review details',
  ]
  return (
    <div className="ex-stepper-form" style={{ width: '100%', maxWidth: 450 }}>
      <style>{`.ex-stepper-form{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-stepper-form *{box-sizing:border-box;min-width:0}
.ex-stepper-form :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-stepper-form :is(button,select,summary){cursor:pointer}
.ex-stepper-form button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-stepper-form button:hover,.ex-stepper-form button[aria-pressed=true]{background:#8883}
.ex-stepper-form button:disabled{opacity:.4;cursor:default}
.ex-stepper-form .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-stepper-form .primary:hover{opacity:.84}
.ex-stepper-form .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-stepper-form .r+.r{margin-top:9px}
.ex-stepper-form .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-stepper-form .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-stepper-form .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-stepper-form .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-stepper-form .tabs button[aria-pressed=true],.ex-stepper-form .tabs button:hover{color:inherit;background:#8883}
.ex-stepper-form small,.ex-stepper-form .quiet{color:var(--dim);font-weight:430}
.ex-stepper-form small{font-size:11.5px}
.ex-stepper-form .push{margin-left:auto}
.ex-stepper-form .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-stepper-form hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-stepper-form progress{accent-color:var(--blue)}
.ex-stepper-form :is(h2,h3,p){margin:0}
.ex-stepper-form button svg{flex:none}
.ex-stepper-form option{background:var(--plate)}
@container(max-width:620px){.ex-stepper-form .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-stepper-form .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-stepper-form *{animation:none!important;transition:none!important}}
`}</style>
      <form
        className="box"
        onSubmit={(e) => {
          e.preventDefault()
          if (step === 3) onAction?.(fields)
          S(step === 4 ? 0 : step + 1)
        }}
      >
        <Row>
          {['Workspace', 'Team', 'Plan', 'Review'].map((x, i) => (
            <small
              key={x}
              style={{
                flex: 1,
                borderTop: '3px solid ' + (step >= i ? '#48aaff' : '#8884'),
                paddingTop: 7,
              }}
            >
              {i < step ? '✓' : i + 1} {x}
            </small>
          ))}
        </Row>
        <br />
        <h3>{labels[step] || 'Workspace ready'}</h3>
        <br />
        {step < 2 ? (
          <input
            key={step}
            style={{ width: '100%' }}
            type={step ? 'email' : 'text'}
            aria-label={labels[step]}
            required
            value={fields[step]}
            onChange={(e) =>
              F(fields.map((t, i) => (step === i ? e.target.value : t)))
            }
          />
        ) : step === 2 ? (
          <Tabs
            names="Starter|Growth|Scale"
            value={['Starter', 'Growth', 'Scale'].indexOf(fields[2])}
            set={(i) =>
              F([fields[0], fields[1], ['Starter', 'Growth', 'Scale'][i]])
            }
          />
        ) : (
          fields.map((t, i) => (
            <p key={i}>
              {labels[i]} · {t}
            </p>
          ))
        )}
        {step === 0 && (
          <p>
            <small>
              Workspace URL · /{fields[0].toLowerCase().replaceAll(' ', '-')}
            </small>
          </p>
        )}
        <br />
        <hr />
        <Row>
          {step > 0 && step < 4 && (
            <button type="button" onClick={() => S(step - 1)}>
              Back
            </button>
          )}
          <button type="submit" className="primary push">
            {step === 4 ? 'Restart' : step === 3 ? 'Create' : 'Continue'}
          </button>
        </Row>
      </form>
    </div>
  )
}
