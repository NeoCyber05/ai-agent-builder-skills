'use client'
import React, { useState } from 'react'
import { X, Check } from 'lucide-react'
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Detail({ children, close }) {
  return (
    <div className="foot line" role="status">
      <span className="fill">{children}</span>
      <button type="button" aria-label="Close details" onClick={close}>
        <X size="1.2em" />
      </button>
    </div>
  )
}
const rows = [
  ['Retry failed webhooks in', 'queue.ts', 'Fix', '11m'],
  ['Bump version in', 'package.json', 'Release', '26m'],
  ['Merge', 'invoice-pdf', '', '38m'],
  ['Render line items as a PDF table', '', '', '41m'],
  ['Embed fonts in invoice exports', '', '', '43m'],
  ['Add the PDF route in', 'routes.ts', '', '46m'],
  ['Fix rounding in', 'proration.ts', 'Fix', '44m'],
  ['Merge', 'tax-rates', '', '48m'],
  ['Update rate lookup', 'taxes.ts', '', '51m'],
  ['Test tax rates', 'taxes.test.ts', '', '56m'],
]

export default function CommitTrail() {
  const [selected, select] = useState(-1)
  const [open, toggle] = useState([2])
  const [branch, setBranch] = useState('main')
  return (
    <div className="local-commit-trail">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <select
            aria-label="Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            {['main', 'invoice-pdf', 'tax-rates'].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <span className="fade end">
            {branch === 'main' ? 10 : branch === 'invoice-pdf' ? 3 : 2} commits
          </span>
        </div>
        <div className="rail">
          {rows.map(([title, file, type, time], i) => {
            const parent = i >= 3 && i <= 5 ? 2 : i >= 8 ? 7 : -1
            if (
              branch === 'main'
                ? parent >= 0 && !open.includes(parent)
                : parent < 0 || branch !== rows[parent][1]
            )
              return null
            return (
              <button
                type="button"
                key={i}
                className={'item line ' + (parent >= 0 ? 'sub' : '')}
                onClick={() =>
                  title === 'Merge'
                    ? toggle(
                        open.includes(i)
                          ? open.filter((x) => x !== i)
                          : [...open, i],
                      )
                    : select(i)
                }
              >
                <span className="point">
                  {parent >= 0 ? '•' : <Check size=".9em" />}
                </span>
                <span className="fill">
                  {title} {file && <code>{file}</code>}{' '}
                  {title === 'Merge' && (
                    <>
                      into <code>main</code>
                    </>
                  )}
                </span>
                {type && (
                  <Badge color={type === 'Fix' ? '#ffae58' : '#ff83c4'}>
                    {type}
                  </Badge>
                )}
                <small>{time}</small>
              </button>
            )
          })}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            {rows[selected][0]} {rows[selected][1]} ·{' '}
            {selected % 2 ? 'Maya' : 'Code agent'} · {rows[selected][3]} ago
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ `.local-commit-trail { width:100%; max-width:580px; margin:auto; container-type:inline-size; font:500 17px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(17px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.2em;width:calc(100% - 1.2em);border-left:1px solid var(--blue);font-size:.9em;color:var(--gray)} .sub .point{margin-left:-.85em;background:none} }`
