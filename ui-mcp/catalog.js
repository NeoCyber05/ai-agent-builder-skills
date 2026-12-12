export const sections = [
  'components',
  'screens',
  'blocks',
  'illustrations',
  'motion',
]
export const local = (item) => ['Free', 'Pro', 'Original'].includes(item.tier)
// Topics cut across sections so people can browse by the problem they are solving.
// An item may sit in several topics. Order inside a topic is its reading order.
export const topics = {
  chat: {
    en: 'Chat & answers',
    vi: 'Chat & câu trả lời',
    words: 'chat conversation answer stream assistant hội thoại trả lời',
    ids: [
      'chat-composer',
      'ai-answer',
      'response-stream',
      'thinking-state',
      'reasoning-summary',
      'cited-answer',
      'message-actions',
      'run-controls',
      'model-picker',
      'writing-assistant',
      'thinking-loader',
      'voice-session',
      'prompt-history',
      'prompt-library',
      'artifact-panel',
      'agent-thread',
      'agent-chat',
      'ai-chat-agents',
      'agent-chat-rail',
      'agent-chat-progress',
      'ai-chat-connection',
      'assistant-home',
      'assistant-overview',
      'agent-run',
      'ai-chat-revenue',
      'ai-chat-spend',
      'ai-chat-workflow',
      'revenue-chat',
    ],
  },
  hitl: {
    en: 'Human-in-the-loop',
    vi: 'Human-in-the-loop',
    words:
      'human in the loop hitl approve approval confirm consent ask question answer phê duyệt xác nhận hỏi đáp câu hỏi',
    ids: [
      'tool-confirm',
      'input-request',
      'approval-card',
      'permission-request',
      'decision-card',
      'approval-gates',
      'review-center',
      'agent-plan',
      'agent-steering',
      'browser-session',
      'decision-inbox',
      'inbox',
      'agent-inbox',
      'autonomy-dial',
      'blocked-on-you',
      'agent-permissions',
      'extraction-review',
      'inline-diff',
    ],
  },
  runs: {
    en: 'Runs & tracing',
    vi: 'Lượt chạy & trace',
    words: 'run trace tracing timeline observability log theo dõi',
    ids: [
      'agent-trail',
      'tool-call-card',
      'agent-activity-log',
      'trace-waterfall',
      'agent-flame-graph',
      'agent-tree',
      'agent-lanes',
      'agent-timing',
      'critical-path',
      'agent-sequence',
      'agent-loop',
      'agent-monitor',
      'running-now',
      'run-window',
      'run-transit',
      'plan-vs-actual',
      'agent-checkpoints',
      'rewind-branches',
      'agent-branches',
      'root-cause-tree',
      'agent-recap',
      'away-summary',
      'deep-research-progress',
      'scheduled-runs',
      'browser-session',
      'agent-activity',
      'agent-executions',
      'agent-run-detail',
      'agent-step-inspector',
      'agent-investigation',
      'agent-schedules',
      'agent-tasks',
      'mission-control',
      'mission-timeline',
      'run-inspector',
    ],
  },
  multi: {
    en: 'Multi-agent',
    vi: 'Multi-agent',
    words:
      'multi agent team orchestration handoff delegate nhiều agent điều phối',
    ids: [
      'agent-graph',
      'agent-crew',
      'agent-handoff',
      'handoff-swimlanes',
      'handoff-relay',
      'fan-out-grid',
      'parallel-attempts',
      'agent-consensus',
      'agent-router',
      'agent-board',
      'agent-fleet',
      'agent-org-chart',
      'agent-metro-map',
      'agent-mailroom',
      'agent-queue',
      'agent-overlap-map',
      'conflict-radar',
      'collaboration-stream',
      'agent-cursors',
      'delegate-board',
      'agent-state-machine',
      'petri-net',
      'case-model',
      'agent-finder',
      'agent-orchestration',
      'agent-handoffs',
      'agents',
      'agent-workload',
      'live-session',
      'agent-overview',
      'agent-gallery',
    ],
  },
  tools: {
    en: 'Tools & integrations',
    vi: 'Công cụ & tích hợp',
    words: 'tool tools integration mcp connector công cụ tích hợp',
    ids: [
      'tool-confirm',
      'tool-call-card',
      'tool-activity',
      'tool-calls-network',
      'tool-access-map',
      'agent-workbench',
      'browser-session',
      'fallback-chain',
      'flow-builder',
      'integration-picker',
      'integration-settings',
      'agent-tool-calls',
      'agent-skills',
      'integrations',
      'app-directory',
      'workflow-builder',
    ],
  },
  context: {
    en: 'Memory & context',
    vi: 'Bộ nhớ & ngữ cảnh',
    words: 'memory context window retrieval rag knowledge bộ nhớ ngữ cảnh',
    ids: [
      'context-window',
      'context-session',
      'context-compaction',
      'context-map',
      'memory-panel',
      'memory-graph',
      'feedback-memory',
      'token-flow',
      'belief-trail',
      'rerank-list',
      'source-map',
      'repo-map',
      'cited-answer',
      'agent-memory',
    ],
  },
  cost: {
    en: 'Models & cost',
    vi: 'Model & chi phí',
    words: 'model cost token usage budget billing latency chi phí',
    ids: [
      'model-picker',
      'model-router',
      'model-usage',
      'token-budget',
      'token-forecast',
      'cost-waterfall',
      'usage-meter',
      'metering-chart',
      'latency-range',
      'rate-limit-planner',
      'agent-time-split',
      'agent-ledger',
      'agent-analytics',
      'agent-usage',
      'settings-models',
      'ai-chat-spend',
      'invoice-credit',
    ],
  },
  quality: {
    en: 'Evals & safety',
    vi: 'Đánh giá & an toàn',
    words:
      'eval evaluation judge guardrail safety security review đánh giá an toàn',
    ids: [
      'judge-bracket',
      'self-review-loop',
      'agent-findings',
      'agent-issue-stack',
      'guardrail-funnel',
      'threat-model',
      'experiment-card',
      'decision-table',
      'decision-tree',
      'decision-loop',
      'decision-pipeline',
      'commit-trail',
      'diff-timeline',
      'agent-guardrails',
      'agent-releases',
      'evals',
    ],
  },
}
export const topicOf = (id) =>
  Object.keys(topics).filter((k) => topics[k].ids.includes(id))

