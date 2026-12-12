import { flushSync } from 'react-dom'
import React, { useEffect, useLayoutEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Library,
  BookOpen,
  Bookmark,
  Search,
  PanelLeft,
  Palette,
  LayoutGrid,
  Monitor,
  Layers,
  Image,
  Blend,
  ChevronRight,
  ChevronDown,
  Moon,
  Sun,
  CodeXml,
  Eye,
  Copy,
  RotateCw,
  X,
  Zap,
  ArrowUpRight,
  Menu,
  Boxes,
  CloudDownload,
  Command,
  SquareStack,
} from 'lucide-react'
import logos from '@iconify-json/logos/icons.json'
import '@fontsource-variable/inter'
import './style.css'
import items from './.cache/catalog.json'
import examples from './.cache/usage.json'
import { search, sections, implementationPrompt } from './catalog'
import { Preview, source } from './Preview'

// Optional private screenshots. A clean checkout still provides all local components and docs.
const snapshots = import.meta.glob('./.cache/reference/*.png', {
  query: '?url',
  import: 'default',
  eager: true,
})
const reference = (i) => snapshots['./.cache/reference/' + i.id + '.png']
const icons = [LayoutGrid, Monitor, Layers, Image, Blend]
const title = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const link = (i) => '#/' + i.section + '/' + i.id
const notes = (i, name) => examples[i.id][name]
const status = (i) => ({ Free: 'MIT', Pro: 'Demo', Original: 'New' })[i.tier]
const readRoute = () => location.hash.slice(2).split('/')
const config = JSON.stringify(
  { mcpServers: { 'agent-ui': { command: 'node', args: [__SERVER_PATH__] } } },
  null,
  2,
)

