'use client'
import React, { useState } from 'react'
import { Grid3X3, Grid2X2, Paperclip } from 'lucide-react'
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
export default function CollaborationStream({ onAction }) {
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
  const [tab, T] = useState(0)
  const people = ['You', 'Writer', 'Orchestrator', 'Coder']
  return (
    <div
      className="ex-collaboration-stream"
      style={{ width: '100%', maxWidth: 530 }}
    >
      <style>{`.ex-collaboration-stream{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-collaboration-stream *{box-sizing:border-box;min-width:0}
.ex-collaboration-stream :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-collaboration-stream :is(button,select,summary){cursor:pointer}
.ex-collaboration-stream button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-collaboration-stream button:hover,.ex-collaboration-stream button[aria-pressed=true]{background:#8883}
.ex-collaboration-stream button:disabled{opacity:.4;cursor:default}
.ex-collaboration-stream .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-collaboration-stream .primary:hover{opacity:.84}
.ex-collaboration-stream .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-collaboration-stream .r+.r{margin-top:9px}
.ex-collaboration-stream .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-collaboration-stream .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-collaboration-stream .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-collaboration-stream .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-collaboration-stream .tabs button[aria-pressed=true],.ex-collaboration-stream .tabs button:hover{color:inherit;background:#8883}
.ex-collaboration-stream small,.ex-collaboration-stream .quiet{color:var(--dim);font-weight:430}
.ex-collaboration-stream small{font-size:11.5px}
.ex-collaboration-stream .push{margin-left:auto}
.ex-collaboration-stream .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-collaboration-stream hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-collaboration-stream progress{accent-color:var(--blue)}
.ex-collaboration-stream :is(h2,h3,p){margin:0}
.ex-collaboration-stream button svg{flex:none}
.ex-collaboration-stream option{background:var(--plate)}
@container(max-width:620px){.ex-collaboration-stream .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-collaboration-stream .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-collaboration-stream *{animation:none!important;transition:none!important}}
.ex-collaboration-stream .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-collaboration-stream .line+.line{border-top:1px solid var(--line)}.ex-collaboration-stream button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-collaboration-stream .strip{overflow:auto}.ex-collaboration-stream .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-collaboration-stream .msg{border-left:1px solid #8884;padding:15px;margin-left:8px}.ex-collaboration-stream .quote{background:#8882;border-radius:7px;padding:8px;margin:8px 0}.ex-collaboration-stream .msg button{margin-top:8px}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Live</b>
          <Tabs
            names="Everyone|You|Writer|Orchestrator|Coder"
            value={tab}
            set={T}
          />
        </Row>
        <hr />
        {[
          'Check plan limits before we ship.',
          'Copy for the three plans is ready in Notion. Free says no seat limit.',
          'Here is everything you need – copy, prices and the Figma frames.',
          'Updating the pricing table now.',
        ].map(
          (s, i) =>
            (tab === 0 || i === tab - 1) && (
              <div className="msg" key={s}>
                <Row>
                  <Grid2X2 size={14} color={colors[i]} />
                  <b>{people[i]}</b>
                  <small className="push">14:0{i}</small>
                </Row>
                <div className="quote">
                  To{' '}
                  <Tag color={colors[(i + 1) % 4]}>{people[(i + 1) % 4]}</Tag>
                  <p>
                    {
                      [
                        'Check plans',
                        'Draft the copy',
                        'Handoff',
                        'Code changes',
                      ][i]
                    }
                  </p>
                </div>
                <p>{s}</p>
                <button onClick={() => pick(i)}>
                  <Paperclip size={13} />
                  {
                    [
                      'limits.md',
                      'plans-copy.md',
                      'Pricing / Desktop',
                      'pricing.tsx',
                    ][i]
                  }
                </button>
                {at === i && (
                  <pre>
                    {
                      [
                        'Free · 10 seats',
                        'Pro · $19 monthly',
                        '1280 × 840',
                        'const seats = 10',
                      ][i]
                    }
                  </pre>
                )}
              </div>
            ),
        )}
      </div>
    </div>
  )
}
