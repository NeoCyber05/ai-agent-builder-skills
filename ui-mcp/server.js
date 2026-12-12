import { existsSync, readFileSync } from 'node:fs'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import {
  fileOf,
  search,
  sections,
  topics,
  implementationPrompt,
} from './catalog.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const items = JSON.parse(read('.cache/catalog.json'))
const docs = JSON.parse(read('.cache/docs.json'))
const server = new McpServer({ name: 'agent-ui', version: '1.0.0' })
const id = z.string().describe('Catalog slug such as badge or chat-composer')
const reference = (item) =>
  new URL('.cache/reference/' + item.id + '.png', import.meta.url)
function imageContent(item) {
  return {
    type: 'image',
    mimeType: 'image/png',
    data: readFileSync(reference(item)).toString('base64'),
  }
}

server.registerPrompt(
  'implement_ui',
  {
    title: 'Implement a catalog item',
    description:
      'Adapt an existing React component using an optional reference image.',
    argsSchema: { id },
  },
  ({ id }) => {
    const item = items.find((i) => i.id === id)
    if (!item) throw Error('Unknown catalog slug. Use search_ui first.')
    const attached = existsSync(reference(item))
    const messages = [
      {
        role: 'user',
        content: {
          type: 'text',
          text: implementationPrompt(
            item,
            'clean',
            attached ? 'attached' : false,
          ),
        },
      },
    ]
    if (attached) messages.push({ role: 'user', content: imageContent(item) })
    return { description: item.name, messages }
  },
)
function result(value, isError = false) {
  return {
    isError,
    content: [
      {
        type: 'text',
        text: typeof value === 'string' ? value : JSON.stringify(value),
      },
    ],
  }
}
function metadata(item) {
  return {
    ...item,
    hasPreview: existsSync(reference(item)),
    sources: { Free: ['mit'], Pro: ['local-demo', 'pro'], Original: ['mit'] }[
      item.tier
    ],
    styles: item.clean ? ['clean', 'classic'] : undefined,
  }
}
function register(name, description, inputSchema, run) {
  server.registerTool(
    name,
    { description, inputSchema, annotations: { readOnlyHint: true } },
    async (args) => {
      const item = items.find((i) => i.id === args.id)
      if (args.id !== undefined && !item)
        return result('Unknown item. Use search_ui.', true)
      return run(args, item)
    },
  )
}

register(
  'search_ui',
  'Find UI patterns by English keywords, section, topic or license. Topics: chat, hitl (approvals, questions, permissions), runs, multi, tools, context, cost, quality. localOnly includes MIT items and original demos.',
  {
    query: z.string().optional(),
    section: z.enum(sections).optional(),
    topic: z.enum(Object.keys(topics)).optional(),
    tier: z.enum(['Free', 'Pro', 'Original']).optional(),
    localOnly: z.boolean().optional(),
    offset: z.number().int().min(0).default(0),
    limit: z.number().int().min(1).max(50).default(10),
  },
  (args) => {
    const rows = search(items, args)
    return result({
      total: rows.length,
      items: rows.slice(args.offset, args.offset + args.limit).map(metadata),
    })
  },
)
register(
  'get_ui',
  'Read the official usage, props, accessibility and design notes. These describe upstream, not independent demos.',
  { id },
  (_, item) => result({ ...metadata(item), documentation: docs[item.id] }),
)
register(
  'get_preview',
  'View the original gallery screenshot for a UI pattern. Use get_source to read the matching local React implementation.',
  { id },
  (_, item) => {
    if (!existsSync(reference(item)))
      return result('No local preview image. Open ' + item.url, true)
    return {
      content: [
        {
          type: 'text',
          text:
            item.name +
            ' · affectUI ' +
            item.tier +
            ' · ' +
            item.url +
            '\nDark gallery image for visual reference. Motion and interactions are not shown.',
        },
        imageContent(item),
      ],
    }
  },
)
register(
  'get_source',
  'Read local React source. Pro defaults to an independent example. To request licensed upstream code explicitly set source=upstream (private use only, needs AFFECTUI_TOKEN).',
  {
    id,
    style: z.enum(['clean', 'classic']).default('clean'),
    source: z.enum(['local', 'upstream']).default('local'),
  },
  async ({ source, style }, item) => {
    if (item.tier === 'Free')
      return result(
        '/* ' +
          read('vendor/affectui/LICENSE') +
          ' */\n' +
          read('vendor/affectui/' + fileOf(item, style)),
      )
    if (item.tier === 'Original')
      return source === 'local'
        ? result(
            '// Agent UI original, MIT. See imports for dependencies.\n' +
              read('examples/' + item.id + '.jsx'),
          )
        : result('Originals have no upstream source. Use source=local.', true)
    if (source === 'local')
      return result(
        '// Independent example. See imports for dependencies.\n' +
          read('examples/' + item.id + '.jsx'),
      )
    if (!process.env.AFFECTUI_TOKEN)
      return result(
        'Licensed source requires AFFECTUI_TOKEN. ' + item.url,
        true,
      )
    try {
      const res = await fetch(
        'https://www.affectui.com/r/' + item.id + '.json',
        {
          headers: { Authorization: 'Bearer ' + process.env.AFFECTUI_TOKEN },
          redirect: 'error',
          signal: AbortSignal.timeout(15000),
        },
      )
      if (!res.ok) return result('Registry HTTP ' + res.status, true)
      const code = (await res.json()).files?.[0]?.content
      if (typeof code === 'string' && code.trim()) return result(code)
    } catch {}
    return result('Registry request failed or returned no source.', true)
  },
)
await server.connect(new StdioServerTransport())
