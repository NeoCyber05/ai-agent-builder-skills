'use client'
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
      <style>{`.ex-dropzone{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}</style>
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
