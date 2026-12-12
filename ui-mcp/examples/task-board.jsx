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
export default function TaskBoard({ onAction }) {
  const [tasks, T] = useState(
    [
      'Add the launch banner',
      'Campaign messaging',
      'Follow up with beta customers',
      'Review homepage copy',
      'Run event tests',
      'Publish release notes',
      'Stage checkout',
      'Rework dashboard',
      'Dark mode for dashboard',
      'Audit forms',
    ].map((title, i) => ({
      id: i,
      title,
      status: Math.floor(i / 3),
      label: ['Design', 'Billing', 'Web'][i % 3],
    })),
  )
  const [q, Q] = useState(''),
    [label, L] = useState(''),
    [at, A] = useState(null),
    [compact, C] = useState(false)
  const groups = ['Todo', 'In review', 'In progress', 'Done']
  const active = tasks.find((t) => t.id === at)
  function save(id, attrs) {
    const next = tasks.map((t) => (t.id === id ? { ...t, ...attrs } : t))
    T(next)
    onAction?.(next)
  }
  return (
    <div className="ex-task-board" style={{ width: '100%', maxWidth: 980 }}>
      <style>{`.ex-task-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-task-board *{box-sizing:border-box;min-width:0}
.ex-task-board :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-task-board :is(button,select,summary){cursor:pointer}
.ex-task-board button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-task-board button:hover,.ex-task-board button[aria-pressed=true]{background:#8883}
.ex-task-board button:disabled{opacity:.4;cursor:default}
.ex-task-board .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-task-board .primary:hover{opacity:.84}
.ex-task-board .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-task-board .r+.r{margin-top:9px}
.ex-task-board .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-task-board .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-task-board .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-task-board .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-task-board .tabs button[aria-pressed=true],.ex-task-board .tabs button:hover{color:inherit;background:#8883}
.ex-task-board small,.ex-task-board .quiet{color:var(--dim);font-weight:430}
.ex-task-board small{font-size:11.5px}
.ex-task-board .push{margin-left:auto}
.ex-task-board .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-task-board hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-task-board progress{accent-color:var(--blue)}
.ex-task-board :is(h2,h3,p){margin:0}
.ex-task-board button svg{flex:none}
.ex-task-board option{background:var(--plate)}
@container(max-width:620px){.ex-task-board .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-task-board .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-task-board *{animation:none!important;transition:none!important}}
`}</style>
      <Row>
        <b>Product / Sprint 12</b>
        <input
          className="push"
          placeholder="Search tasks"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <select value={label} onChange={(e) => L(e.target.value)}>
          <option value="">All labels</option>
          <option>Design</option>
          <option>Billing</option>
          <option>Web</option>
        </select>
        <button aria-pressed={compact} onClick={() => C(!compact)}>
          Compact
        </button>
      </Row>
      <hr />
      {active && (
        <div className="box">
          <Row>
            <input
              style={{ flex: 1 }}
              value={active.title}
              aria-label="Task title"
              onChange={(e) => save(at, { title: e.target.value })}
            />
            <select
              value={active.status}
              onChange={(e) => save(at, { status: +e.target.value })}
            >
              {groups.map((g, n) => (
                <option key={g} value={n}>
                  {g}
                </option>
              ))}
            </select>
            <button onClick={() => A(null)}>Close</button>
          </Row>
        </div>
      )}
      <Grid n={4}>
        {groups.map((g, n) => (
          <div
            className="box"
            key={g}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              save(+e.dataTransfer.getData('text/plain'), { status: n })
            }}
          >
            <Row>
              <b>{g}</b>
              <button
                className="push"
                aria-label={'Add to ' + g}
                onClick={() => {
                  const id = Date.now()
                  T([
                    ...tasks,
                    { id, title: 'New task', status: n, label: label || 'Web' },
                  ])
                  Q('')
                  A(id)
                }}
              >
                ＋
              </button>
            </Row>
            {tasks
              .filter(
                (t) =>
                  t.status === n &&
                  (!label || t.label === label) &&
                  t.title.toLowerCase().includes(q.toLowerCase()),
              )
              .map((t) => (
                <button
                  draggable
                  key={t.id}
                  onDragStart={(e) =>
                    e.dataTransfer.setData('text/plain', String(t.id))
                  }
                  onClick={() => A(t.id)}
                  style={{
                    marginTop: 10,
                    padding: 10,
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {t.title}
                  {!compact && (
                    <>
                      <br />
                      <small>NW-{297 + (t.id % 100)} · Sep 24</small>
                      <br />
                      <Tag>{t.label}</Tag>
                    </>
                  )}
                </button>
              ))}
          </div>
        ))}
      </Grid>
    </div>
  )
}
