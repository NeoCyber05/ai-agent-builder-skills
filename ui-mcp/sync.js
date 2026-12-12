import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import originals, {
  doc as originalDoc,
  renames,
  removed,
} from './originals.js'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const commit = '24b2e1cf8104923642e807107576aba7c5ae4ce9'
// Editing originals.js changes the stamp, so --ensure rebuilds from the cached upstream.
const stamp =
  '.cache/' +
  commit +
  '-' +
  createHash('sha1')
    .update(readFileSync('originals.js'))
    .digest('hex')
    .slice(0, 8)
const ensure = process.argv.includes('--ensure')
if (
  ensure &&
  existsSync('.cache/catalog.json') &&
  existsSync('.cache/usage.json') &&
  existsSync('.cache/docs.json') &&
  existsSync(stamp)
)
  process.exit(0)

// Use the public agent document as data only. Executable TSX comes from pinned MIT files.
const url = 'https://www.affectui.com/llms-full.txt'
async function fetchDocs() {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) })
    if (!res.ok) throw Error('Documentation HTTP ' + res.status)
    return await res.text()
  } catch (error) {
    if (error.cause?.code !== 'UND_ERR_CONNECT_TIMEOUT') throw error
    return execFileSync('curl', ['-fsSL', '--max-time', '45', url], {
      encoding: 'utf8',
      maxBuffer: 8 * 1024 * 1024,
    })
  }
}
let items, docs
if (ensure && existsSync('.cache/upstream.json'))
  ({ items, docs } = JSON.parse(readFileSync('.cache/upstream.json', 'utf8')))
else ({ items, docs } = await upstream())
async function upstream() {
  const doc = (await fetchDocs()).replaceAll('\r', '')
  const items = [],
    docs = {}
  const featured = [
    'ai-answer',
    'chat-composer',
    'thinking-state',
    'writing-assistant',
    'thinking-loader',
    'badge',
  ]
  for (const entry of doc.split('\n---\n')) {
    const header = entry
      .trim()
      .match(
        /^## (.+) \((Free|Pro)\)\n\n(.+)\n\n- Page: (https:\/\/www\.affectui\.com\/(components|screens|blocks|illustrations|motion)\/([\w-]+))\n- Section: [^\n]+? · (.+)/,
      )
    if (!header) continue
    const [, name, tier, description, url, section, id, category] = header
    if (Object.hasOwn(docs, id)) throw Error('Duplicate ' + id)
    docs[id] = entry.trim()
    items.push({ id, name, tier, description, url, section, category })
  }
  const total = Number(doc.match(/(\d+) components, screens/)?.[1])
  if (!total || items.length !== total)
    throw Error(
      'Expected ' +
        total +
        ' items, got ' +
        items.length +
        '. Check document format.',
    )
  const rank = (i) =>
    featured.includes(i.id) ? featured.indexOf(i.id) : i.tier === 'Free' ? 6 : 7
  items.sort((a, b) => rank(a) - rank(b))
  mkdirSync('.cache', { recursive: true })
  writeFileSync('.cache/upstream.json', JSON.stringify({ items, docs }))
  return { items, docs }
}
items = items.filter((i) => !removed.includes(i.id))
for (const id of removed) delete docs[id]
mkdirSync('.cache', { recursive: true })
let count = 0
for (const item of items.filter((i) => i.tier === 'Free')) {
  const base = 'vendor/affectui/' + item.section + '/' + item.id
  if (!existsSync(base + '.tsx'))
    throw Error(
      'Missing vendored MIT file ' +
        base +
        '.tsx. Review the pinned release before updating.',
    )
  item.clean = existsSync(base + '-clean.tsx')
  count += item.clean ? 2 : 1
}
for (const item of items.filter((i) => i.tier === 'Pro')) {
  if (!existsSync('examples/' + item.id + '.jsx'))
    throw Error(
      'Missing React example for ' +
        item.id +
        '. Add it before updating the local catalog.',
    )
}
// Originals follow the six featured items so new additions are seen first.
let at = 6
for (const item of originals) {
  if (Object.hasOwn(docs, item.id)) throw Error('Duplicate ' + item.id)
  if (!existsSync('examples/' + item.id + '.jsx'))
    throw Error('Missing React example for original ' + item.id)
  const { when, whenNot, usage, ...entry } = item
  items.splice(at++, 0, entry)
  docs[item.id] = originalDoc(item).trim()
}
for (const [id, name] of Object.entries(renames)) {
  const item = items.find((i) => i.id === id)
  if (!item) throw Error('Rename for unknown item ' + id)
  item.name = name
}
const examples = {}
for (const [id, entry] of Object.entries(docs)) {
  examples[id] = {
    code: entry.match(/`{3}tsx\n([\s\S]+?)\n`{3}/)?.[1] || entry,
  }
  for (const heading of ['When to use', 'When not to use']) {
    examples[id][heading] =
      entry
        .split('### ' + heading + '\n')[1]
        ?.split('###')[0]
        .split('\n')
        .filter((x) => x.startsWith('- '))
        .map((x) => x.slice(2)) || []
  }
}
writeFileSync('.cache/usage.json', JSON.stringify(examples))
writeFileSync('.cache/docs.json', JSON.stringify(docs))
writeFileSync('.cache/catalog.json', JSON.stringify(items))
writeFileSync(stamp, '')
console.log(items.length + ' items, ' + count + ' MIT files')
