System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
const css = /* css */ \`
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
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, LayoutGrid, List, Folder, FolderOpen } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function AgentFinder({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [q, Q] = useState(''),
    [list, L] = useState(false)
  const names = [
    'Planner',
    'Coder',
    'Writer',
    'Reviewer',
    'Release',
    'Support Agent',
  ]
  return (
    <div className="ex-agent-finder" style={{ width: '100%', maxWidth: 810 }}>
      <style>{\`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-finder *{box-sizing:border-box;min-width:0}
.ex-agent-finder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-finder :is(button,select,summary){cursor:pointer}
.ex-agent-finder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-finder button:hover,.ex-agent-finder button[aria-pressed=true]{background:#8883}
.ex-agent-finder button:disabled{opacity:.4;cursor:default}
.ex-agent-finder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-finder .primary:hover{opacity:.84}
.ex-agent-finder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-finder .r+.r{margin-top:9px}
.ex-agent-finder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-finder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-finder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-finder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-finder .tabs button[aria-pressed=true],.ex-agent-finder .tabs button:hover{color:inherit;background:#8883}
.ex-agent-finder small,.ex-agent-finder .quiet{color:var(--dim);font-weight:430}
.ex-agent-finder small{font-size:11.5px}
.ex-agent-finder .push{margin-left:auto}
.ex-agent-finder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-finder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-finder progress{accent-color:var(--blue)}
.ex-agent-finder :is(h2,h3,p){margin:0}
.ex-agent-finder button svg{flex:none}
.ex-agent-finder option{background:var(--plate)}
@container(max-width:620px){.ex-agent-finder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-finder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-finder *{animation:none!important;transition:none!important}}
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Launch v2.4</b>
          <span className="push" />
          <button aria-label="View" onClick={() => L(!list)}>
            {list ? <LayoutGrid size={14} /> : <List size={14} />}
          </button>
          <input
            style={{ width: 120 }}
            placeholder="Search"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <hr />
        <div className="folders">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: list
                ? '1fr'
                : 'repeat(auto-fit,minmax(85px,1fr))',
              alignContent: 'start',
            }}
          >
            {names.map(
              (s, i) =>
                s.toLowerCase().includes(q.toLowerCase()) && (
                  <button
                    style={{
                      flexDirection: list ? 'row' : 'column',
                      border: 0,
                      background: at === i ? '#4395f533' : 'transparent',
                    }}
                    key={s}
                    onClick={() => pick(i)}
                  >
                    <Folder
                      fill="#56b6f7"
                      stroke="#5fbcff"
                      size={list ? 22 : 44}
                    />
                    {s}
                  </button>
                ),
            )}
          </div>
          <div
            style={{
              textAlign: 'center',
              padding: 16,
              background: 'var(--wash)',
            }}
          >
            <FolderOpen fill="#56b6f7" color="#56b6f7" size={55} />
            <h3>{names[at] || 'Launch v2.4'}</h3>
            <small>Running for 1 h 48 min</small>
            <hr />
            {['Agents', 'Tool calls', 'Failed calls', 'Tokens'].map((s, i) => (
              <Row key={s}>
                <small>{s}</small>
                <b className="push">
                  {
                    [
                      at < 0 ? 15 : 1,
                      15 + (at + 1) * 4,
                      1,
                      279224 - 32000 * (at + 1),
                    ][i]
                  }
                </b>
              </Row>
            ))}
          </div>
        </div>
        <hr />
        <small>Launch v2.4 / {names[at] || '6 items'}</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Meter({ v, color = '#46aaff' }) {
  return (
    <div
      style={{
        height: 5,
        borderRadius: 10,
        background: '#8883',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: color,
          width: v + '%',
          height: '100%',
          transition: 'width .3s',
        }}
      />
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function AgentFindings({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const people = ['Auditor', 'Fuzzer', 'Prover', 'Gas review']
  const findings = [
    'totalSupply can differ from the sum of balances',
    'Owner can mint without a cap',
    'Loop reads storage on every pass',
    'Return value of transfer not checked',
  ]
  return (
    <div className="ex-agent-findings" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-findings *{box-sizing:border-box;min-width:0}
.ex-agent-findings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-findings :is(button,select,summary){cursor:pointer}
.ex-agent-findings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-findings button:hover,.ex-agent-findings button[aria-pressed=true]{background:#8883}
.ex-agent-findings button:disabled{opacity:.4;cursor:default}
.ex-agent-findings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-findings .primary:hover{opacity:.84}
.ex-agent-findings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-findings .r+.r{margin-top:9px}
.ex-agent-findings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-findings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-findings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-findings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-findings .tabs button[aria-pressed=true],.ex-agent-findings .tabs button:hover{color:inherit;background:#8883}
.ex-agent-findings small,.ex-agent-findings .quiet{color:var(--dim);font-weight:430}
.ex-agent-findings small{font-size:11.5px}
.ex-agent-findings .push{margin-left:auto}
.ex-agent-findings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-findings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-findings progress{accent-color:var(--blue)}
.ex-agent-findings :is(h2,h3,p){margin:0}
.ex-agent-findings button svg{flex:none}
.ex-agent-findings option{background:var(--plate)}
@container(max-width:620px){.ex-agent-findings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-findings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-findings *{animation:none!important;transition:none!important}}
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Verification</b>
          <small>32 of 64 checks</small>
          <span className="push" />
          <Tag color="#fa8061">2 critical</Tag>
          <Tag color="#faa527">2 warnings</Tag>
        </Row>
        <hr />
        {people.map((s, i) => (
          <button
            className="line"
            key={s}
            aria-pressed={at === i}
            onClick={() => pick(i)}
          >
            <Sparkle size={15} color={colors[i]} />
            <span>
              {s}
              <br />
              <small>
                {
                  [
                    'Checking access control on mint',
                    'Shrinking a failing case',
                    'Checking balance conservation',
                    'Checking loop costs',
                  ][i]
                }
              </small>
            </span>
            <div className="push" style={{ width: '24%' }}>
              <Meter v={[46, 50, 42, 70][i]} />
            </div>
            <small>{['11/24', '9/18', '5/12', '7/10'][i]}</small>
          </button>
        ))}
        <hr />
        <small>LATEST FINDINGS</small>
        {findings.map(
          (s, i) =>
            (at < 0 || [2, 0, 3, 1][i] === at) && (
              <details key={s}>
                <summary style={{ padding: '10px 0' }}>
                  <Tag color={colors[(i % 2) + 2]}>{i % 2 ? '!' : '×'}</Tag> {s}
                </summary>
                <small>
                  {people[[2, 0, 3, 1][i]]} · Token.sol · line {24 + i * 15}
                </small>
              </details>
            ),
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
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
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function AgentFlameGraph({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [mode, M] = useState(0),
    [q, Q] = useState('')
  const runs = [
      'Orchestrator',
      'Planner',
      'Researcher',
      'Coder',
      'Docs',
      'Test runner',
      'Search',
      'Read',
      'Patch',
      'Repro',
      'Refactor',
      'Run tests',
      'Review',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-agent-flame-graph"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{\`.ex-agent-flame-graph{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-flame-graph *{box-sizing:border-box;min-width:0}
.ex-agent-flame-graph :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-flame-graph :is(button,select,summary){cursor:pointer}
.ex-agent-flame-graph button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-flame-graph button:hover,.ex-agent-flame-graph button[aria-pressed=true]{background:#8883}
.ex-agent-flame-graph button:disabled{opacity:.4;cursor:default}
.ex-agent-flame-graph .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-flame-graph .primary:hover{opacity:.84}
.ex-agent-flame-graph .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-flame-graph .r+.r{margin-top:9px}
.ex-agent-flame-graph .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-flame-graph .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-flame-graph .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-flame-graph .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-flame-graph .tabs button[aria-pressed=true],.ex-agent-flame-graph .tabs button:hover{color:inherit;background:#8883}
.ex-agent-flame-graph small,.ex-agent-flame-graph .quiet{color:var(--dim);font-weight:430}
.ex-agent-flame-graph small{font-size:11.5px}
.ex-agent-flame-graph .push{margin-left:auto}
.ex-agent-flame-graph .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-flame-graph hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-flame-graph progress{accent-color:var(--blue)}
.ex-agent-flame-graph :is(h2,h3,p){margin:0}
.ex-agent-flame-graph button svg{flex:none}
.ex-agent-flame-graph option{background:var(--plate)}
@container(max-width:620px){.ex-agent-flame-graph .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-flame-graph .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-flame-graph *{animation:none!important;transition:none!important}}
.ex-agent-flame-graph .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-flame-graph .line+.line{border-top:1px solid var(--line)}.ex-agent-flame-graph button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-flame-graph .strip{overflow:auto}.ex-agent-flame-graph .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-flame-graph .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-flame-graph .span{height:30px;display:flex;align-items:center}.ex-agent-flame-graph .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Ship v2.4</b>
          <span className="push" />
          <Tabs names="Time|Tokens|Cost" value={mode} set={M} />
        </Row>
        <hr />
        <Row>
          <small>
            {at < 0 ? 'Run · select a span' : runs[at] + ' · ' + (5 + at) + 's'}
          </small>
          <input
            type="search"
            className="push"
            placeholder="Filter calls"
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {['0s', '15s', '30s', '45s', '1m', '1m 15s'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = [0, 1, 20, 46, 31, 67, 3, 20, 48, 74, 80, 87, 91][
                  i
                ],
                width = [100, 18, 25, 54, 13, 32, 12, 10, 16, 24, 16, 12, 6][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div
                  key={s}
                  className="span"
                  style={{
                    position: 'absolute',
                    left: start + '%',
                    width: width + '%',
                    top: 40 + [0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 4, 5, 6][i] * 28,
                  }}
                >
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: 0,
                        width: '100%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {s}{' '}
                      {mode === 2
                        ? '$' + (width * 0.01).toFixed(2)
                        : mode
                          ? width + 'k'
                          : width + 's'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {at >= 0 && (
          <Tag>
            {runs[at]} · {agents[at % 6]} · {at === 8 ? 'Failed' : 'Complete'}
          </Tag>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle, Network } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function AgentFleet({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const members = [
    'Launch lead',
    'Support lead',
    'Release manager',
    'Market analyst',
  ]
  return (
    <div className="ex-agent-fleet" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-fleet{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-fleet *{box-sizing:border-box;min-width:0}
.ex-agent-fleet :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-fleet :is(button,select,summary){cursor:pointer}
.ex-agent-fleet button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-fleet button:hover,.ex-agent-fleet button[aria-pressed=true]{background:#8883}
.ex-agent-fleet button:disabled{opacity:.4;cursor:default}
.ex-agent-fleet .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-fleet .primary:hover{opacity:.84}
.ex-agent-fleet .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-fleet .r+.r{margin-top:9px}
.ex-agent-fleet .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-fleet .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-fleet .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-fleet .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-fleet .tabs button[aria-pressed=true],.ex-agent-fleet .tabs button:hover{color:inherit;background:#8883}
.ex-agent-fleet small,.ex-agent-fleet .quiet{color:var(--dim);font-weight:430}
.ex-agent-fleet small{font-size:11.5px}
.ex-agent-fleet .push{margin-left:auto}
.ex-agent-fleet .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-fleet hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-fleet progress{accent-color:var(--blue)}
.ex-agent-fleet :is(h2,h3,p){margin:0}
.ex-agent-fleet button svg{flex:none}
.ex-agent-fleet option{background:var(--plate)}
@container(max-width:620px){.ex-agent-fleet .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-fleet .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-fleet *{animation:none!important;transition:none!important}}
.ex-agent-fleet .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-fleet .line+.line{border-top:1px solid var(--line)}.ex-agent-fleet button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-fleet .strip{overflow:auto}.ex-agent-fleet .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-fleet .fleet{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px}@container(max-width:535px){.ex-agent-fleet .fleet{display:block}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Fleet</b>
          <span className="push" />
          <small>4 agents / 14 sub-agents · 7 running</small>
          <b>$4.86</b>
        </Row>
        <hr />
        <div className="fleet">
          <div>
            {members.map((s, i) => (
              <button
                className="line"
                key={s}
                aria-pressed={at === i}
                onClick={() => pick(i)}
              >
                <div style={{ flex: 1 }}>
                  <Row>
                    <Sparkle color={colors[i]} size={15} />
                    {s}
                    <span className="push" />
                    <Tag color={i === 3 ? '#29ba79' : colors[0]}>
                      {i === 3 ? 'Done' : 'Running'}
                    </Tag>
                  </Row>
                  <p style={{ margin: '8px 0' }}>
                    {
                      [
                        'Launch the new pricing page by Friday',
                        'Answer 48 open tickets in the queue',
                        'Ship version 2.4 to the App Store',
                        'Write the weekly competitor report',
                      ][i]
                    }
                  </p>
                  <small>
                    {
                      ['1 needs you', '2/4 running', '1 failed', 'All 3 done'][
                        i
                      ]
                    }{' '}
                    · \${[2.16, 1.21, 0.62, 0.87][i]}
                  </small>
                </div>
              </button>
            ))}
          </div>
          <div>
            {at < 0 ? (
              <small>─</small>
            ) : (
              <div className="box">
                <b>{members[at]}</b>
                <hr />
                {[
                  ['Design', 'Copy', 'QA'],
                  ['Triage', 'Billing', 'Product', 'Help'],
                  ['Build', 'Sign', 'Review', 'Deploy'],
                  ['Search', 'Compare', 'Write'],
                ][at].map((s, i) => (
                  <div className="line" key={s}>
                    <Network size={15} />
                    {s}
                    <small className="push">
                      {at === 3 || i === 0 ? 'Complete' : 'In progress'}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'

import React, { useState } from 'react'
import {
  X,
  Workflow,
  UserRound,
  BookText,
  Hash,
  Asterisk,
  Search,
  SquareCode,
  GitBranch,
  Database,
  Orbit,
  CreditCard,
  Sparkles,
  Check,
} from 'lucide-react'

const nodes = [
  ['You', 34, 12, UserRound, '#eaeaf1', '', 'Sent the release brief'],
  ['Notion', 60, 12, BookText, '#eaeaf1', '', 'Shared the project brief'],
  ['Slack', 10, 32, Hash, '#4fccaf', '', 'Posted the summary'],
  [
    'Writer',
    34,
    32,
    Asterisk,
    '#f59163',
    'Sonnet 5.5',
    'Drafted the release notes',
  ],
  ['Researcher', 66, 32, Asterisk, '#f59163', 'Sonnet 5.5', 'Read six sources'],
  ['Web search', 90, 32, Search, '#52a8f3', '', 'Ran four queries'],
  [
    'Orchestrator',
    50,
    48,
    Asterisk,
    '#f59163',
    'Opus 5.5',
    'Coordinating the release',
  ],
  ['Stripe', 10, 65, CreditCard, '#a993ff', '', 'Retrieved the plan limits'],
  ['Coder', 34, 65, SquareCode, '#e2e2e4', 'GPT-5', 'Updated checkout'],
  ['Analyst', 66, 65, Sparkles, '#609dff', 'Gemini 3.8', 'Verifying revenue'],
  ['HubSpot', 90, 65, Orbit, '#f39062', '', 'Failed to sync 42 contacts'],
  ['GitHub', 34, 85, GitBranch, '#e2e2e4', '', 'Opened PR #482'],
  ['Database', 66, 85, Database, '#46cbbc', '', 'Read 234 rows'],
]
const links = [
  [0, 6, 0, 'M34 12H47Q49 12 49 15V48'],
  [1, 4, 1, 'M60 12H64Q66 12 66 15V32'],
  [2, 3, 0],
  [3, 6, 1, 'M34 32H40Q42 32 42 35V45Q42 48 44 48H50'],
  [4, 6, 1, 'M66 32H60Q58 32 58 35V45Q58 48 56 48H50'],
  [4, 5, 0],
  [7, 8, 2],
  [8, 11, 0],
  [6, 8, 0, 'M50 48H44Q42 48 42 51V62Q42 65 40 65H34'],
  [6, 9, 0, 'M50 48H56Q58 48 58 51V62Q58 65 60 65H66'],
  [9, 10, 3],
  [9, 12, 1],
]
const types = [
  ['Call', '#68aaff'],
  ['Answer', '#66ca9a'],
  ['Needs you', '#f4bc63'],
  ['Failed', '#fd797b'],
]
export default function AgentGraph() {
  const [selected, select] = useState(-1),
    [filter, show] = useState(-1)
  function active([a, b, t]) {
    return (
      (filter < 0 || t === filter) &&
      (selected < 0 || a === selected || b === selected)
    )
  }
  return (
    <div className="diagram-graph">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <Workflow size={15} color="#62b6fc" />
          <b>Agent graph</b>
          <small className="push">5 agents</small>
          <small>7 tools</small>
          <small>36 calls/min</small>
          <b>$0.32</b>
        </div>
        <div className="scene">
          <svg
            className="wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {links.map(([a, b, t, d], i) => (
              <path
                key={i}
                d={
                  d ||
                  'M' +
                    nodes[a][1] +
                    ' ' +
                    nodes[a][2] +
                    ' L' +
                    nodes[b][1] +
                    ' ' +
                    nodes[b][2]
                }
                vectorEffect="non-scaling-stroke"
                fill="none"
                stroke={types[t][1]}
                strokeWidth={selected < 0 && filter < 0 ? 1 : 1.7}
                opacity={
                  active(links[i])
                    ? selected < 0 && filter < 0
                      ? 0.55
                      : 1
                    : 0.12
                }
              />
            ))}
          </svg>
          {nodes.map(([name, x, y, Icon, color, model], i) => (
            <button
              type="button"
              key={name}
              className={'vertex ' + (i === 6 ? 'hub' : model ? 'agent' : '')}
              style={{
                left: x + '%',
                top: y + '%',
                opacity: links.some(
                  (edge) => active(edge) && edge.slice(0, 2).includes(i),
                )
                  ? 1
                  : 0.42,
              }}
              aria-pressed={selected === i}
              onClick={() => {
                select(i === selected ? -1 : i)
                show(-1)
              }}
            >
              <Icon
                color={color}
                size={i === 6 ? '2.35em' : model ? '2em' : '1.45em'}
              />
              {model && i !== 6 && (
                <Check size="1.15em" strokeWidth={3} className="complete" />
              )}
              <span className={i < 2 ? 'above' : 'below'}>
                {name}
                {model && <small>{model}</small>}
              </span>
            </button>
          ))}
        </div>
        <div className="legend">
          {types.map(([name, color], i) => (
            <button
              type="button"
              key={name}
              onClick={() => {
                show(filter === i ? -1 : i)
                select(-1)
              }}
              aria-pressed={filter === i}
            >
              <i style={{ background: color }} />
              {name}
            </button>
          ))}
        </div>
        {selected >= 0 && (
          <div className="summary">
            <b>{nodes[selected][0]}</b>
            {nodes[selected][6]}
            <button
              type="button"
              aria-label="Close details"
              onClick={() => select(-1)}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.diagram-graph {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  max-width: 635px;
  .scene {
    height: clamp(355px, 68cqw, 430px);
    font-size: clamp(10px, 2.12cqw, 12.5px);
    background: radial-gradient(ellipse at center, #28334355, transparent 50%);
  }
  .vertex {
    display: grid;
    place-items: center;
    position: absolute;
    transform: translate(-50%, -50%);
    width: 2.85em;
    height: 2.85em;
    background: #27272b;
    border: 1px solid #37373d;
    box-shadow: 0 3px 7px #0004;
    border-radius: 0.8em;
    transition: opacity 0.2s;
  }
  .vertex.agent {
    width: 3.48em;
    height: 3.48em;
    background: #2b2b2f;
  }
  .vertex.hub {
    width: 4em;
    height: 4em;
    background: #2a2c32;
    box-shadow:
      0 2px 12px #0005,
      0 0 35px #499ffa22;
  }
  .vertex:hover,
  .vertex[aria-pressed="true"] {
    border-color: var(--blue);
    background: #263342;
    opacity: 1 !important;
    z-index: 1;
  }
  .vertex span {
    position: absolute;
    white-space: nowrap;
    line-height: 1.24;
    text-shadow:
      0 1px 2px #1d1d20,
      0 0 4px #1d1d20;
  }
  .vertex small {
    display: block;
    font-weight: 450;
  }
  .below {
    top: calc(100% + 0.5em);
  }
  .above {
    bottom: calc(100% + 0.5em);
  }
  .complete {
    position: absolute;
    top: -0.35em;
    right: -0.35em;
    background: #214336;
    border-radius: 50%;
    color: #74d7a1;
    padding: 0.15em;
  }
  .legend {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.35em;
    margin-top: 1em;
  }
  .legend button {
    display: flex;
    align-items: center;
    gap: 0.45em;
    color: var(--dim);
    padding: 0.5em;
  }
  .legend button[aria-pressed="true"],
  .legend button:hover {
    color: var(--fg);
    background: #ffffff0c;
  }
  .legend i {
    width: 1.2em;
    height: 2px;
  }
  @container (max-width:430px) {
    .legend button {
      padding: 0.25em;
    }
    .vertex.agent {
      width: 3.1em;
      height: 3.1em;
    }
    .title {
      gap: 0.5em;
    }
    .vertex span {
      letter-spacing: -0.04em;
    }
    .vertex:nth-of-type(6) span {
      right: -1.2em;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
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
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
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
  {
    name: 'Researcher',
    model: 'Opus 5.5 · $1.33',
    description: 'Find the sources, pull the facts and decide the angle.',
    status: '',
    x: 16,
    y: 19,
    width: 32,
    info: '12 sources and 4 references',
  },
  {
    name: 'Writer',
    model: 'GPT-5 · $0.62',
    description: 'Turn the brief into a first draft in the team’s voice.',
    status: '',
    x: 50,
    y: 19,
    width: 32,
    info: 'Drafted 1,092 words',
  },
  {
    name: 'Reviewer',
    model: 'Gemini Pro',
    description: 'Checks every claim against its source before it ships.',
    status: 'Working',
    x: 84,
    y: 19,
    width: 32,
    info: 'Checking claims against 12 sources',
  },
  {
    name: 'Researcher → Writer',
    model: '4 handoffs',
    description:
      'Reply to churned team\\nHigh priority · 12 sources\\nSupport macro for refunds\\n50 examples · refund policy',
    status: '',
    x: 33,
    y: 72,
    width: 31,
    info: 'Sources attached to each brief',
  },
  {
    name: 'Writer → Reviewer',
    model: '4 handoffs',
    description:
      'Reply to churned team\\nDraft v1 · 1,092 words\\nSupport macro for refunds\\nMacro draft · warm tone',
    status: '',
    x: 67,
    y: 72,
    width: 31,
    info: 'Reviewer received the first draft',
  },
]
const links = [
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
]

export default function AgentHandoff() {
  const [selected, select] = useState(-1)
  const [sent, send] = useState(false)
  return (
    <div className="local-agent-handoff">
      <style>{styles}</style>
      <div className="surface">
        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b>
                  {model && <small>{model}</small>}
                </div>
                {status && (
                  <Badge
                    color={
                      /Working|Running|Calling|Sorting|Active/.test(status)
                        ? colors[0]
                        : /Done|Pass/.test(status)
                          ? colors[5]
                          : /Needs|Review|Blocking|Waiting/.test(status)
                            ? colors[3]
                            : '#acacb2'
                    }
                  >
                    {status}
                  </Badge>
                )}
              </div>
              {description && <div className="desc">{description}</div>}
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected === 3 && (
              <button type="button" className="chip" onClick={() => send(true)}>
                {sent ? 'Sent' : 'Pass to reviewer'}
              </button>
            )}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-handoff {
  width: 100%;
  max-width: 738px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .blue {
    color: var(--blue);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 32em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 36.8em;
    }
  }
  .node .desc {
    line-height: 1.9;
  }
  .node {
    background: #1b1b1e;
  }
  .node:nth-of-type(n + 4) .desc {
    padding: 0.7em;
    background: #242427;
  }
  .edges path {
    stroke: var(--blue);
  }
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }

  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Sparkle,
  Bot,
  PanelsLeftBottom,
  List,
  MessageSquare,
  Wrench,
  Check,
  AlertTriangle,
  RotateCcw,
  Ban,
} from 'lucide-react'

const initial = [
  {
    id: 1,
    title: 'Migrate users table',
    text: 'Split accounts and profiles. Staging checks passed.',
    model: 'Opus 5.5',
    time: '6m 14s',
    messages: 9,
    tools: 14,
    status: 'waiting',
    steps: [
      'Mapped schema and relations',
      'Prepared migration',
      'Dry run passed on staging',
      'Confirm production change',
    ],
  },
  {
    id: 2,
    title: 'Clean up CRM contacts',
    text: 'Review possible duplicates before merging records.',
    model: 'Sonnet 4.6',
    time: '2m',
    messages: 2,
    tools: 6,
    status: 'failed',
    steps: ['Imported contacts', 'Merge requires confirmation'],
  },
  {
    id: 3,
    title: 'Review PR #482',
    text: 'Checking billing webhooks and running the test suite.',
    model: 'Opus 5.5',
    time: '3m 42s',
    messages: 12,
    tools: 21,
    status: 'running',
    steps: ['Fetched pull request', 'Running unit tests'],
  },
  {
    id: 4,
    title: 'Release notes v2.4',
    text: 'Grouping merged changes by feature and owner.',
    model: 'Sonnet 4.6',
    time: '1m 8s',
    messages: 4,
    tools: 5,
    status: 'running',
    steps: ['Loaded release history', 'Grouping changes'],
  },
  {
    id: 5,
    title: 'Weekly metrics digest',
    text: 'Combined metrics from three dashboards into one summary.',
    model: 'Haiku 4.5',
    time: '18s',
    messages: 1,
    tools: 8,
    status: 'done',
    steps: ['Read dashboards', 'Generated summary'],
  },
]
const columns = ['Needs you', 'Running', 'Done']
const group = (status) =>
  ['waiting', 'failed'].includes(status) ? 0 : status === 'running' ? 1 : 2
const icons = {
  waiting: AlertTriangle,
  failed: AlertTriangle,
  running: Sparkle,
  done: Check,
  rejected: Ban,
}
const colors = {
  waiting: '#f1b353',
  failed: '#e06452',
  running: '#60afff',
  done: '#55bf8d',
  rejected: '#aaa',
}

export default function AgentInbox({ initialTasks = initial, onAction }) {
  const [tasks, set] = useState(initialTasks)
  const [board, layout] = useState(true)
  const [expanded, toggle] = useState(tasks[0]?.id)
  function change(task, status) {
    set((prev) => prev.map((t) => (t.id === task.id ? { ...t, status } : t)))
    toggle(null)
    onAction?.(task.id, status)
  }
  return (
    <div className="inbox-example">
      <style>{\`
 .inbox-example{color:light-dark(#17171b,#edecef);width:100%;font:500 12px/1.4 'Inter Variable',sans-serif;container-type:inline-size;--quiet:light-dark(#636366,#98989d);--base:light-dark(#eeeef1,#19191b);--surface:light-dark(white,#202022)}
 .inbox-example *{box-sizing:border-box}
 .inbox-example :is(header,footer){padding:0;height:auto}
 .inbox-example .ix-row,.inbox-example button{display:flex;align-items:center;gap:6px}
 .inbox-example button{border:none;background:none;color:inherit;font:inherit;cursor:pointer;padding:5px 8px;border-radius:6px}
 .inbox-example button:hover{filter:brightness(1.2);text-decoration:underline}
 .inbox-example .ix-toggle{padding:3px;background:var(--base);border-radius:9px;gap:0;color:var(--quiet)}
 .inbox-example button[aria-pressed=true]{background:var(--surface);color:light-dark(#17171b,#eee)}
 .inbox-example .ix-cols{display:grid;gap:8px;align-items:start}
 .inbox-example .ix-board{grid-template-columns:repeat(3,minmax(0,1fr))}
 .inbox-example .ix-lane{padding:5px;border-radius:11px;background:var(--base);min-width:0}
 .inbox-example .ix-label{padding:6px 8px;letter-spacing:1px;font-size:10px;text-transform:uppercase;color:var(--quiet)}
 .inbox-example .ix-count{background:#8882;padding:0 5px;border-radius:5px;margin-left:auto}
 .inbox-example .ix-item{background:var(--surface);border-radius:9px;box-shadow:0 1px 3px #0002;overflow-wrap:anywhere}
 .inbox-example .ix-item+.ix-item{margin-top:5px}
 .inbox-example button.ix-summary{padding:11px;display:block;width:100%;text-align:left}
 .inbox-example .ix-desc{margin:6px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--quiet);font-weight:430}
 .inbox-example .ix-meta{color:var(--quiet);font-size:11px;gap:4px}
 .inbox-example .ix-history{padding:10px 12px;border-top:1px solid #8882;color:var(--quiet)}
 .inbox-example ol{padding-left:17px;line-height:1.5}
 .inbox-example li{color:inherit;line-height:1.5}
 .inbox-example .ix-primary{background:light-dark(#222,#eee);color:light-dark(white,#181818)}
 @container(max-width:545px){.inbox-example .ix-board{grid-template-columns:1fr}.inbox-example .ix-crumb{display:none}}
 \`}</style>
      <div
        className="ix-row"
        style={{ justifyContent: 'space-between', marginBottom: 16 }}
      >
        <div>
          <span className="ix-crumb" style={{ color: 'var(--quiet)' }}>
            Agents　/　
          </span>
          Agent Inbox
        </div>
        <div className="ix-row ix-toggle">
          <button aria-pressed={board} onClick={() => layout(true)}>
            <PanelsLeftBottom size={13} />
            Board
          </button>
          <button aria-pressed={!board} onClick={() => layout(false)}>
            <List size={13} />
            List
          </button>
        </div>
      </div>
      <div className={'ix-cols ' + (board ? 'ix-board' : '')}>
        {columns.map((name, n) => {
          const entries = tasks.filter((t) => group(t.status) === n)
          return (
            <div key={name} className="ix-lane">
              <div className="ix-row ix-label">
                <Sparkle size={11} fill="#4ea5d7" color="#4ea5d7" />
                {name}
                <span className="ix-count">{entries.length}</span>
              </div>
              {entries.map((t) => {
                const Icon = icons[t.status]
                return (
                  <div className="ix-item" key={t.id}>
                    <button
                      type="button"
                      className="ix-summary"
                      aria-expanded={expanded === t.id}
                      onClick={() => toggle(expanded === t.id ? null : t.id)}
                    >
                      <span className="ix-row">
                        <Bot size={15} color="#bc90f7" />
                        {t.title}
                      </span>
                      <span className="ix-desc">{t.text}</span>
                      <span className="ix-row ix-meta">
                        <Icon size={12} color={colors[t.status]} />
                        {t.status === 'running' ? t.time : t.status}
                        <span style={{ flex: 1 }} />
                        <MessageSquare size={12} />
                        {t.messages}
                        <Wrench size={12} />
                        {t.tools}
                      </span>
                    </button>
                    {expanded === t.id && (
                      <div className="ix-history">
                        {t.model}
                        <ol>
                          {t.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                        <div
                          className="ix-row"
                          style={{ justifyContent: 'flex-end' }}
                        >
                          {t.status === 'waiting' && (
                            <>
                              <button onClick={() => change(t, 'rejected')}>
                                Reject
                              </button>
                              <button
                                className="ix-primary"
                                onClick={() => change(t, 'running')}
                              >
                                Approve
                              </button>
                            </>
                          )}
                          {t.status === 'failed' && (
                            <button
                              className="ix-primary"
                              onClick={() => change(t, 'running')}
                            >
                              <RotateCcw size={12} />
                              Retry
                            </button>
                          )}
                          {t.status === 'running' && (
                            <button onClick={() => change(t, 'done')}>
                              Mark done
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
