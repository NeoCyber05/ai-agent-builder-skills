'use client'
import React, { useState } from 'react'
import { Sparkles, Play, Pause, Check, ArrowUp } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['Read schema and 14 migrations', '1.4s'],
  ['Plan the split into accounts and profiles', '4.7s'],
  ['Write migration 0142 for Postgres 16', '0.6s'],
  ['Dry run on staging', ''],
  ['Open a pull request for review', ''],
]

export default function AgentSteering() {
  const [paused, pause] = useState(false)
  const [draft, write] = useState('')
  const [notes, setNotes] = useState([
    'Use Postgres 16 syntax – prod isn’t on 17 yet',
  ])
  return (
    <div className="local-agent-steering">
      <style>{styles}</style>
      <div className="surface">
        <div className="line">
          <Sparkles size="1.1em" color="#73bcff" />
          <div className="fill">
            <b>Migrate users table</b>
            <br />
            <small>Opus 5.5 · Step 3 of 5</small>
          </div>
          <Dot />
          {paused ? 'Paused' : 'Running'} · 2m 11s{' '}
          <button
            type="button"
            aria-label={paused ? 'Resume' : 'Pause'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size="1em" /> : <Pause size="1em" />}
          </button>
        </div>
        <div className="rail foot">
          {rows.map(([label, time], i) => (
            <div key={label}>
              <div className="line item">
                <span className={'point ' + (i >= 2 ? 'pending' : '')}>
                  {i < 2 && <Check size="1em" />}
                </span>
                <span className={i > 2 ? 'fade' : ''}>{label}</span>
                <small className="end">{time}</small>
              </div>
              {i === 2 &&
                notes.map((note, j) => (
                  <div className="panel line" key={j}>
                    ↳ {note}
                    <small className="end blue">
                      {paused ? 'Queued' : '✓ Picked up'}
                    </small>
                  </div>
                ))}
            </div>
          ))}
        </div>
        <form
          className="line foot"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) {
              setNotes([...notes, draft])
              write('')
            }
          }}
        >
          <input
            className="fill"
            placeholder="Steer the agent…"
            aria-label="Instruction"
            value={draft}
            onChange={(e) => write(e.target.value)}
          />
          <button
            type="button"
            data-submit
            aria-label="Send instruction"
            className="chip"
            disabled={!draft.trim()}
          >
            <ArrowUp size="1.2em" />
          </button>
        </form>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-steering { width:100%; max-width:434px; margin:auto; container-type:inline-size; font:500 12px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(12px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail:before{top:2em}.rail .panel{margin-left:2em;font-size:.93em} }`
