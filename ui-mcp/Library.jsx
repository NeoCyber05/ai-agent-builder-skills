import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  PanelsTopLeft,
  LayoutGrid,
  Monitor,
  Layers,
  Image,
  Blend,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ListFilter,
  MessagesSquare,
  UserRoundCheck,
  Activity,
  Network,
  Plug,
  Brain,
  Coins,
  ShieldCheck,
  CodeXml,
  Eye,
  Columns2,
  Columns3,
  Columns4,
  MessageSquareCode,
  Copy,
  Check,
  Download,
  RotateCcw,
  WrapText,
  Expand,
  Shrink,
  SearchX,
  X,
  FileCode2,
} from 'lucide-react'
import items from 'virtual:library-items'
import { Preview, source } from './Preview'
import { sections, search, fileOf, topics } from './catalog'
import styles from './library.css?inline'

const groupNames = [
  'Components',
  'Screens',
  'Blocks',
  'Illustrations',
  'Motion',
]
const icons = [LayoutGrid, Monitor, Layers, Image, Blend]
const size = 24
const labels = {
  vi: {
    library: 'Thư viện UI',
    columns: 'cột',
    zoom: 'Thu phóng',
    auto: 'Tự động',
    all: 'Tất cả',
    saved: 'Đã lưu',
    save: 'Lưu mẫu',
    remove: 'Bỏ lưu',
    view: 'Xem thử',
    code: 'Mã nguồn',
    split: 'Xem cả hai',
    download: 'Tải tệp',
    copy: 'Sao chép mã',
    copied: 'Đã sao chép',
    fail: 'Không thể sao chép. Hãy chọn mã thủ công.',
    wrap: 'Ngắt dòng',
    reset: 'Chạy lại',
    loading: 'Đang tải…',
    error: 'Không tải được mã nguồn.',
    empty: 'Không tìm thấy mẫu phù hợp',
    clear: 'Xóa bộ lọc',
    missing: 'Không tìm thấy mẫu này',
    more: 'Tiếp',
    back: 'Trước',
    full: 'Toàn màn hình',
    close: 'Thu nhỏ',
    count: 'mẫu',
    style: 'Kiểu',
    retry: 'Thử lại',
    page: 'Trang',
    topics: 'Chủ đề',
    prompt: 'Sao chép prompt',
    promptHint: 'Prompt kèm mã nguồn cho coding agent, không cần MCP',
    promptDone: 'Đã chép prompt',
  },
  en: {
    library: 'UI library',
    columns: 'columns',
    zoom: 'Zoom',
    auto: 'Auto',
    all: 'All',
    saved: 'Saved',
    save: 'Save',
    remove: 'Remove bookmark',
    view: 'Preview',
    code: 'Code',
    split: 'Split view',
    download: 'Download file',
    copy: 'Copy code',
    copied: 'Copied',
    fail: 'Copy failed. Select the code manually.',
    wrap: 'Wrap lines',
    reset: 'Restart',
    loading: 'Loading…',
    error: 'Could not load the source.',
    empty: 'No matching examples',
    clear: 'Clear filters',
    missing: 'Example not found',
    more: 'Next',
    back: 'Previous',
    full: 'Full screen',
    close: 'Exit full screen',
    count: 'examples',
    style: 'Style',
    retry: 'Retry',
    page: 'Page',
    topics: 'Topics',
    prompt: 'Copy prompt',
    promptHint: 'A prompt with the source for a coding agent, no MCP needed',
    promptDone: 'Prompt copied',
  },
}

function href(params, changes = {}, id = '') {
  const next = new URLSearchParams(params)
  next.delete('tier')
  next.delete('copyError')
  for (const [key, value] of Object.entries(changes)) {
    if (!value) next.delete(key)
    else next.set(key, value)
  }
  return '#/ui' + (id ? '/' + id : '') + (next.size ? '?' + next : '')
}

function BookmarkButton({ item, saved, toggle, t }) {
  const active = saved.includes(item.id)
  const label = active ? t.remove : t.save
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label + ' · ' + item.name}
      title={label}
      className="icon save"
      onClick={() => toggle(item.id)}
    >
      <Bookmark fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
