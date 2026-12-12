'use client'
import React, { useState } from 'react'
import { Boxes, Minimize2, Undo2 } from 'lucide-react'

const groups = [
  ['Conversation', 62400, 26200, '#62c5ff', 'Messages and tool calls'],
  [
    'Project files',
    48200,
    48200,
    '#55d5bb',
    'Checkout, cart and payment sources',
  ],
  ['Search results', 23400, 12600, '#ffa761', 'Retrieved docs and snippets'],
  ['Tools', 16200, 16200, '#ad9cf9', 'Schemas for 12 connected tools'],
  ['Rules', 9800, 9800, '#ed879b', 'System prompt and workspace rules'],
]
const capacity = 200000
const format = (n) => (n / 1000).toFixed(1) + 'k'

export default function ContextMap() {
  const [compact, setCompact] = useState(false)
  const [focus, select] = useState(0)
  const used = groups.reduce((sum, row) => sum + row[compact ? 2 : 1], 0)
  const free = capacity - used
  const items = [
    ...groups,
    ['Available', free, free, '#97a3b8', 'Room for new messages'],
  ]
  const size = (i) => items[i][compact ? 2 : 1]
  const top = size(0) + size(1)
  const mid = size(2) + size(3) + size(4)
  const info = items[focus]
  return (
    <section className="context-treemap">
      <style>{css}</style>
      <div className="ct-panel">
        <header>
          <Boxes size={18} color="#66caff" />
          Context window{' '}
          <span>{Math.round((used / capacity) * 100)}% used</span>
        </header>
        <div className="ct-total">
          {format(used)} <small>/ 200k tokens</small>
        </div>
        <div
          className="ct-grid"
          style={{ gridTemplateColumns: used + 'fr ' + free + 'fr' }}
        >
          <div
            className="ct-rows"
            style={{ gridTemplateRows: top + 'fr ' + mid + 'fr' }}
          >
            {[
              [0, 1],
              [2, 3, 4],
            ].map((indices) => (
              <div
                key={indices[0]}
                style={{
                  gridTemplateColumns: indices
                    .map((i) => size(i) + 'fr')
                    .join(' '),
                }}
              >
                {indices.map(cell)}
              </div>
            ))}
          </div>
          {cell(5)}
        </div>
        <div className="ct-info" aria-live="polite">
          <b style={{ color: info[3] }}>
            {info[0]} · {format(size(focus))}
          </b>{' '}
          {info[4]}
        </div>
        <footer>
          <small>
            {compact ? '47k tokens saved' : 'Keep files and instructions'}
          </small>
          <button type="button" onClick={() => setCompact(!compact)}>
            {compact ? <Undo2 size={15} /> : <Minimize2 size={15} />}
            {compact ? 'Restore' : 'Compact'}
          </button>
        </footer>
      </div>
    </section>
  )
  function cell(i) {
    const [label, , , color] = items[i]
    return (
      <button
        type="button"
        key={i}
        onClick={() => select(i)}
        aria-pressed={focus === i}
        style={{ '--tint': color }}
        title={label + ' · ' + format(size(i))}
      >
        <b>{label}</b>
        {format(size(i))}
      </button>
    )
  }
}
const css = /* css */ `
.context-treemap{width:min(100%,620px);container-type:inline-size;font:500 13px/1.45 system-ui,sans-serif;text-align:left;letter-spacing:-.015em;color:#f0f4fb;color-scheme:dark}
.context-treemap *{box-sizing:border-box;min-width:0}
.context-treemap .ct-panel{padding:clamp(12px,4cqw,22px);background:#171b22;border:1px solid #303740;border-radius:18px}
.context-treemap :is(header,footer,footer button){display:flex;align-items:center;gap:8px;font-weight:600}
.context-treemap header span{margin-left:auto;color:#94dcfc;font-size:12px}
.context-treemap .ct-total{font-size:30px;font-weight:650;letter-spacing:-.045em;margin:12px 0}
.context-treemap small{color:#abb6c6;font:500 12px system-ui;letter-spacing:0}
.context-treemap :is(.ct-grid,.ct-grid div){display:grid;gap:4px;transition:grid-template-columns .45s,grid-template-rows .45s}
.context-treemap .ct-grid{height:clamp(175px,40cqw,232px)}
.context-treemap button{font:inherit;color:inherit;cursor:pointer;border:0;border-radius:8px;padding:8px 12px;background:#343d49}
.context-treemap .ct-grid button{text-align:left;display:flex;flex-direction:column;align-items:start;background:color-mix(in srgb,var(--tint) 21%,#111822);color:var(--tint);font-size:clamp(11px,2.2cqw,13px);padding:clamp(5px,1.6cqw,10px);overflow:hidden;container-type:inline-size}
.context-treemap .ct-grid b{color:#f0f4fb;max-width:100%;white-space:normal;text-overflow:ellipsis;overflow:hidden;margin-bottom:3px}
.context-treemap .ct-grid>button{background:repeating-linear-gradient(-45deg,#94a3b80d 0 2px,transparent 2px 8px);border:1px solid #384150}
.context-treemap button:is(:hover,[aria-pressed=true]){box-shadow:inset 0 0 0 1.5px var(--tint,#8597af);filter:brightness(1.15)}
.context-treemap .ct-info{color:#adbaca;margin:14px 0;font-size:12px}
.context-treemap .ct-info b{margin-right:6px}
.context-treemap footer{justify-content:space-between;border-top:1px solid #303740;padding-top:14px}
@container(max-width:445px){.context-treemap .ct-grid{grid-template-columns:100%!important;grid-template-rows:1fr 42px;height:239px}.context-treemap .ct-grid>button{flex-direction:row;align-items:center;justify-content:space-between;padding:10px}.context-treemap .ct-info b{display:block}}
@media(prefers-reduced-motion:reduce){.context-treemap *{transition:none!important}}
`
