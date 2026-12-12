System.register([],(function(e,t){"use strict";return{execute:(function(){e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-handoff-swimlanes {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .warn {
    color: #ffb455;
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
export default function HandoffSwimlanes() {
  const [approved, set] = useState(false),
    [selected, inspect] = useState(null)
  return (
    <div className="demo-handoff-swimlanes">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Ship the billing fix</b>
          <span className="end warn">
            {approved ? '6 of 6 · Deployed' : '4 of 6　Waiting for you'}
          </span>
        </div>
        <div className="scroll">
          <div
            style={{
              minWidth: 490,
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={[
                [20, 8, 31, 25],
                [31, 25, 46, 42],
                [31, 25, 46, 58],
                [46, 42, 59, 75],
                [59, 75, 75, 8, '#c99b38'],
                [46, 58, 75, 8, '#c99b38'],
                [75, 8, 89, 92, approved ? '#60df86' : '#444'],
              ]}
            />
            {['You', 'Planner', 'Coder', 'Writer', 'Reviewer', 'Vercel'].map(
              (x, i) => (
                <div
                  className="row"
                  style={{
                    height: 43,
                    borderTop: '1px solid #343438',
                    position: 'relative',
                  }}
                  key={x}
                >
                  <b>⠿ {x}</b>
                  <button
                    style={{
                      position: 'absolute',
                      left: [65, 20, 35, 35, 50, 80][i] + '%',
                      padding: 5,
                    }}
                    className={'tile ' + (i === 0 ? 'warn' : '')}
                    onClick={() => (i ? inspect(i) : set(!approved))}
                  >
                    {
                      [
                        approved ? '✓ Approved' : '◇ Approve deploy',
                        '✓ Split into tasks',
                        '✓ Fix rounding',
                        '✓ Changelog',
                        '✓ Review PR #482',
                        approved ? '✓ Deployed' : 'Deploy',
                      ][i]
                    }
                  </button>
                </div>
              ),
            )}
          </div>
        </div>
        {selected && (
          <small>
            {
              [
                '',
                'Planner · 3 tasks',
                'Coder · 12 lines changed',
                'Writer · Release notes ready',
                'Reviewer · Checks passed',
                approved ? 'Live' : 'Awaiting approval',
              ][selected]
            }
          </small>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("i",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-inline-diff {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 15px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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

export default function InlineDiff() {
  const [history, set] = useState([true, true, true]),
    edits = [
      ['We’re happy to announce that the', 'the'],
      ['two times', 'twice'],
      ['Please let us know what you think.', 'Let us know what you think!'],
    ]
  const index = history.length
  function part(i) {
    const [old, next] = edits[i]
    return index === i ? (
      <>
        <del className="bad">{old}</del> <span className="ok">{next}</span>
      </>
    ) : history[i] === false ? (
      old
    ) : (
      next
    )
  }
  function review(ok) {
    if (index < 3) set([...history, ok])
  }
  return (
    <div className="demo-inline-diff">
      <style>{styles}</style>
      <div
        className="panel stack"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return
          if (e.key === 'Enter') review(true)
          if (e.key === 'Escape') review(false)
        }}
      >
        <span className="mute">✦　Suggested by AI · Make it shorter</span>
        <div style={{ lineHeight: 2 }}>
          Hi everyone, {part(0)} new dashboard is now available for all users.
          It loads {part(1)} as fast, and you can now export any report to CSV
          in one click. {part(2)}
        </div>
        <div className="row rule wrap">
          {index === 3 ? (
            <b>✓　All changes reviewed</b>
          ) : (
            <>
              <button className="strong" onClick={() => review(true)}>
                Accept
              </button>
              <button onClick={() => review(false)}>Reject</button>
            </>
          )}
          <button
            className="end"
            disabled={!index}
            onClick={() => set(history.slice(0, -1))}
          >
            ↶ Undo
          </button>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'\r
import React, { useState } from 'react'\r
const marks = {\r
  'slack-icon':\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',\r
  'notion-icon':\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',\r
  'linear-icon':\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E',\r
  figma:\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E',\r
  'github-icon':\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23161614%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22%2F%3E%3C%2Fsvg%3E',\r
  stripe:\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20214%22%3E%3Cpath%20fill%3D%22%23635bff%22%20d%3D%22M512%20110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85%200-54.33%2028.73-54.33%2064.854c0%2042.808%2024.179%2064.426%2058.88%2064.426c16.925%200%2029.725-3.84%2039.396-9.244v-28.445c-9.67%204.836-20.764%207.823-34.844%207.823c-13.796%200-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071%209.814-22.756%2018.774-22.756c8.675%200%2017.92%206.685%2017.92%2022.756zm-90.31-51.627c-13.939%200-22.899%206.542-27.876%2011.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12%203.698%2012.657%208.96%2025.173%208.96c25.458%200%2048.64-20.48%2048.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534%2097.991c-8.391%200-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124%208.818-6.968%2016.925-6.968c12.942%200%2021.902%2014.506%2021.902%2033.137c0%2019.058-8.818%2033.28-21.902%2033.28M241.493%2036.551l35.698-7.68V0l-35.698%207.538zm0%2010.809h35.698v124.444h-35.698zm-38.257%2010.524L200.96%2047.36h-30.72v124.444h35.556V87.467c8.39-10.951%2022.613-8.96%2027.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582%2010.524m-71.112-41.386l-34.702%207.395l-.142%20113.92c0%2021.05%2015.787%2036.551%2036.836%2036.551c11.662%200%2020.195-2.133%2024.888-4.693V140.8c-4.55%201.849-27.022%208.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982%2083.484c0-5.546%204.551-7.68%2012.09-7.68c10.808%200%2024.461%203.272%2035.27%209.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2%2044.942%200%2060.018%200%2085.192c0%2039.252%2054.044%2032.995%2054.044%2049.92c0%206.541-5.688%208.675-13.653%208.675c-11.804%200-26.88-4.836-38.827-11.378v33.849c13.227%205.689%2026.596%208.106%2038.827%208.106c29.582%200%2049.92-14.648%2049.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774%22%2F%3E%3C%2Fsvg%3E',\r
  hubspot:\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E',\r
  shopify:\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E',\r
  airtable:\r
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20215%22%3E%3Cpath%20fill%3D%22%23ffbf00%22%20d%3D%22M114.259%202.701L18.86%2042.176c-5.305%202.195-5.25%209.73.089%2011.847l95.797%2037.989a35.54%2035.54%200%200%200%2026.208%200l95.799-37.99c5.337-2.115%205.393-9.65.086-11.846L141.442%202.7a35.55%2035.55%200%200%200-27.183%200%22%2F%3E%3Cpath%20fill%3D%22%2326b5f8%22%20d%3D%22M136.35%20112.757v94.902c0%204.514%204.55%207.605%208.746%205.942l106.748-41.435a6.39%206.39%200%200%200%204.035-5.941V71.322c0-4.514-4.551-7.604-8.747-5.941l-106.748%2041.434a6.39%206.39%200%200%200-4.035%205.942%22%2F%3E%3Cpath%20fill%3D%22%23ed3049%22%20d%3D%22m111.423%20117.654l-31.68%2015.296l-3.217%201.555L9.65%20166.548C5.411%20168.593%200%20165.504%200%20160.795V71.72c0-1.704.874-3.175%202.046-4.283a7.3%207.3%200%200%201%201.618-1.213c1.598-.959%203.878-1.215%205.816-.448l101.41%2040.18c5.155%202.045%205.56%209.268.533%2011.697%22%2F%3E%3Cpath%20fill-opacity%3D%22.25%22%20d%3D%22m111.423%20117.654l-31.68%2015.296L2.045%2067.438a7.3%207.3%200%200%201%201.618-1.213c1.598-.959%203.878-1.215%205.816-.448l101.41%2040.18c5.155%202.045%205.56%209.268.533%2011.697%22%2F%3E%3C%2Fsvg%3E',\r
}\r
function logo(k) {\r
  return (\r
    <img\r
      src={marks[k]}\r
      width={18}\r
      height={18}\r
      alt=""\r
      style={{ flexShrink: 0 }}\r
    />\r
  )\r
}\r
function Row({ children, ...p }) {\r
  return (\r
    <div className="r" {...p}>\r
      {children}\r
    </div>\r
  )\r
}\r
function Grid({ children, n = 2 }) {\r
  return (\r
    <div className="g" style={{ '--cols': n }}>\r
      {children}\r
    </div>\r
  )\r
}\r
export default function IntegrationPicker({ onAction }) {\r
  const apps = [\r
    [\r
      'Slack',\r
      'Communication',\r
      'Share updates with your channels.',\r
      logo('slack-icon'),\r
    ],\r
    [\r
      'Notion',\r
      'Docs',\r
      'Search team notes and project pages.',\r
      logo('notion-icon'),\r
    ],\r
    [\r
      'Linear',\r
      'Product',\r
      'Create issues and track progress.',\r
      logo('linear-icon'),\r
    ],\r
    ['Figma', 'Design', 'Preview frames and design libraries.', logo('figma')],\r
    [\r
      'GitHub',\r
      'Development',\r
      'Review pull requests and repositories.',\r
      logo('github-icon'),\r
    ],\r
    [\r
      'Stripe',\r
      'Billing',\r
      'Read invoices and customer details.',\r
      logo('stripe'),\r
    ],\r
    ['HubSpot', 'CRM', 'Update contact records.', logo('hubspot')],\r
    ['Shopify', 'Automation', 'Sync product information.', logo('shopify')],\r
    ['Airtable', 'Storage', 'Find records in a base.', logo('airtable')],\r
  ]\r
  const [query, Q] = useState(''),\r
    [connected, C] = useState(['Slack'])\r
  const toggle = (name) => {\r
    C(\r
      connected.includes(name)\r
        ? connected.filter((x) => x !== name)\r
        : [...connected, name],\r
    )\r
    onAction?.(name)\r
  }\r
  const list = apps.filter((row) =>\r
    row.slice(0, 3).join(' ').toLowerCase().includes(query.toLowerCase()),\r
  )\r
  const [at, A] = useState(2)\r
  const selected = list.includes(apps[at]) ? apps[at] : list[0]\r
  const [name, type, desc, mark] = selected || []\r
  return (\r
    <div\r
      className="ex-integration-picker"\r
      style={{ width: '100%', maxWidth: 590 }}\r
    >\r
      <style>{\`.ex-integration-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}\r
.ex-integration-picker *{box-sizing:border-box;min-width:0}\r
.ex-integration-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}\r
.ex-integration-picker :is(button,select,summary){cursor:pointer}\r
.ex-integration-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}\r
.ex-integration-picker button:hover,.ex-integration-picker button[aria-pressed=true]{background:#8883}\r
.ex-integration-picker button:disabled{opacity:.4;cursor:default}\r
.ex-integration-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}\r
.ex-integration-picker .primary:hover{opacity:.84}\r
.ex-integration-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}\r
.ex-integration-picker .r+.r{margin-top:9px}\r
.ex-integration-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}\r
.ex-integration-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}\r
.ex-integration-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}\r
.ex-integration-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}\r
.ex-integration-picker .tabs button[aria-pressed=true],.ex-integration-picker .tabs button:hover{color:inherit;background:#8883}\r
.ex-integration-picker small,.ex-integration-picker .quiet{color:var(--dim);font-weight:430}\r
.ex-integration-picker small{font-size:11.5px}\r
.ex-integration-picker .push{margin-left:auto}\r
.ex-integration-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}\r
.ex-integration-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}\r
.ex-integration-picker progress{accent-color:var(--blue)}\r
.ex-integration-picker :is(h2,h3,p){margin:0}\r
.ex-integration-picker button svg{flex:none}\r
.ex-integration-picker option{background:var(--plate)}\r
@container(max-width:620px){.ex-integration-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-integration-picker .box{padding:11px}}\r
@media(prefers-reduced-motion:reduce){.ex-integration-picker *{animation:none!important;transition:none!important}}\r
\r
.ex-integration-picker .service-detail{border-radius:10px;padding:16px;background:#84889d0d}\r
.ex-integration-picker .service-detail p{font-size:12px;color:var(--dim);display:flex;gap:6px;margin-top:9px}\r
.ex-integration-picker .service-detail p:before{content:'✓';color:#36ba8c}\r
.ex-integration-picker .service-logo{display:grid;place-items:center;height:88px;background:radial-gradient(ellipse at 50% 110%,#73a8ff57,transparent 70%),#8881;border-radius:9px}\r
.ex-integration-picker .g button img{width:22px;height:22px;padding:3px;background:#fff;border-radius:6px}\r
.ex-integration-picker .service-logo img{width:45px;height:45px;border-radius:11px;background:#fff;padding:7px;box-shadow:0 4px 20px #0002}\r
.ex-integration-picker .g>div:first-child{scrollbar-width:thin}\r
.ex-integration-picker .g>div:first-child button{gap:9px;border-color:transparent;background:none;padding:10px}\r
.ex-integration-picker .g>div:first-child button:is(:hover,[aria-pressed=true]){background:#659cff1f}\r
.ex-integration-picker .g>div:first-child button[aria-pressed=true]{box-shadow:inset 3px 0 #639bff}\r
.ex-integration-picker .service-detail button:not([aria-pressed=true]){background:light-dark(#1d1f26,#eee);color:light-dark(white,#111)}\r
@container(max-width:440px){.ex-integration-picker .g>div:first-child{max-height:140px!important}}\r
\`}</style>\r
      <div className="box">\r
        <Row>\r
          <b>Integrations</b>\r
          <input\r
            style={{ flex: 1 }}\r
            value={query}\r
            aria-label="Search integrations"\r
            placeholder="Search integrations"\r
            onChange={(e) => Q(e.target.value)}\r
          />\r
        </Row>\r
        <hr />\r
        {!selected ? (\r
          <div style={{ padding: 36, textAlign: 'center' }}>\r
            No matching integrations.{' '}\r
            <button type="button" onClick={() => Q('')}>\r
              Clear search\r
            </button>\r
          </div>\r
        ) : (\r
          <Grid>\r
            <div style={{ maxHeight: 300, overflow: 'auto' }}>\r
              {list.map((row) => (\r
                <button\r
                  style={{\r
                    justifyContent: 'flex-start',\r
                    width: '100%',\r
                    marginBottom: 4,\r
                  }}\r
                  aria-pressed={name === row[0]}\r
                  key={row[0]}\r
                  onClick={() => A(apps.indexOf(row))}\r
                >\r
                  {row[3]}\r
                  {row[0]}\r
                  <small className="push">{row[1]}</small>\r
                  {connected.includes(row[0]) && ' ✓'}\r
                </button>\r
              ))}\r
            </div>\r
            <div className="service-detail">\r
              <div className="service-logo">{mark}</div>\r
              <br />\r
              <Row>\r
                <b>{name}</b>\r
                <button\r
                  className="push"\r
                  aria-pressed={connected.includes(name)}\r
                  onClick={() => toggle(name)}\r
                >\r
                  {connected.includes(name) ? 'Disconnect' : 'Connect'}\r
                </button>\r
              </Row>\r
              <small>{type}</small>\r
              <hr />\r
              {desc}\r
              <p>Read shared data</p>\r
              <p>Review changes before syncing</p>\r
            </div>\r
          </Grid>\r
        )}\r
      </div>\r
    </div>\r
  )\r
}\r
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
const marks = {
  shopify:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20292%22%3E%3Cpath%20fill%3D%22%2395bf46%22%20d%3D%22M223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388%201.043-8.678%202.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444%200-.901.018-1.358.044C129.31%203.407%20123.644.779%20118.75.779c-37.465%200-55.364%2046.835-60.976%2070.635c-14.558%204.511-24.9%207.718-26.221%208.133c-8.126%202.549-8.383%202.805-9.45%2010.462C21.3%2095.806.038%20260.235.038%20260.235l165.678%2031.042l89.77-19.42S223.973%2058.8%20223.775%2057.34M156.49%2040.848l-14.019%204.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287%201.04%2013.806%2010.469%2017.358%2021.32m-27.638-19.483c2.304%205.773%203.802%2014.058%203.802%2025.238c0%20.572-.005%201.095-.01%201.624c-9.117%202.824-19.024%205.89-28.953%208.966c5.575-21.516%2016.025-31.908%2025.161-35.828m-11.131-10.537c1.617%200%203.246.549%204.805%201.622c-12.007%205.65-24.877%2019.88-30.312%2048.297l-22.886%207.088C75.694%2046.16%2090.81%2010.828%20117.72%2010.828%22%2F%3E%3Cpath%20fill%3D%22%235e8e3e%22%20d%3D%22M221.237%2054.983a19614%2019614%200%200%200-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527%20256.233l89.762-19.418S223.972%2058.8%20223.774%2057.34c-.201-1.46-1.48-2.268-2.537-2.357%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m135.242%20104.585l-11.069%2032.926s-9.698-5.176-21.586-5.176c-17.428%200-18.305%2010.937-18.305%2013.693c0%2015.038%2039.2%2020.8%2039.2%2056.024c0%2027.713-17.577%2045.558-41.277%2045.558c-28.44%200-42.984-17.7-42.984-17.7l7.615-25.16s14.95%2012.835%2027.565%2012.835c8.243%200%2011.596-6.49%2011.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129%2019.472-53.382%2058.778-53.382c15.145%200%2022.627%204.338%2022.627%204.338%22%2F%3E%3C%2Fsvg%3E',
}
function logo(k) {
  return (
    <img
      src={marks[k]}
      width={18}
      height={18}
      alt=""
      style={{ flexShrink: 0 }}
    />
  )
}
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
export default function IntegrationSettings({ onAction }) {
  const [active, A] = useState(true),
    [key, K] = useState(''),
    [site, S] = useState('lumen-studio.com'),
    [tz, T] = useState('Berlin')
  return (
    <div
      className="ex-integration-settings"
      style={{ width: '100%', maxWidth: 490 }}
    >
      <style>{\`.ex-integration-settings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-integration-settings *{box-sizing:border-box;min-width:0}
.ex-integration-settings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-integration-settings :is(button,select,summary){cursor:pointer}
.ex-integration-settings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-integration-settings button:hover,.ex-integration-settings button[aria-pressed=true]{background:#8883}
.ex-integration-settings button:disabled{opacity:.4;cursor:default}
.ex-integration-settings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-integration-settings .primary:hover{opacity:.84}
.ex-integration-settings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-integration-settings .r+.r{margin-top:9px}
.ex-integration-settings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-integration-settings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-integration-settings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-integration-settings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-integration-settings .tabs button[aria-pressed=true],.ex-integration-settings .tabs button:hover{color:inherit;background:#8883}
.ex-integration-settings small,.ex-integration-settings .quiet{color:var(--dim);font-weight:430}
.ex-integration-settings small{font-size:11.5px}
.ex-integration-settings .push{margin-left:auto}
.ex-integration-settings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-integration-settings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-integration-settings progress{accent-color:var(--blue)}
.ex-integration-settings :is(h2,h3,p){margin:0}
.ex-integration-settings button svg{flex:none}
.ex-integration-settings option{background:var(--plate)}
@container(max-width:620px){.ex-integration-settings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-integration-settings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-integration-settings *{animation:none!important;transition:none!important}}
.ex-integration-settings label>input,.ex-integration-settings select{width:100%;margin-top:8px}.ex-integration-settings fieldset input{flex:1}.ex-integration-settings fieldset:disabled{opacity:.5}\`}</style>
      <div className="box">
        <Row>
          {logo('shopify')}
          <b>Shopify store</b>
          <small>{active ? 'Connected' : 'Off'}</small>
          <input
            className="push"
            aria-label="Enable integration"
            type="checkbox"
            role="switch"
            checked={active}
            onChange={() => {
              A(!active)
              onAction?.(!active)
            }}
          />
        </Row>
        <hr />
        <fieldset disabled={!active} style={{ border: 0, padding: 0 }}>
          <label>
            API key
            <Row>
              <input
                placeholder="Enter a key"
                type="password"
                value={key}
                onChange={(e) => K(e.target.value)}
              />
              <button onClick={() => K(crypto.randomUUID())}>
                Generate sample key
              </button>
            </Row>
          </label>
          <hr />
          <label>
            Site address
            <input value={site} onChange={(e) => S(e.target.value)} />
          </label>
          <small>
            {/^[a-z0-9.-]+[.][a-z]+$/i.test(site)
              ? '✓ Valid domain'
              : 'Enter a domain name without https://'}
          </small>
          <hr />
          <label>
            Time zone
            <select value={tz} onChange={(e) => T(e.target.value)}>
              {['Berlin', 'London', 'Tokyo', 'Hanoi', 'Toronto'].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </fieldset>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("j",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-judge-bracket {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 640px;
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
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
export default function JudgeBracket() {
  const [match, set] = useState(null)
  const names = [
      'Idempotency key',
      'Retry guard',
      'Row lock',
      'No retries',
      'Webhook dedupe',
      'State machine',
      'Button debounce',
      'Refund later',
    ],
    rounds = [
      [0, 1, 2, 3, 4, 5, 6, 7],
      [0, 2, 4, 7],
      [0, 4],
    ],
    scores = [
      [9.1, 6.2, 8.3, 4.1, 8.7, 7.2, 3.8, 5.1],
      [9.2, 8, 8.8, 4.6],
      [9.4, 8.6],
    ]
  return (
    <div className="demo-judge-bracket">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>Judge</b>
          <small>Fix duplicate charges when a payment is retried</small>
          <span className="end">Idempotency key wins</span>
        </div>
        <div className="scroll">
          <div
            style={{
              minWidth: 485,
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: '4%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={rounds
                .slice(0, 2)
                .flatMap((r, j) =>
                  r.map((n, k) => [
                    25 + 35 * j,
                    5 + ((k + 0.5) * 95) / r.length,
                    39 + 35 * j,
                    5 + ((Math.floor(k / 2) * 2 + 1) * 95) / r.length,
                    rounds[j + 1].includes(n) ? '#4ea5f2' : '#444',
                  ]),
                )}
            />
            {rounds.map((r, j) => (
              <div key={j}>
                <small>{['QUARTERFINAL', 'SEMIFINAL', 'FINAL'][j]}</small>
                <div
                  className="stack"
                  style={{ height: 320, justifyContent: 'space-around' }}
                >
                  {r.map((n, k) => (
                    <button
                      className="row node"
                      key={n}
                      style={{
                        color: (rounds[j + 1] ?? [0]).includes(n)
                          ? 'white'
                          : '#969699',
                      }}
                      onClick={() => set([j, k - (k % 2)])}
                    >
                      ✦ {names[n]}
                      <b className="end">{scores[j][k]}</b>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        {match && (
          <div className="tile">
            {[0, 1].map((i) => {
              let [j, k] = match
              return (
                <div key={i}>
                  {names[rounds[j][k + i]]}　{scores[j][k + i]} ·{' '}
                  {
                    [
                      'Deduplicates before charging',
                      'Race window during retry',
                      'Serializes competing writes',
                      'Loses legitimate payments',
                      'Catches repeated events',
                      'Requires extra states',
                      'Only protects the client',
                      'Refund comes after the charge',
                    ][rounds[j][k + i]]
                  }
                </div>
              )
            })}
            <button onClick={() => set(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("k",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState, useId } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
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
function Spark({
  values = [40, 28, 39, 61, 48, 66, 45, 32, 48, 70],
  color = '#31a9ff',
  h = 55,
  bars = false,
  fill = true,
}) {
  const id = useId().replaceAll(':', '')
  const pts = values
    .map((v, i) => [(i * 300) / (values.length - 1), 100 - v].join(','))
    .join(' ')
  return (
    <svg
      style={{ display: 'block', overflow: 'visible' }}
      width="100%"
      height={h}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars ? (
        values.map((v, i) => (
          <rect
            key={i}
            x={(i * 300) / values.length}
            y={100 - v}
            width={175 / values.length}
            height={v}
            rx="2"
            fill={color}
          />
        ))
      ) : (
        <>
          {fill && (
            <polygon
              points={'0,100 ' + pts + ' 300,100'}
              fill={'url(#' + id + ')'}
            />
          )}
          <polyline
            points={pts}
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            stroke={color}
            fill="none"
          />
        </>
      )}
    </svg>
  )
}
function Plot({
  series,
  colors = ['#46b5ff', '#e453ac', '#9750ea', '#16b997', '#888'],
  bars = false,
  fill = true,
  labels = ['Mar 3', 'Mar 6', 'Mar 9'],
  height = 180,
  unit = '$',
}) {
  const [at, focus] = useState(null)
  return (
    <div>
      <div
        tabIndex={0}
        role="group"
        aria-label="Chart. Arrow keys inspect values."
        onKeyDown={(e) => {
          if (e.key.startsWith('Arrow'))
            focus(
              Math.max(
                0,
                Math.min(
                  series[0].length - 1,
                  (at ?? 0) + (e.key === 'ArrowRight' ? 1 : -1),
                ),
              ),
            )
        }}
        onBlur={() => focus(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect()
          focus(
            Math.max(
              0,
              Math.min(
                series[0].length - 1,
                Math.floor(((e.clientX - b.left) * series[0].length) / b.width),
              ),
            ),
          )
        }}
        onPointerLeave={() => focus(null)}
        style={{
          position: 'relative',
          height,
          background:
            'repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)',
        }}
      >
        {series.map((line, i) => (
          <div style={{ position: 'absolute', inset: 0 }} key={i}>
            <Spark
              h={height}
              color={colors[i % colors.length]}
              values={line}
              bars={bars}
              fill={fill && i === 0}
            />
          </div>
        ))}
        {at !== null && (
          <div
            style={{
              position: 'absolute',
              left: ((at + 0.3) / series[0].length) * 100 + '%',
              top: 0,
              bottom: 0,
              borderLeft: '1px dashed #999',
              pointerEvents: 'none',
            }}
          >
            <div
              className="box"
              style={{
                transform: at > series[0].length / 2 ? 'translateX(-100%)' : '',
                minWidth: 70,
              }}
            >
              {series.map((l, i) => (
                <div key={i} style={{ color: colors[i % colors.length] }}>
                  {unit}
                  {l[at]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Row style={{ justifyContent: 'space-between' }}>
        {labels.map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Row>
    </div>
  )
}
export default function KpiChart({ onAction }) {
  const [index, focus] = useState(-1)
  const channels = ['Direct', 'Organic', 'Social', 'Partners', 'Other']
  const colors = ['#68bef8', '#ff57a8', '#be77f4', '#2ed2ae', '#ababab']
  const data = [
    [62, 70, 56, 74, 85, 79, 95],
    [51, 44, 61, 68, 54, 64, 59],
    [21, 28, 24, 17, 30, 25, 34],
    [14, 10, 20, 26, 18, 14, 10],
    [3, 6, 4, 7, 9, 10, 14],
  ]
  return (
    <div className="ex-kpi-chart" style={{ width: '100%', maxWidth: 495 }}>
      <style>{\`.ex-kpi-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-kpi-chart *{box-sizing:border-box;min-width:0}
.ex-kpi-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-kpi-chart :is(button,select,summary){cursor:pointer}
.ex-kpi-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-kpi-chart button:hover,.ex-kpi-chart button[aria-pressed=true]{background:#8883}
.ex-kpi-chart button:disabled{opacity:.4;cursor:default}
.ex-kpi-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-kpi-chart .primary:hover{opacity:.84}
.ex-kpi-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-kpi-chart .r+.r{margin-top:9px}
.ex-kpi-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-kpi-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-kpi-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-kpi-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-kpi-chart .tabs button[aria-pressed=true],.ex-kpi-chart .tabs button:hover{color:inherit;background:#8883}
.ex-kpi-chart small,.ex-kpi-chart .quiet{color:var(--dim);font-weight:430}
.ex-kpi-chart small{font-size:11.5px}
.ex-kpi-chart .push{margin-left:auto}
.ex-kpi-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-kpi-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-kpi-chart progress{accent-color:var(--blue)}
.ex-kpi-chart :is(h2,h3,p){margin:0}
.ex-kpi-chart button svg{flex:none}
.ex-kpi-chart option{background:var(--plate)}
@container(max-width:620px){.ex-kpi-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-kpi-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-kpi-chart *{animation:none!important;transition:none!important}}
\`}</style>
      <div className="box">
        <b>Revenue</b>
        <Row>
          <strong className="big">$96.4k</strong>
          <Tag color="#4aca89">+$7.9k</Tag>
        </Row>
        <br />
        <Plot
          series={index === -1 ? data : [data[index]]}
          colors={index === -1 ? colors : [colors[index]]}
          fill={false}
        />
        <hr />
        <Row>
          {channels.map((name, i) => (
            <button
              key={name}
              style={{ fontSize: 11, padding: '4px 6px', color: colors[i] }}
              onClick={() => focus(index === i ? -1 : i)}
              aria-pressed={index === i}
            >
              {name}
            </button>
          ))}
        </Row>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("l",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Activity } from 'lucide-react'
const styles = \`.demo-latency-range {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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

export default function LatencyRange() {
  const [open, toggle] = useState(false)
  const data = [
      2.2, 2.3, 2.6, 3.1, 3.1, 3.1, 3.9, 2.7, 2.1, 1.9, 2, 1.9, 1.6, 1.7, 1.8,
      1.8,
    ],
    [index, set] = useState(15),
    high = data[index],
    low = +(high * 0.42).toFixed(1)
  return (
    <div className="demo-latency-range">
      <style>{styles}</style>
      <div className="panel" style={{ padding: 0, background: '#242426' }}>
        <div className="row" style={{ padding: '9px 12px' }}>
          <Activity size={16} color="#ff5ba6" />
          <b>Support agent latency</b>
          <button
            className="node end"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Open →'}
          </button>
        </div>
        <div
          className="panel stack"
          style={{ minHeight: 142, justifyContent: 'center' }}
        >
          <div className="row">
            <div style={{ width: '39%' }}>
              <small>NOW · {high}s</small>
              <div
                className="big"
                style={{ fontSize: '1.32em', marginTop: 10 }}
              >
                {low} – {high}s
              </div>
              <small>{high > 2.5 ? 'Above target' : 'Stable range'}</small>
            </div>
            <div className="grow">
              <div
                className="row"
                style={{
                  height: 92,
                  gap: 2,
                  background:
                    'linear-gradient(transparent 37%,#cb4593 38%,transparent 39%)',
                }}
              >
                {data.map((n, i) => (
                  <button
                    key={i}
                    aria-label={'Hour ' + (i + 9)}
                    className="grow"
                    onClick={() => set(i)}
                    style={{ height: '100%', position: 'relative', padding: 0 }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        width: 5,
                        borderRadius: 3,
                        left: '25%',
                        bottom: n * 10 + '%',
                        height: n * 15 + '%',
                        background:
                          i === index
                            ? '#289aff'
                            : n > 2.5
                              ? 'linear-gradient(salmon,#ee4a9a ' +
                                ((n - 2.5) * 100) / (n * 0.6) +
                                '%,#255269 0)'
                              : '#255269',
                      }}
                    />
                  </button>
                ))}
              </div>
              <small
                className="row"
                style={{ justifyContent: 'space-between' }}
              >
                09<span>12</span>
                <span>16</span>
                <span>20</span>00
              </small>
            </div>
          </div>
          {open && (
            <div className="rule">
              Hour {(index + 9) % 24}:00　·　p50 {low}s　·　p95 {high}
              s　·　Target 2.5s
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-memory-graph {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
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
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
    }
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
export default function MemoryGraph() {
  const [active, set] = useState(0),
    [detail, select] = useState(''),
    [runs, replay] = useState(0),
    left = [
      'Likes dark mockups|redesign-drafts.fig',
      'Redesign ships Dec 4|kickoff-notes.docx',
      'Prefers short answers|Chat · Feedback',
      'Product designer at Lumen|maya-cv.pdf',
      'Q4 design budget €48k|Finance · Notion',
    ],
    right = [
      'Vercel|Deployed a preview',
      'Notion|Read standup notes',
      'GitHub|Opened PR #482',
      'Linear|Listed redesign issues',
      'Figma|Reviewed a draft',
    ],
    names = ['Assistant']
  function list(data) {
    return (
      <div className="stack">
        {data.map((x) => (
          <button
            className="node"
            style={{ padding: 9 }}
            key={x}
            aria-pressed={detail === x}
            onClick={() => select(x)}
          >
            <b>◈　{x.split('|')[0]}</b>
            <br />
            <small>{x.split('|')[1]}</small>
          </button>
        ))}
      </div>
    )
  }
  return (
    <div className="demo-memory-graph">
      <style>{styles}</style>
      <div className="stack">
        <div className="row">
          <b>What Assistant knows and can reach</b>
          <small className="end">5 memories · 5 tools</small>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            alignItems: 'center',
            gap: '7%',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          <Wires
            paths={[
              ...left.map((x, i) => [25, 10 + 20 * i, 45, 50]),
              ...right.map((x, i) => [
                54,
                50,
                76,
                ((i + 0.5) * 100) / right.length,
                i > 0 && right.length === 4 ? '#444' : '#388ad2',
              ]),
            ]}
          />
          {list(left)}
          <div className="node">
            <b>⠿　{names[active]}</b>
            <p>
              <small>Personal assistant</small>
            </p>
          </div>
          {list(right)}
        </div>
        {detail && (
          <div className="tile row wrap">
            {detail.replace('|', ' · ')}
            <button className="end" onClick={() => select('')}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
