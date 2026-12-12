System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function AgentHandoffsScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function pill(text, i = 0) {
    return (
      <span className="tag" style={{ color: colors[i % colors.length] }}>
        {text}
      </span>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'You|Planner|Reviewer|Coder|Tester|Writer|Vercel'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-handoffs">
      <style>{\`.workspace-agent-handoffs{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-handoffs{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Handoffs') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Handoffs' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="bar">
            <b>Ship the billing fix</b>
            <button onClick={() => put('paused', !state.paused)}>
              {state.paused ? 'Resume' : 'Pause'} run
            </button>
          </div>
          <div className="">
            <div className="between" style={{ paddingLeft: '39%' }}>
              {Array.from({ length: 6 }, (_, j) => (
                <small key={j}>{j * 10}s</small>
              ))}
            </div>
            {data.map((x, j) => (
              <div
                className={'row ' + (selected === j ? 'active' : '')}
                key={j}
              >
                <button
                  className="item fill"
                  style={{ paddingBlock: 8 }}
                  onClick={() => put('selected', j)}
                >
                  <span style={{ width: '38%', paddingLeft: (j % 3) * 5 }}>
                    {x}
                  </span>
                  <div
                    className="fill"
                    style={{
                      background:
                        'repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)',
                    }}
                  >
                    <div
                      style={{
                        marginLeft: (j * 75) / data.length + '%',
                        width: 5 + ((j * 7) % 18) + '%',
                        height: 13,
                        borderRadius: 3,
                        background: colors[j % 6] + '55',
                        borderLeft: '2px solid ' + colors[j % 6],
                      }}
                    />
                  </div>
                  <small>
                    {state.paused ? 'Paused' : ((j * 2) % 9) + 1 + 's'}
                  </small>
                </button>
              </div>
            ))}
            <h3>Handoffs</h3>
            {data.slice(1).map((x, j) => (
              <div key={x} className="item">
                {data[j]} → {x}
                <span className="fill" />
                {j === 4 ? (
                  <button onClick={() => put('go', true)}>
                    {state.go ? 'Approved' : 'Approve'}
                  </button>
                ) : (
                  pill('Delivered', 2)
                )}
              </div>
            ))}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Northwind ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Handoffs</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Plus,
  Check,
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function AgentSkillsScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function toggle(key, initial = false) {
    let on = state[key] ?? initial
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={key}
        className="toggle"
        onClick={() => put(key, !on)}
      />
    )
  }
  function tabs(labels, key = 'tab') {
    return (
      <div className="row wrap" style={{ gap: 2 }}>
        {labels.split('|').map((x, i) => (
          <button
            key={x}
            aria-pressed={(state[key] || 0) === i}
            className={(state[key] || 0) === i ? 'active' : 'ghost'}
            onClick={() => put(key, i)}
          >
            {x}
          </button>
        ))}
      </div>
    )
  }
  function search(label = 'Search…') {
    return (
      <input
        type="search"
        style={{ width: 175 }}
        placeholder={label}
        aria-label={label}
        value={state.query || ''}
        onChange={(e) => put('query', e.target.value)}
      />
    )
  }
  function bars(n = 22, i = 0, height = 80) {
    return (
      <div className="row" style={{ height, alignItems: 'end', gap: 4 }}>
        {Array.from({ length: n }, (_, j) => (
          <div
            key={j}
            className="fill"
            style={{
              height:
                12 + Math.abs(Math.sin(j * 35 + 4) * 50) + (j * 27) / n + '%',
              background: colors[i],
              opacity: j < n / 2 ? 0.35 : 0.85,
              borderRadius: 2,
            }}
          />
        ))}
      </div>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Brand voice|Weekly report|Meeting notes|Deep research|Competitor watch|Code review|Release notes|Spreadsheet analysis|Chart maker'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  const roles =
    'Writes in Fieldwork’s tone, warm and direct.|Turns a week of work into a one-page update.|Writes clear notes from a call.|Reads widely, checks sources.|Compares changes across sites.|Reviews code and flags risks.|Writes release notes.|Cleans a sheet, finds trends.|Turns data into a chart.'.split(
      '|',
    )
  const status = (j) =>
    state[data[j]] ? ['Paused', 3] : j < 2 ? ['Working', 1] : ['Idle', 2]
  return (
    <div className="workspace-agent-skills">
      <style>{\`.workspace-agent-skills{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-skills{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={(state.nav || 'Skills') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Skills' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="bar">
            <b>Skills</b>
            {search('Search skills…')}
            <button className="primary" onClick={() => put('dialog', true)}>
              <Plus size={13} />
              New skill
            </button>
            {state.dialog && (
              <div className="pop">
                <form
                  className="box stack"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (state.name?.trim())
                      setState((s) => ({
                        ...s,
                        added: [...(s.added || []), s.name.trim()],
                        selected: data.length,
                        dialog: false,
                        name: '',
                        query: '',
                        tab: 0,
                      }))
                  }}
                >
                  <h2>New skill</h2>
                  <input
                    autoFocus
                    aria-label="Name"
                    placeholder="Name"
                    required
                    value={state.name || ''}
                    onChange={(e) => put('name', e.target.value)}
                  />
                  <div className="between">
                    <button type="button" onClick={() => put('dialog', false)}>
                      Cancel
                    </button>
                    <button className="primary">Create</button>
                  </div>
                </form>
              </div>
            )}
          </div>
          {tabs('All|Writing|Research|Engineering|Data|Documents')}
          <h3>Installed</h3>
          <div className="grid" style={{ '--unit': '150px' }}>
            {data.map((x, j) =>
              !matches(x) || (tab && j % 5 !== tab - 1) ? null : (
                <div className="box stack" key={j}>
                  <div className="row">
                    <button
                      className="item fill"
                      style={{ padding: 0 }}
                      onClick={() => put('selected', j)}
                    >
                      {mark(x, j)}
                      <b>{x}</b>
                    </button>
                    {toggle(x, j !== 2)}
                  </div>
                  <button
                    className="item"
                    style={{ padding: 0 }}
                    onClick={() => put('selected', j)}
                  >
                    <small>{roles[j] || 'Ready to configure'}</small>
                  </button>
                  <div className="between">
                    <small>{j % 2 ? 'Built-in' : 'Yours'}</small>
                    <small>{38 - j * 3} runs</small>
                  </div>
                </div>
              ),
            )}
          </div>
          <h3>Discover</h3>
          <div className="grid">
            {[
              'PDF forms',
              'Translate & localize',
              'Slide deck',
              'Invoice extraction',
              'Inventory analysis',
              'Move to tasks',
            ].map((x) => (
              <button
                className="item box"
                key={x}
                disabled={data.includes(x)}
                onClick={() => put('added', [...(state.added || []), x])}
              >
                {data.includes(x) ? <Check size={14} /> : <Plus size={14} />}{' '}
                {x}
              </button>
            ))}
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p className="sub">{roles[selected]}</p>
          <h3>Runs · Last two weeks</h3>
          {bars(14, selected % 5)}
          <h3>When it steps in</h3>
          <textarea
            rows={4}
            aria-label="Instructions"
            value={state['text' + current] ?? roles[selected] ?? ''}
            onChange={(e) => put('text' + current, e.target.value)}
          />
          <h3>Recent runs</h3>
          <p>Weekly update</p>
          <p>Onboarding emails</p>
        </aside>
        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Fieldwork ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Skills</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Plus,
  Check,
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
  Circle,
} from 'lucide-react'

export default function AgentTasksScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function pill(text, i = 0) {
    return (
      <span className="tag" style={{ color: colors[i % colors.length] }}>
        {text}
      </span>
    )
  }
  function tabs(labels, key = 'tab') {
    return (
      <div className="row wrap" style={{ gap: 2 }}>
        {labels.split('|').map((x, i) => (
          <button
            key={x}
            aria-pressed={(state[key] || 0) === i}
            className={(state[key] || 0) === i ? 'active' : 'ghost'}
            onClick={() => put(key, i)}
          >
            {x}
          </button>
        ))}
      </div>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-tasks">
      <style>{\`.workspace-agent-tasks{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-tasks{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={(state.nav || 'Tasks') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Tasks' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="bar">
            <b>Tasks</b>
            {tabs('Active|Done')}
            <span className="fill" />
            <button className="primary" onClick={() => put('dialog', true)}>
              <Plus size={13} />
              New task
            </button>
            {state.dialog && (
              <div className="pop">
                <form
                  className="box stack"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (state.name?.trim())
                      setState((s) => ({
                        ...s,
                        added: [...(s.added || []), s.name.trim()],
                        selected: data.length,
                        dialog: false,
                        name: '',
                        query: '',
                        tab: 0,
                      }))
                  }}
                >
                  <h2>New task</h2>
                  <input
                    autoFocus
                    aria-label="Name"
                    placeholder="Name"
                    required
                    value={state.name || ''}
                    onChange={(e) => put('name', e.target.value)}
                  />
                  <div className="between">
                    <button type="button" onClick={() => put('dialog', false)}>
                      Cancel
                    </button>
                    <button className="primary">Create</button>
                  </div>
                </form>
              </div>
            )}
          </div>
          <div className="stack">
            {data.map((x, j) =>
              tab && j % 3 === 2 ? null : (
                <React.Fragment key={j}>
                  {j % 3 === 0 && (
                    <div
                      className="soft"
                      style={{ padding: 7, borderRadius: 6 }}
                    >
                      {['Northwind', 'Platform', 'Studio'][j / 3] ||
                        'New tasks'}
                    </div>
                  )}
                  <button
                    className={'item ' + (selected === j ? 'active' : '')}
                    onClick={() => put('selected', j)}
                  >
                    <Circle size={13} color={colors[j % 4]} />
                    <span>{x}</span>
                    <span className="sub fill">
                      {
                        [
                          'Picking a queue',
                          'Choosing an empty state',
                          'Ready to send',
                          'Writing the draft',
                        ][j % 4]
                      }
                    </span>
                    {state[x]
                      ? pill(state[x], 2)
                      : j % 2 === 0 && pill('Needs you', 3)}
                    <small>{j + 1}h</small>
                  </button>
                </React.Fragment>
              ),
            )}
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p className="sub">
            Process events in order, keep a copy for replay and handle bursts up
            to 20k a minute.
          </p>
          <h3>Needs you</h3>
          <p>Use a durable queue for the incoming events?</p>
          {state[current] ? (
            pill(state[current], 2)
          ) : (
            <div className="row">
              <button onClick={() => put(current, 'Rejected')}>Reject</button>
              <button
                className="primary"
                onClick={() => put(current, 'Approved')}
              >
                <Check size={13} />
                Approve
              </button>
            </div>
          )}
          <h3>Steps</h3>
          {[
            'Draft the exact schema',
            'Load test at 20k a minute',
            'Pick a queue',
            'Deploy to staging',
          ].map((x, i) => (
            <div className="row" key={x}>
              {i < 2 || state[current] === 'Approved' ? (
                <Check size={13} color="var(--blue)" />
              ) : (
                <Circle size={12} />
              )}{' '}
              {x}
            </div>
          ))}
          <h3>Artifacts</h3>
          <div className="row wrap">
            {pill('ingest-design.md')} {pill('load-test-results.csv', 2)}{' '}
            {pill('events.json', 3)}
          </div>
        </aside>
        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Fieldwork ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Tasks</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  Plus,
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
  ArrowUp,
  Sparkles,
} from 'lucide-react'

export default function AgentThreadScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function pill(text, i = 0) {
    return (
      <span className="tag" style={{ color: colors[i % colors.length] }}>
        {text}
      </span>
    )
  }
  function toggle(key, initial = false) {
    let on = state[key] ?? initial
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={key}
        className="toggle"
        onClick={() => put(key, !on)}
      />
    )
  }
  function choose(key, options) {
    return (
      <select
        aria-label={key}
        value={state[key] ?? options.split('|')[0]}
        onChange={(e) => put(key, e.target.value)}
      >
        {options.split('|').map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  }
  function send(hint = 'Ask anything…') {
    return (
      <>
        <div className="stack">
          {(state.messages || []).map((x, i) => (
            <div className="stack" key={i}>
              <div className="box soft" style={{ alignSelf: 'end' }}>
                {x}
              </div>
              <p>{answer(x)}</p>
            </div>
          ))}
        </div>
        <form
          className="box stack"
          style={{ marginTop: 'auto' }}
          onSubmit={(e) => {
            e.preventDefault()
            if (state.draft?.trim())
              setState((s) => ({
                ...s,
                draft: '',
                messages: [...(s.messages || []), s.draft.trim()],
              }))
          }}
        >
          <input
            style={{ background: 'transparent' }}
            aria-label="Message"
            placeholder={hint}
            value={state.draft || ''}
            onChange={(e) => put('draft', e.target.value)}
          />
          <div className="row">
            <button
              type="button"
              className="ghost"
              onClick={() => put('tools', !state.tools)}
            >
              <Plus size={14} />{' '}
              {state.tools ? 'Hide tools' : 'Request approval'}
            </button>
            <span className="fill" />
            {choose('Model', 'Auto|Sonnet|GPT')}
            <button type="submit" aria-label="Send message">
              <ArrowUp size={14} />
            </button>
          </div>
          {state.tools && (
            <div className="between">
              Web search {toggle('Web search', true)} Read files{' '}
              {toggle('Files')}
            </div>
          )}
        </form>
      </>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const answer = (x) =>
    'I’ve added “' +
    x +
    '” to the working notes. You can review the updated brief here.'
  return (
    <div className="workspace-agent-thread">
      <style>{\`.workspace-agent-thread{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-thread{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={(state.nav || 'Thread') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Thread' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div
            className="stack"
            style={{
              margin: '0 auto',
              maxWidth: 650,
              minHeight: '100%',
              padding: '2%',
            }}
          >
            <div
              className="box soft"
              style={{ alignSelf: 'end', maxWidth: '80%' }}
            >
              Morning, Northwind wants the ingest pipeline, the client dashboard
              and the weekly update. Keep the API migration moving too.
            </div>
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              I split it into four tasks and started them side by side. I’ll ask
              when a decision is needed.
            </p>
            {['Client dashboard', 'API migration'].map((x, j) => (
              <button
                key={x}
                className="item box"
                onClick={() => put(x, !state[x])}
              >
                {mark(x, j)}
                {x}
                <span className="fill" />
                {state[x] ? 'In progress · 3 steps complete' : 'Open'}
              </button>
            ))}
            <div
              className="box soft"
              style={{ alignSelf: 'end', maxWidth: '80%' }}
            >
              How did the ingest load test go?
            </div>
            <p>
              It passed at 20k events per minute. The p95 latency stayed under
              100 ms.
            </p>
            {pill('load-test-results.csv', 2)}
            {send()}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Fieldwork ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Thread</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function AgentToolCallsScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function pill(text, i = 0) {
    return (
      <span className="tag" style={{ color: colors[i % colors.length] }}>
        {text}
      </span>
    )
  }
  function meter(value, i = 0) {
    return (
      <div className="rail">
        <span
          style={{ width: value + '%', background: colors[i % colors.length] }}
        />
      </div>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Ops agent|Web|Files|Notion|Stripe|Linear|Slack|Gmail'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  const coordinates = [
    [50, 66],
    [14, 190],
    [38, 190],
    [62, 190],
    [86, 190],
    [26, 290],
    [50, 290],
    [74, 290],
  ]
  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
    [0, 7],
  ]
  const descriptions = [
    '7 connected tools',
    'Search invoices',
    'Read CSV',
    'Update workspace',
    'Read payments',
    'Track open issues',
    'Post to #billing',
    'Send receipt',
  ]
  const stages = [
    'Needs you',
    'Done',
    'Done',
    'Done',
    'Done',
    'Ready',
    'Failed',
    'Pending',
  ]

  const progress = (i) =>
    state.running
      ? 'Running'
      : state.done
        ? 'Done'
        : state['fixed' + data[i]]
          ? 'Approved'
          : stages[i] || 'Action'
  const tone = (i) =>
    ['Done', 'Connected', 'Approved', 'Found', 'Traced', 'Action'].includes(
      progress(i),
    )
      ? 'var(--green)'
      : ['Needs you', 'Set up', 'Pending', 'Blocked', 'Failed'].includes(
            progress(i),
          )
        ? 'var(--orange)'
        : progress(i) === 'Queued'
          ? 'var(--sub)'
          : colors[i % colors.length]

  return (
    <div className="workspace-agent-tool-calls">
      <style>{\`.workspace-agent-tool-calls{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
& .details{order:-1;width:26%}& .side{order:-2}
& .canvas-scroll{overflow:auto;flex:none;margin:auto 0;scrollbar-width:thin;scrollbar-color:var(--line) transparent}
& .flow{position:relative;isolation:isolate;margin:0 auto}
& .flow svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:-1}
& .flow .node{position:absolute;transform:translate(-50%,-50%);display:grid;justify-content:stretch;text-align:left;gap:4px;background:var(--tile);box-shadow:0 3px 8px #0002,inset 0 1px #ffffff08;border:1px solid var(--line);border-radius:9px;height:74px;padding:9px 10px}
& .flow .node:hover{background:var(--high)}
& .flow .node[aria-pressed=true]{border-color:var(--blue);box-shadow:0 0 0 3px #2687ff1f}
& .node strong,& .node small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& .node .led{width:6px;height:6px;background:currentColor;box-shadow:0 0 7px currentColor;flex:none;border-radius:50%}
& .node small{font-size:max(10px,.85em)}
& .node .type{font-weight:650;font-size:.77em;letter-spacing:.04em;text-transform:uppercase}
& .trail{border-top:1px solid var(--line);border-radius:8px;background:var(--tile);padding:13px 16px;gap:8px}
& .trail input{background:var(--page);border:1px solid var(--line)}
& .trail .item{padding-block:4px}
& .running path{stroke-dasharray:6 5;animation:routeFlow 1s linear infinite}
@keyframes routeFlow{to{stroke-dashoffset:-22}}
@media(prefers-reduced-motion:reduce){& .running path{animation:none}}
@container(max-width:760px){& .canvas-scroll{max-width:100%}& .details{width:100%;order:1}}
}[data-theme=light] .workspace-agent-tool-calls{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Tool Calls') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Tool Calls' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body dots stack">
          <div className="between">
            <b>Ops agent</b>
            <div className="row">
              <button
                aria-label="Zoom out"
                onClick={() =>
                  put('zoom', Math.max(65, (state.zoom || 100) - 10))
                }
              >
                −
              </button>
              <button
                aria-label="Zoom in"
                onClick={() =>
                  put('zoom', Math.min(120, (state.zoom || 100) + 10))
                }
              >
                +
              </button>
              <button
                className="primary"
                onClick={() => {
                  put('running', true)
                  put('done', false)
                  setTimeout(() => {
                    put('running', false)
                    put('done', true)
                  }, 1800)
                }}
                disabled={state.running}
              >
                {state.running ? 'Running…' : 'Run'}
              </button>
            </div>
          </div>
          <div className="canvas-scroll">
            <div
              className={'flow ' + (state.running ? 'running' : '')}
              style={{
                width: '100%',
                minWidth: 635,
                height: 365,
                zoom: (state.zoom || 100) / 100,
              }}
            >
              <svg
                viewBox={'0 0 1000 ' + 365}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {edges.map(([from, to]) => {
                  const [a, y] = coordinates[from],
                    [b, z] = coordinates[to],
                    x = a * 10,
                    end = b * 10,
                    focus = selected === from || selected === to
                  const d =
                    'M' +
                    x +
                    ' ' +
                    y +
                    ' C' +
                    x +
                    ' ' +
                    (y + z) / 2 +
                    ' ' +
                    end +
                    ' ' +
                    (y + z) / 2 +
                    ' ' +
                    end +
                    ' ' +
                    z
                  return (
                    <path
                      key={from+'-'+to}
                      d={d}
                      fill="none"
                      stroke={
                        state.done
                          ? 'var(--green)'
                          : focus
                            ? tone(to)
                            : 'var(--sub)'
                      }
                      strokeOpacity={focus ? 0.75 : 0.48}
                      strokeWidth={focus ? 1.6 : 1.15}
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}
              </svg>
              {data.map((x, j) => (
                <button
                  key={j}
                  aria-pressed={selected === j}
                  className="node"
                  title={
                    x +
                    ' · ' +
                    (state[x] || descriptions[j] || 'Configure this step')
                  }
                  style={{
                    left: coordinates[j][0] + '%',
                    top: coordinates[j][1],
                    width: '21%',
                  }}
                  onClick={() => put('selected', j)}
                >
                  <div className="row type" style={{ color: tone(j), gap: 6 }}>
                    <span className="led" />
                    {progress(j)}
                  </div>
                  <strong>{x}</strong>
                  <small>
                    {state[x] || descriptions[j] || 'Configure this step'}
                  </small>
                </button>
              ))}
            </div>
          </div>
          <div className="trail stack">
            <div className="between">
              <b>Tool calls</b>
              <small>
                {current} · {progress(selected)}
              </small>
            </div>
            <div className="row">
              <input
                className="fill"
                aria-label="Step instructions"
                placeholder={descriptions[selected] || 'Step instructions'}
                value={state[current] || ''}
                onChange={(e) => put(current, e.target.value)}
              />
              <button onClick={() => put('fixed' + current, true)}>
                {state['fixed' + current] ? 'Approved' : 'Approve'}
              </button>
            </div>
            <div className="between">
              <small>TIME</small>
              <small>TOOL · INPUT</small>
              <small>STATUS</small>
            </div>
            {data.slice(1).map((x, j) => (
              <button
                className="item"
                key={x}
                onClick={() => put('selected', j + 1)}
              >
                <small>09:4{8 - j}:52</small>
                <b style={{ width: '18%' }}>{x}</b>
                <span className="fill sub">{descriptions[j + 1]}</span>
                <small style={{ color: tone(j + 1) }}>{progress(j + 1)}</small>
              </button>
            ))}
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Northwind ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Tool Calls</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function AgentUsageScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function meter(value, i = 0) {
    return (
      <div className="rail">
        <span
          style={{ width: value + '%', background: colors[i % colors.length] }}
        />
      </div>
    )
  }
  function tabs(labels, key = 'tab') {
    return (
      <div className="row wrap" style={{ gap: 2 }}>
        {labels.split('|').map((x, i) => (
          <button
            key={x}
            aria-pressed={(state[key] || 0) === i}
            className={(state[key] || 0) === i ? 'active' : 'ghost'}
            onClick={() => put(key, i)}
          >
            {x}
          </button>
        ))}
      </div>
    )
  }
  function bars(n = 22, i = 0, height = 80) {
    return (
      <div className="row" style={{ height, alignItems: 'end', gap: 4 }}>
        {Array.from({ length: n }, (_, j) => (
          <div
            key={j}
            className="fill"
            style={{
              height:
                12 + Math.abs(Math.sin(j * 35 + 4) * 50) + (j * 27) / n + '%',
              background: colors[i],
              opacity: j < n / 2 ? 0.35 : 0.85,
              borderRadius: 2,
            }}
          />
        ))}
      </div>
    )
  }
  function chart(n = 1, h = 165) {
    return (
      <svg
        width="100%"
        height={h}
        viewBox="0 0 600 180"
        preserveAspectRatio="none"
        role="img"
        aria-label="Weekly trend"
      >
        {[30, 75, 120, 165].map((y) => (
          <path
            key={y}
            d={'M0 ' + y + 'H600'}
            stroke="var(--line)"
            strokeWidth=".7"
          />
        ))}
        {Array.from({ length: n }, (_, i) => {
          let points = Array.from({ length: 13 }, (_, j) =>
            [
              j * 50,
              Math.min(
                170,
                Math.max(
                  8,
                  (n === 1 ? 148 : 46 + i * 27) -
                    j * (n === 1 ? 9 : 1.7) +
                    Math.sin(j * 0.84 + i * 2) * 12 +
                    Math.cos(j * 2.1) * 5 +
                    (state.tab || 0) * Math.cos(j) * 8,
                ),
              ),
            ].join(','),
          ).join(' ')
          return (
            <g key={i}>
              <polygon
                points={'0,180 ' + points + ' 600,180'}
                fill={colors[i]}
                opacity={n === 1 ? 0.08 : 0.025}
              />
              <polyline
                points={points}
                stroke={colors[i]}
                strokeWidth="1.55"
                fill="none"
              />
            </g>
          )
        })}
      </svg>
    )
  }
  function stats(labels) {
    return (
      <div className="grid" style={{ '--unit': '110px' }}>
        {labels.split('|').map((item, i) => {
          let [k, v, d] = item.split(':')
          return (
            <div className="box" key={k}>
              <small>{k}</small>
              <div className="row wrap">
                <h2>{v}</h2>
                <small
                  style={{
                    color: d?.startsWith('-') ? 'var(--red)' : 'var(--green)',
                  }}
                >
                  {d}
                </small>
              </div>
            </div>
          )
        })}
      </div>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Northwind|Platform|Evals|Internal'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-usage">
      <style>{\`.workspace-agent-usage{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-usage{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={(state.nav || 'Usage') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Usage' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="bar">
            <b>Usage · November</b>
          </div>
          <div className="stack center">
            <div className="box fill">
              <small>Spent in November</small>
              <h1>€270.88</h1>
              {chart(1, 150)}
              <div className="between">
                <small>Nov 1</small>
                <small>Today</small>
              </div>
              {stats('Tasks:158|Runs:1,248|Per task:€1.46|Tokens:46.3M')}
            </div>
            <div className="between">
              <h3>Where it went</h3>
              {tabs('Projects|Models')}
            </div>
            <div className="list">
              {(tab ? ['Sonnet', 'Opus', 'GPT-6', 'Gemini'] : data).map(
                (x, j) => (
                  <button
                    key={x}
                    className={'item ' + (state.selected === j ? 'active' : '')}
                    onClick={() => {
                      put('selected', j)
                    }}
                  >
                    {mark(x, j)}
                    <span className="fill">{x}</span>
                    <div className="fill">{meter(91 - j * 13, j)}</div>€
                    {[118.82, 82.18, 46.3, 23.6][j]}
                  </button>
                ),
              )}
            </div>
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <h1>€{[118.82, 82.18, 46.3, 23.6][selected]}</h1>
          {bars(27, 3)}
          <h3>What cost the most</h3>
          {[
            'Competitor scan',
            'Ingest pipeline',
            'Client dashboard',
            'Weekly update',
          ].map((x, j) => (
            <div key={x} className="between">
              {x}
              <b>€{31 - j * 6}.20</b>
            </div>
          ))}
        </aside>
        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Fieldwork ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Usage</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
  X,
  PanelLeft,
  LayoutGrid,
  Inbox,
  Layers,
  Folder,
  Users,
  Settings,
  UserRound,
  Clock,
} from 'lucide-react'

export default function AgentWorkloadScreen() {
  const [state, setState] = useState({})
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))
  const notify = (message) => put('notice', message)
  const colors = [
    '#379cfc',
    '#bb7af6',
    '#28b998',
    '#f5a550',
    '#ef6e98',
    '#748aff',
  ]
  function mark(name, i = 0) {
    const c = colors[i % colors.length]
    return (
      <span
        aria-hidden
        className="mark"
        style={{ color: c, background: c + '21' }}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    )
  }
  function meter(value, i = 0) {
    return (
      <div className="rail">
        <span
          style={{ width: value + '%', background: colors[i % colors.length] }}
        />
      </div>
    )
  }
  function heat(n = 36) {
    return (
      <div
        className="grid"
        style={{ gridTemplateColumns: 'repeat(' + n + ',1fr)', gap: 3 }}
      >
        {Array.from({ length: n * 7 }, (_, i) => (
          <div
            key={i}
            title={'Activity · ' + ((i * 73) % 95) + '%'}
            style={{
              aspectRatio: '1.08',
              borderRadius: 2,
              background: '#1396fe',
              opacity:
                0.12 +
                Math.abs(Math.cos(i * 22.2) * Math.sin(((i % n) * 3) / n)) *
                  0.87,
            }}
          />
        ))}
      </div>
    )
  }
  function stats(labels) {
    return (
      <div className="grid" style={{ '--unit': '110px' }}>
        {labels.split('|').map((item, i) => {
          let [k, v, d] = item.split(':')
          return (
            <div className="box" key={k}>
              <small>{k}</small>
              <div className="row wrap">
                <h2>{v}</h2>
                <small
                  style={{
                    color: d?.startsWith('-') ? 'var(--red)' : 'var(--green)',
                  }}
                >
                  {d}
                </small>
              </div>
            </div>
          )
        })}
      </div>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Support agent|Research agent|Code reviewer|Triage agent|Billing agent|Report writer'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-workload">
      <style>{\`.workspace-agent-workload{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-workload{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? false))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'
            .split('|')
            .map((x, j) => {
              const Icon = [
                LayoutGrid,
                Inbox,
                Layers,
                Folder,
                Users,
                Settings,
                Clock,
              ][j % 7]
              return x.startsWith('#') ? (
                <small key={x} style={{ margin: '16px 7px 3px' }}>
                  {x.slice(1)}
                </small>
              ) : x
                  .toLowerCase()
                  .includes((state.navSearch || '').toLowerCase()) ? (
                <button
                  title={x}
                  key={x}
                  className={
                    (state.nav || 'Workload') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Workload' ? null : x)}
                >
                  <Icon size={14} />
                  <span>{x}</span>
                </button>
              ) : null
            })}
          <span className="fill" />
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>
            <UserRound size={14} />
            <span>Alex Morgan</span>
          </button>
        </nav>
        <section className="body ">
          <div className="bar">
            <b>Workload</b>
          </div>
          <div className="stack center">
            {stats('Runs:1,935:+12%|Busiest hour:12:00|Longest wait:4m 04s')}
            <h3>Activity</h3>
            <div className="box">
              {heat(48)}
              <div className="between">00:00　06:00　12:00　18:00</div>
            </div>
            <div className="between">
              <h3>Agents</h3>
            </div>
            <div className="list">
              {data.map((x, j) => (
                <button
                  key={x}
                  className={'item ' + (state.selected === j ? 'active' : '')}
                  onClick={() => {
                    put('selected', j)
                    notify(x + ' · ' + (80 - j * 9) + ' runs in this period')
                  }}
                >
                  {mark(x, j)}
                  <span className="fill">{x}</span>
                  <div className="fill">{meter(91 - j * 13, j)}</div>
                  {81 - j * 13}% · {780 - j * 117} runs
                </button>
              ))}
            </div>
          </div>
        </section>

        {state.nav && (
          <div className="pop" onClick={() => put('nav', null)}>
            <div className="box stack" onClick={(e) => e.stopPropagation()}>
              <div className="between">
                <h2>{state.nav}</h2>
                <button aria-label="Close" onClick={() => put('nav', null)}>
                  <X size={14} />
                </button>
              </div>
              <p className="sub">
                Northwind ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Workload</button>
            </div>
          </div>
        )}
        {state.notice && (
          <button className="toast" role="status" onClick={() => notify(null)}>
            {state.notice}
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
