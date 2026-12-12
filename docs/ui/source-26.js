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

export default function AgentActivityScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Sent the weekly update to Priya Shah|Refunded 20 € to Hannah Kim|Posted the staging link in #platform|Opened pull request #4821|Booked a review call with Tom Becker|Created the launch checklist|Merged #479|Sent an invoice reminder|Added Jen Tucker to staging keys'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  const apps =
      'Gmail|Stripe|Slack|GitHub|Calendar|Drive|GitHub|Gmail|Slack'.split('|'),
    time = '13:24|12:58|12:37|11:21|10:30|16:35|13:12|08:35|08:30'.split('|')
  const undo = (x, j) =>
    j % 3 === 1 ? (
      <small>Final</small>
    ) : state[x] ? (
      pill('Undone', 2)
    ) : (
      <button onClick={() => put(x, true)}>↶ Undo</button>
    )
  return (
    <div className="workspace-agent-activity">
      <style>{\`.workspace-agent-activity{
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
}[data-theme=light] .workspace-agent-activity{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                  className={
                    (state.nav || 'Activity') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Activity' ? null : x)}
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
            <b>Activity</b>
            {tabs('All|On its own|You approved|Undone')}
            {search('Search activity…')}
          </div>
          {data.map((x, j) =>
            !matches(x) ||
            (tab && tab !== (state[x] ? 3 : 2 - (j % 2))) ? null : (
              <React.Fragment key={x}>
                {[0, 5].includes(j) && <h3>{j ? 'Yesterday' : 'Today'}</h3>}
                <div
                  className={'row ' + (selected === j ? 'active' : '')}
                  style={{ borderRadius: 8, paddingRight: 8 }}
                >
                  <button
                    className="item fill"
                    onClick={() => put('selected', j)}
                  >
                    <small>{time[j]}</small>
                    {mark(apps[j], j)}
                    <span
                      style={{ textDecoration: state[x] ? 'line-through' : '' }}
                    >
                      {x}
                      <small>
                        {j % 2 ? 'On its own' : 'You approved'} · {apps[j]}
                      </small>
                    </span>
                  </button>
                  {undo(x, j)}
                </div>
              </React.Fragment>
            ),
          )}
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p>{apps[selected]} · alex@example.com</p>
          <h3>What happened</h3>
          <p>
            {current} at {time[selected]}.
          </p>
          <h3>Why it could</h3>
          <p>
            {selected % 2
              ? 'Allowed by workspace rules'
              : 'You approved this action'}
          </p>
          <h3>Taking it back</h3>
          {undo(current, selected)}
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
              <button onClick={() => setState({})}>Return to Activity</button>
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

export default function AgentExecutionsScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Weekly support digest|Ticket #5012 · Refund request|Look up order #1043|Review digest|Ticket #4922 · Forward message|Refund $240 · order #1043|Carrier tracking #4622|Ticket #4420 · invoice copy|Competitor pricing scan|Reply · invoice copy|Reply · refund #4132'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-executions">
      <style>{\`.workspace-agent-executions{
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
}[data-theme=light] .workspace-agent-executions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Executions') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Executions' ? null : x)}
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
            <b>Support Ops</b>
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
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p>Time · 14:35:22</p>
          <p>Trigger · Handoff</p>
          <p>Cost · $0.22 · 1.7k tokens</p>
          <p className="box soft">
            The request exceeds the automatic approval limit.
          </p>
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
          <p>Check policy</p>
          <p>Ask for approval</p>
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
                Northwind ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Executions</button>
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
} from 'lucide-react'

export default function AgentGuardrailsScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Credit numbers & IBANs|Prompt injection|Refund limit|Delivery promises|Read-only research|Spend cap|Competitor mentions'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-guardrails">
      <style>{\`.workspace-agent-guardrails{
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
}[data-theme=light] .workspace-agent-guardrails{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Guardrails') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Guardrails' ? null : x)}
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
            <b>Guardrails</b>
            <button className="primary" onClick={() => put('dialog', true)}>
              <Plus size={13} />
              New rule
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
                  <h2>New rule</h2>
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
          <div className="">
            <h3>1,310 checks in the last hour</h3>
            {meter(88)}
            <small>Passed 1,255　 Flagged 33　 Blocked 22</small>
            <h3>Rules</h3>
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
                    <small>Checks before every action</small>
                  </span>
                  <div className="fill">{bars(16, j % 5, 12)}</div>
                  {pill(['Block', 'Monitor', 'Ask you'][j % 3], (j % 3) + 1)}
                </button>
                {toggle(x, true)}
              </div>
            ))}
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p>Ask before a refund over $200.</p>
          {choose(current + 'mode', 'Enforce|Monitor only')}
          <div className="box soft stack">
            <p>Refund $240 for order #1043 · arrived damaged</p>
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
          </div>
          <h3>Test this rule</h3>
          <input
            type="number"
            placeholder="Amount"
            onChange={(e) => put('amount', +e.target.value)}
          />
          {state.amount > 200 ? 'Requires approval' : 'Within limit'}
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
                Northwind ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Guardrails</button>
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

export default function AgentInboxBoardScreen() {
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
      ...'Migrate users table|Review PR #482|Weekly metrics digest|Clean up CRM contacts|Release notes v2.4|Onboarding emails|API migration|Dependency audit'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  const columns = 'Needs you|Running|Done'.split('|'),
    col = (x, j) => state[x] ?? j % columns.length,
    notes =
      'Split users into accounts and profiles.|Check webhook handling and retries.|Summarize activity this week.|Merge duplicate contacts.|Draft a release summary.|Rewrite three welcome emails.|Validate existing integrations.|Check packages for updates.'.split(
        '|',
      )
  return (
    <div className="workspace-agent-inbox-board">
      <style>{\`.workspace-agent-inbox-board{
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
}[data-theme=light] .workspace-agent-inbox-board{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
          {'Thread|Inbox|Tasks|Memory|Skills|#Workspace|Schedules|Activity|Usage|Settings'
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
                  className={(state.nav || 'Inbox') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Inbox' ? null : x)}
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
            {tabs('All tasks|Open|Completed')}
            <span className="fill" />
            <button onClick={() => put('list', !state.list)}>
              {state.list ? 'Board' : 'List'}
            </button>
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
          <div
            className={state.list ? 'stack' : 'grid'}
            style={{ '--unit': '145px', minHeight: '88%' }}
          >
            {columns.map((c, k) =>
              (tab === 1 && k === columns.length - 1) ||
              (tab === 2 && k !== columns.length - 1) ? null : (
                <div
                  className="box stack"
                  style={{ padding: 8 }}
                  key={c}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault()
                    put(e.dataTransfer.getData('text/plain'), k)
                  }}
                >
                  <div className="bar">
                    <b>{c}</b>
                    {data.filter((x, j) => col(x, j) === k).length}
                  </div>
                  {data.map(
                    (x, j) =>
                      col(x, j) === k && (
                        <div
                          className="stack box soft"
                          key={j}
                          draggable
                          onDragStart={(e) =>
                            e.dataTransfer.setData('text/plain', x)
                          }
                        >
                          <button
                            className="item"
                            style={{ padding: 0 }}
                            onClick={() => put('selected', j)}
                          >
                            {x}
                          </button>
                          <small>{notes[j] || 'New task for review'}</small>
                          <div className="between">
                            <button
                              className="ghost"
                              onClick={() => put(x, (k + 1) % columns.length)}
                            >
                              {k === columns.length - 1 ? 'Reopen' : 'Move →'}
                            </button>
                            {pill('#' + (482 + j), k)}
                          </div>
                        </div>
                      ),
                  )}
                </div>
              ),
            )}
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p>{notes[selected]}</p>
          <div className="row">
            <button className="primary" onClick={() => put(current, 2)}>
              Approve
            </button>
            <button onClick={() => put(current, 1)}>Retry</button>
          </div>
          <p>Status · {columns[col(current, selected)]}</p>
          <p>Agent · Builder</p>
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
              <button onClick={() => setState({})}>Return to Inbox</button>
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
} from 'lucide-react'

export default function AgentsScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Builder|Reviewer|Writer|Ops|Researcher|Support'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  const roles =
    'Writes and ships code|Reviews pull requests|Drafts posts, emails and notes|Keeps tools and systems tidy|Reads widely and briefs|Answers customer questions'.split(
      '|',
    )
  const status = (j) =>
    state[data[j]] ? ['Paused', 3] : j < 2 ? ['Working', 1] : ['Idle', 2]
  return (
    <div className="workspace-agents">
      <style>{\`.workspace-agents{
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
}[data-theme=light] .workspace-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                  className={(state.nav || 'Agents') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Agents' ? null : x)}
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
            {tabs('All agents|Working|Idle|Paused')}
            <button className="primary" onClick={() => put('dialog', true)}>
              <Plus size={13} />
              New agent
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
                  <h2>New agent</h2>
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
          <div className="grid" style={{ '--unit': '220px' }}>
            {data.map((x, j) =>
              !matches(x) || (tab && status(j)[1] !== tab) ? null : (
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
                    {pill(...status(j))}
                  </div>
                  <button
                    className="item"
                    style={{ padding: 0 }}
                    onClick={() => put('selected', j)}
                  >
                    <small>{roles[j] || 'Ready to configure'}</small>
                  </button>
                  <div className="between">
                    <small>◈ Access to {3 + j} apps</small>
                    <small>{38 - j * 3} runs</small>
                  </div>
                </div>
              ),
            )}
          </div>
        </section>
        <aside className="details stack">
          <div className="row">
            {mark(current, selected)}
            <b>{current}</b>
          </div>
          <p className="sub">{roles[selected]}</p>
          <div className="between">Pause agent {toggle(current)}</div>
          <p>Model · Opus 5.5</p>
          <p>Reports to · Alex Morgan</p>
          <h3>Runs · Last two weeks</h3>
          {bars(14, selected % 5)}
          <h3>Instructions</h3>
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
              <button onClick={() => setState({})}>Return to Agents</button>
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
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import {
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

export default function InboxScreen() {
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
      ...'Which queue should the ingest service use?|Which empty state for the dashboard?|Send the weekly update to Northwind?|What tone should the launch post have?|Keep the old API until March?'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  const projects =
      'Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite'.split(
        '|',
      ),
    options = [
      ['Kafka', 'SQS', 'Postgres queue'],
      ['Getting started guide', 'Sample data', 'Blank canvas'],
      ['Send now', 'Save draft', 'Schedule tomorrow'],
      ['Personal', 'Concise', 'Technical'],
      ['Extend support', 'Retire early', 'Ask the team'],
    ],
    descriptions = [
      'Events arrive in bursts of up to 20k a minute. We need to preserve order and replay a day of events.',
      'New accounts have no records yet.',
      'All six sections are ready for review.',
      'The launch audience is mostly developers.',
      'Two clients are still using the previous API.',
    ]
  return (
    <div className="workspace-inbox">
      <style>{\`.workspace-inbox{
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
}[data-theme=light] .workspace-inbox{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                  className={(state.nav || 'Inbox') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Inbox' ? null : x)}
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
            className="row"
            style={{ alignItems: 'stretch', height: '100%' }}
          >
            <div
              className="hide-small"
              style={{
                width: '36%',
                borderRight: '1px solid var(--line)',
                paddingRight: 10,
              }}
            >
              <div className="bar">Inbox {tabs('Open|Done')}</div>
              {data.map(
                (x, j) =>
                  Number(!!state[x]) === tab && (
                    <button
                      key={x}
                      className={'item ' + (selected === j ? 'active' : '')}
                      onClick={() => put('selected', j)}
                    >
                      {mark(x, j)}
                      <span>
                        {x}
                        <small>{projects[j]}</small>
                      </span>
                    </button>
                  ),
              )}
            </div>
            <div
              className="fill center stack"
              style={{ padding: '4%', alignSelf: 'center' }}
            >
              <small>{projects[selected]} · ready for review</small>
              <h1>{current}</h1>
              <p className="sub">{descriptions[selected]}</p>
              <div className="list">
                {options[selected].map((x, j) => (
                  <button
                    key={x}
                    className={
                      'item ' + ((state.choice || 0) === j ? 'active' : '')
                    }
                    onClick={() => put('choice', j)}
                  >
                    {j + 1} {x} {j === 0 && pill('Recommended')}
                  </button>
                ))}
              </div>
              <div className="row">
                <input
                  className="fill"
                  placeholder="Or tell it something else…"
                  value={state.other || ''}
                  onChange={(e) => put('other', e.target.value)}
                />
                <button
                  onClick={() => put('selected', (selected + 1) % data.length)}
                >
                  Later
                </button>
                <button
                  className="primary"
                  onClick={() =>
                    setState((s) => ({
                      ...s,
                      [current]: s.other || options[selected][s.choice || 0],
                      other: '',
                      choice: 0,
                      selected: (selected + 1) % data.length,
                    }))
                  }
                >
                  Send
                </button>
              </div>
              {state[current] && <p>Sent · {state[current]}</p>}
            </div>
          </div>
        </section>
        <aside className="details stack">
          <b>{projects[selected]}</b>
          <p>{descriptions[selected]}</p>
          <p>State · {state[current] || 'Waiting on you'}</p>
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
              <button onClick={() => setState({})}>Return to Inbox</button>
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
`},Symbol.toStringTag,{value:"Module"}))),e("u",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
export default function UsageMeter({ onAction }) {
  const [range, R] = useState(0),
    [focus, F] = useState(null)
  const labels = ['Chat', 'Search', 'API']
  const amounts = [1280, 540, 320].map((n) =>
    Math.round(n * [1, 0.8, 0.36][range]),
  )
  const total = amounts.reduce((a, b) => a + b)
  const colors = ['#4cbcff', '#2666bb', '#224279', '#3a4764', '#79808a']
  return (
    <div className="ex-usage-meter" style={{ width: '100%', maxWidth: 368 }}>
      <style>{\`.ex-usage-meter{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-usage-meter *{box-sizing:border-box;min-width:0}
.ex-usage-meter :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-usage-meter :is(button,select,summary){cursor:pointer}
.ex-usage-meter button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-usage-meter button:hover,.ex-usage-meter button[aria-pressed=true]{background:#8883}
.ex-usage-meter button:disabled{opacity:.4;cursor:default}
.ex-usage-meter .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-usage-meter .primary:hover{opacity:.84}
.ex-usage-meter .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-usage-meter .r+.r{margin-top:9px}
.ex-usage-meter .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-usage-meter .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-usage-meter .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-usage-meter .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-usage-meter .tabs button[aria-pressed=true],.ex-usage-meter .tabs button:hover{color:inherit;background:#8883}
.ex-usage-meter small,.ex-usage-meter .quiet{color:var(--dim);font-weight:430}
.ex-usage-meter small{font-size:11.5px}
.ex-usage-meter .push{margin-left:auto}
.ex-usage-meter .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-usage-meter hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-usage-meter progress{accent-color:var(--blue)}
.ex-usage-meter :is(h2,h3,p){margin:0}
.ex-usage-meter button svg{flex:none}
.ex-usage-meter option{background:var(--plate)}
@container(max-width:620px){.ex-usage-meter .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-usage-meter .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-usage-meter *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>Acme AI</b>
          <div className="push">
            <Tabs names="This mo|Last mo|7 days" value={range} set={R} />
          </div>
        </Row>
        <br />
        <Row>
          <strong className="big">{total.toLocaleString()}</strong>
          <small>of 10,000 credits</small>
        </Row>
        <div
          style={{
            display: 'flex',
            margin: '14px 0',
            borderRadius: 5,
            overflow: 'hidden',
            background: '#8882',
          }}
        >
          {amounts.map((v, i) => (
            <span
              key={i}
              style={{
                background: colors[i],
                height: focus === i ? 9 : 6,
                width: (v / 10000) * 100 + '%',
              }}
            />
          ))}
        </div>
        {labels.map((t, i) => (
          <button
            key={t}
            className="r"
            style={{
              width: '100%',
              background: focus === i ? '#8882' : 'transparent',
              border: 0,
            }}
            onClick={() => F(i)}
            onPointerEnter={() => F(i)}
          >
            <span style={{ color: colors[i] }}>■</span>
            {t}
            <b className="push">{amounts[i].toLocaleString()}</b>
            <small>{Math.round((amounts[i] * 100) / total)}%</small>
          </button>
        ))}
        <hr />
        <Spark
          bars
          values={[40, 55, 60, 32, 57, 38, 18].map((v) => v / (range + 1))}
        />
        <hr />
        <Grid n={3}>
          {[25, 68, 43].map((v, i) => (
            <div key={i}>
              <small>
                {['Seats', 'Storage', 'Projects'][i]} {v}%
              </small>
              <Meter v={v} />
            </div>
          ))}
        </Grid>
        <hr />
        <small>{10000 - total} credits left</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("v",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, SlidersHorizontal } from 'lucide-react'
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
export default function VoiceSession({ onAction }) {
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
  const [play, P] = useState(true)
  const [speed, S] = useState(1)
  return (
    <div className="ex-voice-session" style={{ width: '100%', maxWidth: 510 }}>
      <style>{\`.ex-voice-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-voice-session *{box-sizing:border-box;min-width:0}
.ex-voice-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-voice-session :is(button,select,summary){cursor:pointer}
.ex-voice-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-voice-session button:hover,.ex-voice-session button[aria-pressed=true]{background:#8883}
.ex-voice-session button:disabled{opacity:.4;cursor:default}
.ex-voice-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-voice-session .primary:hover{opacity:.84}
.ex-voice-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-voice-session .r+.r{margin-top:9px}
.ex-voice-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-voice-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-voice-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-voice-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-voice-session .tabs button[aria-pressed=true],.ex-voice-session .tabs button:hover{color:inherit;background:#8883}
.ex-voice-session small,.ex-voice-session .quiet{color:var(--dim);font-weight:430}
.ex-voice-session small{font-size:11.5px}
.ex-voice-session .push{margin-left:auto}
.ex-voice-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-voice-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-voice-session progress{accent-color:var(--blue)}
.ex-voice-session :is(h2,h3,p){margin:0}
.ex-voice-session button svg{flex:none}
.ex-voice-session option{background:var(--plate)}
@container(max-width:620px){.ex-voice-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-voice-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-voice-session *{animation:none!important;transition:none!important}}
.ex-voice-session .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-voice-session .line+.line{border-top:1px solid var(--line)}.ex-voice-session button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-voice-session .strip{overflow:auto}.ex-voice-session .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-voice-session p{margin:13px 0}@keyframes voice-session-wave{to{transform:scaleY(.35)}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Atlas</b>
          <small>Billing support</small>
          <button
            className="push"
            aria-label="Session settings"
            onClick={() => pick(0)}
          >
            <SlidersHorizontal size={15} />
          </button>
        </Row>
        <hr />
        {at === 0 && (
          <label>
            Speed{' '}
            <select value={speed} onChange={(e) => S(Number(e.target.value))}>
              <option>1</option>
              <option>2</option>
            </select>
          </label>
        )}
        <Row>
          Turn 6 <Tag>{play ? 'Thinking' : 'Paused'}</Tag>
        </Row>
        <p>
          Atlas　The renewal ran before the switch was applied. I’ll fix that.
        </p>
        <p>Maya　Thanks. I think April was charged twice too.</p>
        {['Maya', 'Atlas'].map((s, i) => (
          <Row key={s}>
            <small>{s}</small>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flex: 1,
                height: 52,
                gap: 2,
              }}
            >
              {Array.from({ length: 70 }, (_, j) => (
                <div
                  key={j}
                  style={{
                    flex: 1,
                    height: (i ? j > 40 : j < 32)
                      ? 4 + Math.abs(Math.sin(j * 4) * Math.sin(j / 6)) * 28
                      : 2,
                    background: i ? colors[0] : '#888',
                    animation:
                      'KEY-wave ' +
                      0.8 / speed +
                      's ease-in-out -' +
                      j * 0.09 +
                      's infinite alternate',
                    animationPlayState: play ? 'running' : 'paused',
                  }}
                />
              ))}
            </div>
          </Row>
        ))}
        <hr />
        <Row>
          <b className="big">3,055</b> ms <small>voice to voice</small>
          <button className="push" onClick={() => P(!play)}>
            {play ? 'Pause' : 'Resume'}
          </button>
        </Row>
        <Meter v={72} />
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
