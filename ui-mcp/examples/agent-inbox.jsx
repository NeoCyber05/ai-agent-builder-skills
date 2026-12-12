'use client'
import React, { useState } from 'react'
import {
  Sparkle,
  Bot,
  PanelsLeftBottom,
  List,
  MessageSquare,
  Wrench,
  Check,
  AlertTriangle,
  RotateCcw,
  Ban,
} from 'lucide-react'

const initial = [
  {
    id: 1,
    title: 'Migrate users table',
    text: 'Split accounts and profiles. Staging checks passed.',
    model: 'Opus 5.5',
    time: '6m 14s',
    messages: 9,
    tools: 14,
    status: 'waiting',
    steps: [
      'Mapped schema and relations',
      'Prepared migration',
      'Dry run passed on staging',
      'Confirm production change',
    ],
  },
  {
    id: 2,
    title: 'Clean up CRM contacts',
    text: 'Review possible duplicates before merging records.',
    model: 'Sonnet 4.6',
    time: '2m',
    messages: 2,
    tools: 6,
    status: 'failed',
    steps: ['Imported contacts', 'Merge requires confirmation'],
  },
  {
    id: 3,
    title: 'Review PR #482',
    text: 'Checking billing webhooks and running the test suite.',
    model: 'Opus 5.5',
    time: '3m 42s',
    messages: 12,
    tools: 21,
    status: 'running',
    steps: ['Fetched pull request', 'Running unit tests'],
  },
  {
    id: 4,
    title: 'Release notes v2.4',
    text: 'Grouping merged changes by feature and owner.',
    model: 'Sonnet 4.6',
    time: '1m 8s',
    messages: 4,
    tools: 5,
    status: 'running',
    steps: ['Loaded release history', 'Grouping changes'],
  },
  {
    id: 5,
    title: 'Weekly metrics digest',
    text: 'Combined metrics from three dashboards into one summary.',
    model: 'Haiku 4.5',
    time: '18s',
    messages: 1,
    tools: 8,
    status: 'done',
    steps: ['Read dashboards', 'Generated summary'],
  },
]
const columns = ['Needs you', 'Running', 'Done']
const group = (status) =>
  ['waiting', 'failed'].includes(status) ? 0 : status === 'running' ? 1 : 2
const icons = {
  waiting: AlertTriangle,
  failed: AlertTriangle,
  running: Sparkle,
  done: Check,
  rejected: Ban,
}
const colors = {
  waiting: '#f1b353',
  failed: '#e06452',
  running: '#60afff',
  done: '#55bf8d',
  rejected: '#aaa',
}

