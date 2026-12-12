'use client'
import React, { useState } from 'react'
import { X, GitBranch, Hash, FileText, PenTool, RotateCcw } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['Read the brief', '', '0:09'],
  ['Scaffolded the pricing page', '4 files', '0:30'],
  ['Wrote the plan copy', '1 file', '0:47'],
  ['Built the pricing table', '3 files', '1:21'],
  ['Added Stripe checkout', '5 files', '2:02'],
  ['Tests failing – 4 of 12', '', '2:28'],
  ['Switched to Stripe Elements', '3 files', '3:06'],
]

export default function AgentCheckpoints() {
  const [selected, select] = useState(-1)
  const [active, setActive] = useState(6)
  return (
    <div className="local-agent-checkpoints">
      <style>{styles}</style>
      <div className="surface">
        <div className="line wrap head">
          <GitBranch size="1em" />
          <b>Checkpoints</b>
          <span className="fade">Ship the pricing page</span>
          <small className="end">7 checkpoints · 2 attempts · $0.54</small>
        </div>
        <div className="rail">
          {rows.map(([name, files, time], i) => (
            <button
              type="button"
              aria-pressed={selected === i}
              className={
                'item line ' +
                ((active === 6 && [4, 5].includes(i)) || i > active
                  ? 'muted'
                  : '')
              }
              key={name}
              onClick={() => select(i)}
            >
              <span
                className="point"
                style={{
                  marginRight: '1.2em',
                  marginLeft: i === 6 ? '1em' : 0,
                }}
              >
                {i === active ? '●' : '•'}
              </span>
              {i === 0 ? (
                <Hash size="1em" color="#42cba2" />
              ) : i === 1 || i === 5 ? (
                <GitBranch size="1em" />
              ) : i === 2 ? (
                <FileText size="1em" />
              ) : i === 3 ? (
                <PenTool size="1em" color="#ef638d" />
              ) : (
                <Badge color="#a594ff">S</Badge>
              )}
              <span className="fill">
                {name}{' '}
                {i === 5 ? (
                  <Badge color="#ff8866">Failed</Badge>
                ) : i === 6 ? (
                  <Badge>Attempt 2</Badge>
                ) : null}
              </span>
              {files && <small className="hide">▰ {files}</small>}
              <small style={{ width: '3em', textAlign: 'right' }}>{time}</small>
            </button>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <button
              type="button"
              className="chip"
              onClick={() => {
                setActive(selected)
                select(-1)
              }}
            >
              <RotateCcw size="1em" />
              Restore {rows[selected][0]}
            </button>
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-agent-checkpoints { width:100%; max-width:578px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .wrap{flex-wrap:wrap} .end{margin-left:auto} .fade{color:var(--gray)} .muted{opacity:.5} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .hide{display:none} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .point{font-size:.9em;background:#1d1d20}.rail .item:last-child:before{content:"";position:absolute;left:.58em;height:6em;bottom:1em;width:1em;border:solid var(--blue);border-width:1px 1px 0 0;border-radius:0 1em 0 0} }`
