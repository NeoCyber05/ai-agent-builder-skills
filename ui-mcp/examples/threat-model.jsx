'use client'
import React, { useState } from 'react'
import {
  ShieldCheck,
  ShieldAlert,
  MessagesSquare,
  Database,
  Bot,
  Cloud,
  ArrowRight,
  Check,
} from 'lucide-react'
const nodes = [
  [
    MessagesSquare,
    'Web chat',
    'Customer request',
    'The customer asks about the status of an order.',
  ],
  [
    Bot,
    'Support agent',
    'Message + order ID',
    'Only the support agent can query the customer record.',
  ],
  [
    Database,
    'Customer records',
    'Order details',
    'The lookup returns the shipping status and customer email.',
  ],
  [
    Cloud,
    'Model provider',
    'Draft reply',
    'The external provider receives the prompt for the reply.',
  ],
]
export default function ThreatModel({ onAction }) {
  const [redact, protect] = useState(false)
  const [active, pick] = useState(3)
  const Status = redact ? ShieldCheck : ShieldAlert
  return (
    <section
      className="flow-audit"
      style={{ '--alert': redact ? '#51dbac' : '#ff9386' }}
    >
      <style>{css}</style>
      <div className="fa-body">
        <header>
          <Status size={18} />
          Data flow <span>{redact ? 'Protected' : '1 privacy issue'}</span>
        </header>
        <div className="fa-diagram">
          <div className="fa-zone">
            <small>Workspace</small>
            <div className="fa-pair">
              {node(0)}
              <ArrowRight size={17} />
              {node(1)}
            </div>
            <div className="fa-query">
              <span>Order ID</span>
              <span>Lookup</span>
            </div>
            {node(2)}
          </div>
          <div className="fa-route">
            <span>{redact ? 'Masked' : 'Email'}</span>
            <ArrowRight size={17} />
          </div>
          <div className="fa-zone fa-external">
            <small>Third party</small>
            {node(3)}
          </div>
        </div>
        <div className="fa-description" aria-live="polite">
          <b>{nodes[active][1]}</b> {nodes[active][3]}
        </div>
        <div className="fa-fix">
          <div>
            <b>
              {redact ? 'Email hidden' : 'Email sent outside the workspace'}
            </b>
            <code>{redact ? '[redacted]' : 'mira@example.org'}</code>
          </div>
          <button
            type="button"
            aria-pressed={redact}
            onClick={() => protect(!redact)}
          >
            {redact && <Check size={15} />}
            {redact ? 'Undo' : 'Redact email'}
          </button>
        </div>
      </div>
    </section>
  )
  function node(i) {
    const [Icon, label, caption] = nodes[i]
    return (
      <button
        type="button"
        aria-pressed={active === i}
        onClick={() => {
          pick(i)
          onAction?.(i)
        }}
      >
        <Icon size={18} />
        <b>{label}</b>
        <small>{caption}</small>
      </button>
    )
  }
}
const css = /* css */ `
.flow-audit{container-type:inline-size;width:min(100%,740px);font:500 13px/1.5 system-ui,sans-serif;text-align:left;letter-spacing:-.01em;color:#f1f3f7;--line:#ffffff1f;--sub:#acb5c6}
.flow-audit *{box-sizing:border-box;min-width:0}
.flow-audit .fa-body{background:#191d24;padding:clamp(12px,3cqw,21px);border:1px solid var(--line);border-radius:17px}
.flow-audit header,.flow-audit .fa-fix{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.flow-audit header{font-size:15px;font-weight:650}
.flow-audit header svg,.flow-audit header span,.flow-audit .fa-route,.flow-audit .fa-fix b{color:var(--alert)}
.flow-audit header span{margin-left:auto;font-size:12px}
.flow-audit .fa-diagram{display:grid;grid-template-columns:2fr 76px 1fr;margin:18px 0 12px}
.flow-audit .fa-zone{border:1px dashed #879bb64d;border-radius:12px;padding:12px;background:radial-gradient(#8394a51c 1px,transparent 1px) 0 0/14px 14px}
.flow-audit .fa-zone>small{display:block;margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em;font-size:10px;font-weight:650}
.flow-audit .fa-pair{display:grid;grid-template-columns:1fr 24px 1fr;align-items:center;justify-items:center;color:#7cbbfc}
.flow-audit button{cursor:pointer;background:#242933;color:#f5f6fa;border-radius:9px;padding:12px;border:1px solid var(--line);font:inherit;display:flex;gap:5px;align-items:center}
.flow-audit .fa-zone button{width:100%;flex-direction:column;font-size:12px}
.flow-audit .fa-zone button:is(:hover,[aria-pressed=true]){background:#2a323d;border-color:#74baff}
.flow-audit button svg{color:#74baff}
.flow-audit .fa-external button svg{color:var(--alert)}
.flow-audit small,.flow-audit .fa-description{font-size:11px;color:var(--sub)}
.flow-audit .fa-route{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:62px;align-self:start;font-size:11px}
.flow-audit .fa-query{height:37px;width:48%;margin-left:auto;display:flex;justify-content:center;align-items:center;gap:10px;font-size:10px;color:#82bcfb;background:linear-gradient(#69aeff,#69aeff) center/1px 100% no-repeat}
.flow-audit .fa-zone>button{width:48%;margin-left:auto}
.flow-audit .fa-external>button{width:100%}
.flow-audit .fa-description{font-size:12px;margin:14px 0}
.flow-audit .fa-description b{color:#eff2f8;margin-right:6px}
.flow-audit .fa-fix{background:color-mix(in srgb,var(--alert) 8%,transparent);padding:13px;border-radius:10px;justify-content:space-between;font-size:12px}
.flow-audit .fa-fix button{padding:7px 11px;background:#eff2f6;color:#141821;font-weight:650}
.flow-audit .fa-fix button:hover{background:white}
.flow-audit code{display:block;margin-top:5px}
@container(max-width:600px){.flow-audit .fa-diagram{grid-template-columns:1fr}.flow-audit .fa-route{margin:8px}.flow-audit .fa-route svg{transform:rotate(90deg)}.flow-audit .fa-query{width:100%}.flow-audit .fa-zone>button{width:100%}.flow-audit .fa-zone button{padding:9px 5px}.flow-audit .fa-zone{padding:8px}.flow-audit .fa-pair button{height:100%}}
`
