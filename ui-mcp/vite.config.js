import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
const logos = createRequire(import.meta.url)('@iconify-json/logos/icons.json')
const selected = [
  'google-gmail-2020',
  'slack-icon',
  'clickup-icon',
  'claude-icon',
  'openai-icon',
  'cursor-icon',
  'v0',
  'datadog',
  'sentry-icon',
  'github-icon',
]
const subset = {
  width: logos.width,
  height: logos.height,
  icons: Object.fromEntries(selected.map((k) => [k, logos.icons[k]])),
}
export default defineConfig({
  server: { watch: { ignored: ['**/.taste-skill/**'] } },
  define: {
    __SERVER_PATH__: JSON.stringify(
      fileURLToPath(new URL('./server.js', import.meta.url)),
    ),
  },
  plugins: [
    {
      // The upstream CSS disables animations, but its JS scrolls smoothly.
      name: 'thread-reduced-motion',
      enforce: 'pre',
      transform(code, id) {
        if (
          !/\/vendor\/affectui\/components\/comment-thread(-clean)?\.tsx$/.test(
            id,
          )
        )
          return
        return code.replace(
          'behavior: "smooth"',
          'behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"',
        )
      },
    },
    {
      name: 'selected-logos',
      enforce: 'pre',
      resolveId(id) {
        if (id === '@iconify-json/logos/icons.json') return '\0logos'
      },
      load(id) {
        if (id === '\0logos') return 'export default ' + JSON.stringify(subset)
      },
    },
  ],
  esbuild: { jsx: 'automatic' },
  build: {
    target: 'es2022',
    rollupOptions: {
      onwarn(warning, warn) {
        // Client-only gallery. Keep the directive intact in the raw JSX exports.
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          warning.message.includes('use client')
        )
          return
        warn(warning)
      },
      output: {
        manualChunks(id) {
          if (id.endsWith('/.cache/usage.json')) return 'usage'
        },
      },
    },
  },
})
