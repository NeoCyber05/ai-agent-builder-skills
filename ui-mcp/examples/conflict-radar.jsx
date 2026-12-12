'use client'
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
      <style>{`.ex-conflict-radar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-conflict-radar .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-conflict-radar .line+.line{border-top:1px solid var(--line)}.ex-conflict-radar button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-conflict-radar .strip{overflow:auto}.ex-conflict-radar .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-conflict-radar table{border-collapse:collapse;width:100%;margin-bottom:16px}.ex-conflict-radar :is(th,td){border:1px solid var(--line);padding:8px;font-weight:500}.ex-conflict-radar td button{background:none;border:none;padding:0}.ex-conflict-radar p{margin:9px 0}`}</style>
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
