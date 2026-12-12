System.register([],(function(r,e){"use strict";return{execute:(function(){r("o",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
\r
export default function OnboardingBrandScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
    )\r
  }\r
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function tabs(labels, key = 'tab') {\r
    return (\r
      <div className="row wrap" style={{ gap: 2 }}>\r
        {labels.split('|').map((x, i) => (\r
          <button\r
            key={x}\r
            aria-pressed={(state[key] || 0) === i}\r
            className={(state[key] || 0) === i ? 'active' : 'ghost'}\r
            onClick={() => put(key, i)}\r
          >\r
            {x}\r
          </button>\r
        ))}\r
      </div>\r
    )\r
  }\r
  function bars(n = 22, i = 0, height = 80) {\r
    return (\r
      <div className="row" style={{ height, alignItems: 'end', gap: 4 }}>\r
        {Array.from({ length: n }, (_, j) => (\r
          <div\r
            key={j}\r
            className="fill"\r
            style={{\r
              height:\r
                12 + Math.abs(Math.sin(j * 35 + 4) * 50) + (j * 27) / n + '%',\r
              background: colors[i],\r
              opacity: j < n / 2 ? 0.35 : 0.85,\r
              borderRadius: 2,\r
            }}\r
          />\r
        ))}\r
      </div>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const titles = [\r
      "What's your company's website?",\r
      "What's your company called?",\r
      'How should your assistant sound?',\r
      'Your assistant is ready',\r
    ],\r
    step = state.step ?? 1,\r
    sites = state[0] || ['northwind.com'],\r
    brands = state[1] || ['Northwind', 'Northwind Co.'],\r
    chips = step ? brands : sites,\r
    name = state.name ?? (brands[0] || '') + ' Assistant',\r
    tones = ['Friendly', 'Neutral', 'Formal']\r
  return (\r
    <div className="workspace-onboarding-brand">\r
      <style>{\`.workspace-onboarding-brand{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-brand{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <section className="body ">\r
          <div className="bar">\r
            <button onClick={() => put('step', Math.max(step - 1, 0))}>\r
              ← Back\r
            </button>\r
            <small>Logged in as alex@example.com</small>\r
          </div>\r
          <div\r
            className="grid"\r
            style={{\r
              '--unit': '355px',\r
              minHeight: '87%',\r
              alignItems: 'center',\r
            }}\r
          >\r
            <div\r
              className="stack"\r
              style={{ width: 'min(100%,350px)', margin: 'auto' }}\r
            >\r
              {meter((step + 1) * 25)}\r
              <h1 style={{ textAlign: 'center' }}>{titles[step]}</h1>\r
              {step < 2 ? (\r
                <>\r
                  <small style={{ textAlign: 'center' }}>\r
                    {step\r
                      ? 'Add short forms, too.'\r
                      : 'Your assistant learns from your sources.'}\r
                  </small>\r
                  <form\r
                    className="row box"\r
                    onSubmit={(e) => {\r
                      e.preventDefault()\r
                      if (state.input?.trim()) {\r
                        put(step, [...chips, state.input])\r
                        put('input', '')\r
                      }\r
                    }}\r
                  >\r
                    <input\r
                      className="fill"\r
                      value={state.input || ''}\r
                      onChange={(e) => put('input', e.target.value)}\r
                      placeholder={\r
                        step ? 'Add a short form' : 'Add another domain'\r
                      }\r
                    />\r
                    <button aria-label="Add" type="submit">\r
                      +\r
                    </button>\r
                  </form>\r
                  <div className="row wrap">\r
                    {chips.map((x, j) => (\r
                      <button\r
                        key={j}\r
                        onClick={() =>\r
                          put(\r
                            step,\r
                            chips.filter((_, k) => j !== k),\r
                          )\r
                        }\r
                      >\r
                        {x} ×\r
                      </button>\r
                    ))}\r
                  </div>\r
                </>\r
              ) : step === 2 ? (\r
                <>\r
                  <label>Name</label>\r
                  <input\r
                    value={name}\r
                    onChange={(e) => put('name', e.target.value)}\r
                  />\r
                  Tone {tabs('Friendly|Neutral|Formal')} Reply length{' '}\r
                  {tabs('Short|Balanced|Detailed', 'length')}\r
                  <div className="between">\r
                    Hand over to a person {toggle('handover', true)}\r
                  </div>\r
                  {state.handover !== false && (\r
                    <input\r
                      value={state.email ?? 'support@northwind.com'}\r
                      onChange={(e) => put('email', e.target.value)}\r
                    />\r
                  )}\r
                </>\r
              ) : (\r
                ['Learns from', 'Name', 'Voice', 'Hands over to'].map(\r
                  (x, j) => (\r
                    <div className="between" key={x}>\r
                      {x}\r
                      <b>\r
                        {\r
                          [\r
                            sites[0],\r
                            name,\r
                            tones[tab],\r
                            state.email ?? 'support@northwind.com',\r
                          ][j]\r
                        }\r
                      </b>\r
                      <button onClick={() => put('step', j ? 2 : 0)}>\r
                        Edit\r
                      </button>\r
                    </div>\r
                  ),\r
                )\r
              )}\r
              <button\r
                className="primary"\r
                disabled={step < 2 && !chips.length}\r
                onClick={() =>\r
                  step === 3 ? put('live', true) : put('step', step + 1)\r
                }\r
              >\r
                {step === 3 ? 'Open dashboard' : 'Continue'} →\r
              </button>\r
            </div>\r
            <div\r
              className="box stack"\r
              style={{\r
                padding: '10%',\r
                minHeight: 450,\r
                opacity: state.live ? 1 : 0.85,\r
              }}\r
            >\r
              <small>Northwind / Overview</small>\r
              <h3>Knowledge</h3>\r
              {sites.map((x) => (\r
                <div className="between" key={x}>\r
                  {x}\r
                  {pill(state.live ? 'Live' : 'Learning')}\r
                </div>\r
              ))}\r
              <h3>{name}</h3>\r
              <div className="box soft">\r
                {['Hi!', 'Hello.', 'Welcome.'][tab]} I’m {name}. Ask me about{' '}\r
                {brands[0]}.{' '}\r
                {state.length === 2\r
                  ? 'I can also explain plans and billing options.'\r
                  : ''}\r
              </div>\r
              <h3>Conversations</h3>\r
              {bars(15, 0)}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Brand</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
\r
export default function OnboardingReadyScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
    )\r
  }\r
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function tabs(labels, key = 'tab') {\r
    return (\r
      <div className="row wrap" style={{ gap: 2 }}>\r
        {labels.split('|').map((x, i) => (\r
          <button\r
            key={x}\r
            aria-pressed={(state[key] || 0) === i}\r
            className={(state[key] || 0) === i ? 'active' : 'ghost'}\r
            onClick={() => put(key, i)}\r
          >\r
            {x}\r
          </button>\r
        ))}\r
      </div>\r
    )\r
  }\r
  function bars(n = 22, i = 0, height = 80) {\r
    return (\r
      <div className="row" style={{ height, alignItems: 'end', gap: 4 }}>\r
        {Array.from({ length: n }, (_, j) => (\r
          <div\r
            key={j}\r
            className="fill"\r
            style={{\r
              height:\r
                12 + Math.abs(Math.sin(j * 35 + 4) * 50) + (j * 27) / n + '%',\r
              background: colors[i],\r
              opacity: j < n / 2 ? 0.35 : 0.85,\r
              borderRadius: 2,\r
            }}\r
          />\r
        ))}\r
      </div>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const titles = [\r
      "What's your company's website?",\r
      "What's your company called?",\r
      'How should your assistant sound?',\r
      'Your assistant is ready',\r
    ],\r
    step = state.step ?? 3,\r
    sites = state[0] || ['northwind.com'],\r
    brands = state[1] || ['Northwind', 'Northwind Co.'],\r
    chips = step ? brands : sites,\r
    name = state.name ?? (brands[0] || '') + ' Assistant',\r
    tones = ['Friendly', 'Neutral', 'Formal']\r
  return (\r
    <div className="workspace-onboarding-ready">\r
      <style>{\`.workspace-onboarding-ready{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-ready{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <section className="body ">\r
          <div className="bar">\r
            <button onClick={() => put('step', Math.max(step - 1, 0))}>\r
              ← Back\r
            </button>\r
            <small>Logged in as alex@example.com</small>\r
          </div>\r
          <div\r
            className="grid"\r
            style={{\r
              '--unit': '355px',\r
              minHeight: '87%',\r
              alignItems: 'center',\r
            }}\r
          >\r
            <div\r
              className="stack"\r
              style={{ width: 'min(100%,350px)', margin: 'auto' }}\r
            >\r
              {meter((step + 1) * 25)}\r
              <h1 style={{ textAlign: 'center' }}>{titles[step]}</h1>\r
              {step < 2 ? (\r
                <>\r
                  <small style={{ textAlign: 'center' }}>\r
                    {step\r
                      ? 'Add short forms, too.'\r
                      : 'Your assistant learns from your sources.'}\r
                  </small>\r
                  <form\r
                    className="row box"\r
                    onSubmit={(e) => {\r
                      e.preventDefault()\r
                      if (state.input?.trim()) {\r
                        put(step, [...chips, state.input])\r
                        put('input', '')\r
                      }\r
                    }}\r
                  >\r
                    <input\r
                      className="fill"\r
                      value={state.input || ''}\r
                      onChange={(e) => put('input', e.target.value)}\r
                      placeholder={\r
                        step ? 'Add a short form' : 'Add another domain'\r
                      }\r
                    />\r
                    <button aria-label="Add" type="submit">\r
                      +\r
                    </button>\r
                  </form>\r
                  <div className="row wrap">\r
                    {chips.map((x, j) => (\r
                      <button\r
                        key={j}\r
                        onClick={() =>\r
                          put(\r
                            step,\r
                            chips.filter((_, k) => j !== k),\r
                          )\r
                        }\r
                      >\r
                        {x} ×\r
                      </button>\r
                    ))}\r
                  </div>\r
                </>\r
              ) : step === 2 ? (\r
                <>\r
                  <label>Name</label>\r
                  <input\r
                    value={name}\r
                    onChange={(e) => put('name', e.target.value)}\r
                  />\r
                  Tone {tabs('Friendly|Neutral|Formal')} Reply length{' '}\r
                  {tabs('Short|Balanced|Detailed', 'length')}\r
                  <div className="between">\r
                    Hand over to a person {toggle('handover', true)}\r
                  </div>\r
                  {state.handover !== false && (\r
                    <input\r
                      value={state.email ?? 'support@northwind.com'}\r
                      onChange={(e) => put('email', e.target.value)}\r
                    />\r
                  )}\r
                </>\r
              ) : (\r
                ['Learns from', 'Name', 'Voice', 'Hands over to'].map(\r
                  (x, j) => (\r
                    <div className="between" key={x}>\r
                      {x}\r
                      <b>\r
                        {\r
                          [\r
                            sites[0],\r
                            name,\r
                            tones[tab],\r
                            state.email ?? 'support@northwind.com',\r
                          ][j]\r
                        }\r
                      </b>\r
                      <button onClick={() => put('step', j ? 2 : 0)}>\r
                        Edit\r
                      </button>\r
                    </div>\r
                  ),\r
                )\r
              )}\r
              <button\r
                className="primary"\r
                disabled={step < 2 && !chips.length}\r
                onClick={() =>\r
                  step === 3 ? put('live', true) : put('step', step + 1)\r
                }\r
              >\r
                {step === 3 ? 'Open dashboard' : 'Continue'} →\r
              </button>\r
            </div>\r
            <div\r
              className="box stack"\r
              style={{\r
                padding: '10%',\r
                minHeight: 450,\r
                opacity: state.live ? 1 : 0.85,\r
              }}\r
            >\r
              <small>Northwind / Overview</small>\r
              <h3>Knowledge</h3>\r
              {sites.map((x) => (\r
                <div className="between" key={x}>\r
                  {x}\r
                  {pill(state.live ? 'Live' : 'Learning')}\r
                </div>\r
              ))}\r
              <h3>{name}</h3>\r
              <div className="box soft">\r
                {['Hi!', 'Hello.', 'Welcome.'][tab]} I’m {name}. Ask me about{' '}\r
                {brands[0]}.{' '}\r
                {state.length === 2\r
                  ? 'I can also explain plans and billing options.'\r
                  : ''}\r
              </div>\r
              <h3>Conversations</h3>\r
              {bars(15, 0)}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Ready</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
\r
export default function OnboardingToneScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
    )\r
  }\r
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function tabs(labels, key = 'tab') {\r
    return (\r
      <div className="row wrap" style={{ gap: 2 }}>\r
        {labels.split('|').map((x, i) => (\r
          <button\r
            key={x}\r
            aria-pressed={(state[key] || 0) === i}\r
            className={(state[key] || 0) === i ? 'active' : 'ghost'}\r
            onClick={() => put(key, i)}\r
          >\r
            {x}\r
          </button>\r
        ))}\r
      </div>\r
    )\r
  }\r
  function bars(n = 22, i = 0, height = 80) {\r
    return (\r
      <div className="row" style={{ height, alignItems: 'end', gap: 4 }}>\r
        {Array.from({ length: n }, (_, j) => (\r
          <div\r
            key={j}\r
            className="fill"\r
            style={{\r
              height:\r
                12 + Math.abs(Math.sin(j * 35 + 4) * 50) + (j * 27) / n + '%',\r
              background: colors[i],\r
              opacity: j < n / 2 ? 0.35 : 0.85,\r
              borderRadius: 2,\r
            }}\r
          />\r
        ))}\r
      </div>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const titles = [\r
      "What's your company's website?",\r
      "What's your company called?",\r
      'How should your assistant sound?',\r
      'Your assistant is ready',\r
    ],\r
    step = state.step ?? 2,\r
    sites = state[0] || ['northwind.com'],\r
    brands = state[1] || ['Northwind', 'Northwind Co.'],\r
    chips = step ? brands : sites,\r
    name = state.name ?? (brands[0] || '') + ' Assistant',\r
    tones = ['Friendly', 'Neutral', 'Formal']\r
  return (\r
    <div className="workspace-onboarding-tone">\r
      <style>{\`.workspace-onboarding-tone{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-tone{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <section className="body ">\r
          <div className="bar">\r
            <button onClick={() => put('step', Math.max(step - 1, 0))}>\r
              ← Back\r
            </button>\r
            <small>Logged in as alex@example.com</small>\r
          </div>\r
          <div\r
            className="grid"\r
            style={{\r
              '--unit': '355px',\r
              minHeight: '87%',\r
              alignItems: 'center',\r
            }}\r
          >\r
            <div\r
              className="stack"\r
              style={{ width: 'min(100%,350px)', margin: 'auto' }}\r
            >\r
              {meter((step + 1) * 25)}\r
              <h1 style={{ textAlign: 'center' }}>{titles[step]}</h1>\r
              {step < 2 ? (\r
                <>\r
                  <small style={{ textAlign: 'center' }}>\r
                    {step\r
                      ? 'Add short forms, too.'\r
                      : 'Your assistant learns from your sources.'}\r
                  </small>\r
                  <form\r
                    className="row box"\r
                    onSubmit={(e) => {\r
                      e.preventDefault()\r
                      if (state.input?.trim()) {\r
                        put(step, [...chips, state.input])\r
                        put('input', '')\r
                      }\r
                    }}\r
                  >\r
                    <input\r
                      className="fill"\r
                      value={state.input || ''}\r
                      onChange={(e) => put('input', e.target.value)}\r
                      placeholder={\r
                        step ? 'Add a short form' : 'Add another domain'\r
                      }\r
                    />\r
                    <button aria-label="Add" type="submit">\r
                      +\r
                    </button>\r
                  </form>\r
                  <div className="row wrap">\r
                    {chips.map((x, j) => (\r
                      <button\r
                        key={j}\r
                        onClick={() =>\r
                          put(\r
                            step,\r
                            chips.filter((_, k) => j !== k),\r
                          )\r
                        }\r
                      >\r
                        {x} ×\r
                      </button>\r
                    ))}\r
                  </div>\r
                </>\r
              ) : step === 2 ? (\r
                <>\r
                  <label>Name</label>\r
                  <input\r
                    value={name}\r
                    onChange={(e) => put('name', e.target.value)}\r
                  />\r
                  Tone {tabs('Friendly|Neutral|Formal')} Reply length{' '}\r
                  {tabs('Short|Balanced|Detailed', 'length')}\r
                  <div className="between">\r
                    Hand over to a person {toggle('handover', true)}\r
                  </div>\r
                  {state.handover !== false && (\r
                    <input\r
                      value={state.email ?? 'support@northwind.com'}\r
                      onChange={(e) => put('email', e.target.value)}\r
                    />\r
                  )}\r
                </>\r
              ) : (\r
                ['Learns from', 'Name', 'Voice', 'Hands over to'].map(\r
                  (x, j) => (\r
                    <div className="between" key={x}>\r
                      {x}\r
                      <b>\r
                        {\r
                          [\r
                            sites[0],\r
                            name,\r
                            tones[tab],\r
                            state.email ?? 'support@northwind.com',\r
                          ][j]\r
                        }\r
                      </b>\r
                      <button onClick={() => put('step', j ? 2 : 0)}>\r
                        Edit\r
                      </button>\r
                    </div>\r
                  ),\r
                )\r
              )}\r
              <button\r
                className="primary"\r
                disabled={step < 2 && !chips.length}\r
                onClick={() =>\r
                  step === 3 ? put('live', true) : put('step', step + 1)\r
                }\r
              >\r
                {step === 3 ? 'Open dashboard' : 'Continue'} →\r
              </button>\r
            </div>\r
            <div\r
              className="box stack"\r
              style={{\r
                padding: '10%',\r
                minHeight: 450,\r
                opacity: state.live ? 1 : 0.85,\r
              }}\r
            >\r
              <small>Northwind / Overview</small>\r
              <h3>Knowledge</h3>\r
              {sites.map((x) => (\r
                <div className="between" key={x}>\r
                  {x}\r
                  {pill(state.live ? 'Live' : 'Learning')}\r
                </div>\r
              ))}\r
              <h3>{name}</h3>\r
              <div className="box soft">\r
                {['Hi!', 'Hello.', 'Welcome.'][tab]} I’m {name}. Ask me about{' '}\r
                {brands[0]}.{' '}\r
                {state.length === 2\r
                  ? 'I can also explain plans and billing options.'\r
                  : ''}\r
              </div>\r
              <h3>Conversations</h3>\r
              {bars(15, 0)}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Tone</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
\r
export default function OnboardingWebsiteScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
    )\r
  }\r
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function tabs(labels, key = 'tab') {\r
    return (\r
      <div className="row wrap" style={{ gap: 2 }}>\r
        {labels.split('|').map((x, i) => (\r
          <button\r
            key={x}\r
            aria-pressed={(state[key] || 0) === i}\r
            className={(state[key] || 0) === i ? 'active' : 'ghost'}\r
            onClick={() => put(key, i)}\r
          >\r
            {x}\r
          </button>\r
        ))}\r
      </div>\r
    )\r
  }\r
  function bars(n = 22, i = 0, height = 80) {\r
    return (\r
      <div className="row" style={{ height, alignItems: 'end', gap: 4 }}>\r
        {Array.from({ length: n }, (_, j) => (\r
          <div\r
            key={j}\r
            className="fill"\r
            style={{\r
              height:\r
                12 + Math.abs(Math.sin(j * 35 + 4) * 50) + (j * 27) / n + '%',\r
              background: colors[i],\r
              opacity: j < n / 2 ? 0.35 : 0.85,\r
              borderRadius: 2,\r
            }}\r
          />\r
        ))}\r
      </div>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const titles = [\r
      "What's your company's website?",\r
      "What's your company called?",\r
      'How should your assistant sound?',\r
      'Your assistant is ready',\r
    ],\r
    step = state.step ?? 0,\r
    sites = state[0] || ['northwind.com'],\r
    brands = state[1] || ['Northwind', 'Northwind Co.'],\r
    chips = step ? brands : sites,\r
    name = state.name ?? (brands[0] || '') + ' Assistant',\r
    tones = ['Friendly', 'Neutral', 'Formal']\r
  return (\r
    <div className="workspace-onboarding-website">\r
      <style>{\`.workspace-onboarding-website{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-website{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <section className="body ">\r
          <div className="bar">\r
            <button onClick={() => put('step', Math.max(step - 1, 0))}>\r
              ← Back\r
            </button>\r
            <small>Logged in as alex@example.com</small>\r
          </div>\r
          <div\r
            className="grid"\r
            style={{\r
              '--unit': '355px',\r
              minHeight: '87%',\r
              alignItems: 'center',\r
            }}\r
          >\r
            <div\r
              className="stack"\r
              style={{ width: 'min(100%,350px)', margin: 'auto' }}\r
            >\r
              {meter((step + 1) * 25)}\r
              <h1 style={{ textAlign: 'center' }}>{titles[step]}</h1>\r
              {step < 2 ? (\r
                <>\r
                  <small style={{ textAlign: 'center' }}>\r
                    {step\r
                      ? 'Add short forms, too.'\r
                      : 'Your assistant learns from your sources.'}\r
                  </small>\r
                  <form\r
                    className="row box"\r
                    onSubmit={(e) => {\r
                      e.preventDefault()\r
                      if (state.input?.trim()) {\r
                        put(step, [...chips, state.input])\r
                        put('input', '')\r
                      }\r
                    }}\r
                  >\r
                    <input\r
                      className="fill"\r
                      value={state.input || ''}\r
                      onChange={(e) => put('input', e.target.value)}\r
                      placeholder={\r
                        step ? 'Add a short form' : 'Add another domain'\r
                      }\r
                    />\r
                    <button aria-label="Add" type="submit">\r
                      +\r
                    </button>\r
                  </form>\r
                  <div className="row wrap">\r
                    {chips.map((x, j) => (\r
                      <button\r
                        key={j}\r
                        onClick={() =>\r
                          put(\r
                            step,\r
                            chips.filter((_, k) => j !== k),\r
                          )\r
                        }\r
                      >\r
                        {x} ×\r
                      </button>\r
                    ))}\r
                  </div>\r
                </>\r
              ) : step === 2 ? (\r
                <>\r
                  <label>Name</label>\r
                  <input\r
                    value={name}\r
                    onChange={(e) => put('name', e.target.value)}\r
                  />\r
                  Tone {tabs('Friendly|Neutral|Formal')} Reply length{' '}\r
                  {tabs('Short|Balanced|Detailed', 'length')}\r
                  <div className="between">\r
                    Hand over to a person {toggle('handover', true)}\r
                  </div>\r
                  {state.handover !== false && (\r
                    <input\r
                      value={state.email ?? 'support@northwind.com'}\r
                      onChange={(e) => put('email', e.target.value)}\r
                    />\r
                  )}\r
                </>\r
              ) : (\r
                ['Learns from', 'Name', 'Voice', 'Hands over to'].map(\r
                  (x, j) => (\r
                    <div className="between" key={x}>\r
                      {x}\r
                      <b>\r
                        {\r
                          [\r
                            sites[0],\r
                            name,\r
                            tones[tab],\r
                            state.email ?? 'support@northwind.com',\r
                          ][j]\r
                        }\r
                      </b>\r
                      <button onClick={() => put('step', j ? 2 : 0)}>\r
                        Edit\r
                      </button>\r
                    </div>\r
                  ),\r
                )\r
              )}\r
              <button\r
                className="primary"\r
                disabled={step < 2 && !chips.length}\r
                onClick={() =>\r
                  step === 3 ? put('live', true) : put('step', step + 1)\r
                }\r
              >\r
                {step === 3 ? 'Open dashboard' : 'Continue'} →\r
              </button>\r
            </div>\r
            <div\r
              className="box stack"\r
              style={{\r
                padding: '10%',\r
                minHeight: 450,\r
                opacity: state.live ? 1 : 0.85,\r
              }}\r
            >\r
              <small>Northwind / Overview</small>\r
              <h3>Knowledge</h3>\r
              {sites.map((x) => (\r
                <div className="between" key={x}>\r
                  {x}\r
                  {pill(state.live ? 'Live' : 'Learning')}\r
                </div>\r
              ))}\r
              <h3>{name}</h3>\r
              <div className="box soft">\r
                {['Hi!', 'Hello.', 'Welcome.'][tab]} I’m {name}. Ask me about{' '}\r
                {brands[0]}.{' '}\r
                {state.length === 2\r
                  ? 'I can also explain plans and billing options.'\r
                  : ''}\r
              </div>\r
              <h3>Conversations</h3>\r
              {bars(15, 0)}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Website</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("s",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsGeneralScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function mark(name, i = 0) {\r
    const c = colors[i % colors.length]\r
    return (\r
      <span\r
        aria-hidden\r
        className="mark"\r
        style={{ color: c, background: c + '21' }}\r
      >\r
        {name.slice(0, 1).toUpperCase()}\r
      </span>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-general">\r
      <style>{\`.workspace-settings-general{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-general{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'General') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'General' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>General</h1>\r
            <small>Set up the basics of your workspace.</small>\r
            <h3></h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Workspace icon<small></small>\r
                </div>\r
                <label className="row">\r
                  {state.photo ? (\r
                    <img\r
                      width="32"\r
                      height="32"\r
                      alt="Workspace avatar"\r
                      src={state.photo}\r
                    />\r
                  ) : (\r
                    mark('Acme')\r
                  )}\r
                  <span className="tag">Upload</span>\r
                  <input\r
                    hidden\r
                    type="file"\r
                    accept="image/*"\r
                    onChange={(e) => {\r
                      if (e.target.files[0]) {\r
                        const reader = new FileReader()\r
                        reader.onload = () => put('photo', reader.result)\r
                        reader.readAsDataURL(e.target.files[0])\r
                      }\r
                    }}\r
                  />\r
                </label>\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Workspace name<small>Shown in the sidebar and invites</small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Workspace name"\r
                  value={state['Workspace name'] ?? 'Acme'}\r
                  onChange={(e) => put('Workspace name', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Workspace URL<small>Your workspace address</small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Workspace URL"\r
                  value={state['Workspace URL'] ?? 'app.example.org/acme'}\r
                  onChange={(e) => put('Workspace URL', e.target.value)}\r
                />\r
              </div>\r
            </div>\r
            <h3>Company context</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <textarea\r
                  style={{ width: '100%' }}\r
                  placeholder="Describe your company…"\r
                  rows={5}\r
                  value={state['Describe your company…'] || ''}\r
                  onChange={(e) =>\r
                    put('Describe your company…', e.target.value)\r
                  }\r
                />\r
              </div>\r
            </div>\r
            <h3>Danger zone</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Delete workspace\r
                  <small>All files, chats and agents will be lost.</small>\r
                </div>\r
                <button\r
                  style={{ color: 'var(--red)' }}\r
                  onClick={() => put('confirm', 'Delete workspace')}\r
                >\r
                  {state['Delete workspace'] ? 'Done' : 'Delete workspace'}\r
                </button>\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to General</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsModelsScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function choose(key, options) {\r
    return (\r
      <select\r
        aria-label={key}\r
        value={state[key] ?? options.split('|')[0]}\r
        onChange={(e) => put(key, e.target.value)}\r
      >\r
        {options.split('|').map((o) => (\r
          <option key={o}>{o}</option>\r
        ))}\r
      </select>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-models">\r
      <style>{\`.workspace-settings-models{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-models{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={(state.nav || 'Models') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Models' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>Models</h1>\r
            <small>Choose the models people in your workspace can use.</small>\r
            <h3>Defaults</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Chat model<small>Used when you start a new chat</small>\r
                </div>\r
                {choose('Chat model', 'Auto|GPT-6|Sonnet 5.5')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Image model<small></small>\r
                </div>\r
                {choose('Image model', 'GPT Image 2|Auto')}\r
              </div>\r
            </div>\r
            <h3>Hosted in the EU</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Anthropic · Claude Opus 5.5<small></small>\r
                </div>\r
                {toggle('Anthropic · Claude Opus 5.5', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Claude Sonnet 5.5<small></small>\r
                </div>\r
                {toggle('Claude Sonnet 5.5', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Claude Haiku 5.5<small></small>\r
                </div>\r
                {toggle('Claude Haiku 5.5', true)}\r
              </div>\r
            </div>\r
            <h3>Hosted in the US</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  OpenAI · GPT-6<small></small>\r
                </div>\r
                {toggle('OpenAI · GPT-6', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Google · Gemini 3 Pro<small></small>\r
                </div>\r
                {toggle('Google · Gemini 3 Pro', false)}\r
              </div>\r
            </div>\r
            <h3>Custom endpoint</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Endpoint URL<small></small>\r
                </div>\r
                <input\r
                  type="text"\r
                  style={{ width: '45%' }}\r
                  aria-label="Endpoint URL"\r
                  value={state['Endpoint URL'] ?? 'https://'}\r
                  onChange={(e) => put('Endpoint URL', e.target.value)}\r
                />\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  API key<small></small>\r
                </div>\r
                <input\r
                  type="password"\r
                  style={{ width: '45%' }}\r
                  aria-label="API key"\r
                  value={state['API key'] ?? ''}\r
                  onChange={(e) => put('API key', e.target.value)}\r
                />\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Models</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsNotificationsScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function choose(key, options) {\r
    return (\r
      <select\r
        aria-label={key}\r
        value={state[key] ?? options.split('|')[0]}\r
        onChange={(e) => put(key, e.target.value)}\r
      >\r
        {options.split('|').map((o) => (\r
          <option key={o}>{o}</option>\r
        ))}\r
      </select>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-notifications">\r
      <style>{\`.workspace-settings-notifications{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-notifications{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Notifications') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Notifications' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center" style={{ maxWidth: 570 }}>\r
            <h1>Notifications</h1>\r
            <small>Choose what you hear about and where.</small>\r
            <h3>Digest</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Daily digest<small>Approvals, replies and mentions</small>\r
                </div>\r
                {toggle('Daily digest', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Send at<small></small>\r
                </div>\r
                {choose('Send at', '08:00|09:00|12:00|17:00')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Weekly usage report<small></small>\r
                </div>\r
                {toggle('Weekly usage report', false)}\r
              </div>\r
            </div>\r
            <h3>Notification types</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Mentions<small></small>\r
                </div>\r
                {choose('Mentions', 'Email and mobile|Email|Mobile|Inbox only')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Replies<small></small>\r
                </div>\r
                {choose('Replies', 'Email and mobile|Email|Mobile|Inbox only')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Approvals<small></small>\r
                </div>\r
                {choose(\r
                  'Approvals',\r
                  'Email and mobile|Email|Mobile|Inbox only',\r
                )}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Finished runs<small></small>\r
                </div>\r
                {choose(\r
                  'Finished runs',\r
                  'Email and mobile|Email|Mobile|Inbox only',\r
                )}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Failed runs<small></small>\r
                </div>\r
                {choose(\r
                  'Failed runs',\r
                  'Email and mobile|Email|Mobile|Inbox only',\r
                )}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Shared with you<small></small>\r
                </div>\r
                {choose(\r
                  'Shared with you',\r
                  'Email and mobile|Email|Mobile|Inbox only',\r
                )}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Access requests<small></small>\r
                </div>\r
                {choose(\r
                  'Access requests',\r
                  'Email and mobile|Email|Mobile|Inbox only',\r
                )}\r
              </div>\r
            </div>\r
            <h3>Quiet hours</h3>\r
            <div className="list">\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Pause at night<small></small>\r
                </div>\r
                {toggle('Pause at night', true)}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  From<small></small>\r
                </div>\r
                {choose('From', '22:00|21:00')}\r
              </div>\r
              <div className="item" style={{ minHeight: 53 }}>\r
                <div className="fill">\r
                  Until<small></small>\r
                </div>\r
                {choose('Until', '07:00|08:00')}\r
              </div>\r
            </div>\r
            {state.confirm && (\r
              <div className="pop">\r
                <div className="box stack">\r
                  <h2>{state.confirm}?</h2>\r
                  <p>This change applies to the local preview.</p>\r
                  {state.confirm === 'Delete workspace' && (\r
                    <input\r
                      placeholder="Type the workspace name"\r
                      onChange={(e) => put('verify', e.target.value)}\r
                    />\r
                  )}\r
                  <div className="between">\r
                    <button onClick={() => put('confirm', null)}>Cancel</button>\r
                    <button\r
                      disabled={\r
                        state.confirm === 'Delete workspace' &&\r
                        state.verify !== (state['Workspace name'] ?? 'Acme')\r
                      }\r
                      onClick={() => {\r
                        put(state.confirm, true)\r
                        put('confirm', null)\r
                      }}\r
                    >\r
                      Confirm\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            )}\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>\r
                Return to Notifications\r
              </button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),r("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  X,\r
  PanelLeft,\r
  LayoutGrid,\r
  Inbox,\r
  Layers,\r
  Folder,\r
  Users,\r
  Settings,\r
  UserRound,\r
  Clock,\r
} from 'lucide-react'\r
\r
export default function SettingsSubscriptionScreen() {\r
  const [state, setState] = useState({})\r
  const put = (key, value) => setState((s) => ({ ...s, [key]: value }))\r
  const notify = (message) => put('notice', message)\r
  const colors = [\r
    '#379cfc',\r
    '#bb7af6',\r
    '#28b998',\r
    '#f5a550',\r
    '#ef6e98',\r
    '#748aff',\r
  ]\r
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function toggle(key, initial = false) {\r
    let on = state[key] ?? initial\r
    return (\r
      <button\r
        type="button"\r
        role="switch"\r
        aria-checked={on}\r
        aria-label={key}\r
        className="toggle"\r
        onClick={() => put(key, !on)}\r
      />\r
    )\r
  }\r
  function tabs(labels, key = 'tab') {\r
    return (\r
      <div className="row wrap" style={{ gap: 2 }}>\r
        {labels.split('|').map((x, i) => (\r
          <button\r
            key={x}\r
            aria-pressed={(state[key] || 0) === i}\r
            className={(state[key] || 0) === i ? 'active' : 'ghost'}\r
            onClick={() => put(key, i)}\r
          >\r
            {x}\r
          </button>\r
        ))}\r
      </div>\r
    )\r
  }\r
  function stats(labels) {\r
    return (\r
      <div className="grid" style={{ '--unit': '110px' }}>\r
        {labels.split('|').map((item, i) => {\r
          let [k, v, d] = item.split(':')\r
          return (\r
            <div className="box" key={k}>\r
              <small>{k}</small>\r
              <div className="row wrap">\r
                <h2>{v}</h2>\r
                <small\r
                  style={{\r
                    color: d?.startsWith('-') ? 'var(--red)' : 'var(--green)',\r
                  }}\r
                >\r
                  {d}\r
                </small>\r
              </div>\r
            </div>\r
          )\r
        })}\r
      </div>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
\r
  return (\r
    <div className="workspace-settings-subscription">\r
      <style>{\`.workspace-settings-subscription{\r
& , & *{box-sizing:border-box;min-width:0}\r
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;\r
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;\r
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;\r
& :is(p,h1,h2,h3,h4){margin:0}\r
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}\r
& :is(button,select){cursor:pointer}\r
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}\r
& button:hover{filter:brightness(1.24);background-color:var(--line)}\r
& button:disabled{opacity:.55;cursor:default}\r
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}\r
& svg{flex-shrink:0}\r
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}\r
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}\r
& .body{background:var(--page);flex:1}\r
& .details{background:var(--tile);width:27%;flex-shrink:0}\r
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}\r
& .side button{justify-content:flex-start;width:100%;text-align:left}\r
& .side.compact{width:40px;padding:4px}\r
& .side.compact button{justify-content:center}\r
& .side.compact :is(span,small,input){display:none}\r
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}\r
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}\r
& .bar{margin-bottom:17px}\r
& .wrap{flex-wrap:wrap}\r
& .stack{display:flex;flex-direction:column;gap:10px}\r
& .fill{flex:1}\r
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}\r
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}\r
& .list{padding:4px 12px}\r
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}\r
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}\r
& .soft,& .active{color:var(--ink);background:var(--high)}\r
& .ghost{background:transparent;color:var(--sub)}\r
& .primary{background:var(--ink);color:var(--back);font-weight:650}\r
& .primary:hover{background:var(--ink);filter:brightness(.88)}\r
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}\r
& .label,& small,& .sub{color:var(--sub)}\r
& small{display:block;font-size:.92em;font-weight:450}\r
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}\r
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}\r
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}\r
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}\r
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}\r
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}\r
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}\r
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}\r
& .center{max-width:680px;margin:3cqw auto}\r
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}\r
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}\r
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}\r
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}\r
& .only-small{display:none}\r
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}\r
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}\r
}[data-theme=light] .workspace-settings-subscription{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? false) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? false))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Settings ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing'\r
            .split('|')\r
            .map((x, j) => {\r
              const Icon = [\r
                LayoutGrid,\r
                Inbox,\r
                Layers,\r
                Folder,\r
                Users,\r
                Settings,\r
                Clock,\r
              ][j % 7]\r
              return x.startsWith('#') ? (\r
                <small key={x} style={{ margin: '16px 7px 3px' }}>\r
                  {x.slice(1)}\r
                </small>\r
              ) : x\r
                  .toLowerCase()\r
                  .includes((state.navSearch || '').toLowerCase()) ? (\r
                <button\r
                  title={x}\r
                  key={x}\r
                  className={\r
                    (state.nav || 'Billing') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Billing' ? null : x)}\r
                >\r
                  <Icon size={14} />\r
                  <span>{x}</span>\r
                </button>\r
              ) : null\r
            })}\r
          <span className="fill" />\r
          <button className="ghost" onClick={() => put('nav', 'Alex Morgan')}>\r
            <UserRound size={14} />\r
            <span>Alex Morgan</span>\r
          </button>\r
        </nav>\r
        <section className="body ">\r
          <div className="center stack">\r
            <h1>Billing</h1>\r
            <small>See your plan, what you pay and what you’ve used.</small>\r
            <div className="box stack">\r
              <div className="between">\r
                <div>\r
                  <h2>{state.plan || 'Pro'} plan</h2>\r
                  <small>6 members · monthly billing</small>\r
                </div>\r
                <div>\r
                  Upcoming bill\r
                  <h1>\r
                    USD{' '}\r
                    {{ Pro: 49, Team: 69, Business: 89, Free: 0 }[\r
                      state.plan || 'Pro'\r
                    ] * 6}\r
                  </h1>\r
                </div>\r
              </div>\r
              {stats(\r
                'Seats:6 / 10|Credits:34,990|Storage:12.8 GB|Agent runs:2,310',\r
              )}\r
              {meter(72)}\r
            </div>\r
            <div className="between">\r
              <h3>Plans & add-ons</h3>\r
              {tabs('Monthly|Yearly −20%')}\r
            </div>\r
            <div className="grid">\r
              {['Team', 'Business'].map((x, j) => (\r
                <div className="box stack" key={x}>\r
                  <b>{x}</b>\r
                  <h1>USD {((69 + j * 20) * (tab ? 0.8 : 1)).toFixed(0)}</h1>\r
                  <small>per member per month</small>\r
                  <p>✓ Shared chat and agents</p>\r
                  <p>✓ Unlimited meetings</p>\r
                  <p>✓ {j ? 'Enterprise sign-on' : 'Team workspaces'}</p>\r
                  <button className="primary" onClick={() => put('plan', x)}>\r
                    {state.plan === x ? 'Current plan' : 'Choose ' + x}\r
                  </button>\r
                </div>\r
              ))}\r
            </div>\r
            <div className="between">\r
              Extra storage {toggle('Extra storage')}\r
            </div>\r
            <h3>Billing address</h3>\r
            <input aria-label="Address" placeholder="Company address" />\r
            <h3>Invoices</h3>\r
            <button onClick={() => notify('November · Paid · $294')}>\r
              November 2026\r
            </button>\r
            <button onClick={() => put('plan', 'Free')}>Cancel plan</button>\r
          </div>\r
        </section>\r
\r
        {state.nav && (\r
          <div className="pop" onClick={() => put('nav', null)}>\r
            <div className="box stack" onClick={(e) => e.stopPropagation()}>\r
              <div className="between">\r
                <h2>{state.nav}</h2>\r
                <button aria-label="Close" onClick={() => put('nav', null)}>\r
                  <X size={14} />\r
                </button>\r
              </div>\r
              <p className="sub">\r
                Settings ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Billing</button>\r
            </div>\r
          </div>\r
        )}\r
        {state.notice && (\r
          <button className="toast" role="status" onClick={() => notify(null)}>\r
            {state.notice}\r
            <X size={12} />\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"})))})}}));
