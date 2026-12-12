'use client'
import React, { useState } from 'react'
import { Grid3X3, Sparkle } from 'lucide-react'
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
export default function AgentFindings({ onAction }) {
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
  const people = ['Auditor', 'Fuzzer', 'Prover', 'Gas review']
  const findings = [
    'totalSupply can differ from the sum of balances',
    'Owner can mint without a cap',
    'Loop reads storage on every pass',
    'Return value of transfer not checked',
  ]
  return (
    <div className="ex-agent-findings" style={{ width: '100%', maxWidth: 680 }}>
      <style>{`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-findings *{box-sizing:border-box;min-width:0}
.ex-agent-findings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-findings :is(button,select,summary){cursor:pointer}
.ex-agent-findings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-findings button:hover,.ex-agent-findings button[aria-pressed=true]{background:#8883}
.ex-agent-findings button:disabled{opacity:.4;cursor:default}
.ex-agent-findings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-findings .primary:hover{opacity:.84}
.ex-agent-findings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-findings .r+.r{margin-top:9px}
.ex-agent-findings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-findings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-findings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-findings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-findings .tabs button[aria-pressed=true],.ex-agent-findings .tabs button:hover{color:inherit;background:#8883}
.ex-agent-findings small,.ex-agent-findings .quiet{color:var(--dim);font-weight:430}
.ex-agent-findings small{font-size:11.5px}
.ex-agent-findings .push{margin-left:auto}
.ex-agent-findings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-findings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-findings progress{accent-color:var(--blue)}
.ex-agent-findings :is(h2,h3,p){margin:0}
.ex-agent-findings button svg{flex:none}
.ex-agent-findings option{background:var(--plate)}
@container(max-width:620px){.ex-agent-findings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-findings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-findings *{animation:none!important;transition:none!important}}
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Verification</b>
          <small>32 of 64 checks</small>
          <span className="push" />
          <Tag color="#fa8061">2 critical</Tag>
          <Tag color="#faa527">2 warnings</Tag>
        </Row>
        <hr />
        {people.map((s, i) => (
          <button
            className="line"
            key={s}
            aria-pressed={at === i}
            onClick={() => pick(i)}
          >
            <Sparkle size={15} color={colors[i]} />
            <span>
              {s}
              <br />
              <small>
                {
                  [
                    'Checking access control on mint',
                    'Shrinking a failing case',
                    'Checking balance conservation',
                    'Checking loop costs',
                  ][i]
                }
              </small>
            </span>
            <div className="push" style={{ width: '24%' }}>
              <Meter v={[46, 50, 42, 70][i]} />
            </div>
            <small>{['11/24', '9/18', '5/12', '7/10'][i]}</small>
          </button>
        ))}
        <hr />
        <small>LATEST FINDINGS</small>
        {findings.map(
          (s, i) =>
            (at < 0 || [2, 0, 3, 1][i] === at) && (
              <details key={s}>
                <summary style={{ padding: '10px 0' }}>
                  <Tag color={colors[(i % 2) + 2]}>{i % 2 ? '!' : '×'}</Tag> {s}
                </summary>
                <small>
                  {people[[2, 0, 3, 1][i]]} · Token.sol · line {24 + i * 15}
                </small>
              </details>
            ),
        )}
      </div>
    </div>
  )
}
