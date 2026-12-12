'use client'
import React, { useState } from 'react'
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
export default function ProjectCard({ onAction }) {
  const [open, O] = useState(false),
    [done, D] = useState([0, 1, 2])
  return (
    <div className="ex-project-card" style={{ width: '100%', maxWidth: 390 }}>
      <style>{`.ex-project-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-project-card *{box-sizing:border-box;min-width:0}
.ex-project-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-project-card :is(button,select,summary){cursor:pointer}
.ex-project-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-project-card button:hover,.ex-project-card button[aria-pressed=true]{background:#8883}
.ex-project-card button:disabled{opacity:.4;cursor:default}
.ex-project-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-project-card .primary:hover{opacity:.84}
.ex-project-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-project-card .r+.r{margin-top:9px}
.ex-project-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-project-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-project-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-project-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-project-card .tabs button[aria-pressed=true],.ex-project-card .tabs button:hover{color:inherit;background:#8883}
.ex-project-card small,.ex-project-card .quiet{color:var(--dim);font-weight:430}
.ex-project-card small{font-size:11.5px}
.ex-project-card .push{margin-left:auto}
.ex-project-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-project-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-project-card progress{accent-color:var(--blue)}
.ex-project-card :is(h2,h3,p){margin:0}
.ex-project-card button svg{flex:none}
.ex-project-card option{background:var(--plate)}
@container(max-width:620px){.ex-project-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-project-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-project-card *{animation:none!important;transition:none!important}}
`}</style>
      <div
        className="box"
        onPointerEnter={() => O(true)}
        onPointerLeave={() => O(false)}
      >
        <button
          onClick={() => O(true)}
          style={{
            textAlign: 'left',
            width: '100%',
            background: 'none',
            border: 0,
            padding: 0,
          }}
        >
          <span
            style={{
              borderRadius: '50%',
              padding: 3,
              background:
                'conic-gradient(#249cff ' +
                done.length * 72 +
                'deg,#8884 0deg)',
            }}
          >
            <span
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 30,
                height: 30,
                background: 'var(--plate)',
                borderRadius: 30,
              }}
            >
              {done.length}
            </span>
          </span>
          <div>
            Onboarding flow
            <br />
            <Tag color="#ddb242">
              {done.length === 5 ? 'Complete' : 'In progress'}
            </Tag>{' '}
            <small>Due Oct 24</small>
          </div>
          <span className="push">Ⓜ Ⓙ Ⓟ</span>
        </button>
        {open && (
          <>
            <hr />
            {[
              'Outline milestones',
              'Prepare copy',
              'Create mockups',
              'Review forms',
              'Ship release',
            ].map((t, i) => (
              <label className="r" key={t}>
                <input
                  type="checkbox"
                  checked={done.includes(i)}
                  onChange={() =>
                    D(
                      done.includes(i)
                        ? done.filter((j) => j !== i)
                        : [...done, i],
                    )
                  }
                />
                {t}
              </label>
            ))}
            <button onClick={() => O(false)}>Close</button>
          </>
        )}
      </div>
    </div>
  )
}
