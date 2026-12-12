import React, { useState } from 'react'
import {
  Bell,
  BellOff,
  AtSign,
  Check,
  ChevronDown,
  CircleHelp,
  CopyPlus,
  Ellipsis,
  FileText,
  FileSpreadsheet,
  FolderOpen,
  Headphones,
  Image,
  MessageSquare,
  Pin,
  PinOff,
  Trash2,
  Undo2,
  UserRoundPlus,
} from 'lucide-react'

const people = [
  { name: 'Mira Park', role: 'Product design', status: 'online' },
  { name: 'Sam Ly', role: 'Engineering', status: 'busy' },
  { name: 'Ivy Tran', role: 'Content', status: 'away' },
  { name: 'Alex Reed', role: 'Accessibility', status: 'online' },
  { name: 'Atlas', role: 'Review agent', kind: 'agent', color: '#16aa98' },
]

export function ReviewerPicker({ Avatar, AvatarGroup }) {
  const [selected, setSelected] = useState(['Mira Park', 'Sam Ly', 'Atlas'])
  function toggle(name) {
    setSelected((names) =>
      names.includes(name) ? names.filter((n) => n !== name) : [...names, name],
    )
  }
  return (
    <section className="demoPanel reviewers">
      <header>
        <div>
          <strong>Assign reviewers</strong>
          <small aria-live="polite">{selected.length} selected</small>
        </div>
        {selected.length ? (
          <AvatarGroup size={32} max={3} aria-label="Selected reviewers">
            {people
              .filter((p) => selected.includes(p.name))
              .map(({ name, kind, color }) => (
                <Avatar key={name} name={name} kind={kind} color={color} />
              ))}
          </AvatarGroup>
        ) : (
          <UserRoundPlus size={20} />
        )}
      </header>
      {people.map(({ role, ...person }) => {
        const active = selected.includes(person.name)
        return (
          <button
            key={person.name}
            type="button"
            className="demoEntry"
            aria-pressed={active}
            onClick={() => toggle(person.name)}
          >
            <Avatar {...person} size={40} working={!!person.kind && active} />
            <span>
              <strong>{person.name}</strong>
              <small>{role}</small>
            </span>
            <span className="demoTick">
              {active && <Check size={14} strokeWidth={3} />}
            </span>
          </button>
        )
      })}
    </section>
  )
}

const dailyTotals = [
  20, 18, 21, 23, 25, 17, 19, 23, 27, 26, 29, 26, 22, 27, 31, 28, 22, 23, 26,
  30, 33, 30, 31, 24, 32, 26, 29, 41, 36, 46,
]
const reports = {
  7: {
    previous: 195,
    reply: '12 min → 8 min',
    open: '18 → 12',
    reopened: '3 → 4',
  },
  30: {
    previous: 720,
    reply: '15 min → 10 min',
    open: '26 → 12',
    reopened: '16 → 16',
  },
}
export function SupportReport({ Summary }) {
  const [days, choose] = useState(7)
  const daily = dailyTotals.slice(-days)
  const { previous, reply, open, reopened } = reports[days]
  const total = daily.reduce((sum, value) => sum + value, 0)
  return (
    <section className="demoPanel supportReport">
      <header>
        <strong>
          <Headphones size={18} />
          Support inbox
        </strong>
        <div className="demoPeriod" role="group" aria-label="Reporting period">
          {[7, 30].map((n) => (
            <button
              type="button"
              key={n}
              aria-pressed={days === n}
              onClick={() => choose(n)}
            >
              {n} days
            </button>
          ))}
        </div>
      </header>
      <div aria-live="polite">
        <div className="resolved">
          <div>
            <small>Tickets resolved</small>
            <b>{total}</b> <em>+{Math.round(100 * (total / previous - 1))}%</em>
          </div>
          <div
            className="dailyBars"
            role="img"
            aria-label={'Daily resolutions: ' + daily.join(', ')}
          >
            {daily.map((value, i) => (
              <i
                key={i}
                style={{ height: value * 2 + '%' }}
                title={value + ' resolved'}
              />
            ))}
          </div>
        </div>
        <Summary
          key={days}
          title="Queue health"
          period={'vs. prior ' + days + ' days'}
          icon={<MessageSquare />}
          changes={[
            {
              label: 'First reply',
              change: reply,
              tone: 'good',
              direction: 'down',
            },
            {
              label: 'Open tickets',
              change: open,
              tone: 'good',
              direction: 'down',
            },
            {
              label: 'Reopened',
              change: reopened,
              tone: days === 7 ? 'bad' : 'neutral',
              direction: 'up',
            },
          ]}
        />
      </div>
    </section>
  )
}

