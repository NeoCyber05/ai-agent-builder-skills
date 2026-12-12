'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'

export default function OnboardingWebsiteScreen() {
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
  const titles = [
      "What's your company's website?",
      "What's your company called?",
      'How should your assistant sound?',
      'Your assistant is ready',
    ],
    step = state.step ?? 0,
    sites = state[0] || ['northwind.com'],
    brands = state[1] || ['Northwind', 'Northwind Co.'],
    chips = step ? brands : sites,
    name = state.name ?? (brands[0] || '') + ' Assistant',
    tones = ['Friendly', 'Neutral', 'Formal']
  return (
    <div className="workspace-onboarding-website">
      <style>{`.workspace-onboarding-website{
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
& .body{background:var(--back)}
 & .preview{display:grid;grid-template-columns:27% 1fr;border-radius:18px;overflow:hidden;background:var(--page);border:1px solid var(--line);min-height:475px;box-shadow:0 20px 64px #0002;mask-image:linear-gradient(#000 75%,transparent)}
 & .mock-nav{display:flex;flex-direction:column;gap:19px;padding:22px 14px;background:var(--back);border-right:1px solid var(--line)}
 & .mock-nav small:first-of-type{color:var(--ink);background:var(--high);padding:7px;border-radius:5px}
 & .mock-content{padding:24px 18px}
 & .mock-chart{filter:grayscale(.75);opacity:.5}
 & .mock-bars{height:83px;background:repeating-linear-gradient(0deg,var(--line) 0 5px,transparent 5px 23px);opacity:.45;margin-top:15px}
 & .stepmarks{display:flex;gap:4px;align-self:center;margin-bottom:14px}
 & .stepmarks span{background:var(--line);width:19px;height:4px;border-radius:4px}
 & .stepmarks span.past{background:var(--ink)}
 & .body>.grid{gap:5cqw;grid-template-columns:1fr 1.1fr!important}
 & .body form{box-shadow:-22px 0 57px #3c7de023,24px 0 57px #a647ab20;border:1px solid var(--line);margin-top:12px}
 & .body button.primary{padding:10px 12px;margin-top:9px}
 @container(max-width:755px){& .body>.grid{grid-template-columns:1fr!important}& .mock-nav{display:none}& .preview{grid-template-columns:1fr;min-height:340px}}
 }[data-theme=light] .workspace-onboarding-website{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}</style>
      <div
        className="frame"
        onKeyDown={(e) => {
          if (e.key === 'Escape')
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))
        }}
      >
        <section className="body ">
          <div className="bar">
            <button onClick={() => put('step', Math.max(step - 1, 0))}>
              ← Back
            </button>
            <small>Logged in as alex@example.com</small>
          </div>
          <div
            className="grid"
            style={{
              '--unit': '355px',
              minHeight: '87%',
              alignItems: 'center',
            }}
          >
            <div
              className="stack"
              style={{ width: 'min(100%,350px)', margin: 'auto' }}
            >
              <div className="stepmarks">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={i <= step ? 'past' : ''} />
                ))}
              </div>
              <h1 style={{ textAlign: 'center' }}>{titles[step]}</h1>
              {step < 2 ? (
                <>
                  <small style={{ textAlign: 'center' }}>
                    {step
                      ? 'Add short forms, too.'
                      : 'Your assistant learns from your sources.'}
                  </small>
                  <form
                    className="row box"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (state.input?.trim()) {
                        put(step, [...chips, state.input])
                        put('input', '')
                      }
                    }}
                  >
                    <input
                      className="fill"
                      value={state.input || ''}
                      onChange={(e) => put('input', e.target.value)}
                      placeholder={
                        step ? 'Add a short form' : 'Add another domain'
                      }
                    />
                    <button aria-label="Add" type="submit">
                      +
                    </button>
                  </form>
                  <div className="row wrap">
                    {chips.map((x, j) => (
                      <button
                        key={j}
                        onClick={() =>
                          put(
                            step,
                            chips.filter((_, k) => j !== k),
                          )
                        }
                      >
                        {x} ×
                      </button>
                    ))}
                  </div>
                </>
              ) : step === 2 ? (
                <>
                  <label>Name</label>
                  <input
                    value={name}
                    onChange={(e) => put('name', e.target.value)}
                  />
                  Tone {tabs('Friendly|Neutral|Formal')} Reply length{' '}
                  {tabs('Short|Balanced|Detailed', 'length')}
                  <div className="between">
                    Hand over to a person {toggle('handover', true)}
                  </div>
                  {state.handover !== false && (
                    <input
                      value={state.email ?? 'support@northwind.com'}
                      onChange={(e) => put('email', e.target.value)}
                    />
                  )}
                </>
              ) : (
                ['Learns from', 'Name', 'Voice', 'Hands over to'].map(
                  (x, j) => (
                    <div className="between" key={x}>
                      {x}
                      <b>
                        {
                          [
                            sites[0],
                            name,
                            tones[tab],
                            state.handover === false
                              ? 'Off'
                              : (state.email ?? 'support@northwind.com'),
                          ][j]
                        }
                      </b>
                      <button onClick={() => put('step', j ? 2 : 0)}>
                        Edit
                      </button>
                    </div>
                  ),
                )
              )}
              <button
                className="primary"
                disabled={step < 2 && !chips.length}
                onClick={() =>
                  step === 3 ? put('live', true) : put('step', step + 1)
                }
              >
                {step === 3 ? 'Open dashboard' : 'Continue'} →
              </button>
            </div>
            <div className="preview">
              <div className="mock-nav">
                <b>◈　{brands[0]}</b>
                {['Overview', 'Chats', 'Knowledge', 'Reports', 'Settings'].map(
                  (x) => (
                    <small key={x}>{x}</small>
                  ),
                )}
                <div className="mock-bars" />
              </div>
              <div className="mock-content stack">
                <div className="between">
                  <b>
                    {step === 0
                      ? 'Knowledge'
                      : step === 2
                        ? 'Test chat'
                        : 'Overview'}
                  </b>
                  {pill(state.live ? 'Live' : 'Preview', state.live ? 2 : 0)}
                </div>
                {step === 0 && (
                  <>
                    <div className="mock-chart">{bars(15, 0)}</div>
                    <h3>Sources</h3>
                    <div className="list">
                      {sites.map((site, j) => (
                        <div className="item" key={j}>
                          <b className="fill">◎　{site}</b>
                          {pill('Learning')}
                        </div>
                      ))}
                    </div>
                    <div className="mock-bars" />
                  </>
                )}
                {step === 3 && (
                  <div className="row">
                    <div className="box fill">
                      <small>Knowledge</small>
                      <h2>{sites.length} sources</h2>
                    </div>
                    <div className="box fill">
                      <small>Conversations</small>
                      <h2>0</h2>
                    </div>
                  </div>
                )}
                {step !== 0 && step !== 2 && <h3>Your assistant</h3>}
                {step === 2 && (
                  <div className="box soft" style={{ alignSelf: 'end' }}>
                    Can I change my plan mid-month?
                  </div>
                )}
                <div className="box stack">
                  <div className="row">
                    <span
                      className="mark"
                      style={{ background: '#396dec', color: 'white' }}
                    >
                      ✦
                    </span>
                    <b>{name}</b>
                  </div>
                  {step === 2 ? (
                    <p>
                      {['Absolutely!', 'Yes.', 'Certainly.'][tab]} You can
                      switch plans at any time.{' '}
                      {state.length !== 0 && 'We’ll prorate the difference.'}
                      {state.length === 2 &&
                        ' Open Billing and select your new plan to confirm.'}
                    </p>
                  ) : (
                    <p>
                      {['Hi!', 'Hello.', 'Welcome.'][tab]} I’m {name}. Ask me
                      about {brands[0]}, products, plans or your account.
                    </p>
                  )}
                  {step === 2 && state.handover !== false && (
                    <small>
                      Need help? {state.email ?? 'support@northwind.com'}
                    </small>
                  )}
                  {step === 1 && (
                    <div className="row wrap">
                      {brands.slice(1).map((x, j) => (
                        <span key={j}>{pill(x)}</span>
                      ))}
                    </div>
                  )}
                </div>
                {step !== 0 && (
                  <>
                    <h3>Conversations</h3>
                    <div className="mock-chart">{bars(18, 0, 110)}</div>
                    <div className="mock-bars" />
                  </>
                )}
              </div>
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
              <button onClick={() => setState({})}>Return to Website</button>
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
