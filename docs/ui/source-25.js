System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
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
export default function AgentActivityScreen() {\r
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
      ...'Sent the weekly update to Priya Shah|Refunded 20 € to Hannah Kim|Posted the staging link in #platform|Opened pull request #4821|Booked a review call with Tom Becker|Created the launch checklist|Merged #479|Sent an invoice reminder|Added Jen Tucker to staging keys'.split(\r
        '|',\r
      ),\r
      ...(state.added || []),\r
    ],\r
    current = data[selected]\r
  const apps =\r
      'Gmail|Stripe|Slack|GitHub|Calendar|Drive|GitHub|Gmail|Slack'.split('|'),\r
    time = '13:24|12:58|12:37|11:21|10:30|16:35|13:12|08:35|08:30'.split('|')\r
  const undo = (x, j) =>\r
    j % 3 === 1 ? (\r
      <small>Final</small>\r
    ) : state[x] ? (\r
      pill('Undone', 2)\r
    ) : (\r
      <button onClick={() => put(x, true)}>↶ Undo</button>\r
    )\r
  return (\r
    <div className="workspace-agent-activity">\r
      <style>{\`.workspace-agent-activity{\r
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
}[data-theme=light] .workspace-agent-activity{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}\`}</style>\r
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
                    (state.nav || 'Activity') === x ? 'active' : 'ghost'\r
                  }\r
                  onClick={() => put('nav', x === 'Activity' ? null : x)}\r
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
            <b>Activity</b>\r
            {tabs('All|On its own|You approved|Undone')}\r
            {search('Search activity…')}\r
          </div>\r
          {data.map((x, j) =>\r
            !matches(x) ||\r
            (tab && tab !== (state[x] ? 3 : 2 - (j % 2))) ? null : (\r
              <React.Fragment key={x}>\r
                {[0, 5].includes(j) && <h3>{j ? 'Yesterday' : 'Today'}</h3>}\r
                <div\r
                  className={'row ' + (selected === j ? 'active' : '')}\r
                  style={{ borderRadius: 8, paddingRight: 8 }}\r
                >\r
                  <button\r
                    className="item fill"\r
                    onClick={() => put('selected', j)}\r
                  >\r
                    <small>{time[j]}</small>\r
                    {mark(apps[j], j)}\r
                    <span\r
                      style={{ textDecoration: state[x] ? 'line-through' : '' }}\r
                    >\r
                      {x}\r
                      <small>\r
                        {j % 2 ? 'On its own' : 'You approved'} · {apps[j]}\r
                      </small>\r
                    </span>\r
                  </button>\r
                  {undo(x, j)}\r
                </div>\r
              </React.Fragment>\r
            ),\r
          )}\r
        </section>\r
        <aside className="details stack">\r
          <div className="row">\r
            {mark(current, selected)}\r
            <b>{current}</b>\r
          </div>\r
          <p>{apps[selected]} · alex@example.com</p>\r
          <h3>What happened</h3>\r
          <p>\r
            {current} at {time[selected]}.\r
          </p>\r
          <h3>Why it could</h3>\r
          <p>\r
            {selected % 2\r
              ? 'Allowed by workspace rules'\r
              : 'You approved this action'}\r
          </p>\r
          <h3>Taking it back</h3>\r
          {undo(current, selected)}\r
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
              <button onClick={() => setState({})}>Return to Activity</button>\r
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
`},Symbol.toStringTag,{value:"Module"}))),e("t",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-tool-access-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
    }
  }
  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function ToolAccessMap() {
  const [active, set] = useState(1),
    [detail, select] = useState(''),
    [runs, replay] = useState(0),
    left = [
      'GitHub|Last call 7.8s',
      'Terminal|Last call 10s',
      'Stripe|Last call 5.2s',
      'Figma|Last call 1.2s',
      'Database|Last call 280ms',
    ],
    right = [
      'Web search|Not used yet',
      'Notion|No access',
      'Slack|No access',
      'HubSpot|No access',
    ],
    names = ['Researcher', 'Coder', 'Writer', 'Analyst']
  function list(data) {
    return (
      <div className="stack">
        {data.map((x) => (
          <button
            className="node"
            style={{ padding: 9 }}
            key={x}
            aria-pressed={detail === x}
            onClick={() => select(x)}
          >
            <b>◈　{x.split('|')[0]}</b>
            <br />
            <small>{x.split('|')[1]}</small>
          </button>
        ))}
      </div>
    )
  }
  return (
    <div className="demo-tool-access-map">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Tool access</b>
          <small className="end">6/9 tools · {10 + runs} calls</small>
        </div>
        <Tabs labels={names} value={active} onChange={set} />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            alignItems: 'center',
            gap: '7%',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires
            paths={[
              ...left.map((x, i) => [25, 10 + 20 * i, 45, 50]),
              ...right.map((x, i) => [
                54,
                50,
                76,
                ((i + 0.5) * 100) / right.length,
                i > 0 && right.length === 4 ? '#444' : '#388ad2',
              ]),
            ]}
          />
          {list(left)}
          <div className="node">
            <b>⠿　{names[active]}</b>
            <p>
              <small>
                {
                  [
                    'Research pricing',
                    'Build the pricing page and wire up checkout',
                    'Draft copy',
                    'Check margins',
                  ][active]
                }
              </small>
            </p>
          </div>
          {list(right)}
        </div>
        {detail && (
          <div className="tile row wrap">
            {detail.replace('|', ' · ')}
            {left.includes(detail) && (
              <button onClick={() => replay(runs + 1)}>Replay · {runs}</button>
            )}
            <button className="end" onClick={() => select('')}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
export default function ToolActivity({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [open, O] = useState(false),
    data = [
      170, 151, 75, 128, 212, 203, 285, 168, 190, 124, 159, 131, 108, 149, 184,
      165, 182, 104, 199, 156, 202, 166, 112, 152, 183, 169, 153, 123,
    ]
  return (
    <div className="ex-tool-activity" style={{ width: '100%', maxWidth: 490 }}>
      <style>{\`.ex-tool-activity{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-activity *{box-sizing:border-box;min-width:0}
.ex-tool-activity :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-activity :is(button,select,summary){cursor:pointer}
.ex-tool-activity button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-activity button:hover,.ex-tool-activity button[aria-pressed=true]{background:#8883}
.ex-tool-activity button:disabled{opacity:.4;cursor:default}
.ex-tool-activity .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-activity .primary:hover{opacity:.84}
.ex-tool-activity .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-activity .r+.r{margin-top:9px}
.ex-tool-activity .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-activity .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-activity .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-activity .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-activity .tabs button[aria-pressed=true],.ex-tool-activity .tabs button:hover{color:inherit;background:#8883}
.ex-tool-activity small,.ex-tool-activity .quiet{color:var(--dim);font-weight:430}
.ex-tool-activity small{font-size:11.5px}
.ex-tool-activity .push{margin-left:auto}
.ex-tool-activity .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-activity hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-activity progress{accent-color:var(--blue)}
.ex-tool-activity :is(h2,h3,p){margin:0}
.ex-tool-activity button svg{flex:none}
.ex-tool-activity option{background:var(--plate)}
@container(max-width:620px){.ex-tool-activity .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-activity .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-activity *{animation:none!important;transition:none!important}}
.ex-tool-activity .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-activity .line+.line{border-top:1px solid var(--line)}.ex-tool-activity button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-activity .strip{overflow:auto}.ex-tool-activity .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Research agent activity</b>
          <button className="push" onClick={() => O(!open)}>
            {open ? 'Close' : 'Open →'}
          </button>
        </Row>
        <hr />
        <Grid>
          <div>
            <small>{at < 0 ? 'TODAY · 132' : 'DAY ' + ((at % 14) + 1)}</small>
            <p>
              <b className="big">{at < 0 ? '1,902' : data[at % 28]}</b> calls
            </p>
            <small>14 days · 5 tools</small>
          </div>
          <div
            style={{
              display: 'grid',
              gap: 6,
              gridTemplateColumns: 'repeat(14,1fr)',
            }}
          >
            {Array.from({ length: 70 }, (_, i) => (
              <button
                key={i}
                aria-label={
                  'Inspect tool ' +
                  (Math.floor(i / 14) + 1) +
                  ' day ' +
                  ((i % 14) + 1)
                }
                style={{
                  background: [0, 2, 1, 4, 3].map((j) => colors[j])[
                    Math.floor(i / 14)
                  ],
                  opacity:
                    at === i
                      ? 1
                      : data[i % 28] < 105 + Math.floor(i / 14) * 20
                        ? 0.16
                        : 0.85,
                  padding: 0,
                  height: 9,
                  borderRadius: 4,
                }}
                onClick={() => pick(i)}
              />
            ))}
          </div>
        </Grid>
        {open &&
          ['Search', 'Read', 'Fetch', 'Write', 'Shell'].map((s, i) => (
            <div className="line" key={s}>
              {s}
              <span className="push">{[620, 475, 355, 302, 150][i]}</span>
            </div>
          ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function ToolCallsNetwork({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [mode, M] = useState(0),
    [q, Q] = useState('')
  const runs = [
      'shell.run · pnpm test',
      'browser.open · staging',
      'gpt-5 mini · audit',
      'github.create_pull_request',
      'claude-sonnet · draft',
      'notion.fetch_page',
      'github.search_code',
      'claude-opus · review',
      'gemini-pro · check',
      'browser.open · app',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-tool-calls-network"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{\`.ex-tool-calls-network{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-calls-network *{box-sizing:border-box;min-width:0}
.ex-tool-calls-network :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-calls-network :is(button,select,summary){cursor:pointer}
.ex-tool-calls-network button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-calls-network button:hover,.ex-tool-calls-network button[aria-pressed=true]{background:#8883}
.ex-tool-calls-network button:disabled{opacity:.4;cursor:default}
.ex-tool-calls-network .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-calls-network .primary:hover{opacity:.84}
.ex-tool-calls-network .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-calls-network .r+.r{margin-top:9px}
.ex-tool-calls-network .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-calls-network .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-calls-network .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-calls-network .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-calls-network .tabs button[aria-pressed=true],.ex-tool-calls-network .tabs button:hover{color:inherit;background:#8883}
.ex-tool-calls-network small,.ex-tool-calls-network .quiet{color:var(--dim);font-weight:430}
.ex-tool-calls-network small{font-size:11.5px}
.ex-tool-calls-network .push{margin-left:auto}
.ex-tool-calls-network .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-calls-network hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-calls-network progress{accent-color:var(--blue)}
.ex-tool-calls-network :is(h2,h3,p){margin:0}
.ex-tool-calls-network button svg{flex:none}
.ex-tool-calls-network option{background:var(--plate)}
@container(max-width:620px){.ex-tool-calls-network .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-calls-network .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-calls-network *{animation:none!important;transition:none!important}}
.ex-tool-calls-network .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-calls-network .line+.line{border-top:1px solid var(--line)}.ex-tool-calls-network button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-calls-network .strip{overflow:auto}.ex-tool-calls-network .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-tool-calls-network .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-tool-calls-network .span{height:30px;display:flex;align-items:center}.ex-tool-calls-network .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>All 30</b>
          <Tabs names="All|Tools|LLM|Errors" value={mode} set={M} />
        </Row>
        <hr />
        <Row>
          <small>
            {at < 0 ? 'Run · select a span' : runs[at] + ' · ' + (5 + at) + 's'}
          </small>
          <input
            type="search"
            className="push"
            placeholder="Filter calls"
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {['0s', '15s', '30s', '45s', '1m', '1m 15s'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = (i * 80) / runs.length,
                width = 6 + (i % 4) * 3
              const color = colors[i === 8 ? 2 : i % 5]
              if (
                !s.toLowerCase().includes(q.toLowerCase()) ||
                (mode === 3 && i !== 1) ||
                (mode === 2 && ![2, 4, 7, 8].includes(i)) ||
                (mode === 1 && [2, 4, 7, 8].includes(i))
              )
                return null
              return (
                <div key={s} className="span" style={{}}>
                  <small style={{ width: '32%', color: 'inherit' }}>
                    {s} {i === 8 ? ' !' : ''}
                  </small>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: start + '%',
                        width: width + '%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {width}s
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {at >= 0 && (
          <Tag>
            {runs[at]} · {agents[at % 6]} · {at === 8 ? 'Failed' : 'Complete'}
          </Tag>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function TraceWaterfall({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [mode, M] = useState(0),
    [q, Q] = useState('')
  const runs = [
      'Orchestrator',
      'Plan the launch',
      'Researcher',
      'Writer',
      'Coder',
      'Create branch',
      'Write pricing page',
      'Create price',
      'Run checkout tests',
      'Fix coupon handling',
      'Run tests again',
      'Open pull request',
    ],
    agents = ['You', 'Lead', 'Researcher', 'Coder', 'GitHub', 'Vercel']
  return (
    <div
      className="ex-trace-waterfall"
      style={{ width: '100%', maxWidth: 820 }}
    >
      <style>{\`.ex-trace-waterfall{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-trace-waterfall *{box-sizing:border-box;min-width:0}
.ex-trace-waterfall :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-trace-waterfall :is(button,select,summary){cursor:pointer}
.ex-trace-waterfall button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-trace-waterfall button:hover,.ex-trace-waterfall button[aria-pressed=true]{background:#8883}
.ex-trace-waterfall button:disabled{opacity:.4;cursor:default}
.ex-trace-waterfall .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-trace-waterfall .primary:hover{opacity:.84}
.ex-trace-waterfall .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-trace-waterfall .r+.r{margin-top:9px}
.ex-trace-waterfall .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-trace-waterfall .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-trace-waterfall .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-trace-waterfall .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-trace-waterfall .tabs button[aria-pressed=true],.ex-trace-waterfall .tabs button:hover{color:inherit;background:#8883}
.ex-trace-waterfall small,.ex-trace-waterfall .quiet{color:var(--dim);font-weight:430}
.ex-trace-waterfall small{font-size:11.5px}
.ex-trace-waterfall .push{margin-left:auto}
.ex-trace-waterfall .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-trace-waterfall hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-trace-waterfall progress{accent-color:var(--blue)}
.ex-trace-waterfall :is(h2,h3,p){margin:0}
.ex-trace-waterfall button svg{flex:none}
.ex-trace-waterfall option{background:var(--plate)}
@container(max-width:620px){.ex-trace-waterfall .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-trace-waterfall .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-trace-waterfall *{animation:none!important;transition:none!important}}
.ex-trace-waterfall .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-trace-waterfall .line+.line{border-top:1px solid var(--line)}.ex-trace-waterfall button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-trace-waterfall .strip{overflow:auto}.ex-trace-waterfall .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-trace-waterfall .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-trace-waterfall .span{height:30px;display:flex;align-items:center}.ex-trace-waterfall .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Trace</b>
          <small>Launch the new pricing page by Friday</small>
          <span className="push" />
          <Tag>Live</Tag>
        </Row>
        <hr />
        <Row>
          {[
            'Duration · 1m 13s',
            'Cost · $0.49',
            'Tokens · 99.7K',
            'Tool calls · 12',
            'Errors · 1',
          ].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </Row>
        <hr />
        <Row>
          <small>
            {at < 0 ? 'Run · select a span' : runs[at] + ' · ' + (5 + at) + 's'}
          </small>
          <input
            type="search"
            className="push"
            placeholder="Filter calls"
            onChange={(e) => Q(e.target.value)}
          />
        </Row>
        <div className="strip">
          <div className="timeline">
            <Row style={{ justifyContent: 'space-between', padding: '10px 0' }}>
              {['0s', '15s', '30s', '45s', '1m', '1m 15s'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </Row>
            {runs.map((s, i) => {
              const start = (i * 80) / runs.length,
                width = [100, 12, 34, 33, 63, 4, 21, 8, 8, 10, 8, 9][i]
              const color = colors[i === 8 ? 2 : i % 5]
              if (!s.toLowerCase().includes(q.toLowerCase())) return null
              return (
                <div key={s} className="span" style={{}}>
                  <small style={{ width: '32%', color: 'inherit' }}>
                    {s} {i === 8 ? ' !' : ''}
                  </small>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <button
                      title={s}
                      onClick={() => pick(i)}
                      style={{
                        marginLeft: start + '%',
                        width: width + '%',
                        height: 23,
                        padding: 2,
                        fontSize: 11,
                        overflow: 'visible',
                        whiteSpace: 'nowrap',
                        background: color + (at === i ? '88' : '25'),
                        borderBottom: '2px solid ' + color,
                      }}
                    >
                      {width}s
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {at >= 0 && (
          <Tag>
            {runs[at]} · {agents[at % 6]} · {at === 8 ? 'Failed' : 'Complete'}
          </Tag>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function TrendChart({ onAction }) {
  const [period, P] = useState(0),
    [metric, M] = useState(0),
    [kind, K] = useState(1)
  const values = [
    ['$2.7k', '257.7M', '1.18s', '0.35%'],
    ['$10.8k', '1.1B', '1.04s', '0.22%'],
    ['$34.5k', '3.5B', '0.98s', '0.18%'],
  ][period]
  const line = (n = 0, len = period ? 24 : 8) =>
    Array.from({ length: len }, (_, i) =>
      Math.round(
        45 +
          Math.sin((i + n) * 1.34) * 12 +
          Math.cos(i * 0.4 + n * 5) * 17 +
          14 * Math.sin(i * 4.7 + n) +
          i / 4,
      ),
    )
  const stats = ['Spend', 'Tokens', 'Avg. latency', 'Error rate']
  return (
    <div className="ex-trend-chart" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-trend-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-trend-chart *{box-sizing:border-box;min-width:0}
.ex-trend-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-trend-chart :is(button,select,summary){cursor:pointer}
.ex-trend-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-trend-chart button:hover,.ex-trend-chart button[aria-pressed=true]{background:#8883}
.ex-trend-chart button:disabled{opacity:.4;cursor:default}
.ex-trend-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-trend-chart .primary:hover{opacity:.84}
.ex-trend-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-trend-chart .r+.r{margin-top:9px}
.ex-trend-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-trend-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-trend-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-trend-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-trend-chart .tabs button[aria-pressed=true],.ex-trend-chart .tabs button:hover{color:inherit;background:#8883}
.ex-trend-chart small,.ex-trend-chart .quiet{color:var(--dim);font-weight:430}
.ex-trend-chart small{font-size:11.5px}
.ex-trend-chart .push{margin-left:auto}
.ex-trend-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-trend-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-trend-chart progress{accent-color:var(--blue)}
.ex-trend-chart :is(h2,h3,p){margin:0}
.ex-trend-chart button svg{flex:none}
.ex-trend-chart option{background:var(--plate)}
@container(max-width:620px){.ex-trend-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-trend-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-trend-chart *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>AI {stats[metric].toLowerCase()}</b>
          <div className="push">
            <Tabs names="Line|Area|Bar" value={kind} set={K} />
          </div>
          <Tabs names="7D|30D" value={period} set={P} />
        </Row>
        <Row>
          <span className="big">{values[metric]}</span>
          <Tag color="#43bb82">↑ 16.5%</Tag>
        </Row>
        <br />
        <Plot
          series={
            kind === 2 ? [line(metric)] : [line(metric), line(metric + 1)]
          }
          colors={['#299dff', '#838386']}
          fill={kind === 1}
          bars={kind === 2}
          unit={metric ? '' : '$'}
        />
        <hr />
        <Grid n={3}>
          {stats.map(
            (t, i) =>
              i !== metric && (
                <button
                  key={t}
                  style={{ display: 'block', textAlign: 'left' }}
                  onClick={() => M(i)}
                >
                  <small>{t}</small>
                  <h3>{values[i]}</h3>
                  <Spark values={line(i)} h={48} />
                </button>
              ),
          )}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("u",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Grid({ children, n = 2 }) {
  return (
    <div className="g" style={{ '--cols': n }}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
function Meter({ v, color = '#46aaff' }) {
  return (
    <div
      style={{
        height: 5,
        borderRadius: 10,
        background: '#8883',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: color,
          width: v + '%',
          height: '100%',
          transition: 'width .3s',
        }}
      />
    </div>
  )
}
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
export default function UsageMeter({ onAction }) {
  const [range, R] = useState(0),
    [focus, F] = useState(null)
  const labels = ['Chat', 'Search', 'API']
  const amounts = [1280, 540, 320].map((n) =>
    Math.round(n * [1, 0.8, 0.36][range]),
  )
  const total = amounts.reduce((a, b) => a + b)
  const colors = ['#4cbcff', '#2666bb', '#224279', '#3a4764', '#79808a']
  return (
    <div className="ex-usage-meter" style={{ width: '100%', maxWidth: 368 }}>
      <style>{\`.ex-usage-meter{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-usage-meter *{box-sizing:border-box;min-width:0}
.ex-usage-meter :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-usage-meter :is(button,select,summary){cursor:pointer}
.ex-usage-meter button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-usage-meter button:hover,.ex-usage-meter button[aria-pressed=true]{background:#8883}
.ex-usage-meter button:disabled{opacity:.4;cursor:default}
.ex-usage-meter .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-usage-meter .primary:hover{opacity:.84}
.ex-usage-meter .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-usage-meter .r+.r{margin-top:9px}
.ex-usage-meter .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-usage-meter .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-usage-meter .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-usage-meter .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-usage-meter .tabs button[aria-pressed=true],.ex-usage-meter .tabs button:hover{color:inherit;background:#8883}
.ex-usage-meter small,.ex-usage-meter .quiet{color:var(--dim);font-weight:430}
.ex-usage-meter small{font-size:11.5px}
.ex-usage-meter .push{margin-left:auto}
.ex-usage-meter .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-usage-meter hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-usage-meter progress{accent-color:var(--blue)}
.ex-usage-meter :is(h2,h3,p){margin:0}
.ex-usage-meter button svg{flex:none}
.ex-usage-meter option{background:var(--plate)}
@container(max-width:620px){.ex-usage-meter .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-usage-meter .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-usage-meter *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <Row>
          <b>Acme AI</b>
          <div className="push">
            <Tabs names="This mo|Last mo|7 days" value={range} set={R} />
          </div>
        </Row>
        <br />
        <Row>
          <strong className="big">{total.toLocaleString()}</strong>
          <small>of 10,000 credits</small>
        </Row>
        <div
          style={{
            display: 'flex',
            margin: '14px 0',
            borderRadius: 5,
            overflow: 'hidden',
            background: '#8882',
          }}
        >
          {amounts.map((v, i) => (
            <span
              key={i}
              style={{
                background: colors[i],
                height: focus === i ? 9 : 6,
                width: (v / 10000) * 100 + '%',
              }}
            />
          ))}
        </div>
        {labels.map((t, i) => (
          <button
            key={t}
            className="r"
            style={{
              width: '100%',
              background: focus === i ? '#8882' : 'transparent',
              border: 0,
            }}
            onClick={() => F(i)}
            onPointerEnter={() => F(i)}
          >
            <span style={{ color: colors[i] }}>■</span>
            {t}
            <b className="push">{amounts[i].toLocaleString()}</b>
            <small>{Math.round((amounts[i] * 100) / total)}%</small>
          </button>
        ))}
        <hr />
        <Spark
          bars
          values={[40, 55, 60, 32, 57, 38, 18].map((v) => v / (range + 1))}
        />
        <hr />
        <Grid n={3}>
          {[25, 68, 43].map((v, i) => (
            <div key={i}>
              <small>
                {['Seats', 'Storage', 'Projects'][i]} {v}%
              </small>
              <Meter v={v} />
            </div>
          ))}
        </Grid>
        <hr />
        <small>{10000 - total} credits left</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("v",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3, SlidersHorizontal } from 'lucide-react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Meter({ v, color = '#46aaff' }) {
  return (
    <div
      style={{
        height: 5,
        borderRadius: 10,
        background: '#8883',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: color,
          width: v + '%',
          height: '100%',
          transition: 'width .3s',
        }}
      />
    </div>
  )
}
function Tag({ children, color = '#64baff' }) {
  return (
    <span
      style={{
        fontSize: '0.86em',
        borderRadius: 5,
        padding: '3px 6px',
        background: color + '20',
        color,
      }}
    >
      {children}
    </span>
  )
}
export default function VoiceSession({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [play, P] = useState(true)
  const [speed, S] = useState(1)
  return (
    <div className="ex-voice-session" style={{ width: '100%', maxWidth: 510 }}>
      <style>{\`.ex-voice-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-voice-session *{box-sizing:border-box;min-width:0}
.ex-voice-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-voice-session :is(button,select,summary){cursor:pointer}
.ex-voice-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-voice-session button:hover,.ex-voice-session button[aria-pressed=true]{background:#8883}
.ex-voice-session button:disabled{opacity:.4;cursor:default}
.ex-voice-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-voice-session .primary:hover{opacity:.84}
.ex-voice-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-voice-session .r+.r{margin-top:9px}
.ex-voice-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-voice-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-voice-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-voice-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-voice-session .tabs button[aria-pressed=true],.ex-voice-session .tabs button:hover{color:inherit;background:#8883}
.ex-voice-session small,.ex-voice-session .quiet{color:var(--dim);font-weight:430}
.ex-voice-session small{font-size:11.5px}
.ex-voice-session .push{margin-left:auto}
.ex-voice-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-voice-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-voice-session progress{accent-color:var(--blue)}
.ex-voice-session :is(h2,h3,p){margin:0}
.ex-voice-session button svg{flex:none}
.ex-voice-session option{background:var(--plate)}
@container(max-width:620px){.ex-voice-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-voice-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-voice-session *{animation:none!important;transition:none!important}}
.ex-voice-session .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-voice-session .line+.line{border-top:1px solid var(--line)}.ex-voice-session button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-voice-session .strip{overflow:auto}.ex-voice-session .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-voice-session p{margin:13px 0}@keyframes voice-session-wave{to{transform:scaleY(.35)}}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Atlas</b>
          <small>Billing support</small>
          <button
            className="push"
            aria-label="Session settings"
            onClick={() => pick(0)}
          >
            <SlidersHorizontal size={15} />
          </button>
        </Row>
        <hr />
        {at === 0 && (
          <label>
            Speed{' '}
            <select value={speed} onChange={(e) => S(Number(e.target.value))}>
              <option>1</option>
              <option>2</option>
            </select>
          </label>
        )}
        <Row>
          Turn 6 <Tag>{play ? 'Thinking' : 'Paused'}</Tag>
        </Row>
        <p>
          Atlas　The renewal ran before the switch was applied. I’ll fix that.
        </p>
        <p>Maya　Thanks. I think April was charged twice too.</p>
        {['Maya', 'Atlas'].map((s, i) => (
          <Row key={s}>
            <small>{s}</small>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flex: 1,
                height: 52,
                gap: 2,
              }}
            >
              {Array.from({ length: 70 }, (_, j) => (
                <div
                  key={j}
                  style={{
                    flex: 1,
                    height: (i ? j > 40 : j < 32)
                      ? 4 + Math.abs(Math.sin(j * 4) * Math.sin(j / 6)) * 28
                      : 2,
                    background: i ? colors[0] : '#888',
                    animation:
                      'KEY-wave ' +
                      0.8 / speed +
                      's ease-in-out -' +
                      j * 0.09 +
                      's infinite alternate',
                    animationPlayState: play ? 'running' : 'paused',
                  }}
                />
              ))}
            </div>
          </Row>
        ))}
        <hr />
        <Row>
          <b className="big">3,055</b> ms <small>voice to voice</small>
          <button className="push" onClick={() => P(!play)}>
            {play ? 'Pause' : 'Resume'}
          </button>
        </Row>
        <Meter v={72} />
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
