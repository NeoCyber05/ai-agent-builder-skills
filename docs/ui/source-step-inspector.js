System.register([],(function(e,t){"use strict";return{execute:(function(){const i=e("default",`'use client'

import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  CircleAlert,
  Clock,
  Coffee,
  Database,
  FileText,
  GitCompareArrows,
  LayoutGrid,
  List,
  PanelLeft,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Workflow,
} from 'lucide-react'

const steps = [
  { id: 'read', label: 'Read briefs', icon: FileText },
  { id: 'write', label: 'Write captions', icon: Sparkles },
  { id: 'review', label: 'Review captions', icon: List },
  { id: 'publish', label: 'Queue posts', icon: Send },
]
const sidebar = [
  ['Overview', LayoutGrid],
  ['Runs', Workflow],
  ['Step Inspector', List],
  ['Content library', Database],
]
const posts = [
  {
    title: 'Brewing at home',
    subject: 'a three-step pour-over recipe',
    caption:
      'Rinse your filter, add 20 g of medium-ground coffee, and pour 320 g of hot water in three passes.',
  },
  {
    title: 'Meet the roaster',
    subject: 'the team behind the seasonal espresso',
    caption:
      'Meet Dani, the roaster behind our autumn espresso. Look for notes of toasted almond and plum.',
  },
  {
    title: 'Holiday gift guide',
    subject: 'coffee gifts under $30',
    caption:
      'Still looking for the perfect gift for the coffee lover in your life? We put together a list of fourteen ideas under $30, from filters and scoops to mugs, hand grinders and sample bags of coffee. See the full list and let us know which one you would choose.',
  },
]
const suggestedCaption =
  'Three coffee gifts under $30: a bag of seasonal beans, reusable filters, or a tasting notebook.'
const traces = {
  read: [
    ['Fetch brief', 'tool', 0, 0.9],
    ['Extract requirements', 'reason', 0.9, 1.5],
    ['Save input', 'tool', 2.4, 0.4],
  ],
  write: [
    ['Load brand voice', 'tool', 0, 1.4],
    ['Plan the caption', 'reason', 1.4, 2.2],
    ['Draft the caption', 'reason', 3.6, 4.8],
    ['Check character limit', 'tool', 8.4, 0.6],
  ],
  review: [
    ['Read caption', 'tool', 0, 0.6],
    ['Check editorial guidelines', 'reason', 0.6, 2.8],
    ['Record review', 'tool', 3.4, 0.5],
  ],
  publish: [
    ['Read approved draft', 'tool', 0, 0.9],
    ['Allocate slot', 'reason', 0.9, 1.4],
    ['Update queue', 'tool', 2.3, 0.6],
  ],
}
const rowHeight = 58
const sampleCount = posts.length
const archiveCount = 1284
const characterLimit = 180
const firstNeedsFix = sampleCount - 1
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
const postAt = (index) => {
  const post = posts[index % posts.length]
  return index < sampleCount
    ? post
    : {
        ...post,
        title: post.title + ' · Batch ' + (Math.floor(index / sampleCount) + 1),
      }
}
const itemId = (index) => 'post-' + (index + 1)
const needsFix = (step, index) =>
  ['write', 'review'].includes(step) && index % sampleCount === 2
const duration = (trace) => +(trace.at(-1)[2] + trace.at(-1)[3]).toFixed(1)

function Waterfall({ trace, issue, active }) {
  const end = duration(trace)
  const scale = Math.ceil(end)
  return (
    <section className="si-trace">
      <div className="si-section-heading">
        <h3>Agent timeline</h3>
        <small>
          <Clock size={14} /> {end} s total
        </small>
      </div>
      <div className="si-trace-axis" aria-hidden="true">
        <span />
        <div>
          {[0, scale / 2, scale].map((seconds) => (
            <span key={seconds}>{seconds} s</span>
          ))}
        </div>
        <span />
      </div>
      <ol>
        {trace.map(([name, kind, start, time], index) => {
          const failed = issue && index === trace.length - 1
          const phase =
            active === null
              ? undefined
              : index === active
                ? 'running'
                : index > active
                  ? 'queued'
                  : 'finished'
          return (
            <li key={name} data-phase={phase}>
              <span className="si-trace-label" title={name}>
                <i data-kind={failed ? 'warning' : kind} />
                <span>
                  {name}
                  {failed && <span className="si-sr"> needs a fix</span>}
                </span>
              </span>
              <div className="si-trace-track" aria-hidden="true">
                <div
                  data-kind={failed ? 'warning' : kind}
                  style={{
                    left: (start / scale) * 100 + '%',
                    width: (time / scale) * 100 + '%',
                  }}
                >
                  <i />
                </div>
              </div>
              <small>{time.toFixed(1)} s</small>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function ResizeHandle({ label, value, min, max, reset, onChange, controls }) {
  const origin = useRef(null)
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-controls={controls}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      className="si-resize"
      onDoubleClick={() => onChange(reset)}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        origin.current = { x: event.clientX, value }
      }}
      onPointerMove={(event) => {
        if (origin.current) {
          const zoom =
            event.currentTarget.getBoundingClientRect().width /
              event.currentTarget.offsetWidth || 1
          onChange(
            clamp(
              Math.round(
                origin.current.value +
                  (event.clientX - origin.current.x) / zoom,
              ),
              min,
              max,
            ),
          )
        }
      }}
      onLostPointerCapture={() => {
        origin.current = null
      }}
      onKeyDown={(event) => {
        const increment =
          (event.shiftKey ? 32 : 8) * (event.key === 'ArrowLeft' ? -1 : 1)
        const next = {
          ArrowLeft: value + increment,
          ArrowRight: value + increment,
          Home: min,
          End: max,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        onChange(clamp(next, min, max))
      }}
    />
  )
}

export default function AgentStepInspectorScreen({
  defaultStep = 'write',
  onRerun,
  onAsk,
  loading = false,
  empty = false,
  workspace = 'Northwind',
  onNavigate,
  className = '',
}) {
  const uid = useId()
  const root = useRef(null)
  const list = useRef(null)
  const tabs = useRef([])
  const tablist = useRef(null)
  const back = useRef(null)
  const focusTarget = useRef(null)
  const [width, setWidth] = useState(1024)
  const [stage, selectStage] = useState(() => {
    const initial = steps.findIndex((step) => step.id === defaultStep)
    return initial >= 0 ? initial : 1
  })
  const [index, selectItem] = useState(2)
  const [expanded, expand] = useState(false)
  const [detailOpen, showDetail] = useState(false)
  const [archive, showArchive] = useState(false)
  const [scroll, setScroll] = useState(0)
  const [visibleHeight, setVisibleHeight] = useState(580)
  const [listWidth, setListWidth] = useState(280)
  const [sideWidth, setSideWidth] = useState(184)
  const [motion, setMotion] = useState(true)
  const [run, setRun] = useState(null)
  const [results, setResults] = useState({})
  const [answers, setAnswers] = useState({})
  const [reply, setReply] = useState(null)
  const [question, setQuestion] = useState('')
  const [note, setNote] = useState('')
  const [showNote, setShowNote] = useState(false)
  const [compare, setCompare] = useState(false)
  const [notice, setNotice] = useState('')
  const [destination, setDestination] = useState('')

  const step = steps[stage]
  const item = postAt(index)
  const key = step.id + ':' + itemId(index)
  const allKey = step.id + ':all'
  const result = results[key] || results[allKey]
  const issue = needsFix(step.id, index) && !result
  const stepHasIssue = (id) =>
    needsFix(id, firstNeedsFix) &&
    !results[id + ':all'] &&
    (archive || !results[id + ':' + itemId(firstNeedsFix)])
  const approved = (row) =>
    !needsFix('review', row) ||
    Boolean(results['review:' + itemId(row)] || results['review:all'])
  const queued = (row) =>
    approved(row) &&
    (!needsFix('review', row) ||
      Boolean(results['publish:' + itemId(row)] || results['publish:all']))
  const trace = traces[step.id]
  const runningHere =
    run?.step === step.id && (run.item === null || run.item === itemId(index))
  const isEmpty = empty && !results[allKey]
  const narrow = width < 760
  const listId = uid + '-items'
  const panelId = uid + '-panel'
  const sideId = uid + '-nav'
  const wideSidebar = expanded && width >= 880
  const maxSide = Math.min(256, Math.max(148, width - 630))
  const side = clamp(sideWidth, 148, maxSide)
  const maxList = Math.min(
    400,
    Math.max(220, width - (wideSidebar ? side + 8 : 52) - 390),
  )
  const size = clamp(listWidth, 220, maxList)
  const count = archive ? archiveCount : sampleCount
  const first =
    count > 80
      ? Math.min(count - 1, Math.max(0, Math.floor(scroll / rowHeight) - 4))
      : 0
  const last =
    count > 80
      ? Math.min(count, first + Math.ceil(visibleHeight / rowHeight) + 9)
      : count
  const visibleRows = Array.from({ length: last - first }, (_, i) => first + i)
  // Keep aria-activedescendant mounted even when the selected row scrolls out of view.
  if (index < first) visibleRows.unshift(index)
  if (index >= last) visibleRows.push(index)

  useLayoutEffect(() => {
    const element = root.current
    const measure = () => setWidth(element.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    measure()
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const element = list.current
    if (!element) return
    const measure = () => {
      if (element.clientHeight) setVisibleHeight(element.clientHeight)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    measure()
    return () => observer.disconnect()
  }, [loading, isEmpty, destination])

  useLayoutEffect(() => {
    if (focusTarget.current === 'detail' && narrow && detailOpen) {
      back.current?.focus()
      focusTarget.current = null
    }
    if (focusTarget.current === 'list' && !detailOpen) {
      list.current?.focus({ preventScroll: true })
      revealRow(index)
      focusTarget.current = null
    }
  }, [detailOpen, index, narrow])

  useLayoutEffect(() => {
    const strip = tablist.current
    const active = tabs.current[stage]
    if (!strip || !active) return
    const frame = strip.getBoundingClientRect()
    const tab = active.getBoundingClientRect()
    if (tab.left < frame.left) strip.scrollLeft += tab.left - frame.left - 6
    else if (tab.right > frame.right)
      strip.scrollLeft += tab.right - frame.right + 6
  }, [stage, width, loading, destination])

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMotion(!media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!run) return
    const trace = traces[run.step]
    function finish() {
      setResults((previous) => {
        const next = { ...previous }
        if (run.item === null) {
          for (const key of Object.keys(next))
            if (key.startsWith(run.step + ':')) delete next[key]
        }
        next[run.step + ':' + (run.item || 'all')] = {
          note: run.note,
          timestamp: Date.now(),
        }
        return next
      })
      setRun(null)
      setNotice(
        run.item === null
          ? 'Step complete. All items updated.'
          : 'Rerun complete. Output ready.',
      )
    }
    const delay = motion
      ? 320 + (trace[run.frame][3] / duration(trace)) * 950
      : 0
    const timer = setTimeout(() => {
      if (motion && run.frame < trace.length - 1)
        setRun({ ...run, frame: run.frame + 1 })
      else finish()
    }, delay)
    return () => clearTimeout(timer)
  }, [motion, run])

  useEffect(() => {
    if (!reply) return
    const words = reply.text.split(' ')
    const timer = setTimeout(
      () => {
        if (!motion || reply.words >= words.length) {
          setAnswers((previous) => ({ ...previous, [reply.key]: reply.text }))
          setReply(null)
          setNotice('Agent answer. ' + reply.text)
        } else {
          setReply({ ...reply, words: reply.words + 3 })
        }
      },
      motion ? (reply.words === 0 ? 360 : 75) : 0,
    )
    return () => clearTimeout(timer)
  }, [motion, reply])

  function resetFields() {
    setQuestion('')
    setNote('')
    setShowNote(false)
    setCompare(false)
  }
  function revealRow(row) {
    const element = list.current
    if (!element || !element.clientHeight) return
    const top = row * rowHeight
    if (top < element.scrollTop) element.scrollTop = top
    else if (top + rowHeight > element.scrollTop + element.clientHeight)
      element.scrollTop = top + rowHeight - element.clientHeight
    setScroll(element.scrollTop)
  }
  function chooseStage(next, focus = false) {
    selectStage(next)
    resetFields()
    if (narrow && detailOpen) showDetail(false)
    if (focus) tabs.current[next]?.focus({ preventScroll: true })
  }
  function chooseItem(next, open = false) {
    if (next !== index) resetFields()
    selectItem(next)
    revealRow(next)
    if (open && narrow) {
      focusTarget.current = 'detail'
      showDetail(true)
    }
  }
  function startRun(target, instruction = '') {
    if (run || loading) return
    const task = {
      step: step.id,
      item: target,
      frame: 0,
      note: instruction.trim(),
    }
    onRerun?.(task.step, target, task.note || undefined)
    setRun(task)
    setCompare(false)
    setShowNote(false)
    setNote('')
    setNotice(
      target === null
        ? 'Running ' + step.label + ' for all items.'
        : 'Running ' + item.title + ' again.',
    )
  }
  function ask(event) {
    event.preventDefault()
    const value = question.trim()
    if (!value || reply) return
    onAsk?.(step.id, itemId(index), value)
    let text
    if (/limit|long|why|short|fix/i.test(value) && needsFix(step.id, index)) {
      text = issue
        ? 'The original caption is ' +
          item.caption.length +
          ' characters. This channel allows 180. Rerun the item to keep the gift ideas and trim the introduction.'
        : 'The revised caption fits the 180-character limit. It keeps three gift ideas and removes the long introduction.'
    } else {
      text =
        'The brief asks for ' +
        item.subject +
        '. The “' +
        step.label +
        '” step uses that brief to produce the output shown above.'
    }
    setQuestion('')
    setReply({ key, text, words: 0 })
    setNotice('Agent is preparing an answer.')
  }
  function changeSet() {
    showArchive(!archive)
    if (archive) chooseItem(Math.min(index, sampleCount - 1))
  }

  const originalOutput = {
    read: 'Write an Instagram caption about ' + item.subject + '.',
    write: item.caption,
    review: needsFix('review', index)
      ? 'Needs revision · Caption exceeds ' + characterLimit + ' characters.'
      : 'Approved · Ready to queue.',
    publish: needsFix('write', index) ? '' : 'Queued for next Monday at 09:00.',
  }[step.id]
  const output =
    result && needsFix(step.id, index)
      ? step.id === 'write'
        ? suggestedCaption
        : 'Approved · Revised caption is within the limit.'
      : originalOutput
  const answer =
    reply?.key === key && reply.words > 0
      ? reply.text.split(' ').slice(0, reply.words).join(' ')
      : answers[key]
  const status = runningHere
    ? 'Running'
    : issue
      ? 'Needs a fix'
      : output
        ? 'Complete'
        : 'Skipped'
  const skeleton = (className = '') => (
    <div className={'si-skeleton ' + className} aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  )

  return (
    <div
      ref={root}
      className={'workspace-agent-step-inspector ' + className}
      style={{ '--si-list': size + 'px', '--si-nav': side + 'px' }}
      data-detail={detailOpen}
      data-expanded={expanded}
      data-wide-sidebar={wideSidebar}
    >
      <style>{styles}</style>
      <div className="si-shell">
        <aside className="si-sidebar">
          <button
            className="si-icon si-nav-toggle"
            type="button"
            aria-label="Toggle workspace sidebar"
            aria-expanded={expanded}
            aria-controls={sideId}
            onClick={() => expand(!expanded)}
          >
            <PanelLeft size={19} />
          </button>
          <nav id={sideId} aria-label="Workspace navigation">
            <strong dir="auto">{workspace}</strong>
            {sidebar.map(([label, Icon]) => (
              <button
                key={label}
                type="button"
                title={label}
                aria-label={label}
                aria-current={
                  label === (destination || 'Step Inspector')
                    ? 'page'
                    : undefined
                }
                onClick={() => {
                  onNavigate?.(label)
                  setDestination(label === 'Step Inspector' ? '' : label)
                  if (!wideSidebar) expand(false)
                }}
              >
                <Icon size={17} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </aside>
        {wideSidebar && (
          <ResizeHandle
            label="Workspace sidebar width"
            value={side}
            min={148}
            max={maxSide}
            reset={184}
            onChange={setSideWidth}
            controls={sideId}
          />
        )}
        <section
          className="si-main"
          aria-label="Step Inspector"
          aria-busy={loading || undefined}
        >
          <header className="si-header">
            <div className="si-run-title">
              <button
                className="si-icon si-mobile-nav"
                type="button"
                aria-label="Toggle workspace sidebar"
                aria-expanded={expanded}
                aria-controls={sideId}
                onClick={() => expand(!expanded)}
              >
                <PanelLeft size={18} />
              </button>
              <div className="si-run-icon">
                <Coffee size={20} />
              </div>
              <div>
                <div className="si-crumb">
                  <span dir="auto">{workspace}</span>
                  <ChevronRight size={12} />
                  <span>Runs</span>
                  <ChevronRight size={12} />
                  <span>#042</span>
                </div>
                <h1>Weekly content posts</h1>
              </div>
            </div>
            {destination ? (
              <button type="button" onClick={() => setDestination('')}>
                <ArrowLeft size={15} /> Back to inspector
              </button>
            ) : (
              <button
                type="button"
                className="si-run-all"
                disabled={loading || Boolean(run)}
                onClick={() => startRun(null)}
              >
                {isEmpty ? <Play size={15} /> : <RotateCcw size={15} />}
                {isEmpty ? 'Run step' : 'Rerun step'}
              </button>
            )}
          </header>
          {destination ? (
            <section className="si-empty">
              <h2>{destination}</h2>
              <p>The demo is scoped to run #042.</p>
            </section>
          ) : (
            <>
              {loading ? (
                skeleton('si-tabs-loading')
              ) : (
                <div
                  ref={tablist}
                  className="si-tabs"
                  role="tablist"
                  aria-label="Run steps"
                >
                  {steps.map(({ id, label, icon: Icon }, position) => (
                    <button
                      ref={(element) => {
                        tabs.current[position] = element
                      }}
                      id={uid + '-' + id}
                      key={id}
                      type="button"
                      role="tab"
                      tabIndex={stage === position ? 0 : -1}
                      aria-selected={stage === position}
                      aria-controls={panelId}
                      aria-label={
                        label +
                        (!isEmpty && stepHasIssue(id) ? ', needs a fix' : '')
                      }
                      onClick={() => chooseStage(position)}
                      onKeyDown={(event) => {
                        const next = {
                          ArrowLeft:
                            (position + steps.length - 1) % steps.length,
                          ArrowRight: (position + 1) % steps.length,
                          Home: 0,
                          End: steps.length - 1,
                        }[event.key]
                        if (next === undefined) return
                        event.preventDefault()
                        chooseStage(next, true)
                      }}
                    >
                      <span className="si-step-icon">
                        <Icon size={16} />
                      </span>
                      <span>
                        <small>Step {position + 1}</small>
                        <b>{label}</b>
                      </span>
                      {!isEmpty && stepHasIssue(id) && (
                        <CircleAlert className="si-step-warning" size={15} />
                      )}
                    </button>
                  ))}
                </div>
              )}
              <div
                id={panelId}
                role="tabpanel"
                aria-labelledby={loading ? undefined : uid + '-' + step.id}
                aria-label={loading ? 'Loading step' : undefined}
                className="si-work"
              >
                {loading ? (
                  <>
                    <div className="si-list-panel">{skeleton()}</div>
                    <div className="si-detail">{skeleton()}</div>
                  </>
                ) : isEmpty ? (
                  <section className="si-empty">
                    <Workflow size={26} />
                    <h2>This step has no results yet</h2>
                    <p>
                      Run {step.label.toLowerCase()} to inspect its input,
                      timeline and output.
                    </p>
                    <button
                      type="button"
                      className="si-primary"
                      onClick={() => startRun(null)}
                      disabled={Boolean(run)}
                    >
                      <Play size={15} />
                      {run ? 'Running…' : 'Run step'}
                    </button>
                  </section>
                ) : (
                  <>
                    <section className="si-list-panel">
                      <div className="si-list-head">
                        <div>
                          <h2>Items</h2>
                          <small>{count.toLocaleString('en')} posts</small>
                        </div>
                        <button
                          type="button"
                          aria-pressed={archive}
                          onClick={changeSet}
                        >
                          {archive ? 'Sample' : 'Load batch'}
                        </button>
                      </div>
                      <div
                        className="si-list"
                        ref={list}
                        id={listId}
                        role="listbox"
                        aria-label="Posts"
                        aria-activedescendant={uid + '-' + itemId(index)}
                        tabIndex={0}
                        onScroll={(event) =>
                          setScroll(event.currentTarget.scrollTop)
                        }
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            chooseItem(index, true)
                            return
                          }
                          const page = Math.max(
                            1,
                            Math.floor(visibleHeight / rowHeight),
                          )
                          const next = {
                            ArrowUp: index - 1,
                            ArrowDown: index + 1,
                            Home: 0,
                            End: count - 1,
                            PageUp: index - page,
                            PageDown: index + page,
                          }[event.key]
                          if (next === undefined) return
                          event.preventDefault()
                          chooseItem(clamp(next, 0, count - 1))
                        }}
                      >
                        <div
                          role="presentation"
                          className="si-list-content"
                          style={{ height: count * rowHeight }}
                        >
                          {visibleRows.map((row) => {
                            const post = postAt(row)
                            const failed =
                              needsFix(step.id, row) &&
                              !(
                                results[step.id + ':' + itemId(row)] ||
                                results[allKey]
                              )
                            const skipped =
                              step.id === 'publish' && !queued(row)
                            const rowStatus = failed
                              ? 'Needs a fix'
                              : skipped
                                ? 'Skipped'
                                : 'Complete'
                            return (
                              <div
                                id={uid + '-' + itemId(row)}
                                key={row}
                                role="option"
                                aria-selected={index === row}
                                aria-posinset={row + 1}
                                aria-setsize={count}
                                className="si-item"
                                style={{
                                  top: row * rowHeight,
                                  height: rowHeight,
                                }}
                                onClick={() => {
                                  list.current?.focus({ preventScroll: true })
                                  chooseItem(row, true)
                                }}
                              >
                                <span
                                  className="si-item-num"
                                  aria-hidden="true"
                                >
                                  {String(row + 1).padStart(
                                    archive ? 4 : 2,
                                    '0',
                                  )}
                                </span>
                                <span className="si-item-text">
                                  <strong title={post.title} dir="auto">
                                    {post.title}
                                  </strong>
                                  <small
                                    data-tone={failed ? 'warning' : undefined}
                                  >
                                    {rowStatus}
                                  </small>
                                </span>
                                <ChevronRight size={16} aria-hidden="true" />
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </section>
                    <ResizeHandle
                      label="Items pane width"
                      value={size}
                      min={220}
                      max={maxList}
                      reset={280}
                      onChange={setListWidth}
                      controls={listId}
                    />
                    <article
                      className="si-detail"
                      aria-label={item.title}
                      key={key}
                    >
                      <div className="si-detail-content">
                        <header className="si-detail-head">
                          <div className="si-item-title">
                            <button
                              ref={back}
                              type="button"
                              className="si-icon si-back"
                              aria-label="Back to items"
                              onClick={() => {
                                focusTarget.current = 'list'
                                showDetail(false)
                              }}
                            >
                              <ArrowLeft size={19} />
                            </button>
                            <div>
                              <small>
                                Item {String(index + 1).padStart(2, '0')} /{' '}
                                {count.toLocaleString('en')}
                              </small>
                              <h2 dir="auto">{item.title}</h2>
                            </div>
                          </div>
                          <span
                            className="si-status"
                            data-tone={
                              issue && !runningHere
                                ? 'warning'
                                : status === 'Complete'
                                  ? 'success'
                                  : 'muted'
                            }
                          >
                            {issue && !runningHere ? (
                              <CircleAlert size={14} />
                            ) : status === 'Complete' ? (
                              <Check size={14} />
                            ) : (
                              <Clock size={14} />
                            )}
                            {status}
                          </span>
                        </header>
                        <dl className="si-input">
                          <dt>Input brief</dt>
                          <dd dir="auto">
                            Write an Instagram caption about {item.subject}.
                          </dd>
                        </dl>
                        {(step.id !== 'publish' ||
                          queued(index) ||
                          runningHere) && (
                          <Waterfall
                            trace={trace}
                            issue={issue && !runningHere}
                            active={runningHere && motion ? run.frame : null}
                          />
                        )}

                        <section
                          className="si-output"
                          aria-busy={runningHere || undefined}
                        >
                          {result && !runningHere && (
                            <span
                              key={result.timestamp}
                              aria-hidden="true"
                              className="si-output-flash"
                            />
                          )}
                          <div className="si-section-heading">
                            <h3>Output</h3>
                            {result && output !== originalOutput && (
                              <button
                                type="button"
                                aria-pressed={compare}
                                onClick={() => setCompare(!compare)}
                              >
                                <GitCompareArrows size={15} /> Compare
                              </button>
                            )}
                          </div>
                          {runningHere ? (
                            skeleton()
                          ) : compare ? (
                            <dl className="si-compare">
                              <div>
                                <dt>Before</dt>
                                <dd dir="auto">{originalOutput || 'Empty'}</dd>
                              </div>
                              <div>
                                <dt>Now</dt>
                                <dd dir="auto">{output || 'Empty'}</dd>
                              </div>
                            </dl>
                          ) : (
                            <p dir="auto">{output || 'Empty'}</p>
                          )}
                          {issue && !runningHere && (
                            <p className="si-issue">
                              <CircleAlert size={15} />
                              <span>
                                {item.caption.length} characters · Limit{' '}
                                {characterLimit}. Shorten the caption before
                                queueing.
                              </span>
                            </p>
                          )}
                          {step.id === 'publish' &&
                            !queued(index) &&
                            !runningHere && (
                              <p className="si-issue">
                                <CircleAlert size={15} />
                                <span>
                                  {approved(index)
                                    ? 'Run the step to queue this approved post.'
                                    : 'Review and approve the caption before queueing.'}
                                </span>
                              </p>
                            )}
                          {result?.note && !runningHere && (
                            <p className="si-run-note">
                              Rerun note <span dir="auto">{result.note}</span>
                            </p>
                          )}
                          <div className="si-output-actions">
                            <button
                              type="button"
                              className="si-primary"
                              disabled={
                                Boolean(run) ||
                                (step.id === 'publish' && !approved(index))
                              }
                              onClick={() => startRun(itemId(index))}
                            >
                              <RotateCcw size={15} /> Rerun item
                            </button>
                            <button
                              type="button"
                              aria-expanded={showNote}
                              disabled={
                                Boolean(run) ||
                                (step.id === 'publish' && !approved(index))
                              }
                              onClick={() => setShowNote(!showNote)}
                            >
                              Add a note
                            </button>
                          </div>
                          {showNote && (
                            <form
                              className="si-form"
                              onSubmit={(event) => {
                                event.preventDefault()
                                startRun(itemId(index), note)
                              }}
                            >
                              <input
                                autoFocus
                                aria-label="Rerun instructions"
                                dir="auto"
                                value={note}
                                onChange={(event) =>
                                  setNote(event.target.value)
                                }
                                placeholder="What should change?"
                              />
                              <button type="submit" disabled={!note.trim()}>
                                Rerun with note
                              </button>
                            </form>
                          )}
                        </section>
                        <section className="si-ask">
                          <div className="si-section-heading">
                            <h3>Ask the agent</h3>
                          </div>
                          {(reply?.key === key || answer) && (
                            <div
                              className="si-answer"
                              data-thinking={reply?.key === key}
                            >
                              <span className="si-pixel" aria-hidden="true">
                                {Array.from({ length: 9 }, (_, i) => (
                                  <i key={i} />
                                ))}
                              </span>
                              <p dir="auto">{answer || 'Thinking…'}</p>
                            </div>
                          )}
                          <form className="si-form" onSubmit={ask}>
                            <input
                              className="si-question"
                              aria-label="Question about this item"
                              dir="auto"
                              value={question}
                              onChange={(event) =>
                                setQuestion(event.target.value)
                              }
                              placeholder="Ask about this item…"
                            />
                            <button
                              type="submit"
                              className="si-icon"
                              aria-label="Send question"
                              disabled={!question.trim() || Boolean(reply)}
                            >
                              <ArrowRight size={18} />
                            </button>
                          </form>
                        </section>
                      </div>
                    </article>
                  </>
                )}
              </div>
            </>
          )}
        </section>
      </div>
      <span className="si-sr" role="status" aria-atomic="true">
        {notice}
      </span>
    </div>
  )
}

const styles = \`.workspace-agent-step-inspector {
  container: step-inspector / inline-size;
  display: block;
  width: 100%;
  text-align: start;
  font: 500 13px/1.5 Inter, system-ui, sans-serif;
  color-scheme: dark;
  --si-bg: #0b1420;
  --si-surface: #101d2b;
  --si-raised: #162738;
  --si-line: #2a3b4d;
  --si-ink: #eaf3ff;
  --si-muted: #9fb4c9;
  --si-accent: #6be3d4;
  --si-focus: #82bdff;
  --si-amber: #f0bf72;
  --si-violet: #bcadff;
  --si-cyan: #70cfee;
  --si-solid: #0c252c;
  --si-selection: #14303a;
  background: var(--si-bg);
  color: var(--si-ink);
  border: 1px solid var(--si-line);
  border-radius: 16px;
  overflow: hidden;

  &, & * { box-sizing: border-box; min-width: 0; }
  & :is(h1,h2,h3,p,dl,dd,ol) { margin: 0; }
  & svg { flex: none; }
  & small { color: var(--si-muted); font-size: 11px; }
  & h1 { font-size: clamp(16px, 2.3cqw, 22px); letter-spacing: -.035em; line-height: 1.2; }
  & h2 { font-size: 16px; line-height: 1.25; letter-spacing: -.02em; overflow-wrap: anywhere; }
  & h3 { font-size: 13px; font-weight: 650; }
  & button, & input {
    font: inherit;
    color: inherit;
    border: 1px solid var(--si-line);
    background: var(--si-surface);
    border-radius: 8px;
  }
  & button {
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 34px;
    padding: 6px 10px;
    line-height: 1.25;
    transition: background-color .16s, border-color .16s;
  }
  & button:not(:disabled):hover { background-color: var(--si-raised); border-color: var(--si-muted); }
  & button:disabled { opacity: .55; cursor: default; }
  & :focus-visible { outline: 2px solid var(--si-focus); outline-offset: -2px; }
  & input { width: 100%; outline: 0; padding: 8px 10px; }
  & input::placeholder { color: var(--si-muted); opacity: 1; }
  & input:focus { border-color: var(--si-focus); }
  & .si-icon { width: 36px; flex: none; padding: 0; }
  & .si-primary { background: var(--si-accent); border-color: var(--si-accent); color: var(--si-solid); font-weight: 650; }
  & .si-primary:not(:disabled):hover { background: color-mix(in srgb, var(--si-accent), var(--si-ink) 12%); border-color: var(--si-accent); }
  & .si-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  & .si-shell { display: flex; height: clamp(680px, 79cqw, 820px); position: relative; }
  & .si-sidebar { width: 52px; flex: none; padding: 12px 7px; border-inline-end: 1px solid var(--si-line); }
  &[data-wide-sidebar=true] .si-sidebar { width: var(--si-nav); border: 0; }
  & .si-sidebar nav { display: grid; gap: 5px; margin-top: 13px; }
  & .si-sidebar nav button { justify-content: start; padding-inline: 9px; background: transparent; border-color: transparent; color: var(--si-muted); }
  & .si-sidebar nav button[aria-current] { color: var(--si-accent); background: var(--si-selection); }
  & .si-sidebar nav strong { padding: 3px 9px; overflow-wrap: anywhere; }
  &[data-expanded=false] .si-sidebar nav :is(strong,button span) { display: none; }
  & .si-mobile-nav, & .si-back { display: none; }

  & .si-main { display: flex; flex-direction: column; flex: 1; }
  & .si-header {
    padding: 15px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    border-bottom: 1px solid var(--si-line);
  }
  & .si-run-title, & .si-crumb, & .si-item-title, & .si-section-heading, & .si-output-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  & .si-run-icon {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    flex: none;
    border: 1px solid var(--si-line);
    border-radius: 11px;
    background: var(--si-selection);
    color: var(--si-accent);
  }
  & .si-crumb { font-size: 11px; color: var(--si-muted); gap: 5px; margin-bottom: 3px; }
  & .si-crumb span:first-child { max-width: 24cqw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & .si-run-all { white-space: nowrap; }

  & .si-tabs {
    display: flex;
    flex: none;
    gap: 5px;
    padding: 10px 14px 0;
    border-bottom: 1px solid var(--si-line);
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--si-line) transparent;
  }
  & .si-tabs button {
    flex: 0 0 auto;
    position: relative;
    justify-content: flex-start;
    text-align: start;
    padding: 8px 11px 10px;
    min-height: 54px;
    color: var(--si-muted);
    background: transparent;
    border-color: transparent;
    border-radius: 8px 8px 0 0;
    white-space: nowrap;
  }
  & .si-tabs small { display: block; }
  & .si-tabs button[aria-selected=true] { color: var(--si-ink); background: var(--si-surface); box-shadow: inset 0 -2px var(--si-accent); }
  & .si-step-icon { color: var(--si-accent); display: grid; place-items: center; width: 28px; height: 28px; border-radius: 7px; background: var(--si-selection); }
  & .si-step-warning, & [data-tone=warning] { color: var(--si-amber); }

  & .si-work { display: flex; flex: 1; min-height: 0; background: var(--si-surface); }
  & .si-list-panel { display: flex; flex-direction: column; flex: 0 0 var(--si-list); min-height: 0; background: var(--si-bg); }
  & .si-list-head { padding: 14px 12px; display: flex; align-items: center; gap: 6px; justify-content: space-between; }
  & .si-list-head h2 { font-size: 14px; }
  & .si-list-head button { font-size: 11px; }
  & .si-list { overflow: auto; min-height: 0; flex: 1; scrollbar-width: thin; scrollbar-color: var(--si-line) transparent; }
  & .si-list-content { position: relative; }
  & .si-item {
    cursor: pointer;
    position: absolute;
    inset-inline: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    padding-inline: 11px;
    border-block-start: 1px solid var(--si-line);
    border-inline-start: 2px solid transparent;
  }
  & .si-item:hover { background: var(--si-raised); }
  & .si-item[aria-selected=true] { background: var(--si-selection); border-inline-start-color: var(--si-accent); }
  & .si-item-num { flex: none; color: var(--si-muted); width: 4ch; font: 11px ui-monospace, monospace; }
  & .si-item-text { flex: 1; display: grid; gap: 3px; }
  & .si-item-text strong { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  & .si-item > svg { color: var(--si-muted); }

  & .si-resize { flex: 0 0 8px; cursor: col-resize; touch-action: none; user-select: none; position: relative; background: var(--si-bg); }
  & .si-resize::before { content: ''; position: absolute; inset: 0 3px; background: var(--si-line); }
  & .si-resize:is(:hover,:focus-visible)::before { background: var(--si-accent); }
  & .si-detail { flex: 1; min-width: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: var(--si-line) transparent; }
  & .si-detail-content { max-width: 680px; margin: 0 auto; padding: clamp(14px, 2.15cqw, 24px); display: grid; gap: 15px; }
  & .si-detail-head { display: flex; justify-content: space-between; align-items: start; gap: 9px; flex-wrap: wrap; }
  & .si-item-title h2 { font-size: clamp(18px, 2.6cqw, 26px); }
  & .si-item-title small { font-family: ui-monospace, monospace; }
  & .si-status { border-radius: 6px; display: inline-flex; align-items: center; gap: 5px; padding: 4px 7px; background: var(--si-raised); font-size: 11px; }
  & .si-status[data-tone=success] { color: var(--si-accent); background: var(--si-selection); }
  & .si-status[data-tone=warning] { background: color-mix(in srgb, var(--si-amber) 12%, var(--si-bg)); }
  & .si-input, & .si-trace, & .si-output { border: 1px solid var(--si-line); padding: 12px; border-radius: 10px; }
  & .si-input { background: var(--si-bg); overflow-wrap: anywhere; }
  & .si-input dt, & .si-compare dt { color: var(--si-muted); font-size: 11px; margin-bottom: 4px; }
  & .si-section-heading { justify-content: space-between; margin-bottom: 9px; }
  & .si-section-heading small { display: flex; align-items: center; gap: 4px; white-space: nowrap; }
  & .si-section-heading button { min-height: 29px; padding: 3px 8px; font-size: 11px; }
  & .si-section-heading button[aria-pressed=true] { color: var(--si-accent); border-color: var(--si-accent); }

  & .si-trace { --si-trace-cols: minmax(0, 1fr) minmax(44px, 1.28fr) 36px; }
  & .si-trace ol { list-style: none; padding: 0; }
  & .si-trace :is(li,.si-trace-axis) { display: grid; grid-template-columns: var(--si-trace-cols); align-items: center; gap: 7px; }
  & .si-trace li { min-height: 28px; border-top: 1px solid var(--si-line); }
  & .si-trace-axis div { display: flex; justify-content: space-between; color: var(--si-muted); font: 10px ui-monospace, monospace; padding-bottom: 4px; }
  & .si-trace-label { display: flex; gap: 5px; align-items: center; font-size: 11px; overflow-wrap: anywhere; }
  & .si-trace-label i { width: 6px; height: 6px; border-radius: 50%; flex: none; background: var(--si-bar); }
  & [data-kind=tool] { --si-bar: var(--si-cyan); }
  & [data-kind=reason] { --si-bar: var(--si-violet); }
  & [data-kind=warning] { --si-bar: var(--si-amber); }
  & .si-trace-track { height: 22px; position: relative; background: repeating-linear-gradient(90deg, var(--si-line) 0 1px, transparent 1px 50%); border-inline-end: 1px solid var(--si-line); }
  & .si-trace-track > div { position: absolute; top: 6px; height: 10px; min-width: 3px; }
  & .si-trace-track i { display: block; height: 100%; border-radius: 3px; background: var(--si-bar); transform-origin: left; }
  & .si-trace li small { text-align: end; font: 10px ui-monospace, monospace; }
  & .si-trace [data-phase=queued] .si-trace-track i { opacity: 0; }
  & .si-trace [data-phase=running] .si-trace-track i { animation: si-trace-grow .32s ease-out both; }
  & .si-trace [data-phase=running] .si-trace-track i { box-shadow: 0 0 9px var(--si-bar); overflow: hidden; position: relative; }

  & .si-output p, & .si-answer p, & .si-compare dd { overflow-wrap: anywhere; }
  & .si-output { background: var(--si-bg); position: relative; }
  & .si-output-flash {
    position: absolute; inset: -1px; border: 1px solid transparent; border-radius: inherit; pointer-events: none;
    animation: si-land .9s ease-out;
  }
  & .si-issue, & .si-run-note { margin-top: 10px; padding: 7px 8px; border-radius: 7px; font-size: 12px; }
  & .si-issue { display: flex; align-items: start; gap: 6px; color: var(--si-amber); background: color-mix(in srgb, var(--si-amber) 10%, transparent); }
  & .si-issue svg { margin-top: 1px; }
  & .si-run-note { background: var(--si-surface); color: var(--si-muted); }
  & .si-run-note span { display: block; color: var(--si-ink); }
  & .si-output-actions { margin-top: 10px; gap: 6px; flex-wrap: wrap; }
  & .si-compare { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
  & .si-compare > div { padding: 9px; border: 1px solid var(--si-line); border-radius: 7px; background: var(--si-surface); }
  & .si-compare > div:last-child { border-color: var(--si-accent); }
  & .si-form { display: flex; align-items: stretch; gap: 6px; margin-top: 8px; }
  & .si-form button:not(.si-icon) { flex: 0 0 auto; }
  & .si-form .si-question:focus-visible { outline: none; }
  & .si-answer { display: flex; align-items: flex-start; gap: 8px; padding: 9px; border-radius: 8px; background: var(--si-selection); }
  & .si-pixel { display: grid; grid-template-columns: repeat(3, 4px); gap: 2px; margin: 3px 2px; flex: none; }
  & .si-pixel i { width: 4px; height: 4px; border-radius: 1px; background: var(--si-accent); opacity: .55; }
  & .si-pixel i:nth-child(3n+1) { opacity: .95; }
  & .si-answer[data-thinking=true] .si-pixel i { animation: si-pulse 850ms ease-in-out infinite alternate; }
  & .si-answer[data-thinking=true] .si-pixel i:nth-child(even) { animation-delay: 300ms; }

  & .si-empty { display: grid; place-items: center; align-content: center; gap: 11px; flex: 1; text-align: center; padding: 22px; }
  & .si-empty svg { color: var(--si-accent); }
  & .si-empty button svg { color: inherit; }
  & .si-empty p { color: var(--si-muted); }
  & .si-skeleton { display: grid; gap: 8px; }
  & .si-list-panel > .si-skeleton, & .si-detail > .si-skeleton { padding: 20px; }
  & .si-skeleton i { display: block; width: 90%; height: 10px; border-radius: 5px; background: var(--si-line); overflow: hidden; position: relative; }
  & .si-skeleton i:nth-child(2) { width: 72%; }
  & .si-skeleton i:nth-child(3) { width: 52%; }
  & .si-tabs-loading { padding: 16px; }
  & .si-skeleton i::after, & .si-trace [data-phase=running] .si-trace-track i::after {
    content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, #fff5, transparent);
    transform: translateX(-100%); animation: si-sheen 1s ease-in-out infinite;
  }
}
:where([data-theme=light], .light) .workspace-agent-step-inspector {
  color-scheme: light;
  --si-bg: #edf4f8;
  --si-surface: #f9fcfe;
  --si-raised: #e0edf4;
  --si-line: #c8d9e4;
  --si-ink: #142b40;
  --si-muted: #466278;
  --si-accent: #087269;
  --si-focus: #146bbe;
  --si-amber: #834c0b;
  --si-violet: #6953bf;
  --si-cyan: #0b7f9e;
  --si-solid: #fff;
  --si-selection: #d8eeeb;
}
:where(.dark) .workspace-agent-step-inspector {
  color-scheme: dark;
  --si-bg: #0b1420;
  --si-surface: #101d2b;
  --si-raised: #162738;
  --si-line: #2a3b4d;
  --si-ink: #eaf3ff;
  --si-muted: #9fb4c9;
  --si-accent: #6be3d4;
  --si-focus: #82bdff;
  --si-amber: #f0bf72;
  --si-violet: #bcadff;
  --si-cyan: #70cfee;
  --si-solid: #0c252c;
  --si-selection: #14303a;
}
@container step-inspector (width < 880px) {
  .workspace-agent-step-inspector[data-expanded=true] .si-sidebar nav {
    position: absolute;
    z-index: 3;
    top: 49px;
    inset-inline-start: 7px;
    margin-top: 0;
    width: min(200px, 85%);
    padding: 8px;
    border: 1px solid var(--si-line);
    border-radius: 10px;
    background: var(--si-surface);
    box-shadow: 0 12px 32px #0003;
  }
}
@container step-inspector (width < 760px) {
  .workspace-agent-step-inspector {
    & .si-sidebar { width: 0; padding: 0; border: 0; }
    & .si-sidebar .si-nav-toggle, &[data-expanded=false] .si-sidebar nav, & .si-resize { display: none; }
    & .si-mobile-nav, & .si-back { display: inline-flex; }
    & .si-shell { height: min(700px, 78dvh); min-height: 480px; }
    & .si-header { padding: 9px; gap: 7px; }
    & .si-run-title { gap: 7px; }
    & .si-run-icon { display: none; }
    & .si-tabs { padding-inline: 6px; }
    & .si-tabs button { padding-inline: 8px; }
    & .si-tabs button b { font-size: 12px; }
    & .si-list-panel, & .si-detail { flex: 1 1 100%; }
    &[data-detail=false] .si-detail:not(:has(> .si-skeleton)), &[data-detail=true] .si-list-panel { display: none; }
    & .si-list-panel:has(> .si-skeleton), & .si-detail:has(> .si-skeleton) { flex: 1; }
    & button { min-height: 44px; }
    & .si-icon { width: 44px; }
    & .si-detail-content { gap: 12px; }
    & .si-compare { grid-template-columns: 1fr; }
  }
}
@container step-inspector (width < 360px) {
  .workspace-agent-step-inspector {
    & .si-detail-content { padding: 10px; }
    & .si-form:has(button:not(.si-icon)) { flex-wrap: wrap; }
  }
}
@keyframes si-trace-grow { from { transform: scaleX(0); } }
@keyframes si-sheen { to { transform: translateX(100%); } }
@keyframes si-pulse { to { opacity: 1; box-shadow: 0 0 5px currentColor; } }
@keyframes si-land {
  from { border-color: var(--si-focus); box-shadow: inset 0 0 18px color-mix(in srgb, var(--si-focus) 18%, transparent); }
}
@media (prefers-reduced-motion: reduce) {
  .workspace-agent-step-inspector *, .workspace-agent-step-inspector *::after { animation: none !important; transition: none !important; }
}
\`
`)})}}));