const assistant = { name: 'Atlas', assistant: true }
const checks = {
  text: 'All links work. One image still needs alt text.',
  status: 'Checked 6 items',
  details: [
    '5 links returned a valid page.',
    'The cover image has no description.',
  ],
}
export function ReviewThread({ Thread }) {
  const [messages] = useState(() => [
    {
      id: 'question',
      author: people[0],
      text: '@Atlas, is the newsletter ready to send?',
      createdAt: Date.now() - 120000,
    },
    {
      id: 'review',
      author: assistant,
      createdAt: Date.now() - 60000,
      ...checks,
    },
  ])
  async function answer(text) {
    await new Promise((resolve) => setTimeout(resolve, 1600))
    const reply = /link|check|ready|kiểm tra|liên kết/i.test(text)
      ? checks
      : {
          text: 'Suggested alt text: “Two designers reviewing a mobile checkout screen.”',
          status: 'Reviewed the cover image',
          details: [
            'Describes the people and their task.',
            'The suggestion is ready for your review.',
          ],
        }
    return {
      id: 'reply-' + Date.now(),
      author: assistant,
      createdAt: Date.now(),
      ...reply,
    }
  }
  return (
    <Thread
      title="Newsletter review"
      messages={messages}
      assistant={assistant}
      currentUser={people[1]}
      onReply={answer}
    />
  )
}

const documents = [
  { id: 1, name: 'Launch brief', info: 'Document · 2 min ago', icon: FileText },
  { id: 2, name: 'Cover art', info: 'Image · 18 min ago', icon: Image },
  {
    id: 3,
    name: 'Mailing list',
    info: 'Spreadsheet · Yesterday',
    icon: FileSpreadsheet,
  },
]
export function FileMenu({ Menu }) {
  const [files, update] = useState(documents)
  const [active, highlight] = useState(null)
  const [last, remember] = useState(null)
  function edit(next, message) {
    remember({ files, message })
    update(next)
  }
  function actions(file) {
    return [
      {
        label: file.pinned ? 'Unpin' : 'Pin to top',
        icon: file.pinned ? <PinOff size={16} /> : <Pin size={16} />,
        onSelect: () =>
          edit(
            files.map((f) => (f === file ? { ...f, pinned: !f.pinned } : f)),
            file.name + (file.pinned ? ' unpinned' : ' pinned'),
          ),
      },
      {
        label: 'Duplicate',
        icon: <CopyPlus size={16} />,
        onSelect: () =>
          edit(
            [
              ...files,
              {
                ...file,
                id: Date.now(),
                name: file.name + ' copy',
                info: 'Just now',
                pinned: false,
              },
            ],
            file.name + ' duplicated',
          ),
      },
      {
        label: 'Move to trash',
        icon: <Trash2 size={16} />,
        divider: true,
        danger: true,
        onSelect: () =>
          edit(
            files.filter((f) => f !== file),
            file.name + ' moved to trash',
          ),
      },
    ]
  }
  function showMenu(event) {
    const row = event.currentTarget
    const bounds = row.getBoundingClientRect()
    row.dispatchEvent(
      new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        clientX: bounds.right - 36,
        clientY: bounds.top + bounds.height / 2,
      }),
    )
  }
  return (
    <section className="demoPanel fileMenu">
      <header>
        <strong>
          <FolderOpen size={19} />
          Newsletter files
        </strong>
        <small>
          {files.length} {files.length === 1 ? 'file' : 'files'}
        </small>
      </header>
      {[...files]
        .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned))
        .map((file) => (
          <Menu
            key={file.id}
            title={file.name}
            items={actions(file)}
            onOpenChange={(open) => highlight(open ? file.id : null)}
          >
            <button
              type="button"
              className="demoEntry"
              aria-haspopup="menu"
              aria-expanded={active === file.id}
              aria-label={'Actions for ' + file.name}
              onClick={showMenu}
            >
              <span className="demoFile">
                <file.icon size={21} />
              </span>
              <span>
                <strong>
                  {file.name}{' '}
                  {file.pinned && <Pin size={13} aria-label="Pinned" />}
                </strong>
                <small>{file.info}</small>
              </span>
              <Ellipsis size={20} />
            </button>
          </Menu>
        ))}
      <footer>
        {last ? (
          <>
            <span role="status">{last.message}</span>
            <button
              type="button"
              onClick={() => {
                update(last.files)
                remember(null)
              }}
            >
              <Undo2 size={14} />
              Undo
            </button>
          </>
        ) : (
          <>
            <CircleHelp size={15} />
            Right-click or tap a file for actions.
          </>
        )}
      </footer>
    </section>
  )
}

const alerts = [
  { label: 'All activity', description: 'Every comment and reply', icon: Bell },
  { label: 'Mentions only', description: 'Only direct mentions', icon: AtSign },
  { label: 'Mute thread', description: 'No notifications', icon: BellOff },
]
export function Notifications({ Menu, mini }) {
  const [choice, choose] = useState(1)
  const Icon = alerts[choice].icon
  return (
    <Menu
      title="Notifications"
      width={236}
      open={mini ? true : undefined}
      items={alerts.map(({ label, description, icon: Glyph }, index) => ({
        label,
        description,
        icon: <Glyph size={16} />,
        checked: index === choice,
        onSelect: () => choose(index),
      }))}
      trigger={({ triggerProps }) =>
        mini ? null : (
          <button className="demoNotify" type="button" {...triggerProps}>
            <Icon size={17} />
            {alerts[choice].label}
            <ChevronDown size={16} />
          </button>
        )
      }
    />
  )
}
