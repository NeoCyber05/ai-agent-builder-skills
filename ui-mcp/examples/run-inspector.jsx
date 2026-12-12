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
export default function RunInspector({ onAction }) {
  const [active, A] = useState(null)
  const names = [
    'Launch lead',
    'Researcher',
    'Writer',
    'Release',
    'Support lead',
    'Ops',
    'Designer',
  ]
  const steps = [
    'Plan launch',
    'Compare pricing',
    'Write copy',
    'Merge checkout fix',
    'Refund customer',
    'Rotate credentials',
    'Prepare assets',
  ]
  const [statuses, S] = useState([
    'Running',
    'Running',
    'Running',
    'Needs you',
    'Needs you',
    'Failed',
    'Done',
  ])
  const colors = {
    'Needs you': '#dfab53',
    Running: '#51aaff',
    Failed: '#ef725a',
    Done: '#4acb8b',
  }
  function resolve(i) {
    S(
      statuses.map((s, j) =>
        j === i ? (s === 'Running' ? 'Done' : 'Running') : s,
      ),
    )
    A(null)
    onAction?.(i)
  }
  return (
    <div className="ex-run-inspector" style={{ width: '100%', maxWidth: 970 }}>
      <style>{`.ex-run-inspector{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-run-inspector *{box-sizing:border-box;min-width:0}
.ex-run-inspector :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-run-inspector :is(button,select,summary){cursor:pointer}
.ex-run-inspector button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-run-inspector button:hover,.ex-run-inspector button[aria-pressed=true]{background:#8883}
.ex-run-inspector button:disabled{opacity:.4;cursor:default}
.ex-run-inspector .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-run-inspector .primary:hover{opacity:.84}
.ex-run-inspector .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-run-inspector .r+.r{margin-top:9px}
.ex-run-inspector .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-run-inspector .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-run-inspector .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-run-inspector .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-run-inspector .tabs button[aria-pressed=true],.ex-run-inspector .tabs button:hover{color:inherit;background:#8883}
.ex-run-inspector small,.ex-run-inspector .quiet{color:var(--dim);font-weight:430}
.ex-run-inspector small{font-size:11.5px}
.ex-run-inspector .push{margin-left:auto}
.ex-run-inspector .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-run-inspector hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-run-inspector progress{accent-color:var(--blue)}
.ex-run-inspector :is(h2,h3,p){margin:0}
.ex-run-inspector button svg{flex:none}
.ex-run-inspector option{background:var(--plate)}
@container(max-width:620px){.ex-run-inspector .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-run-inspector .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-run-inspector *{animation:none!important;transition:none!important}}
`}</style>
      <b>✦　Launch the new pricing page by Friday</b>
      <hr />
      <Grid n={6}>
        {[
          'Duration',
          'Cost',
          'Tokens',
          'Model calls',
          'Tool calls',
          'Limits',
        ].map((t, i) => (
          <div key={t}>
            <small>{t}</small>
            <h3>{['1m 22s', '$0.42', '106k', 5, 14, 1][i]}</h3>
          </div>
        ))}
      </Grid>
      <br />
      {[
        [0, 5],
        [1, 2, 3],
      ].map((group, j) => (
        <React.Fragment key={j}>
          {!!j && (
            <div
              style={{
                height: 32,
                border: '1px solid #3798fa',
                margin: '0 17%',
                borderBottom: 0,
              }}
            />
          )}
          <Grid n={group.length}>
            {group.map((i) => (
              <div className="box" key={i}>
                <button
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => A(active === i ? null : i)}
                >
                  {names[i]}
                  <Tag color={colors[statuses[i]]}>{statuses[i]}</Tag>
                </button>
                <small>{steps[i]}</small>
                <hr />
                {['Load context', 'Inspect files', 'Prepare result'].map(
                  (t, j) => (
                    <Row key={t}>
                      <small>{t}</small>
                      <div style={{ width: '24%', marginLeft: 'auto' }}>
                        <Meter v={32 + j * 22 - i * 3} />
                      </div>
                      {j + 2}.{i}s
                    </Row>
                  ),
                )}
                {active === i && (
                  <>
                    <hr />
                    <code>
                      Trace #0{i} · {steps[i]}
                    </code>
                    <button onClick={() => resolve(i)}>Continue</button>
                  </>
                )}
              </div>
            ))}
          </Grid>
        </React.Fragment>
      ))}
    </div>
  )
}
