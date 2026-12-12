System.register([],(function(e,t){"use strict";return{execute:(function(){e("o",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'

export default function OnboardingReadyScreen() {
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
    step = state.step ?? 3,
    sites = state[0] || ['northwind.com'],
    brands = state[1] || ['Northwind', 'Northwind Co.'],
    chips = step ? brands : sites,
    name = state.name ?? (brands[0] || '') + ' Assistant',
    tones = ['Friendly', 'Neutral', 'Formal']
  return (
    <div className="workspace-onboarding-ready">
      <style>{\`.workspace-onboarding-ready{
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
 }[data-theme=light] .workspace-onboarding-ready{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
              <button onClick={() => setState({})}>Return to Ready</button>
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'

export default function OnboardingToneScreen() {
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
    step = state.step ?? 2,
    sites = state[0] || ['northwind.com'],
    brands = state[1] || ['Northwind', 'Northwind Co.'],
    chips = step ? brands : sites,
    name = state.name ?? (brands[0] || '') + ' Assistant',
    tones = ['Friendly', 'Neutral', 'Formal']
  return (
    <div className="workspace-onboarding-tone">
      <style>{\`.workspace-onboarding-tone{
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
 }[data-theme=light] .workspace-onboarding-tone{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
              <button onClick={() => setState({})}>Return to Tone</button>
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
      <style>{\`.workspace-onboarding-website{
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
 }[data-theme=light] .workspace-onboarding-website{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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

export default function SettingsGeneralScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())

  return (
    <div className="workspace-settings-general">
      <style>{\`.workspace-settings-general{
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
}[data-theme=light] .workspace-settings-general{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'General') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'General' ? null : x)}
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
            <h1>General</h1>
            <small>Set up the basics of your workspace.</small>
            <h3></h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Workspace icon<small></small>
                </div>
                <label className="row">
                  {state.photo ? (
                    <img
                      width="32"
                      height="32"
                      alt="Workspace avatar"
                      src={state.photo}
                    />
                  ) : (
                    mark('Acme')
                  )}
                  <span className="tag">Upload</span>
                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        const reader = new FileReader()
                        reader.onload = () => put('photo', reader.result)
                        reader.readAsDataURL(e.target.files[0])
                      }
                    }}
                  />
                </label>
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Workspace name<small>Shown in the sidebar and invites</small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Workspace name"
                  value={state['Workspace name'] ?? 'Acme'}
                  onChange={(e) => put('Workspace name', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Workspace URL<small>Your workspace address</small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Workspace URL"
                  value={state['Workspace URL'] ?? 'app.example.org/acme'}
                  onChange={(e) => put('Workspace URL', e.target.value)}
                />
              </div>
            </div>
            <h3>Company context</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <textarea
                  style={{ width: '100%' }}
                  placeholder="Describe your company…"
                  rows={5}
                  value={state['Describe your company…'] || ''}
                  onChange={(e) =>
                    put('Describe your company…', e.target.value)
                  }
                />
              </div>
            </div>
            <h3>Danger zone</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Delete workspace
                  <small>All files, chats and agents will be lost.</small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Delete workspace')}
                >
                  {state['Delete workspace'] ? 'Done' : 'Delete workspace'}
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
              <button onClick={() => setState({})}>Return to General</button>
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

export default function SettingsModelsScreen() {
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
    <div className="workspace-settings-models">
      <style>{\`.workspace-settings-models{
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
}[data-theme=light] .workspace-settings-models{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                  className={(state.nav || 'Models') === x ? 'active' : 'ghost'}
                  onClick={() => put('nav', x === 'Models' ? null : x)}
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
            <h1>Models</h1>
            <small>Choose the models people in your workspace can use.</small>
            <h3>Defaults</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Chat model<small>Used when you start a new chat</small>
                </div>
                {choose('Chat model', 'Auto|GPT-6|Sonnet 5.5')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Image model<small></small>
                </div>
                {choose('Image model', 'GPT Image 2|Auto')}
              </div>
            </div>
            <h3>Hosted in the EU</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Anthropic · Claude Opus 5.5<small></small>
                </div>
                {toggle('Anthropic · Claude Opus 5.5', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Claude Sonnet 5.5<small></small>
                </div>
                {toggle('Claude Sonnet 5.5', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Claude Haiku 5.5<small></small>
                </div>
                {toggle('Claude Haiku 5.5', true)}
              </div>
            </div>
            <h3>Hosted in the US</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  OpenAI · GPT-6<small></small>
                </div>
                {toggle('OpenAI · GPT-6', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Google · Gemini 3 Pro<small></small>
                </div>
                {toggle('Google · Gemini 3 Pro', false)}
              </div>
            </div>
            <h3>Custom endpoint</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Endpoint URL<small></small>
                </div>
                <input
                  type="text"
                  style={{ width: '45%' }}
                  aria-label="Endpoint URL"
                  value={state['Endpoint URL'] ?? 'https://'}
                  onChange={(e) => put('Endpoint URL', e.target.value)}
                />
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  API key<small></small>
                </div>
                <input
                  type="password"
                  style={{ width: '45%' }}
                  aria-label="API key"
                  value={state['API key'] ?? ''}
                  onChange={(e) => put('API key', e.target.value)}
                />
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
              <button onClick={() => setState({})}>Return to Models</button>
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
} from 'lucide-react'

export default function SettingsNotificationsScreen() {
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
    <div className="workspace-settings-notifications">
      <style>{\`.workspace-settings-notifications{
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
}[data-theme=light] .workspace-settings-notifications{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Notifications') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Notifications' ? null : x)}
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
            <h1>Notifications</h1>
            <small>Choose what you hear about and where.</small>
            <h3>Digest</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Daily digest<small>Approvals, replies and mentions</small>
                </div>
                {toggle('Daily digest', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Send at<small></small>
                </div>
                {choose('Send at', '08:00|09:00|12:00|17:00')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Weekly usage report<small></small>
                </div>
                {toggle('Weekly usage report', false)}
              </div>
            </div>
            <h3>Notification types</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Mentions<small></small>
                </div>
                {choose('Mentions', 'Email and mobile|Email|Mobile|Inbox only')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Replies<small></small>
                </div>
                {choose('Replies', 'Email and mobile|Email|Mobile|Inbox only')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Approvals<small></small>
                </div>
                {choose(
                  'Approvals',
                  'Email and mobile|Email|Mobile|Inbox only',
                )}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Finished runs<small></small>
                </div>
                {choose(
                  'Finished runs',
                  'Email and mobile|Email|Mobile|Inbox only',
                )}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Failed runs<small></small>
                </div>
                {choose(
                  'Failed runs',
                  'Email and mobile|Email|Mobile|Inbox only',
                )}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Shared with you<small></small>
                </div>
                {choose(
                  'Shared with you',
                  'Email and mobile|Email|Mobile|Inbox only',
                )}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Access requests<small></small>
                </div>
                {choose(
                  'Access requests',
                  'Email and mobile|Email|Mobile|Inbox only',
                )}
              </div>
            </div>
            <h3>Quiet hours</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Pause at night<small></small>
                </div>
                {toggle('Pause at night', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  From<small></small>
                </div>
                {choose('From', '22:00|21:00')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Until<small></small>
                </div>
                {choose('Until', '07:00|08:00')}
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
              <button onClick={() => setState({})}>
                Return to Notifications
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

export default function SettingsPreferencesScreen() {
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
    <div className="workspace-settings-preferences">
      <style>{\`.workspace-settings-preferences{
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
}[data-theme=light] .workspace-settings-preferences{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Preferences') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Preferences' ? null : x)}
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
            <h1>Preferences</h1>
            <small>Manage your personal preferences.</small>
            <h3>Models</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Default model<small></small>
                </div>
                {choose('Default model', 'Claude Sonnet 5.5|Auto|GPT-6')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Image model<small></small>
                </div>
                {choose('Image model', 'GPT Image 2|Auto')}
              </div>
            </div>
            <h3></h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Language<small></small>
                </div>
                {choose('Language', 'English|German|Vietnamese')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Appearance<small></small>
                </div>
                {choose('Appearance', 'System|Light|Dark')}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Find app actions on its own<small></small>
                </div>
                {toggle('Find app actions on its own', false)}
              </div>
            </div>
            <h3>Chat tools</h3>
            <div className="grid">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Web search<small></small>
                </div>
                {toggle('Web search', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Image generation<small></small>
                </div>
                {toggle('Image generation', true)}
              </div>
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Memory<small></small>
                </div>
                {toggle('Memory', false)}
              </div>
            </div>
            <h3>Custom instructions</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <textarea
                  style={{ width: '100%' }}
                  placeholder="What should your assistant know?"
                  rows={5}
                  value={state['What should your assistant know?'] || ''}
                  onChange={(e) =>
                    put('What should your assistant know?', e.target.value)
                  }
                />
              </div>
            </div>
            <h3>Memories</h3>
            <div className="list">
              <div className="item" style={{ minHeight: 53 }}>
                <div className="fill">
                  Forget saved details<small></small>
                </div>
                <button
                  style={{ color: 'var(--red)' }}
                  onClick={() => put('confirm', 'Forget saved details')}
                >
                  {state['Forget saved details']
                    ? 'Done'
                    : 'Forget saved details'}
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
              <button onClick={() => setState({})}>
                Return to Preferences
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

export default function SettingsSubscriptionScreen() {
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

  return (
    <div className="workspace-settings-subscription">
      <style>{\`.workspace-settings-subscription{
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
}[data-theme=light] .workspace-settings-subscription{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Billing') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Billing' ? null : x)}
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
          <div className="center stack">
            <h1>Billing</h1>
            <small>See your plan, what you pay and what you’ve used.</small>
            <div className="box stack">
              <div className="between">
                <div>
                  <h2>{state.plan || 'Pro'} plan</h2>
                  <small>6 members · monthly billing</small>
                </div>
                <div>
                  Upcoming bill
                  <h1>
                    USD{' '}
                    {{ Pro: 49, Team: 69, Business: 89, Free: 0 }[
                      state.plan || 'Pro'
                    ] * 6}
                  </h1>
                </div>
              </div>
              {stats(
                'Seats:6 / 10|Credits:34,990|Storage:12.8 GB|Agent runs:2,310',
              )}
              {meter(72)}
            </div>
            <div className="between">
              <h3>Plans & add-ons</h3>
              {tabs('Monthly|Yearly −20%')}
            </div>
            <div className="grid">
              {['Team', 'Business'].map((x, j) => (
                <div className="box stack" key={x}>
                  <b>{x}</b>
                  <h1>USD {((69 + j * 20) * (tab ? 0.8 : 1)).toFixed(0)}</h1>
                  <small>per member per month</small>
                  <p>✓ Shared chat and agents</p>
                  <p>✓ Unlimited meetings</p>
                  <p>✓ {j ? 'Enterprise sign-on' : 'Team workspaces'}</p>
                  <button className="primary" onClick={() => put('plan', x)}>
                    {state.plan === x ? 'Current plan' : 'Choose ' + x}
                  </button>
                </div>
              ))}
            </div>
            <div className="between">
              Extra storage {toggle('Extra storage')}
            </div>
            <h3>Billing address</h3>
            <input aria-label="Address" placeholder="Company address" />
            <h3>Invoices</h3>
            <button onClick={() => notify('November · Paid · $294')}>
              November 2026
            </button>
            <button onClick={() => put('plan', 'Free')}>Cancel plan</button>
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
              <button onClick={() => setState({})}>Return to Billing</button>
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
