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
  FileText,
} from 'lucide-react'

export default function FilesScreen() {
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
  const previewType = (name) =>
    ({
      'Brand-Guidelines': 'brand',
      'Campaign-Budget': 'sheet',
      'Design-Deck': 'deck',
      'Weekly-Report': 'report',
    })[name] ||
    (/budget/i.test(name)
      ? 'sheet'
      : /launch/i.test(name)
        ? 'brand'
        : /copy/i.test(name)
          ? 'deck'
          : 'report')
  function preview(name) {
    const kind = previewType(name)
    return (
      <div className={'paper-frame ' + kind} aria-hidden>
        <div className="paper">
          {kind === 'sheet' ? (
            <>
              <b>Budget · Q3</b>
              {['Channel', 'Search', 'Social', 'Email', 'Events', 'Total'].map(
                (line, k) => (
                  <div className="sheet-row" key={line}>
                    <span>{line}</span>
                    <span>
                      {
                        ['Plan', '2,500', '1,800', '1,140', '5,600', '11,040'][
                          k
                        ]
                      }
                    </span>
                    <span>
                      {
                        [
                          'Actual',
                          '2,461',
                          '1,790',
                          '1,260',
                          '5,488',
                          '10,999',
                        ][k]
                      }
                    </span>
                  </div>
                ),
              )}
            </>
          ) : kind === 'brand' ? (
            <>
              <b>Northwind ↗</b>
              <strong>
                {name.startsWith('Brand') ? 'Brand guidelines' : 'Launch plan'}
              </strong>
              <div className="swatches">
                {['#415eee', '#9dacf8', '#f08761', '#ffdb94'].map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </div>
              <small>Creative studio　/　2026</small>
            </>
          ) : kind === 'deck' ? (
            <>
              <b>ACME　/　Q3</b>
              <strong>
                Made for
                <br />
                summer.
              </strong>
              <div className="orb" />
            </>
          ) : (
            <>
              <b>ACME　/　STRATEGY</b>
              <strong>{name.replaceAll('-', ' ')}</strong>
              <div className="report-lines" />
              <div className="mini-chart">
                {[14, 28, 17, 29, 36, 32, 43, 47, 40, 56].map((h, j) => (
                  <span key={j} style={{ height: h * 1.6 + '%' }} />
                ))}
              </div>
            </>
          )}
        </div>
        <span className="file-kind">
          {{ report: 'DOC', sheet: 'XLS', brand: 'PDF', deck: 'PPT' }[kind]}
        </span>
      </div>
    )
  }
  const selected = state.selected || 0,
    tab = state.tab || 0
  const matches = (x) =>
    x.toLowerCase().includes((state.query || '').toLowerCase())
  const data = [
      ...'Brand assets|Hiring|Q3 Campaign|Research'.split('|'),
      ...(state.added || []),
    ],
    current = data[selected]
  return (
    <div className="workspace-files">
      <style>{`.workspace-files{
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

 & .paper-frame{height:155px;padding:19px 15px 0;overflow:hidden;border-radius:10px;position:relative;background:linear-gradient(145deg,var(--high),var(--tile));margin:0 0 11px;display:flex;justify-content:center;align-items:flex-start}
 & .paper{width:min(150px,100%);height:160px;background:#fafafa;color:#1b2533;position:relative;overflow:hidden;padding:12px;text-align:left;border-radius:4px 4px 0 0;font:600 7px/1.5 system-ui;box-shadow:0 5px 15px #0003;transition:transform .25s}
 & button:hover .paper{transform:translateY(-5px) rotate(-2deg)}
 & .paper strong{font-size:14px;line-height:1.1;letter-spacing:-.04em;display:block;margin:9px 0}
 & .brand .paper{background:#ecedfa;color:#303eaf}
 & .paper small{font-size:7px;color:inherit}
 & .deck .paper{background:#f1a06c;color:#371834;isolation:isolate}
 & .deck strong{font-size:19px}
 & .orb{width:105px;height:105px;border-radius:50%;position:absolute;bottom:-2px;right:-23px;background:radial-gradient(circle at 25% 25%,#ffe9bd,#ef6351 46%,#783662 82%);z-index:-1}
 & .swatches{display:flex;gap:2px;margin:17px 0 8px}
 & .swatches span{height:24px;flex:1;border-radius:3px}
 & .sheet-row{display:grid;grid-template-columns:1.4fr 1fr 1fr;border-bottom:1px solid #d3ded9;padding:3px}
 & .sheet-row:first-of-type{margin-top:10px;background:#137961;color:#fff}
 & .sheet-row:last-of-type{background:#e0f3ec}
 & .report-lines{height:18px;background:repeating-linear-gradient(180deg,#ced3dd 0 2px,transparent 2px 6px)}
 & .mini-chart{display:flex;gap:4px;align-items:end;height:39px;margin-top:7px}
 & .mini-chart span{background:#5274e3;flex:1}
 & .file-kind{position:absolute;left:8px;bottom:7px;padding:3px 6px;background:#2571d7;color:white;border-radius:4px;font-size:9px;box-shadow:0 2px 6px #0002}
 & .sheet .file-kind{background:#128762}& .brand .file-kind{background:#e45453}& .deck .file-kind{background:#be5526}
 & .grid button.ghost{padding:4px;color:var(--ink)}
 & .grid{margin-top:14px}
 }[data-theme=light] .workspace-files{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}</style>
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
                    (state.nav || 'Folders') === x ? 'active' : 'ghost'
                  }
                  onClick={() => put('nav', x === 'Folders' ? null : x)}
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
          <h1>Files</h1>
          <p className="sub">
            Manage files saved in folders and recently used in chats.
          </p>
          <h3>FOLDERS</h3>
          <div className="bar">
            {tabs('All|Shared|Private')}
            <button className="primary" onClick={() => put('dialog', true)}>
              <Plus size={13} />
              Create folder
            </button>
            {state.dialog && (
              <div className="pop">
                <form
                  className="box stack"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (state.name?.trim())
                      setState((s) => ({
                        ...s,
                        added: [...(s.added || []), s.name.trim()],
                        selected: data.length,
                        dialog: false,
                        name: '',
                        query: '',
                        tab: 0,
                      }))
                  }}
                >
                  <h2>Create folder</h2>
                  <input
                    autoFocus
                    aria-label="Name"
                    placeholder="Name"
                    required
                    value={state.name || ''}
                    onChange={(e) => put('name', e.target.value)}
                  />
                  <div className="between">
                    <button type="button" onClick={() => put('dialog', false)}>
                      Cancel
                    </button>
                    <button className="primary">Create</button>
                  </div>
                </form>
              </div>
            )}
          </div>
          <div className="grid">
            {data.map(
              (x, i) =>
                (!tab || i % 2 === tab - 1) && (
                  <button
                    key={i}
                    onClick={() => put('folder', state.folder === x ? null : x)}
                  >
                    <Folder color="#36bcff" fill="#36bcff" />
                    {x}
                  </button>
                ),
            )}
          </div>
          <h3>{state.folder || 'FILE TEMPLATES'}</h3>
          {search('Search files')}
          {(() => {
            const data = [
              'Brand-Guidelines',
              'Campaign-Budget',
              'Design-Deck',
              'Weekly-Report',
            ].filter(
              (_, i) => !state.folder || i % 2 === state.folder.length % 2,
            )
            const current = data[selected]
            return (
              <>
                <div className="grid">
                  {data.map(
                    (x, i) =>
                      matches(x) && (
                        <button
                          className="ghost"
                          style={{ display: 'block', textAlign: 'left' }}
                          key={i}
                          onClick={() => {
                            put('selected', i)
                            put('viewing', true)
                          }}
                        >
                          {preview(x)}
                          <b>{x}</b>
                          <small>Updated {i + 1} hours ago</small>
                        </button>
                      ),
                  )}
                </div>
                {state.viewing && (
                  <div className="pop">
                    <div className="box stack">
                      <h2>{current}</h2>
                      {preview(current)}
                      <textarea
                        placeholder="Add notes"
                        value={state['note' + current] || ''}
                        onChange={(e) => put('note' + current, e.target.value)}
                      />
                      <button onClick={() => put('viewing', false)}>
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </>
            )
          })()}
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
              <button onClick={() => setState({})}>Return to Folders</button>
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
