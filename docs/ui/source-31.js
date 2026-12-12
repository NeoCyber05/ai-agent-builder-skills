System.register([],(function(e,r){"use strict";return{execute:(function(){e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
  FileText,\r
} from 'lucide-react'\r
\r
export default function FilesScreen() {\r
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
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Brand assets|Hiring|Q3 Campaign|Research'.split('|'),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  return (\r
    <div className="workspace-files">\r
      <style>{\`.workspace-files{\r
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
}[data-theme=light] .workspace-files{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'Folders') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Folders' ? null : x)}\r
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
          <h1>Files</h1>\r
          <p className="sub">\r
            Manage files saved in folders and recently used in chats.\r
          </p>\r
          <h3>FOLDERS</h3>\r
          <div className="bar">\r
            {tabs('All|Shared|Private')}\r
            <button className="primary" onClick={() => put('dialog', true)}>\r
              <Plus size={13} />\r
              Create folder\r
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
                  <h2>Create folder</h2>\r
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
          <div className="grid">\r
            {data.map(\r
              (x, i) =>\r
                (!tab || i % 2 === tab - 1) && (\r
                  <button\r
                    key={i}\r
                    onClick={() => put('folder', state.folder === x ? null : x)}\r
                  >\r
                    <Folder color="#36bcff" fill="#36bcff" />\r
                    {x}\r
                  </button>\r
                ),\r
            )}\r
          </div>\r
          <h3>{state.folder || 'FILE TEMPLATES'}</h3>\r
          {search('Search files')}\r
          {(() => {\r
            const data = [\r
              'Brand-Guidelines',\r
              'Campaign-Budget',\r
              'Design-Deck',\r
              'Weekly-Report',\r
            ].filter(\r
              (_, i) => !state.folder || i % 2 === state.folder.length % 2,\r
            )\r
            const current = data[selected]\r
            return (\r
              <>\r
                <div className="grid">\r
                  {data.map(\r
                    (x, i) =>\r
                      matches(x) && (\r
                        <button\r
                          className="ghost"\r
                          style={{ display: 'block', textAlign: 'left' }}\r
                          key={i}\r
                          onClick={() => {\r
                            put('selected', i)\r
                            put('viewing', true)\r
                          }}\r
                        >\r
                          <div\r
                            className="box stack"\r
                            style={{\r
                              alignItems: 'center',\r
                              padding: 26,\r
                              marginBottom: 8,\r
                            }}\r
                          >\r
                            <FileText size={36} />\r
                            {pill(\r
                              ['DOC', 'PDF', 'XLS'][i % 3],\r
                              i % 3 === 1 ? 4 : i % 3,\r
                            )}\r
                          </div>\r
                          <b>{x}</b>\r
                          <small>Updated {i + 1} hours ago</small>\r
                        </button>\r
                      ),\r
                  )}\r
                </div>\r
                {state.viewing && (\r
                  <div className="pop">\r
                    <div className="box stack">\r
                      <h2>{current}</h2>\r
                      <textarea\r
                        placeholder="Add notes"\r
                        value={state['note' + selected] || ''}\r
                        onChange={(e) => put('note' + selected, e.target.value)}\r
                      />\r
                      <button onClick={() => put('viewing', false)}>\r
                        Done\r
                      </button>\r
                    </div>\r
                  </div>\r
                )}\r
              </>\r
            )\r
          })()}\r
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
              <button onClick={() => setState({})}>Return to Folders</button>\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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

const appIcons = {
  Notion:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
  Linear:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
  Figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
  HubSpot:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E',
  Slack:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  GitHub:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23161614%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22%2F%3E%3C%2Fsvg%3E',
  'Google Drive':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20238%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGjzk6ueva%22%20x1%3D%2286.924%25%22%20x2%3D%227.63%25%22%20y1%3D%2294.294%25%22%20y2%3D%2245.952%25%22%3E%3Cstop%20offset%3D%229%25%22%20stop-color%3D%22%23ffe921%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fec700%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGb0f7AcFJ%22%20x1%3D%2299.538%25%22%20x2%3D%2223.437%25%22%20y1%3D%2293.901%25%22%20y2%3D%2254.033%25%22%3E%3Cstop%20offset%3D%2215%25%22%20stop-color%3D%22%23a9a8ff%22%2F%3E%3Cstop%20offset%3D%2233%25%22%20stop-color%3D%22%236d97ff%22%2F%3E%3Cstop%20offset%3D%2248%25%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGxMwz6dYk%22%20x1%3D%2287.128%25%22%20x2%3D%22-.639%25%22%20y1%3D%2251.518%25%22%20y2%3D%2293.078%25%22%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%230ebc5f%22%2F%3E%3Cstop%20offset%3D%2285%25%22%20stop-color%3D%22%2378c9ff%22%2F%3E%3C%2FlinearGradient%3E%3Cpath%20id%3D%22SVGAiIt3btS%22%20d%3D%22M77.303%2029.27c22.531-39.026%2078.863-39.027%20101.394%200l69.373%20120.158c22.531%2039.027-5.633%2087.81-50.698%2087.81H58.628c-45.065%200-73.23-48.783-50.698-87.81z%22%2F%3E%3C%2Fdefs%3E%3Cmask%20id%3D%22SVG6FLXsceq%22%20fill%3D%22%23fff%22%3E%3Cuse%20href%3D%22%23SVGAiIt3btS%22%2F%3E%3C%2Fmask%3E%3Cg%20mask%3D%22url(%23SVG6FLXsceq)%22%3E%3Cpath%20fill%3D%22url(%23SVGjzk6ueva)%22%20d%3D%22M341.719%20295.937H200.166l-29.293-50.735l70.777-122.589z%22%20transform%3D%22translate(-42.87%20-58.67)%22%2F%3E%3Cpath%20fill%3D%22url(%23SVGb0f7AcFJ)%22%20d%3D%22m0%20295.916l100.069-173.325v.003l-29.282%2050.723h58.57l70.783%20122.596l-200.138.001z%22%20transform%3D%22translate(-42.87%20-58.67)%22%2F%3E%3Cpath%20fill%3D%22url(%23SVGxMwz6dYk)%22%20d%3D%22m170.881%200l70.781%20122.6l-29.286%2050.726H70.812z%22%20transform%3D%22translate(-42.87%20-58.67)%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E',
  'Google Calendar':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20275%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGAUTqNcwQ%22%20x1%3D%2283%22%20x2%3D%2283%22%20y1%3D%2276%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%234fa0ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVGMJemac7b%22%20x1%3D%2289.06%22%20x2%3D%2289.06%22%20y1%3D%2221.75%22%20y2%3D%2296.39%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%23a9a8ff%22%2F%3E%3Cstop%20offset%3D%22.8%22%20stop-color%3D%22%233c90ff%22%2F%3E%3C%2FlinearGradient%3E%3Cfilter%20id%3D%22SVGGQyK4bRj%22%20width%3D%22152%22%20height%3D%22112%22%20x%3D%2220%22%20y%3D%22-4%22%20color-interpolation-filters%3D%22sRGB%22%20filterUnits%3D%22userSpaceOnUse%22%3E%3CfeFlood%20flood-opacity%3D%220%22%20result%3D%22BackgroundImageFix%22%2F%3E%3CfeBlend%20in%3D%22SourceGraphic%22%20in2%3D%22BackgroundImageFix%22%20result%3D%22shape%22%2F%3E%3CfeGaussianBlur%20result%3D%22effect1_foregroundBlur_37330_7673%22%20stdDeviation%3D%226%22%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Cmask%20id%3D%22SVGcTVVObIw%22%20width%3D%22154%22%20height%3D%22152%22%20x%3D%2219%22%20y%3D%2220%22%20maskUnits%3D%22userSpaceOnUse%22%20style%3D%22mask-type%3Aalpha%22%3E%3Cpath%20fill%3D%22%233c90ff%22%20d%3D%22M19.867%2049.392C17.818%2033.82%2029.94%2020%2045.645%2020h100.71c15.706%200%2027.827%2013.82%2025.778%2029.392L166%2096l6.133%2046.608C174.182%20158.18%20162.061%20172%20146.355%20172H45.645c-15.706%200-27.827-13.82-25.778-29.392L26%2096z%22%2F%3E%3C%2Fmask%3E%3Cmask%20id%3D%22SVGBwV4Xb4k%22%20width%3D%22154%22%20height%3D%22152%22%20x%3D%2219%22%20y%3D%2220%22%20maskUnits%3D%22userSpaceOnUse%22%20style%3D%22mask-type%3Aalpha%22%3E%3Cpath%20fill%3D%22%233186ff%22%20d%3D%22M19.867%2049.392C17.818%2033.82%2029.94%2020%2045.645%2020h100.71c15.706%200%2027.827%2013.82%2025.778%2029.392L166%2096l6.133%2046.608C174.182%20158.18%20162.061%20172%20146.355%20172H45.645c-15.706%200-27.827-13.82-25.778-29.392L26%2096z%22%2F%3E%3C%2Fmask%3E%3Cpath%20fill%3D%22%23bbe2ff%22%20d%3D%22M20.824%2048.078c0-26.641%2021.596-48.239%2048.238-48.239h117.917c26.641%200%2048.238%2021.598%2048.238%2048.239v50.918c0%2026.641-21.597%2048.239-48.238%2048.239H69.062c-26.642%200-48.238-21.598-48.238-48.239z%22%2F%3E%3Cpath%20fill%3D%22%233c90ff%22%20d%3D%22M.502%2069.169c-3.432-26.082%2016.871-49.23%2043.177-49.23h168.683c26.306%200%2046.609%2023.148%2043.178%2049.23l-10.273%2078.066l10.273%2078.066c3.431%2026.082-16.872%2049.23-43.178%2049.23H43.679c-26.307%200-46.609-23.148-43.177-49.23l10.272-78.066z%22%2F%3E%3Cg%20mask%3D%22url(%23SVGcTVVObIw)%22%20transform%3D%22translate(-32.775%20-13.56)scale(1.67495)%22%3E%3Cpath%20fill%3D%22url(%23SVGAUTqNcwQ)%22%20d%3D%22M0%200h166v76H0z%22%20transform%3D%22matrix(1%200%200%20-1%2013%20172)%22%2F%3E%3C%2Fg%3E%3Cg%20mask%3D%22url(%23SVGBwV4Xb4k)%22%20transform%3D%22translate(-32.775%20-13.56)scale(1.67495)%22%3E%3Cpath%20fill%3D%22url(%23SVGMJemac7b)%22%20d%3D%22M32%2027.2C32%2016.596%2040.596%208%2051.2%208h89.6c10.604%200%2019.2%208.596%2019.2%2019.2V96H32z%22%20filter%3D%22url(%23SVGGQyK4bRj)%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M93.438%20209.77q-10.521%200-18.051-3.421q-7.528-3.422-12.746-9.153q-5.133-5.82-7.273-11.379q-2.137-5.558-1.711-6.758a3.47%203.47%200%200%201%201.711-1.882l9.497-3.765q1.196-.598%202.395-.17q1.196.34%202.822%203.935q1.714%203.592%204.79%207.613a24%2024%200%200%200%207.529%206.245q4.368%202.226%2010.779%202.225q10.351%200%2016.426-5.99q6.16-5.986%206.16-15.226q0-10.01-6.503-15.4q-6.5-5.476-17.195-5.476h-8.981a3.17%203.17%200%200%201-2.225-.853q-.853-.94-.855-2.139v-9.153q0-1.284.854-2.14a3.06%203.06%200%200%201%202.226-.94h7.783q9.583%200%2015.4-5.22q5.817-5.218%205.816-13.517q.002-8.21-5.218-13.258t-14.371-5.049q-5.135.001-8.898%201.712a19.3%2019.3%200%200%200-6.502%204.791a38.3%2038.3%200%200%200-4.705%206.33q-1.964%203.252-3.165%203.593q-1.195.256-2.31-.426l-8.983-4.364q-1.11-.599-1.454-1.882q-.342-1.284%202.055-5.989q2.48-4.788%207.526-9.752a35.2%2035.2%200%200%201%2011.807-7.7q6.758-2.74%2015.741-2.738q16.681.001%2026.434%208.81q9.752%208.73%209.753%2023.099q0%209.926-4.79%2017.196q-4.706%207.27-13.347%2010.268v.341q10.438%203.08%2016.425%2011.291c4.05%205.421%206.075%2011.891%206.074%2019.419q0%2016.17-11.293%2026.522q-11.29%2010.35-29.429%2010.35zm85.841-1.967q-1.452%200-2.567-1.112a3.78%203.78%200%200%201-1.026-2.652v-95.131l-19.249%2013.859q-1.026.77-2.396.514a3.3%203.3%200%200%201-2.052-1.283l-5.561-7.871a3.32%203.32%200%200%201-.6-2.397q.258-1.365%201.369-2.136l34.133-24.382q.43-.343.942-.514q.515-.256%201.197-.256h7.188q1.455.001%202.31%201.027q.941.94.941%202.396v116.174q0%201.542-1.112%202.652a3.35%203.35%200%200%201-2.568%201.112z%22%2F%3E%3C%2Fsvg%3E',
  'Google Analytics':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20284%22%3E%3Cpath%20fill%3D%22%23f9ab00%22%20d%3D%22M256.003%20247.933a35.224%2035.224%200%200%201-39.376%2035.161c-18.044-2.67-31.266-18.371-30.826-36.606V36.845C185.365%2018.591%20198.62%202.881%20216.687.24a35.22%2035.22%200%200%201%2039.316%2035.16z%22%2F%3E%3Cpath%20fill%3D%22%23e37400%22%20d%3D%22M35.101%20213.193c19.386%200%2035.101%2015.716%2035.101%2035.101c0%2019.386-15.715%2035.101-35.101%2035.101S0%20267.68%200%20248.295s15.715-35.102%2035.101-35.102m92.358-106.387c-19.477%201.068-34.59%2017.406-34.137%2036.908v94.285c0%2025.588%2011.259%2041.122%2027.755%2044.433a35.16%2035.16%200%200%200%2042.146-34.56V142.089a35.22%2035.22%200%200%200-35.764-35.282%22%2F%3E%3C%2Fsvg%3E',
  Zoom: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGElB4fdaE%22%20x1%3D%2223.666%25%22%20x2%3D%2276.334%25%22%20y1%3D%2295.612%25%22%20y2%3D%224.388%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230845bf%22%2F%3E%3Cstop%20offset%3D%2219.11%25%22%20stop-color%3D%22%230950de%22%2F%3E%3Cstop%20offset%3D%2238.23%25%22%20stop-color%3D%22%230b59f6%22%2F%3E%3Cstop%20offset%3D%2250%25%22%20stop-color%3D%22%230b5cff%22%2F%3E%3Cstop%20offset%3D%2267.32%25%22%20stop-color%3D%22%230e5efe%22%2F%3E%3Cstop%20offset%3D%2277.74%25%22%20stop-color%3D%22%231665fc%22%2F%3E%3Cstop%20offset%3D%2286.33%25%22%20stop-color%3D%22%23246ff9%22%2F%3E%3Cstop%20offset%3D%2293.88%25%22%20stop-color%3D%22%23387ff4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%234f90ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGElB4fdaE)%22%20d%3D%22M256%20128c0%2013.568-1.024%2027.136-3.328%2040.192c-6.912%2043.264-41.216%2077.568-84.48%2084.48C155.136%20254.976%20141.568%20256%20128%20256s-27.136-1.024-40.192-3.328c-43.264-6.912-77.568-41.216-84.48-84.48C1.024%20155.136%200%20141.568%200%20128s1.024-27.136%203.328-40.192c6.912-43.264%2041.216-77.568%2084.48-84.48C100.864%201.024%20114.432%200%20128%200s27.136%201.024%2040.192%203.328c43.264%206.912%2077.568%2041.216%2084.48%2084.48C254.976%20100.864%20256%20114.432%20256%20128%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M204.032%20207.872H75.008c-8.448%200-16.64-4.608-20.48-12.032c-4.608-8.704-2.816-19.2%204.096-26.112l89.856-89.856H83.968c-17.664%200-32-14.336-32-32h118.784c8.448%200%2016.64%204.608%2020.48%2012.032c4.608%208.704%202.816%2019.2-4.096%2026.112l-89.6%2090.112h74.496c17.664%200%2032%2014.08%2032%2031.744%22%2F%3E%3C%2Fsvg%3E',
  Discord:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20199%22%3E%3Cpath%20fill%3D%22%235865f2%22%20d%3D%22M216.856%2016.597A208.5%20208.5%200%200%200%20164.042%200c-2.275%204.113-4.933%209.645-6.766%2014.046q-29.538-4.442-58.533%200c-1.832-4.4-4.55-9.933-6.846-14.046a207.8%20207.8%200%200%200-52.855%2016.638C5.618%2067.147-3.443%20116.4%201.087%20164.956c22.169%2016.555%2043.653%2026.612%2064.775%2033.193A161%20161%200%200%200%2079.735%20175.3a136.4%20136.4%200%200%201-21.846-10.632a109%20109%200%200%200%205.356-4.237c42.122%2019.702%2087.89%2019.702%20129.51%200a132%20132%200%200%200%205.355%204.237a136%20136%200%200%201-21.886%2010.653c4.006%208.02%208.638%2015.67%2013.873%2022.848c21.142-6.58%2042.646-16.637%2064.815-33.213c5.316-56.288-9.08-105.09-38.056-148.36M85.474%20135.095c-12.645%200-23.015-11.805-23.015-26.18s10.149-26.2%2023.015-26.2s23.236%2011.804%2023.015%2026.2c.02%2014.375-10.148%2026.18-23.015%2026.18m85.051%200c-12.645%200-23.014-11.805-23.014-26.18s10.148-26.2%2023.014-26.2c12.867%200%2023.236%2011.804%2023.015%2026.2c0%2014.375-10.148%2026.18-23.015%2026.18%22%2F%3E%3C%2Fsvg%3E',
  Intercom:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20263%22%3E%3Cpath%20d%3D%22M221.66%20144.561c0%202.342-.897%204.588-2.493%206.244c-1.597%201.656-3.763%202.586-6.021%202.586s-4.424-.93-6.021-2.586s-2.494-3.902-2.494-6.244V65.677c0-2.342.897-4.588%202.494-6.243s3.763-2.587%206.02-2.587c2.259%200%204.425.93%206.022%202.587c1.596%201.655%202.493%203.901%202.493%206.243zm-2.955%2054.657c-1.126%201.168-32.792%2028.533-90.846%2028.533s-89.508-27.22-90.845-28.387a8.6%208.6%200%200%201-2.043-2.654a9%209%200%200%201-.533-6.637a8.8%208.8%200%200%201%201.59-2.969c1.47-1.763%203.552-2.852%205.793-3.03a8.32%208.32%200%200%201%206.17%202.082c.493.365%2028.78%2024.154%2079.798%2024.154s79.516-23.935%2079.798-24.154a8.45%208.45%200%200%201%206.202-2.059c2.247.177%204.339%201.256%205.83%203.007a8.9%208.9%200%200%201%201.995%206.274c-.158%202.282-1.178%204.407-2.839%205.913zM33.988%2065.678c.127-2.35%201.146-4.551%202.834-6.124s3.907-2.388%206.173-2.269a8.38%208.38%200%200%201%205.564%202.6a9%209%200%200%201%202.458%205.792v78.738c0%202.342-.897%204.588-2.494%206.244c-1.596%201.656-3.762%202.586-6.02%202.586c-2.259%200-4.424-.93-6.021-2.586s-2.494-3.902-2.494-6.244zM76.7%2048.163c.128-2.35%201.146-4.551%202.834-6.124s3.908-2.388%206.174-2.268a8.38%208.38%200%200%201%205.564%202.599a9%209%200%200%201%202.458%205.793V164.92c0%202.341-.898%204.587-2.494%206.243s-3.763%202.586-6.02%202.586c-2.26%200-4.425-.93-6.022-2.586s-2.494-3.902-2.494-6.243zm42.925-4.379c0-2.342.897-4.587%202.494-6.243s3.763-2.587%206.02-2.587c2.259%200%204.425.93%206.021%202.587c1.597%201.656%202.494%203.901%202.494%206.243v126.973c0%202.342-.897%204.588-2.494%206.244c-1.596%201.656-3.762%202.586-6.02%202.586s-4.424-.93-6.021-2.586s-2.494-3.902-2.494-6.244zm42.221%204.379c0-2.342.897-4.588%202.494-6.244s3.763-2.586%206.02-2.586c2.259%200%204.425.93%206.021%202.586s2.494%203.902%202.494%206.244V164.92c0%202.341-.897%204.587-2.494%206.243c-1.596%201.656-3.762%202.586-6.02%202.586s-4.424-.93-6.021-2.586s-2.494-3.902-2.494-6.243zM223.982%200H32.018a30.8%2030.8%200%200%200-12.205%202.434A31.7%2031.7%200%200%200%209.44%209.533A33.1%2033.1%200%200%200%202.482%2020.21A34%2034%200%200%200%200%2032.839v197.028a34%2034%200%200%200%202.482%2012.628a33.1%2033.1%200%200%200%206.958%2010.678a31.7%2031.7%200%200%200%2010.373%207.098a30.8%2030.8%200%200%200%2012.205%202.434h191.964a30.8%2030.8%200%200%200%2012.188-2.427a31.7%2031.7%200%200%200%2010.365-7.08a33.1%2033.1%200%200%200%206.963-10.652A34%2034%200%200%200%20256%20229.94V32.84a34%2034%200%200%200-2.475-12.612a33.1%2033.1%200%200%200-6.94-10.67a31.75%2031.75%200%200%200-10.35-7.102A30.8%2030.8%200%200%200%20224.053.001%22%2F%3E%3C%2Fsvg%3E',
}
export default function IntegrationsScreen() {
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
    if (Object.hasOwn(appIcons, name))
      return (
        <img
          width={18}
          height={18}
          src={appIcons[name]}
          alt=""
          style={{
            background: ['GitHub', 'Vercel', 'Linear'].includes(name)
              ? '#eee'
              : 'transparent',
            borderRadius: 4,
          }}
        />
      )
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
  const groups = [
    [
      ['Slack', 'Get updates from channels'],
      ['Notion', 'Turn requests into pages'],
      ['Linear', 'Create issues from feedback'],
      ['Figma', 'Preview designs inline'],
      ['GitHub', 'Manage pull requests'],
      ['HubSpot', 'Sync contacts and deals'],
    ],
    [
      ['Google Drive', 'Find and preview files'],
      ['Google Calendar', 'Track meetings'],
      ['Google Analytics', 'Compare traffic'],
    ],
    [
      ['Zoom', 'Start meetings'],
      ['Discord', 'Post updates to channels'],
      ['Intercom', 'Review support conversations'],
      ['Calendly', 'Share booking links'],
    ],
  ]
  return (
    <div className="workspace-integrations">
      <style>{\`.workspace-integrations{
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
}[data-theme=light] .workspace-integrations{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>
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
                    (state.nav || 'Integrations') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Integrations' ? null : x)}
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
          <div style={{ margin: '3cqw' }}>
            <h1>Integrations</h1>
            <p className="sub">Connect the tools your team works with.</p>
            <div className="bar" style={{ marginTop: 25 }}>
              {tabs('All|Connected|Available')}
              {search('Search integrations')}
            </div>
            {['Popular', 'Google', 'Communication'].map((x, i) => (
              <div key={x}>
                <h3>{x}</h3>
                <div className="grid" style={{ '--unit': '242px' }}>
                  {groups[i].map(([s, d], j) => {
                    const on = state[s] ?? s === 'Slack'
                    return (
                      matches(s) &&
                      (!tab || on === (tab === 1)) && (
                        <button
                          className="item"
                          key={s}
                          onClick={() => put(s, !on)}
                          aria-pressed={on}
                        >
                          {mark(s, j)}
                          <span className="fill">
                            {s}
                            <small>{d}</small>
                          </span>
                          {on ? <Check size={15} /> : <Plus size={15} />}
                        </button>
                      )
                    )
                  })}
                </div>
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
                Acme ·{' '}
                {state.nav === 'Alex Morgan'
                  ? 'alex@example.com'
                  : 'Workspace shortcuts'}
              </p>
              <button onClick={() => setState({})}>
                Return to Integrations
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
`},Symbol.toStringTag,{value:"Module"}))),e("k",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
} from 'lucide-react'\r
\r
export default function KanbanScreen() {\r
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
      ...'Reset password flow issue|Session tokens expire too early|Checkout fails on Safari|WebSocket disconnects|Avatar upload ignores crop|Broken password reset link|Video calls drop after 10 minutes|Mobile app crash on login|Export settings to CSV|Slow dashboard load|Webhook retries pile up'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  const columns = 'Low priority|Medium priority|High priority|Completed'.split(\r
      '|',\r
    ),\r
    col = (x, j) => state[x] ?? j % columns.length,\r
    notes =\r
      'Google sign-in fails during recovery.|Sessions end after 20 minutes.|Customers cannot complete checkout.|Live updates stopped.|The cropped image is missing.|The reset email contains an invalid link.|Calls terminate early.|App closes before loading.|Include all filters.|Reduce the initial load time.|Failed deliveries keep stacking up.'.split(\r
        '|',\r
      )\r
  return (\r
    <div className="workspace-kanban">\r
      <style>{\`.workspace-kanban{\r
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
}[data-theme=light] .workspace-kanban{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
          {'Inbox|Activity|My issues|Board|Projects|#References|Password reset tests|Payments'\r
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
                  className={(state.nav || 'Board') === x ? 'active' : 'ghost'}\r
                  onClick={() => put('nav', x === 'Board' ? null : x)}\r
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
            {tabs('All tasks|Open|Completed')}\r
            <span className="fill" />\r
            <button onClick={() => put('list', !state.list)}>\r
              {state.list ? 'Board' : 'List'}\r
            </button>\r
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
          <div\r
            className={state.list ? 'stack' : 'grid'}\r
            style={{ '--unit': '145px', minHeight: '88%' }}\r
          >\r
            {columns.map((c, k) =>\r
              (tab === 1 && k === columns.length - 1) ||\r
              (tab === 2 && k !== columns.length - 1) ? null : (\r
                <div\r
                  className="box stack"\r
                  style={{ padding: 8 }}\r
                  key={c}\r
                  onDragOver={(e) => e.preventDefault()}\r
                  onDrop={(e) => {\r
                    e.preventDefault()\r
                    put(e.dataTransfer.getData('text/plain'), k)\r
                  }}\r
                >\r
                  <div className="bar">\r
                    <b>{c}</b>\r
                    {data.filter((x, j) => col(x, j) === k).length}\r
                  </div>\r
                  {data.map(\r
                    (x, j) =>\r
                      col(x, j) === k && (\r
                        <div\r
                          className="stack box soft"\r
                          key={j}\r
                          draggable\r
                          onDragStart={(e) =>\r
                            e.dataTransfer.setData('text/plain', x)\r
                          }\r
                        >\r
                          <button\r
                            className="item"\r
                            style={{ padding: 0 }}\r
                            onClick={() => put('selected', j)}\r
                          >\r
                            {x}\r
                          </button>\r
                          <small>{notes[j] || 'New task for review'}</small>\r
                          <div className="between">\r
                            <button\r
                              className="ghost"\r
                              onClick={() => put(x, (k + 1) % columns.length)}\r
                            >\r
                              {k === columns.length - 1 ? 'Reopen' : 'Move →'}\r
                            </button>\r
                            {pill('#' + (482 + j), k)}\r
                          </div>\r
                        </div>\r
                      ),\r
                  )}\r
                </div>\r
              ),\r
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
                Acme ·{' '}\r
                {state.nav === 'Alex Morgan'\r
                  ? 'alex@example.com'\r
                  : 'Workspace shortcuts'}\r
              </p>\r
              <button onClick={() => setState({})}>Return to Board</button>\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("o",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function OnboardingScreen() {\r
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
  const selected = state.selected || 0,\r
    tab = state.tab || 0\r
  const matches = (x) =>\r
    x.toLowerCase().includes((state.query || '').toLowerCase())\r
  const data = [\r
      ...'Slack|Notion|Google Drive|HubSpot|Linear|Google Calendar'.split('|'),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  const steps = [\r
      'Workspace',\r
      'Connect your tools',\r
      'Invite your team',\r
      'Your first agent',\r
    ],\r
    step = state.step ?? 1\r
  return (\r
    <div className="workspace-onboarding">\r
      <style>{\`.workspace-onboarding{\r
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
}[data-theme=light] .workspace-onboarding{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'Onboarding') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Onboarding' ? null : x)}\r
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
          <div className="center grid" style={{ '--unit': '220px' }}>\r
            <div className="stack">\r
              <h2>Welcome to Acme, Alex</h2>\r
              {meter(step * 25)}\r
              {steps.map((x, j) => (\r
                <button\r
                  className={'item ' + (step === j ? 'active' : '')}\r
                  key={x}\r
                  onClick={() => put('step', j)}\r
                >\r
                  {j < step ? '✓' : '○'} {x}\r
                </button>\r
              ))}\r
            </div>\r
            <div className="stack">\r
              <small>Step {step + 1} of 4</small>\r
              <h1>{steps[step]}</h1>\r
              {step === 1 ? (\r
                <div className="list">\r
                  {data.map((x, j) => (\r
                    <div className="item" key={x}>\r
                      {mark(x, j)}\r
                      <span className="fill">\r
                        {x}\r
                        <small>\r
                          {\r
                            [\r
                              'Share updates with your team',\r
                              'Read your workspace notes',\r
                              'Access files and docs',\r
                              'Update your CRM',\r
                              'Track issues',\r
                              'Schedule events',\r
                            ][j]\r
                          }\r
                        </small>\r
                      </span>\r
                      {toggle(x, !j)}\r
                    </div>\r
                  ))}\r
                </div>\r
              ) : (\r
                <input\r
                  placeholder={\r
                    ['Workspace name', '', 'Teammate email', 'Agent name'][step]\r
                  }\r
                  value={state[step] || ''}\r
                  onChange={(e) => put(step, e.target.value)}\r
                />\r
              )}\r
              <div className="between">\r
                <button disabled={!step} onClick={() => put('step', step - 1)}>\r
                  Back\r
                </button>\r
                <button\r
                  className="primary"\r
                  onClick={() =>\r
                    step === 3\r
                      ? notify('Workspace ready')\r
                      : put('step', step + 1)\r
                  }\r
                >\r
                  Continue →\r
                </button>\r
              </div>\r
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
              <button onClick={() => setState({})}>Return to Onboarding</button>\r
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
