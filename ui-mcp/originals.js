// Components this repository adds beyond the pinned upstream catalog.
// They ship under the repository's MIT license, so get_source returns them in full.
const repo =
  'https://github.com/Neocyber05/ai-agent-builder-skills/blob/main/ui-mcp/examples/'

export default [
  {
    id: 'tool-confirm',
    name: 'Tool Confirm',
    section: 'components',
    category: 'Agents',
    description:
      'A coding agent stops before it runs a command – the exact command and folder, numbered choices to allow once, always allow it or say no and tell it what to do instead, then a fold into one transcript line',
    when: [
      'A coding or computer-use agent is about to run a shell command, write a file or call a tool with side effects',
      'The person should be able to steer instead of only refusing – a "No" that carries instructions back to the agent',
      'Keyboard-first clients such as terminals, IDE panels and chat transcripts',
    ],
    whenNot: [
      'Business actions with a preview of what will be sent – use Approval Card',
      'Granting a scope for a period of time – use Permission Request',
      'Several pending calls to triage together – use Approval Gates or Review Center',
    ],
    usage: `<ToolConfirm
  tool="Bash"
  command="rm -rf .cache/build && npm test"
  cwd="~/shop-api"
  risk="Deletes files"
  onDecide={({ choice, note }) => call.resolve({ choice, note })}
/>
// choice: "once" | "always" | "deny". The server enforces the answer;
// the card only records it.`,
  },
  {
    id: 'input-request',
    name: 'Input Request',
    section: 'components',
    category: 'Agents',
    description:
      "An agent pauses to ask for details it can't guess – a short typed form with the reason, required fields checked in place, and Submit, Decline or Dismiss sent back as one answer",
    when: [
      'An agent needs structured facts it cannot infer – a date, a choice, an amount – before it can continue (MCP elicitation)',
      'The answer must match a schema, so free text in the chat would need another round trip',
      'People should see why each field is asked and who receives it',
    ],
    whenNot: [
      'One question with a few options – use Decision Card',
      'Passwords, API keys or payment details – send people to a trusted page instead of a form the agent rendered',
      'Long onboarding flows – use Stepper Form',
    ],
    usage: `<InputRequest
  agent="Travel agent"
  reason="To book the flight I need a few details that aren't in your profile."
  schema={{
    date: { type: "date", label: "Departure date", required: true },
    seat: { type: "enum", label: "Seat", options: ["Window", "Aisle", "No preference"] },
    budget: { type: "number", label: "Budget cap", min: 1 },
  }}
  onRespond={({ action, content }) => request.respond({ action, content })}
/>
// action: "accept" | "decline" | "cancel", as in MCP elicitation.`,
  },
  {
    id: 'browser-session',
    name: 'Browser Session',
    section: 'components',
    category: 'Agents',
    description:
      'Watch a computer-use agent work in a browser – its cursor moving to each target, the steps beside the page, Pause and Take over at any time, and a stop for your yes before it pays',
    when: [
      'A browser or computer-use agent acts on real websites for someone – shopping, booking, filling forms',
      'People need to see what the agent is about to click and take control without ending the run',
      'Some steps, such as payments or sending messages, must wait for an explicit yes',
    ],
    whenNot: [
      'Agents that only call APIs – use Tool Call Card or Agent Trail',
      'Replaying a finished session for review – use Trace Waterfall or Run Inspector',
      'Steps that can be undone cheaply – let the agent continue and offer undo',
    ],
    usage: `<BrowserSession
  url={session.url}
  frame={session.screenshot}
  cursor={session.cursor}
  steps={session.steps}
  onTakeOver={() => session.pause({ handTo: "user" })}
  onApprove={(step) => session.approve(step.id)}
/>`,
  },
  {
    id: 'artifact-panel',
    name: 'Artifact Panel',
    section: 'blocks',
    category: 'Agents',
    description:
      'Chat on the left, the thing the agent is making on the right – each request writes a new version, with preview and code tabs, a version switcher and copy, like artifacts and canvas',
    when: [
      'The agent produces something people iterate on – a component, a document, a chart, a page',
      'People compare versions or go back to an earlier one while the chat continues',
      'Both a live preview and the underlying source matter',
    ],
    whenNot: [
      'Short answers that fit in a message – use AI Answer',
      'Edits inside an existing document – use Inline Diff',
      'Several files changed across a repository – use Diff Timeline',
    ],
    usage: `<ArtifactPanel
  messages={thread.messages}
  artifact={thread.artifact}
  versions={thread.artifact.versions}
  onSelectVersion={(v) => thread.showVersion(v)}
  renderPreview={(v) => <Sandbox code={v.code} />}
/>`,
  },
  {
    id: 'context-session',
    name: 'Context Session',
    section: 'components',
    category: 'Agents',
    description:
      "What fills an agent session's context window – a stacked bar and a breakdown by system prompt, tools, memory, retrieved docs and messages, the MCP servers and memory files behind them, connector status and how close the API rate limits are",
    when: [
      'An agent calls a model API and people should see why a session is getting full or slow',
      'Deciding what to cut – tool schemas, memory files or retrieved chunks – before compaction kicks in',
      'Showing which connectors a session can reach and which still need sign-in',
    ],
    whenNot: [
      'Spend across many runs or models – use Model Usage or Cost Waterfall',
      'Planning a token budget before a run starts – use Token Budget',
      'Subscription plans and seat quotas – this shows API rate limits, not a plan',
    ],
    usage: `<ContextSession
  limit={200_000}
  parts={[
    { id: "system", label: "System prompt", tokens: 3100 },
    { id: "tools", label: "Tool definitions", tokens: 11800 },
    { id: "messages", label: "Messages", tokens: 24300 },
  ]}
  connectors={session.connectors}   // [{ name, state: "Connected" | "Needs auth" | "Connecting" }]
  rateLimits={response.rateLimits}  // from the API's rate-limit headers
  onRefresh={() => session.recount()}
/>`,
  },
].map((item) => ({ ...item, tier: 'Original', url: repo + item.id + '.jsx' }))