function CardCopy({ item, t, params }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1900)
    return () => clearTimeout(timer)
  }, [copied])
  async function copy() {
    try {
      const code = source(item, 'clean')
      // Reserve the clipboard gesture while the source chunk loads.
      if (window.ClipboardItem && navigator.clipboard?.write) {
        const blob = code.then(
          (text) => new Blob([text], { type: 'text/plain' }),
        )
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/plain': blob }),
        ])
      } else {
        await navigator.clipboard.writeText(await code)
      }
      setCopied(true)
    } catch {
      location.hash = href(params, { view: 'code', copyError: 1 }, item.id)
    }
  }
  return (
    <button
      className="icon copy-card"
      type="button"
      onClick={copy}
      title={copied ? t.copied : t.copy}
      aria-label={(copied ? t.copied : t.copy) + ' · ' + item.name}
    >
      {copied ? <Check /> : <Copy />}
      <span role="status">{copied ? t.copied : ''}</span>
    </button>
  )
}
const topicIcons = {
  chat: MessagesSquare,
  hitl: UserRoundCheck,
  runs: Activity,
  multi: Network,
  tools: Plug,
  context: Brain,
  cost: Coins,
  quality: ShieldCheck,
}

function TopicFilter({ base, topic, change, t, lang }) {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)
  const choices = Object.entries(topics)
    .map(([key, group]) => ({
      key,
      label: group[lang],
      Icon: topicIcons[key],
      count: base.filter((item) => group.ids.includes(item.id)).length,
    }))
    .filter((option) => option.count || option.key === topic)
  if (!choices.length) return null
  function close() {
    setExpanded(false)
    toggle.current?.focus({ preventScroll: true })
  }
  return (
    <nav
      className="topics"
      aria-label={t.topics}
      onKeyDown={(event) => {
        if (expanded && event.key === 'Escape') close()
      }}
    >
      <button
        className="topic-toggle"
        ref={toggle}
        aria-expanded={expanded}
        aria-controls="topic-list"
        onClick={() => setExpanded(!expanded)}
      >
        <ListFilter />
        {t.topics}
        <strong>{topic ? topics[topic][lang] : t.all}</strong>
        <ChevronDown />
      </button>
      <div id="topic-list" hidden={!expanded}>
        {[
          { key: '', label: t.all, Icon: LayoutGrid, count: base.length },
          ...choices,
        ].map(({ key, label, Icon, count }) => (
          <a
            key={key}
            href={change({ set: key })}
            onClick={close}
            aria-current={topic === key ? 'true' : undefined}
          >
            <Icon />
            {label}
            <b>{count}</b>
          </a>
        ))}
      </div>
    </nav>
  )
}