function usePref(key, fallback) {
  const [v, update] = useState(
    () => JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback,
  )
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(v))
  }, [v])
  return [v, update]
}
function Select({ label, icon: Icon, value, onChange, choices }) {
  return (
    <label className="picker">
      <Icon />
      {label}{' '}
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {choices.map((s) => (
          <option key={s} value={s}>
            {title(s || 'All')}
          </option>
        ))}
      </select>
      <ChevronDown size={14} />
    </label>
  )
}
function Theme({ mode, update }) {
  return (
    <div className="pill theme">
      {[Sun, Moon].map((Icon, n) => (
        <button
          key={n}
          className={'btn ' + (mode === (n ? 'dark' : 'light') ? 'active' : '')}
          title={n ? 'Dark' : 'Light'}
          onClick={() => update(n ? 'dark' : 'light')}
        >
          <Icon size={16} />
        </button>
      ))}
    </div>
  )
}
function Save({ item, saved, toggle, mini }) {
  const on = saved.includes(item.id)
  return (
    <button
      className={'btn save ' + (on ? 'pink' : '')}
      title={on ? 'Remove bookmark' : 'Save'}
      aria-pressed={on}
      onClick={() =>
        toggle(on ? saved.filter((id) => id !== item.id) : [...saved, item.id])
      }
    >
      <Bookmark size={15} fill={on ? 'currentColor' : 'none'} />
      {!mini && (on ? 'Saved' : 'Save')}
    </button>
  )
}
function Highlight({ text }) {
  const parts = text.split(
    /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:type|from|export|const|let|async|await|function|return|import|default|interface|true|false|null)\b|\b[A-Z]\w*\b)/g,
  )
  return parts.map((t, i) => {
    if (!(i % 2)) return t
    const color = t.startsWith('//')
      ? 'var(--muted)'
      : /^["']/.test(t)
        ? 'var(--string)'
        : /^[A-Z]/.test(t)
          ? 'var(--identifier)'
          : 'var(--keyword)'
    return (
      <span key={i} style={{ color }}>
        {t}
      </span>
    )
  })
}
function Card({ item, style, saved, toggle, copy, mode, priority }) {
  const picture = reference(item)
  const useImage =
    picture && (item.tier === 'Pro' || (mode === 'dark' && style === 'clean'))
  return (
    <article className="tile">
      <div className="thumb">
        {useImage ? (
          <img
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="shot"
            src={picture}
            alt={item.name + ' preview'}
          />
        ) : (
          <Preview item={item} style={style} mini />
        )}
      </div>
      <div className="tags">
        {item.clean && <span>2 styles</span>}
        {item.tier !== 'Free' && (
          <span className="pink">
            <CodeXml size={13} />
            {status(item)}
          </span>
        )}
      </div>
      <Save item={item} saved={saved} toggle={toggle} mini />
      <div className="caption">
        <div>
          <a href={link(item)}>{item.name}</a>
          <p title={item.description}>{item.description}</p>
        </div>
        <button
          className="btn copy"
          title="Copy source"
          onClick={() => copy(source(item, style))}
        >
          <Copy size={15} />
        </button>
      </div>
    </article>
  )
}
function Brand({ name }) {
  const icon = logos.icons[name]
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox={
        '0 0 ' +
        (icon.width || logos.width) +
        ' ' +
        (icon.height || logos.height)
      }
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  )
}
function Detail({
  item,
  stylePicker,
  style,
  saved,
  toggle,
  copy,
  setup,
  mode,
}) {
  const picture = reference(item)
  const tabs = ['Preview', ...(picture ? ['Reference'] : []), 'Code']
  const [tab, view] = useState(tabs[0]),
    [theme, set] = useState(mode),
    [key, reload] = useState(0),
    [code, load] = useState('')
  useEffect(() => set(mode), [mode])
  useEffect(() => {
    let ok = true
    load('')
    source(item, style).then((text) => {
      if (ok) load(text)
    })
    return () => {
      ok = false
    }
  }, [item, style])
  const example = item.tier === 'Pro'
  const label = tab === 'Reference' ? 'Image' : 'Code'
  const prompt = implementationPrompt(item, style, Boolean(picture))
  return (
    <div
      className={
        ['screens', 'blocks'].includes(item.section)
          ? 'detail expandedPreview'
          : 'detail'
      }
    >
      <nav>
        <a href={'#/' + item.section}>{title(item.section)}</a>
        <ChevronRight />
        <a
          href={
            '#/' +
            item.section +
            '/category/' +
            encodeURIComponent(item.category)
          }
        >
          {item.category}
        </a>
        <ChevronRight />
        <b>{item.name}</b>
      </nav>
      <h1>{item.name}</h1>
      <p className="desc">{item.description}</p>
      <div className="row actions">
        {item.tier !== 'Free' ? (
          <a
            className="btn pink"
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <Zap size={14} fill="currentColor" />
            {item.tier === 'Pro' ? 'View Pro original' : 'View on GitHub'}
            <ArrowUpRight size={14} />
          </a>
        ) : (
          <button
            className="btn pink"
            onClick={() =>
              copy(
                'npx shadcn@latest add https://www.affectui.com/r/' +
                  item.id +
                  (item.clean && style === 'clean' ? '-clean' : '') +
                  '.json',
              )
            }
          >
            <CloudDownload size={16} />
            Copy install
          </button>
        )}
        <Save item={item} saved={saved} toggle={toggle} />
        <button
          className="btn"
          title="Copy prompt for a coding agent"
          onClick={() => copy(prompt, 'Prompt copied')}
        >
          <CodeXml size={15} />
          Copy prompt
        </button>
        {example && <span className="hint">Independent demo</span>}
      </div>
      <div className="bar">
        <div className="pill">
          {tabs.map((name) => (
            <button
              key={name}
              onClick={() => view(name)}
              className={'btn ' + (name === tab ? 'active' : '')}
            >
              {name === 'Reference' ? (
                <Image />
              ) : name === 'Preview' ? (
                <Eye />
              ) : (
                <CodeXml />
              )}
              {name}
            </button>
          ))}
        </div>
        <div className="stretch" />
        {item.clean && tab !== 'Reference' && stylePicker}
        {tab === 'Preview' && (
          <>
            <Theme mode={theme} update={set} />
            <button
              className="btn reset"
              title="Restart demo"
              onClick={() => reload(key + 1)}
            >
              <RotateCw />
            </button>
          </>
        )}
        <div className="row agents">
          {[
            ['claude-icon', 'Claude'],
            ['openai-icon', 'ChatGPT'],
            ['cursor-icon', 'Cursor'],
            ['v0', 'v0'],
          ].map(([id, app]) => (
            <button
              key={id}
              className="btn"
              title={'Copy prompt for ' + app}
              onClick={() =>
                copy('For ' + app + ' · ' + prompt, 'Prompt copied')
              }
            >
              <Brand name={id} />
            </button>
          ))}
          <button className="btn" onClick={setup}>
            MCP
          </button>
        </div>
        <button
          className="btn white"
          disabled={!code}
          title={'Copy ' + label.toLowerCase()}
          onClick={() =>
            tab === 'Reference' ? copy({ picture }, 'Image copied') : copy(code)
          }
        >
          <Copy />
          Copy{tab === 'Reference' ? ' image' : ''}
        </button>
      </div>
      <div
        className={'stage ' + (tab === 'Reference' ? 'reference' : '')}
        data-theme={tab === 'Reference' ? 'dark' : theme}
      >
        {tab === 'Reference' ? (
          <a
            href={picture}
            target="_blank"
            rel="noreferrer"
            title="Open full image"
          >
            <img
              className="shot"
              src={picture}
              alt={item.name + ' · affectUI gallery preview'}
            />
          </a>
        ) : tab === 'Code' ? (
          <pre className="code">
            <Highlight text={code} />
          </pre>
        ) : (
          <Preview item={item} style={style} key={key + style} />
        )}
      </div>
      {tab === 'Reference' && (
        <p className="hint">
          Static gallery preview · affectUI.{' '}
          <a href={picture} download={item.id + '.png'}>
            Download PNG
          </a>
        </p>
      )}
      {example && tab !== 'Reference' && (
        <p className="hint">
          Independent React example with sample data.{' '}
          {item.id === 'chat-composer'
            ? 'Messages and app selections stay in this preview. Voice and connected services require integration. '
            : ''}
          The notes below describe the original.
        </p>
      )}
      {['When to use', 'When not to use'].map(
        (heading) =>
          notes(item, heading).length > 0 && (
            <section key={heading}>
              <h2>{heading}</h2>
              <ul>
                {notes(item, heading).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          ),
      )}
      <a className="credit" href={item.url} target="_blank" rel="noreferrer">
        {item.tier === 'Original'
          ? 'Agent UI · MIT'
          : 'affectUI · ' + (item.tier === 'Free' ? 'MIT' : 'Pro')}{' '}
        <ArrowUpRight size={15} />
      </a>
    </div>
  )
}
function App() {
  const [[part, slug, group], route] = useState(readRoute)
  const section = sections.includes(part) ? part : ''
  const item = items.find((i) => i.section === section && i.id === slug)
  const [query, find] = useState(''),
    [access, filter] = useState(''),
    [expanded, expand] = useState('blocks'),
    [modal, dialog] = useState(false)
  const [mobile, menu] = useState(false),
    [collapsed, collapse] = useState(false)
  const [style, change] = usePref('ui.style', 'clean'),
    [saved, toggle] = usePref('ui.saved', []),
    [mode, update] = usePref('ui.mode', 'dark')
  const [toast, show] = useState(''),
    timer = useRef(),
    input = useRef(),
    main = useRef(),
    popup = useRef()
  const category =
    slug === 'category' && group
      ? items.find((i) => encodeURIComponent(i.category) === group)?.category ||
        ''
      : ''
  const visible = search(items, { query, section }).filter(
    (i) =>
      (part !== 'saved' || saved.includes(i.id)) &&
      (!category || i.category === category) &&
      (!access || status(i) === access),
  )
  useLayoutEffect(() => {
    function navigate() {
      route(readRoute())
      find('')
      filter('')
      menu(false)
      main.current.scrollTop = 0
    }
    function hot(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        flushSync(() => {
          collapse(false)
          if (innerWidth < 901) menu(true)
        })
        input.current.select()
      }
      if (e.key === 'Escape') {
        menu(false)
        find('')
      }
    }
    function onLink(event) {
      const anchor = event.target.closest('a[href^="#/"]')
      if (anchor && anchor.hash === location.hash) navigate()
    }
    document.addEventListener('click', onLink)
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', hot)
    return () => {
      document.removeEventListener('click', onLink)
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', hot)
    }
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])
  useEffect(() => {
    document.title = (item?.name || 'Library') + ' · Agent UI'
  }, [item])
  useEffect(() => {
    if (modal) popup.current.showModal()
  }, [modal])
  async function copy(value, message = 'Copied') {
    try {
      if (value?.picture) {
        const png = fetch(value.picture).then((r) => {
          if (!r.ok) throw Error('Preview unavailable')
          return r.blob()
        })
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': png }),
        ])
      } else await navigator.clipboard.writeText(await value)
      show(message)
    } catch {
      show(
        value?.picture
          ? 'Copy unavailable. Open the reference and download the PNG.'
          : 'Could not copy. Select the code manually.',
      )
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => show(''), 2100)
  }
  const stylePicker = (
    <Select
      label="Style"
      icon={Palette}
      value={style}
      choices={['clean', 'classic']}
      onChange={change}
    />
  )
  const shared = {
    stylePicker,
    style,
    saved,
    toggle,
    copy,
    mode,
    setup: () => dialog(true),
  }
  return (
    <div
      className={
        'shell ' + (collapsed ? 'collapsed ' : '') + (mobile ? 'mobile' : '')
      }
    >
      {mobile && (
        <button
          aria-label="Dismiss navigation"
          className="veil"
          onClick={() => menu(false)}
        />
      )}
      <aside>
        <div className="brand">
          <a href="#/">
            <SquareStack size={21} strokeWidth={2.4} />
            Agent UI
          </a>
          <button
            className="btn wide"
            title="Collapse sidebar"
            onClick={() => collapse(true)}
          >
            <PanelLeft />
          </button>
          <button
            className="btn small"
            title="Close menu"
            onClick={() => menu(false)}
          >
            <X />
          </button>
        </div>
        <div className="search">
          <label htmlFor="library-search">
            <Search size={16} />
            {!query && <span>Search...</span>}
          </label>
          <input
            id="library-search"
            aria-label="Search library"
            ref={input}
            value={query}
            onChange={(e) => {
              find(e.target.value)
              main.current.scrollTop = 0
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') menu(false)
            }}
          />
          {query ? (
            <button
              className="btn"
              title="Clear search"
              onClick={() => find('')}
            >
              <X />
            </button>
          ) : (
            <>
              <kbd>
                <Command size={13} />
              </kbd>
              <kbd>K</kbd>
            </>
          )}
        </div>
        <a
          className={'side ' + (!section && part !== 'saved' ? 'current' : '')}
          href="#/"
          onClick={() => {
            find('')
            filter('')
            menu(false)
          }}
        >
          <Library />
          Library
        </a>
        <a
          className={'side ' + (part === 'saved' ? 'current' : '')}
          href="#/saved"
        >
          <Bookmark />
          Saved <span>{saved.length}</span>
        </a>
        <button className="side" onClick={shared.setup}>
          <Boxes />
          MCP setup
          <ChevronRight size={14} />
        </button>
        <a
          className="side"
          href="https://www.affectui.com/docs"
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen />
          Docs
          <ArrowUpRight size={14} />
        </a>
        <div className="tree">
          {stylePicker}
          {sections.map((s, n) => {
            const Icon = icons[n],
              list = items
                .filter((i) => i.section === s)
                .sort((a, b) => a.name.localeCompare(b.name))
            return (
              <div key={s}>
                <div className={'side ' + (section === s ? 'current' : '')}>
                  <Icon />
                  <a href={'#/' + s}>
                    {title(s)} <span>{list.length}</span>
                  </a>
                  <button
                    className="btn"
                    aria-expanded={expanded === s}
                    title={'Toggle ' + s}
                    onClick={() => expand(expanded === s ? '' : s)}
                  >
                    {expanded === s ? (
                      <ChevronDown size={14} />
                    ) : (
                      <ChevronRight size={14} />
                    )}
                  </button>
                </div>
                {expanded === s && (
                  <div className="links">
                    {list.map((i) => (
                      <a
                        key={i.id}
                        className={item === i ? 'selected' : ''}
                        href={link(i)}
                      >
                        {i.name}
                        {i.tier === 'Pro' && (
                          <span className="pink">
                            <CodeXml size={12} />
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </aside>
      <main ref={main}>
        <header>
          {collapsed && (
            <button
              className="btn wide"
              title="Expand sidebar"
              onClick={() => collapse(false)}
            >
              <PanelLeft />
            </button>
          )}
          <button
            className="btn small"
            title="Open menu"
            onClick={() => menu(true)}
          >
            <Menu />
            Agent UI
          </button>
          <div className="stretch" />
          <Theme mode={mode} update={update} />
          <a
            className="btn upstream"
            href="https://github.com/flohoeller/affectui"
            target="_blank"
            rel="noreferrer"
          >
            affectUI <ArrowUpRight size={14} />
          </a>
          <button className="btn pink" onClick={shared.setup}>
            <Boxes size={16} />
            MCP setup
          </button>
        </header>
        {item && !query ? (
          <Detail key={item.id} {...shared} item={item} />
        ) : (
          <div className="library">
            <h1>
              {query
                ? 'Search results'
                : part === 'saved'
                  ? 'Saved'
                  : category ||
                    title(section) || (
                      <>
                        React UI for AI products
                        <br />
                        and agent workflows.
                      </>
                    )}
            </h1>
            <div className="filters">
              <Select
                icon={Library}
                label="Section"
                choices={['', ...sections]}
                value={section}
                onChange={(s) => (location.hash = '/' + s)}
              />
              {stylePicker}
              <Select
                icon={Layers}
                label="Source"
                choices={['', 'MIT', 'Demo']}
                value={access}
                onChange={filter}
              />
              <span className="count">
                {visible.length} {visible.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <div className="grid">
              {visible.map((i, index) => (
                <Card key={i.id} priority={index < 6} {...shared} item={i} />
              ))}
            </div>
            {!visible.length && (
              <div className="empty">
                <Bookmark />
                <h2>
                  {part === 'saved' && !saved.length
                    ? 'No bookmarks yet'
                    : 'No matching items'}
                </h2>
                <a
                  className="btn white"
                  href="#/"
                  onClick={() => {
                    find('')
                    filter('')
                  }}
                >
                  Browse library
                </a>
              </div>
            )}
          </div>
        )}
      </main>
      <dialog ref={popup} onClose={() => dialog(false)}>
        <div className="row">
          <Boxes />
          <h2>Connect Agent UI</h2>
          <div className="stretch" />
          <button
            title="Close"
            className="btn"
            onClick={() => popup.current.close()}
          >
            <X />
          </button>
        </div>
        <p>
          Run the local server over stdio. Add this entry to your MCP client
          configuration.
        </p>
        <pre>{config}</pre>
        <button
          className="btn white"
          onClick={() => copy(config, 'Configuration copied')}
        >
          <Copy />
          Copy config
        </button>
        <p>Tools for agents</p>
        <code>search_ui · get_ui · get_preview · get_source</code>
        <p>
          MIT includes source. Demo means an independent example. Pro entries
          link to affectUI and require a personal key for original source.
        </p>
        <a
          href="https://www.affectui.com/docs/ai"
          className="credit"
          target="_blank"
          rel="noreferrer"
        >
          Official MCP documentation <ArrowUpRight size={15} />
        </a>
        {toast && <p role="status">{toast}</p>}
      </dialog>
      {toast && !modal && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}
createRoot(document.querySelector('#root')).render(<App />)
