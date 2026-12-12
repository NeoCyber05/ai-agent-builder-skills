'use client'
import React, { useState } from 'react'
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
export default function InvoiceCredit({ onAction }) {
  const [view, V] = useState(0),
    [sel, S] = useState([0]),
    [saved, D] = useState(false)
  const products = [
    ['Platform subscription', 4999],
    ['Team seats', 3200],
    ['Data processing', 3160.68],
  ]
  const money = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  const total = products.reduce(
    (n, [, v], i) => (!view || sel.includes(i) ? n + v : n),
    0,
  )
  return (
    <div className="ex-invoice-credit" style={{ width: '100%', maxWidth: 760 }}>
      <style>{`.ex-invoice-credit{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-invoice-credit *{box-sizing:border-box;min-width:0}
.ex-invoice-credit :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-invoice-credit :is(button,select,summary){cursor:pointer}
.ex-invoice-credit button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-invoice-credit button:hover,.ex-invoice-credit button[aria-pressed=true]{background:#8883}
.ex-invoice-credit button:disabled{opacity:.4;cursor:default}
.ex-invoice-credit .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-invoice-credit .primary:hover{opacity:.84}
.ex-invoice-credit .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-invoice-credit .r+.r{margin-top:9px}
.ex-invoice-credit .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-invoice-credit .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-invoice-credit .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-invoice-credit .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-invoice-credit .tabs button[aria-pressed=true],.ex-invoice-credit .tabs button:hover{color:inherit;background:#8883}
.ex-invoice-credit small,.ex-invoice-credit .quiet{color:var(--dim);font-weight:430}
.ex-invoice-credit small{font-size:11.5px}
.ex-invoice-credit .push{margin-left:auto}
.ex-invoice-credit .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-invoice-credit hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-invoice-credit progress{accent-color:var(--blue)}
.ex-invoice-credit :is(h2,h3,p){margin:0}
.ex-invoice-credit button svg{flex:none}
.ex-invoice-credit option{background:var(--plate)}
@container(max-width:620px){.ex-invoice-credit .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-invoice-credit .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-invoice-credit *{animation:none!important;transition:none!important}}
`}</style>
      <Row>
        <Tabs names="Invoice|Credit note" value={view} set={V} />
        <button className="push" onClick={() => window.print()}>
          Print
        </button>
        <button
          disabled={!total}
          onClick={() => {
            if (view) {
              D(true)
              onAction?.(sel)
            } else V(1)
          }}
        >
          {view
            ? saved
              ? 'Credit recorded'
              : 'Issue credit'
            : 'Credit invoice'}
        </button>
      </Row>
      <br />
      <div className="box">
        <Row>
          <b className="big">
            {view ? '−' : ''}
            {money(total)}
          </b>
          <b className="push">● Lumen Labs, Inc.</b>
        </Row>
        <small>Due 31 Oct 2026</small>
        <br />
        <br />
        <Grid>
          <div>
            <small>FROM</small>
            <h3>Lumen Labs, Inc.</h3>Bristol
            <br />
            United Kingdom
          </div>
          <div>
            <small>TO</small>
            <h3>Northwind Logistics</h3>Hamburg
            <br />
            Germany
          </div>
        </Grid>
        <hr />
        <small>TERMS</small>
        <p>Invoice no　INV-2041</p>
        <p>Invoice date　1 Oct 2026</p>
        <hr />
        {products.map(([name, n], i) => (
          <label key={name} className="r">
            {!!view && (
              <input
                type="checkbox"
                checked={sel.includes(i)}
                onChange={() => {
                  D(false)
                  S(sel.includes(i) ? sel.filter((j) => j !== i) : [...sel, i])
                }}
              />
            )}
            {name}
            <b className="push">{money(n)}</b>
          </label>
        ))}
        <hr />
        <Row>
          Total<b className="push">{money(total)}</b>
        </Row>
      </div>
    </div>
  )
}
