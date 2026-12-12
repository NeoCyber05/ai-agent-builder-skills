System.register([],(function(r,e){"use strict";return{execute:(function(){r("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function AgentChatProgressScreen() {\r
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
    <div className="workspace-agent-chat-progress">\r
      <style>{\`.workspace-agent-chat-progress{\r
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
}[data-theme=light] .workspace-agent-chat-progress{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'New chat' ? null : x)}\r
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
              Can you automate the follow-up after our sales calls? The notes\r
              are in Notion, the team list is in Drive.\r
            </div>\r
            <div className="row">\r
              <Sparkles size={15} color="var(--blue)" />\r
              <b>Assistant</b>\r
            </div>\r
            <p>\r
              I read your last twelve call notes. The notes are in a Notion\r
              database and every owner has a matching entry in Drive.\r
            </p>\r
            <div className="box">↗ drive.read_file　Team Directory</div>\r
            <b>What happens after each call</b>\r
            <p>\r
              ① Read each call note\r
              <br />② Match the owner to a team email\r
              <br />③ Send a follow-up with the next steps\r
            </p>\r
            <div\r
              className="box soft"\r
              style={{ alignSelf: 'end', maxWidth: '80%' }}\r
            >\r
              How do you match the names?\r
            </div>\r
            <p>I matched the person field against the directory by email.</p>\r
            {send()}\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <b>Progress</b>\r
          <p>3 steps</p>\r
          {[\r
            'Draft team email',\r
            'Find owners in Drive',\r
            'Prepare follow-up',\r
          ].map((x) => (\r
            <div className="between" key={x}>\r
              {x}\r
              {toggle(x, true)}\r
            </div>\r
          ))}\r
          <h3>Outputs</h3>\r
          {[\r
            'Northwind follow-up',\r
            'Team Directory',\r
            'Offer template',\r
            'call-notes.md',\r
          ].map((x) => (\r
            <button\r
              className="item"\r
              key={x}\r
              onClick={() => notify(x + ' · Ready for review')}\r
            >\r
              {x}\r
            </button>\r
          ))}\r
          <h3>Used in this session</h3>\r
          <small>\r
            Uploads · 1<br />\r
            Connected apps · 3<br />\r
            Web search · 2 pages\r
          </small>\r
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
              <button onClick={() => setState({})}>Return to New chat</button>\r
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
export default function AgentRunScreen() {\r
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
      ...'Pull Q3 revenue and churn|Read last quarter’s board memo|Update the memo draft|Send the draft to Maya|Book a review'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-agent-run">\r
      <style>{\`.workspace-agent-run{\r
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
}[data-theme=light] .workspace-agent-run{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                  className={(state.nav || 'Run') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Run' ? null : x)}\r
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
        <section className="body stack">\r
          <h1>Prepare the Q3 board update</h1>\r
          {meter((selected + 1) * 20)}\r
          {stats('Steps:5|Tool calls:8|Time:04m|Cost:$0.14')}\r
          <div className="box stack">\r
            <h3>Plan</h3>\r
            {data.map((x, j) => (\r
              <button\r
                className="item"\r
                key={x}\r
                onClick={() => put('selected', j)}\r
              >\r
                {j <= selected ? <Check size={14} /> : <Circle size={14} />}\r
                {x}\r
              </button>\r
            ))}\r
          </div>\r
          <h3>Activity</h3>\r
          <p>{current}</p>\r
          <small>Read Q3 numbers from Stripe and Drive</small>\r
        </section>\r
        <aside className="details stack">\r
          {' '}\r
          <b>Draft</b>\r
          <p>\r
            Revenue grew 16% this quarter. Churn improved to 2.1%, led by gains\r
            in enterprise accounts.\r
          </p>\r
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
          <h3>Files</h3>\r
          <p>board-memo.md</p>\r
          <p>q3-revenue.csv</p>\r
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
              <button onClick={() => setState({})}>Return to Run</button>\r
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
export default function AiChatConnectionScreen() {\r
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
    <div className="workspace-ai-chat-connection">\r
      <style>{\`.workspace-ai-chat-connection{\r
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
& .details{width:67%;background:var(--page);padding:4cqw}& .body{background:var(--tile)}}[data-theme=light] .workspace-ai-chat-connection{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'New chat' ? null : x)}\r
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
              Write post fails with a 401 since Monday. Can you fix the OpenAI\r
              connection?\r
            </div>\r
            <div className="row">\r
              <Sparkles size={15} color="var(--blue)" />\r
              <b>Assistant</b>\r
            </div>\r
            <p>\r
              The organization ID and API key belong to different workspaces. I\r
              can test the matching organization before saving.\r
            </p>\r
            {send()}\r
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <b>OpenAI</b>\r
          <h3>Settings</h3>\r
          <div className="box stack">\r
            <small>API key · sk-demo••••••••</small>\r
            <label>\r
              Organization{' '}\r
              <input\r
                value={state.org ?? 'org_old'}\r
                onChange={(e) => {\r
                  put('org', e.target.value)\r
                  put('tested', false)\r
                }}\r
              />\r
            </label>\r
            <small>Base URL · api.openai.com</small>\r
          </div>\r
          <h3>Checks</h3>\r
          {[\r
            'Reached server',\r
            'API key active',\r
            'Key and organization match',\r
            'Model answers',\r
            'Usage left',\r
          ].map((x, j) => (\r
            <div className="item" key={x}>\r
              {pill(\r
                j === 2 && !state.tested ? '!' : '✓',\r
                j === 2 && !state.tested ? 3 : 2,\r
              )}\r
              {x}\r
            </div>\r
          ))}\r
          <button\r
            onClick={() => {\r
              put('org', 'org_northwind')\r
              put('tested', true)\r
            }}\r
          >\r
            Repair and test\r
          </button>\r
          <button\r
            disabled={!state.tested}\r
            onClick={() => notify('Connection saved locally')}\r
          >\r
            Save connection\r
          </button>\r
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
              <button onClick={() => setState({})}>Return to New chat</button>\r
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
export default function AiChatRevenueScreen() {\r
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
    <div className="workspace-ai-chat-revenue">\r
      <style>{\`.workspace-ai-chat-revenue{\r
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
}[data-theme=light] .workspace-ai-chat-revenue{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'New chat' ? null : x)}\r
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
              How did revenue develop last quarter?\r
            </div>\r
            <div className="row">\r
              <Sparkles size={15} color="var(--blue)" />\r
              <b>Assistant</b>\r
            </div>\r
            <p>\r
              Q3 closed at $1.24M, up 16% year over year. Growth was steady\r
              through August and jumped in September.\r
            </p>\r
            {stats('Revenue:$1.24M:+16%|New MRR:$86K:+9.4%|Churn:2.1%:-0.6%')}\r
            <div className="box">\r
              <small>\r
                {['Weekly revenue', 'Revenue by region', 'Q4 forecast'][tab]}\r
              </small>\r
              {chart([2, 4, 1][tab])}\r
              <div className="between">\r
                W27 <small>W32</small> W39\r
              </div>\r
            </div>\r
            {tabs('This year|Split by region|Forecast Q4')}\r
            <p>\r
              {\r
                [\r
                  'September brought the strongest growth.',\r
                  'North America leads, followed by Europe.',\r
                  'At this pace Q4 could reach $1.38M.',\r
                ][tab]\r
              }\r
            </p>\r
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
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to New chat</button>\r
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
export default function AiChatSpendScreen() {\r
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
  const levers = ['Cache prompts', 'Route short tasks', 'Limit replies']\r
  return (\r
    <div className="workspace-ai-chat-spend">\r
      <style>{\`.workspace-ai-chat-spend{\r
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
}[data-theme=light] .workspace-ai-chat-spend{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'New chat' ? null : x)}\r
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
            <div className="row">\r
              <Sparkles size={15} color="var(--blue)" />\r
              <b>Assistant</b>\r
            </div>\r
            <p>\r
              You spent $48.2K on AI this month, up 22% from October. Opus\r
              accounts for more than half.\r
            </p>\r
            {stats(\r
              'Spend this month:$48.2K:-22%|Cost per user:$3.10:-6%|Runs:18.4K:+3.5%',\r
            )}\r
            <div className="box">\r
              <b>November</b>\r
              {tab === 1 ? (\r
                chart(2)\r
              ) : (\r
                <div className="row" style={{ alignItems: 'end', height: 160 }}>\r
                  {['Anthropic', 'OpenAI', 'Google'].map((x, j) => (\r
                    <button\r
                      className="ghost fill stack"\r
                      key={x}\r
                      onClick={() => notify(x + ' · ' + [71, 21, 8][j] + '%')}\r
                    >\r
                      <div\r
                        style={{\r
                          height: [103, 30, 11][j],\r
                          background: colors[[3, 2, 0][j]],\r
                          width: 58,\r
                        }}\r
                      />\r
                      {x}\r
                    </button>\r
                  ))}\r
                </div>\r
              )}\r
            </div>\r
            {tabs('By provider|Show trend|Where can we save?')}\r
            {tab === 2 && (\r
              <div className="box stack">\r
                {levers.map((x) => (\r
                  <label className="between" key={x}>\r
                    {x}\r
                    <input\r
                      type="range"\r
                      max="10"\r
                      value={state[x] || 0}\r
                      onChange={(e) => put(x, +e.target.value)}\r
                    />\r
                  </label>\r
                ))}\r
                <h2>\r
                  Forecast · USD{' '}\r
                  {(\r
                    48200 *\r
                    (1 -\r
                      levers.reduce((sum, x) => sum + (state[x] || 0), 0) / 100)\r
                  ).toFixed(0)}\r
                </h2>\r
              </div>\r
            )}\r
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
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to New chat</button>\r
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
} from 'lucide-react'\r
\r
export default function AiChatWorkflowScreen() {\r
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
  const data = [\r
      ...'Read content ideas|Write post|Check post|Ask for a brief'.split('|'),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  const answer = (x) =>\r
    'I’ve added “' +\r
    x +\r
    '” to the working notes. You can review the updated brief here.'\r
  return (\r
    <div className="workspace-ai-chat-workflow">\r
      <style>{\`.workspace-ai-chat-workflow{\r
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-ai-chat-workflow{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'Workflow Builder') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() =>\r
                    put('nav', x === 'Workflow Builder' ? null : x)\r
                  }\r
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
            <b>Weekly content posts</b>\r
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
          </div>\r
        </section>\r
        <aside className="details stack">\r
          <b>Assistant</b>\r
          <div\r
            className="box soft"\r
            style={{ alignSelf: 'end', maxWidth: '80%' }}\r
          >\r
            Every Monday, turn my content ideas into Instagram posts.\r
          </div>\r
          <p>\r
            I will read the ideas sheet each Monday, draft a caption, check the\r
            post and ask you for any missing details.\r
          </p>\r
          {send()}\r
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
                Return to Workflow Builder\r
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
`},Symbol.toStringTag,{value:"Module"}))),r("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function AssistantHomeScreen() {\r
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
    <div className="workspace-assistant-home">\r
      <style>{\`.workspace-assistant-home{\r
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
}[data-theme=light] .workspace-assistant-home{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'New chat' ? null : x)}\r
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
            className="center stack"\r
            style={{ justifyContent: 'center', minHeight: '90%' }}\r
          >\r
            <h1 style={{ textAlign: 'center', marginBottom: 14 }}>\r
              Good afternoon! What's next on your list?\r
            </h1>\r
            <div className="stack">{send('Help me brainstorm ideas for…')}</div>\r
            <div className="between">\r
              <small>Work in a folder</small>\r
              <button onClick={() => put('apps', !state.apps)}>\r
                Connect apps\r
              </button>\r
            </div>\r
            {state.apps &&\r
              ['Drive', 'Notion', 'Slack'].map((x) => (\r
                <div className="between" key={x}>\r
                  {x}\r
                  {toggle(x)}\r
                </div>\r
              ))}\r
            <div className="row wrap" style={{ justifyContent: 'center' }}>\r
              {[\r
                'Company knowledge',\r
                'Create document',\r
                'Create presentation',\r
                'Create table',\r
                'Generate image',\r
                'Deep research',\r
                'Visualize data',\r
              ].map((x) => (\r
                <button\r
                  className="ghost"\r
                  key={x}\r
                  onClick={() => put('draft', x + ' ')}\r
                >\r
                  <Sparkles size={13} />\r
                  {x}\r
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
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to New chat</button>\r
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
} from 'lucide-react'\r
\r
export default function AssistantOverviewScreen() {\r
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
    <div className="workspace-assistant-overview">\r
      <style>{\`.workspace-assistant-overview{\r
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
}[data-theme=light] .workspace-assistant-overview{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'New chat') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'New chat' ? null : x)}\r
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
            className="center stack"\r
            style={{ justifyContent: 'center', minHeight: '90%' }}\r
          >\r
            <h1 style={{ textAlign: 'center', marginBottom: 14 }}>\r
              ✦　Assistant\r
            </h1>\r
            <div className="stack">{send('Help me brainstorm ideas for…')}</div>\r
            <div className="between">\r
              <small>Work in a folder</small>\r
              <button onClick={() => put('apps', !state.apps)}>\r
                Connect apps\r
              </button>\r
            </div>\r
            {state.apps &&\r
              ['Drive', 'Notion', 'Slack'].map((x) => (\r
                <div className="between" key={x}>\r
                  {x}\r
                  {toggle(x)}\r
                </div>\r
              ))}\r
            <div className="grid">\r
              <div className="box stack">\r
                <b>Activity</b>\r
                {heat()}\r
                <small>87 chats · 214 files · 38 automations</small>\r
              </div>\r
              <div className="box stack">\r
                <b>Recent chats</b>\r
                {[\r
                  'Q3 launch messaging',\r
                  'Ad hooks for linen overshirt',\r
                  'Summer campaign',\r
                ].map((x) => (\r
                  <button\r
                    className="ghost"\r
                    key={x}\r
                    onClick={() => put('draft', x)}\r
                  >\r
                    {x}\r
                  </button>\r
                ))}\r
              </div>\r
            </div>\r
            {stats('Usage:1,284|Files made:18|Chats:36:+12')}\r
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
              <button onClick={() => setState({})}>Return to New chat</button>\r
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
