System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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

export default function AgentChatProgressScreen() {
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
    <div className="workspace-agent-chat-progress">
      <style>{\`.workspace-agent-chat-progress{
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
}[data-theme=light] .workspace-agent-chat-progress{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'New chat' ? null : x)}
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
              Can you automate the follow-up after our sales calls? The notes
              are in Notion, the team list is in Drive.
            </div>
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              I read your last twelve call notes. The notes are in a Notion
              database and every owner has a matching entry in Drive.
            </p>
            <div className="box">↗ drive.read_file　Team Directory</div>
            <b>What happens after each call</b>
            <p>
              ① Read each call note
              <br />② Match the owner to a team email
              <br />③ Send a follow-up with the next steps
            </p>
            <div
              className="box soft"
              style={{ alignSelf: 'end', maxWidth: '80%' }}
            >
              How do you match the names?
            </div>
            <p>I matched the person field against the directory by email.</p>
            {send()}
          </div>
        </section>
        <aside className="details stack">
          <b>Progress</b>
          <p>3 steps</p>
          {[
            'Draft team email',
            'Find owners in Drive',
            'Prepare follow-up',
          ].map((x) => (
            <div className="between" key={x}>
              {x}
              {toggle(x, true)}
            </div>
          ))}
          <h3>Outputs</h3>
          {[
            'Northwind follow-up',
            'Team Directory',
            'Offer template',
            'call-notes.md',
          ].map((x) => (
            <button
              className="item"
              key={x}
              onClick={() => notify(x + ' · Ready for review')}
            >
              {x}
            </button>
          ))}
          <h3>Used in this session</h3>
          <small>
            Uploads · 1<br />
            Connected apps · 3<br />
            Web search · 2 pages
          </small>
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to New chat</button>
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

export default function AgentChatRailScreen() {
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
    <div className="workspace-agent-chat-rail">
      <style>{\`.workspace-agent-chat-rail{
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
& .details{width:35%}}[data-theme=light] .workspace-agent-chat-rail{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? true) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? true))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'New chat' ? null : x)}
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
              What’s the best fabric for a summer overshirt, linen, cotton or a
              blend?
            </div>
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              Linen breathes best. A linen and cotton blend keeps most of the
              coolness while creasing less. I put the comparisons in a sheet.
            </p>
            <div
              className="box soft"
              style={{ alignSelf: 'end', maxWidth: '80%' }}
            >
              Which weight works best over a T-shirt?
            </div>
            <p>
              Choose a linen blend around 180–200 gsm. It drapes cleanly without
              feeling heavy.
            </p>
            {send()}
          </div>
        </section>
        <aside className="details stack">
          <b>fabric-comparison.csv</b>
          <div className="row">{tabs('Comparison|Sources')}</div>
          {tab ? (
            <p>
              Fabric guide · Summer weaves
              <br />
              Textile glossary · Linen
            </p>
          ) : (
            <div className="wide">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {[
                    'Fabric|Weight|Breathes|Creases',
                    'Linen|150|Best|A lot',
                    'Blend|180|Very well|Some',
                    'Cotton|190|Well|A little',
                    'Poplin|130|Very well|Moderate',
                  ].map((row) => (
                    <tr key={row}>
                      {row.split('|').map((cell) => (
                        <td
                          key={cell}
                          style={{
                            padding: 8,
                            border: '1px solid var(--line)',
                          }}
                          contentEditable
                          suppressContentEditableWarning
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to New chat</button>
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

export default function AgentChatScreen() {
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
    <div className="workspace-agent-chat">
      <style>{\`.workspace-agent-chat{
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
}[data-theme=light] .workspace-agent-chat{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'New chat' ? null : x)}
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
              Design-driven
            </div>
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              I’ll pull your bestseller first, then line up the creative
              generation. The Linen Overshirt leads this month.
            </p>
            {tabs('Campaign manager|Brand research|Creative pipeline')}
            <p>
              {
                [
                  'I’ll coordinate the launch and channels.',
                  'I’ll gather past launch themes.',
                  'I’ll prepare variations for review.',
                ][tab]
              }
            </p>
            {send()}
          </div>
        </section>
        <aside className="details stack">
          <b>Brief</b>
          {tabs('Brief|Assets|Activity')}
          <h2>Linen Overshirt</h2>
          <p>
            {
              [
                'Lightweight linen with relaxed tailoring',
                '8 photos and 2 videos',
                'Product imported from Shopify',
              ][tab]
            }
          </p>
          <h3>Channels</h3>
          {['Instagram', 'TikTok', 'Facebook'].map((x) => (
            <div className="between" key={x}>
              {x}
              {toggle(x, true)}
            </div>
          ))}
          <h3>Palette</h3>
          <div className="row">
            {['#dbc79e', '#9f9844', '#fff', '#24272c'].map((x) => (
              <div key={x} className="mark" style={{ background: x }} />
            ))}
          </div>
          <button
            className="primary"
            onClick={() => notify('Ad draft created')}
          >
            Generate ads
          </button>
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to New chat</button>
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

export default function AgentRunScreen() {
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
  function meter(value, i = 0) {
    return (
      <div className="rail">
        <span
          style={{ width: value + '%', background: colors[i % colors.length] }}
        />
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
      ...'Pull Q3 revenue and churn|Read last quarter’s board memo|Update the memo draft|Send the draft to Maya|Book a review'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-agent-run">
      <style>{\`.workspace-agent-run{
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
}[data-theme=light] .workspace-agent-run{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                  className={(state.nav || 'Run') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Run' ? null : x)}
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
        <section className="body stack">
          <h1>Prepare the Q3 board update</h1>
          {meter((selected + 1) * 20)}
          {stats('Steps:5|Tool calls:8|Time:04m|Cost:$0.14')}
          <div className="box stack">
            <h3>Plan</h3>
            {data.map((x, j) => (
              <button
                className="item"
                key={x}
                onClick={() => put('selected', j)}
              >
                {j <= selected ? <Check size={14} /> : <Circle size={14} />}
                {x}
              </button>
            ))}
          </div>
          <h3>Activity</h3>
          <p>{current}</p>
          <small>Read Q3 numbers from Stripe and Drive</small>
        </section>
        <aside className="details stack">
          {' '}
          <b>Draft</b>
          <p>
            Revenue grew 16% this quarter. Churn improved to 2.1%, led by gains
            in enterprise accounts.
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
          <h3>Files</h3>
          <p>board-memo.md</p>
          <p>q3-revenue.csv</p>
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Run</button>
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
  ArrowUp,
} from 'lucide-react'

export default function AiChatAgentsScreen() {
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
  const data = [
      ...'Orchestrator|Research|Analyst|Writer|Publisher'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  const coordinates = [
    [50, 90],
    [13, 243],
    [38, 243],
    [62, 243],
    [87, 243],
  ]
  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
  ]
  const descriptions = [
    'Coordinate Q4 report',
    'Import HubSpot deals',
    'Build growth charts',
    'Write board memo',
    'Deliver board packet',
  ]
  const stages = ['Running', 'Needs you', 'Queued', 'Queued', 'Queued']

  const progress = (i) =>
    state.running
      ? 'Running'
      : state.done
        ? 'Done'
        : state['fixed' + data[i]]
          ? 'Approved'
          : i === 1 && state.connected
            ? 'Connected'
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

  const answer = (x) =>
    'I’ve added “' +
    x +
    '” to the working notes. You can review the updated brief here.'
  return (
    <div className="workspace-ai-chat-agents">
      <style>{\`.workspace-ai-chat-agents{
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
}[data-theme=light] .workspace-ai-chat-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? true) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? true))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'Agent Run') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Agent Run' ? null : x)}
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
            <b>Prepare the Q4 board report</b>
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
                minWidth: 610,
                height: 390,
                zoom: (state.zoom || 100) / 100,
              }}
            >
              <svg
                viewBox={'0 0 1000 ' + 390}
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
                    width: '23%',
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
              <b>Agent details</b>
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
            {!state.connected && (
              <div className="between">
                <p>Research needs access to HubSpot.</p>
                <button onClick={() => put('connected', true)}>
                  Connect HubSpot
                </button>
              </div>
            )}
          </div>
        </section>
        <aside className="details stack">
          <b>Assistant</b>
          <div
            className="box soft"
            style={{ alignSelf: 'end', maxWidth: '80%' }}
          >
            Prepare the Q4 board report and send it to the board.
          </div>
          <p>
            Research will pull the numbers, the analyst will build the charts,
            and the writer will prepare a draft.
          </p>
          <button onClick={() => put('connected', true)}>
            {state.connected ? 'HubSpot connected' : 'Connect HubSpot'}
          </button>
          {send()}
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Agent Run</button>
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

export default function AiChatConnectionScreen() {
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
    <div className="workspace-ai-chat-connection">
      <style>{\`.workspace-ai-chat-connection{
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
& .details{width:67%;background:var(--page);padding:4cqw}& .body{background:var(--tile)}}[data-theme=light] .workspace-ai-chat-connection{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? true) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? true))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'New chat' ? null : x)}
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
              Write post fails with a 401 since Monday. Can you fix the OpenAI
              connection?
            </div>
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              The organization ID and API key belong to different workspaces. I
              can test the matching organization before saving.
            </p>
            {send()}
          </div>
        </section>
        <aside className="details stack">
          <b>OpenAI</b>
          <h3>Settings</h3>
          <div className="box stack">
            <small>API key · sk-demo••••••••</small>
            <label>
              Organization{' '}
              <input
                value={state.org ?? 'org_old'}
                onChange={(e) => {
                  put('org', e.target.value)
                  put('tested', false)
                }}
              />
            </label>
            <small>Base URL · api.openai.com</small>
          </div>
          <h3>Checks</h3>
          {[
            'Reached server',
            'API key active',
            'Key and organization match',
            'Model answers',
            'Usage left',
          ].map((x, j) => (
            <div className="item" key={x}>
              {pill(
                j === 2 && !state.tested ? '!' : '✓',
                j === 2 && !state.tested ? 3 : 2,
              )}
              {x}
            </div>
          ))}
          <button
            onClick={() => {
              put('org', 'org_northwind')
              put('tested', true)
            }}
          >
            Repair and test
          </button>
          <button
            disabled={!state.tested}
            onClick={() => notify('Connection saved locally')}
          >
            Save connection
          </button>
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to New chat</button>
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

export default function AiChatRevenueScreen() {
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
    <div className="workspace-ai-chat-revenue">
      <style>{\`.workspace-ai-chat-revenue{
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
}[data-theme=light] .workspace-ai-chat-revenue{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <nav className={'side ' + ((state.compact ?? true) ? 'compact' : '')}>
          <button
            className="ghost"
            aria-label="Toggle sidebar"
            onClick={() => put('compact', !(state.compact ?? true))}
          >
            <PanelLeft size={14} />
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'New chat' ? null : x)}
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
              How did revenue develop last quarter?
            </div>
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              Q3 closed at $1.24M, up 16% year over year. Growth was steady
              through August and jumped in September.
            </p>
            {stats('Revenue:$1.24M:+16%|New MRR:$86K:+9.4%|Churn:2.1%:-0.6%')}
            <div className="box">
              <small>
                {['Weekly revenue', 'Revenue by region', 'Q4 forecast'][tab]}
              </small>
              {chart([2, 4, 1][tab])}
              <div className="between">
                W27 <small>W32</small> W39
              </div>
            </div>
            {tabs('This year|Split by region|Forecast Q4')}
            <p>
              {
                [
                  'September brought the strongest growth.',
                  'North America leads, followed by Europe.',
                  'At this pace Q4 could reach $1.38M.',
                ][tab]
              }
            </p>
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to New chat</button>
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
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
} from 'lucide-react'

export default function AssistantOverviewScreen() {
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
    <div className="workspace-assistant-overview">
      <style>{\`.workspace-assistant-overview{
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
}[data-theme=light] .workspace-assistant-overview{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'New chat' ? null : x)}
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
            className="center stack"
            style={{ justifyContent: 'center', minHeight: '90%' }}
          >
            <h1 style={{ textAlign: 'center', marginBottom: 14 }}>
              ✦　Assistant
            </h1>
            <div className="stack">{send('Help me brainstorm ideas for…')}</div>
            <div className="between">
              <small>Work in a folder</small>
              <button onClick={() => put('apps', !state.apps)}>
                Connect apps
              </button>
            </div>
            {state.apps &&
              ['Drive', 'Notion', 'Slack'].map((x) => (
                <div className="between" key={x}>
                  {x}
                  {toggle(x)}
                </div>
              ))}
            <div className="grid">
              <div className="box stack">
                <b>Activity</b>
                {heat()}
                <small>87 chats · 214 files · 38 automations</small>
              </div>
              <div className="box stack">
                <b>Recent chats</b>
                {[
                  'Q3 launch messaging',
                  'Ad hooks for linen overshirt',
                  'Summer campaign',
                ].map((x) => (
                  <button
                    className="ghost"
                    key={x}
                    onClick={() => put('draft', x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
            {stats('Usage:1,284|Files made:18|Chats:36:+12')}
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to New chat</button>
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
