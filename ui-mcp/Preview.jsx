import React, { useState, useRef, useEffect, lazy, Suspense } from 'react'
import {
  Plus,
  Copy,
  Check,
  ExternalLink,
  RotateCw,
  CopyPlus,
  Share2,
  Link,
  Mail,
  MessageSquare,
  Bell,
  Trash2,
  ChevronRight,
  Bot,
  Pencil,
  ArrowRight,
  Play,
} from 'lucide-react'
import { fileOf } from './catalog'
const modules = import.meta.glob([
  './vendor/affectui/*/*.tsx',
  './examples/*.jsx',
])
const raw = import.meta.glob(
  ['./vendor/affectui/*/*.tsx', './examples/*.jsx'],
  {
    query: '?raw',
    import: 'default',
  },
)
const path = (i, style) =>
  i.tier === 'Free'
    ? './vendor/affectui/' + fileOf(i, style)
    : './examples/' + i.id + '.jsx'
export const source = async (i, style) => {
  const code = await raw[path(i, style)]()
  if (i.tier === 'Free')
    return (
      '/* ' +
      (await import('./vendor/affectui/LICENSE?raw')).default +
      ' */\n' +
      code
    )
  return (
    (i.tier === 'Original'
      ? '// Agent UI original, MIT. Uses React and lucide-react.'
      : '// Independent demo by Agent UI. Uses React and lucide-react.') +
    (i.id === 'chat-composer' ? ' Requires @iconify-json/logos.' : '') +
    '\n' +
    code
  )
}

// Thumbnails are scaled cards: a popover in the top layer would escape them, so it is drawn in place there.
if (typeof HTMLElement !== 'undefined' && HTMLElement.prototype.showPopover) {
  const show = HTMLElement.prototype.showPopover
  HTMLElement.prototype.showPopover = function (...args) {
    if (!this.closest('.mini')) return show.apply(this, args)
    this.setAttribute('data-inplace', '')
    if (getComputedStyle(this).display === 'none') this.style.display = 'block'
  }
}
const team = ['Mira Park', 'Sam Ly', 'Ivy Tran', 'Yu Lin', 'Alex Reed']
const tasks = [
  'Sync invoices to billing',
  'Draft replies for 14 tickets',
  'Weekly usage report',
  'Migrate webhooks',
  'Index the help center',
  'Clean up stale branches',
]
const rows = tasks.map((label, i) => ({
  label,
  id: String(i),
  value: String(i),
  done: i < 2,
}))
const art = (i) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="' +
      ['#4778ad', '#8474a0', '#479b89', '#a96546', '#4e5359'][i] +
      '"/><text x="80" y="100" fill="white" font-family="sans-serif" font-size="58" text-anchor="middle">' +
      team[i][0] +
      '</text></svg>',
  )