export const fileOf = (item, style = 'clean') =>
  item.section +
  '/' +
  item.id +
  (style === 'clean' && item.clean ? '-clean' : '') +
  '.tsx'

export function implementationPrompt(item, style, image) {
  const intro =
    'Implement ' +
    item.name +
    ' in the current project. Use agent-ui MCP with id "' +
    item.id +
    '". Read get_ui for usage and interaction requirements. '
  const visual =
    image === 'attached'
      ? 'Use the attached gallery screenshot as the visual reference. '
      : image
        ? 'Call get_preview to inspect the gallery screenshot. '
        : ''
  const method =
    item.tier === 'Free'
      ? 'Call get_source with style "' +
        (item.clean ? style : 'classic') +
        '". Copy the MIT component including its license. Keep its styles and behavior and adapt the props to project data. '
      : 'Call get_source with source="local" for the existing independent React demo. Adapt its mock data and controls to the project. Compare with the reference. Never substitute an image for the UI. '
  return (
    intro +
    visual +
    method +
    'Match the layout, type, colors and spacing. Test keyboard interaction and compare desktop and mobile renders. Report any inferred behavior or missing integrations.'
  )
}

export function search(
  items,
  { query = '', section, tier, topic, localOnly = false } = {},
) {
  const q = query.toLowerCase().trim().replaceAll('-', ' ')
  const words = q.split(/\s+/)
  return items
    .filter((i) => {
      if (
        (section && i.section !== section) ||
        (tier && i.tier !== tier) ||
        (localOnly && !local(i)) ||
        (topic && !topics[topic]?.ids.includes(i.id))
      )
        return false
      const text = [
        i.name,
        i.category,
        i.section,
        i.description,
        i.id.replaceAll('-', ' '),
        ...topicOf(i.id).map((k) => topics[k].words),
      ]
        .join(' ')
        .toLowerCase()
      return words.every((w) => text.includes(w))
    })
    .sort((a, b) => score(b) - score(a))
  function score(i) {
    const name = i.name.toLowerCase()
    return name === q ? 3 : name.startsWith(q) ? 2 : name.includes(q) ? 1 : 0
  }
}
