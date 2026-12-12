'use client'
import React, { useState } from 'react'
import { Activity, ArrowRight } from 'lucide-react'

const lanes = [
  ['Lead', '#64c6ff', 0, 7, 'Plan', 'Locate the checkout entry point.'],
  ['Coder', '#48dbaf', 7, 19, 'Patch', 'Apply tax after the discount.'],
  [
    'Tester',
    '#ffc266',
    19,
    26,
    'Tests',
    'Run 28 cart tests and verify rounding.',
  ],
  ['Review', '#f48caa', 26, 33, 'Diff', 'Check the change against the brief.'],
  ['Docs', '#b49afa', 33, 40, 'Notes', 'Update the checkout release notes.'],
]
export default function AgentTiming() {
  const [selected, select] = useState(1)
  const [name, color, start, end, , note] = lanes[selected]
  return (
    <section className="timing-trace">
      <style>{css}</style>
      <div className="timing-wrap">
        <header>
          <Activity size={18} color="#64c6ff" />
          Fix the cart total <small>5 agents · 40s</small>
        </header>
        <div className="timing-axis">
          {[0, 10, 20, 30, 40].map((t) => (
            <span key={t}>{t}s</span>
          ))}
        </div>
        <div className="timing-lanes">
          {lanes.map(([who, tint, from, to, task], i) => (
            <button
              type="button"
              key={who}
              aria-pressed={i === selected}
              onClick={() => select(i)}
              style={{ '--signal': tint }}
            >
              <b>{who}</b>
              <span className="signal">
                <span
                  className="pulse"
                  style={{
                    left: from * 2.5 + '%',
                    width: (to - from) * 2.5 + '%',
                  }}
                >
                  <span>{task}</span>
                </span>
              </span>
              <small>{to - from}s</small>
            </button>
          ))}
        </div>
        <footer aria-live="polite">
          <div style={{ color }}>
            {name}{' '}
            <span>
              {start}s <ArrowRight size={13} /> {end}s
            </span>
          </div>
          {note}
        </footer>
      </div>
    </section>
  )
}
const css = /* css */ `
.timing-trace{width:min(100%,660px);font:500 13px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#f0f3f7;container-type:inline-size;text-align:left}
.timing-trace *{box-sizing:border-box}
.timing-wrap{--label:82px;--duration:42px;border:1px solid #303640;border-radius:17px;background:#171b22;padding:clamp(12px,3.5cqw,22px)}
.timing-trace header,.timing-trace footer div,.timing-trace footer span{display:flex;align-items:center;gap:8px;font-weight:650}
.timing-trace header small,.timing-trace footer span{margin-left:auto}
.timing-trace small,.timing-axis,.timing-trace footer span{font-size:12px;font-weight:450;color:#aab5c4}
.timing-axis{display:flex;justify-content:space-between;margin:20px var(--duration) 6px var(--label);font-size:11px}
.timing-lanes button{background:none;color:inherit;border:0;border-radius:7px;padding:0;text-align:left;width:100%;font:inherit;cursor:pointer;display:grid;grid-template-columns:var(--label) 1fr var(--duration);align-items:center}
.timing-lanes button:is(:hover,[aria-pressed=true]){background:#ffffff08}
.timing-lanes small{text-align:right}
.timing-lanes b{font-weight:530;display:flex;align-items:center;gap:6px}
.timing-lanes b:before{content:'';background:var(--signal);border-radius:50%;width:7px;height:7px}
.timing-lanes .signal{position:relative;height:49px;background:linear-gradient(#343e48,#343e48) 0 35px/100% 1px no-repeat,repeating-linear-gradient(90deg,#ffffff12 0 1px,transparent 1px 25%);border-right:1px solid #ffffff12}
.timing-lanes .pulse{position:absolute;display:grid;place-items:center;top:9px;height:27px;color:var(--signal);background:color-mix(in srgb,currentColor 16%,#171b22);border:2px solid;border-bottom:0;border-radius:5px 5px 0 0;font-size:11px}
.timing-lanes button[aria-pressed=true] .pulse{background:color-mix(in srgb,currentColor 30%,#171b22)}
.timing-lanes button:not(:last-child) .pulse:after{content:'';height:22px;border-right:1px dashed currentColor;position:absolute;top:100%;right:-2px;opacity:.8}
.timing-trace footer{background:#242a33;border-radius:10px;margin-top:14px;padding:12px 14px;color:#bec7d5}
.timing-trace footer div{margin-bottom:4px}
@container(max-width:425px){.timing-wrap{--label:61px;--duration:28px;font-size:11px}.timing-trace small{font-size:10px}.timing-lanes .pulse span{display:none}.timing-trace header{flex-wrap:wrap}}
`
