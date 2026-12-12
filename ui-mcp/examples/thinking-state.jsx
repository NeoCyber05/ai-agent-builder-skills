'use client'
import React, { useEffect, useId, useState } from 'react'
import { Check, ChevronDown, RotateCcw, X } from 'lucide-react'

const sources = [
  [
    'Slack',
    '#growth',
    'Signups fell 18% in the 48 hours after Tuesday’s release.',
  ],
  [
    'X',
    '@acme_status',
    'Several users say the Google sign-in button does nothing.',
  ],
  [
    'Notion',
    'Release 4.12',
    'The new sign-up form shipped on Tuesday at 16:00 UTC.',
  ],
  [
    'Wikipedia',
    'OAuth 2.0',
    'The redirect URI must match the one registered with the provider.',
  ],
  [
    'Maps',
    'Signups by region',
    'The drop is steepest in Germany, France and Spain.',
  ],
  [
    'Calendar',
    'Release calendar',
    'No other change went out between Monday and Thursday.',
  ],
  [
    'Mail',
    'Support inbox',
    '23 tickets mention the Google button since Tuesday.',
  ],
]
const steps = [
  'Reading 7 sources about the signup drop',
  'Comparing traffic before and after release 4.12',
  'Matching support tickets to the sign-in error',
  'Putting together a likely cause',
]

function Mark({ name }) {
  if (name === 'Slack')
    return (
      <svg className="ts-logo" viewBox="0 0 20 20">
        {['#36c5f0', '#2eb67d', '#ecb22e', '#e01e5a'].map((color, i) => (
          <g
            key={color}
            fill={color}
            transform={'rotate(' + 90 * i + ' 10 10)'}
          >
            <rect x="2" y="6" width="7.5" height="3.5" rx="1.75" />
            <path d="M9.5 5.5H7.75A1.75 1.75 0 1 1 9.5 3.75Z" />
          </g>
        ))}
      </svg>
    )
  if (name === 'X')
    return (
      <svg
        className="ts-logo"
        style={{ background: '#060606' }}
        viewBox="0 0 20 20"
      >
        <path
          fill="white"
          d="M4 4h3.9l3.2 4.4L15 4h1.3l-4.6 5.2L16.6 16h-4l-3.4-4.8L5 16H3.7l4.9-5.6zm2 1 7.1 10h1.5L7.4 5z"
        />
      </svg>
    )
  if (name === 'Notion')
    return (
      <svg className="ts-logo" viewBox="0 0 20 20">
        <path
          fill="none"
          stroke="black"
          strokeWidth="1.4"
          strokeLinejoin="round"
          d="M2.5 3.5 14 2.6 17.5 5v11.5L6 17.4l-3.5-3zm0 0L6 6l11.5-1M6 6v11.4"
        />
        <text
          x="7"
          y="15"
          fontFamily="Georgia,serif"
          fontWeight="bold"
          fontSize="11"
          fill="black"
        >
          N
        </text>
      </svg>
    )
  return (
    <span
      className="ts-logo"
      style={{
        color:
          { Maps: '#178356', Calendar: '#2563eb', Mail: '#d63535' }[name] ||
          '#131315',
      }}
    >
      {name === 'Calendar' ? '14' : name[0]}
    </span>
  )
}