function Gallery(props) {
  const { params, t, saved } = props
  const section = params.get('section') || ''
  const category = params.get('category')
  // Three columns by default; narrow containers drop columns in CSS.
  const [count, setColumns] = useState(() =>
    localStorage.getItem('patterns-ui-columns') === '4' ? 4 : 3,
  )
  const bookmarked = params.has('saved')
  const topic = topics[params.get('set')] ? params.get('set') : ''
  const base = search(items, { query: params.get('q') || '', section }).filter(
    (i) =>
      (!category || i.category === category) &&
      (!bookmarked || saved.includes(i.id)),
  )
  let matches = topic
    ? base.filter((i) => topics[topic].ids.includes(i.id))
    : base
  // A topic reads in its curated order unless a query ranks it.
  if (topic && !params.get('q'))
    matches = matches.sort(
      (a, b) =>
        topics[topic].ids.indexOf(a.id) - topics[topic].ids.indexOf(b.id),
    )
  const pages = Math.ceil(matches.length / size)
  const page = Math.max(
    1,
    Math.min(parseInt(params.get('page'), 10) || 1, pages),
  )
  const change = (values) => href(params, { page: null, ...values })
  return (
    <>
      <header className="heading">
        <div>
          <h1>{t.library}</h1>
        </div>
        <a
          className="control"
          href={change({ saved: bookmarked ? null : 1 })}
          aria-pressed={bookmarked}
        >
          <Bookmark />
          {t.saved} <b>{saved.length}</b>
        </a>
      </header>
      <div className="filters">
        <nav className="choices">
          {['', ...sections].map((s, j) => {
            const Icon = j ? icons[j - 1] : PanelsTopLeft
            return (
              <a
                key={s}
                href={change({ section: s, category: null })}
                aria-current={s === section ? 'page' : undefined}
              >
                <Icon />
                {j ? groupNames[j - 1] : t.all}
              </a>
            )
          })}
        </nav>
      </div>
      <div className="refine">
        <TopicFilter
          base={base}
          topic={topic}
          change={change}
          t={t}
          lang={props.lang}
        />
        <div className="layout">
          {category && (
            <a
              className="clear-category"
              href={change({ category: null })}
              title={t.clear}
            >
              {category} <X />
            </a>
          )}
          <span className="results" role="status">
            {matches.length} {t.count}
          </span>
          <div className="density">
            {[Columns3, Columns4].map((Icon, index) => {
              const value = index + 3
              const label = value + ' ' + t.columns
              return (
                <button
                  type="button"
                  key={value}
                  aria-label={label}
                  title={label}
                  aria-pressed={count === value}
                  onClick={() => {
                    setColumns(value)
                    localStorage.setItem('patterns-ui-columns', String(value))
                  }}
                >
                  <Icon />
                </button>
              )
            })}
          </div>
        </div>
      </div>
      <div className="cards" data-cols={count} style={{ '--cols': count }}>
        {matches.slice((page - 1) * size, page * size).map((item) => (
          <article className="tile" key={item.id}>
            <div className="thumb">
              <Preview item={item} style="clean" mini />
            </div>
            <div className="caption">
              <div>
                <a href={href(params, {}, item.id)}>{item.name}</a>
                <small>
                  {groupNames[sections.indexOf(item.section)]} <span>·</span>{' '}
                  {item.category}
                </small>
              </div>
              <div className="card-actions">
                <BookmarkButton {...props} item={item} />
                <CardCopy item={item} t={t} params={params} />
              </div>
            </div>
          </article>
        ))}
      </div>
      {!matches.length && (
        <div className="empty">
          <SearchX />
          {t.empty}
          <a href="#/ui">{t.clear}</a>
        </div>
      )}
      {pages > 1 && (
        <nav className="pages" aria-label={t.page}>
          <a
            href={page > 1 ? change({ page: page - 1 }) : undefined}
            aria-disabled={page === 1}
          >
            <ChevronLeft />
            {t.back}
          </a>
          <div
            style={{ '--per-row': pages > 7 ? Math.ceil(pages / 2) : pages }}
          >
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <a
                key={n}
                href={change({ page: n })}
                aria-label={t.page + ' ' + n}
                aria-current={n === page ? 'page' : undefined}
              >
                {n}
              </a>
            ))}
          </div>
          <a
            href={page < pages ? change({ page: page + 1 }) : undefined}
            aria-disabled={page === pages}
          >
            {t.more}
            <ChevronRight />
          </a>
        </nav>
      )}
    </>
  )
}

function Code({ text, t, name }) {
  const [wrap, setWrap] = useState(() => window.innerWidth < 700)
  const [markup, setMarkup] = useState('')
  useEffect(() => {
    let current = true
    setMarkup('')
    import('./syntax')
      .then(({ highlight }) => {
        if (current) setMarkup(highlight(text))
      })
      .catch(() => {})
    return () => {
      current = false
    }
  }, [text])
  return (
    <section className="editor">
      <div className="panel-head">
        <FileCode2 />
        <span className="filename" title={name}>
          {name}
        </span>
        <span className="grow" />
        <button
          className="icon"
          title={t.wrap}
          aria-label={t.wrap}
          aria-pressed={wrap}
          onClick={() => setWrap(!wrap)}
        >
          <WrapText />
        </button>
      </div>
      <div
        className={'scroll' + (wrap ? ' wrap' : '')}
        tabIndex={0}
        aria-label={t.code}
      >
        {!wrap && (
          <pre aria-hidden="true" className="numbers">
            {text
              .split('\n')
              .map((_, i) => i + 1)
              .join('\n')}
          </pre>
        )}
        {markup ? (
          <pre
            className="source"
            dangerouslySetInnerHTML={{ __html: markup }}
          />
        ) : (
          <pre className="source">{text}</pre>
        )}
      </div>
    </section>
  )
}

