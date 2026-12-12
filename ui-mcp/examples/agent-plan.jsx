'use client'
import React, { useState } from 'react'
import { List, Check, Loader, Play, Pause } from 'lucide-react'
const rows = [
  ['Pull Q3 revenue and ARR', '1.3s'],
  ['Summarize product launches', '1.1s'],
  ['Draft the board memo', '1.3s'],
  ['Build the KPI slides', '0.4s'],
  ['Send the draft to Maya for review', ''],
]

export default function AgentPlan() {
  const [step, setStep] = useState(3)
  const [paused, pause] = useState(false)
  return (
    <div className="local-agent-plan">
      <style>{styles}</style>
      <div className="surface">
        <small className="line">
          <List size="1em" /> Plan · 5 steps
        </small>
        <div className="head" style={{ marginTop: '.5em', fontSize: '1.1em' }}>
          <b>Prepare the Q3 board update</b>
        </div>
        <div className="rail">
          {rows.map(([label, time], i) => (
            <button
              type="button"
              key={label}
              onClick={() => setStep(i + 1)}
              className={'item line ' + (i > step ? 'fade' : '')}
            >
              <span className={'point ' + (i >= step ? 'pending' : '')}>
                {i < step ? (
                  <Check size="1em" />
                ) : i === step ? (
                  <Loader size="1em" />
                ) : (
                  i + 1
                )}
              </span>
              {label}
              <span className="end fade">{time}</span>
            </button>
          ))}
        </div>
        <div className="foot line fade">
          {step === 5
            ? 'Completed'
            : (paused ? 'Paused' : 'Running') + ' · ' + (step + 1) + ' of 5'}
          <span className="fill" />
          {step === 5 ? (
            <button type="button" onClick={() => setStep(0)}>
              Restart
            </button>
          ) : (
            <>
              <button
                type="button"
                aria-label={paused ? 'Resume' : 'Pause'}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play size="1em" /> : <Pause size="1em" />}
              </button>
              <button
                type="button"
                disabled={paused}
                onClick={() => setStep(step + 1)}
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-plan { width:100%; max-width:494px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .item{padding:.65em 0}.rail .point:not(.pending){background:var(--blue);color:white} }`
