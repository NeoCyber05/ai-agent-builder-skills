'use client'
import React, { useState } from 'react'
import { Sparkles, ArrowUp } from 'lucide-react'
export default function Writing() {
  const [text, set] = useState(''),
    [prompt, choose] = useState('')
  return (
    <div
      style={{
        width: 325,
        maxWidth: '100%',
        borderRadius: 12,
        border: '1px solid #8884',
        background:
          'radial-gradient(ellipse at 32% 110%,#437cd64a,transparent 52%),radial-gradient(ellipse at 60% 80%,#b363a248,transparent 43%),light-dark(white,#1c1c1e)',
        fontSize: 13,
      }}
    >
      <div style={{ padding: 15, borderBottom: '1px solid #8883' }}>
        <Sparkles size={14} color="#cc89b1" /> Quill
        <br />
        <small>Your writing companion</small>
      </div>
      <div style={{ padding: '125px 15px 15px' }}>
        <strong>{prompt || 'What shall we write?'}</strong>
        <div style={{ margin: '12px 0 24px' }}>
          {[
            'Polish my email',
            'Make it shorter',
            'Fix the tone',
            'Draft a reply',
          ].map((x) => (
            <button
              key={x}
              style={{
                padding: '5px 7px',
                margin: '2px',
                borderRadius: 6,
                border: '1px solid #8883',
                background: 'light-dark(#fff9,#1118)',
                color: 'inherit',
                cursor: 'pointer',
              }}
              onClick={() => set(x + ' · ')}
            >
              {x}
            </button>
          ))}
        </div>
        <form
          style={{ display: 'flex' }}
          onSubmit={(e) => {
            e.preventDefault()
            choose(text)
            set('')
          }}
        >
          <input
            style={{ background: 'none', color: 'inherit', border: 0, flex: 1 }}
            value={text}
            onChange={(e) => set(e.target.value)}
            placeholder="Ask anything…"
          />
          <button
            title="Set prompt"
            style={{
              background: 'none',
              color: 'inherit',
              border: 0,
              cursor: 'pointer',
            }}
          >
            <ArrowUp size={16} />
          </button>
        </form>
      </div>
    </div>
  )
}