function Detail(props) {
  const { params, item, t } = props
  const [style, setStyle] = useState(
    params.get('style') === 'classic' ? 'classic' : 'clean',
  )
  const [restart, setRestart] = useState(0)
  const [zoom, setZoom] = useState('')
  const [attempt, retry] = useState(0)
  const [text, load] = useState('')
  const [status, notify] = useState('')
  const [error, fail] = useState(false)
  const [full, setFull] = useState(false)
  const work = useRef()
  const defaultView = 'preview'
  const requestedView = ['split', 'code', 'preview'].includes(
    params.get('view'),
  )
    ? params.get('view')
    : defaultView
  const [view, setView] = useState(requestedView)
  useEffect(() => {
    setView(requestedView)
    setStyle(params.get('style') === 'classic' ? 'classic' : 'clean')
  }, [params])
  const name =
    item.tier === 'Free'
      ? fileOf(item, style).split('/').pop()
      : item.id + '.jsx'
  const sectionLink = href(new URLSearchParams(), { section: item.section })
  const categoryLink = href(new URLSearchParams(), {
    section: item.section,
    category: item.category,
  })
  function preferences(next) {
    history.replaceState(
      null,
      '',
      href(new URLSearchParams(location.hash.split('?')[1]), next, item.id),
    )
  }
  useEffect(() => {
    let active = true
    load('')
    fail(false)
    notify('')
    source(item, style)
      .then((s) => {
        if (active) load(s)
      })
      .catch(() => {
        if (active) fail(true)
      })
    return () => {
      active = false
    }
  }, [item, style, attempt])
  useEffect(() => {
    const exit = () => setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', exit)
    return () => document.removeEventListener('fullscreenchange', exit)
  }, [])
  useEffect(() => {
    if (!status) return
    const handle = setTimeout(() => notify(''), 2400)
    return () => clearTimeout(handle)
  }, [status])
  const [file, setFile] = useState(null)
  useEffect(() => {
    const url = text
      ? URL.createObjectURL(
          new Blob([text], { type: 'text/plain;charset=utf-8' }),
        )
      : null
    setFile(url)
    return () => {
      if (url) URL.revokeObjectURL(url)
    }
  }, [text])
  // Works without the MCP server: the prompt carries the full source.
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(
        'Implement ' +
          item.name +
          ' in my project. ' +
          item.description +
          '.\n\nBelow is a working React reference (React and lucide-react). Adapt it to this project: reuse our components, styling and data, keep the layout, interactions, keyboard support and reduced-motion handling, replace the sample data with real props, and tell me what you had to infer.\n\n```' +
          (name.endsWith('.tsx') ? 'tsx' : 'jsx') +
          '\n' +
          text +
          '\n```\n',
      )
      notify(t.promptDone)
    } catch {
      notify(t.fail)
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      notify(t.copied)
    } catch {
      notify(t.fail)
      setView('code')
    }
  }
  return (
    <>
      <nav className="crumb">
        <a href="#/ui">
          <ChevronLeft />
          {t.library}
        </a>
        <ChevronRight />
        <a href={sectionLink}>{groupNames[sections.indexOf(item.section)]}</a>
        <ChevronRight />
        <a href={categoryLink}>{item.category}</a>
      </nav>
      <header className="heading detail-heading">
        <div>
          <h1>{item.name}</h1>
          <p className="description" lang="en">
            {item.description}
          </p>
        </div>
        <div className="links">
          <BookmarkButton {...props} />
        </div>
      </header>
      <div ref={work} className="work">
        <div className="tools">
          <div className="modes">
            {[
              ['preview', Eye, t.view],
              ['split', Columns2, t.split],
              ['code', CodeXml, t.code],
            ].map(([v, Icon, label]) => (
              <button
                key={v}
                aria-pressed={view === v}
                onClick={() => {
                  setView(v)
                  preferences({ view: v })
                }}
              >
                <Icon />
                {label}
              </button>
            ))}
          </div>
          <div className="actions">
            {item.clean && (
              <select
                aria-label={t.style}
                value={style}
                onChange={(e) => {
                  setStyle(e.target.value)
                  preferences({ style: e.target.value })
                }}
              >
                <option value="clean">Clean</option>
                <option value="classic">Classic</option>
              </select>
            )}
            {file && (
              <a
                className="icon"
                href={file}
                download={name}
                title={t.download}
                aria-label={t.download}
              >
                <Download />
              </a>
            )}
            {document.fullscreenEnabled && (
              <button
                className="icon"
                title={full ? t.close : t.full}
                aria-label={full ? t.close : t.full}
                onClick={() =>
                  full
                    ? document.exitFullscreen()
                    : work.current.requestFullscreen()
                }
              >
                {full ? <Shrink /> : <Expand />}
              </button>
            )}
            <button
              className="control"
              disabled={!text}
              onClick={copyPrompt}
              title={t.promptHint}
            >
              {status === t.promptDone ? <Check /> : <MessageSquareCode />}
              {status === t.promptDone ? t.promptDone : t.prompt}
            </button>
            <button className="control primary" disabled={!text} onClick={copy}>
              {status === t.copied ? <Check /> : <Copy />}
              {status === t.copied ? t.copied : t.copy}
            </button>
          </div>
        </div>
        <div role="status" className="feedback">
          {(status === t.fail || (params.has('copyError') && !status)) &&
            t.fail}
        </div>
        <div className="workspace" data-view={view}>
          <section className="result" hidden={view === 'code'}>
            <div className="panel-head">
              <Eye />
              {t.view}
              <span className="grow" />
              <select
                aria-label={t.zoom}
                value={zoom}
                onChange={(e) => setZoom(e.target.value)}
              >
                <option value="">{t.auto}</option>
                {[75, 100, 125, 150, 175, 200].map((percent) => (
                  <option key={percent} value={percent / 100}>
                    {percent}%
                  </option>
                ))}
              </select>
              <button
                className="icon"
                aria-label={t.reset}
                title={t.reset}
                onClick={() => setRestart(restart + 1)}
              >
                <RotateCcw />
              </button>
            </div>
            <div
              className={'sandbox ' + item.section}
              style={{ '--preview-zoom': zoom || undefined }}
            >
              <Preview key={style + restart} item={item} style={style} />
            </div>
          </section>
          {view !== 'preview' &&
            (text ? (
              <Code
                key={name}
                name={name}
                text={
                  item.tier === 'Free'
                    ? text.replace(/^\/\* MIT License[\s\S]*?\*\/\r?\n/, '')
                    : text
                }
                t={t}
              />
            ) : (
              <div className="empty">
                {error ? (
                  <>
                    {t.error}
                    <button
                      className="control"
                      onClick={() => retry(attempt + 1)}
                    >
                      {t.retry}
                    </button>
                  </>
                ) : (
                  t.loading
                )}
              </div>
            ))}
        </div>
      </div>
    </>
  )
}

