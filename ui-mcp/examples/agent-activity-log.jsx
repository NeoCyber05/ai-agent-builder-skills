'use client'
import React, { useState } from 'react'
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
  ['Checkout agent', 'set up the plans in', 'Pro · Team', '9:15 AM'],
  ['Copy agent', 'drafted the plan copy in', 'Pricing copy', '9:15 AM'],
  ['Builder', 'created', 'PricingTable.tsx', '9:17 AM'],
  ['Checkout agent', 'added Stripe checkout to', 'checkout.ts', '9:18 AM'],
  ['Copy agent', 'left a note', '', '9:19 AM'],
  ['Builder', 'merged both into', 'PR #482', '9:20 AM'],
  ['Builder', 'ran the tests', '4 of 12 failed', '9:21 AM'],
  ['Builder', 'asks to retry', 'Stripe Elements', '9:22 AM'],
]

export default function AgentActivityLog() {
  const [selected, select] = useState(-1)
  const [reply, answer] = useState('')
  return (
    <div className="local-agent-activity-log">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Activity</b>
          <span className="fade">Ship the pricing page</span>
          <small className="end">{reply || 'Working'}</small>
        </div>
        <div className="rail">
          {rows.map(([agent, action, file, time], i) => (
            <React.Fragment key={action}>
              {i === 6 && (
                <div className="fade" style={{ marginLeft: '3em' }}>
                  Test
                </div>
              )}
              <button
                type="button"
                className="line item"
                onClick={() => select(selected === i ? -1 : i)}
              >
                <span className="point">•</span>
                <Dot i={[1, 2, 0, 1, 2, 0, 0, 0][i]} />
                <span className="fill">
                  <b>{agent}</b> <span className="fade">{action}</span>{' '}
                  {file && <span className="chip">{file}</span>}{' '}
                  {i === 2 && '+184'} {i === 3 && '+62 −8'}
                </span>
                <small>{time}</small>
              </button>
              {i === 4 && (
                <div className="panel">
                  Keep the annual toggle – <span className="blue">@maya</span>{' '}
                  asked for it last week – and put the savings right next to it.
                </div>
              )}
              {selected === i && (
                <div className="panel">
                  {
                    [
                      'Monthly and annual plans',
                      'Benefit copy for two plans',
                      '184 lines added',
                      '62 additions, 8 removals',
                      'Maya · Product review',
                      'Checkout + Copy → Builder',
                      '8 passed, 4 failed',
                      'Retry using the Elements integration',
                    ][i]
                  }
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="line">
          {reply ? (
            <button type="button" onClick={() => answer('')}>
              {reply} · Reset
            </button>
          ) : (
            <>
              <button
                type="button"
                className="end"
                onClick={() => answer('Declined')}
              >
                Not now
              </button>
              <button
                type="button"
                className="cta"
                onClick={() => answer('Approved')}
              >
                Approve
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-activity-log { width:100%; max-width:618px; margin:auto; container-type:inline-size; font:500 14px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(14px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail{max-height:28em;overflow:auto}.rail .panel{margin:.5em 4em}.rail .item{padding:.8em .1em}.rail:after{content:"";position:absolute;top:0;left:1em;border-right:1px solid var(--blue);height:19em;border-radius:0 0 1em 0;width:.8em;pointer-events:none}.point{margin-right:1em} }`
