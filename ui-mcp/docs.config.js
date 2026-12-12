import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import base from './vite.config.js'

// Only the example metadata, runnable modules and their raw source belong on
// the docs site. The local MCP configuration and reference captures stay local.
const items = JSON.parse(readFileSync('.cache/catalog.json', 'utf8')).map(
  ({ id, name, category, section, clean, tier, url, description }) => ({
    id,
    name,
    description: /[.!?]$/.test(description) ? description : description + '.',
    category,
    section,
    clean,
    tier,
    url,
  }),
)
const groups = new Map()
for (const [index, item] of items.entries()) {
  const path =
    item.tier === 'Free'
      ? '/vendor/affectui/' + item.section + '/' + item.id
      : '/examples/' + item.id
  groups.set(
    path + (item.tier === 'Free' ? '.tsx' : '.jsx'),
    Math.floor(index / 8),
  )
  if (item.clean) groups.set(path + '-clean.tsx', Math.floor(index / 8))
}
const notices = [
  'vendor/affectui',
  ...[
    'react',
    'react-dom',
    'scheduler',
    'highlight.js',
    'lucide-react',
    'systemjs',
  ].map((name) => 'node_modules/' + name),
]
  .map(
    (dir) =>
      dir.split('/').pop() + '\n\n' + readFileSync(dir + '/LICENSE', 'utf8'),
  )
  .join('\n\n')
export default defineConfig({
  base: './',
  plugins: [
    ...base.plugins,
    {
      // Document listeners see the shadow host, not the clicked menu item.
      // Adapt only the running preview. Raw downloads stay byte-for-byte intact.
      name: 'shadow-menu-events',
      enforce: 'pre',
      transform(code, id) {
        if (
          !/\/vendor\/affectui\/components\/(context|dropdown)-menu(-clean)?\.tsx$/.test(
            id,
          )
        )
          return
        return code
          .replaceAll(
            'document.activeElement',
            '(document.activeElement?.shadowRoot?.activeElement ?? document.activeElement)',
          )
          .replace('!inside(e.target)', '!inside(e.composedPath()[0])')
          .replace(
            '!anchor.current?.contains(e.target as Node)',
            '!e.composedPath().includes(anchor.current!)',
          )
      },
    },
    {
      name: 'docs-ui',
      resolveId(id) {
        if (id === 'virtual:library-items') return '\0library-items'
      },
      load(id) {
        if (id === '\0library-items')
          return 'export default ' + JSON.stringify(items)
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'loader.js',
          source: readFileSync(
            'node_modules/systemjs/dist/s.min.js',
            'utf8',
          ).split('//# sourceMappingURL')[0],
        })
        this.emitFile({
          type: 'asset',
          fileName: 'licenses.txt',
          source: notices,
        })
      },
    },
  ],
  esbuild: base.esbuild,
  build: {
    modulePreload: false,
    target: 'es2022',
    outDir: '../docs/ui',
    emptyOutDir: true,
    rollupOptions: {
      input: 'Library.jsx',
      preserveEntrySignatures: 'strict',
      onwarn: base.build.rollupOptions.onwarn,
      output: {
        format: 'system',
        entryFileNames: 'library.js',
        chunkFileNames: '[name].js',
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          const file = id.match(
            /(\/(?:examples|vendor\/affectui)\/[^?]+\.[jt]sx)(\?raw)?$/,
          )
          if (file && /\/agent-step-inspector\.jsx$/.test(file[1]))
            return file[2] ? 'source-step-inspector' : 'demo-step-inspector'
          if (file && groups.has(file[1]))
            return (file[2] ? 'source-' : 'demo-') + groups.get(file[1])
          if (id.includes('/node_modules/'))
            return id.includes('highlight.js') ? 'syntax' : 'runtime'
        },
      },
    },
  },
})