function Library({ id, params, lang }) {
  const t = labels[lang]
  const [saved, save] = useState(() => {
    try {
      const ids = JSON.parse(localStorage.getItem('patterns-saved-ui'))
      return Array.isArray(ids) ? ids : []
    } catch {
      return []
    }
  })
  const item = items.find((i) => i.id === id)
  const toggle = (key) => {
    const next = saved.includes(key)
      ? saved.filter((s) => s !== key)
      : [...saved, key]
    save(next)
    localStorage.setItem('patterns-saved-ui', JSON.stringify(next))
  }
  const props = { t, lang, params, item, saved, toggle }
  return (
    <div className="library">
      {item ? (
        <Detail {...props} key={item.id} />
      ) : id ? (
        <div className="empty">
          {t.missing}
          <a href="#/ui">{t.library}</a>
        </div>
      ) : (
        <Gallery {...props} />
      )}
    </div>
  )
}
export function mount(host) {
  const shadow = host.attachShadow({ mode: 'open' })
  const css = document.createElement('style')
  css.textContent = styles
  const container = document.createElement('div')
  shadow.append(css, container)
  const root = createRoot(container)
  // Mirror theme ancestors across the shadow boundary for the preview components.
  function theme() {
    container.classList.toggle('dark', Boolean(host.closest('.dark')))
    container.dataset.theme =
      host.closest('[data-theme]')?.dataset.theme || 'light'
  }
  theme()
  const observer = new MutationObserver(theme)
  for (let node = host; node; node = node.parentElement) {
    observer.observe(node, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    })
  }
  return {
    show(id, params, lang) {
      const item = items.find((i) => i.id === id)
      if (item)
        document.title =
          item.name + ' · ' + labels[lang].library + ' · Agent Patterns'
      root.render(<Library id={id} params={params} lang={lang} />)
    },
    destroy() {
      observer.disconnect()
      root.unmount()
    },
  }
}
