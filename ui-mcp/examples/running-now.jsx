'use client'
import React, { useState } from 'react'
import {
  Database,
  Wallet,
  ChartColumn,
  GitBranch,
  Users,
  ChevronDown,
  Pause,
  Play,
  Check,
  CircleAlert,
  Activity,
} from 'lucide-react'
const tasks = [
  [Database, 'Index workspace', 'Writing embeddings', 72, '#76baff'],
  [Wallet, 'Refund review', 'Approve a $240 refund', null, '#ffc066'],
  [ChartColumn, 'Weekly report', 'Checking numbers', 46, '#56dbbb'],
  [GitBranch, 'Dependency upgrade', 'Running 212 tests', 31, '#bc9cff'],
  [Users, 'Lead enrichment', 'Finding titles', 88, '#ef92ac'],
]
export default function RunningNow() {
  const [open, toggle] = useState(true)
  const [paused, setPaused] = useState([3])
  const [refund, review] = useState('pending')
  const [details, expand] = useState(false)
  const approved = refund === 'approved'
  return (
    <section className="run-monitor">
      <style>{css}</style>
      <button
        className="run-summary"
        type="button"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Activity size={17} color="#66dfb7" />
        {4 - paused.length} running
        {!approved && <span>1 needs you</span>}
        <ChevronDown
          size={16}
          style={{ transform: open ? 'rotate(180deg)' : '' }}
        />
      </button>
      {open && (
        <div className="run-list">
          <header>
            Background tasks <span>{tasks.length}</span>
          </header>
          {tasks.map(([Icon, name, step, percent, tint], i) => {
            const waiting = percent === null
            const stop = paused.includes(i)
            return (
              <div key={name} className="run-job" style={{ '--accent': tint }}>
                <div className="job-icon">
                  <Icon size={18} />
                </div>
                <div className="job-copy">
                  <b>{name}</b>
                  <small>
                    {waiting && approved
                      ? 'Refund approved'
                      : stop
                        ? 'Paused · ' + percent + '%'
                        : step}
                  </small>
                  {details && !waiting && <small>{percent}% complete</small>}
                </div>
                {waiting ? (
                  approved ? (
                    <Check size={17} color="#66dfb7" />
                  ) : (
                    <button
                      type="button"
                      className="review"
                      onClick={() =>
                        review(refund === 'review' ? 'pending' : 'review')
                      }
                    >
                      <CircleAlert size={14} />{' '}
                      {refund === 'review' ? 'Close' : 'Review'}
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    aria-label={(stop ? 'Resume ' : 'Pause ') + name}
                    title={stop ? 'Resume' : 'Pause'}
                    onClick={() =>
                      setPaused(
                        stop ? paused.filter((x) => x !== i) : [...paused, i],
                      )
                    }
                  >
                    {stop ? <Play size={15} /> : <Pause size={15} />}
                  </button>
                )}
                {waiting && refund === 'review' && (
                  <div className="run-refund">
                    Order #4021 · duplicate charge{' '}
                    <button type="button" onClick={() => review('approved')}>
                      Approve $240
                    </button>
                  </div>
                )}
                {!waiting && (
                  <div className="run-progress">
                    <div
                      style={{
                        width: percent + '%',
                        background: stop ? '#777e89' : tint,
                      }}
                    />
                  </div>
                )}
              </div>
            )
          })}
          <button
            type="button"
            className="run-all"
            aria-expanded={details}
            onClick={() => expand(!details)}
          >
            {details ? 'Hide progress' : 'Show progress'}
          </button>
        </div>
      )}
    </section>
  )
}
const css = /* css */ `
.run-monitor{width:min(440px,100%);font:500 13px/1.4 system-ui,sans-serif;letter-spacing:-.012em;color:light-dark(#19202a,#f1f3f8);--surface:light-dark(white,#1b1e25);--stroke:#838ea52f;--dim:light-dark(#596276,#aab2c0);text-align:left;container-type:inline-size}
.run-monitor button,.run-monitor header,.run-monitor .job-icon{display:flex;align-items:center;justify-content:center;gap:7px}
.run-monitor button{border:1px solid var(--stroke);background:#949db40c;color:inherit;font:inherit;border-radius:8px;padding:7px;cursor:pointer;transition:background .15s}
.run-monitor button:hover{background:#9aa7bb26}
.run-monitor .run-summary{background:var(--surface);border-radius:24px;margin:0 0 10px auto;padding:8px 14px}
.run-summary span,.run-monitor button.review{color:light-dark(#8f5100,#ffbe63);border:none;border-radius:6px;background:#ed9b241a;font-size:12px;padding:4px 7px}
.run-list{background:var(--surface);border:1px solid var(--stroke);border-radius:16px;padding:0 17px;box-shadow:0 12px 28px #0001}
.run-monitor header{justify-content:start;padding:15px 0;font-weight:650;font-size:14px}
.run-monitor header span{font-size:12px;padding:2px 6px;border-radius:5px;background:var(--stroke)}
.run-job{display:grid;grid-template-columns:34px 1fr auto;gap:6px 12px;align-items:center;padding:13px 0;border-top:1px solid var(--stroke)}
.run-job .job-icon{color:var(--accent);background:color-mix(in srgb,currentColor 12%,transparent);border-radius:10px;height:34px}
.run-job b{font-weight:620}
.run-job small{display:block;font-size:12px;color:var(--dim);margin-top:2px}
.run-job .run-progress{grid-column:2;border-radius:5px;height:3px;background:var(--stroke)}
.run-job .run-progress div{height:100%;border-radius:inherit}
.run-job .run-refund{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#ed9b2412;padding:8px;border-radius:8px;font-size:12px}
.run-monitor button.run-all{width:100%;border:none;border-top:1px solid var(--stroke);color:var(--dim);border-radius:0;padding:13px;background:transparent}
.run-monitor button.run-all:hover{color:inherit}
@container(max-width:340px){.run-monitor .run-list{padding:0 10px}.run-job{gap:7px}.run-job small{font-size:11px}.run-monitor .review svg{display:none}}
`
