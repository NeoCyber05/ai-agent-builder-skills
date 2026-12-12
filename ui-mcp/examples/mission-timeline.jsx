'use client'
import React, { useState } from 'react'
import { Activity, CircleAlert, Check, Clock3, X } from 'lucide-react'
const lanes = [
  ['Launch lead', 'Plan launch', 0, 60, 'Running'],
  ['Research', 'Compare pricing', 6, 54, 'Running'],
  ['Writer', 'Write copy', 24, 36, 'Running'],
  ['Release', 'Merge checkout fix', 10, 33, 'Needs you'],
  ['Support', 'Refund customer', 38, 18, 'Needs you'],
  ['Ops', 'Rotate keys', 31, 19, 'Failed'],
  ['Designer', 'Prepare assets', 1, 28, 'Done'],
]
const palette = {
  Running: '#57b9ff',
  'Needs you': '#ffba68',
  Failed: '#ff797b',
  Done: '#59dbaf',
}
const filters = ['All', ...Object.keys(palette)]
const time = (minutes) =>
  minutes === 60 ? '10:00' : '09:' + String(minutes).padStart(2, '0')
export default function MissionTimeline({ onAction }) {
  const [status, update] = useState(lanes.map((row) => row[4]))
  const [filter, show] = useState('All')
  const [focus, pick] = useState(null)
  const ids = lanes
    .map((_, i) => i)
    .filter((i) => filter === 'All' || status[i] === filter)
  const queue =
    focus !== null
      ? [focus]
      : ids.filter((i) => ['Needs you', 'Failed'].includes(status[i]))
  function resolve(i) {
    update(
      status.map((s, j) =>
        j !== i ? s : s === 'Running' ? 'Done' : 'Running',
      ),
    )
    pick(null)
    onAction?.(i)
  }
  return (
    <section className="missions-clock">
      <style>{css}</style>
      <div className="mc-wrap">
        <header>
          <Activity size={19} color="#57b9ff" />
          <b>Mission timeline</b>
          <div>
            {filters.map((f) => (
              <button
                type="button"
                key={f}
                aria-pressed={filter === f}
                onClick={() => {
                  show(f)
                  pick(null)
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </header>
        <div className="mc-layout">
          <div className="mc-chart">
            <div className="mc-row mc-scale">
              <strong>{ids.length} agents</strong>
              <div>
                {[0, 15, 30, 45, 60].map((t) => (
                  <small key={t}>{time(t)}</small>
                ))}
              </div>
            </div>
            <div className="mc-row mc-hist">
              <small>Active</small>
              <div>
                {Array.from({ length: 60 }, (_, t) => {
                  const count = ids.filter(
                    (i) => lanes[i][2] <= t && lanes[i][2] + lanes[i][3] > t,
                  ).length
                  return (
                    <i
                      key={t}
                      title={time(t) + ' · ' + count + ' agents'}
                      style={{ height: (count / lanes.length) * 100 + '%' }}
                    />
                  )
                })}
              </div>
            </div>
            {ids.map((i) => {
              const [name, task, start, duration] = lanes[i]
              return (
                <button
                  className="mc-row mc-lane"
                  key={i}
                  style={{ '--lane': palette[status[i]] }}
                  aria-pressed={focus === i}
                  type="button"
                  onClick={() => pick(i === focus ? null : i)}
                  title={task + ' · ' + status[i]}
                >
                  <strong>{name}</strong>
                  <span>
                    <span
                      style={{
                        left: (start / 60) * 100 + '%',
                        width: (duration / 60) * 100 + '%',
                      }}
                    >
                      {task}
                    </span>
                  </span>
                </button>
              )
            })}
            {!ids.length && <p>No agents match this filter.</p>}
          </div>
          <aside>
            <header>
              {focus === null ? (
                <>
                  <CircleAlert size={16} />
                  Review queue <small>{queue.length}</small>
                </>
              ) : (
                <>
                  Task details
                  <button
                    aria-label="Close details"
                    type="button"
                    onClick={() => pick(null)}
                  >
                    <X size={16} />
                  </button>
                </>
              )}
            </header>
            {queue.map((i) => (
              <div className="mc-decision" key={i}>
                <small style={{ color: palette[status[i]] }}>
                  {lanes[i][0]} · {status[i]}
                </small>
                <b>{lanes[i][1]}</b>
                <small>
                  <Clock3 size={12} />
                  {time(lanes[i][2])} · {lanes[i][3]} min
                </small>
                {status[i] !== 'Done' && (
                  <button type="button" onClick={() => resolve(i)}>
                    {status[i] === 'Failed'
                      ? 'Retry'
                      : status[i] === 'Running'
                        ? 'Finish'
                        : 'Approve'}
                  </button>
                )}
              </div>
            ))}
            {!queue.length && (
              <p>
                <Check size={16} /> Nothing to review
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
const css = /* css */ `
.missions-clock{container-type:inline-size;width:min(100%,1040px);font:500 13px/1.45 system-ui,sans-serif;letter-spacing:-.01em;text-align:left;font-variant-numeric:tabular-nums;color:#f0f2f6;--dim:#a5aebe;--line:#ffffff14}
.missions-clock *{box-sizing:border-box;min-width:0}
.missions-clock .mc-wrap{background:#171a20;border-radius:16px;padding:clamp(12px,2.4cqw,24px)}
.missions-clock :is(header,header div,small,p){display:flex;align-items:center;gap:7px}
.missions-clock header{font-size:15px;font-weight:640;flex-wrap:wrap}
.missions-clock header div{margin-left:auto;gap:3px;flex-wrap:wrap}
.missions-clock :is(small,p){color:var(--dim);font-weight:450;font-size:12px}
.missions-clock button{border:0;background:#ffffff0e;color:inherit;border-radius:7px;cursor:pointer;font:inherit;font-size:12px;padding:6px 10px}
.missions-clock header div button{background:transparent;color:var(--dim)}
.missions-clock button:is(:hover,[aria-pressed=true]){background:#ffffff14;color:white}
.mc-layout{display:grid;grid-template-columns:1fr 25%;gap:18px;margin-top:20px}
.missions-clock .mc-row{display:grid;width:100%;align-items:center;grid-template-columns:106px 1fr}
.mc-scale>div,.mc-hist>div{display:flex;align-items:end;justify-content:space-between}
.mc-hist{margin:12px 0 18px}
.mc-hist>div{height:46px;gap:2px}
.mc-hist i{flex:1;background:linear-gradient(#6bc6ff,#286fba);border-radius:2px 2px 0 0;transition:height .24s}
.missions-clock .mc-lane{text-align:left;background:none;padding:0;border-top:1px solid var(--line);border-radius:0}
.mc-lane strong{display:flex;align-items:center;gap:7px;font-weight:550}
.mc-lane strong:before{content:'';background:var(--lane);width:7px;height:7px;border-radius:50%}
.mc-lane>span{position:relative;display:block;height:48px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 25%);border-right:1px solid var(--line)}
.mc-lane>span>span{position:absolute;top:9px;background:color-mix(in srgb,var(--lane) 15%,#171a20);border-left:3px solid var(--lane);padding:6px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:5px}
.missions-clock aside{border-radius:12px;background:#20242c;padding:15px}
.missions-clock aside header{font-size:13px}
.missions-clock aside header :is(button,small){margin-left:auto}
.mc-decision{border-top:1px solid var(--line);padding-top:12px;margin-top:12px;display:grid;gap:5px}
.mc-decision button{justify-self:start;margin-top:4px}
@container(max-width:760px){.mc-layout{grid-template-columns:1fr}.missions-clock header div{margin-left:0}.missions-clock header div button{padding:6px}.missions-clock .mc-row{grid-template-columns:88px 1fr}.mc-scale small{font-size:10px}}
@container(max-width:480px){.missions-clock .mc-row{grid-template-columns:1fr}.mc-row.mc-lane{padding-top:9px}.mc-lane>span{height:42px}.mc-lane>span>span{padding:4px}.mc-row>strong,.mc-hist>small{margin-bottom:5px}}
@media(prefers-reduced-motion:reduce){.mc-hist i{transition:none}}
`