export default function ThinkingState({ loop = true, onDone }) {
  const id = useId()
  const [elapsed, setElapsed] = useState(0)
  const [open, setOpen] = useState(true)
  const [more, setMore] = useState(false)
  const [selected, select] = useState(null)
  const [reduced, setReduced] = useState(false)
  const end = 10
  const done = elapsed >= end
  const active = Math.floor(elapsed / 2) - 1

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    if (done && (!loop || reduced || selected !== null || more || !open)) return
    const timer = setTimeout(
      () => {
        setElapsed(done ? 0 : elapsed + 1)
        if (elapsed === end - 1) onDone?.(end)
      },
      done ? 3800 : 1000,
    )
    return () => clearTimeout(timer)
  }, [done, elapsed, loop, reduced, more, selected, open, onDone])

  return (
    <div
      className="thinking-trace"
      onKeyDown={(event) => {
        if (event.key === 'Escape') select(null)
      }}
    >
      <style>{`
.thinking-trace{
  --ts-sub:light-dark(#666870,#a3a3aa);
  --ts-ink:light-dark(#19191e,#ececef);
  --ts-blue:light-dark(#007ac8,#4cbcff);
  --ts-edge:light-dark(#18181b1c,#ffffff16);
  --ts-bg:light-dark(#fff,#1d1d20);
  width:min(100%,490px);
  container-type:inline-size;
  font:500 15px/1.5 'Inter Variable','Segoe UI',system-ui,sans-serif;
  letter-spacing:-.02em;
  color:var(--ts-ink);
}
.thinking-trace *{box-sizing:border-box}
.thinking-trace button{appearance:none;cursor:pointer;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.thinking-trace button:focus-visible{outline:2px solid var(--ts-blue);outline-offset:3px}
.thinking-trace .ts-row,.thinking-trace .ts-toggle{display:flex;align-items:center;gap:12px}
.thinking-trace .ts-top{display:flex;align-items:center;min-height:26px;margin-bottom:17px;color:var(--ts-sub)}
.thinking-trace .ts-toggle{font-weight:600}
.thinking-trace .ts-clock{font-variant-numeric:tabular-nums;font-weight:450;margin-left:-5px}
.thinking-trace .ts-replay{margin-left:12px;display:grid;place-items:center}
.thinking-trace .ts-grid{display:grid;grid-template-columns:repeat(3,4px);gap:2px;margin:0 1px}
.thinking-trace .ts-grid i{background:var(--ts-blue);height:3px;animation:ts-wave 1.35s ease-in-out infinite}
.thinking-trace .ts-history{position:relative;isolation:isolate}
.thinking-trace .ts-node{position:relative;padding:0 0 18px 30px;color:var(--ts-sub);animation:ts-rise .35s ease-out both}
.thinking-trace .ts-node:last-child{padding-bottom:0}
.thinking-trace .ts-node:not(:last-child):before{content:'';position:absolute;left:8px;top:25px;bottom:2px;width:1px;background:light-dark(#d2d3d8,#494950);animation:ts-line .38s ease-out;transform-origin:top}
.thinking-trace .ts-mark{position:absolute;left:0;top:3px;width:17px;height:17px;display:grid;place-items:center}
.thinking-trace .ts-mark i{width:5px;height:5px;background:var(--ts-sub);opacity:.62;border-radius:1px}
.thinking-trace .ts-active .ts-mark i{background:var(--ts-blue);animation:ts-wave 1.1s ease infinite}
.thinking-trace .ts-shine{color:transparent;background:linear-gradient(105deg,var(--ts-sub) 30%,var(--ts-ink) 48%,var(--ts-sub) 66%) 100% 50%/260% 100%;background-clip:text;animation:ts-shine 2.4s linear infinite}
.thinking-trace .ts-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}
.thinking-trace .ts-chip{display:inline-flex;align-items:center;gap:7px;min-height:32px;padding:5px 9px 5px 6px;border:1px solid var(--ts-edge);box-shadow:0 2px 3px #0001;border-radius:8px;background:var(--ts-bg);font-size:14px;color:var(--ts-ink);animation:ts-rise .35s ease backwards}
.thinking-trace .ts-logo{width:17px;height:17px;border-radius:4px;display:inline-grid;place-items:center;background:#fff;font:700 14px/1 Georgia,serif}
.thinking-trace .ts-more{background:transparent;box-shadow:none;color:var(--ts-sub);padding-inline:9px}
.thinking-trace .ts-chip:hover,.thinking-trace .ts-chip[aria-pressed=true]{border-color:var(--ts-blue)}
.thinking-trace .ts-note{display:flex;align-items:start;gap:10px;justify-content:space-between;padding:10px 12px;border-left:2px solid var(--ts-blue);background:#8881;font-size:13px;color:var(--ts-ink);margin-top:10px}
.thinking-trace .ts-done{color:var(--ts-ink)}
.thinking-trace .ts-check{color:var(--ts-blue);animation:ts-rise .3s ease both}
@keyframes ts-rise{from{opacity:0;transform:translateY(5px)}}
@keyframes ts-wave{0%,100%{opacity:.28}45%{opacity:1}}
@keyframes ts-line{from{transform:scaleY(0)}}
@keyframes ts-shine{to{background-position:-55% 50%}}
@container(max-width:400px){
  .thinking-trace .ts-chip{font-size:12px;gap:5px;padding:5px 7px}
  .thinking-trace .ts-node{font-size:14px;padding-left:25px}
}
@media(prefers-reduced-motion:reduce){
  .thinking-trace *,.thinking-trace .ts-node:before{animation:none!important}
  .thinking-trace .ts-shine{background:none;color:var(--ts-ink)}
}
`}</style>
      <div className="ts-top">
        <button
          className="ts-toggle"
          type="button"
          aria-controls={id}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {done ? (
            <Check className="ts-check" size={18} />
          ) : (
            <span className="ts-grid" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    animationDelay: -((i % 3) + Math.floor(i / 3)) * 0.18 + 's',
                  }}
                />
              ))}
            </span>
          )}
          <span className={done ? '' : 'ts-shine'}>
            {done ? 'Worked for' : 'Thinking'}
          </span>
          <span className="ts-clock">{elapsed}s</span>
          <ChevronDown
            size={14}
            style={{ transform: open ? 'none' : 'rotate(-90deg)' }}
          />
        </button>
        {done && (
          <button
            type="button"
            className="ts-replay"
            aria-label="Replay"
            title="Replay"
            onClick={() => {
              setElapsed(0)
              select(null)
              setMore(false)
              setOpen(true)
            }}
          >
            <RotateCcw size={15} />
          </button>
        )}
      </div>
      <div className="ts-history" id={id} hidden={!open}>
        <div className="ts-node">
          <svg
            className="ts-mark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M11 21a9.5 9.5 0 1 1 10-10M2 11h9m-1-9c-4 6-4 12 0 19m4-19c1.6 2 2.5 4.4 2.7 6.5" />
            <circle cx="16.5" cy="16.5" r="4.5" />
            <path d="m20 20 3 3" />
          </svg>
          <span className={elapsed < 2 ? 'ts-shine' : ''}>
            {elapsed < 2 ? 'Searching' : 'Searched'}
          </span>
          <div className="ts-chips">
            {sources.slice(0, more ? 7 : 4).map(([name, label, note], i) => (
              <button
                key={name}
                type="button"
                className="ts-chip"
                style={{ animationDelay: (i % 4) * 0.09 + 's' }}
                title={note}
                aria-pressed={selected === i}
                onClick={() => select(selected === i ? null : i)}
              >
                <Mark name={name} />
                {name} – {label}
              </button>
            ))}
            <button
              className="ts-chip ts-more"
              type="button"
              aria-expanded={more}
              onClick={() => {
                if (more && selected >= 4) select(null)
                setMore(!more)
              }}
            >
              {more ? 'Show less' : '+3 more'}
            </button>
          </div>
          {selected !== null && (
            <div className="ts-note" role="status">
              {sources[selected][2]}
              <button
                type="button"
                aria-label="Close source"
                onClick={() => select(null)}
              >
                <X size={15} />
              </button>
            </div>
          )}
        </div>
        {steps.slice(0, active + 1).map((step, i) => (
          <div
            key={step}
            className={'ts-node ' + (i === active ? 'ts-active' : '')}
          >
            <span className="ts-mark">
              <i />
            </span>
            <span className={i === active ? 'ts-shine' : ''}>{step}</span>
          </div>
        ))}
        {done && (
          <div className="ts-node ts-done">
            <Check className="ts-mark ts-check" size={17} />
            Finished thinking
          </div>
        )}
      </div>
    </div>
  )
}
