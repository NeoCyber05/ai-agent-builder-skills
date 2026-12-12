System.register([],(function(e,t){"use strict";return{execute:(function(){e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { GitBranch } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  [
    'fix/tool-backoff',
    'Researcher loops on a rate-limited tool',
    'github.search_code returns 429 and the Researcher retries without backing off – 2,400 calls in ten minutes.',
    'Urgent',
  ],
  [
    'fix/checkout',
    'Empty carts block checkout',
    'The checkout agent reproduced an empty cart failure and prepared two regression tests.',
    'High',
  ],
  [
    'docs/launch',
    'Document the new plans',
    'The Writer needs the latest limits for Pro and Team before publishing.',
    'Normal',
  ],
]

export default function AgentIssueStack() {
  const [index, show] = useState(0)
  const [paused, pause] = useState(false)
  React.useEffect(() => {
    if (paused) return
    const t = setInterval(() => show((v) => (v + 1) % rows.length), 9000)
    return () => clearInterval(t)
  }, [paused])
  const [branch, title, body, priority] = rows[index]
  return (
    <div className="local-agent-issue-stack">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head fade">
          <Badge color="#b36bed">◔</Badge>
          <GitBranch size="1em" />
          {branch}
          <span className="end">Just now</span>
          <button
            type="button"
            onClick={() => pause(!paused)}
            aria-label="Pause or resume"
          >
            {paused ? '▷' : 'Ⅱ'}
          </button>
        </div>
        <b>{title}</b>
        <p className="fade">{body}</p>
        <div className="line">
          <Dot i={[6, 3, 0][index]} />
          {priority}
          <button
            type="button"
            className="end fade"
            onClick={() => show((index + 1) % rows.length)}
          >
            Watchdog is on it　↠
          </button>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-issue-stack {
  width: 100%;
  max-width: 446px;
  margin: auto;
  container-type: inline-size;
  font:
    500 16px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(16px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    padding: 1.35em;
    border-radius: 1.5em;
    box-shadow: 0 12px 30px #0004;
  }
  .surface b {
    font-size: 1.12em;
  }
  .surface p {
    margin: 0.55em 0 1.6em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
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
  [
    'Researcher',
    'Customer interviews',
    '46',
    '54',
    '',
    'Opus 5.5 · collecting quotes',
  ],
  ['Writer', 'Draft pricing page', '25', '64', '', 'Sonnet 5.5 · idle'],
  ['Reviewer', 'Review', '89', '11', '', 'GPT-5 · reviewing copy'],
  [
    'Ops',
    'Rotate API keys · Needs you',
    '34',
    '66',
    '',
    'Gemini Flash · waiting for approval',
  ],
]

export default function AgentLanes() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-lanes">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>✧ Agents　 2 running　 1 needs you</b>
          <small className="end">Last 30m</small>
        </div>
        <div className="timeline">
          <div className="line">
            <div className="who" />
            <div
              className="line fill"
              style={{ justifyContent: 'space-between' }}
            >
              {['−25m', '−20m', '−15m', '−10m', '−5m', 'now'].map((s) => (
                <small key={s}>{s}</small>
              ))}
            </div>
            <div className="duration" />
          </div>
          {rows.map(([name, label, left, width, time, note], i) => (
            <div key={name} className="lane line">
              <div className="who">
                <Dot i={i} /> {name}
              </div>
              <div className="track">
                {i !== 2 && (
                  <span
                    className="span fade"
                    style={{
                      left: 0,
                      width: '20%',
                      background: '#2c2c2e',
                      border: 'none',
                    }}
                  >
                    {['Pricing', 'Brief', '', 'Setup'][i]}
                  </span>
                )}
                <button
                  type="button"
                  className="span"
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                  title={label + ' · ' + note}
                  style={{
                    left: left + '%',
                    width: width + '%',
                    color: colors[i % 8],
                    backgroundColor: colors[i % 8] + '21',
                  }}
                >
                  <span>{label}</span>
                </button>
              </div>
              <small className="duration">{time}</small>
            </div>
          ))}
        </div>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected][1]}</b> · {rows[selected][5]}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-lanes {
  width: 100%;
  max-width: 612px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .duration {
    display: none;
  }
  .track {
    height: 3.8em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
const marks = {
  hubspot:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E',
  'slack-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E',
  'notion-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E',
  stripe:
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20214%22%3E%3Cpath%20fill%3D%22%23635bff%22%20d%3D%22M512%20110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85%200-54.33%2028.73-54.33%2064.854c0%2042.808%2024.179%2064.426%2058.88%2064.426c16.925%200%2029.725-3.84%2039.396-9.244v-28.445c-9.67%204.836-20.764%207.823-34.844%207.823c-13.796%200-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071%209.814-22.756%2018.774-22.756c8.675%200%2017.92%206.685%2017.92%2022.756zm-90.31-51.627c-13.939%200-22.899%206.542-27.876%2011.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12%203.698%2012.657%208.96%2025.173%208.96c25.458%200%2048.64-20.48%2048.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534%2097.991c-8.391%200-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124%208.818-6.968%2016.925-6.968c12.942%200%2021.902%2014.506%2021.902%2033.137c0%2019.058-8.818%2033.28-21.902%2033.28M241.493%2036.551l35.698-7.68V0l-35.698%207.538zm0%2010.809h35.698v124.444h-35.698zm-38.257%2010.524L200.96%2047.36h-30.72v124.444h35.556V87.467c8.39-10.951%2022.613-8.96%2027.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582%2010.524m-71.112-41.386l-34.702%207.395l-.142%20113.92c0%2021.05%2015.787%2036.551%2036.836%2036.551c11.662%200%2020.195-2.133%2024.888-4.693V140.8c-4.55%201.849-27.022%208.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982%2083.484c0-5.546%204.551-7.68%2012.09-7.68c10.808%200%2024.461%203.272%2035.27%209.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2%2044.942%200%2060.018%200%2085.192c0%2039.252%2054.044%2032.995%2054.044%2049.92c0%206.541-5.688%208.675-13.653%208.675c-11.804%200-26.88-4.836-38.827-11.378v33.849c13.227%205.689%2026.596%208.106%2038.827%208.106c29.582%200%2049.92-14.648%2049.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774%22%2F%3E%3C%2Fsvg%3E',
  'vercel-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E',
  'github-icon':
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23161614%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22%2F%3E%3C%2Fsvg%3E',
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
export default function AgentLedger({ onAction }) {
  const colors = [
    '#519bff',
    '#9765ef',
    '#ed5095',
    '#ed9b32',
    '#18c6b0',
    '#929195',
  ]
  const [at, A] = useState(-1)
  const pick = (i) => {
    A(i === at ? -1 : i)
    onAction?.(i)
  }
  const [undone, U] = useState([2, 5])
  return (
    <div className="ex-agent-ledger" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-agent-ledger{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-ledger *{box-sizing:border-box;min-width:0}
.ex-agent-ledger :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-ledger :is(button,select,summary){cursor:pointer}
.ex-agent-ledger button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-ledger button:hover,.ex-agent-ledger button[aria-pressed=true]{background:#8883}
.ex-agent-ledger button:disabled{opacity:.4;cursor:default}
.ex-agent-ledger .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-ledger .primary:hover{opacity:.84}
.ex-agent-ledger .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-ledger .r+.r{margin-top:9px}
.ex-agent-ledger .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-ledger .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-ledger .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-ledger .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-ledger .tabs button[aria-pressed=true],.ex-agent-ledger .tabs button:hover{color:inherit;background:#8883}
.ex-agent-ledger small,.ex-agent-ledger .quiet{color:var(--dim);font-weight:430}
.ex-agent-ledger small{font-size:11.5px}
.ex-agent-ledger .push{margin-left:auto}
.ex-agent-ledger .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-ledger hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-ledger progress{accent-color:var(--blue)}
.ex-agent-ledger :is(h2,h3,p){margin:0}
.ex-agent-ledger button svg{flex:none}
.ex-agent-ledger option{background:var(--plate)}
@container(max-width:620px){.ex-agent-ledger .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-ledger .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-ledger *{animation:none!important;transition:none!important}}
.ex-agent-ledger .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-ledger .line+.line{border-top:1px solid var(--line)}.ex-agent-ledger button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-ledger .strip{overflow:auto}.ex-agent-ledger .dot{width:7px;height:7px;border-radius:2px;flex:none}\`}</style>
      <div className="box">
        <Row>
          <Grid3X3 size={14} color="#389bf8" />
          <b>Ledger</b>
          <small>Launch agent</small>
          <span className="push" />
          {8 - undone.length} changes · {undone.length} undone
        </Row>
        <hr />
        {[
          'Sent email to 3,812 customers',
          'Posted in #launch',
          'Updated Q4 Goals',
          'Updated Pricing FAQ',
          'Created coupon LAUNCH20',
          'Changed price of Pro plan',
          'Deployed affectui.com',
          'Merged PR #482',
        ].map((s, i) => (
          <button
            className="line"
            key={s}
            onClick={() => {
              U(
                undone.includes(i)
                  ? undone.filter((j) => j !== i)
                  : [...undone, i],
              )
              onAction?.(s)
            }}
          >
            {
              [
                logo('hubspot'),
                logo('slack-icon'),
                logo('notion-icon'),
                logo('notion-icon'),
                logo('stripe'),
                logo('stripe'),
                logo('vercel-icon'),
                logo('github-icon'),
              ][i]
            }
            <span
              style={{
                textDecoration: undone.includes(i) ? 'line-through' : '',
                opacity: undone.includes(i) ? 0.55 : 1,
              }}
            >
              {s}
              <br />
              <small>
                {
                  [
                    'New price and code LAUNCH20',
                    'With a link to the pricing page',
                    'Q3 actuals → $34 per seat',
                    '3 answers rewritten',
                    '20% off the first year',
                    '$29 / month → $34 / month',
                    '#481 → #483 in production',
                    'pricing-v2 → main',
                  ][i]
                }
              </small>
            </span>
            <small className="push">
              {undone.includes(i) ? 'Undone · Restore' : i + 2 + 'm ago · Undo'}
            </small>
          </button>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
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
  {
    name: 'Plan',
    model: 'Split the coupon feature',
    description: '',
    status: '',
    x: 10,
    y: 17,
    width: 19,
    info: '15 planned tasks',
  },
  {
    name: 'Build',
    model: 'Tests ready to be run',
    description: '',
    status: '',
    x: 30,
    y: 17,
    width: 19,
    info: 'Changed 7 files',
  },
  {
    name: 'QA',
    model: 'All 6 checks passed',
    description: '',
    status: '',
    x: 50,
    y: 17,
    width: 19,
    info: '6 tests passed',
  },
  {
    name: 'Review',
    model: 'Scanning the diff',
    description: '',
    status: '',
    x: 70,
    y: 17,
    width: 19,
    info: 'Reviewing checkout',
  },
  {
    name: 'Ship',
    model: 'Waiting for review',
    description: '',
    status: '',
    x: 90,
    y: 17,
    width: 19,
    info: 'Waiting for review',
  },
  {
    name: 'Checkout · 375px',
    model: 'Screenshot · QA',
    description: '',
    status: '',
    x: 10,
    y: 83,
    width: 19,
    info: 'Mobile layout passed',
  },
  {
    name: 'Checkout · 1440px',
    model: 'Screenshot · QA',
    description: '',
    status: '',
    x: 30,
    y: 83,
    width: 19,
    info: 'Desktop layout passed',
  },
  {
    name: 'Coupon applied',
    model: 'Screenshot · QA',
    description: '',
    status: '',
    x: 50,
    y: 83,
    width: 19,
    info: 'Discount applied',
  },
  {
    name: 'Build log',
    model: 'Log · Build',
    description: '',
    status: '',
    x: 70,
    y: 83,
    width: 19,
    info: 'Build passed in 2.4s',
  },
  {
    name: 'Security scan',
    model: 'Passing · Security',
    description: '',
    status: '',
    x: 90,
    y: 83,
    width: 19,
    info: '0 vulnerabilities',
  },
]
const links = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 6],
  [2, 7],
  [3, 8],
  [4, 9],
]

export default function AgentLoop() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-loop">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Dev loop　 5 steps · frontend</b>
          <small className="end">Iteration 3　1m 42s　192K tokens</small>
        </div>
        <small>Steps</small>
        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              {i > 4 && (
                <div className="artifact">
                  <Badge color="#65d593">Pass</Badge>
                </div>
              )}
              <b>{name}</b>
              <small>{model}</small>
            </button>
          ))}
        </div>
        <small>Artifacts · 5</small>
        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-loop {
  width: 100%;
  max-width: 662px;
  margin: auto;
  container-type: inline-size;
  font:
    500 10px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(10px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(10px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 26em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 29.9em;
    }
  }
  .node {
    padding: 0.55em;
    background: #2b2b2e;
    font-size: 0.91em;
  }
  .node:nth-of-type(4) {
    background: #253146;
  }
  .artifact {
    height: 5em;
    background: repeating-linear-gradient(#333338 0 0.5em, #2a2a2d 0.5em 0.7em);
    text-align: right;
    margin-bottom: 0.5em;
  }
  .diagram:before {
    content: "↰ QA → Build 2×　　　 ↰ Changes requested";
    position: absolute;
    top: 44%;
    left: 23%;
    color: #aaa;
    font-size: 0.9em;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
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
  {
    name: 'Inbox',
    model: 'Mail, chat and tickets',
    description:
      'Locked out after 2FA\\nOur plan renews next week\\nPricing for 40 seats?',
    status: '3',
    x: 15,
    y: 17,
    width: 30,
    info: '3 requests waiting for dispatch',
  },
  {
    name: 'Dispatcher',
    model: 'Sorts every request',
    description:
      'Export crashes on large CSV\\nCan we pause instead of cancel?\\nAccount access',
    status: 'Sorting',
    x: 50,
    y: 17,
    width: 37,
    info: 'Route by customer intent and urgency',
  },
  {
    name: 'You',
    model: 'When it isn’t sure',
    description: 'Can we pause instead of cancel?',
    status: '1',
    x: 85,
    y: 17,
    width: 30,
    info: 'Plan renewal is tomorrow. Could you pause it for a month?',
  },
  {
    name: 'BILLING',
    model: '13',
    description:
      'Need a VAT invoice for Q1\\nCharged twice for March\\nInvoice shows wrong address',
    status: '',
    x: 16,
    y: 69,
    width: 32,
    info: 'Invoices and refunds',
  },
  {
    name: 'SUPPORT',
    model: '17',
    description:
      'Reset link never arrives\\nCSV import drops rows\\nSSO login loops back',
    status: '',
    x: 50,
    y: 69,
    width: 32,
    info: 'Account access and bug triage',
  },
  {
    name: 'SALES',
    model: '7',
    description: 'Demo for our team?\\nStartup plan for 40 seats?',
    status: '',
    x: 84,
    y: 69,
    width: 32,
    info: 'New leads and pricing',
  },
]
const links = [
  [0, 1],
  [1, 2, 2],
  [1, 3],
  [1, 4],
  [1, 5],
]

export default function AgentMailroom() {
  const [selected, select] = useState(-1)
  const [owner, assign] = useState('')
  return (
    <div className="local-agent-mailroom">
      <style>{styles}</style>
      <div className="surface">
        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line">
                <Dot i={i} />
                <div className="fill">
                  <b>{name}</b> <small>{model}</small>
                </div>
                {status && <Badge>{status}</Badge>}
              </div>
              {(i === 2 && owner
                ? ['Sent to ' + owner]
                : description.split('\\n')
              ).map((s, j) => (
                <div key={s} className={i < 3 ? 'desc' : 'panel'}>
                  <Dot i={j + 1} /> {s}
                  {i > 2 && (
                    <small>
                      {['Northwind Ops', 'Lars Erik', 'Run Holdings'][j]} ·{' '}
                      {3 + j}m
                    </small>
                  )}
                </div>
              ))}
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
            {selected === 2 &&
              rows.slice(3).map((r) => (
                <button
                  type="button"
                  key={r.name}
                  className="chip"
                  onClick={() => assign(r.name)}
                >
                  {r.name}
                </button>
              ))}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-mailroom {
  width: 100%;
  max-width: 712px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 33em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 37.949999999999996em;
    }
  }
  .node {
    background: #1b1b1e;
  }
  .node .desc {
    font-size: 0.92em;
  }
  .node .panel {
    margin-top: 0.45em;
    background: #222225;
  }
  @container (max-width:430px) {
    .diagram {
      height: 46em;
    }
    .node {
      font-size: 0.94em;
    }
  }
  @container (max-width: 590px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }

  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'

import React, { useState } from 'react'
import { X, Grid2X2 } from 'lucide-react'

const stations = [
  ['Question', 0, 0],
  ['Search', 1, 0],
  ['Read docs', 2, 0],
  ['Write fix', 3, 1, 'under'],
  ['Brief', 0, 2, 'under'],
  ['Split work', 1, 2, 'before'],
  ['Track', 3, 2, 'under'],
  ['Review', 5, 2, 'after'],
  ['Branch', 2, 1],
  ['Tests', 4, 1],
  ['Draft notes', 2, 3, 'under'],
  ['Screenshots', 3, 3, 'under'],
  ['Proofread', 4, 3, 'right'],
  ['Help article', 5, 4, 'under'],
  ['Translate', 6, 4, 'under'],
  ['Publish docs', 7, 4, 'under'],
  ['E2E tests', 7, 3, 'under'],
  ['Load test', 8, 3, 'under'],
  ['Sign-off', 8, 2, 'right'],
  ['Staging', 6, 2, 'under'],
  ['Production', 9, 1],
]
const routes = [
  ['Planner', '#589aff', [4, 5, 6, 7, 19, 18, 20]],
  ['Coder', '#b06eff', [5, 8, 3, 9, 7]],
  ['Writer', '#21cdb7', [5, 10, 11, 12, 7]],
  ['Researcher', '#ff9f39', [0, 1, 2, 3]],
  ['QA', '#ff559d', [7, 16, 17, 18]],
  ['Support', '#8994ff', [12, 13, 14, 15]],
]
const point = ([, x, y]) => [6.35 + 9.7 * x, 8 + 20.6 * y]
const pending = new Set([17, 18, 19, 20])

export default function AgentMetroMap({ onAction }) {
  const [route, select] = useState(-1)
  const [stop, inspect] = useState(-1)
  function choose(i) {
    select(i === route ? -1 : i)
    inspect(-1)
    onAction?.(i)
  }
  const visible = (i) =>
    route < 0 ? stop < 0 || routes[i][2].includes(stop) : route === i
  return (
    <div className="diagram-metro-map">
      <style>{styles}</style>
      <div className="board">
        <div className="title">
          <b>Ship v2.4</b>
          <div className="choices push">
            {routes.map(([name, color], i) => (
              <button
                type="button"
                key={name}
                onClick={() => choose(i)}
                aria-pressed={i === route}
              >
                <i style={{ background: color }} />
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="scene">
          <svg
            className="wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {routes.map(([, color, path], i) =>
              path.slice(1).map((next, k) => {
                const [x, y] = point(stations[path[k]]),
                  [nx, ny] = point(stations[next])
                const d =
                  'M' +
                  x +
                  ' ' +
                  y +
                  (next === 16 ? 'L 63.8 68.5 Q 65 69.8 66 69.8 ' : '') +
                  'L' +
                  nx +
                  ' ' +
                  ny
                return (
                  <path
                    key={i + '-' + k}
                    d={d}
                    stroke={color}
                    opacity={!visible(i) ? 0.1 : pending.has(next) ? 0.29 : 1}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={route === i ? 2.75 : 1.65}
                  />
                )
              }),
            )}
          </svg>
          {stations.map((station, i) => {
            const [name, , , position = 'above'] = station
            const [x, y] = point(station)
            const owners = routes.filter(
              (r, j) => r[2].includes(i) && visible(j),
            )
            const color = owners.length === 1 ? owners[0][1] : '#bcc4d1'
            return (
              <button
                type="button"
                key={name}
                className={'stop ' + position}
                aria-pressed={stop === i}
                onClick={() => {
                  inspect(stop === i ? -1 : i)
                  select(-1)
                  onAction?.(name)
                }}
                style={{
                  left: x + '%',
                  top: y + '%',
                  opacity: !owners.length
                    ? 0.24
                    : pending.has(i) && i !== stop
                      ? 0.56
                      : 1,
                  '--accent': color,
                }}
              >
                {i === 7 || i === 16 ? (
                  <Grid2X2
                    size="1.4em"
                    color={i === 7 ? '#6eaaff' : '#ed609d'}
                  />
                ) : (
                  <i />
                )}
                <span>{name}</span>
              </button>
            )
          })}
        </div>
        {(route >= 0 || stop >= 0) && (
          <div className="summary" role="status">
            {stop >= 0 ? (
              <span>
                <b>{stations[stop][0]}</b> ·{' '}
                {routes
                  .filter((r) => r[2].includes(stop))
                  .map((r) => r[0])
                  .join(', ')}{' '}
                ·{' '}
                {pending.has(stop)
                  ? 'Scheduled'
                  : [7, 16].includes(stop)
                    ? 'Working'
                    : 'Complete'}
              </span>
            ) : (
              <span>
                <b>{routes[route][0]}</b> ·{' '}
                {routes[route][2].map((i) => stations[i][0]).join(' → ')}
              </span>
            )}
            <button
              type="button"
              aria-label="Show all routes"
              onClick={() => {
                inspect(-1)
                select(-1)
              }}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.diagram-metro-map {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 0.38em;
  }
  .choices button {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
    padding: 0.42em 0.68em;
    background: #29292d;
    font-size: 0.94em;
  }
  .choices button:hover,
  .choices button[aria-pressed="true"] {
    background: #3a3a41;
  }
  .choices i {
    width: 1em;
    height: 2px;
  }
  .scene {
    height: clamp(300px, 53cqw, 400px);
    margin-top: 2em;
    font-size: clamp(10px, 1.58cqw, 11.5px);
  }
  .stop {
    position: absolute;
    transform: translate(-50%, -50%);
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    transition: opacity 0.2s;
  }
  .stop i {
    width: 0.86em;
    height: 0.86em;
    border-radius: 50%;
    border: 1.6px solid var(--accent);
    background: #222228;
  }
  .stop svg {
    padding: 2px;
    background: #2c2c34;
    border-radius: 0.35em;
  }
  .stop span {
    position: absolute;
    white-space: nowrap;
    bottom: 100%;
    line-height: 1.22;
  }
  .stop.under span {
    top: 100%;
    bottom: auto;
  }
  .stop.before span {
    right: 50%;
  }
  .stop.after span {
    left: 85%;
  }
  .stop.right span {
    left: 100%;
    bottom: auto;
  }
  .stop:hover i,
  .stop[aria-pressed="true"] i {
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent);
  }
  .stop:hover span,
  .stop[aria-pressed="true"] span {
    color: var(--accent);
  }
  @container (max-width:620px) {
    .choices {
      margin: 0;
      width: 100%;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
    .scene {
      margin-top: 1em;
      height: 340px; margin-bottom: 1.2em;
    }
    .stop span {
      white-space: normal;
      width: 6em;
    }
    .stop.under span,
    .stop.above span {
      left: 50%;
      transform: translateX(-50%);
    }
    .stop:nth-of-type(12) span,
    .stop:nth-of-type(15) span {
      top: 4.15em;
    }
    .stop:nth-of-type(2) span {
      top: 100%;
      bottom: auto;
    }
    .stop:nth-of-type(18) span {
      top: auto;
      bottom: 100%;
    }
    .stop:nth-of-type(21) span {
      right: -0.25em;
      left: auto;
      transform: none;
      text-align: right;
    }
    .stop.right span {
      width: 5em;
      text-align: left;
    }
    .stop:nth-of-type(1) span,
    .stop:nth-of-type(5) span {width:max-content}
    .stop:nth-of-type(13) span {bottom:100%;left:15%;width:max-content}
    .stop:nth-of-type(14) span { left:25% } .stop:nth-of-type(16) span{left:75%}.stop:nth-of-type(19) span {
      left: 65%;
      width: max-content;
      bottom: 100%;
    }
    .stop:nth-of-type(6) span {
      right: 0;
    }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("g",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { ChevronsUpDown, GitBranch, Terminal, FileText } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Badge({ children, color = '#b5b5bb' }) {
  return (
    <span className="chip" style={{ color, background: color + '1a' }}>
      {children}
    </span>
  )
}
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
}
const rows = [
  ['Built the preview in 41s', '2.7s'],
  ['Drafted the release notes', '2.8s'],
  ['Compared 38 commits', '2.4s'],
  ['Checked release branch', '0.9s'],
  ['Read release brief', '0.8s'],
]

export default function AgentMonitor() {
  const [decision, decide] = useState('')
  const [expanded, expand] = useState(false)
  return (
    <div className="local-agent-monitor">
      <style>{styles}</style>
      <div className="surface">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && !decision) {
              if (e.key === 'Escape') decide('Declined')
              if (e.key === 'Enter') decide('Allowed')
            }
          }}
        >
          <div className="line wrap head">
            <span style={{ color: '#fa8e61', fontSize: '1.45em' }}>✳</span>
            <div className="fill">
              <b>Claude Opus 5.5</b>
              <small>Release agent · web</small>
            </div>
            <span>$0.060</span>
            <Badge color="#ffcc44">{decision || '● Needs you'}</Badge>
            <button
              type="button"
              onClick={() => expand(!expanded)}
              aria-label="Toggle log"
            >
              <ChevronsUpDown size="1em" />
            </button>
          </div>
          <div className="line panel">
            <GitBranch size="1em" />
            <b>Ready to ship</b>
            <code className="fill">gh release create v3.0</code>
            <small>0:15</small>
          </div>
          <div className="line head">
            {rows.map(([s]) => (
              <i key={s} className="fill meter" />
            ))}
            <Dot i={3} />
          </div>
          {rows.slice(0, expanded ? 5 : 3).map(([s, t], i) => (
            <div key={s} className="item line fade">
              {i === 0 ? (
                <Terminal size="1em" />
              ) : i === 1 ? (
                <FileText size="1em" />
              ) : (
                <GitBranch size="1em" />
              )}
              {s}
              <small className="end">{t}</small>
            </div>
          ))}
          <div className="line wrap" style={{ marginTop: '1em' }}>
            {decision ? (
              <button type="button" className="chip" onClick={() => decide('')}>
                Reset
              </button>
            ) : (
              <>
                <button type="button" onClick={() => decide('Declined')}>
                  Decline <kbd>Esc</kbd>
                </button>
                <button
                  type="button"
                  className="cta"
                  onClick={() => decide('Allowed')}
                >
                  Allow ↵
                </button>
              </>
            )}
            <small className="end">4/6</small>
            <button type="button" onClick={() => expand(!expanded)}>
              Log ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-monitor {
  width: 100%;
  max-width: 548px;
  margin: auto;
  container-type: inline-size;
  font:
    500 19px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .wrap {
    flex-wrap: wrap;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(19px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .panel {
    background: #393324;
    margin-bottom: 1em;
    padding: 0.55em;
  }
  .panel code {
    background: #1c1c1d;
  }
  .fill small {
    display: block;
  }
  .meter {
    height: 0.4em;
  }
  .surface {
    border: 1px solid #303034;
    box-shadow: 0 12px 24px #0003;
  }
}
\`
`},Symbol.toStringTag,{value:"Module"}))),e("h",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { X, Bot } from 'lucide-react'
const colors = [
  '#44adff',
  '#b282ff',
  '#f451a5',
  '#ffad4f',
  '#3bcbba',
  '#65d593',
  '#f77961',
  '#8e97ff',
]
function Dot({ i = 0 }) {
  return <span className="mark" style={{ color: colors[i % colors.length] }} />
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
  {
    name: 'Lena Hoffmann',
    model: 'Operations lead',
    description: 'Leads 2 people',
    status: '',
    x: 50,
    y: 13,
    width: 25,
    info: 'Noah Bennett and Mara Lindqvist report to Lena',
  },
  {
    name: 'Noah Bennett',
    model: 'Support lead',
    description: 'Owns 2 agents',
    status: '',
    x: 24,
    y: 39,
    width: 24,
    info: 'Triage and Refunds escalate to Noah',
  },
  {
    name: 'Mara Lindqvist',
    model: 'Engineering lead',
    description: 'Owns 3 agents',
    status: '',
    x: 75,
    y: 39,
    width: 25,
    info: 'Code review, Test runner and Docs writer',
  },
  {
    name: 'Triage',
    model: 'Haiku 4.5',
    description: 'Working',
    status: '',
    x: 12,
    y: 66,
    width: 23,
    info: 'Sorting new customer tickets',
  },
  {
    name: 'Refunds',
    model: 'Sonnet 4.5',
    description: 'Working',
    status: '',
    x: 38,
    y: 66,
    width: 23,
    info: 'Reviewing refund requests',
  },
  {
    name: 'Code review',
    model: 'GPT-5',
    description: 'Working',
    status: '',
    x: 75,
    y: 66,
    width: 24,
    info: 'Checking recent changes',
  },
  {
    name: 'Test runner',
    model: 'Gemini 2.5',
    description: 'Working',
    status: '',
    x: 62,
    y: 91,
    width: 23,
    info: 'Testing checkout changes',
  },
  {
    name: 'Docs writer',
    model: 'Sonnet 4.5',
    description: 'Idle',
    status: '',
    x: 88,
    y: 91,
    width: 23,
    info: 'Waiting for tests to pass',
  },
]
const links = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [5, 6],
  [5, 7],
]

export default function AgentOrgChart() {
  const [selected, select] = useState(-1)
  return (
    <div className="local-agent-org-chart">
      <style>{styles}</style>
      <div className="surface">
        <div className="line head">
          <b>Operations</b>
          <small className="end">3 people · 4/5 working</small>
        </div>

        <div className="diagram">
          <svg
            aria-hidden="true"
            className="edges"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {links.map(([a, b, c = 0], j) => {
              const p = rows[a],
                q = rows[b],
                mid = (p.y + q.y) / 2,
                side = (p.x + q.x) / 2
              const d =
                Math.abs(p.y - q.y) > 20
                  ? 'M' + p.x + ' ' + p.y + ' V' + mid + ' H' + q.x + ' V' + q.y
                  : 'M' +
                    p.x +
                    ' ' +
                    p.y +
                    ' H' +
                    side +
                    ' V' +
                    q.y +
                    ' H' +
                    q.x
              return (
                <path
                  key={j}
                  d={d}
                  fill="none"
                  stroke={
                    selected === a || selected === b
                      ? colors[c % 8]
                      : selected < 0
                        ? colors[c % 8] + '77'
                        : '#343438'
                  }
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={selected === a || selected === b ? 1.5 : 0.8}
                  strokeLinejoin="round"
                />
              )
            })}
          </svg>
          {rows.map(({ name, model, description, status, x, y, width }, i) => (
            <button
              type="button"
              className="node"
              key={i}
              style={{ left: x + '%', top: y + '%', width: width + '%' }}
              onClick={() => {
                select(selected === i ? -1 : i)
              }}
              aria-pressed={selected === i}
            >
              <div className="line panel">
                <span
                  className="avatar"
                  style={{ background: colors[i] + '44' }}
                >
                  {i < 3 ? (
                    name
                      .split(' ')
                      .map((s) => s[0])
                      .join('')
                  ) : (
                    <Bot size="1.2em" />
                  )}
                </span>
                <span>
                  <b>{name}</b>
                  <small>{model}</small>
                </span>
              </div>
              <div className="line">
                <Dot i={i + 1} />
                <Dot i={i + 2} />
                <small className="end">{description}</small>
              </div>
            </button>
          ))}
        </div>

        {selected >= 0 && (
          <Detail close={() => select(-1)}>
            <b>{rows[selected].name}</b> ·{' '}
            {rows[selected].info ||
              rows[selected].description ||
              rows[selected].model}{' '}
          </Detail>
        )}
      </div>
    </div>
  )
}
const styles = /* css */ \`.local-agent-org-chart {
  width: 100%;
  max-width: 746px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 37em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 42.55em;
    }
  }
  .node {
    padding: 0;
  }
  .node .line {
    padding: 0.5em;
  }
  .node .panel {
    background: #2c2d31;
  }
  .avatar {
    display: grid;
    place-items: center;
    border-radius: 100%;
    width: 2em;
    height: 2em;
  }
  .edges path {
    stroke: #55555b;
  }
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }
    .diagram .node:first-of-type { grid-column:1/-1; border-top-color:var(--blue); }
  }
}
\`
`},Symbol.toStringTag,{value:"Module"})))})}}));
