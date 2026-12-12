import { createRequire } from 'node:module'
import { transformSync } from 'esbuild'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { search, fileOf, local, sections, topics } from './catalog.js'

const items = JSON.parse(readFileSync('.cache/catalog.json', 'utf8'))
test('official entries have unique slugs, docs and all MIT variants', () => {
  const docs = JSON.parse(readFileSync('.cache/docs.json', 'utf8'))
  assert.equal(new Set(items.map((i) => i.id)).size, items.length)
  assert.deepEqual(
    sections.map((section) => search(items, { section }).length),
    [186, 59, 17, 31, 11],
  )
  assert.equal(items.filter(local).length, 304)
  assert.equal(new Set(items.map((i) => i.name)).size, items.length)
  for (const id of Object.values(topics).flatMap((t) => t.ids))
    assert.ok(
      items.some((i) => i.id === id),
      'topic lists ' + id,
    )
  let files = 0
  for (const i of items) {
    assert.ok(docs[i.id].includes(i.url))
    if (i.tier === 'Free')
      for (const s of i.clean ? ['clean', 'classic'] : ['classic']) {
        const code = readFileSync('vendor/affectui/' + fileOf(i, s), 'utf8')
        assert.match(code, /export /)
        files++
      }
  }
  assert.equal(files, 128)
})
test('MCP stdio search, docs, licensed and local boundaries', async (t) => {
  const server = fileURLToPath(new URL('server.js', import.meta.url))
  const client = new Client({ name: 'test', version: '1.0.0' })
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [server],
      env: { AFFECTUI_TOKEN: '' },
    }),
  )
  t.after(() => client.close())
  for (const [id, method] of [
    ['badge', /Copy the MIT/],
    ['agent-tree', /existing independent React demo/],
  ]) {
    const { messages } = await client.getPrompt({
      name: 'implement_ui',
      arguments: { id },
    })
    assert.match(messages[0].content.text, method)
    assert.equal(
      messages[1]?.content.type,
      existsSync('.cache/reference/' + id + '.png') ? 'image' : undefined,
    )
  }
  assert.deepEqual((await client.listTools()).tools.map((t) => t.name).sort(), [
    'get_preview',
    'get_source',
    'get_ui',
    'search_ui',
  ])
  const call = (name, args) => client.callTool({ name, arguments: args })
  const read = async (name, args) => {
    const result = await call(name, args)
    assert.ok(!result.isError, result.content[0].text.slice(0, 100))
    return result.content[0].text
  }
  assert.equal(
    JSON.parse(await read('search_ui', { query: 'Chat-Composer' })).items[0].id,
    'chat-composer',
  )
  assert.equal(
    JSON.parse(await read('search_ui', { tier: 'Free', limit: 1 })).total,
    75,
  )
  assert.equal(
    JSON.parse(
      await read('search_ui', { section: 'screens', offset: 50, limit: 10 }),
    ).items.length,
    9,
  )
  assert.match(await read('get_ui', { id: 'task-board' }), /When to use/)
  assert.equal(
    (await call('get_preview', { id: '../server.js' })).isError,
    true,
  )
  assert.equal(
    JSON.parse(await read('search_ui', { localOnly: true })).total,
    304,
  )
  for (const item of items) {
    if (item.tier !== 'Free') {
      const text = await read('get_source', { id: item.id })
      assert.ok(
        text.endsWith(readFileSync('examples/' + item.id + '.jsx', 'utf8')),
        item.id,
      )
    }
    const file = '.cache/reference/' + item.id + '.png'
    const preview = await call('get_preview', { id: item.id })
    if (!existsSync(file)) {
      assert.equal(preview.isError, true)
      continue
    }
    const image = preview.content.find((c) => c.type === 'image')
    assert.equal(image.mimeType, 'image/png')
    assert.deepEqual(Buffer.from(image.data, 'base64'), readFileSync(file))
  }
  for (const style of ['clean', 'classic']) {
    const text = await read('get_source', { id: 'badge', style })
    assert.ok(text.includes('MIT License'))
    assert.ok(
      text.endsWith(
        readFileSync(
          'vendor/affectui/components/badge' +
            (style === 'clean' ? '-clean' : '') +
            '.tsx',
          'utf8',
        ),
      ),
    )
  }
  assert.match(
    await read('get_source', { id: 'chat-composer' }),
    /Independent example/,
  )
  const hitl = JSON.parse(
    await read('search_ui', { query: 'human in the loop', limit: 50 }),
  )
  assert.equal(hitl.total, topics.hitl.ids.length)
  assert.equal(
    JSON.parse(await read('search_ui', { topic: 'cost', limit: 50 })).total,
    topics.cost.ids.length,
  )
  assert.match(await read('get_ui', { id: 'tool-confirm' }), /When not to use/)
  assert.match(
    await read('get_source', { id: 'input-request' }),
    /Agent UI original, MIT/,
  )
  for (const args of [
    { id: 'tool-confirm', source: 'upstream' },
    { id: 'chat-composer', source: 'upstream' },
    { id: '../server.js' },
    { id: 'missing-demo' },
  ]) {
    assert.equal((await call('get_source', args)).isError, true)
  }
})

test('each independent example can be copied and rendered in isolation', () => {
  const require = createRequire(import.meta.url)
  const demos = items.filter((i) => i.tier !== 'Free')
  assert.equal(demos.length, 229)
  const sources = new Set()
  for (const { id } of demos) {
    const path = 'examples/' + id + '.jsx'
    const src = readFileSync(path, 'utf8')
    sources.add(src)
    const { code } = transformSync(src, {
      sourcefile: path,
      loader: 'jsx',
      jsx: 'automatic',
      format: 'cjs',
    })
    const mod = { exports: {} }
    const resolve = (name) => {
      assert.ok(
        [
          'react',
          'react/jsx-runtime',
          'lucide-react',
          '@iconify-json/logos/icons.json',
        ].includes(name),
        id + ' imports ' + name,
      )
      return require(name)
    }
    new Function('require', 'module', 'exports', code)(
      resolve,
      mod,
      mod.exports,
    )
    const html = renderToStaticMarkup(createElement(mod.exports.default))
    assert.match(
      html.replace(/<style[^>]*>[\s\S]*?<\/style>/g, ''),
      /<(button|input|textarea|article|section|div|svg|span|img|p)[ >]/,
      id,
    )
  }
  assert.equal(sources.size, demos.length)
})