// Upstream-style markdown so get_ui and the gallery's usage notes read the same way.
export const doc = (i) =>
  `## ${i.name} (Original)

${i.description}

- Page: ${i.url}
- Section: ${i.section.charAt(0).toUpperCase() + i.section.slice(1)} · ${i.category}
- License: MIT, part of AI Agent Builder Skills

### When to use

${i.when.map((w) => '- ' + w).join('\n')}

### When not to use

${i.whenNot.map((w) => '- ' + w).join('\n')}

### Usage

\`\`\`tsx
${i.usage}
\`\`\`
`

// Upstream items left out of the catalog: too plain to need a reference.
export const removed = ['scroll-area', 'empty-state']

// Upstream screen names read like paths ("Agent / Inbox Board"). The gallery shows
// a plain name; ids, docs and search by id stay unchanged.
export const renames = {
  'agent-activity': 'Activity',
  agents: 'Agents',
  'agent-executions': 'Executions',
  'agent-guardrails': 'Guardrails',
  inbox: 'Inbox',
  'agent-inbox-board': 'Inbox Board',
  'agent-investigation': 'Investigation',
  'agent-memory': 'Memory',
  'agent-analytics': 'Model Analytics',
  'agent-orchestration': 'Orchestration',
  'agent-permissions': 'Permissions',
  'agent-releases': 'Releases',
  'agent-run-detail': 'Run Detail',
  'agent-schedules': 'Schedules',
  'agent-skills': 'Skills',
  'agent-step-inspector': 'Step Inspector',
  'agent-tasks': 'Tasks',
  'agent-thread': 'Thread',
  'agent-tool-calls': 'Tool Calls',
  'agent-usage': 'Usage',
  'agent-workload': 'Workload',
  'agent-handoffs': 'Handoffs',
  'ai-chat-agents': 'Agent Run Chat',
  'agent-chat': 'Agents Chat',
  'agent-chat-rail': 'Double Sidebar Chat',
  'ai-chat-connection': 'Fix Connection Chat',
  'assistant-overview': 'Assistant Overview',
  'agent-chat-progress': 'Progress Chat',
  'ai-chat-revenue': 'Revenue Analyst Chat',
  'agent-run': 'Run Chat',
  'ai-chat-spend': 'Spend Planner Chat',
  'assistant-home': 'Assistant Start',
  'ai-chat-workflow': 'Workflow Builder Chat',
  'prompt-explorer': 'Prompt Explorer',
  'brand-regions': 'Search Regions',
  folder: 'Folder Detail',
  files: 'Folders',
  'onboarding-brand': 'Brand Onboarding',
  'onboarding-ready': 'Ready Onboarding',
  'onboarding-tone': 'Tone Onboarding',
  'onboarding-website': 'Website Onboarding',
  'settings-subscription': 'Billing Settings',
  'settings-general': 'General Settings',
  'settings-models': 'Model Settings',
  'settings-notifications': 'Notification Settings',
  'settings-preferences': 'Preference Settings',
  'settings-privacy': 'Privacy Settings',
  'settings-profile': 'Profile Settings',
  'settings-security': 'Security Settings',
  'settings-members': 'Team Settings',
}
