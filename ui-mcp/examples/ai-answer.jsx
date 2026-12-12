'use client'
import React, { useState } from 'react'
import {
  Sparkles,
  Copy,
  Check,
  FileText,
  MessagesSquare,
  Globe,
} from 'lucide-react'
export default function Answer() {
  const [active, select] = useState(null),
    [done, set] = useState(false)
  const answer =
    'Alfama is a good fit for a team of twelve. The apartments are close together and the neighbourhood is easy to explore on foot.'
  return (
    <div
      style={{
        maxWidth: 580,
        width: '100%',
        padding: 20,
        background: 'light-dark(white,#1d1d1f)',
        border: '1px solid #8883',
        borderRadius: 12,
        fontSize: 13,
        lineHeight: 1.55,
      }}
    >
      <strong style={{ fontSize: 15 }}>
        Where should we hold the team offsite in Lisbon?
      </strong>
      <div style={{ display: 'flex', gap: 6, margin: '16px 0' }}>
        {[
          [
            FileText,
            'Notion',
            'Team offsite budget',
            '€2,950 for three nights',
          ],
          [
            MessagesSquare,
            'Slack',
            'Availability poll',
            'All twelve are free in May',
          ],
          [Globe, 'Guide', 'Alfama district', 'Cafés, cobbled lanes and views'],
        ].map(([Icon, site, title, detail], i) => (
          <button
            style={{
              flex: 1,
              border: '1px solid #8883',
              background: active === i ? '#8882' : 'transparent',
              borderRadius: 9,
              padding: 9,
              textAlign: 'left',
              color: 'inherit',
              cursor: 'pointer',
              font: 'inherit',
            }}
            key={site}
            onClick={() => select(i === active ? null : i)}
          >
            <small>
              <Icon size={12} /> {site}
            </small>
            <br />
            {i === active ? detail : title}
          </button>
        ))}
      </div>
      <small>
        <Sparkles color="#5db4ff" size={14} /> Answer
      </small>
      <p>{answer}</p>
      <ul>
        <li>Dates · May 14–16 works for the entire team.</li>
        <li>Stay · Two apartments for €2,680 in total.</li>
        <li>Travel · Take the tram to the old town.</li>
      </ul>
      <button
        style={{
          background: 'transparent',
          color: 'inherit',
          border: 0,
          cursor: 'pointer',
        }}
        title="Copy answer"
        onClick={async () => {
          await navigator.clipboard.writeText(answer)
          set(true)
        }}
      >
        {done ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  )
}
