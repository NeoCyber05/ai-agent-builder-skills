'use client'
import React, { useState } from 'react'
import { Grid3X3, Circle } from 'lucide-react'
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
export default function SelfReviewLoop({ onAction }) {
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
  const round = at < 0 ? 2 : at,
    scores = [58, 74, 91]
  return (
    <div
      className="ex-self-review-loop"
      style={{ width: '100%', maxWidth: 680 }}
    >
      <style>{`.ex-self-review-loop{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-self-review-loop *{box-sizing:border-box;min-width:0}
.ex-self-review-loop :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-self-review-loop :is(button,select,summary){cursor:pointer}
.ex-self-review-loop button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-self-review-loop button:hover,.ex-self-review-loop button[aria-pressed=true]{background:#8883}
.ex-self-review-loop button:disabled{opacity:.4;cursor:default}
.ex-self-review-loop .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-self-review-loop .primary:hover{opacity:.84}
.ex-self-review-loop .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-self-review-loop .r+.r{margin-top:9px}
.ex-self-review-loop .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-self-review-loop .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-self-review-loop .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-self-review-loop .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-self-review-loop .tabs button[aria-pressed=true],.ex-self-review-loop .tabs button:hover{color:inherit;background:#8883}
.ex-self-review-loop small,.ex-self-review-loop .quiet{color:var(--dim);font-weight:430}
.ex-self-review-loop small{font-size:11.5px}
.ex-self-review-loop .push{margin-left:auto}
.ex-self-review-loop .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-self-review-loop hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-self-review-loop progress{accent-color:var(--blue)}
.ex-self-review-loop :is(h2,h3,p){margin:0}
.ex-self-review-loop button svg{flex:none}
.ex-self-review-loop option{background:var(--plate)}
@container(max-width:620px){.ex-self-review-loop .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-self-review-loop .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-self-review-loop *{animation:none!important;transition:none!important}}
.ex-self-review-loop .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-self-review-loop .line+.line{border-top:1px solid var(--line)}.ex-self-review-loop button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-self-review-loop .strip{overflow:auto}.ex-self-review-loop .dot{width:7px;height:7px;border-radius:2px;flex:none}`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Self-review</b>
          <small>Launch email for Pricing v2</small>
          <span className="push" />
          <Tag color="#2abd77">
            {round === 2 ? 'Passed in 3 rounds' : 'Revision ' + (round + 1)}
          </Tag>
        </Row>
        <hr />
        <Grid>
          <div
            style={{
              position: 'relative',
              maxWidth: 240,
              margin: 'auto',
              width: '100%',
            }}
          >
            <svg viewBox="0 0 200 200">
              {scores.map((s, i) => (
                <circle
                  key={s}
                  cx={100}
                  cy={100}
                  r={65 + i * 12}
                  fill="none"
                  stroke={i > round ? '#8883' : colors[i % 2]}
                  strokeWidth="4"
                  strokeDasharray={s + ' 100'}
                  pathLength="100"
                  transform="rotate(-90 100 100)"
                />
              ))}
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeContent: 'center',
                textAlign: 'center',
              }}
            >
              <b className="big">{scores[round]}</b>
              {round === 2 ? 'Passed' : 'Review'}
            </div>
          </div>
          <div>
            <Row>
              <Tag>Writer</Tag>
              <Tag color={colors[1]}>Critic</Tag>
            </Row>
            {[
              'Too long, no price in the subject',
              'Tone too formal for our list',
              'Clear, on brand, one call to action',
            ].map((s, i) => (
              <button
                className="line"
                aria-pressed={round === i}
                key={s}
                onClick={() => pick(i)}
              >
                <Circle size={13} color={i === 2 ? '#2abd77' : colors[1]} />
                {s}
                <b className="push">{scores[i]}</b>
              </button>
            ))}
            <hr />
            <small>
              {
                [
                  'Our new pricing options are here',
                  'Introducing the new $19 plan',
                  'Meet Pro. More room for $19.',
                ][round]
              }
            </small>
          </div>
        </Grid>
      </div>
    </div>
  )
}
