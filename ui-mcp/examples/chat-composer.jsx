'use client'
import React, { useRef, useState } from 'react'
import {
  Plus,
  Hand,
  ChevronDown,
  Mic,
  ArrowUp,
  FolderOpen,
  X,
  Check,
} from 'lucide-react'
import logos from '@iconify-json/logos/icons.json'

const apps = {
  Gmail: 'google-gmail-2020',
  Slack: 'slack-icon',
  ClickUp: 'clickup-icon',
}
function Logo({ name }) {
  const icon = logos.icons[apps[name]]
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    (icon.width || logos.width) +
    ' ' +
    (icon.height || logos.height) +
    '">' +
    icon.body +
    '</svg>'
  return (
    <img
      alt={name}
      width="16"
      height="16"
      src={'data:image/svg+xml,' + encodeURIComponent(svg)}
    />
  )
}

export default function ChatComposer({ onSend }) {
  const [message, draft] = useState(''),
    [model, select] = useState('Auto'),
    [approval, toggle] = useState(false)
  const [menu, open] = useState(''),
    [note, notify] = useState(''),
    [files, attach] = useState([]),
    [folder, choose] = useState(''),
    [connected, connect] = useState([])
  const file = useRef(),
    dir = useRef()
  function submit(e) {
    e.preventDefault()
    if (!message.trim()) return
    onSend?.({ message, model, approval, files, folder, connected })
    notify(
      onSend
        ? 'Sent'
        : (approval ? 'Approval requested' : 'Local preview') + ' · ' + message,
    )
    draft('')
    attach([])
    open('')
  }
  function panel(name, options, current, action) {
    return (
      menu === name && (
        <div className="ac-menu">
          {options.map((opt) => (
            <button key={opt} type="button" onClick={() => action(opt)}>
              {apps[opt] && <Logo name={opt} />}
              {opt}
              {current.includes(opt) && <Check size={14} />}
            </button>
          ))}
          <button type="button" onClick={() => open('')}>
            <X size={14} /> Close
          </button>
        </div>
      )
    )
  }
  const show = (name) => open(menu === name ? '' : name)
  return (
    <form
      className="ac-box"
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === 'Escape') open('')
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) open('')
      }}
    >
      <style>{`
 .ac-box{width:100%;max-width:640px;background:light-dark(#f6f6f7,#161618);color:light-dark(#626268,#99999c);border:1px solid light-dark(#dedee0,#39393c);box-shadow:0 2px 3px #0002;border-radius:20px;container-type:inline-size;font:500 15px/1.4 'Inter Variable',sans-serif}
 .ac-box button{display:inline-flex;align-items:center;gap:7px;background:none;color:inherit;font:inherit;cursor:pointer;border:none;border-radius:9px;padding:6px;white-space:nowrap}
 .ac-box button:is(:hover,[aria-pressed=true]){background:#8882;color:light-dark(#151518,#fafafa)}
 .ac-write{padding:15px 11px 10px;background:light-dark(white,#1d1d1f);border-radius:19px;box-shadow:0 1px 1px #0002}
 .ac-write textarea{box-sizing:border-box;display:block;background:none;color:light-dark(#19191b,#eee);font:inherit;resize:none;outline:none;border:0;width:100%;height:61px;padding:2px 5px}
 .ac-box:focus-within{border-color:#888}
 .ac-row,.ac-bottom{display:flex;align-items:center;gap:5px}
 .ac-bottom{font-size:14px;padding:4px 10px;justify-content:space-between}
 .ac-box .ac-send,.ac-box .ac-model{color:light-dark(#222,#eee)}
 .ac-box .ac-send{background:light-dark(#222,#fafafa);color:light-dark(#fff,#222)}
 .ac-box .ac-send:disabled{background:#8883;color:#888;cursor:default}
 .ac-box .ac-note{max-width:100%;display:flex;white-space:normal;word-break:break-word;text-align:left;font-size:13px}
 .ac-place{position:relative;display:flex}
 .ac-menu{min-width:135px;display:grid;position:absolute;bottom:100%;right:0;padding:6px;background:light-dark(#fff,#242426);border:1px solid #8884;box-shadow:0 6px 20px #0003;border-radius:13px;z-index:4;font-size:14px}
 @container(max-width:460px){.ac-box .ac-long{display:none}.ac-box .ac-row{gap:0}.ac-box .ac-bottom{padding:4px}.ac-box .ac-model{gap:2px;font-size:13px}}
 `}</style>
      <input
        hidden
        type="file"
        multiple
        ref={file}
        onChange={(e) => {
          attach(Array.from(e.target.files))
          e.target.value = ''
        }}
      />
      <input
        hidden
        type="file"
        webkitdirectory=""
        ref={dir}
        onChange={(e) => {
          choose(e.target.files[0]?.webkitRelativePath.split('/')[0] || '')
          e.target.value = ''
        }}
      />
      <div className="ac-write">
        {note && (
          <button type="button" className="ac-note" onClick={() => notify('')}>
            {note}
            <X size={14} />
          </button>
        )}
        {files.length > 0 && (
          <button type="button" className="ac-note" onClick={() => attach([])}>
            {files.map((f) => f.name).join(', ')}
            <X size={14} />
          </button>
        )}
        <textarea
          placeholder="Start by typing..."
          aria-label="Message"
          value={message}
          onChange={(e) => draft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing)
              submit(e)
          }}
        />
        <div className="ac-row">
          <button
            type="button"
            title="Attach files"
            onClick={() => file.current.click()}
          >
            <Plus size={19} />
          </button>
          <button
            type="button"
            title="Request approval"
            aria-pressed={approval}
            onClick={() => toggle(!approval)}
          >
            <Hand size={18} />
            <span className="ac-long">Request approval</span>
          </button>
          <div className="ac-place" style={{ marginLeft: 'auto' }}>
            <button
              className="ac-model"
              type="button"
              onClick={() => show('models')}
            >
              {model}
              <ChevronDown size={15} />
            </button>
            {panel('models', ['Auto', 'Fast', 'Reasoning'], [model], (opt) => {
              select(opt)
              open('')
            })}
          </div>
          <button
            type="button"
            title="Voice input"
            onClick={() =>
              notify('Voice input needs a speech provider in your app.')
            }
          >
            <Mic size={19} />
          </button>
          <button className="ac-send" disabled={!message.trim()} title="Send">
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
      <div className="ac-bottom">
        <button
          type="button"
          title={folder || 'Work in a folder'}
          onClick={() => (folder ? choose('') : dir.current.click())}
        >
          <FolderOpen size={18} fill="#31bdff" color="#31bdff" />
          <span className="ac-long">
            {folder ? folder.slice(0, 16) + ' ×' : 'Work in a folder'}
          </span>
        </button>
        <div className="ac-place">
          <button
            type="button"
            title="Connect apps"
            onClick={() => show('apps')}
          >
            <span className="ac-long">
              {connected.length
                ? connected.length + ' selected'
                : 'Connect apps'}
            </span>
            {Object.keys(apps).map((a) => (
              <Logo key={a} name={a} />
            ))}
          </button>
          {panel('apps', Object.keys(apps), connected, (a) =>
            connect(
              connected.includes(a)
                ? connected.filter((x) => x !== a)
                : [...connected, a],
            ),
          )}
        </div>
      </div>
    </form>
  )
}
