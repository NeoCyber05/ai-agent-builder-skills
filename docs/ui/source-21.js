System.register([],(function(e,t){"use strict";return{execute:(function(){e("m",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-model-router {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .big {
    font-size: 1.65em;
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
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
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
export default function ModelRouter() {
  const [policy, set] = useState(1),
    models = ['Claude Opus 5.5', 'GPT-5.5', 'Gemini 3 Flash', 'Grok 5 Fast'],
    colors = ['#e25e4c', '#eabf21', '#55c28b', '#1c94ff'],
    prices = [0.0126, 0.0048, 0.0006, 0.002],
    shares = [
      [2, 9, 70, 19],
      [17, 42, 27, 14],
      [62, 25, 7, 6],
    ][policy]
  return (
    <div className="demo-model-router">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>Model router</b>
          <span className="end ok">● chat-prod</span>
        </div>
        <div className="row wrap">
          <small>Blended cost · Live policy</small>
          <span className="end" />
          <Tabs
            value={policy}
            onChange={set}
            labels={['Cost', 'Balanced', 'Quality']}
          />
        </div>
        <div>
          <b className="big">
            $
            {shares
              .reduce((s, x, i) => s + (prices[i] * x) / 100, 0)
              .toFixed(4)}
          </b>{' '}
          <small>/ 1K tokens</small>
        </div>
        <div
          style={{
            position: 'relative',
            isolation: 'isolate',
            margin: '20px 0',
          }}
        >
          <Wires
            paths={shares.map((s, i) => [
              1,
              50,
              57,
              12.5 + i * 25,
              colors[i],
              1 + s / 10,
            ])}
          />
          {models.map((x, i) => (
            <div key={x} style={{ marginLeft: '57%', lineHeight: '32px' }}>
              <span style={{ color: colors[i] }}>●　✦ </span>
              {x}
            </div>
          ))}
        </div>
        <div className="row">
          <b>Routes</b>
          <small className="end">Share　　 p95　　 $ / 1K</small>
        </div>
        {models.map((x, i) => (
          <div className="row" key={x}>
            <span className="grow">{x}</span>
            <div style={{ width: '15%' }}>
              <Bar value={shares[i]} color={colors[i]} />
            </div>
            <small>
              {shares[i]}%　{[2.16, 1.34, 0.51, 0.74][i]}s　$
              {prices[i].toFixed(4)}
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("a",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
function Row({ children, ...p }) {
  return (
    <div className="r" {...p}>
      {children}
    </div>
  )
}
function Tabs({ names, value, set }) {
  return (
    <div className="tabs">
      {names.split('|').map((s, i) => (
        <button key={s} aria-pressed={i === value} onClick={() => set(i)}>
          {s}
        </button>
      ))}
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
export default function ModelUsage({ onAction }) {
  const [metric, M] = useState(0),
    [detail, D] = useState('Tasks across all models')
  const rows = [
    ['Anthropic', '#fc5543', 4.06, 'Opus|Sonnet|Haiku'],
    ['OpenAI', '#f8be0d', 2.76, 'GPT|Mini|Nano'],
    ['Google', '#61ca94', 1.98, 'Pro|Flash|Lite'],
    ['xAI', '#028fff', 0.96, 'Grok|Mini|Fast'],
  ]
  const shown = (n) =>
    [
      n.toFixed(2) + 'M',
      '$' + (n * 112).toFixed(2),
      Math.round(n * 3380) + ' requests',
    ][metric]
  return (
    <div className="ex-model-usage" style={{ width: '100%', maxWidth: 680 }}>
      <style>{\`.ex-model-usage{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-usage *{box-sizing:border-box;min-width:0}
.ex-model-usage :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-usage :is(button,select,summary){cursor:pointer}
.ex-model-usage button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-usage button:hover,.ex-model-usage button[aria-pressed=true]{background:#8883}
.ex-model-usage button:disabled{opacity:.4;cursor:default}
.ex-model-usage .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-usage .primary:hover{opacity:.84}
.ex-model-usage .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-usage .r+.r{margin-top:9px}
.ex-model-usage .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-usage .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-usage .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-usage .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-usage .tabs button[aria-pressed=true],.ex-model-usage .tabs button:hover{color:inherit;background:#8883}
.ex-model-usage small,.ex-model-usage .quiet{color:var(--dim);font-weight:430}
.ex-model-usage small{font-size:11.5px}
.ex-model-usage .push{margin-left:auto}
.ex-model-usage .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-usage hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-usage progress{accent-color:var(--blue)}
.ex-model-usage :is(h2,h3,p){margin:0}
.ex-model-usage button svg{flex:none}
.ex-model-usage option{background:var(--plate)}
@container(max-width:620px){.ex-model-usage .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-usage .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-usage *{animation:none!important;transition:none!important}}
.ex-model-usage .chart{height:270px;display:flex;align-items:end;margin-top:10px;background:repeating-linear-gradient(#8882 0 1px,transparent 1px 33%)}.ex-model-usage .chart>div{width:25%;text-align:center}.ex-model-usage .chart button{margin:2px auto;padding:0;width:54%;display:block;border:0;border-radius:2px}\`}</style>
      <div className="box">
        <Row>
          This week <b>{shown(9.76)}</b>
          <Tag color="#4cd08d">+38%</Tag>
          <div className="push">
            <Tabs
              names="Tokens|Cost|Requests"
              value={metric}
              set={(i) => {
                M(i)
                D('Tasks across all models')
              }}
            />
          </div>
        </Row>
        <div className="chart">
          {rows.map(([name, c, total, models], i) => (
            <div key={name}>
              <small>{shown(total)}</small>
              {models.split('|').map((model, j) => {
                let v = total * [0.18, 0.28, 0.54][j]
                return (
                  <button
                    key={j}
                    aria-label={model}
                    onFocus={() => D(name + ' · ' + model + ' · ' + shown(v))}
                    onPointerEnter={() =>
                      D(name + ' · ' + model + ' · ' + shown(v))
                    }
                    style={{
                      background: c,
                      opacity: 0.45 + j * 0.27,
                      height: v * (40 + metric * 4) * Math.pow(0.9, i * metric),
                    }}
                  />
                )
              })}
              <small>{name}</small>
            </div>
          ))}
        </div>
        <hr />
        {detail}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("p",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-parallel-attempts {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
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
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
function Bar({ value, color = '#419dfa', height = 6 }) {
  return (
    <div
      style={{
        height,
        background: '#ffffff11',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: Math.min(100, value) + '%',
          height: '100%',
          background: color,
          transition: 'width .4s',
        }}
      />
    </div>
  )
}
function usePlayback(start, total, ms = 1000) {
  const [step, setStep] = React.useState(start),
    [playing, setPlaying] = React.useState(true)
  React.useEffect(() => {
    if (playing && step < total) {
      const t = setTimeout(() => setStep(step + 1), ms)
      return () => clearTimeout(t)
    }
  }, [step, playing, total, ms])
  const control = (
    <button
      onClick={() => {
        if (step === total) setStep(0)
        setPlaying(step === total || !playing)
      }}
    >
      {step === total ? 'Replay' : playing ? 'Pause' : 'Resume'}
    </button>
  )
  return [step, control, setStep]
}
export default function ParallelAttempts() {
  const [step, control] = usePlayback(0, 12, 900),
    progress = [56, 70, 53].map((v, i) =>
      Math.min(100, v + step * [5, 6, 4][i]),
    ),
    done = progress.filter((x) => x === 100).length
  return (
    <div className="demo-parallel-attempts">
      <style>{styles}</style>
      <div className="stack">
        <div className="row wrap">
          <b>☷　Best of 3</b>
          <small>Fix the flaky checkout test</small>
          <span className="end">{done} of 3 done</span>
          {control}
        </div>
        {['Opus 5.5', 'GPT-6 Sol', 'Gemini 3.8 Pro'].map((x, i) => (
          <div className="node row" key={x}>
            <div style={{ width: '45%' }}>
              <b>✦ {x}</b>{' '}
              <small>
                {
                  [
                    'Add a retry with backoff',
                    'Mock the payment API',
                    'Wait for the network',
                  ][i]
                }
              </small>
              <br />
              <span className="blue">
                {progress[i] < 100
                  ? 'Running tests ' + Math.floor(progress[i] / 5) + '/20'
                  : 'Score ' + [8.1, 9.4, 7.5][i]}
              </span>
            </div>
            <div className="grow">
              <Bar
                value={progress[i]}
                color={progress[i] < 100 ? '#417caa' : '#62c690'}
              />
            </div>
            {progress[i]}%
            <small>\${(0.17 + i * 0.02 + step * 0.01).toFixed(2)}</small>
          </div>
        ))}
        {done === 3 && <b className="ok">✓ GPT-6 Sol selected · 9.4</b>}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("b",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'
import { GitBranch } from 'lucide-react'
const styles = \`.demo-permission-request {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
function Tabs({ labels, value, onChange }) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
export default function PermissionRequest() {
  const [scope, set] = useState(0),
    [result, decide] = useState(''),
    options = ['Just once', '1 hour', 'Always']
  return (
    <div className="demo-permission-request">
      <style>{styles}</style>
      <div className="panel stack">
        {result ? (
          <div className="row">
            Push to main · {result}
            <button className="end" onClick={() => decide('')}>
              {result === 'Denied' ? 'Review' : 'Revoke'}
            </button>
          </div>
        ) : (
          <>
            <div className="row">
              <GitBranch size={19} />
              <div>
                <b>Coder</b> wants to <b>push to main</b>
                <br />
                <small>acme/web</small>
              </div>
              <span className="end warn">⚠ Risky</span>
            </div>
            <p style={{ marginLeft: 30 }}>
              The fix for the flaky checkout test passed review and all 214
              checks.
            </p>
            <small className="rule">What will happen　3</small>
            {[
              'src/checkout/cart.ts',
              'tests/checkout.spec.ts',
              'Deploys to production after the merge',
            ].map((x, i) => (
              <div className="row" key={x}>
                ▧　{x}
                <span className="end ok">{['+12', '+31', ''][i]}</span>
                <span className="bad">{['−4', '−2', ''][i]}</span>
              </div>
            ))}
            <div className="rule">
              <Tabs labels={options} value={scope} onChange={set} />
            </div>
            <div className="row">
              <button className="end" onClick={() => decide('Denied')}>
                Deny
              </button>
              <button className="strong" onClick={() => decide(options[scope])}>
                Allow {['once', '1 hour', 'always'][scope]} ↵
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("c",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-petri-net {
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
export default function PetriNet() {
  const [done, set] = useState([1, 2]),
    nodes = [
      'Build API',
      'Build UI',
      'Write docs',
      'Integrate',
      'Review docs',
      'Release',
    ],
    dependencies = [[], [], [], [0, 1], [2], [3, 4]]
  return (
    <div className="demo-petri-net">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⠿　Ship v2.4</b>
          <small className="end">{done.length}/6 fired</small>
          <button onClick={() => set([])}>Reset</button>
        </div>
        <div className="scroll">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              minWidth: 450,
              gap: '18px 12%',
              position: 'relative',
              isolation: 'isolate',
            }}
          >
            <Wires
              paths={[
                [20, 16, 45, 50],
                [20, 50, 45, 50],
                [20, 84, 45, 84],
                [58, 50, 80, 50],
                [58, 84, 80, 50],
              ]}
            />
            {nodes.map((x, i) => {
              const count = dependencies[i].filter((v) =>
                  done.includes(v),
                ).length,
                ready = count === dependencies[i].length,
                past = done.includes(i)
              return (
                <button
                  key={x}
                  className="node stack"
                  disabled={past || !ready}
                  onClick={() => set([...done, i])}
                  style={{
                    gridArea: [
                      [1, 1],
                      [2, 1],
                      [3, 1],
                      [2, 2],
                      [3, 2],
                      [2, 3],
                    ][i].join('/'),
                    padding: 10,
                  }}
                >
                  <small>
                    ⠿{' '}
                    {
                      [
                        'Backend',
                        'Frontend',
                        'Docs',
                        'QA',
                        'Review',
                        'Release',
                      ][i]
                    }{' '}
                    agent
                  </small>
                  <b>{x}</b>
                  <span className={past ? 'ok' : 'blue'}>
                    {past
                      ? '✓ Done'
                      : ready
                        ? i === 5
                          ? 'Approve'
                          : '● Fire'
                        : count + '/' + dependencies[i].length + ' inputs'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("d",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-plan-vs-actual {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 585px;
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
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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

export default function PlanVsActual() {
  const [focus, set] = useState(-1),
    planned = [20, 40, 60, 30, 45, 35, 15],
    actual = [16, 52, 85, 28, 38, 55, 14]
  return (
    <div className="demo-plan-vs-actual">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row wrap">
          <b>☷ Plan vs actual</b>
          <small>Ship the pricing page</small>
          <span className="end">3:32 / 2:55</span>
          <span className="warn">+38s behind</span>
        </div>
        <div className="rule">
          <div className="row">
            <small>STEP</small>
            <small className="end">
              0:30　　 1:00　　 1:30　　 2:00　　 2:30　　 3:00
            </small>
          </div>
          {[
            'Read the brief',
            'Draft the copy',
            'Build the layout',
            'Write the tests',
            'Wire up Stripe',
            'Run tests and fix',
            'Open the pull request',
          ].map((x, i) => {
            const delta = actual[i] - planned[i]
            return (
              <button
                className="row"
                key={x}
                aria-pressed={i === focus}
                onClick={() => set(i)}
                style={{ width: '100%' }}
              >
                <span style={{ width: '29%' }}>✓ {x}</span>
                <div className="grow chart" style={{ height: 18 }}>
                  <div
                    style={{
                      position: 'absolute',
                      top: 4,
                      left: [0, 7, 7, 28, 39, 55, 72][i] + '%',
                      height: 11,
                      width: actual[i] / 2.7 + '%',
                      background: delta > 0 ? '#835022' : '#564568',
                      outline: '1px dashed #888',
                    }}
                  />
                </div>
                <small className={delta > 0 ? 'warn' : 'ok'}>
                  {delta > 0 ? '+' : ''}
                  {delta}s
                </small>
              </button>
            )
          })}
        </div>
        <small className="rule">
          {focus < 0
            ? '▢ Plan　■ Actual　■ Over plan　　ETA 3:33'
            : 'Planned ' + planned[focus] + 's · Actual ' + actual[focus] + 's'}
        </small>
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"}))),e("e",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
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
      <style>{\`.ex-project-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
\`}</style>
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
`},Symbol.toStringTag,{value:"Module"}))),e("f",Object.freeze(Object.defineProperty({__proto__:null,default:`'use client'
import React, { useState } from 'react'

const styles = \`.demo-prompt-history {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 540px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .blue {
    color: #59adff;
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

export default function PromptHistory() {
  const [versions, set] = useState([
      'Draft a launch email for our new pricing',
      'Make it shorter',
      'Add a line about the free tier',
      'Make it more playful',
    ]),
    [active, select] = useState(-1)
  const [draft, edit] = useState('')
  return (
    <div className="demo-prompt-history">
      <style>{styles}</style>
      <div className="panel stack">
        <div className="row">
          <b>⚯ Prompt history</b>
          <small>Launch email</small>
          <small className="end">
            {versions.length} prompts · {versions.length - 2} versions
          </small>
        </div>
        {versions.map((v, i) => (
          <div
            key={i}
            style={{
              borderLeft: '1px solid #438bd8',
              marginLeft: i > 2 ? 15 : 0,
            }}
          >
            <button
              className="row"
              style={{
                width: '100%',
                opacity: i > 0 && i < versions.length - 1 ? 0.56 : 1,
              }}
              onClick={() => {
                select(i)
                edit(v)
              }}
            >
              <span className="blue">⠿</span>
              {v}
              <small className="end wide">
                launch-email.docx　$0.0{(i % 4) + 1}
              </small>
            </button>
            {active === i && (
              <form
                className="row tile"
                onSubmit={(e) => {
                  e.preventDefault()
                  set([...versions, draft])
                  select(-1)
                }}
              >
                <input
                  className="grow"
                  value={draft}
                  required
                  onChange={(e) => edit(e.target.value)}
                />
                <button>Branch</button>
                <button type="button" onClick={() => select(-1)}>
                  ×
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
`},Symbol.toStringTag,{value:"Module"})))})}}));
