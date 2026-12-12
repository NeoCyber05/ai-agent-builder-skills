import React, { useState, useRef, useEffect, lazy, Suspense } from 'react'
import {
  Plus,
  Copy,
  Check,
  FileText,
  FolderOpen,
  Sparkles,
  Orbit,
  Hexagon,
  Layers,
  Waves,
  Eclipse,
  Mountain,
  Mail,
  Trash2,
  Bot,
  Pencil,
  ArrowRight,
  Play,
  GitPullRequest,
  ExternalLink,
} from 'lucide-react'
import {
  ReviewerPicker,
  SupportReport,
  ReviewThread,
  FileMenu,
  Notifications,
} from './ComponentDemos'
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
// Original vector artwork keeps the cover demo self-contained offline.
function cover(i) {
  const [sky, haze, ink] = [
    ['#431934', '#ff896c', '#391d3e'],
    ['#0c3f67', '#74d6dd', '#0f2f52'],
    ['#ad3e28', '#ffc473', '#562136'],
    ['#104646', '#b3dfaa', '#103632'],
    ['#182659', '#cf97be', '#182142'],
  ][i]
  const hills = Array.from({ length: 7 }, (_, j) => {
    const y = 128 + j * 16,
      peak = 42 + ((i + j * 3) % 5) * 28
    return (
      '<path d="M0 ' +
      y +
      ' Q' +
      peak +
      ' ' +
      (y - 62) +
      ' 135 ' +
      y +
      ' T270 ' +
      (y - 12) +
      ' V260H0Z" fill="' +
      ink +
      '" opacity="' +
      (0.18 + j * 0.11) +
      '"/>'
    )
  }).join('')
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="' +
        sky +
        '"/><stop offset=".62" stop-color="' +
        haze +
        '"/></linearGradient></defs><rect width="256" height="256" fill="url(#a)"/><circle cx="' +
        (65 + i * 30) +
        '" cy="95" r="43" fill="#fff4db"/>' +
        hills +
        '</svg>',
    )
  )
}
const plan = [
  'Read 42 tickets',
  'Group them by topic',
  'Draft the weekly summary',
]
const moods = ['Poor', 'Fair', 'Good', 'Great', 'Excellent']
const tabs = ['All', 'Active', 'Paused'].map((label) => ({
  value: label,
  label,
  id: label,
}))
function Demo({ id, m, mini }) {
  const [page, setPage] = useState(2),
    [open, setOpen] = useState(false),
    [shown, setShown] = useState(true),
    [score, setScore] = useState(4),
    [vote, setVote] = useState(null)
  // Overlays start open so the preview shows them; thumbnails can't be closed.
  const overlay = { open: mini || shown, onOpenChange: setShown }
  const anchor = useRef(null)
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
      return <ReviewerPicker Avatar={m.Avatar} AvatarGroup={m.AvatarGroup} />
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
      return <SupportReport Summary={Component} />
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
      return <ReviewThread Thread={Component} />
    case 'context-menu':
      return <FileMenu Menu={Component} />
    case 'decision-inbox':
      return (
        <Component
          decisions={rows.slice(0, 3).map((r, i) => ({
            collapsed: i > 0,
            detail: [
              '12 invoices are ready for review.',
              'Send replies to the support queue.',
              'Publish to the team channel.',
            ][i],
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
      return <Notifications Menu={Component} mini={mini} />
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
        <div className="demoMention">
          <small>
            <GitPullRequest size={14} /> #482 Bump to v2.4.0 · opened by
          </small>
          <Component
            {...overlay}
            side="right"
            width={300}
            content={
              <div className="demoProfile">
                <div>
                  <span className="demoTile">
                    <Bot size={18} />
                  </span>
                  <span>
                    <b>Release bot</b>
                    <small>Agent · Platform team</small>
                  </span>
                  <span className="demoLive">Idle</span>
                </div>
                <p>
                  Writes changelogs, bumps versions and opens a release pull
                  request every Thursday.
                </p>
                <div className="demoStats">
                  <span>
                    <b>214</b>
                    <small>PRs</small>
                  </span>
                  <span>
                    <b>98%</b>
                    <small>Merged</small>
                  </span>
                  <span>
                    <b>4m</b>
                    <small>Avg run</small>
                  </span>
                </div>
                <button type="button">
                  View agent <ExternalLink size={13} />
                </button>
              </div>
            }
          >
            <button type="button" className="demoChip">
              <Bot size={14} /> Release bot
            </button>
          </Component>
        </div>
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
      return (
        <div style={{ textAlign: 'center', width: 'min(100%,360px)' }}>
          <Mail size={24} color="#58a9ff" />
          <h3 style={{ margin: '6px 0 14px' }}>Verify your email</h3>
          <Component
            align="center"
            separator
            label="Verification code"
            defaultValue="4829"
            autoFocus={false}
          />
        </div>
      )
    case 'reaction-bar':
      return (
        <Component
          reactions={{
            like: { count: 42, active: true },
            comment: { count: 8 },
            repost: { count: 3 },
            share: { count: 12 },
          }}
        />
      )
    case 'time-picker':
      return <Component label="Start time" defaultValue="09:30" />
    case 'rating':
      return (
        <div className="demoRate">
          <section>
            <p>
              <Sparkles size={15} color="#43c6ae" /> Your trial ends on Dec 20.
              Upgrading keeps your agents and run history.
            </p>
            <div>
              <small>
                {vote ? 'Thanks for the feedback' : 'Was this answer helpful?'}
              </small>
              <Component
                variant="thumbs"
                value={vote}
                onValueChange={setVote}
                allowClear
                labels={{ up: 'Helpful', down: 'Not helpful' }}
              />
            </div>
          </section>
          <section>
            <div>
              <b>Rate the meeting summary</b>
              <small>{score ? moods[score - 1] : 'Not rated'}</small>
            </div>
            <Component
              value={score}
              onValueChange={setScore}
              allowClear
              size="lg"
              getValueLabel={(v, max) => moods[v - 1] + ', ' + v + ' of ' + max}
            />
          </section>
          <section>
            <small>4.5 average · 212 reviews</small>
            <Component readOnly value={4.5} size="sm" />
          </section>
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
        <div style={{ width: 'min(100%, 335px)', textAlign: 'left' }}>
          <div
            style={{
              display: 'flex',
              gap: 7,
              alignItems: 'center',
              color: 'var(--ink3)',
            }}
          >
            <Sparkles size={16} color="#43c6ae" />
            Research assistant
          </div>
          <p style={{ margin: '10px 0' }}>
            I found four new reports. Two cover the pricing changes you asked
            about.
          </p>
          <Component text="I found four new reports. Two cover the pricing changes you asked about." />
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
              <p>
                Invoices for March are synced. 14 ticket replies are drafted and
                waiting for review.
              </p>
            </m.ResizablePanel>
          </m.ResizablePanelGroup>
        </div>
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
        <div style={{ display: 'grid', gap: 16, width: 'min(100%,360px)' }}>
          {[78, 56, 69].map((width) => (
            <div
              key={width}
              style={{
                display: 'grid',
                gridTemplateColumns: '40px 1fr',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <Component width={40} height={40} radius="50%" />
              <div style={{ display: 'grid', gap: 8 }}>
                <Component width={width + '%'} height={13} />
                <Component width="95%" height={10} />
              </div>
            </div>
          ))}
        </div>
      )
    case 'smart-recommendation':
      return (
        <Component
          title="Sync strategy"
          options={[
            {
              id: 'changes',
              label: 'incremental sync',
              reason:
                'Just 14 files changed since Monday. Sync those and skip the other 1,190.',
              signal: 3,
            },
            {
              id: 'all',
              label: 'full sync',
              reason: 'Rebuild the index from all 1,204 files.',
              signal: 1,
            },
            {
              id: 'later',
              label: 'nightly sync',
              reason: 'Wait until the team is offline.',
              signal: 2,
            },
          ]}
        />
      )
    case 'switch':
      return <Component label="Notify when finished" defaultChecked />
    case 'tag-input':
      return (
        <Component
          label="Project tags"
          placeholder="Add a tag"
          defaultValue={['Design', 'Review']}
        />
      )
    case 'text-area':
      return (
        <Component
          label="Agent instructions"
          defaultValue="Review the latest support tickets and summarize the top three issues."
          counter
          maxLength={240}
          minRows={3}
        />
      )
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
          title="Set up your first agent"
          tips={[
            {
              id: 'sources',
              title: 'Connect files',
              description: 'Read project documents.',
              action: 'Connect',
              primary: true,
            },
            {
              id: 'invite',
              title: 'Add a reviewer',
              description: 'Share drafts with Mira.',
              action: 'Invite',
            },
            {
              id: 'digest',
              title: 'Weekly digest',
              description: 'Get a summary on Fridays.',
              action: 'Schedule',
            },
            {
              id: 'alerts',
              title: 'Failure alerts',
              description: 'Know when a run stops.',
              action: 'Enable',
            },
          ]}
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
        <div style={{ width: 'min(100%,320px)' }}>
          <Component
            items={[
              {
                label: 'Workspace',
                id: 'root',
                icon: <FolderOpen size={16} color="#62afff" />,
                children: ['Research', 'Reports'].map((label, i) => ({
                  label,
                  id: label,
                  icon: <FolderOpen size={16} color="#62afff" />,
                  children: (i
                    ? ['Weekly brief.md', 'Usage.csv']
                    : ['Interviews.md', 'Survey results.csv']
                  ).map((name) => ({
                    id: name,
                    label: name,
                    icon: <FileText size={15} />,
                  })),
                })),
              },
            ]}
            defaultExpanded={['root', 'Research', 'Reports']}
          />
        </div>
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
        <div style={{ width: 'min(100%,640px)', padding: '25px 0' }}>
          <Component
            labels="beside"
            rows={2}
            grayscale={false}
            gap={40}
            logos={[
              'Northwind',
              'Wavelength',
              'Oslo Labs',
              'Ridge',
              'Beacon',
              'Lumen',
              'Tide',
              'Summit',
              'Orbit',
              'Layer',
            ].map((name, i) => {
              const Mark = [
                Orbit,
                Waves,
                Hexagon,
                Mountain,
                Eclipse,
                Sparkles,
                Waves,
                Mountain,
                Orbit,
                Layers,
              ][i]
              return {
                name,
                color: ['#5aa9ff', '#ff8a5c', '#35bb92', '#a88aec', '#e3a042'][
                  i % 5
                ],
                svg: <Mark strokeWidth={2.4} />,
              }
            })}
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
              company: [
                'Northwind',
                'Wavelength',
                'Oslo Labs',
                'Ridge',
                'Beacon',
              ][i],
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
          items={[
            'Afterlight',
            'Low tide',
            'Solstice',
            'Sierra',
            'Midnight',
          ].map((title, id) => ({ title, id, image: cover(id) }))}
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
            default: ({ id, mini }) => <Demo id={id} m={m} mini={mini} />,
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
      const zoom =
        item.section === 'screens'
          ? 1
          : item.section === 'blocks'
            ? 0.96
            : tall && 0.9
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
                <View id={item.id} mini={mini} />
              </Suspense>
            </Boundary>
          </div>
        </div>
      )}
    </div>
  )
}
