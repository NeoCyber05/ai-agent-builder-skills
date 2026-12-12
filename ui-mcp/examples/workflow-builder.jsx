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
} from 'lucide-react'

export default function WorkflowBuilderScreen() {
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
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'New signup|Document upload|Classify customer|Enrich company|Branch|Notify team|Create record'.split(
        '|',
      ),
      ...(state.added || []),
    ],
    current = data[selected]

  const canvas = React.useRef(null)
  function addNode(name) {
    if (!name) return
    const copies = data.filter(
      (x) => x === name || x.startsWith(name + ' · '),
    ).length
    const title = copies ? name + ' · ' + (copies + 1) : name
    setState((s) => ({
      ...s,
      done: false,
      added: [...(s.added || []), title],
      selected: data.length,
    }))
    requestAnimationFrame(() =>
      canvas.current
        ?.querySelector('[aria-pressed=true]')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
    )
  }
  const coordinates = [
    [34, 49],
    [76, 49],
    [34, 160],
    [34, 269],
    [34, 378],
    [18, 487],
    [64, 487],
  ]
  const edges = [
    [0, 2],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [4, 6],
  ]
  const descriptions = [
    'Listen for new accounts',
    'Choose a source',
    'Route by industry',
    'GET /company',
    'Paid or free plan',
    'Slack · #new-clients',
    'CRM · customers',
  ]
  const stages = [
    'Trigger',
    'Set up',
    'Agent',
    'Tool',
    'Logic',
    'Action',
    'Action',
  ]
  for (let i = 7; i < data.length; i++) {
    coordinates.push([64, 487 + 109 * (i - 6)])
    edges.push([i - 1, i])
  }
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

  return (
    <div className="workspace-workflow-builder">
      <style>{`.workspace-workflow-builder{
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
}[data-theme=light] .workspace-workflow-builder{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}</style>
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
          {'Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases'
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
            <b>Customer onboarding</b>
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
            className="canvas-scroll"
            ref={canvas}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              addNode(e.dataTransfer.getData('application/x-workflow-step'))
            }}
          >
            <div
              className={'flow ' + (state.running ? 'running' : '')}
              style={{
                width: '100%',
                minWidth: 445,
                height: 540 + (data.length - 7) * 109,
                zoom: (state.zoom || 100) / 100,
              }}
            >
              <svg
                viewBox={'0 0 1000 ' + (540 + (data.length - 7) * 109)}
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
                    x +
                    ' ' +
                    (y + z) / 2 +
                    ' ' +
                    end +
                    ' ' +
                    (y + z) / 2 +
                    ' ' +
                    end +
                    ' ' +
                    z
                  return (
                    <path
                      key={from + '-' + to}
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
                    width: '31%',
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
              <b>Configure step</b>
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
          </div>
        </section>
        <aside className="details stack">
          <b>Nodes</b>
          <small>Click or drag onto the canvas</small>
          {[
            'New signup',
            'Document upload',
            'Schedule',
            'Webhook',
            'AI agent',
            'HTTP request',
            'Calculator',
            'File parser',
            'Branch',
            'Merge',
            'Wait',
            'Loop',
            'Database',
            'Notification',
            'Send email',
          ].map((x) => (
            <button
              key={x}
              className="item"
              style={{ paddingBlock: 5 }}
              draggable
              onDragStart={(e) =>
                e.dataTransfer.setData('application/x-workflow-step', x)
              }
              onClick={() => addNode(x)}
            >
              <Plus size={12} />
              {x}
            </button>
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
                Northwind ·{' '}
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
