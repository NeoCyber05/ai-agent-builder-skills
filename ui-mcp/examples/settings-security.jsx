'use client'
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

export default function SettingsSecurityScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())

  return (
    <div className="workspace-settings-security">
      <style>{`.workspace-settings-security{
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
}[data-theme=light] .workspace-settings-security{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}</style>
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
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>
          </button>
          <input
            type="search"
            aria-label="Search navigation"
            placeholder="Search…"
            value={state.navSearch || ''}
            onChange={(e) => put('navSearch', e.target.value)}
          />
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'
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
                    (state.nav || 'Security') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Security' ? null : x)}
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
          <div className="center" style={{ maxWidth: 570 }}>
            <h1>Security</h1>
            <small>Decide who can sign in to your workspace.</small>
            <h3>Email domains</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  acme.com<small></small>
                </div>
                {toggle('acme.com', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  acme.io<small></small>
                </div>
                {toggle('acme.io', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Add domain<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Add domain"
                  value={state['Add domain'] ?? ''}
                  onChange={(e) => put('Add domain', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Join by domain<small></small>
                </div>
                {toggle('Join by domain', true)}
              </div>
            </div>
            <h3>Sign-in</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Require single sign-on (SAML)<small></small>
                </div>
                {toggle('Require single sign-on (SAML)', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Two-step verification
                  <small>Use an authenticator app to verify sign-ins</small>
                </div>
                {toggle('Two-step verification', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Session length<small></small>
                </div>
                {choose('Session length', '20 days|7 days|24 hours')}
              </div>
            </div>
            <h3>Identity provider</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Audience URI<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Audience URI"
                  value={state['Audience URI'] ?? 'https://example.org/saml'}
                  onChange={(e) => put('Audience URI', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  ACS URL<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="ACS URL"
                  value={state['ACS URL'] ?? 'https://example.org/acs'}
                  onChange={(e) => put('ACS URL', e.target.value)}
                />
              </div>
            </div>
            <h3>IP allowlist</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Restrict sign-in by IP<small></small>
                </div>
                {toggle('Restrict sign-in by IP', false)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Allowed ranges<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Allowed ranges"
                  value={state['Allowed ranges'] ?? ''}
                  onChange={(e) => put('Allowed ranges', e.target.value)}
                />
              </div>
            </div>
            <h3>Danger zone</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Sign everyone out<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Sign everyone out')}
                >
                  {state['Sign everyone out'] ? 'Done' : 'Sign everyone out'}
                </button>
              </div>
            </div>
            {state.confirm && (
              <div className="pop">
                <div className="box stack">
                  <h2>{state.confirm}?</h2>
                  <p>This change applies to the local preview.</p>
                  {state.confirm === 'Delete workspace' && (
                    <input
                      placeholder="Type the workspace name"
                      onChange={(e) => put('verify', e.target.value)}
                    />
                  )}
                  <div className="between">
                    <button onClick={() => put('confirm', null)}>Cancel</button>
                    <button
                      disabled={
                        state.confirm === 'Delete workspace' &&
                        state.verify !== (state['Workspace name'] ?? 'Acme')
                      }
                      onClick={() => {
                        put(state.confirm, true)
                        put('confirm', null)
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            )}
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
                Settings ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>Return to Security</button>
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
