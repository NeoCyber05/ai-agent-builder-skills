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

export default function AiChatSpendScreen() {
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
  const levers = ['Cache prompts', 'Route short tasks', 'Limit replies']
  return (
    <div className="workspace-ai-chat-spend">
      <style>{\`.workspace-ai-chat-spend{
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
}[data-theme=light] .workspace-ai-chat-spend{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
            <div className="row">
              <Sparkles size={15} color="var(--blue)" />
              <b>Assistant</b>
            </div>
            <p>
              You spent $48.2K on AI this month, up 22% from October. Opus
              accounts for more than half.
            </p>
            {stats(
              'Spend this month:$48.2K:-22%|Cost per user:$3.10:-6%|Runs:18.4K:+3.5%',
            )}
            <div className="box">
              <b>November</b>
              {tab === 1 ? (
                chart(2)
              ) : (
                <div className="row" style={{ alignItems: 'end', height: 160 }}>
                  {['Anthropic', 'OpenAI', 'Google'].map((x, j) => (
                    <button
                      className="ghost fill stack"
                      key={x}
                      onClick={() => notify(x + ' · ' + [71, 21, 8][j] + '%')}
                    >
                      <div
                        style={{
                          height: [103, 30, 11][j],
                          background: colors[[3, 2, 0][j]],
                          width: 58,
                        }}
                      />
                      {x}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {tabs('By provider|Show trend|Where can we save?')}
            {tab === 2 && (
              <div className="box stack">
                {levers.map((x) => (
                  <label className="between" key={x}>
                    {x}
                    <input
                      type="range"
                      max="10"
                      value={state[x] || 0}
                      onChange={(e) => put(x, +e.target.value)}
                    />
                  </label>
                ))}
                <h2>
                  Forecast · USD{' '}
                  {(
                    48200 *
                    (1 -
                      levers.reduce((sum, x) => sum + (state[x] || 0), 0) / 100)
                  ).toFixed(0)}
                </h2>
              </div>
            )}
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
} from 'lucide-react'

export default function AiChatWorkflowScreen() {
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
      ...'Read content ideas|Write post|Check post|Ask for a brief'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  const coordinates = [
    [16, 142],
    [50, 142],
    [84, 142],
    [50, 300],
  ]
  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
  ]
  const descriptions = [
    'Google Sheets · 8 rows',
    'AI · Instagram caption',
    'Length and hashtags',
    'Email sheet owner',
  ]
  const stages = ['Trigger', 'Generate', 'Validate', 'No brief']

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

  const answer = (x) =>
    'I’ve added “' +
    x +
    '” to the working notes. You can review the updated brief here.'
  return (
    <div className="workspace-ai-chat-workflow">
      <style>{\`.workspace-ai-chat-workflow{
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
}[data-theme=light] .workspace-ai-chat-workflow{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Workflow Builder') === x ? 'active' : 'ghost'
                  }
                  onClick={() =>
                    put('nav', x === 'Workflow Builder' ? null : x)
                  }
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
            <b>Weekly content posts</b>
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
                {state.running ? 'Running…' : 'Test workflow'}
              </button>
            </div>
          </div>
          <div className="canvas-scroll">
            <div
              className={'flow ' + (state.running ? 'running' : '')}
              style={{
                width: '100%',
                minWidth: 540,
                height: 398,
                zoom: (state.zoom || 100) / 100,
              }}
            >
              <svg
                viewBox={'0 0 1000 ' + 398}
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
                    (x + end) / 2 +
                    ' ' +
                    y +
                    ' ' +
                    (x + end) / 2 +
                    ' ' +
                    z +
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
                    width: '27%',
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
              <b>Test logs</b>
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
            <div className="row">
              <small>Output</small>
              <code>
                {state.done
                  ? '8 rows read · 6 posts written · 2 missing briefs'
                  : descriptions[selected]}
              </code>
            </div>
          </div>
        </section>
        <aside className="details stack">
          <b>Assistant</b>
          <div
            className="box soft"
            style={{ alignSelf: 'end', maxWidth: '80%' }}
          >
            Every Monday, turn my content ideas into Instagram posts.
          </div>
          <p>
            I will read the ideas sheet each Monday, draft a caption, check the
            post and ask you for any missing details.
          </p>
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
              <button onClick={() => setState({})}>
                Return to Workflow Builder
              </button>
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

export default function AnalyticsScreen() {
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
      ...'Annual plan|Team seats|Monthly plan|Add-ons'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-analytics">
      <style>{\`.workspace-analytics{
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
}[data-theme=light] .workspace-analytics{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
          {'Home|Revenue|Invoices|Payouts|Customers|#Channels|Online store|Marketplace'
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
                    (state.nav || 'Revenue') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Revenue' ? null : x)}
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
            <b>Analytics / Revenue</b>
            {tabs('Last 7d|Last 14d|Last 30d')}
          </div>
          <div className="stack ">
            {stats(
              'Gross revenue:$96,412:+12.1%|Active customers:2,847:+8.6%|Conversion:3.24%:+0.4%|Refund rate:1.8%:+0.3%',
            )}
            <div className="row wrap">
              <div className="box fill">
                <small>Revenue by channel</small>
                <h1>$96.4k</h1>
                {chart(4, 150)}
                <div className="between">
                  <small>Nov 1</small>
                  <small>Today</small>
                </div>
              </div>
              <div className="box stack" style={{ width: '32%' }}>
                <b>Revenue breakdown</b>
                {[
                  'Gross sales',
                  'Discounts',
                  'Refunds',
                  'Shipping',
                  'Taxes',
                  'Net revenue',
                ].map((x, j) => (
                  <div className="between" key={x}>
                    {x}{' '}
                    <b>
                      {
                        [
                          '$104,219',
                          '-$4,189',
                          '-$1,734',
                          '$2,842',
                          '$5,315',
                          '$96,412',
                        ][j]
                      }
                    </b>
                  </div>
                ))}
              </div>
            </div>
            <div className="between">
              <h3>Top products</h3>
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
                  <div className="fill">{meter(91 - j * 13, j)}</div>$
                  {[38400, 24280, 18900, 9640][j]}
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Revenue</button>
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
  FileText,
} from 'lucide-react'

export default function AppShellFlatScreen() {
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

  return (
    <div className="workspace-app-shell-flat">
      <style>{\`.workspace-app-shell-flat{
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
&:has(.hidden) .details{display:none}& .frame{gap:0;padding:0}& .body,& .details{border-radius:0}& .side{background:var(--page)}}[data-theme=light] .workspace-app-shell-flat{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
        <section className="body workspace">
          <div className={state.hidden ? 'bar hidden' : 'bar'}>
            New chat{' '}
            <button onClick={() => put('hidden', !state.hidden)}>
              <PanelLeft size={14} /> Tools
            </button>
          </div>
          <div
            style={{
              display: 'grid',
              placeContent: 'center',
              height: '86%',
              textAlign: 'center',
            }}
          >
            <div>
              <FileText size={25} />
              <h2>{state.tool || 'Your page goes here'}</h2>
              <p className="sub">
                {state.tool
                  ? 'Acme / ' + state.tool
                  : 'This shell brings both sidebars and the scroll container.'}
              </p>
              {state.tool && (
                <button onClick={() => put('tool', null)}>Close</button>
              )}
            </div>
          </div>
        </section>
        <aside className="details stack">
          <div className="between">
            New tab{' '}
            <button
              onClick={() => put('hidden', true)}
              aria-label="Close tools"
            >
              <X size={14} />
            </button>
          </div>
          {search('Search or enter URL')}
          {['Tools', 'Suggested'].map((x, i) => (
            <div key={x}>
              <small>{x}</small>
              {(i
                ? [
                    'GEO: Generative Engine Optimization',
                    'Design tokens · naming guide',
                    'Q3 launch checklist',
                    'Q3 launch budget',
                  ]
                : ['Terminal', 'Browser', 'Notes']
              )
                .filter(matches)
                .map((s, j) => (
                  <button
                    className="item"
                    key={s}
                    onClick={() => put('tool', s)}
                  >
                    {mark(s, j)}
                    {s}
                  </button>
                ))}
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
  FileText,
} from 'lucide-react'

export default function AppShellScreen() {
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

  return (
    <div className="workspace-app-shell">
      <style>{\`.workspace-app-shell{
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
&:has(.hidden) .details{display:none}}[data-theme=light] .workspace-app-shell{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
        <section className="body workspace">
          <div className={state.hidden ? 'bar hidden' : 'bar'}>
            New chat{' '}
            <button onClick={() => put('hidden', !state.hidden)}>
              <PanelLeft size={14} /> Tools
            </button>
          </div>
          <div
            style={{
              display: 'grid',
              placeContent: 'center',
              height: '86%',
              textAlign: 'center',
            }}
          >
            <div>
              <FileText size={25} />
              <h2>{state.tool || 'Your page goes here'}</h2>
              <p className="sub">
                {state.tool
                  ? 'Acme / ' + state.tool
                  : 'This shell brings both sidebars and the scroll container.'}
              </p>
              {state.tool && (
                <button onClick={() => put('tool', null)}>Close</button>
              )}
            </div>
          </div>
        </section>
        <aside className="details stack">
          <div className="between">
            New tab{' '}
            <button
              onClick={() => put('hidden', true)}
              aria-label="Close tools"
            >
              <X size={14} />
            </button>
          </div>
          {search('Search or enter URL')}
          {['Tools', 'Suggested'].map((x, i) => (
            <div key={x}>
              <small>{x}</small>
              {(i
                ? [
                    'GEO: Generative Engine Optimization',
                    'Design tokens · naming guide',
                    'Q3 launch checklist',
                    'Q3 launch budget',
                  ]
                : ['Terminal', 'Browser', 'Notes']
              )
                .filter(matches)
                .map((s, j) => (
                  <button
                    className="item"
                    key={s}
                    onClick={() => put('tool', s)}
                  >
                    {mark(s, j)}
                    {s}
                  </button>
                ))}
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

export default function AssistantHomeScreen() {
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
    <div className="workspace-assistant-home">
      <style>{\`.workspace-assistant-home{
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
}[data-theme=light] .workspace-assistant-home{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
              Good afternoon! What's next on your list?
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
            <div className="row wrap" style={{ justifyContent: 'center' }}>
              {[
                'Company knowledge',
                'Create document',
                'Create presentation',
                'Create table',
                'Generate image',
                'Deep research',
                'Visualize data',
              ].map((x) => (
                <button
                  className="ghost"
                  key={x}
                  onClick={() => put('draft', x + ' ')}
                >
                  <Sparkles size={13} />
                  {x}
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

export default function BrandRegionsScreen() {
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
      ...'Mexico|United States|Argentina|China|India|Spain|Germany|Sri Lanka|Thailand|Brazil|Switzerland|United Kingdom|France|Japan|Canada'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  const region = [
    'North America',
    'North America',
    'South America',
    'Asia',
    'Asia',
    'Europe',
    'Europe',
    'Asia',
    'Asia',
    'South America',
    'Europe',
    'Europe',
    'Europe',
    'Asia',
    'North America',
  ][selected] // Natural Earth public domain
  const paths = {
    Oceania:
      'M720,204 720,205 719,206 717,206 717,205 718,205 719,205 720,204ZM716,207 717,207 717,208 717,209 716,209 715,209 715,208 715,207 716,207ZM642,174 645,175 649,177 651,178 652,179 652,180 655,182 656,183 654,183 654,185 656,186 657,188 659,188 659,189 660,190 659,190 662,191 661,192 660,192 660,191 658,191 656,191 654,189 653,188 652,186 649,185 648,186 647,187 647,188 645,189 644,189 642,189 642,181 642,174ZM665,176 666,177 666,178 666,179 665,177 664,176 663,175 661,174 662,174 663,174 664,175 665,176ZM663,181 662,182 660,182 659,182 658,182 657,181 657,180 659,181 660,180 660,179 660,180 662,180 663,179 663,177 664,177 665,178 665,179 664,180 663,181ZM670,180 670,181 671,182 672,183 671,184 670,183 669,181 669,180 669,179 670,180ZM694,204 696,205 695,205 694,204ZM694,203 693,203 693,201 694,202 695,203 694,203ZM692,215 693,217 694,218 693,218 692,218 691,217 690,216 688,214 688,213 689,213 690,214 691,215 692,215ZM684,192 685,192 683,192 683,191 684,192ZM683,190 682,188 681,187 682,187 683,189 683,190ZM682,190 681,190 680,190 679,190 679,189 681,189 681,190 682,190ZM679,186 680,187 678,186 677,185 676,185 677,184 678,185 679,186ZM674,184 675,185 674,184 673,183 674,184ZM714,258 713,259 712,261 710,262 710,261 709,261 710,259 710,258 708,257 708,256 709,255 709,254 709,252 709,251 709,250 708,249 706,247 705,246 706,246 707,247 709,247 709,249 711,252 711,250 712,251 712,252 714,253 715,253 716,253 717,253 717,255 716,256 714,256 714,257 714,258ZM699,266 701,265 702,264 703,262 704,261 704,260 706,259 706,260 706,261 708,260 708,261 708,262 708,263 706,265 705,266 706,267 705,267 703,268 702,269 701,271 700,272 699,273 697,273 696,272 693,272 693,271 694,269 697,267 698,267 699,266ZM655,260 657,260 657,263 656,263 656,265 655,265 654,266 653,266 652,266 651,264 651,263 649,261 649,260 651,260 653,261 654,260 655,260ZM612,240 610,242 608,242 608,243 607,244 606,244 604,245 603,244 601,244 600,244 599,246 598,246 597,246 596,247 595,247 593,247 591,245 590,245 590,244 591,243 591,242 592,240 591,239 590,237 590,236 590,234 589,233 589,232 588,231 588,230 587,228 587,227 588,228 587,226 588,226 588,227 588,226 587,224 587,223 587,222 587,221 588,220 587,219 588,217 588,219 589,217 591,216 592,215 593,215 594,214 595,215 596,214 598,214 598,213 599,213 600,213 602,212 603,211 603,210 604,209 605,208 605,207 606,205 607,207 608,206 607,205 608,204 609,205 609,203 610,202 610,201 611,201 611,200 612,200 613,199 614,199 616,200 617,201 618,201 619,202 619,200 620,199 621,198 620,197 621,196 622,195 623,196 625,195 625,194 624,193 625,193 626,194 627,195 629,195 631,196 632,195 633,195 634,196 633,197 633,198 632,198 632,199 632,200 631,201 631,202 633,203 634,204 635,204 637,206 638,206 639,207 640,208 642,207 642,206 643,205 643,204 643,202 643,201 643,200 643,199 643,197 644,197 643,196 644,195 644,193 645,192 646,193 646,195 646,196 647,197 647,198 647,199 648,201 649,200 650,201 651,202 651,203 651,205 651,206 652,206 652,208 652,209 653,211 655,212 656,213 658,214 657,214 659,216 659,218 660,218 661,219 661,218 662,221 663,222 664,223 666,225 666,227 666,228 666,229 667,231 667,233 667,234 666,236 666,238 666,239 665,241 663,242 663,244 662,245 661,247 661,248 660,250 660,251 660,252 659,253 657,253 655,254 654,255 653,256 651,255 650,254 650,253 649,254 647,255 645,255 644,254 643,254 641,254 640,252 640,250 639,249 638,248 636,248 637,247 636,245 635,247 634,247 635,246 635,245 636,244 636,242 634,244 633,245 632,247 630,246 630,244 629,243 628,242 629,241 626,240 625,240 623,239 619,239 616,240 614,241 612,240Z',
    Africa:
      'M428,170 435,175 436,176 438,179 437,181 438,183 439,183 439,184 438,185 439,186 438,187 439,189 440,191 441,191 439,193 437,193 436,193 435,194 434,194 433,194 431,194 429,194 429,191 428,190 427,189 426,189 424,188 423,188 422,187 421,187 420,184 419,183 419,181 419,180 419,178 420,178 420,177 421,176 422,176 421,175 421,174 421,173 422,173 422,172 421,171 422,170 424,170 428,170ZM343,106 343,110 336,110 336,115 334,116 334,117 334,120 326,120 326,121 326,120 330,120 331,119 332,118 332,115 335,112 336,109 337,109 337,108 339,107 340,108 341,108 341,107 342,107 342,106 343,106ZM419,178 419,180 419,181 419,183 420,184 421,187 418,187 417,187 417,189 417,190 417,192 417,195 419,196 419,195 419,198 418,198 417,197 416,196 415,195 414,194 413,195 412,195 411,193 410,193 409,193 408,193 407,192 406,193 405,193 404,193 404,190 404,189 404,188 404,187 403,186 403,184 401,184 400,184 399,184 398,185 398,186 397,186 396,186 395,186 394,185 394,184 393,183 393,181 387,181 386,181 385,181 385,182 384,181 385,181 385,180 385,179 386,179 387,179 387,178 388,178 388,179 389,179 390,178 392,177 392,176 392,174 393,172 394,171 395,170 395,169 395,168 396,167 396,166 396,164 396,163 397,161 397,160 397,159 398,157 399,157 401,157 402,158 403,158 405,159 405,158 406,157 407,158 409,157 410,157 411,156 413,156 414,156 415,156 416,158 417,158 418,158 419,158 420,159 422,160 422,163 422,164 421,164 420,166 420,167 420,168 419,169 419,171 419,172 419,173 418,173 418,174 419,175 419,178ZM443,172 442,170 442,162 444,159 444,158 446,158 447,157 450,157 456,150 457,148 458,147 458,146 458,143 458,142 459,142 461,142 461,141 462,141 462,142 462,143 462,144 462,145 461,147 460,150 459,153 457,156 455,159 453,162 451,163 448,166 446,167 444,170 444,171 443,172ZM438,179 436,176 435,175 428,170 428,168 428,167 429,165 430,164 429,161 429,160 428,158 429,157 431,156 432,156 432,157 432,158 434,158 436,160 437,160 438,160 439,160 440,159 442,158 442,159 444,159 442,162 442,170 443,172 442,173 441,174 440,175 440,176 439,178 438,179ZM409,149 408,149 407,148 407,147 407,146 407,145 406,144 406,143 406,142 405,142 405,140 404,140 404,139 405,138 404,137 405,136 405,134 406,133 408,133 408,124 408,123 410,123 410,119 418,119 426,119 434,119 434,121 434,123 435,126 436,127 437,128 436,129 434,129 434,130 434,131 433,135 433,136 433,137 432,140 431,141 430,143 429,143 429,144 428,146 428,148 428,147 428,146 427,145 426,144 426,142 426,141 425,140 425,141 424,141 425,142 425,143 424,144 423,146 422,146 420,145 419,145 419,146 418,146 418,147 416,147 416,146 414,146 414,147 413,147 412,145 410,145 410,146 409,148 408,148 408,149 409,149ZM408,124 408,133 406,133 405,134 405,136 404,137 405,138 404,139 404,140 405,140 405,142 406,142 406,143 404,143 403,144 402,147 400,148 398,148 398,149 397,149 396,150 393,151 392,151 391,151 390,149 390,148 389,148 388,147 388,145 389,146 390,146 391,146 390,143 390,142 390,141 389,139 389,138 388,138 388,137 387,136 388,133 390,131 391,128 391,123 392,122 391,121 390,120 390,117 392,115 400,120 408,124ZM393,232 394,231 394,232 395,233 396,233 397,233 398,233 400,232 400,224 402,226 401,228 402,228 403,228 404,227 405,226 406,225 407,225 408,226 410,226 411,225 412,225 412,224 413,223 414,223 414,221 416,219 419,218 420,218 421,218 422,218 423,221 424,223 424,225 424,226 423,226 422,226 422,227 421,227 421,228 423,229 424,229 424,228 426,228 425,230 425,232 424,233 423,234 422,235 421,236 420,238 418,240 416,242 415,243 413,244 412,244 410,244 409,244 407,244 406,244 405,244 403,245 401,245 400,246 399,246 398,246 398,245 397,244 397,245 396,244 397,243 396,241 396,239 395,237 394,235 393,232ZM418,233 419,234 418,235 418,236 417,236 416,237 415,237 414,235 415,234 416,233 417,232 418,233ZM422,218 421,218 420,218 419,218 418,217 416,216 415,215 415,214 412,211 412,210 411,210 411,208 413,208 414,208 415,207 417,205 418,205 418,204 419,203 421,203 421,204 422,204 423,204 424,205 425,205 426,206 426,208 425,210 425,212 426,212 425,214 424,216 422,218ZM419,218 416,219 414,221 414,223 413,223 412,224 412,225 411,225 410,226 408,226 407,225 406,225 405,226 404,227 403,228 402,228 401,228 402,226 400,224 400,217 402,217 402,209 403,209 406,208 407,209 408,208 409,208 410,208 411,208 411,210 412,210 412,211 415,214 415,215 416,216 418,217 419,218ZM400,224 400,232 398,233 397,233 396,233 395,233 394,232 394,231 393,232 391,231 390,229 390,227 389,225 389,222 389,219 389,218 388,217 387,215 386,212 385,211 384,209 383,207 384,207 386,206 387,206 388,207 397,207 398,208 403,208 406,207 408,207 409,207 410,208 409,208 408,208 407,209 406,208 403,209 402,209 402,217 400,217 400,224ZM327,137 326,136 325,135 326,134 327,133 327,132 328,131 329,131 330,131 331,131 332,131 333,132 334,134 336,135 336,137 336,138 337,138 337,139 337,140 336,140 335,140 334,140 333,140 329,140 328,140 327,140 326,138 328,138 329,138 330,138 331,138 332,138 332,137 331,137 330,137 329,137 327,137ZM337,140 337,139 337,138 336,138 336,137 336,135 337,133 339,134 340,134 341,134 341,133 349,133 349,132 349,131 348,122 347,112 350,112 357,117 364,122 364,123 365,123 366,124 366,125 369,125 369,130 367,132 367,133 365,133 363,134 362,134 361,134 359,134 358,134 356,135 356,136 354,137 354,138 353,138 352,138 351,138 351,140 350,142 349,143 349,145 348,145 348,144 347,145 346,145 345,145 344,145 343,144 343,143 343,144 343,143 343,142 342,141 342,140 341,140 341,141 340,141 339,141 338,141 337,141 337,140ZM326,121 326,120 334,120 334,117 334,116 336,115 336,110 343,110 343,106 350,112 347,112 348,122 349,131 349,132 349,133 341,133 341,134 340,134 339,134 337,133 336,135 334,134 333,132 332,131 331,131 330,131 329,131 328,131 327,132 327,130 327,129 328,127 327,125 327,124 327,123 327,122 326,121ZM365,154 364,154 363,153 363,147 363,146 362,145 362,144 362,143 363,142 364,142 364,141 365,140 366,140 367,142 367,143 368,144 367,145 366,147 365,149 365,150 365,154ZM390,117 390,120 391,121 392,122 391,123 391,128 390,131 388,133 387,136 388,137 388,138 389,138 389,139 388,139 388,140 387,137 386,137 385,139 383,138 382,138 381,138 380,138 379,139 378,139 376,138 375,139 374,138 373,138 371,137 369,137 368,138 368,139 367,140 367,142 366,140 365,140 364,141 364,140 362,139 362,138 361,137 361,136 361,134 362,134 363,134 365,133 367,133 367,132 369,130 369,125 371,124 377,119 384,115 387,116 388,117 390,117ZM365,154 365,150 365,149 366,147 367,145 368,144 367,143 367,142 367,140 368,139 368,138 369,137 371,137 373,138 374,138 375,139 376,138 378,139 379,139 380,138 381,138 382,138 383,138 385,139 386,137 387,137 388,140 389,141 389,142 387,144 387,145 386,146 386,147 386,148 384,149 384,150 384,151 383,152 382,153 381,152 380,152 379,153 378,153 378,156 377,157 375,158 374,158 373,158 372,158 371,157 370,155 369,154 367,154 365,154ZM389,139 390,141 390,142 390,143 391,146 390,146 389,146 388,145 388,147 389,148 390,148 390,149 391,151 390,154 389,154 389,156 389,157 390,159 391,160 392,161 392,162 392,163 392,164 390,164 389,163 386,163 385,163 384,163 383,163 379,163 380,161 379,160 378,159 377,158 377,157 378,156 378,153 379,153 380,152 381,152 382,153 383,152 384,151 384,150 384,149 386,148 386,147 386,146 387,145 387,144 389,142 389,141 388,140 388,139 389,139ZM362,143 362,144 362,145 363,146 363,147 363,153 364,154 362,155 362,154 361,152 361,151 361,149 361,148 361,147 361,145 360,144 360,143 362,143ZM360,143 360,144 361,145 361,147 361,148 361,149 361,151 361,152 362,154 362,155 359,156 358,157 356,157 354,157 354,156 354,154 354,151 355,150 354,146 354,145 354,143 358,143 359,143 360,143ZM344,145 345,145 346,145 347,145 348,144 348,145 349,145 350,145 350,146 351,146 352,146 353,146 354,146 355,150 354,151 354,154 354,156 354,157 353,157 352,156 351,156 348,157 347,157 345,158 345,156 345,155 344,154 343,154 343,153 343,152 343,151 344,150 343,149 344,149 344,147 343,146 344,145ZM333,140 334,140 335,140 336,140 337,140 337,141 338,141 339,141 340,141 341,141 341,140 342,140 342,141 343,142 343,143 343,144 343,143 343,144 344,145 343,146 344,147 344,149 343,149 344,150 343,151 342,152 341,151 341,150 340,149 339,149 339,148 339,147 338,146 338,145 336,145 336,146 335,146 335,147 334,148 333,147 332,146 331,145 331,144 330,144 330,143 331,142 332,142 333,141 332,141 333,140ZM327,140 328,140 329,140 333,140 332,141 333,141 332,142 331,142 330,143 329,142 328,142 327,141 327,140ZM343,151 343,152 343,153 343,154 344,154 345,155 345,156 345,158 344,158 342,157 340,155 338,154 337,153 338,152 338,151 339,150 340,149 341,150 341,151 342,152 343,151ZM334,148 335,147 335,146 336,146 336,145 338,145 338,146 339,147 339,148 339,149 340,149 339,150 338,151 338,152 337,153 335,152 334,150 334,148ZM349,145 349,143 350,142 351,140 351,138 352,138 353,138 354,138 354,137 356,136 356,135 358,134 359,134 361,134 361,136 361,137 362,138 362,139 364,140 364,141 364,142 363,142 362,143 360,143 359,143 358,143 354,143 354,145 354,146 353,146 352,146 351,146 350,146 350,145 349,145ZM415,156 414,156 413,156 411,156 410,157 409,157 407,158 406,157 405,158 405,159 403,158 402,158 401,157 399,157 398,157 397,159 397,160 396,160 394,160 393,161 392,163 392,162 392,161 391,160 390,159 389,157 389,156 389,154 390,154 391,151 392,151 393,151 396,150 397,149 398,149 398,148 400,148 402,147 403,144 404,143 406,143 406,144 407,145 407,146 407,147 407,148 408,149 409,149 410,150 410,151 412,152 412,153 413,155 414,156 415,156ZM397,160 397,161 396,163 396,164 396,166 396,167 395,168 395,169 395,170 394,171 393,172 392,174 392,176 392,177 390,178 389,179 388,179 388,178 387,178 387,179 386,179 385,178 384,179 382,177 384,176 383,174 384,174 385,173 385,172 386,173 388,174 389,172 389,171 389,169 388,168 389,165 388,165 387,165 386,164 386,163 389,163 390,164 392,164 392,163 393,161 394,160 396,160 397,160ZM383,163 384,163 385,163 386,163 386,164 387,165 388,165 389,165 388,168 389,169 389,171 389,172 388,174 386,173 385,172 385,173 384,174 383,174 384,176 382,177 380,175 379,173 378,171 378,170 378,169 379,167 379,166 380,166 383,166 383,163ZM379,163 383,163 383,166 380,166 379,166 379,165 379,163ZM421,187 422,187 423,188 424,188 426,189 426,190 427,192 426,194 427,196 426,197 425,199 426,199 420,201 421,203 419,203 418,204 418,205 417,205 415,207 414,208 413,208 411,208 410,208 409,207 408,207 406,207 405,206 404,204 404,197 408,197 408,196 408,195 408,194 408,193 409,193 410,193 411,193 412,195 413,195 414,194 415,195 416,196 417,197 418,198 419,198 419,195 419,196 417,195 417,192 417,190 417,189 417,187 418,187 421,187ZM426,189 427,189 428,190 429,191 429,194 429,196 429,199 430,199 431,199 431,201 432,204 431,204 430,206 429,204 429,203 429,202 429,201 428,200 428,201 426,199 425,199 426,197 427,196 426,194 427,192 426,190 426,189ZM429,194 431,194 433,194 434,194 435,194 436,193 437,193 439,193 441,191 441,192 441,194 441,196 441,200 442,201 441,203 440,204 439,206 437,206 435,208 433,210 432,210 430,212 430,213 429,214 430,216 431,217 431,218 431,220 431,221 431,222 430,223 428,224 426,225 425,226 425,227 426,227 426,228 424,228 424,227 424,226 424,225 424,223 423,221 422,218 424,216 425,214 426,212 425,212 425,210 426,208 426,206 425,205 424,205 423,204 422,204 421,204 421,203 420,201 426,199 428,201 428,200 429,201 429,202 429,203 429,204 430,206 431,204 432,204 431,201 431,199 430,199 429,199 429,196 429,194ZM424,228 424,229 423,229 421,228 421,227 422,227 422,226 423,226 424,226 424,227 424,228ZM386,179 385,179 385,180 385,181 384,181 384,179 385,178 386,179ZM385,182 385,181 386,181 387,181 393,181 393,183 394,184 394,185 395,186 396,186 397,186 398,186 398,185 399,184 400,184 401,184 403,184 403,186 404,187 404,188 404,189 404,190 404,193 405,193 406,193 407,192 408,193 408,194 408,195 408,196 408,197 404,197 404,204 405,206 406,207 403,208 398,208 397,207 388,207 387,206 386,206 384,207 383,207 383,206 384,204 384,201 385,198 387,196 387,195 387,193 387,192 387,191 386,190 386,189 386,188 386,187 386,185 385,184 384,182 385,182ZM421,173 421,174 421,175 422,176 421,176 420,177 420,178 419,178 419,175 418,174 419,175 420,173 421,173ZM459,196 460,197 460,199 460,201 461,202 461,203 460,204 460,203 459,203 460,205 460,206 459,206 459,208 458,211 457,214 456,218 455,222 454,224 453,225 451,226 450,225 448,224 448,223 447,221 447,219 447,218 447,216 448,216 448,215 449,213 449,212 448,211 448,209 448,207 449,206 449,204 450,204 451,204 452,204 453,204 454,202 455,201 456,200 456,199 457,199 458,197 458,196 458,195 459,196ZM327,137 329,137 330,137 331,137 332,137 332,138 331,138 330,138 329,138 328,138 326,138 327,137ZM379,100 378,96 377,95 377,94 375,93 375,91 376,90 377,88 376,86 377,85 379,84 380,84 380,85 382,85 381,86 381,87 382,88 382,90 380,91 381,92 382,92 382,93 383,93 383,95 382,96 381,97 380,97 380,98 380,99 379,100ZM343,106 343,103 346,101 348,101 350,100 350,99 353,98 353,97 354,97 355,96 357,95 358,95 357,94 357,92 356,90 356,89 358,88 360,87 361,86 363,86 366,85 370,85 371,85 373,85 375,84 375,85 377,85 376,86 377,88 376,90 375,91 375,93 377,94 377,95 378,96 379,100 380,102 380,103 379,105 380,106 379,107 379,108 379,109 380,111 380,112 381,113 382,113 383,114 384,115 377,119 371,124 369,125 366,125 366,124 365,123 364,123 364,122 357,117 350,112 343,106ZM433,136 433,135 434,131 434,130 434,129 436,129 437,128 438,130 439,132 440,133 442,135 443,137 445,138 445,139 446,139 446,140 445,140 444,139 443,138 442,137 442,136 440,135 439,135 438,135 437,135 436,134 435,136 433,136ZM356,89 356,90 357,92 357,94 358,95 357,95 355,96 354,97 353,97 353,98 350,99 350,100 348,101 346,101 343,103 343,106 342,106 342,107 341,107 341,108 340,108 339,107 337,108 337,109 336,109 335,112 332,115 332,118 331,119 330,120 326,120 326,119 327,118 327,117 327,116 328,115 329,113 330,113 330,112 330,110 331,109 332,108 334,106 335,105 337,105 338,103 339,103 341,101 340,98 341,96 341,95 343,93 345,92 346,91 348,89 348,88 350,88 351,89 353,88 355,89 356,89ZM434,119 426,119 418,119 410,119 410,110 410,102 409,100 410,99 410,98 410,97 413,97 415,98 417,98 418,99 419,98 420,97 422,97 423,97 424,98 426,98 428,98 429,98 430,101 430,102 429,103 429,104 428,105 428,106 427,105 426,104 425,101 425,103 427,106 428,109 429,110 430,112 431,114 431,115 431,116 433,118 434,119ZM410,119 410,123 408,123 408,124 400,120 392,115 390,117 388,117 387,116 384,115 383,114 382,113 381,113 380,112 380,111 379,109 379,108 379,107 380,106 379,105 380,103 380,102 379,100 380,99 380,98 380,97 381,97 382,96 383,95 383,93 385,94 386,94 388,94 390,95 391,97 393,98 396,99 398,100 399,99 400,98 400,97 400,95 402,94 403,94 406,95 406,96 407,96 408,96 410,96 410,97 410,98 410,99 409,100 410,102 410,110 410,119ZM456,150 450,157 447,157 446,158 444,158 444,159 442,159 442,158 440,159 439,160 438,160 437,160 436,160 434,158 432,158 432,157 432,156 431,156 429,153 428,152 427,151 426,150 427,149 428,149 428,148 428,146 429,144 429,143 430,143 431,141 432,140 433,137 433,136 435,136 436,134 437,135 438,135 439,135 440,135 442,136 442,137 443,138 444,139 445,140 444,141 443,142 444,143 445,143 446,143 445,144 446,145 447,147 454,150 456,150ZM445,140 446,140 446,139 447,140 447,141 445,142 446,142 446,143 445,143 444,143 443,142 444,141 445,140ZM458,142 458,143 458,146 458,147 457,148 456,150 454,150 447,147 446,145 445,144 446,143 446,142 447,143 447,144 448,144 449,145 451,144 453,144 455,143 456,143 457,142 458,142ZM428,170 424,170 422,170 421,171 420,171 419,171 419,169 420,168 420,167 420,166 421,164 422,164 422,163 422,160 422,159 424,160 425,159 427,159 428,158 429,160 429,161 430,164 429,165 428,167 428,168 428,170ZM421,171 422,172 422,173 421,173 420,173 419,175 418,174 418,173 419,173 419,172 419,171 420,171 421,171ZM422,160 420,159 419,158 418,158 417,158 416,158 415,156 414,156 413,155 412,153 412,152 410,151 410,150 409,149 408,149 408,148 409,148 410,146 410,145 412,145 413,147 414,147 414,146 416,146 416,147 418,147 418,146 419,146 419,145 420,145 422,146 423,146 424,144 425,143 425,142 424,141 425,141 425,140 426,141 426,142 426,144 427,145 428,146 428,147 428,148 428,149 427,149 426,150 427,151 428,152 429,153 431,156 429,157 428,158 427,159 425,159 424,160 422,159 422,160Z',
    'North America':
      'M114,58 110,56 109,55 105,54 104,52 104,50 102,49 101,47 99,46 99,45 100,44 100,42 97,41 95,38 93,37 91,36 90,35 89,33 87,34 85,35 83,34 82,33 80,32 78,32 78,19 78,11 82,12 85,13 87,13 89,12 91,11 94,12 97,11 100,10 102,11 103,10 104,9 105,10 108,12 111,10 111,12 114,11 115,11 117,11 120,12 125,13 128,13 130,13 132,14 129,15 133,16 138,15 140,15 142,16 144,15 142,14 144,14 146,13 148,13 149,14 151,15 154,15 157,16 160,15 163,15 163,14 165,14 168,14 168,17 169,15 171,15 172,13 169,11 167,10 167,8 170,6 172,7 174,8 177,10 175,11 179,12 179,14 182,12 184,14 183,15 185,17 187,15 189,13 189,11 192,11 195,11 197,12 198,14 196,15 197,16 197,17 193,19 191,19 188,18 188,19 186,21 185,22 183,24 180,24 179,25 178,26 176,27 174,28 172,31 171,33 171,35 174,36 174,38 175,40 178,39 182,40 184,41 185,42 188,43 190,44 193,44 195,44 195,46 196,48 197,51 200,53 202,52 203,50 202,46 200,45 204,44 206,42 207,41 207,39 205,37 203,36 205,33 204,31 204,28 205,27 209,28 211,28 212,28 214,28 217,30 221,31 221,33 221,35 223,36 225,37 228,36 230,33 231,32 232,34 235,37 237,40 236,41 239,43 241,44 244,44 245,45 246,47 248,47 248,48 249,51 247,52 246,52 242,53 240,55 237,55 232,55 229,55 227,55 226,57 223,58 220,61 218,63 219,62 223,59 227,57 230,57 232,58 230,60 230,62 231,64 234,65 237,65 239,62 239,64 240,65 238,66 233,67 232,68 229,70 228,70 228,68 231,66 228,66 226,66 224,65 224,62 224,61 222,62 222,61 220,63 219,65 219,66 218,66 217,66 217,67 213,67 210,67 209,67 207,69 206,70 205,70 203,70 202,70 202,71 202,72 200,73 197,73 195,74 194,74 194,73 195,71 196,70 195,68 195,66 193,65 193,64 192,64 192,63 191,64 191,63 190,63 190,62 189,62 187,61 185,60 183,59 181,60 178,59 177,60 175,59 173,59 171,58 170,57 170,58 166,58 159,58 152,58 146,58 140,58 134,58 128,58 126,58 120,58 114,58ZM192,27 193,26 196,26 196,27 194,28 192,28 192,27ZM200,4 198,3 198,2 199,2 204,2 207,4 205,4 203,4 201,4 200,4ZM199,28 200,28 201,28 201,29 200,29 199,28ZM173,-1 172,0 169,0 166,-1 167,-2 170,-2 172,-1 173,-1ZM172,-6 171,-6 168,-6 167,-7 171,-7 173,-7 172,-6ZM166,-9 169,-8 168,-8 165,-7 164,-8 163,-9 165,-9 166,-9ZM184,1 180,0 175,0 174,-2 174,-3 172,-4 168,-4 166,-5 167,-6 171,-5 173,-5 177,-5 179,-4 178,-3 180,-3 182,-2 184,-2 187,-2 190,-2 194,-3 198,-2 200,-2 200,-1 199,0 196,1 194,0 188,1 184,1ZM137,-8 140,-7 136,-6 133,-7 135,-8 137,-8ZM138,-9 141,-9 138,-8 135,-8 135,-9 137,-9 138,-9ZM249,53 248,54 246,56 248,55 249,56 248,56 250,57 251,56 253,57 252,59 254,58 254,60 255,61 254,63 253,63 252,63 252,61 249,63 248,62 249,61 247,61 245,61 241,61 241,60 242,59 243,57 245,54 247,53 248,52 249,52 249,53ZM192,22 194,22 197,23 197,24 198,24 200,25 198,25 195,25 194,24 192,25 189,26 188,25 186,25 187,24 188,22 188,20 190,20 190,21 191,21 192,22ZM202,5 204,4 209,5 212,7 212,8 216,7 218,8 222,9 224,10 226,12 222,13 227,15 230,15 233,17 236,18 236,19 232,22 230,21 227,19 224,19 224,20 226,22 229,23 231,25 230,27 227,26 222,25 225,27 227,28 228,29 222,28 218,26 216,25 213,24 210,22 210,23 205,23 203,23 204,21 208,21 212,21 211,20 212,19 215,17 214,16 213,15 210,14 206,13 208,12 205,11 204,11 202,10 201,11 197,11 190,11 186,10 183,10 181,9 183,8 180,8 180,5 181,3 183,3 188,2 187,3 188,5 190,3 195,2 199,4 199,6 202,5ZM171,1 175,1 179,2 176,4 174,4 171,6 169,6 168,4 168,3 169,2 171,1ZM114,-3 118,-5 122,-6 125,-6 128,-7 127,-5 126,-4 124,-4 120,-3 117,-3 114,-3ZM95,46 97,46 96,49 98,51 97,51 96,50 95,49 94,48 94,47 94,46 95,46ZM149,-10 153,-10 158,-9 160,-8 161,-7 157,-8 154,-8 150,-8 152,-9 149,-10ZM113,59 112,59 109,58 108,57 106,57 106,56 104,56 103,54 105,54 107,55 108,55 109,56 110,57 112,58 113,59ZM117,0 120,1 125,1 127,2 129,3 126,3 122,5 119,6 119,7 114,8 113,7 108,6 109,5 110,4 112,2 110,1 117,0ZM144,-3 146,-3 148,-3 149,-2 147,-1 141,0 136,1 133,1 132,0 136,-1 127,-1 125,-1 127,-3 129,-4 135,-3 138,-2 142,-2 139,-4 141,-5 143,-5 144,-3ZM147,4 149,4 150,7 151,8 154,9 158,10 158,11 155,12 156,12 155,13 152,13 148,12 146,12 142,13 137,14 133,14 132,13 130,12 128,12 125,11 127,10 130,10 133,10 135,10 131,9 127,9 124,9 123,8 128,8 125,8 121,7 123,5 124,4 130,3 132,3 131,5 135,4 138,5 140,4 142,5 144,7 145,6 143,4 145,3 147,4ZM159,4 157,3 159,2 162,2 165,2 166,3 164,4 167,5 167,7 163,8 161,7 160,7 155,5 155,4 159,4ZM147,2 149,2 151,3 149,4 146,3 147,2ZM163,-5 165,-4 165,-2 164,-1 160,-1 158,-1 158,-2 155,-2 155,-4 157,-4 160,-4 163,-4 163,-5ZM168,-13 169,-14 171,-14 171,-15 175,-15 178,-14 181,-13 184,-13 186,-11 188,-11 186,-10 182,-8 178,-8 174,-8 172,-9 172,-10 174,-11 170,-11 168,-11 167,-12 168,-13ZM177,-16 180,-17 182,-17 186,-17 189,-18 191,-18 194,-17 195,-18 198,-19 201,-19 208,-19 209,-19 214,-19 219,-19 223,-19 228,-19 233,-19 236,-18 236,-17 231,-16 226,-16 225,-15 229,-15 224,-14 221,-13 218,-12 214,-11 212,-11 206,-10 209,-10 208,-10 209,-9 207,-8 204,-7 203,-6 200,-6 201,-5 204,-5 199,-3 194,-4 188,-4 185,-4 181,-4 181,-5 184,-6 183,-7 185,-7 190,-6 187,-8 184,-8 186,-9 189,-10 190,-11 187,-11 186,-13 192,-12 193,-12 196,-13 192,-13 185,-13 181,-14 180,-15 177,-15 177,-16ZM210,16 208,17 206,17 206,16 206,15 208,14 210,15 210,16ZM167,12 169,13 167,13 165,13 163,13 160,12 162,11 164,10 166,11 167,11 167,12ZM231,56 232,56 234,56 236,57 236,58 235,58 233,57 231,56ZM232,62 233,63 234,64 236,64 235,64 234,65 232,64 231,63 232,62ZM114,58 120,58 126,58 128,58 134,58 140,58 146,58 152,58 159,58 166,58 170,58 170,57 171,58 173,59 175,59 177,60 178,59 181,60 183,59 185,60 187,61 189,62 190,62 190,63 191,63 191,64 192,63 192,64 193,64 193,65 195,66 195,68 196,70 195,71 194,73 194,74 195,74 197,73 200,73 202,72 202,71 202,70 203,70 205,70 206,70 207,69 209,67 210,67 213,67 217,67 217,66 218,66 219,66 219,65 220,63 222,61 222,62 224,61 224,62 224,65 226,66 226,67 224,68 222,69 220,70 219,71 218,72 218,73 219,74 220,74 220,73 220,74 219,75 218,75 216,75 215,75 214,75 213,76 216,75 216,76 213,77 212,77 212,76 211,77 212,77 212,79 210,80 209,79 209,80 210,81 210,82 209,82 208,84 209,83 208,82 207,80 207,81 207,82 206,82 207,83 207,85 208,85 208,86 209,88 207,90 205,90 204,92 203,92 202,93 199,95 198,96 197,97 197,99 197,100 198,102 199,104 199,105 200,108 200,109 200,110 199,111 199,112 198,111 197,110 196,108 195,106 194,105 195,104 194,103 193,101 192,100 190,101 189,101 188,100 187,100 185,100 183,100 182,100 181,100 181,101 181,102 182,102 181,102 180,102 178,102 177,101 175,102 174,101 172,101 171,102 169,103 167,104 166,105 165,106 165,108 165,109 166,110 165,110 164,109 162,109 161,108 161,106 160,105 159,103 158,102 157,101 155,101 154,103 152,102 151,101 151,100 150,99 149,98 148,97 147,97 144,97 142,97 138,97 133,96 130,95 131,94 128,95 126,95 125,94 124,92 123,92 123,91 122,91 121,91 119,90 119,89 117,87 115,84 115,83 114,82 113,80 112,79 111,77 112,75 112,74 111,72 112,70 112,68 112,66 112,63 111,61 111,60 111,59 114,60 115,62 115,61 115,60 114,58ZM49,123 50,123 50,124 50,125 49,125 48,125 48,124 48,123 48,122 49,123ZM48,121 48,122 47,122 47,121 48,121ZM46,120 46,121 45,121 45,120 46,120ZM44,119 45,120 44,120 43,120 43,119 44,119ZM41,118 41,119 40,118 41,118ZM27,32 29,32 29,33 28,34 26,33 25,33 27,32ZM54,38 55,38 56,38 54,39 52,40 51,40 51,39 52,38 54,38ZM78,11 78,19 78,32 80,32 82,33 83,34 85,35 87,34 89,33 90,35 91,36 93,37 95,38 97,41 100,42 100,44 99,45 98,44 96,43 95,41 93,39 92,37 90,37 87,37 84,36 80,34 78,34 75,33 72,33 68,32 66,31 64,31 64,33 63,33 61,34 59,34 57,35 56,34 57,31 59,31 59,30 56,31 55,33 52,34 53,36 52,37 49,38 47,39 47,40 44,41 43,42 41,43 39,43 38,43 36,44 34,45 30,46 30,45 32,44 34,43 36,42 39,42 40,41 43,40 43,39 45,38 45,37 46,35 44,36 43,36 42,37 41,35 40,36 39,35 37,36 36,36 36,35 36,34 35,33 32,33 31,32 29,32 29,31 28,30 29,28 30,27 31,26 32,26 34,26 35,25 37,25 38,25 38,23 37,23 38,22 37,22 35,23 34,23 33,23 30,23 27,22 26,22 24,20 27,19 31,18 33,18 32,19 37,19 35,18 33,17 31,16 29,15 26,14 28,13 31,13 34,12 34,11 36,10 38,9 42,8 44,9 47,7 50,8 51,9 52,8 56,9 55,9 59,10 61,9 65,10 69,10 70,11 73,10 76,11 78,11ZM17,24 18,25 19,25 21,25 23,26 22,26 21,26 19,26 19,25 17,26 16,25 17,24ZM217,124 217,125 217,126 216,126 217,127 215,127 214,127 213,127 212,127 211,127 211,126 213,126 215,126 214,125 214,124 213,124 214,123 215,123 217,124ZM217,127 216,126 217,126 217,125 217,124 217,123 218,123 220,124 220,125 222,125 221,125 222,125 223,126 223,127 222,127 221,127 220,127 219,127 218,127 217,128 217,127ZM202,108 203,108 204,108 202,109 202,108ZM204,107 206,108 206,110 205,109 205,108 204,107ZM204,111 205,113 205,115 204,115 204,113 203,113 204,111ZM266,-18 273,-19 280,-19 283,-20 290,-20 306,-20 318,-18 315,-17 307,-17 296,-17 297,-17 304,-17 310,-16 314,-17 316,-16 314,-15 319,-15 328,-16 334,-16 336,-15 327,-13 326,-13 320,-12 325,-12 322,-11 321,-9 321,-7 323,-5 320,-5 317,-4 320,-3 321,-1 319,-1 321,1 317,1 319,2 318,3 316,3 313,3 315,5 315,6 311,5 310,5 313,6 316,7 316,9 313,9 311,9 309,7 310,9 307,10 313,10 315,10 310,12 305,14 299,15 296,15 294,16 292,18 287,20 286,20 283,20 280,21 279,22 279,24 278,25 274,27 275,29 274,31 273,33 270,33 267,31 263,31 262,30 260,28 257,25 256,23 255,21 253,19 253,18 252,17 254,14 257,13 258,12 258,11 256,11 255,12 253,12 251,11 250,10 251,9 253,9 257,9 254,8 252,7 250,7 248,7 251,5 249,4 248,2 245,0 243,-1 243,-2 237,-3 233,-3 228,-3 223,-3 221,-4 217,-5 222,-6 226,-6 218,-7 213,-8 214,-8 221,-10 229,-11 224,-12 226,-13 233,-15 236,-15 235,-16 239,-17 246,-17 252,-17 254,-16 259,-17 264,-17 267,-16 271,-16 266,-17 266,-18ZM126,95 128,95 131,94 130,95 133,96 138,97 142,97 144,97 147,97 148,97 149,98 150,99 151,100 151,101 152,102 154,103 155,101 157,101 158,102 159,103 160,105 161,106 161,108 162,109 164,109 165,110 166,110 165,112 165,113 164,116 164,118 165,119 165,120 166,122 167,123 167,125 168,126 170,126 171,127 173,127 174,126 176,126 177,126 178,125 179,123 179,121 181,120 183,120 185,120 186,120 186,121 185,122 185,124 185,125 184,127 184,126 183,126 182,128 182,127 182,128 180,128 178,128 178,129 177,129 178,130 179,130 179,131 179,132 177,132 176,134 176,135 173,133 172,132 171,132 169,132 168,133 167,133 165,132 164,132 162,131 161,130 158,129 157,128 156,128 155,128 153,127 152,126 150,125 149,123 149,122 149,121 149,120 149,119 149,118 148,117 146,115 144,113 143,111 141,110 141,109 140,108 139,107 139,105 138,105 136,104 136,103 135,102 134,100 134,99 134,98 132,97 130,96 130,97 130,98 131,100 131,101 133,103 134,104 134,105 135,106 136,107 137,108 137,110 138,111 139,112 139,113 140,113 140,114 141,115 141,116 140,117 139,115 138,114 137,113 136,112 136,111 135,109 134,109 133,108 132,107 131,107 130,106 130,105 131,106 132,105 132,104 130,102 129,101 128,100 127,99 127,97 126,95ZM205,148 205,149 206,150 205,151 204,151 204,152 204,151 203,150 204,149 203,149 203,148 202,148 201,148 200,149 199,149 199,150 200,151 199,151 199,152 198,152 198,150 198,151 197,151 197,150 196,150 195,149 194,149 194,150 194,149 194,148 195,148 194,148 194,147 195,146 196,147 196,148 197,148 198,148 199,148 200,147 201,146 202,147 203,147 204,147 205,148ZM195,146 194,147 194,148 195,148 194,148 194,149 193,149 193,148 192,147 191,147 191,146 190,145 190,146 189,146 188,145 189,144 188,143 189,143 190,143 191,143 192,144 193,143 193,145 194,146 195,146ZM193,143 192,144 191,143 190,143 189,143 188,142 187,141 186,140 185,139 186,139 186,138 187,138 186,137 187,137 188,136 188,137 189,137 189,136 190,136 190,135 191,135 192,135 193,135 193,134 194,134 193,135 194,136 193,137 193,138 193,139 193,140 193,141 193,142 192,142 192,143 193,143ZM194,134 193,134 193,135 192,135 191,135 190,135 190,136 189,136 189,137 188,137 188,136 187,137 186,137 187,138 186,138 186,139 185,139 185,138 184,138 185,137 184,137 183,137 182,136 181,136 182,135 182,134 183,133 184,133 184,132 185,132 186,133 187,132 188,132 189,132 190,132 191,132 192,133 193,134 194,134ZM181,136 182,136 183,137 184,137 185,137 184,138 183,138 182,138 181,138 180,138 180,137 181,136ZM176,135 176,134 177,132 179,132 179,131 179,130 178,130 177,129 178,129 178,128 180,128 182,128 182,130 182,132 183,133 183,132 184,133 183,133 182,134 182,135 181,136 180,137 179,137 178,137 177,136 176,135ZM182,128 182,127 182,128 183,126 183,127 184,127 183,128 184,129 183,129 184,130 183,131 182,132 182,130 182,128ZM227,126 228,127 229,127 228,128 227,128 226,128 226,127 226,126 227,126ZM205,126 206,127 207,127 208,128 206,128 204,128 203,127 204,126 205,126ZM195,116 197,116 199,116 201,117 201,118 203,117 204,118 206,119 207,120 208,120 209,121 210,121 212,122 211,123 210,123 209,123 207,123 204,123 206,122 205,121 204,121 203,121 203,119 201,119 200,119 199,118 196,118 196,117 194,117 193,118 192,118 192,119 191,119 190,119 191,118 192,117 193,116 195,116ZM237,144 238,143 238,144 238,145 236,146 236,145 237,145 237,144Z',
    Asia: 'M535,57 533,59 532,59 531,61 530,62 526,62 525,66 524,66 520,67 522,71 520,71 521,73 519,72 518,72 515,71 512,71 511,72 508,71 507,71 507,72 504,72 502,72 502,73 501,73 498,75 497,76 497,77 496,75 493,75 493,74 492,74 492,71 490,70 486,70 484,70 482,68 480,67 477,66 477,65 472,67 472,75 471,75 470,73 468,73 466,73 465,74 465,73 465,72 463,71 462,69 461,68 463,68 463,66 464,66 466,66 466,64 466,63 464,63 462,62 460,63 458,64 457,63 457,62 456,61 455,61 453,59 454,57 455,54 457,56 457,54 462,52 465,52 469,53 471,54 474,53 477,53 479,54 480,54 483,54 483,53 480,51 482,50 481,49 483,49 482,47 483,46 490,46 491,45 496,44 498,43 502,44 502,46 504,46 507,46 507,48 509,48 514,45 513,46 516,48 520,54 521,52 524,54 527,53 528,53 529,55 530,55 531,56 534,56 535,57ZM472,75 472,67 477,65 477,66 480,67 482,68 484,70 486,70 490,70 492,71 492,74 493,74 493,75 496,75 497,77 497,76 498,75 501,73 502,73 503,73 501,75 502,75 504,75 506,76 504,78 502,77 501,78 501,77 501,76 499,76 498,78 497,79 495,79 495,80 496,80 497,82 496,84 494,84 493,84 493,83 490,82 488,80 487,79 485,78 484,76 483,75 481,75 480,75 480,73 477,72 476,73 474,74 474,75 472,75ZM642,174 642,181 642,189 640,187 638,186 638,187 635,187 636,185 637,184 637,182 636,180 632,178 630,178 627,176 627,177 626,177 626,176 626,175 624,174 626,174 628,174 627,173 624,173 624,172 622,171 621,170 624,170 625,169 628,170 628,171 629,174 631,176 633,173 635,172 637,172 638,173 640,173 642,174ZM610,188 610,189 609,191 607,191 607,190 608,189 610,188ZM628,184 628,182 629,181 629,180 629,181 629,182 628,184ZM596,159 595,161 596,163 596,164 598,166 596,166 595,168 595,170 593,171 593,174 592,177 592,176 590,177 589,176 588,176 587,175 584,176 583,175 582,175 580,175 580,172 579,171 578,169 578,167 578,165 579,163 580,165 581,166 582,166 584,166 585,165 586,165 588,165 589,165 590,162 591,161 592,158 594,158 596,159ZM619,174 621,175 622,177 620,176 618,176 617,176 616,176 616,174 619,174ZM614,177 612,176 612,175 614,175 614,176 614,177ZM616,163 616,164 617,165 617,167 616,167 616,169 617,170 616,170 615,169 615,166 615,164 616,163ZM606,166 608,166 610,164 610,165 609,167 607,167 605,167 602,167 600,167 600,169 602,171 603,170 607,169 607,170 606,170 605,171 603,172 605,175 605,176 606,179 606,180 605,181 604,180 605,178 603,179 603,178 603,177 602,176 602,174 601,175 601,177 601,180 600,181 599,180 599,178 599,176 598,176 598,174 598,173 599,171 600,168 600,167 602,165 603,166 606,166ZM601,191 598,190 600,189 601,190 602,190 601,191ZM603,187 604,187 606,186 606,187 603,188 600,188 600,187 601,187 603,187ZM597,187 598,187 598,188 596,188 595,188 593,188 594,187 595,187 596,186 597,187ZM577,182 577,183 581,183 582,183 585,184 586,185 589,185 591,187 589,188 587,187 585,187 583,187 581,186 579,185 577,185 573,185 573,184 571,183 572,181 575,181 576,182 577,182ZM569,170 569,172 570,173 571,173 572,175 572,178 572,181 569,181 568,179 565,177 564,176 563,174 562,173 560,169 559,168 558,166 557,164 555,162 554,161 553,159 551,157 551,156 552,156 555,156 557,158 558,160 559,161 561,163 563,163 565,165 566,167 568,168 567,170 568,170 569,170ZM610,188 610,187 612,187 613,187 614,187 615,187 614,188 612,188 610,189 610,188ZM431,94 431,95 430,95 430,96 430,97 431,97 431,98 430,102 430,101 429,98 429,97 430,96 430,94 431,94 431,93 432,93 432,94 431,94ZM432,93 431,93 431,94 430,94 431,92 432,90 433,90 433,91 432,92 432,93ZM431,97 430,97 430,96 430,95 431,95 431,96 431,97ZM431,95 431,94 434,95 438,93 438,96 434,97 436,99 435,100 433,101 433,102 432,102 430,102 431,98 431,97 431,96 431,95ZM463,113 464,113 464,114 465,114 467,114 468,114 469,112 471,111 472,109 473,110 473,112 472,112 472,113 472,114 471,114 471,115 470,116 470,117 464,116 463,114 463,113ZM462,112 461,111 462,109 463,109 463,110 463,111 463,113 462,113 462,112ZM456,101 456,102 457,104 455,104 455,103 453,103 455,100 456,101ZM438,96 438,93 442,91 443,88 443,86 444,86 445,84 446,84 448,84 449,85 450,84 451,87 452,88 452,89 451,90 451,92 452,94 455,95 456,97 455,98 456,98 456,99 457,101 456,101 455,100 453,103 449,102 444,98 441,96 438,96ZM470,117 470,116 471,115 471,114 472,114 472,113 472,112 473,112 474,113 475,114 476,115 477,115 478,116 479,117 480,117 480,118 479,119 479,120 478,120 477,122 476,122 475,124 476,125 475,125 474,125 473,126 473,127 473,128 471,128 471,129 470,130 468,130 467,130 466,131 466,129 464,125 470,123 471,118 470,117ZM473,110 472,109 473,109 473,110ZM565,141 565,138 566,136 569,136 570,136 572,137 573,135 575,136 575,138 575,140 572,142 572,143 570,143 569,144 567,144 566,143 565,141ZM570,136 569,136 566,136 565,138 565,141 563,140 562,140 562,138 560,138 560,140 559,144 558,146 558,147 560,147 561,149 561,151 562,153 563,153 564,154 564,155 562,155 562,154 561,153 560,153 559,153 559,151 558,150 557,149 557,150 556,149 557,148 557,146 558,143 559,141 558,139 558,138 558,137 557,135 556,134 557,134 558,132 557,130 556,128 555,126 556,126 557,124 558,124 559,123 560,122 561,123 561,124 563,124 562,127 562,129 564,127 565,128 566,128 566,127 568,127 569,129 570,131 571,133 571,135 570,136ZM575,136 573,135 572,137 570,136 571,135 571,133 570,131 569,129 568,127 566,127 566,128 565,128 564,127 562,129 562,127 563,124 561,124 561,123 560,122 561,121 562,120 563,120 564,120 563,118 564,117 566,119 566,121 569,121 570,123 568,124 568,125 570,126 572,129 573,131 575,132 575,134 575,136ZM560,122 559,123 558,124 557,124 556,126 555,126 556,128 557,130 558,132 557,134 556,134 557,135 558,137 558,138 558,139 559,141 558,143 557,146 557,144 558,142 557,141 557,138 556,137 556,135 555,132 554,130 553,131 551,133 550,132 548,132 549,129 549,127 547,124 546,123 545,121 545,120 545,118 546,118 546,117 547,116 547,114 548,114 549,112 549,111 550,109 550,108 553,107 554,107 554,106 555,105 555,104 556,104 556,106 557,106 557,108 557,110 555,112 555,114 557,114 558,116 559,116 558,118 560,119 561,119 562,119 562,120 561,121 560,122ZM569,144 570,143 572,143 572,142 575,140 575,138 575,136 575,134 575,132 573,131 572,129 570,126 568,125 568,124 570,123 569,121 566,121 566,119 564,117 565,117 567,117 569,117 571,115 572,116 573,117 573,118 574,119 576,120 573,121 572,124 571,125 573,127 575,130 577,132 578,134 579,138 578,142 577,143 574,145 573,147 570,149 570,147 570,146 569,144ZM621,73 622,73 621,73 620,74 619,74 619,76 618,77 617,78 616,78 615,79 615,80 616,80 617,81 616,82 614,82 613,83 612,83 611,83 610,83 609,82 610,81 611,79 609,79 609,78 610,77 612,76 614,74 615,75 616,75 616,74 619,73 620,71 621,73ZM612,83 613,83 614,82 616,82 617,81 618,84 619,85 619,88 618,89 616,89 615,90 613,91 613,89 613,88 612,85 614,85 612,83ZM536,57 538,57 541,55 544,54 546,54 548,54 550,55 552,56 555,56 556,55 556,53 558,51 560,52 562,52 564,53 565,54 567,55 569,55 572,55 574,55 576,56 577,57 579,57 581,57 583,57 586,57 589,55 590,55 591,56 593,56 592,57 591,60 591,61 593,60 595,61 596,60 598,61 600,62 599,63 598,63 595,63 593,64 592,65 589,66 587,67 585,67 584,67 583,68 583,69 584,70 582,70 581,72 578,72 575,72 572,73 570,74 569,74 567,74 564,72 562,72 559,72 555,72 553,72 552,71 551,68 549,68 547,67 544,66 542,66 541,65 542,63 541,61 538,60 536,59 536,57ZM555,104 555,105 554,106 554,107 553,107 550,108 550,109 549,111 549,112 548,114 547,114 547,116 546,117 546,118 545,118 544,115 543,116 542,115 543,114 544,114 545,112 544,111 542,111 540,111 540,110 539,109 537,108 536,110 538,111 537,112 536,113 537,113 537,115 538,117 538,118 538,119 536,119 534,120 534,121 533,123 530,124 528,127 526,128 524,130 524,131 523,131 522,132 521,132 520,134 520,137 521,139 520,141 520,145 519,145 518,147 517,148 516,149 515,150 513,148 512,145 511,143 511,141 510,139 509,137 509,135 507,132 506,128 506,125 506,122 505,120 502,121 501,121 498,118 499,117 496,115 498,113 502,113 502,111 501,110 500,108 499,107 501,105 504,105 506,103 507,101 509,98 509,97 511,95 509,94 508,93 507,91 508,90 512,90 514,90 516,88 518,91 518,93 518,94 518,95 517,95 517,97 519,99 522,100 521,101 520,103 522,104 524,105 527,106 529,107 531,108 532,108 534,109 536,109 536,108 536,106 536,105 537,105 538,107 539,108 541,108 542,108 544,108 544,106 543,106 545,105 547,104 549,102 551,103 552,102 553,103 552,104 555,104ZM545,118 545,120 545,121 544,120 544,119 544,118 543,117 541,117 541,118 541,119 540,118 539,119 538,118 538,117 537,115 537,113 536,113 537,112 538,111 536,110 537,108 539,109 540,110 540,111 542,111 544,111 545,112 544,114 543,114 542,115 543,116 544,115 545,118ZM543,106 544,106 544,108 542,108 541,108 539,108 538,107 539,105 540,104 541,105 543,105 543,106ZM536,105 536,106 536,108 536,109 534,109 532,108 531,108 529,107 527,106 524,105 522,104 520,103 521,101 522,100 523,100 525,100 527,102 528,102 528,103 530,104 532,105 534,105 536,105ZM516,88 514,90 512,90 508,90 507,91 508,93 509,94 511,95 509,97 509,98 507,101 506,103 504,105 501,105 499,107 500,108 501,110 502,111 502,113 498,113 496,115 495,114 494,113 493,111 489,111 486,111 483,112 484,109 487,108 486,107 486,106 485,104 484,103 483,102 482,101 485,102 487,102 488,102 489,101 490,102 493,101 493,99 494,98 495,98 496,97 497,97 498,97 499,96 499,95 499,94 501,93 500,91 502,92 502,91 502,90 503,89 503,88 503,87 504,86 506,85 508,85 509,85 510,84 512,85 512,87 516,88ZM493,84 494,84 496,84 496,85 498,84 499,83 500,83 501,83 501,82 502,81 503,82 502,83 503,83 503,85 504,85 505,85 507,84 508,84 510,84 509,85 508,85 506,85 504,86 503,87 503,88 503,89 502,90 502,91 502,92 500,91 501,93 499,94 499,95 499,96 498,97 497,97 496,97 495,98 494,98 493,99 493,101 490,102 489,101 488,102 487,102 485,102 482,101 484,99 483,97 482,97 482,96 481,94 482,93 481,92 482,91 482,88 484,89 486,88 486,87 488,87 489,86 489,84 491,84 491,83 492,84 493,84ZM496,84 497,82 496,80 495,80 495,79 497,79 498,78 499,76 501,76 501,77 501,78 502,77 501,78 499,78 499,79 501,79 504,80 507,79 508,81 509,81 510,82 510,83 510,84 508,84 507,84 505,85 504,85 503,85 503,83 502,83 503,82 502,81 501,82 501,83 500,83 499,83 498,84 496,85 496,84ZM502,73 502,72 504,72 507,72 507,71 508,71 511,72 512,71 515,71 518,72 519,72 521,73 520,73 517,74 516,75 514,76 513,77 511,77 510,77 508,78 508,79 507,79 504,80 501,79 499,79 499,78 501,78 502,77 504,78 506,76 504,75 502,75 501,75 503,73 502,73ZM465,74 466,73 468,73 470,73 471,75 472,75 474,75 474,74 476,73 477,72 480,73 480,75 481,75 483,75 484,76 485,78 487,79 488,80 490,82 493,83 493,84 492,84 491,83 491,84 489,84 489,86 488,87 486,87 486,88 484,89 482,88 482,86 481,86 478,84 477,84 475,82 473,82 472,83 471,83 470,84 468,84 467,83 468,80 466,80 467,78 465,78 466,76 468,77 469,76 468,75 467,73 466,74 466,75 465,74ZM457,101 456,99 456,98 455,98 456,97 455,95 452,94 451,92 451,90 452,89 452,88 451,87 450,84 448,83 449,82 448,79 450,79 451,81 452,81 453,81 455,79 456,79 457,80 456,81 457,82 458,82 458,83 460,84 462,85 465,85 468,85 468,84 470,84 471,83 472,83 473,82 475,82 477,84 478,84 481,86 482,86 482,88 482,91 481,92 482,93 481,94 482,96 482,97 483,97 484,99 482,101 483,102 484,103 485,104 486,106 486,107 487,108 484,109 483,112 479,111 477,110 475,110 474,107 473,107 471,107 469,108 467,108 465,106 463,105 462,103 460,100 459,101 458,100 457,101ZM431,94 432,94 432,93 432,92 433,91 433,90 432,90 432,88 432,87 433,87 433,86 433,85 434,86 436,85 437,85 439,85 441,85 442,85 445,84 444,86 443,86 443,88 442,91 438,93 434,95 431,94ZM453,81 452,81 451,80 451,79 450,79 449,78 447,77 448,76 447,76 450,75 450,76 451,76 451,77 452,78 451,78 452,79 453,79 453,81ZM450,84 449,85 448,84 446,84 445,84 442,85 441,85 439,85 437,85 436,85 434,86 433,85 433,86 433,87 432,87 432,86 431,86 429,85 428,87 425,87 423,86 421,85 421,86 419,87 417,85 415,86 414,83 413,82 414,80 412,79 415,77 418,77 418,75 422,76 425,74 427,73 430,73 434,75 437,76 439,76 441,76 443,75 445,74 447,76 448,76 447,77 449,78 450,79 448,79 449,82 448,83 450,84ZM412,74 414,73 416,73 416,74 418,75 418,76 415,76 414,76 413,78 412,77 412,76 413,76 413,74 412,74ZM524,151 523,153 522,154 521,155 520,153 519,150 520,146 522,147 523,149 524,151ZM579,127 577,126 577,124 578,123 580,123 582,123 582,124 581,125 581,126 579,127ZM521,73 520,71 522,71 520,67 524,66 525,66 526,62 530,62 531,61 532,59 533,59 535,57 536,57 536,59 538,60 541,61 542,63 541,65 542,66 544,66 547,67 549,68 551,68 552,71 553,72 555,72 559,72 562,72 564,72 567,74 569,74 570,74 572,73 575,72 578,72 581,72 582,70 584,70 583,69 583,68 584,67 585,67 587,67 589,66 592,65 593,64 595,63 598,63 599,63 600,62 598,61 596,60 595,61 593,60 591,61 591,60 592,57 593,56 596,57 599,55 599,54 600,52 601,51 601,50 600,49 602,48 604,48 607,48 610,48 612,49 613,51 614,52 615,54 615,56 619,57 621,58 622,60 625,60 627,60 630,59 629,61 628,62 628,64 626,66 624,66 622,67 623,69 622,71 621,71 621,73 620,71 619,73 616,74 616,75 615,75 614,74 612,76 610,77 609,78 606,79 604,80 602,80 603,79 604,77 603,76 602,77 599,78 598,80 596,80 595,81 596,82 598,83 598,84 599,84 602,83 603,84 605,84 605,85 602,86 601,87 599,88 598,89 600,91 601,93 602,95 604,97 604,98 603,99 603,100 604,101 604,103 603,104 602,105 601,107 599,110 597,113 595,115 592,117 590,117 588,118 588,117 586,118 584,120 582,120 581,122 580,122 579,121 580,120 577,119 576,120 574,119 573,118 573,117 572,116 571,115 569,117 567,117 565,117 564,117 563,118 564,120 563,120 562,120 562,119 561,119 560,119 558,118 559,116 558,116 557,114 555,114 555,112 557,110 557,108 557,106 556,106 556,104 555,104 552,104 553,103 552,102 551,103 549,102 547,104 545,105 543,106 543,105 541,105 540,104 539,105 538,107 537,105 536,105 534,105 532,105 530,104 528,103 528,102 527,102 525,100 523,100 522,100 519,99 517,97 517,95 518,95 518,94 518,93 518,91 516,88 512,87 512,85 510,84 510,83 510,82 509,81 508,81 507,79 508,79 508,78 510,77 511,77 513,77 514,76 516,75 517,74 520,73 521,73ZM604,113 602,117 601,119 600,117 600,115 601,113 603,111 604,112 604,113ZM453,74 455,75 456,75 457,74 458,75 459,77 460,77 461,77 459,78 459,79 458,80 458,81 458,82 457,82 456,81 457,80 456,79 455,79 453,81 453,79 452,79 451,78 452,78 451,77 451,76 450,76 450,75 452,75 453,76 453,75 452,74 453,74ZM452,81 451,81 450,79 451,79 451,80 452,81ZM440,70 442,70 445,71 448,72 449,72 451,72 452,73 453,74 452,74 453,75 453,76 452,75 450,75 447,76 445,74 443,75 443,74 443,72 442,71 441,71 440,70ZM602,139 601,138 602,138 603,139 603,141 602,139ZM605,146 606,145 606,144 607,143 607,145 608,143 608,145 607,146 607,147 606,148 605,146ZM613,149 613,151 613,152 612,154 612,152 611,153 611,154 611,155 608,154 608,153 608,151 607,150 607,151 606,151 604,152 605,150 606,149 607,148 608,149 609,149 610,148 611,148 611,146 612,147 613,148 613,149ZM597,147 594,149 595,148 597,146 598,145 599,142 599,144 598,145 597,147ZM605,127 604,128 605,130 605,131 603,132 603,134 603,136 605,136 608,137 608,138 608,139 608,140 607,139 606,138 605,138 604,137 602,137 601,137 601,136 602,135 601,135 601,136 600,134 600,133 600,131 601,132 601,128 601,126 603,126 604,127 604,126 605,127ZM604,142 604,141 605,142 606,142 606,143 605,144 604,145 604,143 604,142ZM611,141 612,143 610,143 611,145 610,145 610,144 609,143 609,142 610,142 610,141 609,140 610,140 611,141ZM560,153 561,153 562,154 562,155 564,155 564,154 565,154 566,156 567,157 567,159 567,160 567,162 568,162 568,164 568,165 567,165 565,164 563,162 563,161 561,159 561,157 560,156 561,154 560,153ZM596,159 594,158 592,158 591,161 590,162 589,165 588,165 586,165 585,165 584,166 582,166 581,166 580,165 579,163 581,164 582,164 583,162 584,162 586,161 587,159 588,158 589,159 590,158 591,158 591,157 591,156 592,154 593,152 594,152 595,154 595,155 597,155 598,156 598,157 597,157 597,158 596,159ZM591,156 591,157 591,158 590,158 589,159 588,158 589,157 591,156ZM644,80 642,82 642,84 641,86 642,87 641,89 638,90 634,90 632,93 630,92 630,90 627,91 624,92 622,92 624,93 623,97 621,98 620,97 621,95 620,95 619,93 621,92 622,91 624,90 625,88 629,88 631,88 633,84 635,85 638,83 639,82 640,79 640,77 641,75 643,75 644,78 644,80ZM649,69 651,68 651,71 648,71 646,74 643,72 642,74 640,74 640,72 641,71 643,70 643,67 644,66 646,68 648,69 649,69ZM625,93 626,91 627,92 628,91 629,91 630,92 628,93 627,93 626,94 625,94 625,93ZM464,125 466,129 466,131 465,131 464,132 464,133 462,134 459,135 457,136 456,137 456,136 455,137 453,138 452,138 451,138 451,139 450,139 449,139 448,140 447,140 446,138 447,137 446,136 446,135 445,134 446,134 445,133 446,132 446,131 446,130 447,128 448,129 450,129 451,129 453,129 454,130 455,129 456,127 458,126 464,125ZM430,102 432,102 433,102 433,101 435,100 436,99 434,97 438,96 441,96 444,98 449,102 453,103 455,103 455,104 457,104 458,106 459,106 459,107 460,108 460,109 460,110 461,111 461,112 462,112 462,113 463,113 463,114 464,116 470,117 471,118 470,123 464,125 458,126 456,127 455,129 454,130 453,129 451,129 450,129 448,129 447,128 446,130 446,131 445,130 445,129 444,128 442,126 442,124 440,123 440,122 438,120 438,119 438,117 437,115 436,114 435,113 434,112 434,110 433,110 432,108 431,106 430,105 429,105 430,104 430,103 430,102ZM425,89 426,89 426,88 427,88 429,88 428,89 427,89 426,89 425,89ZM425,89 426,89 427,89 428,89 426,90 425,90 425,89Z',
    'South America':
      'M223,286 224,287 225,289 227,291 230,291 229,292 227,292 226,292 225,291 223,291 223,286ZM245,236 244,238 244,240 244,242 243,243 243,244 243,245 246,247 245,249 247,250 246,251 245,254 242,255 238,256 235,255 236,257 235,258 236,260 235,260 232,261 231,260 230,260 230,263 231,263 232,263 233,264 231,264 230,266 229,268 229,269 227,269 225,270 225,272 227,274 229,274 228,276 226,278 224,280 223,281 222,282 222,284 224,286 223,286 221,285 216,285 215,284 215,282 214,282 213,281 213,279 215,278 215,277 215,275 216,273 217,271 217,269 218,269 217,268 216,267 217,267 216,266 216,263 217,263 216,260 217,258 217,256 218,255 218,253 218,250 219,249 219,247 220,245 220,243 220,242 219,239 220,236 220,234 221,232 222,230 223,229 223,228 223,227 223,223 225,222 226,220 226,219 227,217 230,218 231,219 232,217 234,218 235,218 238,222 240,222 242,224 244,225 245,226 243,229 245,230 247,230 249,230 250,228 251,226 252,225 253,227 253,229 251,230 250,231 247,233 245,236ZM223,286 223,291 225,291 226,292 225,292 224,293 223,293 222,293 220,292 218,292 215,291 213,289 211,287 212,287 215,289 218,290 219,289 219,287 221,286 223,286ZM221,208 222,209 222,211 223,212 222,214 224,216 224,219 226,219 226,220 225,222 223,223 223,227 223,228 223,229 222,230 221,232 220,234 220,236 219,239 220,242 220,243 220,245 219,247 219,249 218,250 218,253 218,255 217,256 217,258 216,260 217,263 216,263 216,266 217,267 216,267 217,268 218,269 217,269 217,271 216,273 215,275 215,277 215,278 213,279 213,281 214,282 215,282 215,284 216,285 221,285 223,286 221,286 220,286 218,287 218,289 217,289 215,288 213,287 210,286 209,284 210,283 209,281 209,278 210,275 212,274 209,273 211,271 211,267 214,268 215,263 213,263 213,266 211,265 212,262 213,258 214,256 213,254 213,252 214,252 215,248 216,244 217,241 217,238 217,236 217,233 218,230 219,226 219,221 220,216 220,212 219,209 220,209 221,208ZM238,285 240,283 242,284 243,283 245,284 244,285 241,285 240,285 239,286 238,285ZM245,236 246,236 248,237 249,237 251,239 252,240 254,242 253,243 253,244 252,245 250,247 249,246 248,246 246,245 244,246 243,244 243,243 244,242 244,240 244,238 245,236ZM253,244 253,243 254,242 252,240 251,239 249,237 248,237 246,236 245,236 247,233 250,231 251,230 253,229 253,227 252,225 251,226 251,225 251,223 251,222 250,222 249,222 249,221 249,219 248,218 247,218 246,218 244,218 244,215 244,213 244,212 245,211 245,209 245,207 243,207 243,206 244,205 240,205 239,202 239,201 239,200 239,199 238,198 237,198 236,198 234,197 234,196 231,196 229,194 229,193 229,192 229,190 227,190 226,191 224,192 223,193 222,193 221,193 220,193 219,193 219,189 217,191 216,191 215,189 214,189 214,188 213,187 212,185 213,185 213,184 214,183 214,182 214,181 214,180 217,178 218,178 220,178 221,172 221,171 221,169 220,168 220,167 221,166 221,167 222,166 220,166 220,164 224,164 225,163 225,164 226,165 227,166 229,166 231,165 232,165 232,164 233,163 231,162 231,161 231,159 230,159 231,159 232,159 234,160 234,159 236,159 238,158 239,157 239,156 240,156 240,157 240,158 241,159 240,160 240,162 241,163 241,164 242,165 243,165 244,165 245,164 246,164 247,164 248,164 248,163 248,162 249,163 250,162 251,163 252,163 253,163 254,163 255,162 256,161 257,159 258,160 259,164 260,164 260,166 259,167 259,168 263,169 263,171 264,169 267,170 270,171 271,173 271,174 273,173 277,175 280,174 283,176 286,179 287,179 289,180 290,180 290,183 291,185 290,188 289,190 286,193 285,195 283,197 282,199 282,203 282,207 281,208 281,209 280,212 278,215 278,217 276,218 276,220 274,220 271,221 269,222 267,222 265,224 263,226 263,228 263,229 263,231 262,233 261,234 259,238 257,239 255,241 255,243 253,244ZM221,193 222,193 223,193 224,192 226,191 227,190 229,190 229,192 229,193 229,194 231,196 234,196 234,197 236,198 237,198 238,198 239,199 239,200 239,201 239,202 240,205 244,205 243,206 243,207 245,207 245,209 245,211 244,212 244,213 242,212 240,212 236,212 235,214 235,215 235,218 234,218 232,217 231,219 230,218 227,217 226,219 224,219 224,216 222,214 223,212 222,211 222,209 221,208 222,205 221,203 222,202 221,202 222,201 222,199 222,197 223,196 221,193ZM220,178 218,178 217,178 214,180 214,181 214,182 214,183 213,184 213,185 212,185 213,187 214,188 214,189 215,189 216,191 217,191 219,189 219,193 220,193 221,193 223,196 222,197 222,199 222,201 221,202 222,202 221,203 222,205 221,208 220,209 219,209 217,208 217,207 213,205 210,202 208,201 207,199 207,198 206,196 204,191 202,187 201,186 200,184 199,183 198,182 198,181 197,179 198,177 199,176 200,177 199,177 199,178 200,178 201,178 202,179 203,178 203,177 204,175 207,174 209,172 210,170 209,168 210,168 211,169 212,170 213,171 214,173 215,173 216,173 217,173 218,173 220,174 219,176 220,178ZM226,165 225,164 225,163 224,164 220,164 220,166 222,166 221,167 221,166 220,167 220,168 221,169 221,171 221,172 220,178 219,176 220,174 218,173 217,173 216,173 215,173 214,173 213,171 212,170 211,169 210,168 209,168 208,168 207,167 205,167 205,166 204,166 202,165 202,164 203,164 203,163 203,162 204,162 205,161 206,159 205,159 205,157 205,155 205,153 204,152 204,151 205,151 206,150 205,149 205,148 206,149 208,147 209,147 209,146 209,144 210,143 211,143 212,143 213,143 215,142 216,141 216,140 217,140 218,141 217,142 216,142 216,143 215,144 214,144 214,146 213,147 214,148 215,149 215,150 215,151 216,151 216,152 219,152 220,152 221,154 222,154 223,154 225,154 225,155 225,156 224,158 225,159 225,160 225,161 224,162 225,162 226,163 226,165ZM239,156 239,157 238,158 236,159 234,159 234,160 232,159 231,159 230,159 231,159 231,161 231,162 233,163 232,164 232,165 231,165 229,166 227,166 226,165 226,163 225,162 224,162 225,161 225,160 225,159 224,158 225,156 225,155 225,154 223,154 222,154 221,154 220,152 219,152 216,152 216,151 215,151 215,150 215,149 214,148 213,147 214,146 214,144 215,144 216,143 216,142 217,142 216,142 217,143 217,144 216,146 217,148 217,147 218,146 217,145 217,143 220,142 219,141 220,141 221,142 222,142 224,144 225,144 228,144 229,145 230,145 231,145 231,144 234,144 236,144 235,145 235,146 237,146 238,147 239,149 240,149 239,150 239,151 239,152 239,153 238,153 238,154 237,155 239,156ZM247,164 246,164 245,164 244,165 243,165 242,165 241,164 241,163 240,162 240,160 241,159 240,158 240,157 240,156 239,156 237,155 238,154 238,153 239,153 239,152 239,151 239,150 240,149 242,150 243,151 243,153 244,153 245,154 246,155 245,157 244,157 244,158 244,159 245,160 246,162 247,164ZM251,163 250,162 249,163 248,162 248,163 248,164 247,164 246,162 245,160 244,159 244,158 244,157 245,157 246,155 248,155 250,154 252,155 251,157 251,159 252,160 252,161 251,162 251,163ZM209,168 210,170 209,172 207,174 204,175 203,177 203,178 202,179 201,178 200,178 199,178 199,177 200,177 199,176 200,174 200,173 199,174 198,173 198,172 198,170 199,170 199,169 200,167 200,166 201,166 202,165 204,166 205,166 205,167 207,167 208,168 209,168ZM244,213 244,215 244,218 246,218 247,218 248,218 249,219 249,221 249,222 250,222 251,222 251,223 251,225 251,226 250,228 249,230 247,230 245,230 243,229 245,226 244,225 242,224 240,222 238,222 235,218 235,215 235,214 236,212 240,212 242,212 244,213Z',
    Europe:
      'M717,8 720,7 720,9 718,9 717,8ZM458,64 457,65 455,65 453,68 455,70 455,71 457,74 456,75 455,75 453,74 452,73 451,72 449,72 448,72 445,71 442,70 440,70 437,68 435,68 433,66 435,66 436,64 435,63 438,62 436,62 437,61 438,60 439,60 440,59 439,58 440,57 440,56 437,56 436,56 435,55 433,55 431,54 430,53 428,53 428,52 429,52 428,50 425,50 424,51 423,49 423,48 425,48 425,47 423,47 424,47 423,46 422,45 422,44 422,43 420,42 419,43 418,42 416,42 416,40 416,39 415,39 415,38 415,36 416,35 416,34 418,33 416,32 420,29 422,28 423,27 420,25 421,24 419,22 420,20 418,17 420,16 417,14 417,13 419,12 422,11 424,11 428,12 433,13 441,15 442,16 442,18 440,19 437,20 428,18 426,18 430,20 430,21 430,23 432,24 434,24 434,23 433,22 434,21 439,23 441,22 440,21 444,18 446,19 448,19 449,18 447,16 448,15 447,14 453,14 454,16 451,16 451,17 453,18 456,18 456,16 460,15 467,13 469,13 467,15 469,15 471,14 475,14 478,13 480,14 482,13 480,12 481,11 487,12 490,12 497,15 498,14 496,12 494,12 495,11 493,9 493,8 497,6 498,4 500,4 505,4 506,6 504,7 505,8 506,10 505,13 507,14 506,16 503,19 505,19 506,18 508,18 508,17 510,16 509,14 510,13 508,13 507,11 509,9 506,7 510,6 509,4 510,4 511,5 511,7 513,8 512,6 515,5 519,5 523,7 521,5 521,2 525,2 529,2 534,2 532,0 534,-1 537,-1 541,-2 546,-2 546,-3 552,-3 553,-3 558,-4 562,-4 562,-5 564,-6 569,-7 572,-6 569,-6 574,-5 574,-4 576,-5 582,-5 587,-4 588,-3 588,-1 586,-1 580,0 579,1 581,1 584,2 586,2 587,3 588,2 591,2 598,2 598,3 606,4 607,2 611,2 614,2 617,4 618,5 617,6 619,8 623,9 625,6 628,7 631,7 635,7 636,7 640,7 638,5 641,4 659,6 661,7 666,9 674,8 678,9 680,9 679,11 682,12 685,11 688,11 692,12 696,11 699,13 702,13 700,11 701,10 707,11 711,11 717,12 720,13 720,22 717,23 715,23 717,24 718,26 719,26 719,27 718,28 715,27 709,29 707,29 704,31 701,32 701,33 698,32 693,33 692,33 690,34 687,33 686,35 684,37 684,38 686,38 686,42 684,42 683,44 684,45 681,46 680,48 677,49 676,51 674,53 673,52 672,48 671,43 672,40 674,39 674,38 677,37 680,35 684,32 687,30 689,27 687,27 685,29 680,32 679,29 673,30 668,34 670,35 666,36 663,36 663,34 660,34 657,35 651,34 644,35 638,40 630,45 633,45 634,47 636,47 638,46 640,46 643,49 643,50 641,53 641,55 640,59 637,62 636,64 634,66 631,69 630,70 627,72 626,72 625,71 622,72 622,73 621,73 621,71 622,71 623,69 622,67 624,66 626,66 628,64 628,62 629,61 630,59 627,60 625,60 622,60 621,58 619,57 615,56 615,54 614,52 613,51 612,49 610,48 607,48 604,48 602,48 600,49 601,50 601,51 600,52 599,54 599,55 596,57 593,56 591,56 590,55 589,55 586,57 583,57 581,57 579,57 577,57 576,56 574,55 572,55 569,55 567,55 565,54 564,53 562,52 560,52 558,51 556,53 556,55 555,56 552,56 550,55 548,54 546,54 544,54 541,55 538,57 536,57 535,57 534,56 531,56 530,55 529,55 528,53 527,53 524,54 521,52 520,54 516,48 513,46 514,45 509,48 507,48 507,46 504,46 502,46 502,44 498,43 496,44 491,45 490,46 483,46 482,47 483,49 481,49 482,50 480,51 483,53 483,54 480,54 479,54 477,53 474,53 471,54 469,53 465,52 462,52 457,54 457,56 455,54 454,57 453,59 455,61 456,61 457,62 457,63 458,64ZM548,-14 552,-15 556,-14 560,-12 560,-9 556,-9 550,-10 547,-11 545,-12 542,-13 548,-14ZM566,-10 571,-9 570,-8 559,-7 563,-10 564,-11 566,-10ZM638,-3 643,-3 650,-2 649,0 641,0 638,0 634,-1 635,-3 638,-3ZM656,-2 661,-1 659,0 656,0 652,-1 653,-2 656,-2ZM640,3 642,2 644,2 647,3 644,3 640,3ZM450,-13 454,-14 457,-14 457,-13 458,-14 460,-14 463,-14 462,-13 460,-13 458,-13 458,-12 455,-12 453,-13 454,-13 450,-13ZM405,46 402,46 399,46 400,45 403,44 405,44 406,45 405,45 405,46ZM467,2 472,0 471,-1 476,-2 482,-4 489,-4 492,-5 496,-5 498,-4 496,-4 489,-2 483,-1 477,1 474,3 471,5 471,7 475,9 474,9 467,9 467,8 463,7 463,6 465,5 465,4 469,2 467,2ZM646,47 647,49 646,52 647,54 649,58 646,57 645,60 647,63 647,64 645,63 644,65 644,63 644,60 644,58 644,56 644,53 643,51 643,48 645,47 644,46 645,46 646,47ZM10,17 10,18 11,19 11,17 16,17 20,20 18,21 15,21 15,23 14,23 12,23 11,23 8,22 8,21 6,21 3,21 2,20 3,19 0,20 1,21 0,22 0,13 5,15 10,17ZM3,8 0,9 0,7 2,7 5,8 3,8ZM427,65 427,64 429,64 429,65 430,65 431,66 433,66 430,67 428,68 427,68 427,67 425,66 427,65ZM390,-11 391,-12 394,-12 397,-11 403,-10 398,-9 397,-7 395,-7 394,-5 392,-5 388,-6 389,-7 386,-8 382,-9 381,-11 386,-12 387,-11 390,-11ZM422,11 419,12 417,13 418,11 415,10 412,11 411,13 409,14 407,13 405,13 402,12 401,13 400,13 400,14 396,14 395,15 394,15 392,17 390,19 387,22 388,23 387,24 385,24 384,26 384,29 385,30 385,33 383,34 382,36 381,34 377,37 374,37 371,36 371,34 370,29 372,27 377,25 381,23 385,20 390,15 393,14 398,11 403,10 406,10 409,8 413,8 416,8 423,9 420,10 422,11ZM415,-12 412,-11 406,-11 400,-11 400,-12 397,-12 395,-13 401,-13 404,-13 406,-13 411,-13 415,-12ZM409,-7 405,-6 401,-7 403,-7 402,-8 406,-9 407,-8 409,-7ZM257,159 256,161 255,162 254,163 253,163 252,163 251,163 251,162 252,161 252,160 251,159 251,157 252,155 253,155 254,156 256,158 257,159ZM372,57 373,57 376,58 375,59 375,61 374,61 373,61 374,62 372,63 372,64 373,64 374,65 374,66 373,67 374,68 375,69 375,70 373,71 369,70 366,71 366,72 364,73 361,72 357,71 356,70 357,69 358,64 356,62 354,61 351,60 351,58 353,58 357,59 356,56 358,57 363,55 363,53 365,53 365,54 366,54 367,55 369,56 370,56 371,57 372,57ZM377,72 379,71 379,73 378,75 378,74 377,73 377,72ZM382,36 383,34 385,33 385,30 384,29 384,26 385,24 387,24 388,23 387,22 390,19 392,17 394,15 395,15 396,14 400,14 400,13 401,13 404,14 407,15 407,19 408,19 404,20 402,22 403,23 400,25 396,27 394,30 396,32 398,33 396,35 394,36 393,40 392,42 389,42 388,43 386,43 385,41 384,39 382,36ZM416,42 418,42 419,43 420,42 422,43 422,44 422,45 423,46 424,47 423,47 425,47 425,48 423,48 423,49 424,51 422,51 421,51 421,53 420,52 419,52 418,52 417,52 416,52 415,52 413,51 411,51 409,51 408,52 407,52 407,51 406,50 408,49 407,48 407,47 409,47 411,46 412,45 413,44 413,43 414,42 416,42ZM424,51 425,50 428,50 429,52 428,52 428,53 430,53 431,54 433,55 435,55 436,56 437,56 440,56 440,57 439,58 440,59 439,60 438,60 437,61 436,62 435,62 434,63 432,63 430,64 430,65 429,65 429,64 427,64 427,65 427,64 423,64 423,63 421,63 421,64 419,66 418,66 417,66 416,66 417,65 418,64 418,63 418,64 420,64 420,63 419,62 419,61 418,61 418,60 417,60 415,59 414,59 413,60 412,60 410,60 410,61 409,60 408,60 406,60 405,60 404,59 405,58 406,58 405,57 407,55 408,55 408,54 407,52 408,52 409,51 411,51 413,51 415,52 416,52 417,52 418,52 419,52 420,52 421,53 421,51 422,51 424,51ZM407,47 407,48 408,49 406,50 407,51 407,52 408,54 408,55 407,55 405,57 406,58 405,58 403,57 402,57 401,57 400,57 399,56 398,57 397,56 395,55 394,54 393,55 392,55 392,54 391,54 390,53 389,52 389,51 389,50 388,49 389,48 388,47 390,46 393,45 395,45 397,45 397,46 399,46 402,46 405,46 406,46 407,47ZM394,60 394,61 393,61 392,63 390,63 389,64 388,63 385,63 384,62 382,62 382,63 381,62 380,62 379,62 379,61 380,61 381,62 381,61 383,61 384,61 385,61 386,61 386,59 387,58 389,59 390,58 391,58 392,58 393,58 394,59 394,60ZM404,59 405,60 404,61 403,62 402,64 400,64 399,64 398,65 397,65 395,65 394,64 393,63 392,63 393,61 394,61 394,60 395,60 396,61 397,60 398,60 399,59 400,60 400,59 401,59 402,59 404,59ZM413,60 414,59 415,59 417,60 418,60 418,61 419,61 419,62 420,63 420,64 418,64 418,63 418,64 417,65 416,66 416,65 416,64 416,63 415,61 414,60 413,60ZM416,66 417,66 418,66 419,66 419,67 418,67 417,70 416,69 414,69 412,69 411,70 408,70 407,69 406,69 405,68 405,67 404,68 403,67 403,66 402,66 402,65 400,64 402,64 403,62 404,61 405,60 406,60 408,60 409,60 410,61 410,60 412,60 413,60 414,60 415,61 416,63 416,64 416,65 416,66ZM413,43 413,44 412,45 411,46 409,47 407,47 406,46 405,46 405,45 406,45 405,44 403,44 402,42 404,41 408,41 410,41 410,42 411,42 413,43ZM415,39 416,39 416,40 416,42 414,42 413,43 411,42 410,42 410,41 408,41 404,41 402,42 402,40 403,39 405,38 407,40 408,40 409,38 410,38 411,38 413,39 415,39ZM416,34 416,35 415,36 415,38 415,39 413,39 411,38 410,38 409,38 409,37 408,37 407,36 407,35 409,34 412,34 414,34 416,34ZM388,47 389,48 388,49 389,50 389,51 389,52 390,53 389,53 388,53 387,54 386,54 384,55 385,56 385,57 386,57 387,58 386,59 386,61 385,61 384,61 383,61 381,61 381,62 380,61 379,61 377,60 377,61 375,61 375,59 376,58 373,57 372,57 372,56 372,55 372,54 372,51 373,51 374,50 374,48 374,47 376,47 376,48 378,46 377,46 377,44 379,45 380,44 380,45 382,46 384,46 385,45 387,46 388,47ZM405,68 406,69 407,69 408,70 411,70 412,69 414,69 416,69 417,70 416,71 415,72 416,73 414,73 412,74 412,75 410,75 409,74 407,75 406,75 406,74 405,73 405,72 405,71 406,71 405,70 405,69 405,68ZM413,89 412,89 409,89 407,89 407,88 408,88 410,88 412,88 411,89 413,89ZM406,75 407,75 409,74 410,75 412,75 412,74 413,74 413,76 412,76 411,76 410,76 407,76 409,78 408,78 407,78 406,77 405,77 406,79 407,80 406,80 407,81 408,82 408,83 406,83 407,84 406,84 406,86 405,86 403,85 403,83 402,82 401,81 400,79 401,78 401,77 402,77 402,76 403,76 404,75 405,75 406,75ZM402,76 402,77 401,77 401,78 400,79 400,78 399,77 399,76 399,75 399,74 399,73 399,72 400,72 401,73 401,74 401,75 401,76 402,76ZM393,63 394,64 395,65 397,65 398,65 398,66 399,66 398,67 397,67 396,67 394,66 393,66 393,67 392,66 392,67 392,68 393,69 394,70 395,70 395,71 397,72 395,72 394,71 392,70 390,68 391,68 390,67 389,66 388,67 387,66 389,66 389,65 390,66 391,66 391,65 392,64 393,63ZM379,61 379,62 380,62 381,62 381,63 380,64 378,64 377,64 376,65 375,65 374,65 373,64 372,64 372,63 374,62 373,61 374,61 375,61 377,61 377,60 379,61ZM372,55 372,56 372,57 371,57 372,55ZM372,54 372,55 371,57 370,56 369,56 367,55 366,54 365,54 365,53 367,52 368,53 370,52 371,53 372,54ZM374,48 374,50 373,51 372,51 372,54 371,53 370,52 368,53 367,52 368,52 369,49 372,48 374,48ZM342,74 343,73 344,74 345,74 347,74 347,75 346,76 346,77 346,78 346,79 345,79 346,80 345,82 346,82 346,83 345,84 345,85 344,85 343,85 342,85 343,83 342,82 341,82 341,81 341,79 342,79 342,78 342,76 342,75 342,74ZM345,85 345,84 346,83 346,82 345,82 346,80 345,79 346,79 346,78 346,77 346,76 347,75 347,74 345,74 344,74 343,73 342,74 342,72 341,71 344,70 346,70 349,70 351,70 353,70 356,70 357,71 361,72 364,73 366,72 366,74 364,75 362,76 361,76 360,78 359,80 360,81 359,82 359,83 357,84 356,85 353,86 351,85 350,86 349,87 348,87 348,86 347,85 345,85ZM348,47 348,48 346,50 343,52 340,51 342,49 341,47 343,45 345,44 345,45 345,46 346,46 348,47ZM381,62 382,63 382,62 384,62 385,63 388,63 387,64 388,65 386,65 385,66 385,67 385,68 385,69 387,70 388,72 390,74 392,74 392,75 394,75 395,76 397,77 397,78 395,77 394,77 393,78 394,79 394,80 393,81 392,83 391,83 391,82 392,81 392,80 391,79 391,78 390,78 389,77 388,76 387,75 386,75 384,74 382,73 381,71 380,69 379,69 378,68 377,68 376,70 375,70 375,69 374,68 373,67 374,66 374,65 375,65 376,65 377,64 378,64 380,64 381,63 381,62ZM390,82 391,82 390,84 391,84 390,86 389,85 388,85 385,83 385,82 387,82 390,82ZM377,76 378,75 380,77 379,80 378,80 377,80 377,77 376,76 377,76ZM380,44 379,45 377,44 376,43 376,41 377,40 379,39 380,39 381,38 381,39 381,40 381,41 382,41 381,42 379,43 380,44ZM385,42 385,43 384,45 382,43 382,42 385,42ZM348,47 346,46 345,46 345,45 345,44 347,44 349,45 348,47ZM354,48 354,47 353,45 350,45 350,44 351,43 350,42 349,44 349,41 348,40 348,38 350,36 352,36 354,36 352,39 354,38 356,38 356,40 354,42 356,42 358,45 359,45 360,48 361,49 363,49 363,51 362,51 363,53 361,54 358,54 355,54 354,54 353,55 351,55 350,56 348,55 351,53 353,52 350,52 349,51 352,50 350,49 351,48 354,48ZM331,18 331,20 333,21 330,23 324,25 323,25 320,25 314,24 316,23 312,22 316,22 316,21 311,20 313,19 316,19 319,20 322,19 324,20 328,18 331,18ZM388,63 389,64 390,63 392,63 393,63 392,64 391,65 391,66 390,66 389,65 389,66 387,66 388,65 387,64 388,63ZM417,13 417,14 420,16 418,17 420,20 419,22 421,24 420,25 423,27 422,28 420,29 416,32 413,32 409,33 406,33 405,32 403,31 403,29 402,27 403,26 405,24 409,22 411,21 408,19 407,19 407,15 404,14 401,13 402,12 405,13 407,13 409,14 411,13 412,11 415,10 418,11 417,13ZM405,58 404,59 402,59 401,59 400,59 400,60 399,59 398,60 397,60 396,61 395,60 394,60 394,59 394,58 395,58 396,58 396,57 397,57 398,57 399,56 400,57 401,57 402,57 403,57 405,58ZM390,53 391,54 392,54 392,55 393,55 394,54 395,55 397,56 398,57 397,57 396,57 396,58 395,58 394,58 394,59 393,58 392,58 391,58 390,58 389,59 387,58 386,57 385,57 385,56 384,55 386,54 387,54 388,53 389,53 390,53ZM397,72 395,71 395,70 394,70 393,69 392,68 392,67 392,66 393,67 393,66 394,66 396,67 397,67 398,67 399,67 398,68 399,69 399,70 398,70 397,71 397,72ZM405,73 406,74 406,75 405,75 404,75 403,76 402,76 401,76 401,75 401,74 402,73 403,73 404,73 405,73ZM398,65 399,64 400,64 402,65 402,66 403,66 403,67 404,68 405,67 405,68 405,69 405,70 406,71 405,71 405,72 405,73 404,73 403,73 404,72 403,72 403,71 402,71 401,71 401,72 401,71 400,71 399,71 399,70 398,70 399,70 399,69 398,68 399,67 398,67 399,66 398,66 398,65ZM400,72 399,72 399,73 399,74 398,74 398,73 397,72 397,71 398,70 399,70 399,71 400,71 401,71 401,72 400,72ZM401,74 401,73 400,72 401,72 401,71 402,71 403,71 403,72 404,72 403,73 402,73 401,74Z',
  }
  return (
    <div className="workspace-brand-regions">
      <style>{\`.workspace-brand-regions{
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
}[data-theme=light] .workspace-brand-regions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
          {'Overview|Answer Engine Insights|My Website|Conversations|Actions'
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
                    (state.nav || 'Answer Engine Insights') === x
                      ? 'active'
                      : 'ghost'
                  }
                  onClick={() =>
                    put('nav', x === 'Answer Engine Insights' ? null : x)
                  }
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
          <h1>Brand</h1>
          <div className="bar">
            {tabs('Visibility|Share of Voice|Sentiment')}
            {choose('period', '7 days|15 days|30 days')}
          </div>
          <div className="box">
            <div className="between">
              <b>Regions</b>
              {search('Find a country')}
            </div>
            <div
              className="grid"
              style={{ '--unit': '260px', alignItems: 'center' }}
            >
              <svg viewBox="0 -25 720 350" width="100%">
                {Object.entries(paths).map(([k, d]) => (
                  <path
                    key={k}
                    fill={k === region ? '#457ace' : '#384052'}
                    stroke="var(--tile)"
                    strokeWidth=".5"
                    d={d}
                  />
                ))}
              </svg>
              <div>
                {data.map(
                  (x, i) =>
                    matches(x) && (
                      <button
                        key={x}
                        className={'item ' + (i === selected ? 'active' : '')}
                        onClick={() => put('selected', i)}
                      >
                        <span className="fill">{x}</span>
                        {(
                          64 / (1 + i * 0.31) +
                          tab * 3 +
                          (parseInt(state.period || 7) - 7) * 0.2
                        ).toFixed(1)}
                        % {pill('+' + (11 - i * 0.52).toFixed(1) + '%', 2)}
                      </button>
                    ),
                )}
              </div>
            </div>
            <small>
              {current} · {region}
            </small>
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
              <button onClick={() => setState({})}>
                Return to Answer Engine Insights
              </button>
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
`},Symbol.toStringTag,{value:"Module"}))),e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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