export default function AgentInbox({ initialTasks = initial, onAction }) {
  const [tasks, set] = useState(initialTasks)
  const [board, layout] = useState(true)
  const [expanded, toggle] = useState(tasks[0]?.id)
  function change(task, status) {
    set((prev) => prev.map((t) => (t.id === task.id ? { ...t, status } : t)))
    toggle(null)
    onAction?.(task.id, status)
  }
  return (
    <div className="inbox-example">
      <style>{`
 .inbox-example{color:light-dark(#17171b,#edecef);width:100%;font:500 12px/1.4 'Inter Variable',sans-serif;container-type:inline-size;--quiet:light-dark(#636366,#98989d);--base:light-dark(#eeeef1,#19191b);--surface:light-dark(white,#202022)}
 .inbox-example *{box-sizing:border-box}
 .inbox-example :is(header,footer){padding:0;height:auto}
 .inbox-example .ix-row,.inbox-example button{display:flex;align-items:center;gap:6px}
 .inbox-example button{border:none;background:none;color:inherit;font:inherit;cursor:pointer;padding:5px 8px;border-radius:6px}
 .inbox-example button:hover{filter:brightness(1.2);text-decoration:underline}
 .inbox-example .ix-toggle{padding:3px;background:var(--base);border-radius:9px;gap:0;color:var(--quiet)}
 .inbox-example button[aria-pressed=true]{background:var(--surface);color:light-dark(#17171b,#eee)}
 .inbox-example .ix-cols{display:grid;gap:8px;align-items:start}
 .inbox-example .ix-board{grid-template-columns:repeat(3,minmax(0,1fr))}
 .inbox-example .ix-lane{padding:5px;border-radius:11px;background:var(--base);min-width:0}
 .inbox-example .ix-label{padding:6px 8px;letter-spacing:1px;font-size:10px;text-transform:uppercase;color:var(--quiet)}
 .inbox-example .ix-count{background:#8882;padding:0 5px;border-radius:5px;margin-left:auto}
 .inbox-example .ix-item{background:var(--surface);border-radius:9px;box-shadow:0 1px 3px #0002;overflow-wrap:anywhere}
 .inbox-example .ix-item+.ix-item{margin-top:5px}
 .inbox-example button.ix-summary{padding:11px;display:block;width:100%;text-align:left}
 .inbox-example .ix-desc{margin:6px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--quiet);font-weight:430}
 .inbox-example .ix-meta{color:var(--quiet);font-size:11px;gap:4px}
 .inbox-example .ix-history{padding:10px 12px;border-top:1px solid #8882;color:var(--quiet)}
 .inbox-example ol{padding-left:17px;line-height:1.5}
 .inbox-example li{color:inherit;line-height:1.5}
 .inbox-example .ix-primary{background:light-dark(#222,#eee);color:light-dark(white,#181818)}
 @container(max-width:545px){.inbox-example .ix-board{grid-template-columns:1fr}.inbox-example .ix-crumb{display:none}}
 `}</style>
      <div
        className="ix-row"
        style={{ justifyContent: 'space-between', marginBottom: 16 }}
      >
        <div>
          <span className="ix-crumb" style={{ color: 'var(--quiet)' }}>
            Agents　/　
          </span>
          Agent Inbox
        </div>
        <div className="ix-row ix-toggle">
          <button aria-pressed={board} onClick={() => layout(true)}>
            <PanelsLeftBottom size={13} />
            Board
          </button>
          <button aria-pressed={!board} onClick={() => layout(false)}>
            <List size={13} />
            List
          </button>
        </div>
      </div>
      <div className={'ix-cols ' + (board ? 'ix-board' : '')}>
        {columns.map((name, n) => {
          const entries = tasks.filter((t) => group(t.status) === n)
          return (
            <div key={name} className="ix-lane">
              <div className="ix-row ix-label">
                <Sparkle size={11} fill="#4ea5d7" color="#4ea5d7" />
                {name}
                <span className="ix-count">{entries.length}</span>
              </div>
              {entries.map((t) => {
                const Icon = icons[t.status]
                return (
                  <div className="ix-item" key={t.id}>
                    <button
                      type="button"
                      className="ix-summary"
                      aria-expanded={expanded === t.id}
                      onClick={() => toggle(expanded === t.id ? null : t.id)}
                    >
                      <span className="ix-row">
                        <Bot size={15} color="#bc90f7" />
                        {t.title}
                      </span>
                      <span className="ix-desc">{t.text}</span>
                      <span className="ix-row ix-meta">
                        <Icon size={12} color={colors[t.status]} />
                        {t.status === 'running' ? t.time : t.status}
                        <span style={{ flex: 1 }} />
                        <MessageSquare size={12} />
                        {t.messages}
                        <Wrench size={12} />
                        {t.tools}
                      </span>
                    </button>
                    {expanded === t.id && (
                      <div className="ix-history">
                        {t.model}
                        <ol>
                          {t.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                        <div
                          className="ix-row"
                          style={{ justifyContent: 'flex-end' }}
                        >
                          {t.status === 'waiting' && (
                            <>
                              <button onClick={() => change(t, 'rejected')}>
                                Reject
                              </button>
                              <button
                                className="ix-primary"
                                onClick={() => change(t, 'running')}
                              >
                                Approve
                              </button>
                            </>
                          )}
                          {t.status === 'failed' && (
                            <button
                              className="ix-primary"
                              onClick={() => change(t, 'running')}
                            >
                              <RotateCcw size={12} />
                              Retry
                            </button>
                          )}
                          {t.status === 'running' && (
                            <button onClick={() => change(t, 'done')}>
                              Mark done
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
