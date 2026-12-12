System.register([],(function(e,r){"use strict";return{execute:(function(){e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
export default function ConflictRadar({ onAction }) {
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
  const [kept, K] = useState({}),
    files = [
      'src/checkout/payment.ts',
      'src/checkout/receipt.tsx',
      'tests/checkout.spec.ts',
      'src/lib/stripe.ts',
      'src/lib/retry.ts',
      'package.json',
    ],
    branches = ['Checkout', 'Stripe v2', 'Retries']
  const file = at < 0 ? 0 : at
  return (
    <div className="ex-conflict-radar" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-conflict-radar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-conflict-radar *{box-sizing:border-box;min-width:0}
.ex-conflict-radar :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-conflict-radar :is(button,select,summary){cursor:pointer}
.ex-conflict-radar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-conflict-radar button:hover,.ex-conflict-radar button[aria-pressed=true]{background:#8883}
.ex-conflict-radar button:disabled{opacity:.4;cursor:default}
.ex-conflict-radar .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-conflict-radar .primary:hover{opacity:.84}
.ex-conflict-radar .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-conflict-radar .r+.r{margin-top:9px}
.ex-conflict-radar .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-conflict-radar .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-conflict-radar .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-conflict-radar .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-conflict-radar .tabs button[aria-pressed=true],.ex-conflict-radar .tabs button:hover{color:inherit;background:#8883}
.ex-conflict-radar small,.ex-conflict-radar .quiet{color:var(--dim);font-weight:430}
.ex-conflict-radar small{font-size:11.5px}
.ex-conflict-radar .push{margin-left:auto}
.ex-conflict-radar .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-conflict-radar hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-conflict-radar progress{accent-color:var(--blue)}
.ex-conflict-radar :is(h2,h3,p){margin:0}
.ex-conflict-radar button svg{flex:none}
.ex-conflict-radar option{background:var(--plate)}
@container(max-width:620px){.ex-conflict-radar .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-conflict-radar .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-conflict-radar *{animation:none!important;transition:none!important}}
.ex-conflict-radar .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-conflict-radar .line+.line{border-top:1px solid var(--line)}.ex-conflict-radar button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-conflict-radar .strip{overflow:auto}.ex-conflict-radar .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-conflict-radar table{border-collapse:collapse;width:100%;margin-bottom:16px}.ex-conflict-radar :is(th,td){border:1px solid var(--line);padding:8px;font-weight:500}.ex-conflict-radar td button{background:none;border:none;padding:0}.ex-conflict-radar p{margin:9px 0}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Parallel work</b>
          <small className="push">
            {2 - Object.keys(kept).length} conflicts to settle
          </small>
        </Row>
        <hr />
        <div className="strip">
          <table>
            <thead>
              <tr>
                <th>Changed · Conflict · Kept</th>
                {branches.map((b) => (
                  <th key={b}>{b}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {files.map((s, i) => (
                <tr
                  key={s}
                  style={{ background: file === i ? '#c980231c' : '' }}
                >
                  <td>
                    <button onClick={() => pick(i)}>{s}</button>
                  </td>
                  {branches.map((b, j) => (
                    <td key={b}>
                      <Meter
                        v={
                          kept[i] === j
                            ? 100
                            : i === 0 || (i === 2 && j !== 1)
                              ? 70
                              : i % 3 === j
                                ? 55
                                : 0
                        }
                        color={
                          kept[i] === j
                            ? '#23ad78'
                            : i % 2 || i === 4
                              ? colors[0]
                              : colors[3]
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Pick a way · {files[file]}</p>
        <Grid n={3}>
          {branches.map((b, i) => (
            <button
              key={b}
              disabled={![0, 2].includes(file) || (file === 2 && i === 1)}
              aria-pressed={kept[file] === i}
              onClick={() => K({ ...kept, [file]: i })}
            >
              <div>
                {b}
                <p>
                  <small>
                    {
                      [
                        'Wait for charge before rendering',
                        'Move to PaymentIntents.confirm',
                        'Wrap in three retries',
                      ][i]
                    }
                  </small>
                </p>
              </div>
            </button>
          ))}
        </Grid>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['System prompt', '3.2K'],
  ['14 tools', '9.8K'],
  ['The cart total is off by a cent – can you fix it?', '400'],
  ['Looking at how the cart adds up', '800'],
  ['search_code · cart total', '6.2K'],
  ['src/cart/cart.ts', '18.4K'],
  ['read_file · pricing.ts', '14.1K'],
]

export default function ContextCompaction() {
  const [compact, set] = useState(false)
  return (
    <div className="local-context-compaction">
      <style>{styles}</style>
      <div className="surface">
        <div className="line wrap head">
          <b>Fix the cart total</b>
          <Badge>Claude Sonnet</Badge>
          <span className="end">
            <Badge color="#77aaff">
              {compact ? 'Compacted' : 'Compacting 11'}
            </Badge>
          </span>
          {compact ? '42%' : '80%'}
        </div>
        <div className="strip">
          {[2, 5, 12, 9, 14, 10, 13, 15].map((v, i) => (
            <i
              key={i}
              style={{
                width: v * (compact ? 0.51 : 1) + '%',
                background: colors[i],
              }}
            />
          ))}
        </div>
        <div className="line head">
          {compact ? '83K' : '161K'}
          <small>of 200K</small>
          <small className="end">
            {compact ? '117K' : '39.1K'} left · compacts at 160K
          </small>
        </div>
        {rows.slice(0, compact ? 2 : 7).map(([s, t], i) => (
          <div className="item line fade" key={s}>
            <Dot i={i} />
            {s}
            <small className="end">{t}</small>
          </div>
        ))}
        {compact && (
          <div className="panel">
            Summary · 11 entries combined. Investigating the 1¢ rounding
            difference in cart.ts and pricing.ts.
          </div>
        )}
        <div className="line foot">
          <button
            type="button"
            className="chip end"
            onClick={() => set(!compact)}
          >
            {compact ? 'Restore preview' : 'Compact now'}
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-context-compaction {
  width: 100%;
  max-width: 494px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .wrap {
    flex-wrap: wrap;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(15px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .strip {
    display: flex;
    gap: 1px;
    background: #303034;
    height: 0.6em;
    margin: 0.55em 0;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, {useState} from 'react'
import {Boxes,Minimize2,Undo2} from 'lucide-react'

const groups = [
  ['Conversation', 62400, 26200, '#62c5ff', 'Messages and tool calls'],
  ['Project files', 48200, 48200, '#55d5bb', 'Checkout, cart and payment sources'],
  ['Search results', 23400, 12600, '#ffa761', 'Retrieved docs and snippets'],
  ['Tools', 16200, 16200, '#ad9cf9','Schemas for 12 connected tools'],
  ['Instructions', 9800, 9800, '#ed879b','System prompt and workspace rules']
]
const capacity = 200000
const format = n => (n / 1000).toFixed(1) + 'k'

export default function ContextMap(){
 const [compact,setCompact]=useState(false)
 const [focus, select]=useState(0)
 const used=groups.reduce((sum,row)=>sum+row[compact?2:1],0)
 const free=capacity-used
 const items=[...groups,['Available',free,free,'#97a3b8','Room for new messages']]
 const size=i=>items[i][compact?2:1]
 const top=size(0)+size(1)
 const mid=size(2)+size(3)+size(4)
 const info=items[focus]
 return <section className="context-treemap">
 <style>{css}</style>
 <div className="ct-panel">
 <header><Boxes size={18} color="#66caff"/>Context window <span>{Math.round(used/capacity*100)}% used</span></header>
 <div className="ct-total">{format(used)} <small>/ 200k tokens</small></div>
 <div className="ct-grid" style={{gridTemplateColumns:used+'fr '+free+'fr'}}>
 <div className="ct-rows" style={{gridTemplateRows:top+'fr '+mid+'fr'}}>
 {[[0,1],[2,3,4]].map(indices=><div key={indices[0]} style={{gridTemplateColumns:indices.map(i=>size(i)+'fr').join(' ')}}>{indices.map(cell)}</div>)}
 </div>{cell(5)}
 </div>
 <div className="ct-info" aria-live="polite"><b style={{color:info[3]}}>{info[0]} · {format(size(focus))}</b> {info[4]}</div>
 <footer><small>{compact?'47k tokens saved':'Keep files and instructions'}</small><button type="button" onClick={()=>setCompact(!compact)}>{compact?<Undo2 size={15}/>:<Minimize2 size={15}/>}{compact?'Restore':'Compact'}</button></footer>
 </div>
 </section>
 function cell(i){
 const [label,,,color]=items[i]
 return <button type="button" key={i} onClick={()=>select(i)} aria-pressed={focus===i} style={{'--tint':color}} title={label+' · '+format(size(i))}><b>{label}</b>{format(size(i))}</button>
 }
}
const css=\`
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
.context-treemap .ct-grid b{color:#f0f4fb;max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;margin-bottom:3px}
.context-treemap .ct-grid>button{background:repeating-linear-gradient(-45deg,#94a3b80d 0 2px,transparent 2px 8px);border:1px solid #384150}
.context-treemap button:is(:hover,[aria-pressed=true]){box-shadow:inset 0 0 0 1.5px var(--tint,#8597af);filter:brightness(1.15)}
.context-treemap .ct-info{color:#adbaca;margin:14px 0;font-size:12px}
.context-treemap .ct-info b{margin-right:6px}
.context-treemap footer{justify-content:space-between;border-top:1px solid #303740;padding-top:14px}
@container(max-width:445px){.context-treemap .ct-grid{grid-template-columns:100%!important;grid-template-rows:1fr 42px;height:239px}.context-treemap .ct-grid>button{flex-direction:row;align-items:center;justify-content:space-between;padding:10px}.context-treemap .ct-info b{display:block}}
@media(prefers-reduced-motion:reduce){.context-treemap *{transition:none!important}}
\``},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['System prompt', '4.2'],
  ['Tools', '12.8'],
  ['Files', '36.7'],
  ['Conversation', '30.4'],
  ['Memory', '3.9'],
]

export default function ContextWindow() {
  const [selected, select] = useState(-1)
  const [fresh, set] = useState(false)
  return (
    <div className="local-context-window">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Context window</b>
          <small className="end chip">✳ claude-sonnet-5-5</small>
        </div>
        <div className="line">
          <b style={{ fontSize: '1.8em' }}>{fresh ? '17.0K' : '88.0K'}</b>
          <small>of 200K tokens</small>
          <span className="chip end">{fresh ? 9 : 44}%</span>
        </div>
        <div className="grid">
          {Array.from({ length: 216 }, (_, i) => (
            <i
              key={i}
              style={{
                background:
                  i < (fresh ? 18 : 95)
                    ? colors[
                        i < 5 ? 0 : i < 18 ? 7 : i < 58 ? 1 : i < 91 ? 2 : 5
                      ]
                    : '#303033',
              }}
            />
          ))}
        </div>
        {rows.map(([s, v], i) => (
          <button
            type="button"
            key={s}
            className="line item"
            onClick={() => select(selected === i ? -1 : i)}
          >
            <Dot i={[0, 7, 1, 2, 5][i]} />
            {s}
            {i === 2 ? ' ⌄' : ''}
            <span className="end">{fresh && i > 1 ? 0 : v}K</span>
          </button>
        ))}
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {fresh && selected > 1
              ? 'Empty'
              : [
                  'System instructions',
                  '14 tool definitions',
                  'cart.ts · pricing.ts · receipt.tsx',
                  '11 recent messages',
                  'Saved preferences',
                ][selected]}
          </Detail>
        )}
        <div className="line foot">
          <small style={{ color: 'var(--green)' }}>Saved 78.2K tokens</small>
          <button
            type="button"
            className="chip end"
            onClick={() => set(!fresh)}
          >
            {fresh ? 'Restore' : 'New chat →'}
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-context-window {
  width: 100%;
  max-width: 362px;
  margin: auto;
  container-type: inline-size;
  font:
    500 13px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(13px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(36, 1fr);
    gap: 2px;
    margin: 1em 0;
  }
  .grid i {
    aspect-ratio: 1;
    background: #333;
    border-radius: 2px;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
const colors = [\r
  '#44adff',\r
  '#b282ff',\r
  '#f451a5',\r
  '#ffad4f',\r
  '#3bcbba',\r
  '#65d593',\r
  '#f77961',\r
  '#8e97ff',\r
]\r
function Badge({ children, color = '#b5b5bb' }) {\r
  return (\r
    <span className="chip" style={{ color, background: color + '1a' }}>\r
      {children}\r
    </span>\r
  )\r
}\r
function Dot({ i = 0 }) {\r
  return <span className="mark" style={{ color: colors[i % colors.length] }} />\r
}\r
function Detail({ children, close }) {\r
  return (\r
    <div className="foot line" role="status">\r
      <span className="fill">{children}</span>\r
      <button type="button" aria-label="Close details" onClick={close}>\r
        <X size="1.2em" />\r
      </button>\r
    </div>\r
  )\r
}\r
const rows = [\r
  [\r
    'Plan the report',\r
    'Opus 5.5',\r
    '0',\r
    '9',\r
    '$0.04',\r
    '4.1k in · 960 out · 3.0s',\r
  ],\r
  ['Researcher', 'Gemini', '9', '7', '$0.03', '38.4k in · 1.3k out · 8.5s'],\r
  [\r
    'Write the report',\r
    'Opus 5.5',\r
    '16',\r
    '54',\r
    '$0.25',\r
    '21.8k in · 5.6k out · 7.5s',\r
  ],\r
  ['Reviewer', 'Haiku 5.5', '70', '7', '$0.03', '26k in · 700 out · 3.3s'],\r
  [\r
    'Apply review',\r
    'Sonnet 5.5',\r
    '77',\r
    '22',\r
    '$0.10',\r
    '24.5k in · 1.9k out · 2.8s',\r
  ],\r
  ['Save report', 'Notion', '99', '1', '$0.01', '875ms'],\r
]\r
\r
export default function CostWaterfall() {\r
  const [selected, select] = useState(-1)\r
  const [tokens, setTokens] = useState(false)\r
  return (\r
    <div className="local-cost-waterfall">\r
      <style>{styles}</style>\r
      <div className="surface">\r
        <div className="line">\r
          <b>✧ Run cost</b>\r
          <small className="fill">Report on LLM API prices in 2026</small>\r
          {['Cost', 'Tokens'].map((s, i) => (\r
            <button\r
              type="button"\r
              key={s}\r
              className="chip"\r
              aria-pressed={!!i === tokens}\r
              onClick={() => setTokens(!!i)}\r
            >\r
              {s}\r
            </button>\r
          ))}\r
          <Badge color="#65d593">Done</Badge>\r
        </div>\r
        <div className="cols foot head">\r
          {['TOTAL COST', 'TOTAL TOKENS', 'MOST EXPENSIVE'].map((s, i) => (\r
            <div key={s}>\r
              <small>{s}</small>\r
              <br />\r
              <b>{['$0.46', '125k', 'Write the report · $0.25'][i]}</b>\r
            </div>\r
          ))}\r
        </div>\r
        <div className="timeline">\r
          <div className="line">\r
            <div className="who" />\r
            <div\r
              className="line fill"\r
              style={{ justifyContent: 'space-between' }}\r
            >\r
              {['$0', '$0.20', '$0.40'].map((s) => (\r
                <small key={s}>{s}</small>\r
              ))}\r
            </div>\r
            <div className="duration" />\r
          </div>\r
          {rows.map(([name, label, left, width, time, note], i) => (\r
            <div key={name} className="lane line">\r
              <div className="who">\r
                <Dot i={i} /> {name}\r
              </div>\r
              <div className="track">\r
                <button\r
                  type="button"\r
                  className="span"\r
                  aria-pressed={i === selected}\r
                  onClick={() => select(i)}\r
                  title={label + ' · ' + note}\r
                  style={{\r
                    left: (tokens ? [0, 4, 36, 58, 79, 99][i] : left) + '%',\r
                    width: (tokens ? [4, 32, 22, 21, 20, 1][i] : width) + '%',\r
                    backgroundColor: '#514462',\r
                    color: '#f2eaff',\r
                  }}\r
                >\r
                  <span>{label}</span>\r
                </button>\r
              </div>\r
              <small className="duration">{time}</small>\r
            </div>\r
          ))}\r
        </div>\r
        {selected >= 0 && (\r
          <Detail close={() => select(-1)}>\r
            <b>{rows[selected][1]}</b> · {rows[selected][5]}\r
          </Detail>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
const styles = /* css */ \`.local-cost-waterfall {\r
  width: 100%;\r
  max-width: 756px;\r
  margin: auto;\r
  container-type: inline-size;\r
  font:\r
    500 11px/1.4 "Inter Variable",\r
    Inter,\r
    Arial,\r
    sans-serif;\r
  letter-spacing: -0.022em;\r
  color: #ececef;\r
  color-scheme: dark;\r
  text-align: left;\r
  --line: #343438;\r
  --shade: #2b2b2e;\r
  --gray: #a0a0a6;\r
  --blue: #57b3ff;\r
  --green: #64d991;\r
  --orange: #ffb347;\r
  --red: #f37077;\r
  * {\r
    box-sizing: border-box;\r
    min-width: 0;\r
  }\r
  .surface {\r
    background: #1d1d20;\r
    border-radius: 1em;\r
    padding: 1em;\r
    border: 1px solid #29292d;\r
    overflow-wrap: anywhere;\r
  }\r
  button,\r
  input,\r
  select,\r
  textarea {\r
    font: inherit;\r
    letter-spacing: inherit;\r
    color: inherit;\r
    border: none;\r
    background: transparent;\r
    padding: 0;\r
    text-align: inherit;\r
  }\r
  button,\r
  select {\r
    cursor: pointer;\r
    border-radius: 0.45em;\r
  }\r
  button:enabled:hover,\r
  button[aria-pressed="true"] {\r
    background-color: #ffffff12;\r
    color: white;\r
  }\r
  button:disabled {\r
    opacity: 0.52;\r
  }\r
  button:focus-visible,\r
  input:focus-visible {\r
    outline: 2px solid var(--blue);\r
  }\r
  input:not([type="checkbox"]),\r
  textarea,\r
  select {\r
    background: var(--shade);\r
    padding: 0.45em 0.7em;\r
    border-radius: 0.5em;\r
  }\r
  svg {\r
    flex-shrink: 0;\r
  }\r
  b,\r
  strong {\r
    font-weight: 620;\r
  }\r
  small {\r
    font-size: 0.87em;\r
    color: var(--gray);\r
  }\r
  .line {\r
    display: flex;\r
    align-items: center;\r
    gap: 0.6em;\r
  }\r
  .fill {\r
    flex: 1;\r
  }\r
  .chip,\r
  code,\r
  kbd {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 0.4em;\r
    padding: 0.2em 0.5em;\r
    border-radius: 0.4em;\r
    background: var(--shade);\r
    font-size: 0.88em;\r
  }\r
  .cta,\r
  .cta:enabled:hover {\r
    background: #f2f2f3;\r
    color: #151518;\r
    padding: 0.5em 0.85em;\r
    font-weight: 600;\r
  }\r
  .foot {\r
    border-top: 1px solid var(--line);\r
    margin-top: 0.8em;\r
    padding-top: 0.85em;\r
  }\r
  .head {\r
    margin-bottom: 0.85em;\r
  }\r
  .meter i {\r
    display: block;\r
    height: 100%;\r
    border-radius: inherit;\r
  }\r
  .cols {\r
    display: grid;\r
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));\r
    gap: 0.8em;\r
  }\r
  .mark {\r
    display: inline-block;\r
    flex-shrink: 0;\r
    width: 0.68em;\r
    height: 0.68em;\r
    border-radius: 2px;\r
    background: currentColor;\r
  }\r
  @container (max-width:440px) {\r
    .surface {\r
      font-size: min(11px, 4cqw);\r
      padding: 0.8em;\r
    }\r
    .line {\r
      gap: 0.4em;\r
    }\r
    .cols {\r
      gap: 0.4em;\r
    }\r
  }\r
  .timeline {\r
    font-size: min(11px, 2.8cqw);\r
  }\r
  .who {\r
    width: 20%;\r
  }\r
  .duration {\r
    width: 10%;\r
    text-align: right;\r
  }\r
  .lane {\r
    border-bottom: 1px solid #36363a;\r
  }\r
  .track {\r
    position: relative;\r
    flex: 1;\r
    height: 3.45em;\r
    background: repeating-linear-gradient(\r
      90deg,\r
      #36363a 0 1px,\r
      transparent 1px 25%\r
    );\r
  }\r
  .span {\r
    position: absolute;\r
    top: 20%;\r
    height: 60%;\r
    border: 1px solid currentColor;\r
    border-radius: 0.35em;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    padding: 0 0.45em;\r
    font-size: 0.91em;\r
  }\r
  .span span {\r
    color: #ededf2;\r
  }\r
  .span[aria-pressed="true"] {\r
    outline: 1px solid currentColor;\r
  }\r
  .who {\r
    width: 31%;\r
  }\r
  .duration {\r
    width: 22%;\r
  }\r
  .span {\r
    padding: 0;\r
    height: 41%;\r
    top: 29%;\r
    font-size: 0;\r
  }\r
  .track {\r
    height: 3em;\r
  }\r
  .lane {\r
    border: 0;\r
  }\r
}\r
\`\r
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
import { X } from 'lucide-react'\r
const colors = [\r
  '#44adff',\r
  '#b282ff',\r
  '#f451a5',\r
  '#ffad4f',\r
  '#3bcbba',\r
  '#65d593',\r
  '#f77961',\r
  '#8e97ff',\r
]\r
function Dot({ i = 0 }) {\r
  return <span className="mark" style={{ color: colors[i % colors.length] }} />\r
}\r
function Detail({ children, close }) {\r
  return (\r
    <div className="foot line" role="status">\r
      <span className="fill">{children}</span>\r
      <button type="button" aria-label="Close details" onClick={close}>\r
        <X size="1.2em" />\r
      </button>\r
    </div>\r
  )\r
}\r
const rows = [\r
  ['Planner', 'Plan', '0', '9', '11s', 'Issue plan'],\r
  ['Researcher', 'Research', '9', '14', '17s', 'Read brief'],\r
  ['Coder', 'Write fix', '20', '33', '40s', 'Implementation'],\r
  ['Linter', 'Lint', '52', '9', '11s', 'Static checks'],\r
  ['Test Runner', 'Run tests', '58', '20', '24s', 'Test suite'],\r
  ['Writer', 'Draft changelog', '9', '33', '40s', 'Release summary'],\r
  ['Translator', 'Translate', '42', '18', '22s', 'Localize summary'],\r
  ['Screenshot Bot', 'Screenshots', '60', '20', '24s', 'Verify UI'],\r
  ['Reviewer', 'Review', '80', '18', '22s', 'Final approval'],\r
]\r
\r
export default function CriticalPath() {\r
  const [selected, select] = useState(-1)\r
  const [saved, save] = useState(0)\r
  return (\r
    <div className="local-critical-path">\r
      <style>{styles}</style>\r
      <div className="surface">\r
        <div className="line">\r
          <div>\r
            <b>Ship v2.4</b>\r
            <br />\r
            <small>Critical path · 8 spans · {126 - saved}s vs 126s</small>\r
          </div>\r
          <button type="button" className="end" onClick={() => save(0)}>\r
            ↻ Reset\r
          </button>\r
        </div>\r
        <div className="timeline">\r
          <div className="line">\r
            <div className="who" />\r
            <div\r
              className="line fill"\r
              style={{ justifyContent: 'space-between' }}\r
            >\r
              {['0s', '30s', '1m', '1m 30s', '2m'].map((s) => (\r
                <small key={s}>{s}</small>\r
              ))}\r
            </div>\r
            <div className="duration" />\r
          </div>\r
          {rows.map(([name, label, left, width, time, note], i) => (\r
            <div key={name} className="lane line">\r
              <div className="who">\r
                <Dot i={i} /> {name}\r
              </div>\r
              <div className="track">\r
                <button\r
                  type="button"\r
                  className="span"\r
                  aria-pressed={i === selected}\r
                  onClick={() => select(i)}\r
                  title={label + ' · ' + note}\r
                  style={{\r
                    color: colors[i % 8],\r
                    backgroundColor: colors[i % 8] + '21',\r
                    width: (i === 6 ? 18 - saved / 1.22 : width) + '%',\r
                    left: (i > 6 ? Number(left) - saved / 1.22 : left) + '%',\r
                  }}\r
                >\r
                  <span>{label}</span>\r
                </button>\r
              </div>\r
              <small className="duration">{time}</small>\r
            </div>\r
          ))}\r
        </div>\r
        <label className="line foot">\r
          Shorten translation{' '}\r
          <input\r
            type="range"\r
            value={saved}\r
            min="0"\r
            max="20"\r
            onChange={(e) => save(+e.target.value)}\r
          />\r
          Save {saved}s\r
        </label>\r
        {selected >= 0 && (\r
          <Detail close={() => select(-1)}>\r
            <b>{rows[selected][1]}</b> · {rows[selected][5]}\r
          </Detail>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
const styles = /* css */ \`.local-critical-path {\r
  width: 100%;\r
  max-width: 655px;\r
  margin: auto;\r
  container-type: inline-size;\r
  font:\r
    500 11px/1.4 "Inter Variable",\r
    Inter,\r
    Arial,\r
    sans-serif;\r
  letter-spacing: -0.022em;\r
  color: #ececef;\r
  color-scheme: dark;\r
  text-align: left;\r
  --line: #343438;\r
  --shade: #2b2b2e;\r
  --gray: #a0a0a6;\r
  --blue: #57b3ff;\r
  --green: #64d991;\r
  --orange: #ffb347;\r
  --red: #f37077;\r
  * {\r
    box-sizing: border-box;\r
    min-width: 0;\r
  }\r
  .surface {\r
    background: #1d1d20;\r
    border-radius: 1em;\r
    padding: 1em;\r
    border: 1px solid #29292d;\r
    overflow-wrap: anywhere;\r
  }\r
  button,\r
  input,\r
  select,\r
  textarea {\r
    font: inherit;\r
    letter-spacing: inherit;\r
    color: inherit;\r
    border: none;\r
    background: transparent;\r
    padding: 0;\r
    text-align: inherit;\r
  }\r
  button,\r
  select {\r
    cursor: pointer;\r
    border-radius: 0.45em;\r
  }\r
  button:enabled:hover,\r
  button[aria-pressed="true"] {\r
    background-color: #ffffff12;\r
    color: white;\r
  }\r
  button:disabled {\r
    opacity: 0.52;\r
  }\r
  button:focus-visible,\r
  input:focus-visible {\r
    outline: 2px solid var(--blue);\r
  }\r
  input:not([type="checkbox"]),\r
  textarea,\r
  select {\r
    background: var(--shade);\r
    padding: 0.45em 0.7em;\r
    border-radius: 0.5em;\r
  }\r
  svg {\r
    flex-shrink: 0;\r
  }\r
  b,\r
  strong {\r
    font-weight: 620;\r
  }\r
  small {\r
    font-size: 0.87em;\r
    color: var(--gray);\r
  }\r
  .line {\r
    display: flex;\r
    align-items: center;\r
    gap: 0.6em;\r
  }\r
  .fill {\r
    flex: 1;\r
  }\r
  .end {\r
    margin-left: auto;\r
  }\r
  .chip,\r
  code,\r
  kbd {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 0.4em;\r
    padding: 0.2em 0.5em;\r
    border-radius: 0.4em;\r
    background: var(--shade);\r
    font-size: 0.88em;\r
  }\r
  .cta,\r
  .cta:enabled:hover {\r
    background: #f2f2f3;\r
    color: #151518;\r
    padding: 0.5em 0.85em;\r
    font-weight: 600;\r
  }\r
  .foot {\r
    border-top: 1px solid var(--line);\r
    margin-top: 0.8em;\r
    padding-top: 0.85em;\r
  }\r
  .meter i {\r
    display: block;\r
    height: 100%;\r
    border-radius: inherit;\r
  }\r
  .cols {\r
    display: grid;\r
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));\r
    gap: 0.8em;\r
  }\r
  .mark {\r
    display: inline-block;\r
    flex-shrink: 0;\r
    width: 0.68em;\r
    height: 0.68em;\r
    border-radius: 2px;\r
    background: currentColor;\r
  }\r
  @container (max-width:440px) {\r
    .surface {\r
      font-size: min(11px, 4cqw);\r
      padding: 0.8em;\r
    }\r
    .line {\r
      gap: 0.4em;\r
    }\r
    .cols {\r
      gap: 0.4em;\r
    }\r
  }\r
  .timeline {\r
    font-size: min(11px, 2.8cqw);\r
  }\r
  .who {\r
    width: 20%;\r
  }\r
  .duration {\r
    width: 10%;\r
    text-align: right;\r
  }\r
  .lane {\r
    border-bottom: 1px solid #36363a;\r
  }\r
  .track {\r
    position: relative;\r
    flex: 1;\r
    height: 3.45em;\r
    background: repeating-linear-gradient(\r
      90deg,\r
      #36363a 0 1px,\r
      transparent 1px 25%\r
    );\r
  }\r
  .span {\r
    position: absolute;\r
    top: 20%;\r
    height: 60%;\r
    border: 1px solid currentColor;\r
    border-radius: 0.35em;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    padding: 0 0.45em;\r
    font-size: 0.91em;\r
  }\r
  .span span {\r
    color: #ededf2;\r
  }\r
  .span[aria-pressed="true"] {\r
    outline: 1px solid currentColor;\r
  }\r
  .track {\r
    height: 2.65em;\r
  }\r
  .span {\r
    font-size: 0.85em;\r
  }\r
}\r
\`\r
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const marks = {
  figma:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',
  'linear-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',
  'vercel-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E',
  framer:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20d%3D%22M0%200h256v128H128zm0%20128h128l128%20128H128v128L0%20256z%22%2F%3E%3C%2Fsvg%3E',
  'loom-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23625df5%22%20d%3D%22M256%20113.765h-74.858l64.83-37.43l-14.237-24.667l-64.83%2037.43l37.421-64.825l-24.667-14.246l-37.421%2064.826V0h-28.476v74.86L76.326%2010.027L51.667%2024.266L89.096%2089.09L24.265%2051.668l-14.238%2024.66l64.83%2037.43H0v28.477h74.85l-64.823%2037.43l14.238%2024.667l64.824-37.423l-37.43%2064.825l24.667%2014.239l37.429-64.832V256h28.476v-74.853l37.422%2064.826l24.665-14.239l-37.428-64.832l64.83%2037.43l14.24-24.667l-64.825-37.423h74.85v-28.477zM128%20166.73c-21.472%200-38.876-17.403-38.876-38.876S106.528%2088.977%20128%2088.977s38.875%2017.404%2038.875%2038.876c0%2021.473-17.403%2038.876-38.875%2038.876%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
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
export default function DataTable({ onAction }) {
  const marks = [
    logo('figma'),
    logo('linear-icon'),
    logo('vercel-icon'),
    logo('framer'),
    logo('loom-icon'),
  ]
  const initial = [
    ['Figma', 'Design', 'figma.com', 'Mar 12, 2026'],
    ['Linear', 'Issue tracking', 'linear.app', 'Apr 8, 2026'],
    ['Vercel', 'Hosting', 'vercel.com', 'May 6, 2026'],
    ['Framer', 'Website', 'framer.com', 'Sep 28, 2026'],
    ['Loom', 'Video', 'loom.com', 'Nov 18, 2026'],
  ]
  const [history, H] = useState([initial]),
    [at, A] = useState(0),
    [sel, S] = useState([])
  const rows = history[at]
  function save(next) {
    H([...history.slice(0, at + 1), next])
    A(at + 1)
    S([])
    onAction?.(next)
  }
  function edit(i, j, text) {
    const next = rows.map((r) => r.slice())
    text
      .trimEnd()
      .split('\\n')
      .forEach((line, k) =>
        line.split('\\t').forEach((cell, n) => {
          if (n + j < 4) (next[i + k] ??= ['', '', '', ''])[n + j] = cell
        }),
      )
    save(next)
  }
  return (
    <div className="ex-data-table" style={{ width: '100%', maxWidth: 760 }}>
      <style>{\`.ex-data-table{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-data-table *{box-sizing:border-box;min-width:0}
.ex-data-table :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-data-table :is(button,select,summary){cursor:pointer}
.ex-data-table button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-data-table button:hover,.ex-data-table button[aria-pressed=true]{background:#8883}
.ex-data-table button:disabled{opacity:.4;cursor:default}
.ex-data-table .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-data-table .primary:hover{opacity:.84}
.ex-data-table .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-data-table .r+.r{margin-top:9px}
.ex-data-table .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-data-table .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-data-table .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-data-table .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-data-table .tabs button[aria-pressed=true],.ex-data-table .tabs button:hover{color:inherit;background:#8883}
.ex-data-table small,.ex-data-table .quiet{color:var(--dim);font-weight:430}
.ex-data-table small{font-size:11.5px}
.ex-data-table .push{margin-left:auto}
.ex-data-table .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-data-table hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-data-table progress{accent-color:var(--blue)}
.ex-data-table :is(h2,h3,p){margin:0}
.ex-data-table button svg{flex:none}
.ex-data-table option{background:var(--plate)}
@container(max-width:620px){.ex-data-table .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-data-table .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-data-table *{animation:none!important;transition:none!important}}
.ex-data-table table{width:100%;min-width:570px;border-collapse:collapse;text-align:left}.ex-data-table th,.ex-data-table td{padding:5px;border-bottom:1px solid var(--line)}.ex-data-table th{color:var(--dim);font-weight:500}.ex-data-table td input:not([type=checkbox]){width:100%;background:none;border:0;padding:6px}\`}</style>
      <div className="box">
        <Row>
          <Tag>▤</Tag>
          <b>Design Stack</b>
          <button className="push" disabled={!at} onClick={() => A(at - 1)}>
            ↶
          </button>
          <button disabled={at >= history.length - 1} onClick={() => A(at + 1)}>
            ↷
          </button>
        </Row>
        <hr />
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    checked={!!rows.length && rows.length === sel.length}
                    onChange={(e) =>
                      S(e.target.checked ? rows.map((_, i) => i) : [])
                    }
                  />
                </th>
                {['Tool', 'Category', 'Website', 'Renews'].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={i}
                  style={{ background: sel.includes(i) ? '#4baafa1a' : '' }}
                >
                  <td>
                    <input
                      type="checkbox"
                      aria-label={'Select ' + r[0]}
                      checked={sel.includes(i)}
                      onChange={() =>
                        S(
                          sel.includes(i)
                            ? sel.filter((x) => x !== i)
                            : [...sel, i],
                        )
                      }
                    />
                  </td>
                  {r.map((c, j) => (
                    <td key={j}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        {j === 0 && marks[i]}
                        <input
                          key={at + '-' + j}
                          aria-label={'Row ' + i + ' column ' + j}
                          defaultValue={c}
                          onPaste={(e) => {
                            const t = e.clipboardData.getData('text')
                            if (t.includes('\\t')) {
                              e.preventDefault()
                              edit(i, j, t)
                            }
                          }}
                          onBlur={(e) => {
                            if (e.target.value !== c) edit(i, j, e.target.value)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') e.target.blur()
                          }}
                          style={{
                            color:
                              j === 1
                                ? [
                                    '#c790fb',
                                    '#60aff3',
                                    '#aaa',
                                    '#ec78bb',
                                    '#54c195',
                                  ][i % 5]
                                : undefined,
                          }}
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <br />
        <Row>
          <button onClick={() => save([...rows, ['New tool', '', '', '']])}>
            ＋ Add row
          </button>
          {!!sel.length && (
            <button
              onClick={() => save(rows.filter((_, i) => !sel.includes(i)))}
            >
              Remove selected
            </button>
          )}
          <small className="push">Click a cell to edit</small>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { CalendarDays } from 'lucide-react'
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
export default function DateRangePicker({ onAction }) {
  const [left, L] = useState(10),
    [range, R] = useState([13, 42]),
    [preset, P] = useState(3),
    [compare, C] = useState(0),
    [pending, B] = useState(null),
    [hover, H] = useState(null),
    [saved, S] = useState(false)
  const date = (i) => new Date(2026, 10, i)
  const fmt = (i) =>
    date(i).toLocaleDateString('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  const shown =
    pending === null ? range : [pending, hover ?? pending].sort((a, b) => a - b)
  function pick(i) {
    S(false)
    P(-1)
    if (pending === null) {
      B(i)
      H(i)
    } else {
      R([pending, i].sort((a, b) => a - b))
      B(null)
    }
  }
  return (
    <div
      className="ex-date-range-picker"
      style={{ width: '100%', maxWidth: 625 }}
    >
      <style>{\`.ex-date-range-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-date-range-picker *{box-sizing:border-box;min-width:0}
.ex-date-range-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-date-range-picker :is(button,select,summary){cursor:pointer}
.ex-date-range-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-date-range-picker button:hover,.ex-date-range-picker button[aria-pressed=true]{background:#8883}
.ex-date-range-picker button:disabled{opacity:.4;cursor:default}
.ex-date-range-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-date-range-picker .primary:hover{opacity:.84}
.ex-date-range-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-date-range-picker .r+.r{margin-top:9px}
.ex-date-range-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-date-range-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-date-range-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-date-range-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-date-range-picker .tabs button[aria-pressed=true],.ex-date-range-picker .tabs button:hover{color:inherit;background:#8883}
.ex-date-range-picker small,.ex-date-range-picker .quiet{color:var(--dim);font-weight:430}
.ex-date-range-picker small{font-size:11.5px}
.ex-date-range-picker .push{margin-left:auto}
.ex-date-range-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-date-range-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-date-range-picker progress{accent-color:var(--blue)}
.ex-date-range-picker :is(h2,h3,p){margin:0}
.ex-date-range-picker button svg{flex:none}
.ex-date-range-picker option{background:var(--plate)}
@container(max-width:620px){.ex-date-range-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-date-range-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-date-range-picker *{animation:none!important;transition:none!important}}
.ex-date-range-picker .picker-grid{display:grid;grid-template-columns:100px 1fr 1fr;gap:10px}.ex-date-range-picker .days{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-top:10px}.ex-date-range-picker .picker-grid button{background:transparent;border:0;padding:5px;font-size:12px}.ex-date-range-picker .days button.primary{background:#f4f4f4;color:#111}@container(max-width:550px){.ex-date-range-picker .picker-grid{grid-template-columns:1fr}}\`}</style>
      <div className="box">
        <Row>
          <CalendarDays size={17} />
          {fmt(shown[0])} – {fmt(shown[1])}
          <button className="push" onClick={() => L(left - 1)}>
            ‹
          </button>
          <button onClick={() => L(left + 1)}>›</button>
        </Row>
        <hr />
        <div className="picker-grid">
          <div>
            {[
              'Today',
              'Yesterday',
              'Last 7 days',
              'Last 30 days',
              'Last 90 days',
              'This month',
              'Last month',
            ].map((t, i) => (
              <button
                key={t}
                aria-pressed={preset === i}
                onClick={() => {
                  S(false)
                  B(null)
                  L(i === 4 ? 8 : 10)
                  P(i)
                  R(
                    [
                      [42, 42],
                      [41, 41],
                      [36, 42],
                      [13, 42],
                      [-47, 42],
                      [31, 42],
                      [1, 30],
                    ][i],
                  )
                }}
              >
                {t}
              </button>
            ))}
          </div>
          {[left, left + 1].map((m) => {
            const first = new Date(2026, m, 1)
            const n = Math.round((first - date(1)) / 86400000) + 1
            return (
              <div key={m}>
                <center>{fmt(n)}</center>
                <div className="days">
                  {'MTWTFSS'.split('').map((x, i) => (
                    <small key={i}>{x}</small>
                  ))}
                  {Array.from(
                    { length: new Date(2026, m + 1, 0).getDate() },
                    (_, i) => (
                      <button
                        key={i}
                        onMouseEnter={() => H(n + i)}
                        onClick={() => pick(n + i)}
                        className={shown.includes(n + i) ? 'primary' : ''}
                        aria-pressed={n + i >= shown[0] && n + i <= shown[1]}
                        style={{
                          gridColumnStart:
                            i === 0
                              ? ((first.getDay() + 6) % 7) + 1
                              : undefined,
                        }}
                      >
                        {i + 1}
                      </button>
                    ),
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <hr />
        <Row>
          <Tabs
            names="Off|Previous period|Previous year"
            value={compare}
            set={C}
          />
          <button
            className="primary push"
            onClick={() => {
              S(true)
              onAction?.({ range, compare })
            }}
            disabled={pending !== null}
          >
            {saved ? 'Applied ✓' : 'Apply'}
          </button>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
