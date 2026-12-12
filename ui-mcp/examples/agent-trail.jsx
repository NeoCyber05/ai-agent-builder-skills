'use client'
import React, { useState } from 'react'
import { Check, FileText } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
const rows = [
  ['Read the bug report', '8s', 'Reviewed the issue and stack trace'],
  ['Reproduce the crash', '34s', 'Confirmed on an empty cart'],
  ['Patch the checkout form', '24s', 'Found the empty-cart case'],
  ['Write the release note', '', 'Document the empty cart guard'],
  ['Open a pull request', '', 'Request review from the checkout team'],
]

export default function AgentTrail() {
  const [selected, select] = useState(2)
  const [approved, approve] = useState(false)
  return (
    <div className="local-agent-trail">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Fix the checkout crash</b>
          <span className="end chip">✳ Claude Code</span>
          <span className="fade">{approved ? 5 : 2}/5</span>
        </div>
        <div className="rail">
          {rows.map(([label, time, detail], i) => (
            <div key={label}>
              <button
                type="button"
                className={'line item ' + (selected !== i ? 'fade' : '')}
                onClick={() => select(selected === i ? -1 : i)}
              >
                <span
                  className={'point ' + (i >= 2 && !approved ? 'pending' : '')}
                >
                  {(i < 2 || approved) && <Check size="1em" />}
                </span>
                <FileText size=".9em" />
                <span className="fill">{label}</span>
                {i === 2 && !approved && (
                  <small className="blue">Editing</small>
                )}
                {i === 4 && !approved && (
                  <Badge color="#ffb347">Approval</Badge>
                )}
                <small>{time}</small>
              </button>
              {selected === i && (
                <div className="sub">
                  {detail}
                  {i === 2 && (
                    <>
                      <small className="end"> cart.ts:142</small>
                      <div>
                        Added a guard and 2 tests <small>+18 −3</small>
                      </div>
                    </>
                  )}
                  {i === 4 && (
                    <button
                      type="button"
                      className="chip"
                      onClick={() => approve(!approved)}
                    >
                      {approved ? 'Reset' : 'Approve'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-trail { width:100%; max-width:474px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.3em;padding-left:1.3em;line-height:2;color:var(--gray);font-size:.9em;border-left:1px solid var(--line)} }`
