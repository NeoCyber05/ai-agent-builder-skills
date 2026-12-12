System.register([],(function(r,e){"use strict";return{execute:(function(){r("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function AgentSchedulesScreen() {\r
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
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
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
  function chart(n = 1, h = 165) {\r
    return (\r
      <svg\r
        width="100%"\r
        height={h}\r
        viewBox="0 0 600 180"\r
        preserveAspectRatio="none"\r
        role="img"\r
        aria-label="Weekly trend"\r
      >\r
        {[30, 75, 120, 165].map((y) => (\r
          <path\r
            key={y}\r
            d={'M0 ' + y + 'H600'}\r
            stroke="var(--line)"\r
            strokeWidth=".7"\r
          />\r
        ))}\r
        {Array.from({ length: n }, (_, i) => {\r
          let points = Array.from({ length: 13 }, (_, j) =>\r
            [\r
              j * 50,\r
              Math.min(\r
                170,\r
                Math.max(\r
                  8,\r
                  (n === 1 ? 148 : 46 + i * 27) -\r
                    j * (n === 1 ? 9 : 1.7) +\r
                    Math.sin(j * 0.84 + i * 2) * 12 +\r
                    Math.cos(j * 2.1) * 5 +\r
                    (state.tab || 0) * Math.cos(j) * 8,\r
                ),\r
              ),\r
            ].join(','),\r
          ).join(' ')\r
          return (\r
            <g key={i}>\r
              <polygon\r
                points={'0,180 ' + points + ' 600,180'}\r
                fill={colors[i]}\r
                opacity={n === 1 ? 0.08 : 0.025}\r
              />\r
              <polyline\r
                points={points}\r
                stroke={colors[i]}\r
                strokeWidth="1.55"\r
                fill="none"\r
              />\r
            </g>\r
          )\r
        })}\r
      </svg>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Competitor scan|Inbox triage|Northwind numbers|Standup notes|Weekly update|Invoice reminders|Nightly evals'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-schedules">\r
      <style>{\`.workspace-agent-schedules{\r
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
}[data-theme=light] .workspace-agent-schedules{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'\r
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
                    (state.nav || 'Schedules') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Schedules' ? null : x)}\r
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
          <div className="bar">\r
            <b>Schedules</b>\r
            <button onClick={() => put('paused', !state.paused)}>\r
              {state.paused ? 'Resume' : 'Pause'} run\r
            </button>\r
          </div>\r
          <div className="">\r
            <h3>Around now</h3>\r
            <div className="box">\r
              <small>Agent activity · 1 action / 10 min</small>\r
              {chart(1, 120)}\r
              <div className="between">\r
                <small>9:00</small>12:00 → Next · Competitor scan\r
                <small>20:00</small>\r
              </div>\r
            </div>\r
            <h3>Schedules</h3>\r
            {data.map((x, j) => (\r
              <div\r
                className={'row ' + (selected === j ? 'active' : '')}\r
                key={j}\r
              >\r
                <button\r
                  className="item fill"\r
                  style={{ paddingBlock: 8 }}\r
                  onClick={() => put('selected', j)}\r
                >\r
                  <span style={{ width: '38%', paddingLeft: (j % 3) * 5 }}>\r
                    {x}\r
                    <small>\r
                      {\r
                        ['Every Saturday', 'Every 2 hours', 'Every weekday'][\r
                          j % 3\r
                        ]\r
                      }\r
                    </small>\r
                  </span>\r
                  <span className="fill">\r
                    {state[x] === false\r
                      ? 'Paused'\r
                      : 'Today ' + (13 + j) + ':30'}\r
                  </span>\r
                  {pill(\r
                    state['run' + x] ? 'Running' : 'Done',\r
                    state['run' + x] ? 0 : 2,\r
                  )}\r
                </button>\r
                {toggle(x, true)}\r
              </div>\r
            ))}\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <div className="row">\r
            {mark(current, selected)}\r
            <b>{current}</b>\r
          </div>\r
          <small>Every Saturday at 13:30</small>\r
          <button\r
            className="primary"\r
            onClick={() => put('run' + current, !state['run' + current])}\r
          >\r
            {state['run' + current] ? 'Stop run' : 'Run now'}\r
          </button>\r
          <h3>Next runs</h3>\r
          <p>Today · 13:30</p>\r
          <p>Dec 19 · 13:30</p>\r
          <h3>Last runs</h3>\r
          <p>2 updates found · Done</p>\r
          <p>No changes · Done</p>\r
        </aside>\r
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
                Fieldwork ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Schedules</button>\r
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
import {\r
  Plus,\r
  Check,\r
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
export default function AgentSkillsScreen() {\r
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
  function search(label = 'Search…') {\r
    return (\r
      <input\r
        type="search"\r
        style={{ width: 175 }}\r
        placeholder={label}\r
        aria-label={label}\r
        value={state.query || ''}\r
        onChange={(e) => put('query', e.target.value)}\r
      />\r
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
  const data = [\r
      ...'Brand voice|Weekly report|Meeting notes|Deep research|Competitor watch|Code review|Release notes|Spreadsheet analysis|Chart maker'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  const roles =\r
    'Writes in Fieldwork’s tone, warm and direct.|Turns a week of work into a one-page update.|Writes clear notes from a call.|Reads widely, checks sources.|Compares changes across sites.|Reviews code and flags risks.|Writes release notes.|Cleans a sheet, finds trends.|Turns data into a chart.'.split(\r
      '|',\r
    )\r
  const status = (j) =>\r
    state[data[j]] ? ['Paused', 3] : j < 2 ? ['Working', 1] : ['Idle', 2]\r
  return (\r
    <div className="workspace-agent-skills">\r
      <style>{\`.workspace-agent-skills{\r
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
}[data-theme=light] .workspace-agent-skills{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'\r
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
                  className={(state.nav || 'Skills') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Skills' ? null : x)}\r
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
          <div className="bar">\r
            <b>Skills</b>\r
            {search('Search skills…')}\r
            <button className="primary" onClick={() => put('dialog', true)}>\r
              <Plus size={13} />\r
              New skill\r
            </button>\r
            {state.dialog && (\r
              <div className="pop">\r
                <form\r
                  className="box stack"\r
                  onSubmit={(e) => {\r
                    e.preventDefault()\r
                    if (state.name?.trim())\r
                      setState((s) => ({\r
                        ...s,\r
                        added: [...(s.added || []), s.name.trim()],\r
                        selected: data.length,\r
                        dialog: false,\r
                        name: '',\r
                        query: '',\r
                        tab: 0,\r
                      }))\r
                  }}\r
                >\r
                  <h2>New skill</h2>\r
                  <input\r
                    autoFocus\r
                    aria-label="Name"\r
                    placeholder="Name"\r
                    required\r
                    value={state.name || ''}\r
                    onChange={(e) => put('name', e.target.value)}\r
                  />\r
                  <div className="between">\r
                    <button type="button" onClick={() => put('dialog', false)}>\r
                      Cancel\r
                    </button>\r
                    <button className="primary">Create</button>\r
                  </div>\r
                </form>\r
              </div>\r
            )}\r
          </div>\r
          {tabs('All|Writing|Research|Engineering|Data|Documents')}\r
          <h3>Installed</h3>\r
          <div className="grid" style={{ '--unit': '150px' }}>\r
            {data.map((x, j) =>\r
              !matches(x) || (tab && j % 5 !== tab - 1) ? null : (\r
                <div className="box stack" key={j}>\r
                  <div className="row">\r
                    <button\r
                      className="item fill"\r
                      style={{ padding: 0 }}\r
                      onClick={() => put('selected', j)}\r
                    >\r
                      {mark(x, j)}\r
                      <b>{x}</b>\r
                    </button>\r
                    {toggle(x, j !== 2)}\r
                  </div>\r
                  <button\r
                    className="item"\r
                    style={{ padding: 0 }}\r
                    onClick={() => put('selected', j)}\r
                  >\r
                    <small>{roles[j] || 'Ready to configure'}</small>\r
                  </button>\r
                  <div className="between">\r
                    <small>{j % 2 ? 'Built-in' : 'Yours'}</small>\r
                    <small>{38 - j * 3} runs</small>\r
                  </div>\r
                </div>\r
              ),\r
            )}\r
          </div>\r
          <h3>Discover</h3>\r
          <div className="grid">\r
            {[\r
              'PDF forms',\r
              'Translate & localize',\r
              'Slide deck',\r
              'Invoice extraction',\r
              'Inventory analysis',\r
              'Move to tasks',\r
            ].map((x) => (\r
              <button\r
                className="item box"\r
                key={x}\r
                disabled={data.includes(x)}\r
                onClick={() => put('added', [...(state.added || []), x])}\r
              >\r
                {data.includes(x) ? <Check size={14} /> : <Plus size={14} />}{' '}\r
                {x}\r
              </button>\r
            ))}\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <div className="row">\r
            {mark(current, selected)}\r
            <b>{current}</b>\r
          </div>\r
          <p className="sub">{roles[selected]}</p>\r
          <h3>Runs · Last two weeks</h3>\r
          {bars(14, selected % 5)}\r
          <h3>When it steps in</h3>\r
          <textarea\r
            rows={4}\r
            aria-label="Instructions"\r
            value={state['text' + current] ?? roles[selected] ?? ''}\r
            onChange={(e) => put('text' + current, e.target.value)}\r
          />\r
          <h3>Recent runs</h3>\r
          <p>Weekly update</p>\r
          <p>Onboarding emails</p>\r
        </aside>\r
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
                Fieldwork ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Skills</button>\r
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
export default function AgentStepInspectorScreen() {\r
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
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Looked at 4 past posts|Read brand voice|Read 14 gift ideas|Planned the post|Wrote the post'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-step-inspector">\r
      <style>{\`.workspace-agent-step-inspector{\r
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
& .details{order:-1;width:20%}& .side{order:-2}}[data-theme=light] .workspace-agent-step-inspector{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
      <div\r
        className="frame"\r
        onKeyDown={(e) => {\r
          if (e.key === 'Escape')\r
            setState((s) => ({ ...s, dialog: null, notice: null, nav: null }))\r
        }}\r
      >\r
        <nav className={'side ' + ((state.compact ?? true) ? 'compact' : '')}>\r
          <button\r
            className="ghost"\r
            aria-label="Toggle sidebar"\r
            onClick={() => put('compact', !(state.compact ?? true))}\r
          >\r
            <PanelLeft size={14} />\r
            <span style={{ color: 'var(--ink)' }}>Acme ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research'\r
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
                    (state.nav || 'Step Inspector') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Step Inspector' ? null : x)}\r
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
          <div className="bar">\r
            <b>Weekly content posts</b>\r
            <button onClick={() => put('paused', !state.paused)}>\r
              {state.paused ? 'Resume' : 'Pause'} run\r
            </button>\r
          </div>\r
          <div className="center stack">\r
            {tabs(\r
              'Every Monday|Read ideas|Write post|Check post|Save to sheet',\r
            )}\r
            <h2>\r
              {\r
                ['Brewing at home', 'Meet the roaster', 'Holiday gift guide'][\r
                  state.post ?? 2\r
                ]\r
              }\r
            </h2>\r
            <h3>Input</h3>\r
            <p>\r
              Gift ideas for coffee lovers under $30 · list them all with prices\r
            </p>\r
            <h3>What the agent did</h3>\r
            <div className="between" style={{ paddingLeft: '39%' }}>\r
              {Array.from({ length: 6 }, (_, j) => (\r
                <small key={j}>{j * 10}s</small>\r
              ))}\r
            </div>\r
            {data.map((x, j) => (\r
              <div\r
                className={'row ' + (selected === j ? 'active' : '')}\r
                key={j}\r
              >\r
                <button\r
                  className="item fill"\r
                  style={{ paddingBlock: 8 }}\r
                  onClick={() => put('selected', j)}\r
                >\r
                  <span style={{ width: '38%', paddingLeft: (j % 3) * 5 }}>\r
                    {x}\r
                  </span>\r
                  <div\r
                    className="fill"\r
                    style={{\r
                      background:\r
                        'repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)',\r
                    }}\r
                  >\r
                    <div\r
                      style={{\r
                        marginLeft: (j * 75) / data.length + '%',\r
                        width: 5 + ((j * 7) % 18) + '%',\r
                        height: 13,\r
                        borderRadius: 3,\r
                        background: colors[j % 6] + '55',\r
                        borderLeft: '2px solid ' + colors[j % 6],\r
                      }}\r
                    />\r
                  </div>\r
                  <small>\r
                    {state.paused ? 'Paused' : ((j * 2) % 9) + 1 + 's'}\r
                  </small>\r
                </button>\r
              </div>\r
            ))}\r
            <h3>Output</h3>\r
            <p>\r
              {state.fixed\r
                ? 'Five small gifts for coffee lovers under $30.'\r
                : 'Still looking for a gift? Here are 14 ideas under $30 for the coffee lover in your life.'}\r
            </p>\r
            <div className="between">\r
              {state.fixed\r
                ? 'Within the caption limit'\r
                : 'Too long · maximum 2200 characters'}\r
              <button\r
                onClick={() =>\r
                  notify('The generated caption exceeded the size limit.')\r
                }\r
              >\r
                Ask why\r
              </button>\r
              <button onClick={() => put('fixed', true)}>Re-run</button>\r
            </div>\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <h3>Posts written</h3>\r
          {['Brewing at home', 'Meet the roaster', 'Holiday gift guide'].map(\r
            (x, j) => (\r
              <button\r
                key={x}\r
                className={'item ' + ((state.post ?? 2) === j ? 'active' : '')}\r
                onClick={() => put('post', j)}\r
              >\r
                {x}\r
              </button>\r
            ),\r
          )}\r
        </aside>\r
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
              <button onClick={() => setState({})}>\r
                Return to Step Inspector\r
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
`},Symbol.toStringTag,{value:"Module"}))),r("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import {\r
  Plus,\r
  Check,\r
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
  Circle,\r
} from 'lucide-react'\r
\r
export default function AgentTasksScreen() {\r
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
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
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
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-tasks">\r
      <style>{\`.workspace-agent-tasks{\r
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
}[data-theme=light] .workspace-agent-tasks{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'\r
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
                  className={(state.nav || 'Tasks') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Tasks' ? null : x)}\r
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
          <div className="bar">\r
            <b>Tasks</b>\r
            {tabs('Active|Done')}\r
            <span className="fill" />\r
            <button className="primary" onClick={() => put('dialog', true)}>\r
              <Plus size={13} />\r
              New task\r
            </button>\r
            {state.dialog && (\r
              <div className="pop">\r
                <form\r
                  className="box stack"\r
                  onSubmit={(e) => {\r
                    e.preventDefault()\r
                    if (state.name?.trim())\r
                      setState((s) => ({\r
                        ...s,\r
                        added: [...(s.added || []), s.name.trim()],\r
                        selected: data.length,\r
                        dialog: false,\r
                        name: '',\r
                        query: '',\r
                        tab: 0,\r
                      }))\r
                  }}\r
                >\r
                  <h2>New task</h2>\r
                  <input\r
                    autoFocus\r
                    aria-label="Name"\r
                    placeholder="Name"\r
                    required\r
                    value={state.name || ''}\r
                    onChange={(e) => put('name', e.target.value)}\r
                  />\r
                  <div className="between">\r
                    <button type="button" onClick={() => put('dialog', false)}>\r
                      Cancel\r
                    </button>\r
                    <button className="primary">Create</button>\r
                  </div>\r
                </form>\r
              </div>\r
            )}\r
          </div>\r
          <div className="stack">\r
            {data.map((x, j) =>\r
              tab && j % 3 === 2 ? null : (\r
                <React.Fragment key={j}>\r
                  {j % 3 === 0 && (\r
                    <div\r
                      className="soft"\r
                      style={{ padding: 7, borderRadius: 6 }}\r
                    >\r
                      {['Northwind', 'Platform', 'Studio'][j / 3] ||\r
                        'New tasks'}\r
                    </div>\r
                  )}\r
                  <button\r
                    className={'item ' + (selected === j ? 'active' : '')}\r
                    onClick={() => put('selected', j)}\r
                  >\r
                    <Circle size={13} color={colors[j % 4]} />\r
                    <span>{x}</span>\r
                    <span className="sub fill">\r
                      {\r
                        [\r
                          'Picking a queue',\r
                          'Choosing an empty state',\r
                          'Ready to send',\r
                          'Writing the draft',\r
                        ][j % 4]\r
                      }\r
                    </span>\r
                    {state[x]\r
                      ? pill(state[x], 2)\r
                      : j % 2 === 0 && pill('Needs you', 3)}\r
                    <small>{j + 1}h</small>\r
                  </button>\r
                </React.Fragment>\r
              ),\r
            )}\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <div className="row">\r
            {mark(current, selected)}\r
            <b>{current}</b>\r
          </div>\r
          <p className="sub">\r
            Process events in order, keep a copy for replay and handle bursts up\r
            to 20k a minute.\r
          </p>\r
          <h3>Needs you</h3>\r
          <p>Use a durable queue for the incoming events?</p>\r
          {state[current] ? (\r
            pill(state[current], 2)\r
          ) : (\r
            <div className="row">\r
              <button onClick={() => put(current, 'Rejected')}>Reject</button>\r
              <button\r
                className="primary"\r
                onClick={() => put(current, 'Approved')}\r
              >\r
                <Check size={13} />\r
                Approve\r
              </button>\r
            </div>\r
          )}\r
          <h3>Steps</h3>\r
          {[\r
            'Draft the exact schema',\r
            'Load test at 20k a minute',\r
            'Pick a queue',\r
            'Deploy to staging',\r
          ].map((x, i) => (\r
            <div className="row" key={x}>\r
              {i < 2 || state[current] === 'Approved' ? (\r
                <Check size={13} color="var(--blue)" />\r
              ) : (\r
                <Circle size={12} />\r
              )}{' '}\r
              {x}\r
            </div>\r
          ))}\r
          <h3>Artifacts</h3>\r
          <div className="row wrap">\r
            {pill('ingest-design.md')} {pill('load-test-results.csv', 2)}{' '}\r
            {pill('events.json', 3)}\r
          </div>\r
        </aside>\r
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
                Fieldwork ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Tasks</button>\r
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
  Plus,\r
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
  ArrowUp,\r
  Sparkles,\r
} from 'lucide-react'\r
\r
export default function AgentThreadScreen() {\r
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
  function pill(text, i = 0) {\r
    return (\r
      <span className="tag" style={{ color: colors[i % colors.length] }}>\r
        {text}\r
      </span>\r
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
  function send(hint = 'Ask anything…') {\r
    return (\r
      <>\r
        <div className="stack">\r
          {(state.messages || []).map((x, i) => (\r
            <div className="stack" key={i}>\r
              <div className="box soft" style={{ alignSelf: 'end' }}>\r
                {x}\r
              </div>\r
              <p>{answer(x)}</p>\r
            </div>\r
          ))}\r
        </div>\r
        <form\r
          className="box stack"\r
          style={{ marginTop: 'auto' }}\r
          onSubmit={(e) => {\r
            e.preventDefault()\r
            if (state.draft?.trim())\r
              setState((s) => ({\r
                ...s,\r
                draft: '',\r
                messages: [...(s.messages || []), s.draft.trim()],\r
              }))\r
          }}\r
        >\r
          <input\r
            style={{ background: 'transparent' }}\r
            aria-label="Message"\r
            placeholder={hint}\r
            value={state.draft || ''}\r
            onChange={(e) => put('draft', e.target.value)}\r
          />\r
          <div className="row">\r
            <button\r
              type="button"\r
              className="ghost"\r
              onClick={() => put('tools', !state.tools)}\r
            >\r
              <Plus size={14} />{' '}\r
              {state.tools ? 'Hide tools' : 'Request approval'}\r
            </button>\r
            <span className="fill" />\r
            {choose('Model', 'Auto|Sonnet|GPT')}\r
            <button type="submit" aria-label="Send message">\r
              <ArrowUp size={14} />\r
            </button>\r
          </div>\r
          {state.tools && (\r
            <div className="between">\r
              Web search {toggle('Web search', true)} Read files{' '}\r
              {toggle('Files')}\r
            </div>\r
          )}\r
        </form>\r
      </>\r
    )\r
  }\r
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const answer = (x) =>\r
    'I’ve added “' +\r
    x +\r
    '” to the working notes. You can review the updated brief here.'\r
  return (\r
    <div className="workspace-agent-thread">\r
      <style>{\`.workspace-agent-thread{\r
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
}[data-theme=light] .workspace-agent-thread{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'\r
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
                  className={(state.nav || 'Thread') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Thread' ? null : x)}\r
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
          <div\r
            className="stack"\r
            style={{\r
              margin: '0 auto',\r
              maxWidth: 650,\r
              minHeight: '100%',\r
              padding: '2%',\r
            }}\r
          >\r
            <div\r
              className="box soft"\r
              style={{ alignSelf: 'end', maxWidth: '80%' }}\r
            >\r
              Morning, Northwind wants the ingest pipeline, the client dashboard\r
              and the weekly update. Keep the API migration moving too.\r
            </div>\r
            <div className="row">\r
              <Sparkles size={15} color="var(--blue)" />\r
              <b>Assistant</b>\r
            </div>\r
            <p>\r
              I split it into four tasks and started them side by side. I’ll ask\r
              when a decision is needed.\r
            </p>\r
            {['Client dashboard', 'API migration'].map((x, j) => (\r
              <button\r
                key={x}\r
                className="item box"\r
                onClick={() => put(x, !state[x])}\r
              >\r
                {mark(x, j)}\r
                {x}\r
                <span className="fill" />\r
                {state[x] ? 'In progress · 3 steps complete' : 'Open'}\r
              </button>\r
            ))}\r
            <div\r
              className="box soft"\r
              style={{ alignSelf: 'end', maxWidth: '80%' }}\r
            >\r
              How did the ingest load test go?\r
            </div>\r
            <p>\r
              It passed at 20k events per minute. The p95 latency stayed under\r
              100 ms.\r
            </p>\r
            {pill('load-test-results.csv', 2)}\r
            {send()}\r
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
                Fieldwork ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Thread</button>\r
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
export default function AgentToolCallsScreen() {\r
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
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Ops agent|Web|Files|Notion|Stripe|Linear|Slack|Gmail'.split('|'),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-tool-calls">\r
      <style>{\`.workspace-agent-tool-calls{\r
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-tool-calls{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'\r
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
                    (state.nav || 'Tool Calls') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Tool Calls' ? null : x)}\r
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
        <section className="body dots stack">\r
          <div className="between">\r
            <b>Ops agent</b>\r
            <div className="row">\r
              <button\r
                aria-label="Zoom out"\r
                onClick={() =>\r
                  put('zoom', Math.max(65, (state.zoom || 100) - 10))\r
                }\r
              >\r
                −\r
              </button>\r
              <button\r
                aria-label="Zoom in"\r
                onClick={() =>\r
                  put('zoom', Math.min(120, (state.zoom || 100) + 10))\r
                }\r
              >\r
                +\r
              </button>\r
              <button\r
                className="primary"\r
                onClick={() => {\r
                  put('running', true)\r
                  put('done', false)\r
                  setTimeout(() => {\r
                    put('running', false)\r
                    put('done', true)\r
                  }, 1800)\r
                }}\r
                disabled={state.running}\r
              >\r
                {state.running ? 'Running…' : 'Run'}\r
              </button>\r
            </div>\r
          </div>\r
          <div\r
            style={{\r
              margin: 'auto',\r
              width: '95%',\r
              padding: '30px 0',\r
              transform: 'scale(' + (state.zoom || 100) / 100 + ')',\r
            }}\r
          >\r
            <button\r
              className="box stack"\r
              style={{ margin: '0 auto' }}\r
              onClick={() => put('selected', 0)}\r
            >\r
              <b>{data[0]}</b>\r
              {pill(\r
                state.running ? 'Running' : state.done ? 'Completed' : 'Ready',\r
                state.done ? 2 : 0,\r
              )}\r
            </button>\r
            <div\r
              style={{\r
                width: '50%',\r
                height: 27,\r
                borderRight: '1px solid var(--line)',\r
              }}\r
            />\r
            <div\r
              className="grid"\r
              style={{\r
                '--unit': '140px',\r
                borderTop: '1px solid var(--line)',\r
                paddingTop: 13,\r
              }}\r
            >\r
              {data.slice(1).map((x, j) => (\r
                <button\r
                  className="box stack"\r
                  key={j}\r
                  style={{\r
                    alignItems: 'start',\r
                    border:\r
                      '1px solid ' +\r
                      (selected === j + 1 ? 'var(--blue)' : 'var(--line)'),\r
                  }}\r
                  onClick={() => put('selected', j + 1)}\r
                >\r
                  <div className="row">\r
                    {mark(x, j)}\r
                    <b>{x}</b>\r
                  </div>\r
                  <small>\r
                    {state[x] ||\r
                      [\r
                        'Read source data',\r
                        'Check the input',\r
                        'Prepare a summary',\r
                        'Review results',\r
                      ][j % 4]}\r
                  </small>\r
                  {pill(\r
                    state.done\r
                      ? 'Done'\r
                      : state.running\r
                        ? 'Running'\r
                        : j === 0\r
                          ? 'Needs you'\r
                          : 'Queued',\r
                    state.done ? 2 : j === 0 ? 3 : 0,\r
                  )}\r
                </button>\r
              ))}\r
            </div>\r
          </div>\r
          <div className="box stack">\r
            <div className="between">\r
              <b>{current}</b>\r
              {pill(state.done ? 'Completed' : 'Trace', 2)}\r
            </div>\r
            <div className="row">\r
              <input\r
                className="fill"\r
                placeholder="Step instructions"\r
                value={state[current] || ''}\r
                onChange={(e) => put(current, e.target.value)}\r
              />\r
              <button onClick={() => put('fixed' + current, true)}>\r
                {state['fixed' + current] ? 'Approved' : 'Approve'}\r
              </button>\r
            </div>\r
            {data.slice(0, 5).map((x, j) => (\r
              <button\r
                className="item"\r
                style={{ padding: 3 }}\r
                key={x}\r
                onClick={() => put('selected', j)}\r
              >\r
                <span className="fill">{x}</span>\r
                <div className="fill">{meter(92 - j * 15, j)}</div>\r
                <small>{j + 1}s</small>\r
              </button>\r
            ))}\r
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
                Northwind ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Tool Calls</button>\r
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
`},Symbol.toStringTag,{value:"Module"}))),r("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function AgentUsageScreen() {\r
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
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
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
  function chart(n = 1, h = 165) {\r
    return (\r
      <svg\r
        width="100%"\r
        height={h}\r
        viewBox="0 0 600 180"\r
        preserveAspectRatio="none"\r
        role="img"\r
        aria-label="Weekly trend"\r
      >\r
        {[30, 75, 120, 165].map((y) => (\r
          <path\r
            key={y}\r
            d={'M0 ' + y + 'H600'}\r
            stroke="var(--line)"\r
            strokeWidth=".7"\r
          />\r
        ))}\r
        {Array.from({ length: n }, (_, i) => {\r
          let points = Array.from({ length: 13 }, (_, j) =>\r
            [\r
              j * 50,\r
              Math.min(\r
                170,\r
                Math.max(\r
                  8,\r
                  (n === 1 ? 148 : 46 + i * 27) -\r
                    j * (n === 1 ? 9 : 1.7) +\r
                    Math.sin(j * 0.84 + i * 2) * 12 +\r
                    Math.cos(j * 2.1) * 5 +\r
                    (state.tab || 0) * Math.cos(j) * 8,\r
                ),\r
              ),\r
            ].join(','),\r
          ).join(' ')\r
          return (\r
            <g key={i}>\r
              <polygon\r
                points={'0,180 ' + points + ' 600,180'}\r
                fill={colors[i]}\r
                opacity={n === 1 ? 0.08 : 0.025}\r
              />\r
              <polyline\r
                points={points}\r
                stroke={colors[i]}\r
                strokeWidth="1.55"\r
                fill="none"\r
              />\r
            </g>\r
          )\r
        })}\r
      </svg>\r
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
  const data = [\r
      ...'Northwind|Platform|Evals|Internal'.split('|'),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-usage">\r
      <style>{\`.workspace-agent-usage{\r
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
}[data-theme=light] .workspace-agent-usage{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Fieldwork ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings'\r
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
                  className={(state.nav || 'Usage') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Usage' ? null : x)}\r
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
          <div className="bar">\r
            <b>Usage · November</b>\r
          </div>\r
          <div className="stack center">\r
            <div className="box fill">\r
              <small>Spent in November</small>\r
              <h1>€270.88</h1>\r
              {chart(1, 150)}\r
              <div className="between">\r
                <small>Nov 1</small>\r
                <small>Today</small>\r
              </div>\r
              {stats('Tasks:158|Runs:1,248|Per task:€1.46|Tokens:46.3M')}\r
            </div>\r
            <div className="between">\r
              <h3>Where it went</h3>\r
              {tabs('Projects|Models')}\r
            </div>\r
            <div className="list">\r
              {(tab ? ['Sonnet', 'Opus', 'GPT-6', 'Gemini'] : data).map(\r
                (x, j) => (\r
                  <button\r
                    key={x}\r
                    className={'item ' + (state.selected === j ? 'active' : '')}\r
                    onClick={() => {\r
                      put('selected', j)\r
                    }}\r
                  >\r
                    {mark(x, j)}\r
                    <span className="fill">{x}</span>\r
                    <div className="fill">{meter(91 - j * 13, j)}</div>€\r
                    {[118.82, 82.18, 46.3, 23.6][j]}\r
                  </button>\r
                ),\r
              )}\r
            </div>\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <div className="row">\r
            {mark(current, selected)}\r
            <b>{current}</b>\r
          </div>\r
          <h1>€{[118.82, 82.18, 46.3, 23.6][selected]}</h1>\r
          {bars(27, 3)}\r
          <h3>What cost the most</h3>\r
          {[\r
            'Competitor scan',\r
            'Ingest pipeline',\r
            'Client dashboard',\r
            'Weekly update',\r
          ].map((x, j) => (\r
            <div key={x} className="between">\r
              {x}\r
              <b>€{31 - j * 6}.20</b>\r
            </div>\r
          ))}\r
        </aside>\r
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
                Fieldwork ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Usage</button>\r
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
`},Symbol.toStringTag,{value:"Module"}))),r("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function AgentWorkloadScreen() {\r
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
  function meter(value, i = 0) {\r
    return (\r
      <div className="rail">\r
        <span\r
          style={{ width: value + '%', background: colors[i % colors.length] }}\r
        />\r
      </div>\r
    )\r
  }\r
  function heat(n = 36) {\r
    return (\r
      <div\r
        className="grid"\r
        style={{ gridTemplateColumns: 'repeat(' + n + ',1fr)', gap: 3 }}\r
      >\r
        {Array.from({ length: n * 7 }, (_, i) => (\r
          <div\r
            key={i}\r
            title={'Activity · ' + ((i * 73) % 95) + '%'}\r
            style={{\r
              aspectRatio: '1.08',\r
              borderRadius: 2,\r
              background: '#1396fe',\r
              opacity:\r
                0.12 +\r
                Math.abs(Math.cos(i * 22.2) * Math.sin(((i % n) * 3) / n)) *\r
                  0.87,\r
            }}\r
          />\r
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
  const data = [\r
      ...'Support agent|Research agent|Code reviewer|Triage agent|Billing agent|Report writer'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-workload">\r
      <style>{\`.workspace-agent-workload{\r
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
}[data-theme=light] .workspace-agent-workload{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
            <span style={{ color: 'var(--ink)' }}>Northwind ⌄</span>\r
          </button>\r
          <input\r
            type="search"\r
            aria-label="Search navigation"\r
            placeholder="Search…"\r
            value={state.navSearch || ''}\r
            onChange={(e) => put('navSearch', e.target.value)}\r
          />\r
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'\r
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
                    (state.nav || 'Workload') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Workload' ? null : x)}\r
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
          <div className="bar">\r
            <b>Workload</b>\r
          </div>\r
          <div className="stack center">\r
            {stats('Runs:1,935:+12%|Busiest hour:12:00|Longest wait:4m 04s')}\r
            <h3>Activity</h3>\r
            <div className="box">\r
              {heat(48)}\r
              <div className="between">00:00　06:00　12:00　18:00</div>\r
            </div>\r
            <div className="between">\r
              <h3>Agents</h3>\r
            </div>\r
            <div className="list">\r
              {data.map((x, j) => (\r
                <button\r
                  key={x}\r
                  className={'item ' + (state.selected === j ? 'active' : '')}\r
                  onClick={() => {\r
                    put('selected', j)\r
                    notify(x + ' · ' + (80 - j * 9) + ' runs in this period')\r
                  }}\r
                >\r
                  {mark(x, j)}\r
                  <span className="fill">{x}</span>\r
                  <div className="fill">{meter(91 - j * 13, j)}</div>\r
                  {81 - j * 13}% · {780 - j * 117} runs\r
                </button>\r
              ))}\r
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
                Northwind ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Workload</button>\r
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