const menu = (notify, toggle) => [
  { label: 'Open run', icon: <ExternalLink size={16} />, shortcut: '⌘O' },
  { label: 'Rerun', icon: <RotateCw size={16} />, shortcut: '⌘R' },
  { label: 'Duplicate', icon: <CopyPlus size={16} />, shortcut: '⌘D' },
  {
    label: 'Share',
    icon: <Share2 size={16} />,
    submenu: [
      { label: 'Copy link', icon: <Link size={16} /> },
      { label: 'Send to Slack', icon: <MessageSquare size={16} /> },
      { label: 'Email summary', icon: <Mail size={16} /> },
    ],
  },
  {
    label: 'Notify when done',
    icon: <Bell size={16} />,
    checked: notify,
    type: 'checkbox',
    keepOpen: true,
    divider: true,
    onSelect: toggle,
  },
  {
    label: 'Delete run',
    icon: <Trash2 size={16} />,
    danger: true,
    shortcut: '⌫',
    divider: true,
  },
]
const plan = ['Read 42 tickets', 'Group them by topic', 'Draft the weekly summary']
const tabs = ['All', 'Active', 'Paused'].map((label) => ({
  value: label,
  label,
  id: label,
}))
function Demo({ id, m, mini, look = 'clean' }) {
  const [page, setPage] = useState(2),
    [open, setOpen] = useState(false),
    [menuOpen, setMenuOpen] = useState(false),
    [shown, setShown] = useState(true)
  // Overlays start open so the preview shows them; thumbnails can't be closed.
  const overlay = { open: mini || shown, onOpenChange: setShown }
  const anchor = useRef(null)
  // Open the menu once the preview has settled, so it lines up with its trigger.
  useEffect(() => {
    // Narrow screens have no room beside the trigger: the menu would cover the toolbar.
    if (id !== 'dropdown-menu' || mini || innerWidth < 760) return
    const timer = setTimeout(() => setMenuOpen(true), 450)
    return () => clearTimeout(timer)
  }, [id, mini])
  const button = (label, action = () => setOpen(!open)) => (
    <button className="demoButton" ref={anchor} onClick={action}>
      {label}
    </button>
  )
  const Component =
    m[
      Object.keys(m).find((key) => key.toLowerCase() === id.replaceAll('-', ''))
    ]
  switch (id) {
    case 'badge':
      return (
        <div className="runs">
          <small>RUNS　6</small>
          {tasks.map((t, i) => (
            <div key={t}>
              <span>
                {t}
                <small>
                  {
                    [
                      'Started 2 min ago',
                      'Waiting since 10:42',
                      'Finished in 3m 12s',
                      'Rate limited by GitHub',
                      'Tomorrow at 06:00',
                      'Paused by Mira',
                    ][i]
                  }
                </small>
              </span>
              <m.Badge
                tone={
                  [
                    'info',
                    'warning',
                    'success',
                    'danger',
                    'neutral',
                    'neutral',
                  ][i]
                }
                live={!i}
              >
                {
                  [
                    'Running',
                    'Needs you',
                    'Done',
                    'Failed',
                    'Scheduled',
                    'Paused',
                  ][i]
                }
              </m.Badge>
            </div>
          ))}
        </div>
      )
    case 'avatar':
      return (
        <m.AvatarGroup>
          {team.map((name) => (
            <m.Avatar key={name} name={name} status="online" />
          ))}
        </m.AvatarGroup>
      )
    case 'breadcrumb':
      return (
        <Component
          items={['Workspace', 'Agents', 'Research'].map((label) => ({
            label,
          }))}
        />
      )
    case 'button':
      return (
        <div className="demoStack">
          <div className="demoRow">
            <Component
              icon={open ? <Check size={16} /> : <Play size={16} />}
              onClick={() => setOpen(!open)}
            >
              {open ? 'Plan approved' : 'Approve plan'}
            </Component>
            <Component variant="secondary" icon={<Pencil size={16} />}>
              Edit
            </Component>
            <Component variant="ghost">Skip</Component>
          </div>
          <div className="demoRow">
            <Component size="sm" variant="secondary" loading>
              Deploying
            </Component>
            <Component
              size="sm"
              variant="secondary"
              iconRight={<ArrowRight size={14} />}
            >
              Open logs
            </Component>
            <Component
              size="sm"
              variant="destructive"
              icon={<Trash2 size={14} />}
            >
              Stop run
            </Component>
          </div>
        </div>
      )
    case 'card':
      return (
        <m.Card style={{ width: 340 }}>
          <m.CardHeader
            icon={<Bot size={18} />}
            title="Research agent"
            description="Checks sources and prepares a weekly brief."
            action={<span className="demoLive">Live</span>}
          />
          <m.CardContent>
            <div className="demoStats">
              {[
                ['128', 'Sources'],
                ['96%', 'Cited'],
                ['3m 12s', 'Avg run'],
              ].map(([value, label]) => (
                <span key={label}>
                  <b>{value}</b>
                  <small>{label}</small>
                </span>
              ))}
            </div>
          </m.CardContent>
          <m.CardFooter>Last run 2 hours ago · Next Monday 09:00</m.CardFooter>
        </m.Card>
      )
    case 'change-summary':
      return (
        <Component
          changes={[
            { label: 'Sessions', change: '+15%', tone: 'good' },
            { label: 'Latency', change: '−43ms', tone: 'good' },
          ]}
        />
      )
    case 'checkbox':
      return (
        <Component
          label="Weekly summary"
          description="Email me a digest on Friday"
          defaultChecked
          variant="card"
        />
      )
    case 'code-block':
      return (
        <Component
          code={
            'const response = await agent.run({\n  prompt: "Review my schedule"\n})'
          }
          language="js"
        />
      )
    case 'comment-thread':
      return (
        <Component
          currentUser={{ name: team[1] }}
          messages={[
            {
              id: '1',
              author: { name: team[0] },
              text: 'Can we send this today?',
              createdAt: Date.now() - 360000,
            },
          ]}
        />
      )
    case 'context-menu':
      return (
        <Component items={menu(!open, () => setOpen(!open))}>
          <div className="demoList demoTarget">
            <small>Right-click a run</small>
            {tasks.slice(0, 4).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </Component>
      )
    case 'decision-inbox':
      return (
        <Component
          decisions={rows.map((r) => ({
            ...r,
            title: r.label,
            primary: 'Approve',
            secondary: 'Skip',
          }))}
        />
      )
    case 'dialog':
      return (
        <div className="demoFrame">
          <Component
            contained
            open={page > 0}
            onOpenChange={(next) => setPage(next ? 2 : 0)}
            title="Approve this run?"
            description="The agent will prepare the weekly support summary."
            trigger={<button className="demoButton">Review plan</button>}
            footer={
              <>
                <button className="demoButton" onClick={() => setPage(0)}>
                  Cancel
                </button>
                <button
                  className="demoButton demoPrimary"
                  onClick={() => setPage(0)}
                >
                  Approve
                </button>
              </>
            }
          >
            <ol className="demoPlan">
              {plan.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Component>
        </div>
      )
    case 'dropdown-menu':
      return (
        <div className="demoMenu">
          <Component
            items={menu(!open, () => setOpen(!open))}
            title="Run #482"
            open={menuOpen}
            onOpenChange={setMenuOpen}
            trigger={({ triggerProps }) => (
              <button className="demoButton" {...triggerProps}>
                Run actions
              </button>
            )}
          />
          {/* The live menu opens in the top layer, which a scaled thumbnail can't hold; draw it in place instead. */}
          {mini && <MenuPicture items={menu(true)} c={look === 'clean' ? 'ui-dmc' : 'ui-dm'} />}
        </div>
      )
    case 'empty-state':
      return (
        <Component
          title="No scheduled runs"
          description="Schedule a run to see it here."
        />
      )
    case 'filter-menu':
      return (
        <Component groups={[{ id: 'runs', label: 'Runs', options: tabs }]} />
      )
    case 'form-field':
      return (
        <Component label="Agent name">
          <input className="demoButton" defaultValue="Research agent" />
        </Component>
      )
    case 'hover-card':
      return (
        <Component
          {...overlay}
          width={260}
          content={
            <div className="demoHover">
              <b>Research agent</b>
              <span>Collects sources and drafts the weekly brief.</span>
              <small>128 sources · last run 2 hours ago</small>
            </div>
          }
        >
          <button className="demoButton">Research agent</button>
        </Component>
      )
    case 'icon-button':
      return (
        <div className="demoRow">
          {['ghost', 'secondary', 'primary'].map((variant) => (
            <Component
              key={variant}
              variant={variant}
              icon={open ? <Check /> : <Plus />}
              label="Add"
              onClick={() => setOpen(!open)}
            />
          ))}
        </div>
      )
    case 'otp-input':
      return <Component label="Verification code" defaultValue="4829" />
    case 'rating':
      return (
        <div className="demoRow">
          <Component defaultValue={4} size="lg" />
          <Component variant="thumbs" defaultValue="up" />
        </div>
      )
    case 'spinner':
      return (
        <div className="demoRow">
          <Component size={22} label="Indexing" /> Indexing 1,204 files…
        </div>
      )
    case 'kbd':
      return (
        <div className="demoRow">
          Search library <Component keys={['mod', 'k']} />
        </div>
      )
    case 'message-actions':
      return (
        <div>
          Found four new reports.
          <Component text="Found four new reports." />
        </div>
      )
    case 'notification-stack':
      return (
        <Component
          notices={rows.map((r) => ({
            ...r,
            title: r.label,
            text: 'Updated by Mira',
          }))}
        />
      )
    case 'pagination':
      return <Component page={page} onPageChange={setPage} pageCount={8} />
    case 'popover':
      return (
        <div>
          {button('View details', () => setShown(!shown))}
          <Component
            open={mini || shown}
            onClose={() => setShown(false)}
            anchor={anchor}
            title="Last sync"
            description="Completed 8 minutes ago"
          >
            <div className="demoStats">
              <span>
                <b>1,204</b>
                <small>Files</small>
              </span>
              <span>
                <b>14</b>
                <small>Updated</small>
              </span>
              <span>
                <b>0</b>
                <small>Errors</small>
              </span>
            </div>
          </Component>
        </div>
      )
    case 'profile-menu':
      return (
        <Component
          name="Mira Park"
          email="mira@example.org"
          setup={{ done: 2, total: 3 }}
        />
      )
    case 'progress-tracker':
      return <Component steps={rows.slice(0, 4)} />
    case 'resizable':
      return (
        <div className="demoPanes">
          <m.ResizablePanelGroup>
            <m.ResizablePanel defaultSize={38} minSize={25}>
              <b>Sources</b>
              {tasks.slice(0, 4).map((t) => (
                <small key={t}>{t}</small>
              ))}
            </m.ResizablePanel>
            <m.ResizableHandle withHandle />
            <m.ResizablePanel>
              <b>Preview</b>
              <p>Invoices for March are synced. 14 ticket replies are drafted and waiting for review.</p>
            </m.ResizablePanel>
          </m.ResizablePanelGroup>
        </div>
      )
    case 'scroll-area':
      return (
        <Component style={{ height: 145 }}>
          {tasks.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Component>
      )
    case 'segmented-control':
    case 'select':
      return <Component options={tabs} defaultValue="Active" />
    case 'separator':
      return (
        <div className="demoList">
          <span>Draft replies for 14 tickets</span>
          <span>Sync invoices to billing</span>
          <Component label="Last week" />
          <span>Weekly usage report</span>
          <span>Migrate webhooks</span>
        </div>
      )
    case 'skeleton':
      return (
        <div style={{ width: '90%' }}>
          <Component width="65%" height={19} />
          <br />
          <Component height={14} />
        </div>
      )
    case 'smart-recommendation':
      return (
        <Component
          options={tabs.map((t, i) => ({
            ...t,
            reason: ['Includes archived runs', 'Most relevant', 'Review later'][
              i
            ],
            signal: i + 1,
          }))}
        />
      )
    case 'switch':
      return <Component label="Notify when finished" defaultChecked />
    case 'tag-input':
      return (
        <Component
          placeholder="Add a tag"
          defaultValue={['Design', 'Review']}
        />
      )
    case 'text-area':
      return <Component placeholder="Give the agent some context…" />
    case 'text-field':
      return (
        <Component
          label="Project name"
          defaultValue="Report assistant"
          clearable
        />
      )
    case 'tips-panel':
      return (
        <Component
          tips={rows.slice(0, 3).map((r) => ({
            ...r,
            title: r.label,
            description: 'Set up a recurring run.',
            action: 'Schedule',
          }))}
        />
      )
    case 'toggle-group':
      return <Component items={tabs} defaultValue="Active" />
    case 'tool-call-card':
      return (
        <div style={{ width: '100%' }}>
          <Component
            name="search_documents"
            summary="Found 3 documents"
            status="success"
            duration={840}
            args={{ query: 'Q3 roadmap', limit: 3 }}
            result={[
              { title: 'Q3 roadmap', updated: 'Oct 2' },
              { title: 'Launch checklist', updated: 'Sep 28' },
              { title: 'Pricing notes', updated: 'Sep 21' },
            ]}
            defaultOpen
          />
        </div>
      )
    case 'tooltip':
      return (
        <Component content="Copy link" {...overlay}>
          <button className="demoButton">
            <Copy size={18} />
          </button>
        </Component>
      )
    case 'tree-view':
      return (
        <Component
          items={[{ label: 'Workspace', id: 'root', children: rows }]}
          defaultExpanded={['root']}
        />
      )
    case 'number-input':
      return <Component label="Max retries" defaultValue={3} min={0} max={10} />
    case 'date-picker':
      return (
        <Component
          label="Run on"
          defaultValue={new Date(2026, 11, 14)}
          defaultOpen
        />
      )
    case 'color-picker':
      return <Component defaultValue="#0190FE" {...overlay} />
    case 'logo-marquee':
      return (
        <div style={{ width: 460 }}>
          <Component
            labels="beside"
            logos={['Northwind', 'Wavelength', 'Oslo Labs', 'Ridge', 'Beacon', 'Lumen'].map(
              (name, i) => ({
                name,
                color: ['#5aa9ff', '#ff8a5c', '#57d39a', '#c58cff', '#ffc552', '#ff6f9c'][i],
                svg: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <rect x="2" y="2" width="20" height="20" rx={i % 2 ? 10 : 6} />
                  </svg>
                ),
              }),
            )}
          />
        </div>
      )
    case 'testimonial-wall':
      return (
        <div style={{ width: 520, '--ui-twc-height': '330px' }}>
        <Component
          columns={2}
          items={team.map((name, i) => ({
            name,
            avatar: art(i),
            role: ['Ops lead', 'Support', 'Finance', 'Product', 'Founder'][i],
            company: ['Northwind', 'Wavelength', 'Oslo Labs', 'Ridge', 'Beacon'][i],
            rating: 5,
            verified: i % 2 === 0,
            quote: [
              'My reports are ready before standup.',
              'I can review each step.',
              'Our daily digest fits on one screen.',
              'The new dashboard saves me time.',
              'I love the approval flow.',
            ][i],
          }))}
        />
        </div>
      )
    case 'agent-team':
      return (
        <Component
          members={['Writer', 'Designer', 'Planner'].map((role, i) => ({
            role,
            avatar: art(i),
            tools: [['gmail', 'slack', 'linkedin'][i]],
          }))}
        />
      )
    case 'team-invite':
      return (
        <Component avatars={team.map((name, i) => ({ name, src: art(i) }))} />
      )
    case 'cover-flow':
      return (
        <Component
          items={team.map((title, id) => ({ title, id, image: art(id) }))}
        />
      )
    case 'grid-background':
      return (
        <div className="demoGrid">
          <Component size={32} color="rgba(110, 170, 255, 0.28)">
            <div>
              <b>Ship agents with confidence</b>
              <small>Trace every step, approve what matters.</small>
            </div>
          </Component>
        </div>
      )
    case 'number-ticker':
      return (
        <div style={{ fontSize: 34 }} onClick={() => setPage(page + 1)}>
          <Component value={12458 + page * 37} />
        </div>
      )
    case 'shimmer-loader':
      return <m.ShimmerText>Searching your workspace…</m.ShimmerText>
    case 'text-reveal':
      return <Component text="What would you like to work on?" />
    default:
      return <Component />
  }
}
function MenuPicture({ items, c }) {
  return (
    <span className={c}>
      <div className={c + '__panel'} style={{ position: 'static' }}>
        <span className={c + '__title'}>Run #482</span>
        <div className={c + '__list'}>
          {items.map((item) => (
            <React.Fragment key={item.label}>
              {item.divider && <span className={c + '__sep'} />}
              <div className={c + '__item'} data-danger={item.danger}>
                <span className={c + '__icon'}>{item.icon}</span>
                <span className={c + '__label'}>
                  <span className={c + '__text'}>{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className={c + '__kbd'}>{item.shortcut}</kbd>
                )}
                {item.submenu && (
                  <span className={c + '__more'}>
                    <ChevronRight size={14} />
                  </span>
                )}
                {item.checked && (
                  <span className={c + '__check'}>
                    <Check size={14} />
                  </span>
                )}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </span>
  )
}
class Boundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <span role="alert">Preview failed to load</span>
    ) : (
      this.props.children
    )
  }
}
const demos = Object.fromEntries(
  Object.entries(modules).map(([file, load]) => [
    file,
    lazy(async () => {
      const m = await load()
      return file.endsWith('.jsx')
        ? m
        : {
            default: ({ id, mini, look }) => (
              <Demo id={id} m={m} mini={mini} look={look} />
            ),
          }
    }),
  ]),
)
export function Preview({ item, style, mini = false }) {
  const frame = useRef(null)
  const sample = useRef(null)
  const [visible, show] = useState(!mini)
  useEffect(() => {
    if (!mini) return
    const el = frame.current
    const io = new IntersectionObserver(([e]) => show(e.isIntersecting), {
      rootMargin: '240px',
    })
    io.observe(el)
    return () => {
      io.disconnect()
    }
  }, [mini])
  // Fit the demo itself, including content that appears after the lazy import.
  // Layout dimensions ignore the transform, so resizing never compounds the zoom.
  React.useLayoutEffect(() => {
    if (!mini || !visible) return
    const target = frame.current
    const content = sample.current
    const fit = () => {
      const children = Array.from(content.children).filter(
        (node) => node.clientWidth,
      )
      const width =
        children.length === 1
          ? children[0].offsetWidth || children[0].clientWidth
          : content.offsetWidth
      const height = content.offsetHeight || children[0]?.offsetHeight
      if (!width || !height) return
      // Screens zoom past the card edge and crop from the top left so text stays
      // legible; blocks fill the width and crop at the bottom; the rest fit whole.
      // Content so tall that fitting it whole would make it unreadable is read like a block:
      // fit the width, crop the bottom.
      const tall =
        item.section === 'components' &&
        (target.clientHeight * 0.9) / height < 0.45
      target.toggleAttribute('data-tall', tall)
      const zoom = { screens: 1.25, blocks: 0.96 }[item.section] || (tall && 0.9)
      const scale = zoom
        ? Math.min(1, (target.clientWidth * zoom) / width)
        : Math.min(
            width < 140 ? 2 : 1.6,
            (target.clientWidth * 0.94) / width,
            (target.clientHeight * 0.9) / height,
          )
      target.style.setProperty('--scale', scale)
    }
    const observer = new ResizeObserver(fit)
    observer.observe(target)
    observer.observe(content)
    // The sample keeps its width, so watch the demo too: text that grows after load would overflow.
    const added = new MutationObserver(() => {
      for (const child of content.children) observer.observe(child)
    })
    added.observe(content, { childList: true })
    for (const child of content.children) observer.observe(child)
    fit()
    return () => {
      observer.disconnect()
      added.disconnect()
    }
  }, [mini, visible, item.id, style])
  const View = demos[path(item, style)]
  return (
    <div
      className={mini ? 'mini' : 'full'}
      ref={frame}
      inert={mini}
      data-section={item.section}
      data-example={item.id}
    >
      {visible && (
        <div className="scene">
          <div
            ref={sample}
            className={
              'sample ' +
              (item.id === 'thinking-loader'
                ? 'loader'
                : item.tier !== 'Free'
                  ? 'custom'
                  : item.section)
            }
          >
            <Boundary>
              <Suspense fallback={<span>Loading…</span>}>
                <View id={item.id} mini={mini} look={style} />
              </Suspense>
            </Boundary>
          </div>
        </div>
      )}
    </div>
  )
}
