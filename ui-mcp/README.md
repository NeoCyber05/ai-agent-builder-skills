# Agent UI Library

A local React gallery and a read-only MCP server over stdio. Both use the same catalog. The seven skills in the parent project work independently.

## Agent Patterns website

Open `docs/index.html` and choose **Agent UI**, or run `python -m http.server 5193 --bind 127.0.0.1 --directory docs` from the repository root. Open [UI library](http://127.0.0.1:5193/#/ui) or [Chat Composer in split view](http://127.0.0.1:5193/#/ui/chat-composer?view=split). The copy button on a card copies its complete default JSX or TSX file. Select a card to try the component, inspect its source, or download the selected variant. Use the breadcrumbs to browse its section or category.

The website loads the static module in `docs/ui/` on demand. It shares the React previews and source loaders with the local gallery. It works without an MCP process and excludes private screenshots, registry tokens and local paths. The original Agent UI skill is still linked from the arrow on the home card.

After editing the examples or `Library.jsx`, run `npm run build:docs` from `ui-mcp` after the setup below. This regenerates the dedicated `docs/ui/` directory. Keep hand-written files outside that directory. With Python Playwright and Chromium installed, `python check-docs.py` tests navigation, source downloads and all demo variants against the static site.

## Run locally

Use Node.js 22.12+. From this directory run

```sh
npm ci
npm run sync
npm run dev
```

Open the loopback address Vite prints. Use Ctrl+K or ⌘K to search, click a card to open its details, and use **MCP setup** to copy the JSON configuration for this checkout. **Save** remembers bookmarks in this browser.

The first sync downloads [the agent documentation](https://www.affectui.com/llms-full.txt) and indexes it locally. It never executes snippets from the documentation. The original MIT files and their license are in [vendor/affectui](vendor/affectui), pinned to [24b2e1c](https://github.com/flohoeller/affectui/tree/24b2e1cf8104923642e807107576aba7c5ae4ce9). Run `npm run sync` to refresh the index. Update the vendored files, commit identifier in `sync.js` and test counts together when changing the upstream version.

## Use a design

**Reference** opens a local, static gallery screenshot. Click the picture for full size, **Copy image** to paste it into another app, or **Download PNG** to save a copy. **Preview** runs the local React component. Open **Code** to inspect it or use **Copy** on the card to copy the source, including the license for MIT files.

**Copy prompt** gives a coding agent instructions for the selected item. MCP clients with prompt support can invoke `implement_ui` with an `id` such as `agent-inbox`. The prompt asks the agent to read the existing implementation with `get_source` and adapt it to the project. It includes the gallery screenshot when available.

Reference PNGs are local to this checkout in `.cache/reference/<slug>.png`. They are excluded from Git and are not fetched by `sync`. On another machine you can supply your own reference images using the same names. Missing images fall back to the local component.

## Connect an agent

The MCP client starts `node` with the absolute path to `server.js`. The gallery can stay closed. For Codex, run this once from this directory in PowerShell after syncing.

```powershell
codex mcp add agent-ui -- node (Resolve-Path .\server.js).Path
```

| Tool | Example input | Returns |
| --- | --- | --- |
| `search_ui` | `{"query":"chat","localOnly":true,"limit":10}` | Ranked English matches, slugs and source availability. Supports section, tier and offset. `topic` filters by `chat`, `hitl`, `runs`, `multi`, `tools`, `context`, `cost` or `quality` (defined in [catalog.js](catalog.js)). |
| `get_ui` | `{"id":"chat-composer"}` | Upstream guidance, usage, props and link. |
| `get_preview` | `{"id":"agent-inbox"}` | PNG image content for a visual reference when `hasPreview` is true. |
| `get_source` | `{"id":"badge","style":"clean"}` | React code with the MIT notice. Use `classic` for the base style. |

## Coverage and rights

- **MIT** covers 73 items in 124 files, including 51 with two styles. Local previews use our own sample data. Retain the [MIT notice](https://github.com/flohoeller/affectui/blob/main/LICENSE) when reusing the code.
- **Original** covers 5 examples this repository adds: Tool Confirm (allow once, always allow, or decline with instructions), Input Request (a typed form in the shape of MCP elicitation), Browser Session (watch a computer-use agent, take over, approve a payment), Artifact Panel (chat beside a versioned preview and code) and Context Session (what fills a session's context window, its connectors and API rate limits). They are listed in [originals.js](originals.js), which also gives upstream screens plain names such as Inbox Board instead of Agent / Inbox Board, live in [examples](examples) and use the repository's MIT license. Run `npm run sync` after editing `originals.js`; it reuses the cached upstream documents.
- **Demo** covers all 225 Pro references with independent React implementations in [examples](examples). Each JSX file exports a standalone component. For example, `get_source` with `{"id":"task-board"}` returns the local task board immediately. Use React, lucide-react and, for Chat Composer, @iconify-json/logos. Map outlines use [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) public domain data.
- The examples approximate layouts and interactions using sample data. They have no live integrations. Agent Inbox supports an optional `onAction` callback and Chat Composer supports `onSend`. Upstream docs describe the original API, which can differ from the demos.
- **Pro** refers to the upstream tier. All original Pro source stays out of the web app, cache and repository. To read one licensed item privately, pass your personal `AFFECTUI_TOKEN` to the MCP process via the client's secret settings and explicitly call `get_source` with `{"id":"chat-composer","source":"upstream"}`. This requests the default registry file and returns it to the client. Do not share tokens or redistribute Pro source. See [license](https://www.affectui.com/license) and [terms](https://www.affectui.com/terms).
- Keep the gallery local. The build contains reference images, documentation, third-party logos and your local MCP server path. For a hosted connection directly to affectUI, see their [MCP guide](https://www.affectui.com/docs/ai).

Run `npm test` after syncing to check catalog coverage and tool calls with a real stdio client. Run `npm run build` to compile the gallery.
