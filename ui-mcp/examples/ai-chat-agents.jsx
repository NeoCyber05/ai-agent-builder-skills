'use client'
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
  const answer = (x) =>
    'I’ve added “' +
    x +
    '” to the working notes. You can review the updated brief here.'
  return (
    <div className="workspace-ai-chat-agents">
      <style>{`.workspace-ai-chat-agents{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-ai-chat-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}</style>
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
          <div
            style={{
              margin: 'auto',
              width: '95%',
              padding: '30px 0',
              transform: 'scale(' + (state.zoom || 100) / 100 + ')',
            }}
          >
            <button
              className="box stack"
              style={{ margin: '0 auto' }}
              onClick={() => put('selected', 0)}
            >
              <b>{data[0]}</b>
              {pill(
                state.running ? 'Running' : state.done ? 'Completed' : 'Ready',
                state.done ? 2 : 0,
              )}
            </button>
            <div
              style={{
                width: '50%',
                height: 27,
                borderRight: '1px solid var(--line)',
              }}
            />
            <div
              className="grid"
              style={{
                '--unit': '140px',
                borderTop: '1px solid var(--line)',
                paddingTop: 13,
              }}
            >
              {data.slice(1).map((x, j) => (
                <button
                  className="box stack"
                  key={j}
                  style={{
                    alignItems: 'start',
                    border:
                      '1px solid ' +
                      (selected === j + 1 ? 'var(--blue)' : 'var(--line)'),
                  }}
                  onClick={() => put('selected', j + 1)}
                >
                  <div className="row">
                    {mark(x, j)}
                    <b>{x}</b>
                  </div>
                  <small>
                    {state[x] ||
                      [
                        'Read source data',
                        'Check the input',
                        'Prepare a summary',
                        'Review results',
                      ][j % 4]}
                  </small>
                  {pill(
                    state.done
                      ? 'Done'
                      : state.running
                        ? 'Running'
                        : j === 0
                          ? 'Needs you'
                          : 'Queued',
                    state.done ? 2 : j === 0 ? 3 : 0,
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="box stack">
            <div className="between">
              <b>{current}</b>
              {pill(state.done ? 'Completed' : 'Trace', 2)}
            </div>
            <div className="row">
              <input
                className="fill"
                placeholder="Step instructions"
                value={state[current] || ''}
                onChange={(e) => put(current, e.target.value)}
              />
              <button onClick={() => put('fixed' + current, true)}>
                {state['fixed' + current] ? 'Approved' : 'Approve'}
              </button>
            </div>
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