export default function PromptExplorerScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'northwind ai|northwind vs overmesh|northwind visibility|geo|aeo|seo vs aeo|generative ai tools|geo|generative ai|boost ai visibility|google ai overviews|ai content optimization'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-prompt-explorer">
      <style>{\`.workspace-prompt-explorer{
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
}[data-theme=light] .workspace-prompt-explorer{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
          {'Overview|Answer Engine Insights|My Website|Conversations|Actions'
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
                    (state.nav || 'Conversations') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Conversations' ? null : x)}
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
            style={{
              background: 'linear-gradient(#1b2647,#334a86,transparent)',
              textAlign: 'center',
              padding: '6cqw 3cqw',
              borderRadius: 14,
            }}
          >
            <h1 style={{ color: '#fff' }}>
              Explore what people are
              <br />
              prompting ChatGPT
            </h1>
            <form
              className="box center"
              style={{ maxWidth: 500 }}
              onSubmit={(e) => {
                e.preventDefault()
                put('result', state.prompt)
              }}
            >
              <textarea
                placeholder="Type a prompt or keyword…"
                style={{ width: '100%', background: 'transparent' }}
                required
                value={state.prompt || ''}
                onChange={(e) => put('prompt', e.target.value)}
              />
              <div className="row">
                {toggle('bulk')} Bulk analysis
                <span className="fill" />
                <button className="primary">Analyze</button>
              </div>
            </form>
          </div>
          {state.result && (
            <div className="box">
              {state.result} · Sample trend {chart(1, 80)}
            </div>
          )}
          <div className="box grid" style={{ '--unit': '245px' }}>
            {['Popular Keywords', 'Trending Keywords'].map((x, i) => (
              <div key={x}>
                <h2>{x}</h2>
                {data.slice(i * 6, i * 6 + 6).map((y, j) => (
                  <button
                    key={y}
                    className="item"
                    onClick={() => put('prompt', y)}
                  >
                    <span className="fill">{y}</span>
                    {i === 1 && <div style={{ width: 58 }}>{chart(1, 20)}</div>}
                    {pill('↗ ' + (21 - j * 2) / 10 + 'k', 2)} {205 - j * 28}k
                  </button>
                ))}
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
              <button onClick={() => setState({})}>
                Return to Conversations
              </button>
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
