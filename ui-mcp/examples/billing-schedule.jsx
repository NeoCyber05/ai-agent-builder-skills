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
export default function BillingSchedule({ onAction }) {
  const [date, D] = useState('2026-01-01'),
    [duration, T] = useState('Milestone'),
    [rows, R] = useState([{ name: 'Set-up fee', repeats: 1, price: 4999 }]),
    [discount, S] = useState(null),
    [min, M] = useState(null)
  const amount = (first) =>
    Math.max(
      +min,
      rows.reduce((n, r) => n + r.price * (first ? 1 : r.repeats), 0) *
        (1 - discount / 100),
    ).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  function update(i, key, val) {
    R(rows.map((r, j) => (i === j ? { ...r, [key]: val } : r)))
  }
  return (
    <div
      className="ex-billing-schedule"
      style={{ width: '100%', maxWidth: 580 }}
    >
      <style>{`.ex-billing-schedule{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-billing-schedule *{box-sizing:border-box;min-width:0}
.ex-billing-schedule :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-billing-schedule :is(button,select,summary){cursor:pointer}
.ex-billing-schedule button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-billing-schedule button:hover,.ex-billing-schedule button[aria-pressed=true]{background:#8883}
.ex-billing-schedule button:disabled{opacity:.4;cursor:default}
.ex-billing-schedule .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-billing-schedule .primary:hover{opacity:.84}
.ex-billing-schedule .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-billing-schedule .r+.r{margin-top:9px}
.ex-billing-schedule .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-billing-schedule .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-billing-schedule .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-billing-schedule .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-billing-schedule .tabs button[aria-pressed=true],.ex-billing-schedule .tabs button:hover{color:inherit;background:#8883}
.ex-billing-schedule small,.ex-billing-schedule .quiet{color:var(--dim);font-weight:430}
.ex-billing-schedule small{font-size:11.5px}
.ex-billing-schedule .push{margin-left:auto}
.ex-billing-schedule .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-billing-schedule hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-billing-schedule progress{accent-color:var(--blue)}
.ex-billing-schedule :is(h2,h3,p){margin:0}
.ex-billing-schedule button svg{flex:none}
.ex-billing-schedule option{background:var(--plate)}
@container(max-width:620px){.ex-billing-schedule .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-billing-schedule .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-billing-schedule *{animation:none!important;transition:none!important}}
.ex-billing-schedule label>*{width:100%;display:block;margin-top:5px}.ex-billing-schedule .line{display:grid;grid-template-columns:1.4fr 1fr 1fr 28px;gap:5px;align-items:center;margin-bottom:10px}.ex-billing-schedule .line input{background:none;border-color:transparent;padding-inline:4px}`}</style>
      <div className="box">
        <b>Create a billing schedule</b>
        <p style={{ margin: '8px 0 17px' }}>
          Build-out phase　
          <small>
            {date}　→　{duration}
          </small>
        </p>
        <Grid>
          <label>
            Start date
            <input
              type="date"
              value={date}
              onChange={(e) => D(e.target.value)}
            />
          </label>
          <label>
            Duration
            <select value={duration} onChange={(e) => T(e.target.value)}>
              <option>Milestone</option>
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
          </label>
        </Grid>
        <hr />
        <div className="line">
          <small>NAME</small>
          <small>REPEATS</small>
          <small>PRICE ($)</small>
        </div>
        {rows.map((r, i) => (
          <div className="line" key={i}>
            {Object.keys(r).map((key) => (
              <input
                key={key}
                aria-label={key}
                type={key === 'name' ? 'text' : 'number'}
                min={0}
                value={r[key]}
                onChange={(e) => update(i, key, e.target.value)}
              />
            ))}
            <button
              aria-label="Remove product"
              onClick={() => R(rows.filter((_, j) => j !== i))}
            >
              ×
            </button>
          </div>
        ))}
        <Row>
          <button
            onClick={() =>
              R([...rows, { name: 'Product', repeats: 1, price: 100 }])
            }
          >
            ＋ Add product
          </button>
          <button
            className="push"
            onClick={() => S(discount === null ? 10 : null)}
          >
            Discount %
          </button>
          <button onClick={() => M(min === null ? 100 : null)}>
            Minimum $
          </button>
        </Row>
        {discount !== null && (
          <label>
            Discount %
            <input
              type="number"
              min="0"
              max="100"
              value={discount}
              onChange={(e) => S(Math.min(100, e.target.value))}
            />
          </label>
        )}
        {min !== null && (
          <label>
            Minimum $
            <input
              type="number"
              value={min}
              onChange={(e) => M(e.target.value)}
            />
          </label>
        )}
        <hr />
        <Row>
          <small>First invoice</small>
          <b>{amount(true)}</b>
          <small className="push">Phase total</small>
          <b>{amount(false)}</b>
        </Row>
      </div>
    </div>
  )
}
