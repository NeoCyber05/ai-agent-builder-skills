'use client'
import React, { useEffect, useRef, useState } from 'react'
import {
  CircleCheck,
  CloudUpload,
  Loader,
  RefreshCw,
  Save,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react'

const kinds = {
  save: [Save, '#58b8ff', 'Draft saved', 'Q3 Board Report · v4', null],
  delete: [Trash2, '#ff7a85', 'File deleted', 'forecast-old.xlsx', 'Undo'],
  upload: [
    CloudUpload,
    '#5ed39e',
    'Report uploaded',
    'Shared with Finance',
    'View',
  ],
  sync: [
    RefreshCw,
    '#ffb454',
    'Sync paused',
    'Drive asked to re-connect',
    'Retry',
  ],
}
const life = 6000

export default function Toaster({ onAction }) {
  const [toasts, setToasts] = useState([
    // Seed toasts stay until dismissed so the stack is visible on first paint.
    { id: 1, kind: 'sync', sticky: true },
    { id: 2, kind: 'save', sticky: true },
    { id: 3, kind: 'upload', sticky: true },
  ])
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false),
    next = useRef(4)
  const [message, setMessage] = useState('Edited just now')
  const close = (id) => setToasts((list) => list.filter((t) => t.id !== id))
  const push = (kind) => {
    const item = { id: next.current++, kind, at: Date.now() }
    setToasts((list) => [...list, item].slice(-4))
    onAction?.(kind)
  }
  // Expire toasts while the stack is not hovered; restart their clocks after a hover.
  useEffect(() => {
    if (toasts.every((t) => t.sticky)) return
    const timer = setInterval(() => {
      if (hovered || open) return
      setToasts((list) => {
        const visible = list.filter((t) => t.sticky || Date.now() - t.at < life)
        return visible.length === list.length ? list : visible
      })
    }, 250)
    return () => clearInterval(timer)
  }, [toasts, hovered, open])
  const hover = (on) => {
    setHovered(on)
    if (!on) setToasts((list) => list.map((t) => ({ ...t, at: Date.now() })))
  }
  useEffect(() => {
    if (toasts.length < 2) setOpen(false)
  }, [toasts.length])
  const shown = toasts.slice().reverse()

  return (
    <div className="ex-toaster">
      <style>{css}</style>
      <div className="tt-doc">
        <header>
          <b>Q3 Board Report</b>
          <small aria-live="polite">{message}</small>
        </header>
        <div className="tt-actions">
          <button type="button" onClick={() => push('save')}>
            <Save size={15} /> Save
          </button>
          <button type="button" onClick={() => push('upload')}>
            <CloudUpload size={15} /> Upload
          </button>
          <button type="button" onClick={() => push('sync')}>
            <RefreshCw size={15} /> Sync
          </button>
          <button
            type="button"
            className="danger"
            onClick={() => push('delete')}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>
      {shown.length > 1 && (
        <button
          className="tt-toggle"
          type="button"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open)
            hover(false)
          }}
        >
          {open ? 'Collapse' : 'Show all'} · {shown.length} notifications
        </button>
      )}
      <ol
        className="tt-stack"
        data-open={open || undefined}
        style={{ '--count': shown.length }}
        onMouseEnter={() => hover(true)}
        onMouseLeave={(e) => {
          if (!e.currentTarget.contains(document.activeElement)) hover(false)
        }}
        onFocus={() => hover(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) hover(false)
        }}
        aria-live="polite"
      >
        {shown.map((toast, depth) => {
          const [Icon, tint, title, text, action] = kinds[toast.kind]
          const Lead =
            toast.kind === 'sync'
              ? TriangleAlert
              : toast.kind === 'upload'
                ? CircleCheck
                : Icon
          return (
            <li
              key={toast.id}
              style={{ '--i': depth, '--tint': tint }}
              inert={!open && depth > 0}
            >
              <span className="tt-icon">
                {toast.kind === 'save' ? (
                  <Loader size={16} className="spin" />
                ) : (
                  <Lead size={16} />
                )}
              </span>
              <span className="tt-copy">
                <b>{title}</b>
                <small>{text}</small>
              </span>
              {action && (
                <button
                  type="button"
                  className="tt-act"
                  onClick={() => {
                    close(toast.id)
                    setMessage(
                      {
                        sync: 'Drive reconnected',
                        delete: 'File restored',
                        upload: 'Viewing shared report',
                      }[toast.kind],
                    )
                    onAction?.(action)
                  }}
                >
                  {action}
                </button>
              )}
              <button
                type="button"
                className="tt-x"
                aria-label="Dismiss"
                onClick={() => close(toast.id)}
              >
                <X size={13} />
              </button>
              {!toast.sticky && (
                <i
                  className="tt-time"
                  style={{
                    animationPlayState: open || hovered ? 'paused' : 'running',
                  }}
                  key={toast.at}
                />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const css = `
.ex-toaster{--plate:light-dark(#fff,#1c1d21);--ink:light-dark(#18181b,#f1f2f4);--dim:light-dark(#6b6b73,#a3a6ad);--line:light-dark(#e4e4e8,#2f3138);container-type:inline-size;width:min(100%,420px);display:grid;gap:16px;font:500 13px/1.45 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:var(--ink);text-align:left}
.ex-toaster *{box-sizing:border-box;min-width:0}
.ex-toaster button{font:inherit;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px}
.tt-doc{background:var(--plate);border:1px solid var(--line);border-radius:14px;padding:14px}
.tt-doc header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.tt-doc small,.tt-copy small{color:var(--dim);font-size:12px;font-weight:450}
.tt-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tt-actions button{border:1px solid var(--line);background:light-dark(#f6f6f8,#24262b);padding:8px 6px;transition:background .2s}
.tt-actions button:hover{background:light-dark(#ececf0,#2d3036)}
.tt-actions .danger{color:#ff7a85}
.tt-stack{list-style:none;margin:0;padding:24px 0 0;display:grid;align-content:start}
.tt-stack li{grid-area:1/1;align-self:end;position:relative;display:flex;align-items:center;gap:11px;padding:12px 12px 14px;border-radius:13px;background:var(--plate);border:1px solid var(--line);box-shadow:0 10px 30px -12px #0008;overflow:hidden;
 transform:translateY(calc(var(--i) * -12px)) scale(calc(1 - var(--i) * .05));z-index:calc(10 - var(--i));transition:transform .4s cubic-bezier(.2,.9,.3,1),opacity .3s;animation:tt-in .45s cubic-bezier(.2,.9,.3,1)}
.tt-stack[data-open]{padding-top:0;gap:8px}.tt-stack[data-open] li{grid-area:auto;transform:none}.tt-stack:not([data-open]) li:not(:first-child){pointer-events:none}.ex-toaster .tt-toggle{background:none;border:0;justify-self:end;color:var(--dim);font-size:12px;padding:4px 6px}.ex-toaster .tt-toggle:hover{background:#8882;color:var(--ink)}
.tt-stack li>*{transition:opacity .25s}
.tt-stack:not([data-open]) li:not(:first-child)>*{opacity:0}
.tt-stack:not([data-open]) li:nth-child(n+4){opacity:0}
.tt-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;flex:none;color:var(--tint);background:color-mix(in srgb,var(--tint) 16%,transparent)}
.tt-copy{display:grid;flex:1}
.tt-act{border:1px solid var(--line);background:none;padding:5px 10px;font-size:12px}
.tt-act:hover{background:light-dark(#f1f1f4,#2a2c31)}
.tt-x{border:0;background:none;color:var(--dim);padding:4px}
.tt-x:hover{color:var(--ink)}
.tt-time{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--tint);transform-origin:left;animation:tt-life ${life}ms linear forwards;opacity:.7}
.ex-toaster .spin{animation:tt-spin 1.4s linear 2;}
@keyframes tt-in{from{transform:translateY(24px) scale(.96);opacity:0}}
@keyframes tt-life{to{transform:scaleX(0)}}
@keyframes tt-spin{to{transform:rotate(360deg)}}
@container (max-width:380px){.tt-actions{grid-template-columns:repeat(2,1fr)}}
@media(prefers-reduced-motion:reduce){.ex-toaster *{animation:none!important;transition:none!important}}
`
