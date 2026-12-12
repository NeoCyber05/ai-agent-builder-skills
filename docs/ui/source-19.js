System.register([],(function(e,t){"use strict";return{execute:(function(){e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useEffect } from 'react'
import { Files, File } from 'lucide-react'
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
export default function Dropzone({ onAction }) {
  const [files, F] = useState([
    { name: 'Q3 Report.pdf', size: 1540000, pct: 100 },
    { name: 'Product Demo.mp4', size: 31e6, pct: 0 },
  ])
  const [drag, D] = useState(false)
  const add = (ls) => {
    const next = Array.from(ls).map((f) => ({
      name: f.name,
      size: f.size,
      pct: 0,
    }))
    F((a) => [...a, ...next])
    onAction?.(ls)
  }
  useEffect(() => {
    if (!files.some((x) => x.pct < 100 && x.size <= 25e6)) return
    const t = setTimeout(
      () =>
        F((prev) =>
          prev.map((x) =>
            x.size > 25e6 ? x : { ...x, pct: Math.min(100, x.pct + 8) },
          ),
        ),
      160,
    )
    return () => clearTimeout(t)
  }, [files])
  return (
    <div className="ex-dropzone" style={{ width: '100%', maxWidth: 450 }}>
      <style>{\`.ex-dropzone{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-dropzone *{box-sizing:border-box;min-width:0}
.ex-dropzone :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-dropzone :is(button,select,summary){cursor:pointer}
.ex-dropzone button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-dropzone button:hover,.ex-dropzone button[aria-pressed=true]{background:#8883}
.ex-dropzone button:disabled{opacity:.4;cursor:default}
.ex-dropzone .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-dropzone .primary:hover{opacity:.84}
.ex-dropzone .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-dropzone .r+.r{margin-top:9px}
.ex-dropzone .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-dropzone .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-dropzone .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-dropzone .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-dropzone .tabs button[aria-pressed=true],.ex-dropzone .tabs button:hover{color:inherit;background:#8883}
.ex-dropzone small,.ex-dropzone .quiet{color:var(--dim);font-weight:430}
.ex-dropzone small{font-size:11.5px}
.ex-dropzone .push{margin-left:auto}
.ex-dropzone .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-dropzone hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-dropzone progress{accent-color:var(--blue)}
.ex-dropzone :is(h2,h3,p){margin:0}
.ex-dropzone button svg{flex:none}
.ex-dropzone option{background:var(--plate)}
@container(max-width:620px){.ex-dropzone .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-dropzone .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-dropzone *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <label
          style={{
            display: 'grid',
            placeItems: 'center',
            gap: 8,
            padding: 28,
            border: '2px dashed #8885',
            borderRadius: 12,
            background: drag ? '#3baaff22' : '',
            cursor: 'pointer',
          }}
          onDragOver={(e) => {
            e.preventDefault()
            D(true)
          }}
          onDragLeave={() => D(false)}
          onDrop={(e) => {
            e.preventDefault()
            D(false)
            add(e.dataTransfer.files)
          }}
        >
          <Files size={28} />
          <b>Drop files here or browse</b>
          <small>Up to 25 MB each · local preview</small>
          <input
            style={{ width: '100%' }}
            type="file"
            multiple
            onChange={(e) => add(e.target.files)}
          />
        </label>
        {files.map((x, i) => (
          <div key={i}>
            <hr />
            <Row>
              <File size={17} />
              <div>
                {x.name}
                <br />
                <small>{(x.size / 1e6).toFixed(2)} MB</small>
              </div>
              <span className="push">
                {x.size > 25e6
                  ? 'Too large'
                  : x.pct === 100
                    ? '✓'
                    : x.pct + '%'}
              </span>
              <button onClick={() => F(files.filter((_, j) => i !== j))}>
                ×
              </button>
            </Row>
            {x.size <= 25e6 && x.pct < 100 && <Meter v={x.pct} />}
          </div>
        ))}
        <hr />
        <Row>
          {files.filter((x) => x.pct === 100).length} of {files.length} ready
          <button className="push" onClick={() => F([])}>
            Clear
          </button>
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { ChartColumn } from 'lucide-react'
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
export default function ExperimentCard({ onAction }) {
  const [metric, M] = useState(0),
    [winner, W] = useState(null)
  const values = [
    [4.2, 4.7],
    [28, 34],
    [23, 21],
  ][metric]
  return (
    <div
      className="ex-experiment-card"
      style={{ width: '100%', maxWidth: 380 }}
    >
      <style>{\`.ex-experiment-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-experiment-card *{box-sizing:border-box;min-width:0}
.ex-experiment-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-experiment-card :is(button,select,summary){cursor:pointer}
.ex-experiment-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-experiment-card button:hover,.ex-experiment-card button[aria-pressed=true]{background:#8883}
.ex-experiment-card button:disabled{opacity:.4;cursor:default}
.ex-experiment-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-experiment-card .primary:hover{opacity:.84}
.ex-experiment-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-experiment-card .r+.r{margin-top:9px}
.ex-experiment-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-experiment-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-experiment-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-experiment-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-experiment-card .tabs button[aria-pressed=true],.ex-experiment-card .tabs button:hover{color:inherit;background:#8883}
.ex-experiment-card small,.ex-experiment-card .quiet{color:var(--dim);font-weight:430}
.ex-experiment-card small{font-size:11.5px}
.ex-experiment-card .push{margin-left:auto}
.ex-experiment-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-experiment-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-experiment-card progress{accent-color:var(--blue)}
.ex-experiment-card :is(h2,h3,p){margin:0}
.ex-experiment-card button svg{flex:none}
.ex-experiment-card option{background:var(--plate)}
@container(max-width:620px){.ex-experiment-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-experiment-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-experiment-card *{animation:none!important;transition:none!important}}
.ex-experiment-card .box{transition:box-shadow .3s}.ex-experiment-card .box:hover{box-shadow:0 12px 35px #0003}\`}</style>
      <div className="box">
        <Row>
          <ChartColumn size={22} />
          <b>Signup button copy</b>
          <Tag color="#5dbd83">{winner || 'Running'}</Tag>
        </Row>
        <p style={{ margin: '10px 0' }}>
          <small>Day 9 of 14</small>
        </p>
        <Tabs names="Conversion|Revenue|Bounce" value={metric} set={M} />
        {['Start free trial', 'Try it free'].map((t, i) => (
          <button
            key={t}
            style={{
              width: '100%',
              display: 'block',
              marginTop: 10,
              textAlign: 'left',
            }}
            onClick={() => {
              W('Winner ' + (i ? 'B' : 'A'))
              onAction?.(i)
            }}
          >
            <Row>
              <Tag>{i ? 'B' : 'A'}</Tag>
              {t}
              <span className="push">
                {values[i]}
                {metric === 1 ? ' USD' : '%'}
              </span>
            </Row>
            <br />
            <Meter
              v={(values[i] / Math.max(...values)) * 100}
              color={i ? '#35a6ed' : '#888'}
            />
          </button>
        ))}
        <hr />
        <small>Pick a winner</small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-extraction-review {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function ExtractionReview() {
  const [field, set] = useState(0),
    [cases, save] = useState([
      'vendor_id · V-1128 → V-1182',
      'plan · Starter → Growth',
    ]),
    [doc, select] = useState(0)
  const fields = [
      'order_id',
      'product',
      'issue',
      'wants_refund',
      'email',
      'order_total',
      'photo_attached',
    ],
    values = [
      [
        '48213',
        'Glass lamp',
        'damaged',
        'true',
        'sam@ortega.example',
        '189.00',
        'Not in input',
      ],
      [
        '20418',
        'Desk',
        'late',
        'false',
        'alex@acme.example',
        '240.00',
        'Not in input',
      ],
      [
        '29105',
        'Monitor',
        'damaged',
        'true',
        'mia@acme.example',
        '300.00',
        'Not in input',
      ],
    ][doc],
    colors = [
      '#50b8ff',
      '#b686ff',
      '#46cba8',
      '#ff9830',
      '#ea5a98',
      '#aaa',
      '#aaa',
    ]
  return (
    <div className="demo-extraction-review">
      <style>{styles}</style>
      <div className="stack">
        <Tabs
          labels={['Broken lamp', 'Invoice INV-20418', 'Acme MSA v3']}
          value={doc}
          onChange={select}
        />
        <div
          className="row mobile-stack"
          style={{ gap: '6%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={colors
              .slice(0, 5)
              .map((c, j) => [
                30,
                45 + j * 3,
                37,
                18 + j * 12,
                c,
                j === field ? 2 : 1,
              ])}
          />
          <div className="grow node">
            <b>▣　Intercom</b>
            <small>　Input</small>
            <div className="tile">
              <b>My order arrived {values[2]}</b>
              <p>Sam Ortega · Order help · 2m ago</p>Hey, my order{' '}
              {values.slice(0, 3).map((v, j) => (
                <button
                  style={{ color: colors[j] }}
                  key={v}
                  aria-pressed={field === j}
                  onClick={() => set(j)}
                >
                  {v}
                </button>
              ))}
              .{' '}
              {doc === 1
                ? 'When will it arrive?'
                : 'I’d like my money back please.'}
              <p style={{ color: colors[4] }}>Contact {values[4]}</p>
            </div>
          </div>
          <div className="node grow stack">
            <b>⠿　Field extractor</b>
            <small>Typed output · 5/7 from input</small>
            {fields.map((x, j) => (
              <button
                key={x}
                className="row wrap"
                aria-pressed={field === j}
                onClick={() => set(j)}
              >
                <span style={{ color: colors[j] }}>{x}</span>
                <span className="end">{values[j]}</span>
              </button>
            ))}
          </div>
          <div className="node grow stack">
            <small>{fields[field]}</small>
            <b>{values[field]}</b>Where it came from
            <div className="tile">
              {field === 6
                ? 'Unknown'
                : field === 5
                  ? 'Orders'
                  : 'Intercom · Order help'}
            </div>
            <button onClick={() => set((field + 1) % 7)}>✓ Looks right</button>
            <button
              onClick={() =>
                save([...cases, fields[field] + ' · ' + values[field]])
              }
            >
              ⚐ Mark as wrong
            </button>
          </div>
        </div>
        <div className="panel stack">
          <b>Failure cases　{cases.length}</b>
          {cases.map((s, j) => (
            <small key={j}>{s}</small>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-fallback-chain {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
function usePlayback(start, total, ms = 1000) {
  const [step, setStep] = React.useState(start),
    [playing, setPlaying] = React.useState(true)
  React.useEffect(() => {
    if (playing && step < total) {
      const t = setTimeout(() => setStep(step + 1), ms)
      return () => clearTimeout(t)
    }
  }, [step, playing, total, ms])
  const control = (
    <button
      onClick={() => {
        if (step === total) setStep(0)
        setPlaying(step === total || !playing)
      }}
    >
      {step === total ? 'Replay' : playing ? 'Pause' : 'Resume'}
    </button>
  )
  return [step, control, setStep]
}
export default function FallbackChain() {
  const [step, control] = usePlayback(0, 3, 2300)
  return (
    <div className="demo-fallback-chain">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Summarize support ticket</b>
          <small className="end">Attempt {Math.min(3, step + 1)} of 4</small>
          {control}
        </div>
        <div
          className="panel row"
          style={{ position: 'relative', isolation: 'isolate', gap: '7%' }}
        >
          <Wires
            paths={[0, 1, 2, 3].flatMap((i) => [
              [
                15,
                50,
                32,
                15 + 23 * i,
                i < Math.min(step, 2)
                  ? 'salmon'
                  : i === Math.min(step, 2)
                    ? '#48abff'
                    : '#444',
              ],
              [
                67,
                15 + 23 * i,
                86,
                50,
                i === 2 && step === 3 ? '#68db98' : '#444',
              ],
            ])}
          />
          <div className="tile wide">Request</div>
          <div className="grow stack">
            {['Claude Opus 5.5', 'GPT-6', 'Gemini 3.8 Pro', 'Grok 4'].map(
              (x, i) => (
                <div key={x} className="tile stack">
                  <b>{x}</b>
                  <small>
                    {i < step
                      ? ['Timeout', 'Unavailable', 'Answered'][i]
                      : i === step && step !== 3
                        ? 'Trying…'
                        : 'Waiting'}
                  </small>
                  <Bar
                    value={i < step ? 100 : i === step && step < 3 ? 36 : 0}
                    color={
                      i < step ? (i === 2 ? '#64db94' : 'salmon') : '#49aaff'
                    }
                  />
                </div>
              ),
            )}
          </div>
          <div className="tile">{step === 3 ? 'Answered' : 'Response'}</div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-fan-out-grid {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function usePlayback(start, total, ms = 1000) {
  const [step, setStep] = React.useState(start),
    [playing, setPlaying] = React.useState(true)
  React.useEffect(() => {
    if (playing && step < total) {
      const t = setTimeout(() => setStep(step + 1), ms)
      return () => clearTimeout(t)
    }
  }, [step, playing, total, ms])
  const control = (
    <button
      onClick={() => {
        if (step === total) setStep(0)
        setPlaying(step === total || !playing)
      }}
    >
      {step === total ? 'Replay' : playing ? 'Pause' : 'Resume'}
    </button>
  )
  return [step, control, setStep]
}
export default function FanOutGrid() {
  const [step, control] = usePlayback(63, 240, 140),
    [cell, set] = useState(null)
  const running = Math.min(13, 240 - step)
  return (
    <div className="demo-fan-out-grid">
      <style>{styles}</style>
      <div className="stack">
        <div className="row wrap">
          <b>⚯ Fan-out</b> Enrich 240 leads{' '}
          <span className="end">
            {step}/240　\${(step * 0.0145).toFixed(2)}
          </span>
          {control}
        </div>
        <div className="panel stack">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(9px,1fr))',
              gap: 3,
            }}
          >
            {Array.from({ length: 240 }, (_, i) => (
              <button
                key={i}
                title={'Lead ' + (i + 1)}
                onClick={() => set(i)}
                style={{
                  aspectRatio: 1,
                  padding: 0,
                  borderRadius: 2,
                  background:
                    i < step
                      ? '#35594a'
                      : i < step + running
                        ? i % 5
                          ? '#275280'
                          : '#985637'
                        : '#2b2b2e',
                  outline: cell === i ? '1px solid white' : 'none',
                }}
              />
            ))}
          </div>
          <small>
            ■ {step} done　■ {running} processing　
            {cell !== null &&
              'Lead ' +
                (cell + 1) +
                ' · ' +
                (cell < step
                  ? 'Done'
                  : cell < step + running
                    ? 'Processing'
                    : 'Queued')}
          </small>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-feedback-memory {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Wires({ paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    >
      {paths.map(([x, y, X, Y, color = '#388ad2', width = 1], i) => (
        <path
          key={i}
          d={\`M\${x} \${y} C\${(x + X) / 2} \${y},\${(x + X) / 2} \${Y},\${X} \${Y}\`}
          vectorEffect="non-scaling-stroke"
          stroke={color}
          strokeWidth={width}
          fill="none"
        />
      ))}
    </svg>
  )
}
export default function FeedbackMemory() {
  const [status, set] = useState('New'),
    [focus, select] = useState(-1)
  return (
    <div className="demo-feedback-memory">
      <style>{styles}</style>
      <div className="panel">
        <div className="row">
          Your feedback
          <small className="end">⠿ Writer is learning · {status}</small>
        </div>
        <div
          className="row"
          style={{ gap: '13%', isolation: 'isolate', position: 'relative' }}
        >
          <Wires
            paths={[
              [40, 10, 60, 30],
              [40, 30, 60, 50, '#a678ff'],
              [40, 50, 60, 30],
              [40, 70, 60, 70, '#e34b94'],
            ]}
          />
          <div className="grow stack">
            {[
              'Use her name, not Dear customer',
              'Don’t promise a refund date',
              'Again Dear customer — use names',
              'Way too long, nobody reads this',
              'Replies should fit a phone screen',
            ].map((s, i) => (
              <button
                key={s}
                className="tile"
                onClick={() => select([0, 1, 0, 2, 2][i])}
              >
                <b>{['Maya Chen', 'Jonas Weber', 'Priya Raman'][i % 3]}</b>
                <small>　Intercom</small>
                <div>“{s}”</div>
              </button>
            ))}
          </div>
          <div className="grow stack">
            {[
              'Greet customers by first name',
              'Never promise refund dates',
              'Keep replies under 120 words',
            ].map((s, i) => (
              <div
                className="tile"
                style={{ outline: i === focus ? '1px solid #379cff' : 'none' }}
                key={s}
              >
                <b>{s}</b>
                <div>
                  {i < 2 ? (
                    <small>
                      {['Tone · 2 corrections', 'Refunds · 1 correction'][i]}
                    </small>
                  ) : status === 'New' ? (
                    <>
                      <button className="strong" onClick={() => set('Kept')}>
                        Keep
                      </button>
                      <button onClick={() => set('Forgotten')}>Forget</button>
                    </>
                  ) : (
                    <button onClick={() => set('New')}>{status} · Undo</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-flow-builder {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .blue {
    color: #59adff;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
export default function FlowBuilder() {
  const [steps, set] = useState([
      ['Tell sales', 'Create deal'],
      ['Send welcome email', 'Wait', 'Send tips email'],
    ]),
    [branch, toggle] = useState(1)
  return (
    <div className="demo-flow-builder">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Onboard new signups</b>
          <small>{steps.flat().length + 3} steps</small>
          <button className="strong end" onClick={() => toggle(1 - branch)}>
            ▷ Run test
          </button>
        </div>
        <div className="grid">
          {steps.map((items, i) => (
            <div className="stack center" key={i}>
              <span className="blue">{i ? 'Self-serve' : 'Enterprise'}</span>
              {items.map((name, j) => (
                <React.Fragment key={j}>
                  <button
                    onClick={() =>
                      set(
                        steps.map((list, k) =>
                          k === i
                            ? [
                                ...list.slice(0, j),
                                'New step',
                                ...list.slice(j),
                              ]
                            : list,
                        ),
                      )
                    }
                  >
                    ＋
                  </button>
                  <div
                    className="node stack"
                    style={{ opacity: branch === i ? 1 : 0.48 }}
                  >
                    <input
                      aria-label="Step name"
                      defaultValue={name}
                      key={name}
                    />
                    <small>
                      {i ? 'Gmail · from Flo' : 'Slack · #new-accounts'}　
                      {branch === i ? '✓ Passed' : 'Skipped'}
                    </small>
                    <Bar value={branch === i ? 100 : 0} />
                  </div>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-guardrail-funnel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
\`
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
export default function GuardrailFunnel() {
  const [period, set] = useState(1),
    [focus, select] = useState(3),
    [allowed, allow] = useState(false)
  const stages = [
    'Requests',
    'Input check',
    'PII redacted',
    'Tool call allowed',
    'Output check',
    'Delivered',
  ]
  return (
    <div className="demo-guardrail-funnel">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>Guardrails</b>
          <small>Support agent</small>
          <span className="end ok">● Live</span>
          <Tabs labels={['1h', '24h', '7d']} value={period} onChange={set} />
        </div>
        {stages.map((name, i) => {
          let n = [18253, 16649, 16649, 15736, 15247, 15247][i],
            ratio = n / 18253
          return (
            <button
              key={name}
              className="row"
              aria-pressed={i === focus}
              onClick={() => select(i)}
            >
              <span style={{ width: '35%' }}>
                {name}
                <br />
                <small>
                  {
                    [
                      'Came in',
                      'Blocked',
                      'Personal data',
                      'Scopes',
                      'Rejected',
                      'Reached user',
                    ][i]
                  }
                </small>
              </span>
              <span className="grow">
                <div style={{ margin: 'auto', width: ratio ** 2 * 100 + '%' }}>
                  <Bar
                    value={100}
                    height={15}
                    color={i === 5 ? '#345247' : '#283d50'}
                  />
                </div>
              </span>
              <span>
                {Math.round(n * [1 / 24, 1, 7][period]).toLocaleString('en-US')}
                <br />
                <small>{(ratio * 100).toFixed(1)}%</small>
              </span>
            </button>
          )
        })}
        <div className="rule">{stages[focus]}</div>
        <div className="tile">
          {
            [
              'Incoming support requests',
              '1,604 blocked prompts',
              '2,932 redactions',
              'refunds.create · Over the $500 limit',
              '489 rejected answers',
              '15,247 delivered answers',
            ][focus]
          }
          {focus === 3 && (
            <button onClick={() => allow(!allowed)}>
              {allowed ? 'Revoke' : 'Allow once'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
