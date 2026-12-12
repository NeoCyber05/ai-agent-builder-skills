'use client'
import React, { useState } from 'react'
import {
  FileText,
  MousePointer2,
  Check,
  Undo2,
  MessageSquareText,
} from 'lucide-react'
const edits = [
  ['Writer', '#5fcaff', 'Tighten the headline', 'launch brief', 'launch plan'],
  ['Planner', '#50deb6', 'Move the release forward', 'Nov 30', 'Nov 16'],
]
export default function AgentCursors({ onAction }) {
  const [done, setDone] = useState([])
  const [focus, setFocus] = useState(0)
  const [table, switchView] = useState(false)
  const apply = (next) => {
    setDone(next)
    onAction?.(next)
  }
  const complete = done.length === edits.length
  const tag = (i) => {
    const [agent, tint, , before, after] = edits[i]
    return done.includes(i) ? (
      after
    ) : (
      <button
        type="button"
        className="editor-edit"
        style={{ '--tint': tint }}
        aria-pressed={focus === i}
        onClick={() => setFocus(i)}
      >
        <s>{before}</s> <mark>{after}</mark>
        <span>
          <MousePointer2 size={15} fill={tint} />
          <b>{agent}</b>
        </span>
      </button>
    )
  }
  return (
    <div className="coeditor">
      <style>{css}</style>
      <div className="editor-panel">
        <header>
          <FileText size={17} />
          <b>Product / Launches</b>
          <button
            type="button"
            className="editor-primary"
            onClick={() => apply(complete ? [] : [0, 1])}
          >
            {complete ? <Undo2 size={14} /> : <Check size={15} />}
            {complete ? 'Undo all' : 'Accept all'}
          </button>
        </header>
        <div className="editor-tabs">
          {['Document', 'Changes'].map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={table === !!i}
              onClick={() => switchView(!!i)}
            >
              {name}
            </button>
          ))}
          <small>{2 - done.length} pending</small>
        </div>
        {!table ? (
          <article>
            <h2>Pulse 2.0 {tag(0)}</h2>
            <p>
              Every Monday, Pulse collects project updates into a single brief.
              Each team sees what shipped, what’s blocked and who can help.
            </p>
            <h3>Release schedule</h3>
            <div className="milestones">
              <div>
                <small>Private beta</small>Oct 19
              </div>
              <div>
                <small>Waitlist</small>Nov 2
              </div>
              <div>
                <small>Public release</small>
                {tag(1)}
              </div>
            </div>
          </article>
        ) : (
          <div className="editor-changes">
            {edits.map(([role, tint, title, before, after], i) => (
              <button
                type="button"
                key={role}
                aria-pressed={focus === i}
                onClick={() => setFocus(i)}
              >
                <b style={{ color: tint }}>{role}</b>
                <span>
                  {title}
                  <small>
                    <s>{before}</s> → {after}
                  </small>
                </span>
                {done.includes(i) && <Check size={16} />}
              </button>
            ))}
          </div>
        )}
        <footer aria-live="polite">
          <MessageSquareText size={17} color={edits[focus][1]} />
          <span>{edits[focus][2]}</span>
          <button
            type="button"
            onClick={() => {
              const accepted = done.includes(focus)
              apply(
                accepted ? done.filter((i) => i !== focus) : [...done, focus],
              )
              if (!accepted && !done.length) setFocus(1 - focus)
            }}
          >
            {done.includes(focus) ? 'Undo' : 'Accept'}
          </button>
        </footer>
      </div>
    </div>
  )
}
const css = /* css */ `
.coeditor{width:min(640px,100%);container-type:inline-size;--line:#80879632;--dim:light-dark(#616775,#b1b5bf);font:500 13px/1.55 system-ui,sans-serif;color:light-dark(#272b34,#eff1f6);text-align:left}
.coeditor *{box-sizing:border-box}
.coeditor .editor-panel{border-radius:16px;border:1px solid var(--line);background:light-dark(#fff,#1c1e24);overflow:hidden}
.coeditor :is(header,footer,.editor-tabs,button){display:flex;align-items:center;gap:8px}
.coeditor :is(header,footer){padding:14px 18px}
.coeditor header{border-bottom:1px solid var(--line)}
.coeditor button{font:inherit;border:none;background:none;color:inherit;cursor:pointer;padding:5px 9px;border-radius:7px}
.coeditor button:hover,.coeditor button[aria-pressed=true],.coeditor footer button{background:var(--line)}
.coeditor button.editor-primary,.coeditor footer button,.coeditor .editor-tabs small{margin-left:auto;white-space:nowrap}
.coeditor button.editor-primary{background:light-dark(#252831,#f2f3f6);color:light-dark(white,#14151a);font-weight:600}
.coeditor button.editor-primary:hover{opacity:.85}
.coeditor .editor-tabs{padding:12px 16px;gap:4px;color:var(--dim)}
.coeditor small{display:block;font-size:12px;color:var(--dim)}
.coeditor article,.coeditor .editor-changes{padding:10px clamp(16px,6cqw,40px) 34px}
.coeditor h2{margin:0 0 31px;font-size:clamp(17px,3.8cqw,24px);letter-spacing:-.04em;line-height:1.6}
.coeditor p{font-size:14px;font-weight:430;color:var(--dim);margin:0 0 20px;line-height:1.7}
.coeditor h3{font-size:15px;margin:0 0 8px}
.coeditor .editor-edit{display:inline-block;padding:0;position:relative;letter-spacing:inherit}
.coeditor s{font-weight:400;color:var(--dim);font-size:.8em}
.coeditor mark{color:inherit;border-right:2px solid var(--tint);background:color-mix(in srgb,var(--tint) 20%,transparent);padding:0 3px}
.coeditor .editor-edit span{display:flex;color:var(--tint);position:absolute;right:0;top:98%;font:600 10px/1.6 system-ui;letter-spacing:0;animation:coeditor-caret 4s ease-in-out infinite alternate}
.coeditor .editor-edit span b{color:#101824;background:var(--tint);padding:1px 6px;border-radius:1px 6px 6px;margin:6px 0 0 -3px}
.coeditor .milestones{display:grid;grid-template-columns:1fr 1fr 1.35fr;background:#888a9d11;border:1px solid var(--line);padding:13px 16px 26px;border-radius:10px;font-weight:650;gap:6px}
.coeditor .milestones small{font-weight:450;margin-bottom:6px}
.coeditor .editor-changes button{width:100%;text-align:left;padding:14px;gap:18px}
.coeditor footer{border-top:1px solid var(--line);color:var(--dim)}
@keyframes coeditor-caret{0%,24%{transform:translateX(-14px)}70%,100%{transform:translateX(0)}}
@media(prefers-reduced-motion:reduce){.coeditor .editor-edit span{animation:none}}
@container(max-width:430px){.coeditor .milestones{display:flex;flex-direction:column;gap:11px}.coeditor .milestones>div{display:flex;align-items:center;justify-content:space-between}.coeditor .milestones small{margin:0}.coeditor :is(header,footer,.editor-tabs){padding:12px;flex-wrap:wrap;font-size:12px}.coeditor h2{font-size:16px}}
`
