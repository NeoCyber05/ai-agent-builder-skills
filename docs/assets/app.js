(() => {
  'use strict';
  const REPO = 'https://github.com/Neocyber05/ai-agent-builder-skills';
  const CARDS = window.CARDS, EX = window.EXPLAIN, ART = window.ART;
  const bySlug = Object.fromEntries(CARDS.map(c => [c.slug, c]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- i18n ---------- */
  const I = {
    vi: {
      ui: 'Thư viện UI', uiSearch: 'Tìm mẫu UI…',
      skip: 'Bỏ qua tới nội dung', menu: 'Mục lục',
      topics: 'Chủ đề', catTitle: 'Danh mục', mapTitle: 'Sơ đồ hệ thống', designs: 'Các kiểu kiến trúc',
      mapL: { prompt: 'Prompt', harness: 'Harness', tools: 'Công cụ', context: 'Bộ nhớ', safety: 'Bảo mật', runtime: 'Vận hành', rag: 'RAG', arch: 'Kiến trúc', eval: 'Đánh giá', anti: 'Anti-patterns' },
      viewDetail: 'Xem chi tiết', expandAll: 'Mở tất cả', collapseAll: 'Thu gọn', focusHint: 'Thành phần sơ đồ',
      sPatterns: 'pattern', sAnti: 'anti-pattern', sGuides: 'hướng dẫn',
      lg: ['LLM', 'Code', 'Dữ liệu', 'Đầu vào', 'Rủi ro'],
      searchPh: 'Tìm pattern…', library: 'Thư viện', openMap: 'Mở sơ đồ', sSkills: 'skill',
      heroTitle: 'Xây AI agent theo pattern đã kiểm chứng',
      heroLede: 'Bảy skill cho coding agent cùng thư viện 300+ mẫu UI có MCP server. Cài một lệnh, dùng ngay trong Claude Code, Codex hoặc Gemini CLI.',
      ctaInstall: 'Cài đặt', ctaCatalog: 'Xem danh mục',
      install: 'Cài đặt', shell: 'Hệ điều hành',
      skillsTitle: 'Skills pattern', skillsDesc: 'Bảy skill về kiến trúc, RAG, prompt, harness, UI, audit và đánh giá. Agent tự nạp skill khi cần.',
      mcpTitle: 'Agent UI MCP', mcpDesc: 'Server MCP chỉ đọc, cho agent tìm và lấy mã React của 300+ mẫu UI.',
      step1: 'Tải về và build', step1Note: 'Cần Node.js 22.12+. Lệnh sync tải tài liệu một lần rồi lưu cục bộ.',
      step2: 'Thêm vào client', step2Note: 'Chạy trong thư mục ui-mcp để lấy đúng đường dẫn tuyệt đối.',
      promptTab: 'Prompt cho agent',
      notes: {
        npx: 'Thêm <code>--skill agent-harness-engineering</code> để chỉ cài một skill. Bỏ <code>-g</code> để cài vào dự án hiện tại.',
        claude: 'Claude Code đọc skill ở <code>~/.claude/skills</code> (mọi dự án) hoặc <code>.claude/skills</code> (một dự án).',
        codex: 'Codex đọc skill ở <code>$CODEX_HOME/skills</code>, mặc định <code>~/.codex/skills</code>.',
        prompt: 'Dán vào agent bất kỳ có quyền chạy lệnh. Agent tự tìm thư mục skill của máy bạn.',
        mclaude: '<code>--scope user</code> bật server cho mọi dự án. Kiểm tra bằng <code>claude mcp list</code>.',
        mcodex: 'Kiểm tra bằng <code>codex mcp list</code>.',
        mjson: 'Dùng cho Cursor (<code>.cursor/mcp.json</code>), Claude Desktop, VS Code và client khác. Thay bằng đường dẫn tuyệt đối tới <code>server.js</code>.'
      },
      copyCmd: 'Sao chép', copiedCmd: 'Đã chép',
      tipTitle: 'Chỉ cần vài component?',
      tipBody: 'Không cần cài MCP. Mở <a href="#/ui">Thư viện UI</a>, chọn mẫu rồi bấm <b>Sao chép prompt</b>: prompt đã kèm mã nguồn, dán thẳng cho coding agent. MCP hợp khi agent cần tự tìm và lấy nhiều mẫu.',
      skillsHead: 'Bộ skill',
      all: 'Tất cả', kPattern: 'Pattern', kAnti: 'Anti-pattern', kGuide: 'Hướng dẫn', skill: 'Skill', kind: 'Loại',
      results: n => `${n} kết quả`, empty: 'Không tìm thấy kết quả.',
      home: 'Trang chủ', overviewNav: 'Tổng quan', gist: 'Tóm tắt', analogy: 'Ví dụ', apply: 'Cách triển khai',
      useAvoid: 'Điều kiện sử dụng', use: 'Dùng khi', avoid: 'Tránh khi', symptoms: 'Dấu hiệu nhận biết',
      split: 'Chia trách nhiệm', llmProp: 'LLM đề xuất', codeEnf: 'Code kiểm soát',
      deep: 'Nội dung đầy đủ', overview: 'Tổng quan', loading: 'Đang tải nội dung…',
      loadFail: 'Không tải được nội dung card. Nếu bạn mở file trực tiếp, hãy chạy một web server (ví dụ <code>python -m http.server</code> trong thư mục <code>docs</code>).',
      onPage: 'Trên trang này', related: 'Liên quan', pairs: 'Đi cùng', requires: 'Cần có', conflicts: 'Xung đột',
      fixes: 'Cách sửa', fixedBy: 'Sửa anti-pattern', source: 'File nguồn', prev: 'Trước', next: 'Tiếp',
      pause: 'Tạm dừng', play: 'Chạy', replay: 'Phát lại', notFound: 'Không tìm thấy pattern này.',
      sev: 'mức độ', aka: 'Tên khác',
      copy: 'Sao chép prompt', copied: 'Đã sao chép', copyFail: 'Không sao chép được',
      prompt: {
        pattern: s => `Dưới đây là pattern \`${s}\` trong bộ AI Agent Builder Skills. Đọc kỹ, đối chiếu với dự án của tôi, chỉ ra chỗ nên áp dụng và đề xuất thay đổi cụ thể.`,
        anti: s => `Dưới đây là anti-pattern \`${s}\` trong bộ AI Agent Builder Skills. Kiểm tra dự án của tôi có mắc lỗi này không, chỉ ra vị trí cụ thể và cách sửa.`,
        guide: s => `Dưới đây là hướng dẫn \`${s}\` trong bộ AI Agent Builder Skills. Áp dụng nó vào dự án của tôi và đề xuất thay đổi cụ thể.`
      },
      kLabel: { pattern: 'Pattern', anti: 'Anti-pattern', guide: 'Hướng dẫn' }
    },
    en: {
      ui: 'UI library', uiSearch: 'Search UI examples…',
      skip: 'Skip to content', menu: 'Contents',
      topics: 'Topics', catTitle: 'Catalog', mapTitle: 'System map', designs: 'Architecture types',
      mapL: { prompt: 'Prompt', harness: 'Harness', tools: 'Tools', context: 'Memory', safety: 'Security', runtime: 'Runtime', rag: 'RAG', arch: 'Architecture', eval: 'Evaluation', anti: 'Anti-patterns' },
      viewDetail: 'View details', expandAll: 'Expand all', collapseAll: 'Collapse all', focusHint: 'Diagram elements',
      sPatterns: 'patterns', sAnti: 'anti-patterns', sGuides: 'guides',
      lg: ['LLM', 'Code', 'Data', 'Input', 'Risk'],
      searchPh: 'Search patterns…', library: 'Library', openMap: 'Open map', sSkills: 'skills',
      heroTitle: 'Build AI agents on proven patterns',
      heroLede: 'Seven skills for coding agents and a library of 300+ UI examples with an MCP server. One command to install, ready in Claude Code, Codex or Gemini CLI.',
      ctaInstall: 'Install', ctaCatalog: 'Browse catalog',
      install: 'Install', shell: 'Operating system',
      skillsTitle: 'Pattern skills', skillsDesc: 'Seven skills covering architecture, RAG, prompts, harness, UI, audits and evals. Agents load a skill when the task needs it.',
      mcpTitle: 'Agent UI MCP', mcpDesc: 'A read-only MCP server that lets agents search 300+ UI examples and fetch their React source.',
      step1: 'Download and build', step1Note: 'Needs Node.js 22.12+. Sync downloads the docs once and keeps them local.',
      step2: 'Add it to your client', step2Note: 'Run inside the ui-mcp folder so the absolute path is right.',
      promptTab: 'Agent prompt',
      notes: {
        npx: 'Add <code>--skill agent-harness-engineering</code> to install one skill. Drop <code>-g</code> to install into the current project.',
        claude: 'Claude Code reads skills from <code>~/.claude/skills</code> (all projects) or <code>.claude/skills</code> (one project).',
        codex: 'Codex reads skills from <code>$CODEX_HOME/skills</code>, by default <code>~/.codex/skills</code>.',
        prompt: 'Paste into any agent that can run commands. It finds the skill folder on your machine.',
        mclaude: '<code>--scope user</code> enables the server in every project. Check it with <code>claude mcp list</code>.',
        mcodex: 'Check it with <code>codex mcp list</code>.',
        mjson: 'For Cursor (<code>.cursor/mcp.json</code>), Claude Desktop, VS Code and other clients. Replace the path with the absolute path to <code>server.js</code>.'
      },
      copyCmd: 'Copy', copiedCmd: 'Copied',
      tipTitle: 'Only need a few components?',
      tipBody: 'Skip the MCP. Open the <a href="#/ui">UI library</a>, pick an example and press <b>Copy prompt</b>: the prompt already carries the source, so paste it straight into your coding agent. The MCP pays off when the agent should search and fetch many examples itself.',
      skillsHead: 'Skills',
      all: 'All', kPattern: 'Pattern', kAnti: 'Anti-pattern', kGuide: 'Guide', skill: 'Skill', kind: 'Type',
      results: n => `${n} result${n === 1 ? '' : 's'}`, empty: 'No results found.',
      home: 'Home', overviewNav: 'Overview', gist: 'The gist', analogy: 'Everyday analogy', apply: 'How to apply it',
      useAvoid: 'When to use it, when to avoid it', use: 'Use when', avoid: 'Avoid when', symptoms: 'Symptoms',
      split: 'Responsibility split', llmProp: 'LLM proposes', codeEnf: 'Code enforces',
      deep: 'Full card', overview: 'Overview', loading: 'Loading the card…',
      loadFail: 'Could not load the card. If you opened the file directly, run a web server (for example <code>python -m http.server</code> inside <code>docs</code>).',
      onPage: 'On this page', related: 'Related', pairs: 'Pairs with', requires: 'Requires', conflicts: 'Conflicts with',
      fixes: 'Fix with', fixedBy: 'Fixes anti-pattern', source: 'Source file', prev: 'Previous', next: 'Next',
      pause: 'Pause', play: 'Play', replay: 'Replay', notFound: 'Pattern not found.',
      sev: 'severity', aka: 'Also known as',
      copy: 'Copy prompt', copied: 'Copied', copyFail: 'Copy failed',
      prompt: {
        pattern: s => `Below is the \`${s}\` pattern from AI Agent Builder Skills. Read it, compare it with my project, point out where it should apply, and propose concrete changes.`,
        anti: s => `Below is the \`${s}\` anti-pattern from AI Agent Builder Skills. Check whether my project has this problem, point to the exact places, and say how to fix them.`,
        guide: s => `Below is the \`${s}\` guide from AI Agent Builder Skills. Apply it to my project and propose concrete changes.`
      },
      kLabel: { pattern: 'Pattern', anti: 'Anti-pattern', guide: 'Guide' }
    }
  };
  let lang = localStorage.getItem('lang') === 'en' ? 'en' : 'vi';
  const t = k => I[lang][k];

  const SKILLS = [
    { id: 'agent-architecture', name: 'Architecture', color: '#62e5d8',
      vi: 'Điều phối tác vụ, chọn model và tổ chức bộ nhớ.', en: 'Orchestrate tasks, route model calls and organize memory.' },
    { id: 'rag-design', name: 'RAG Design', color: '#74d9ff',
      vi: 'Truy xuất tài liệu, xếp hạng và trích dẫn nguồn.', en: 'Retrieve documents, rank results and cite sources.' },
    { id: 'agent-prompt-design', name: 'Prompt Design', color: '#8ab9ff',
      vi: 'Chỉ dẫn hệ thống và định dạng đầu ra.', en: 'Define system instructions and structured responses.' },
    { id: 'agent-harness-engineering', name: 'Harness Engineering', color: '#64ddaf',
      vi: 'Gọi công cụ, giới hạn số bước và xử lý lỗi.', en: 'Manage tool calls, step limits and error recovery.' },
    { id: 'agent-ui-ux', name: 'Agent UI', color: '#8ab9ff',
      vi: 'Dùng thử 300+ mẫu giao diện và xem mã React.', en: 'Try 300+ UI examples and inspect their React source.' },
    { id: 'agent-system-audit', name: 'System Audit', color: '#62e5d8',
      vi: 'Kiểm tra phân quyền và độ tin cậy của hệ thống.', en: 'Review permissions and system reliability.' },
    { id: 'agent-evaluation', name: 'Evaluation', color: '#74d9ff',
      vi: 'Đo tỷ lệ thành công, độ trễ và chi phí.', en: 'Measure success rate, latency and cost.' }
  ];
  // Agent UI has a component guide but no cards in the pattern index yet.
  const catalogSkills = SKILLS.filter(s => CARDS.some(c => c.skills.includes(s.id)));
  const skillOf = id => SKILLS.find(s => s.id === id) || SKILLS[0];
  // Reader-facing chapters by topic. Skills group cards by package; readers browse by problem.
  // Every card must sit in exactly one topic (checked below).
  const TOPICS = [
    { id: 'workflow', c: 'var(--llm)', name: { vi: 'Workflow & điều phối', en: 'Workflows' },
      slugs: ['augmented-llm', 'prompt-chaining', 'intent-routing', 'clarify-before-acting', 'parallelization', 'state-machine-graph', 'react-loop', 'plan-and-execute', 'evaluator-optimizer', 'test-time-compute'] },
    { id: 'multi', c: 'var(--llm)', name: { vi: 'Multi-agent', en: 'Multi-agent' },
      slugs: ['orchestrator-workers', 'multi-agent-topologies', 'subagent-isolation'] },
    { id: 'context', c: 'var(--code)', name: { vi: 'Context & bộ nhớ', en: 'Context & memory' },
      slugs: ['tiered-memory', 'context-compaction', 'error-compaction', 'self-improvement-loop'] },
    { id: 'rag', c: 'var(--data)', name: { vi: 'RAG & truy xuất', en: 'RAG & retrieval' },
      slugs: ['rag-baseline', 'document-ingestion', 'chunking-strategy', 'contextual-chunks', 'summary-tree-index', 'knowledge-graph-retrieval', 'multimodal-retrieval', 'query-transformation', 'hybrid-search', 'codebase-retrieval', 'agentic-search', 'adaptive-retrieval', 'reranking-and-compression', 'corrective-retrieval', 'grounded-answers', 'retrieval-evaluation'] },
    { id: 'tools', c: 'var(--code)', name: { vi: 'Công cụ & hành động', en: 'Tools & actions' },
      slugs: ['typed-tool-contracts', 'workflow-consolidation', 'protocol-interop-mcp', 'progressive-tool-authoring', 'code-as-action', 'computer-use'] },
    { id: 'safety', c: 'var(--code)', name: { vi: 'Bảo mật & phê duyệt', en: 'Security & approvals' },
      slugs: ['break-lethal-trifecta', 'tool-authz-zero-trust', 'plan-then-execute-cfi', 'io-guardrails', 'delegated-identity', 'approval-interrupt'] },
    { id: 'runtime', c: 'var(--code)', name: { vi: 'Vận hành', en: 'Runtime & reliability' },
      slugs: ['decoupled-agent-harness', 'durable-execution', 'idempotent-effects', 'bounded-fallback', 'background-runs', 'latency-and-prompt-caching'] },
    { id: 'eval', c: 'var(--data)', name: { vi: 'Đánh giá & giám sát', en: 'Evals & monitoring' },
      slugs: ['multi-grader-eval-harness', 'judge-calibration', 'simulated-user-eval', 'incident-regression', 'performance-regression', 'production-rollout', 'otel-agent-tracing'] },
    { id: 'prompt', c: 'var(--user)', name: { vi: 'Prompt & output', en: 'Prompts & output' },
      slugs: ['instruction-packaging', 'structured-responses'] },
    { id: 'anti', c: 'var(--warn)', name: { vi: 'Anti-patterns', en: 'Anti-patterns' },
      slugs: CARDS.filter(c => c.kind === 'anti').map(c => c.slug) }
  ];
  const GROUPS = TOPICS.map(g => ({ ...g, items: g.slugs.map(s => bySlug[s]).filter(Boolean) }));
  const topicOf = c => GROUPS.find(g => g.items.includes(c)) || GROUPS[0];
  const gname = g => g.name[lang];
  {
    const seen = GROUPS.flatMap(g => g.slugs);
    const bad = CARDS.filter(c => seen.filter(s => s === c.slug).length !== 1).map(c => c.slug);
    if (bad.length || seen.length !== CARDS.length) console.error('Topic map out of sync with cards:', bad, seen.length, CARDS.length);
  }
  // Reading order follows the topics, so prev/next stays inside a chapter.
  const ORDER = GROUPS.flatMap(g => g.items);
  const TICON = {
    ui: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 9h20M10 9v12"/>',
    home: '<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
    catalog: '<path d="M4 4v16M8 4v16M13 7v13M16 4l5 15"/>',
    arch: '<path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    harness: '<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M8 12h.1M12 12h.1M16 12h.1"/>',
    guide: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
    play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
    workflow: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v2.5a3 3 0 0 0 3 3H14"/>',
    multi: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.3a5 5 0 0 1 5.5 5"/>',
    context: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    safety: '<path d="M12 3l7.5 3v5.5c0 4.7-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.8-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
    runtime: '<path d="M3 12h4l3-7.5 4 15 3-7.5h4"/>',
    rag: '<ellipse cx="10" cy="5.5" rx="6.5" ry="2.5"/><path d="M3.5 5.5v10c0 1.4 2.9 2.5 6.5 2.5M16.5 5.5V10"/><circle cx="17" cy="16" r="3"/><path d="M19.2 18.2L21.5 20.5"/>',
    eval: '<path d="M4 20V11M10 20V5M16 20v-6M2.5 20h19"/>',
    prompt: '<path d="M14 3H6.5A2.5 2.5 0 0 0 4 5.5v13A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V9z"/><path d="M14 3v6h6M8 13.5h8M8 17h5"/>',
    anti: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.4v.1"/>'
  };
  const ticon = (id, sz = 18) => `<svg class="ticon" width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${TICON[id]}</svg>`;
  // A map button selects one or more topics.
  const ZONES = {
    arch: ['workflow', 'multi'], harness: ['tools', 'context', 'safety', 'runtime'], rag: ['rag'], eval: ['eval'], prompt: ['prompt'], anti: ['anti'],
    tools: ['tools'], context: ['context'], safety: ['safety'], runtime: ['runtime']
  };
  const DESIGNS = [
    [null, 'Code', 'Quy tắc cố định', 'Fixed rules'],
    ['augmented-llm', 'Augmented LLM', 'Một lần gọi model', 'One model call'],
    ['prompt-chaining', 'Prompt Chaining', 'Các bước nối tiếp', 'Sequential steps'],
    ['intent-routing', 'Intent Routing', 'Phân luồng theo yêu cầu', 'Route by intent'],
    ['parallelization', 'Parallelization', 'Nhiều tác vụ độc lập', 'Independent tasks'],
    ['state-machine-graph', 'State Graph', 'Chuyển trạng thái', 'State transitions'],
    ['react-loop', 'ReAct Loop', 'Lặp theo kết quả từ tool', 'Loop on tool results'],
    ['orchestrator-workers', 'Orchestrator-Workers', 'Phân việc cho các agent', 'Delegate to agents']
  ];

  /* ---------- Helpers ---------- */
  const TONES = ['llm', 'code', 'data', 'user', 'warn'];
  const COPY_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const nameOf = c => c.name;
  const ex = c => (EX[c.slug] || {})[lang] || null;
  const kindDir = c => c.kind === 'pattern' ? 'patterns/' : c.kind === 'anti' ? 'anti-patterns/' : '';
  const baseOf = c => `skills/${c.skill}/references/${kindDir(c)}`;
  const tierOf = c => c.tier || (c.meta['Min Tier'] || '').replace('Tier ', 'T') || '';
  const list = v => (v || '').split(',').map(s => s.trim()).filter(s => bySlug[s]);
  const brief = c => EX[c.slug]?.brief?.[lang] || c.summary;

  function resolvePath(base, rel) {
    const out = base.split('/').filter(Boolean);
    for (const seg of rel.split('/')) {
      if (seg === '..') out.pop(); else if (seg && seg !== '.') out.push(seg);
    }
    return out.join('/');
  }
  function link(text, href, base) {
    if (/^https?:/.test(href)) return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
    const p = href.split('#')[0];
    const stem = p.split('/').pop().replace(/\.md$/, '');
    if (p.endsWith('.md') && bySlug[stem]) return `<a href="#/p/${stem}">${text}</a>`;
    return `<a href="${REPO}/blob/main/${resolvePath(base, p)}" target="_blank" rel="noopener">${text}</a>`;
  }
  // Tiny inline markdown: `code`, **bold**, *em*, [text](url). Backticked card slugs become links.
  function md(s, base = '') {
    const codes = [];
    let h = String(s).replace(/`([^`]+)`/g, (_, c) => `\u0001${codes.push(c) - 1}\u0001`);
    h = esc(h).replace(/\$([^$]+)\$/g, '$1')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, tx, hr) => link(tx, hr.replace(/&amp;/g, '&'), base))
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
    return h.replace(/\u0001(\d+)\u0001/g, (_, i) => {
      const c = codes[i];
      return bySlug[c] ? `<a class="code-link" href="#/p/${c}"><code>${esc(c)}</code></a>` : `<code>${esc(c)}</code>`;
    });
  }
  function blocksHTML(bs, base) {
    return bs.map(b => {
      if (b.t === 'p') return `<p>${md(b.text, base)}</p>`;
      if (b.t === 'table') return `<div class="table-wrap"><table><thead><tr>${b.head.map(x => `<th>${md(x, base)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td>${md(x, base)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      return `<${b.t}>${b.items.map(i => `<li>${md(i, base)}</li>`).join('')}</${b.t}>`;
    }).join('');
  }

  /* ---------- Card markdown ---------- */
  // Block parser for the card subset: paragraphs, -/1. lists, pipe tables.
  function parseBlocks(lines) {
    const res = [], para = [];
    const flush = () => { if (para.length) { res.push({ t: 'p', text: para.join(' ').trim() }); para.length = 0; } };
    const item = /^\s*(?:[-*]|\d+\.)\s+(.*)/;
    for (let i = 0; i < lines.length;) {
      const l = lines[i];
      if (!l.trim()) { flush(); i++; continue; }
      if (l.trimStart().startsWith('|')) {
        flush(); const rows = [];
        while (i < lines.length && lines[i].trimStart().startsWith('|')) {
          const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
          if (!cells.every(c => /^:?-+:?$/.test(c))) rows.push(cells);
          i++;
        }
        res.push({ t: 'table', head: rows[0], rows: rows.slice(1) }); continue;
      }
      if (item.test(l)) {
        flush(); const kind = /^\s*\d+\./.test(l) ? 'ol' : 'ul', items = [];
        while (i < lines.length) {
          const m = lines[i].match(item);
          if (m) items.push(m[1].trim());
          else if (lines[i].trim() && items.length && lines[i].startsWith('  ')) items[items.length - 1] += ' ' + lines[i].trim();
          else break;
          i++;
        }
        res.push({ t: kind, items }); continue;
      }
      para.push(l.trim()); i++;
    }
    flush(); return res;
  }
  // Reads both the English card format (**Summary:** fields) and the Vietnamese one (## Dùng khi sections).
  const LIST_SECS = { 'Dùng khi': 'use', 'Tránh khi': 'avoid', 'Dấu hiệu': 'symptoms' };
  function parseCard(text) {
    const lines = text.replace(/\r/g, '').split('\n');
    if (/^# /.test(lines[0])) lines.shift();
    const secs = [{ title: '', lines: [] }];
    for (const l of lines) {
      if (l.startsWith('> ')) continue;
      if (l.startsWith('## ')) secs.push({ title: l.slice(3).trim(), lines: [] });
      else secs[secs.length - 1].lines.push(l);
    }
    const out = { summary: '', use: [], avoid: [], symptoms: [], lead: [], sections: [] };
    const lead = [], field = { Summary: 'summary', 'Use when': 'use', 'Avoid when': 'avoid', Symptoms: 'symptoms' };
    let key = null;
    for (let l of secs.shift().lines) {
      const m = l.match(/^\*\*(Summary|Use when|Avoid when|Symptoms):\*\*\s*(.*)/);
      if (m) { key = field[m[1]]; l = m[2]; if (!l) continue; }
      if (key === 'summary' && l.trim()) out.summary = (out.summary + ' ' + l.trim()).trim();
      else if (key && l.trim()) out[key].push(l.replace(/^\s*[-*]\s+/, '').trim());
      else if (!key) lead.push(l);
      else if (key === 'summary') key = null;
    }
    out.lead = parseBlocks(lead);
    // Vietnamese cards open with a one-paragraph summary instead of a **Summary:** field.
    if (!out.summary && out.lead[0] && out.lead[0].t === 'p' && lang === 'vi') out.summary = out.lead.shift().text;
    for (const s of secs) {
      if (LIST_SECS[s.title]) out[LIST_SECS[s.title]] = parseBlocks(s.lines).flatMap(b => b.items || [b.text]);
      else out.sections.push({ title: s.title, blocks: parseBlocks(s.lines) });
    }
    return out;
  }
  const mdCache = {};
  const loadMd = (l, slug) => mdCache[l + slug] || (mdCache[l + slug] = fetch(`content/${l}/${slug}.md`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .catch(e => { delete mdCache[l + slug]; throw e; }));

  /* ---------- Illustration playback ---------- */
  const art = slug => (ART[slug] || ART._fallback)();
  function setPlaying(svg, on) {
    if (!svg || !svg.pauseAnimations) return;
    if (on && !reduce.matches) { svg.unpauseAnimations(); svg.classList.remove('paused'); }
    else { svg.pauseAnimations(); svg.classList.add('paused'); }
  }
  function freeze(svg, at = 2.4) {
    if (!svg || !svg.setCurrentTime) return;
    svg.setCurrentTime(at); setPlaying(svg, false);
  }

  /* ---------- Side navigation ---------- */
  function renderSide() {
    $('#sidenav').innerHTML = `
      <nav aria-label="${t('menu')}">
        <a class="sn-top" href="#/">${ticon('home')}${t('overviewNav')}</a>
        <a class="sn-top" href="#/catalog">${ticon('catalog')}${t('catTitle')}<small>${CARDS.length}</small></a>
        <a class="sn-top" href="#/ui">${ticon('ui')}${t('ui')}<small>303</small></a>
        <div class="sn-title">${t('topics')}</div>
        ${GROUPS.map(g => `<details class="sn-group" data-g="${g.id}" style="--c:${g.c}"><summary>${ticon(g.id)}<span>${esc(gname(g))}</span></summary>
          <div class="sn-items">${g.items.map(c => `<a href="#/p/${c.slug}" data-slug="${c.slug}">${esc(nameOf(c))}</a>`).join('')}</div></details>`).join('')}
      </nav>`;
    syncSide();
  }
  function syncSide() {
    const m = location.hash.match(/^#\/p\/([\w-]+)/);
    document.querySelectorAll('#sidenav a').forEach(a => a.removeAttribute('aria-current'));
    const page = location.hash.startsWith('#/ui') ? 'ui' : location.hash.startsWith('#/catalog') ? 'catalog' : '';
    const cur = m ? $(`#sidenav [data-slug="${m[1]}"]`) : $(`.sn-top[href="#/${page}"]`);
    const grp = m && cur ? cur.closest('.sn-group') : null;
    document.querySelectorAll('#sidenav .sn-group').forEach(g => { g.open = g === grp; });
    if (cur) { cur.setAttribute('aria-current', 'page'); if (m) cur.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------- Home ---------- */
  const state = { q: '', skill: 'all', kind: 'all' };

  const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';

  function libraryCard(entry) {
    const anti = entry.id === 'anti-patterns';
    const source = `${REPO}/blob/main/${anti ? 'FAILURES.md' : `skills/${entry.id}/SKILL.md`}`;
    const ui = entry.id === 'agent-ui-ux';
    const href = ui ? '#/ui' : anti ? '#/catalog?kind=anti' : `#/catalog?skill=${entry.id}`;
    const indexed = ui || anti || catalogSkills.includes(entry);
    const external = `href="${source}" target="_blank" rel="noopener"`;
    return `<article class="library-card" style="--tone:${entry.color}">
      <img src="assets/library/${entry.id}.svg" alt="" width="236" height="105">
      <h3><a class="library-link" ${indexed ? `href="${href}"` : external}>${entry.name}</a></h3>
      ${indexed ? `<a class="library-source" ${external} title="${t('source')} · ${entry.name}" aria-label="${t('source')} · ${entry.name}">${arrow}</a>` : `<span class="library-source">${arrow}</span>`}
      <p>${entry[lang]}</p>
    </article>`;
  }

  // Copyable install commands. `sh` covers macOS and Linux; `ps` is Windows PowerShell 5.1+ (no &&).
  const CLONE = `git clone ${REPO}.git`;
  const INSTALL = {
    skills: [
      { id: 'npx', label: 'npx skills', sh: 'npx skills add Neocyber05/ai-agent-builder-skills -g' },
      { id: 'claude', label: 'Claude Code',
        sh: `${CLONE}\nmkdir -p ~/.claude/skills\ncp -R ai-agent-builder-skills/skills/. ~/.claude/skills/`,
        ps: `${CLONE}\nNew-Item -ItemType Directory -Force "$HOME\\.claude\\skills" | Out-Null\nCopy-Item -Recurse -Force ai-agent-builder-skills\\skills\\* "$HOME\\.claude\\skills\\"` },
      { id: 'codex', label: 'Codex',
        sh: `${CLONE}\nmkdir -p "\${CODEX_HOME:-$HOME/.codex}/skills"\ncp -R ai-agent-builder-skills/skills/. "\${CODEX_HOME:-$HOME/.codex}/skills/"`,
        ps: `${CLONE}\nNew-Item -ItemType Directory -Force "$HOME\\.codex\\skills" | Out-Null\nCopy-Item -Recurse -Force ai-agent-builder-skills\\skills\\* "$HOME\\.codex\\skills\\"` },
      { id: 'prompt', label: () => t('promptTab'),
        sh: `Install AI Agent Builder Skills from this repository\n${REPO}\n\n1. Fetch that repository and find the user-level skill directory my agent\n   reads on this machine.\n2. Install the seven folders from skills/, keeping each folder intact.\n   Preserve any existing copies with local changes and report them.\n3. Verify each installed folder has a SKILL.md at its root and report\n   the install paths.` }
    ],
    build: { sh: `${CLONE}\ncd ai-agent-builder-skills/ui-mcp\nnpm ci && npm run sync`,
      ps: `${CLONE}\ncd ai-agent-builder-skills\\ui-mcp\nnpm ci; npm run sync` },
    mcp: [
      { id: 'mclaude', label: 'Claude Code', sh: 'claude mcp add agent-ui --scope user -- node "$(pwd)/server.js"',
        ps: 'claude mcp add agent-ui --scope user -- node (Resolve-Path .\\server.js).Path' },
      { id: 'mcodex', label: 'Codex', sh: 'codex mcp add agent-ui -- node "$(pwd)/server.js"',
        ps: 'codex mcp add agent-ui -- node (Resolve-Path .\\server.js).Path' },
      { id: 'mjson', label: 'JSON',
        sh: JSON.stringify({ mcpServers: { 'agent-ui': { command: 'node', args: ['/path/to/ai-agent-builder-skills/ui-mcp/server.js'] } } }, null, 2),
        ps: JSON.stringify({ mcpServers: { 'agent-ui': { command: 'node', args: ['C:\\path\\to\\ai-agent-builder-skills\\ui-mcp\\server.js'] } } }, null, 2) }
    ]
  };
  const inst = {
    skills: 'npx', mcp: 'mclaude',
    shell: localStorage.getItem('shell') || (/Win/.test(navigator.userAgent) ? 'ps' : 'sh')
  };
  const cmd = o => o[inst.shell] || o.sh;
  const codeBox = (id, text) => `<div class="cmd"><pre id="${id}"><code>${esc(text)}</code></pre>
    <button type="button" class="cmd-copy" data-copy="${id}" aria-label="${t('copyCmd')}">${COPY_ICON}<span>${t('copyCmd')}</span></button></div>`;
  const tabs = (set, list) => `<div class="cmd-tabs" role="group" aria-label="${set === 'skills' ? t('skillsTitle') : t('mcpTitle')}">${list.map(o =>
    `<button type="button" data-tab="${set}" data-v="${o.id}" aria-pressed="${inst[set] === o.id}">${esc(typeof o.label === 'function' ? o.label() : o.label)}</button>`).join('')}</div>`;

  function renderInstall() {
    const sk = INSTALL.skills.find(o => o.id === inst.skills), mc = INSTALL.mcp.find(o => o.id === inst.mcp);
    $('#inst-skills').innerHTML = `${tabs('skills', INSTALL.skills)}${codeBox('cmd-skills', cmd(sk))}<p class="inst-note">${t('notes')[sk.id]}</p>`;
    $('#inst-mcp').innerHTML = `<ol class="inst-steps">
        <li><h4>${t('step1')}</h4>${codeBox('cmd-build', cmd(INSTALL.build))}<p class="inst-note">${t('step1Note')}</p></li>
        <li><h4>${t('step2')}</h4>${tabs('mcp', INSTALL.mcp)}${codeBox('cmd-mcp', cmd(mc))}<p class="inst-note">${t('notes')[mc.id]} ${mc.id === 'mjson' ? '' : t('step2Note')}</p></li>
      </ol>`;
    document.querySelectorAll('.seg [data-shell]').forEach(b => b.setAttribute('aria-pressed', b.dataset.shell === inst.shell));
  }
  function wireInstall() {
    const box = $('#install');
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.shell) { inst.shell = b.dataset.shell; localStorage.setItem('shell', inst.shell); renderInstall(); return; }
      if (b.dataset.tab) {
        inst[b.dataset.tab] = b.dataset.v; renderInstall();
        box.querySelector(`[data-tab="${b.dataset.tab}"][data-v="${b.dataset.v}"]`).focus();
        return;
      }
      if (b.dataset.copy) {
        const label = $('span', b), done = ok => {
          label.textContent = ok ? t('copiedCmd') : t('copyFail'); b.classList.toggle('done', ok); announce(label.textContent);
          clearTimeout(b._t); b._t = setTimeout(() => { label.textContent = t('copyCmd'); b.classList.remove('done'); }, 1800);
        };
        navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent).then(() => done(true), () => done(false));
      }
    });
    renderInstall();
  }

  function renderHome() {
    const counts = { pattern: 0, anti: 0, guide: 0 };
    CARDS.forEach(c => counts[c.kind]++);
    const anti = { id: 'anti-patterns', name: 'Anti-patterns', color: '#efd783',
      vi: `${counts.anti} lỗi thiết kế thường gặp và cách khắc phục.`, en: `${counts.anti} common design mistakes and how to fix them.` };
    const stats = [['pattern', 'sPatterns'], ['anti', 'sAnti'], ['guide', 'sGuides']];
    $('#main').innerHTML = `
      <header class="intro">
        <div class="intro-copy">
          <div class="eyebrow">AI Agent Builder Skills · MIT</div>
          <h1>${t('heroTitle')}</h1>
          <p class="lede">${t('heroLede')}</p>
          <div class="stats"><span>${SKILLS.length} ${t('sSkills')}</span>
            ${stats.map(([kind, key]) => `<a href="#/catalog?kind=${kind}">${counts[kind]} ${t(key)}</a>`).join('')}
          </div>
          <div class="hero-cta">
            <a class="btn primary" href="#install" data-anchor="install">${t('ctaInstall')}</a>
            <a class="btn hero-ghost" href="#/catalog">${t('ctaCatalog')}${arrow}</a>
          </div>
        </div>
      </header>
      <section class="install" id="install" aria-labelledby="install-h">
        <div class="library-head"><h2 id="install-h">${t('install')}</h2>
          <div class="seg" role="group" aria-label="${t('shell')}">
            <button type="button" data-shell="sh">macOS / Linux</button><button type="button" data-shell="ps">Windows</button>
          </div>
        </div>
        <div class="install-grid">
          <article class="inst" style="--tone:#62e5d8">
            <header>${ticon('guide', 22)}<div><h3>${t('skillsTitle')}</h3><p>${t('skillsDesc')}</p></div></header>
            <div id="inst-skills"></div>
          </article>
          <article class="inst" style="--tone:#8ab9ff">
            <header>${ticon('ui', 22)}<div><h3>${t('mcpTitle')}</h3><p>${t('mcpDesc')}</p></div></header>
            <div class="inst-tip"><b>${t('tipTitle')}</b> ${t('tipBody')}</div>
            <div id="inst-mcp"></div>
          </article>
        </div>
      </section>
      <section class="library">
        <div class="library-head"><h2>${t('skillsHead')}</h2>
          <a href="#/map">${ticon('arch', 20)}${t('openMap')}${arrow}</a>
        </div>
        <div class="library-grid">${[...SKILLS, anti].map(libraryCard).join('')}</div>
      </section>`;
    $('.hero-cta [data-anchor]').addEventListener('click', ev => { ev.preventDefault(); $('#install').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); });
    wireInstall();
    window.scrollTo(0, 0);
  }

  function renderMap(anchor) {
    document.title = `${t('mapTitle')} · Agent Patterns`;
    $('#main').innerHTML = `
      <div class="map-head"><a href="#/">← ${t('overviewNav')}</a><h1>${t('mapTitle')}</h1></div>
      <section class="explorer">
        <div class="map-wrap">
          <div class="map-bar"><button type="button" class="btn-icon" id="map-play"></button></div>
          ${ART.map(t('mapL'), ticon)}
        </div>
        <div class="panel" id="panel"></div>
      </section>
      <section class="section" id="start">
        <h2>${t('designs')}</h2>
        <div class="designs">${DESIGNS.map(([slug, name, vi, en], i) => {
          const label = `${ART.flow(i)}<b>${name}</b><span>${lang === 'vi' ? vi : en}</span>`;
          return slug ? `<a href="#/p/${slug}">${label}</a>` : `<div>${label}</div>`;
        }).join('')}</div>
      </section>`;
    wireMap();
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  function renderCatalog() {
    document.title = `${t('catTitle')} · Agent Patterns`;
    $('#main').innerHTML = `
      <section class="section" id="catalog">
        <h1>${t('catTitle')}</h1>
        <div class="filters">
          <div class="chips" role="group" aria-label="${t('skill')}"><span class="lbl">${t('skill')}</span>${chip('skill', 'all', t('all'))}${catalogSkills.map(s => chip('skill', s.id, s.name)).join('')}</div>
          <div class="chips" role="group" aria-label="${t('kind')}"><span class="lbl">${t('kind')}</span>${chip('kind', 'all', t('all'))}${chip('kind', 'pattern', t('kPattern'))}${chip('kind', 'anti', t('kAnti'))}${chip('kind', 'guide', t('kGuide'))}
            <span class="result-count" id="count" aria-live="polite"></span></div>
        </div>
        <div class="grid" id="grid"></div>
      </section>`;
    $('#main').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => {
      state[b.dataset.f] = b.dataset.v; syncChips(); updateCatalog();
    }));
    renderGrid();
    window.scrollTo(0, 0);
  }

  let zoneSel = 'arch';
  function wireMap() {
    const map = $('.map-wrap'), play = $('#map-play');
    const animate = on => {
      map.classList.toggle('paused', !on);
      play.innerHTML = ticon(on ? 'pause' : 'play', 16);
      play.title = t(on ? 'pause' : 'play');
      play.setAttribute('aria-label', play.title);
    };
    animate(!reduce.matches);
    play.addEventListener('click', () => animate(map.classList.contains('paused')));
    map.querySelectorAll('[data-zone]').forEach(b => b.addEventListener('click', () => {
      zoneSel = b.dataset.zone;
      renderPanel();
      const panel = $('#panel');
      if (panel.getBoundingClientRect().top > window.innerHeight - 150) panel.scrollIntoView({ block: 'nearest' });
    }));
    renderPanel();
  }
  function renderPanel() {
    const gs = ZONES[zoneSel].map(id => GROUPS.find(g => g.id === id));
    const count = gs.flatMap(g => g.items).length;
    const title = gs.length > 1 ? t('mapL')[zoneSel] : gname(gs[0]);
    document.querySelectorAll('.map-wrap [data-zone]').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.zone === zoneSel);
    });
    $('#panel').style.setProperty('--c', gs[0].c);
    const list = g => `<ul class="p-list">${g.items.map(c => `<li data-slug="${c.slug}">
        <button type="button" class="p-item" aria-expanded="false"><span>${esc(nameOf(c))}</span>${tierOf(c) ? `<small>${tierOf(c)}</small>` : ''}</button>
        <div class="p-more" hidden></div></li>`).join('')}</ul>`;
    $('#panel').innerHTML = `
      <h2>${ticon(zoneSel, 20)}${esc(title)}<small>${count}</small></h2>
      <div class="p-scroll">${gs.length === 1 ? list(gs[0]) : gs.map(g => `<h3 class="p-sub">${esc(gname(g))}</h3>${list(g)}`).join('')}</div>`;
    $('#panel').querySelectorAll('.p-item').forEach(b => b.addEventListener('click', () => togglePreview(b)));
    if (document.activeElement.matches('[data-zone]')) announce(title + ', ' + t('results')(count));
  }
  function togglePreview(btn) {
    const li = btn.parentElement, open = btn.getAttribute('aria-expanded') === 'true';
    $('#panel').querySelectorAll('.p-item[aria-expanded="true"]').forEach(o => { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.hidden = true; });
    if (open) return;
    const c = bySlug[li.dataset.slug], more = btn.nextElementSibling;
    more.innerHTML = `<p>${esc(brief(c))}</p>
      <div class="p-acts"><a class="btn sm" href="#/p/${c.slug}">${t('viewDetail')} →</a>
      <button type="button" class="btn sm ghost copy-btn">${COPY_ICON}<span>${t('copy')}</span></button></div>`;
    btn.setAttribute('aria-expanded', 'true'); more.hidden = false;
    wireCopy(more.querySelector('.copy-btn'), c);
    li.scrollIntoView({ block: 'nearest' });
  }

  function chip(f, v, label) {
    return `<button class="chip" type="button" data-f="${f}" data-v="${v}" aria-pressed="${state[f] === v}">${esc(label)}</button>`;
  }
  function syncChips() {
    document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', state[b.dataset.f] === b.dataset.v));
  }
  // Keep catalog links shareable without adding a history entry per keystroke.
  function updateCatalog() {
    const params = new URLSearchParams();
    if (state.skill !== 'all') params.set('skill', state.skill);
    if (state.kind !== 'all') params.set('kind', state.kind);
    if (state.q) params.set('q', state.q);
    const hash = params.size ? `#/catalog?${params}` : '#/catalog';
    if ($('#catalog')) {
      history.replaceState(null, '', hash);
      renderGrid();
      window.scrollTo(0, 0);
    } else {
      history.pushState(null, '', hash);
      route();
    }
  }

  function matches(c) {
    if (state.skill !== 'all' && !c.skills.includes(state.skill)) return false;
    if (state.kind !== 'all' && c.kind !== state.kind) return false;
    if (!state.q.trim()) return true;
    const e = EX[c.slug] || {};
    const hay = fold([c.slug, c.name, c.kw, c.summary, c.role, c.meta.Aliases, c.meta.Domain, e.brief?.vi, e.brief?.en, e.vi?.g, e.en?.g].join(' '));
    return fold(state.q).split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  }
  function cardHTML(c) {
    const sev = c.meta.Severity;
    return `<a class="card ${c.kind}" href="#/p/${c.slug}">
      <div class="thumb">${art(c.slug)}</div>
      <div class="body">
        <div class="meta"><span class="tag k-${c.kind}">${t('kLabel')[c.kind]}</span>${tierOf(c) ? `<span class="tag">${tierOf(c)}</span>` : ''}${sev ? `<span class="tag ${sev === 'critical' ? 'sev-critical' : ''}">${esc(sev)}</span>` : ''}${c.role ? `<span class="tag">${esc(c.role)}</span>` : ''}</div>
        <h3>${esc(nameOf(c))}</h3>
        <p>${esc(brief(c))}</p>
      </div></a>`;
  }
  function renderGrid() {
    const items = ORDER.filter(matches);
    const grid = $('#grid');
    $('#count').textContent = t('results')(items.length);
    if (!items.length) { grid.innerHTML = `<div class="empty">${t('empty')}</div>`; return; }
    let html = '';
    for (const g of GROUPS) {
      const cs = g.items.filter(c => items.includes(c));
      if (!cs.length) continue;
      html += `<div class="group-title" style="--c:${g.c}"><h2>${ticon(g.id, 20)}${esc(gname(g))}</h2><span>${cs.length}</span></div>`;
      html += cs.map(cardHTML).join('');
    }
    grid.innerHTML = html;
    grid.querySelectorAll('.card').forEach(a => {
      const svg = a.querySelector('svg');
      freeze(svg);
      a.addEventListener('mouseenter', () => setPlaying(svg, true));
      a.addEventListener('mouseleave', () => setPlaying(svg, false));
      a.addEventListener('focus', () => setPlaying(svg, true));
      a.addEventListener('blur', () => setPlaying(svg, false));
    });
  }

  /* ---------- Detail ---------- */
  let renderSeq = 0;
  function renderDetail(c) {
    const seq = renderSeq;
    const e = ex(c), base = baseOf(c), sk = topicOf(c);
    const idx = ORDER.indexOf(c), prev = ORDER[idx - 1], next = ORDER[idx + 1];
    const m = c.meta, sev = m.Severity, src = `${base}${c.slug}.md`;

    const relGroups = [[t('pairs'), list(m['Pairs with'])], [t('requires'), list(m.Requires)], [t('conflicts'), list(m['Conflicts with'])],
      [t('fixes'), list(m['Fix Patterns'])], [t('fixedBy'), CARDS.filter(a => a.kind === 'anti' && list(a.meta['Fix Patterns']).includes(c.slug)).map(a => a.slug)]]
      .filter(g => g[1].length);
    const relHTML = relGroups.map(([lbl, slugs]) => `<div class="rl">${lbl}</div>${slugs.map(s => {
      const r = bySlug[s];
      return `<a href="#/p/${s}" style="--c:${topicOf(r).c}"><i></i>${esc(nameOf(r))}</a>`;
    }).join('')}`).join('');

    $('#main').innerHTML = `<article class="detail">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">${t('home')}</a><span>/</span><a href="#/catalog">${esc(gname(sk))}</a><span>/</span><span aria-current="page">${esc(nameOf(c))}</span></nav>
      <header class="d-head">
        <div class="meta"><span class="tag k-${c.kind}">${t('kLabel')[c.kind]}</span><span class="tag" title="Skill">${esc(skillOf(c.skill).name)}</span>${tierOf(c) ? `<span class="tag">${tierOf(c)}</span>` : ''}${c.role ? `<span class="tag">${esc(c.role)}</span>` : ''}${m.Domain && m.Domain !== c.role ? `<span class="tag">${esc(m.Domain)}</span>` : ''}${sev ? `<span class="tag ${sev === 'critical' ? 'sev-critical' : ''}">${t('sev')}: ${esc(sev)}</span>` : ''}${m.Maturity ? `<span class="tag">${esc(m.Maturity)}</span>` : ''}</div>
        <h1>${esc(nameOf(c))}</h1>
        <p class="sum" id="sum">${lang === 'en' ? md(c.summary, base) : ''}</p>
        ${m.Aliases && m.Aliases !== 'none' ? `<div class="aka">${t('aka')}: ${esc(m.Aliases)}</div>` : ''}
        <div class="actions">
          <button class="btn primary copy-btn" type="button">${COPY_ICON}<span>${t('copy')}</span></button>
        </div>
      </header>
      <figure class="stage ${c.kind}">
        ${art(c.slug)}
        <figcaption class="stage-bar">
          <button class="ctrl" type="button" id="pp"></button>
          <button class="ctrl" type="button" id="rp"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('replay')}</button>
          <span class="key" role="group" aria-label="${t('focusHint')}" title="${t('focusHint')}">${t('lg').map((x, i) => `<button type="button" aria-pressed="false" data-tone="${TONES[i]}"><i style="--c:var(--${TONES[i]})"></i>${x}</button>`).join('')}</span>
        </figcaption>
      </figure>
      <div class="d-grid">
        <div class="d-main" id="dmain"><p class="loading">${t('loading')}</p></div>
        <aside class="side">
          <div class="box toc-box"><h3>${t('onPage')}</h3><nav class="toc" id="toc"></nav></div>
          ${relHTML ? `<div class="box"><h3>${t('related')}</h3><div class="rel">${relHTML}</div></div>` : ''}
          <div class="box"><h3>${t('source')}</h3><a class="src" href="${REPO}/blob/main/${src}" target="_blank" rel="noopener">${esc(src)}</a></div>
        </aside>
      </div>
      <nav class="pager" aria-label="Pagination">
        ${prev ? `<a href="#/p/${prev.slug}"><small>← ${t('prev')}</small><b>${esc(nameOf(prev))}</b></a>` : '<span></span>'}
        ${next ? `<a class="next" href="#/p/${next.slug}"><small>${t('next')} →</small><b>${esc(nameOf(next))}</b></a>` : ''}
      </nav></article>`;

    wireStage();
    wireCopy($('.detail .copy-btn'), c);
    document.title = `${nameOf(c)} · Agent Patterns`;
    window.scrollTo(0, 0);

    const l = lang;
    loadMd(l, c.slug).then(raw => {
      if (seq !== renderSeq) return;
      fillBody(c, parseCard(raw), e, base);
    }).catch(() => {
      if (seq !== renderSeq) return;
      $('#dmain').innerHTML = `<div class="empty">${t('loadFail')}</div>`;
    });
  }

  function fillBody(c, card, e, base) {
    const secs = [], toc = [];
    const add = (id, title, html) => { secs.push(`<section id="${id}"><h2><span class="num">0${toc.length + 1}</span>${title}</h2>${html}</section>`); toc.push([id, title]); };
    const lis = xs => `<ul>${xs.map(x => `<li>${md(x, base)}</li>`).join('')}</ul>`;
    if (!$('#sum').textContent.trim()) $('#sum').innerHTML = md(card.summary || c.summary, base);

    if (e) {
      add('gist', t('gist'), `<p class="gist">${md(e.g)}</p>${e.a ? `<div class="analogy"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><p><b>${t('analogy')}</b>${md(e.a)}</p></div>` : ''}`);
      if (e.s && e.s.length) add('apply', t('apply'), `<ol class="steps">${e.s.map(s => `<li>${md(s)}</li>`).join('')}</ol>`);
    }
    if (card.use.length || card.avoid.length) {
      add('when', t('useAvoid'), `<div class="two">
        <div class="box yes"><h3><span class="dot"></span>${t('use')}</h3>${lis(card.use)}</div>
        <div class="box no"><h3><span class="dot"></span>${t('avoid')}</h3>${lis(card.avoid)}</div></div>`);
    }
    if (card.symptoms.length) add('symptoms', t('symptoms'), `<div class="box no">${lis(card.symptoms)}</div>`);

    const mech = card.sections.find(s => /Responsibility Split|Chia trách nhiệm/.test(s.title));
    const mItems = mech ? mech.blocks.flatMap(b => b.items || []) : [];
    const llmI = mItems.find(x => /^\*\*LLM/.test(x)), codeI = mItems.find(x => /^\*\*(Deterministic|Code)/.test(x));
    const hasSplit = llmI && codeI;
    if (hasSplit) {
      const strip = s => s.replace(/^\*\*[^*]+\*\*\s*/, '');
      add('split', t('split'), `<div class="two">
        <div class="box llm"><h3><span class="dot"></span>${t('llmProp')}</h3><p>${md(strip(llmI), base)}</p></div>
        <div class="box code"><h3><span class="dot"></span>${t('codeEnf')}</h3><p>${md(strip(codeI), base)}</p></div></div>`);
    }
    const deep = [];
    if (card.lead.length) deep.push([t('overview'), blocksHTML(card.lead, base)]);
    card.sections.forEach(s => { if (s.blocks.length && !(hasSplit && s === mech)) deep.push([s.title, blocksHTML(s.blocks, base)]); });
    if (deep.length) {
      add('deep', `${t('deep')}<button type="button" class="ctrl sm" id="xall" aria-pressed="false">${t('expandAll')}</button>`, `<div class="deep">${deep.map(([ti, h]) =>
        `<details><summary>${esc(ti)}</summary><div class="inner">${h}</div></details>`).join('')}</div>`);
    }
    $('#dmain').innerHTML = secs.join('');
    $('#toc').innerHTML = toc.map(([id, ti]) => `<a href="#${id}" data-anchor="${id}">${ti.replace(/<button.*$/, '')}</a>`).join('');
    const xall = $('#xall');
    if (xall) xall.addEventListener('click', () => {
      const open = xall.getAttribute('aria-pressed') !== 'true';
      document.querySelectorAll('.deep details').forEach(d => { d.open = open; });
      xall.setAttribute('aria-pressed', String(open)); xall.textContent = t(open ? 'collapseAll' : 'expandAll');
    });
    // In-page anchors must not change the hash, which drives routing.
    $('#toc').querySelectorAll('[data-anchor]').forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault(); document.getElementById(a.dataset.anchor).scrollIntoView();
    }));
  }

  // Prompt = one-line request + the card file. Fetch starts on wire so the click can copy at once.
  function buildPrompt(c, l) {
    return loadMd(l, c.slug).then(raw => {
      const body = l === 'vi' ? `# ${c.name} (\`${c.slug}\`)\n\n${raw.trim()}\n` : raw;
      return `${I[l].prompt[c.kind](c.slug)}\n\n---\n\n${body}`;
    });
  }
  function wireCopy(b, c) {
    const label = $('span', b), l = lang, ready = buildPrompt(c, l);
    ready.catch(() => {});
    let timer;
    b.addEventListener('click', () => {
      ready.then(text => navigator.clipboard.writeText(text)).then(() => {
        label.textContent = I[l].copied; b.classList.add('done'); announce(I[l].copied);
      }, () => { label.textContent = I[l].copyFail; announce(I[l].copyFail); });
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = I[l].copy; b.classList.remove('done'); }, 2200);
    });
  }
  const announce = msg => { $('#live').textContent = ''; requestAnimationFrame(() => { $('#live').textContent = msg; }); };

  function wireStage() {
    const svg = $('.stage svg'), pp = $('#pp');
    let playing = !reduce.matches;
    const syncPP = () => {
      pp.innerHTML = playing
        ? `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>${t('pause')}`
        : `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>${t('play')}`;
      pp.setAttribute('aria-pressed', String(!playing));
    };
    if (playing) setPlaying(svg, true); else freeze(svg);
    syncPP();
    pp.addEventListener('click', () => { playing = !playing; if (playing) { svg.unpauseAnimations(); svg.classList.remove('paused'); } else setPlaying(svg, false); syncPP(); });
    // Contextual disclosure: a legend color dims every other part of the picture.
    document.querySelectorAll('.stage .key button').forEach(k => k.addEventListener('click', () => {
      const on = k.getAttribute('aria-pressed') !== 'true';
      document.querySelectorAll('.stage .key button').forEach(o => o.setAttribute('aria-pressed', 'false'));
      k.setAttribute('aria-pressed', String(on));
      if (on) $('.stage').dataset.focus = k.dataset.tone; else delete $('.stage').dataset.focus;
    }));
    $('#rp').addEventListener('click', () => { svg.setCurrentTime(0); if (!playing) { playing = true; svg.unpauseAnimations(); svg.classList.remove('paused'); syncPP(); } });
  }

  /* ---------- Router & chrome ---------- */
  // Load React and the demo modules only when visiting the UI library.
  let gallery;
  const uiRoot = new URL('ui/', document.baseURI).href;
  if (location.protocol === 'file:' && window.System) {
    // Local files have an opaque origin. Load our own bundled chunks as classic scripts.
    const makeScript = System.createScript;
    System.createScript = function (url) {
      const script = makeScript.call(this, url);
      if (url.startsWith(uiRoot)) script.removeAttribute('crossorigin');
      return script;
    };
  }
  async function renderUI(path, params, seq) {
    const main = $('#main');
    if (!gallery) {
      main.textContent = t('loading');
      try {
        const { mount } = await System.import(uiRoot + 'library.js');
        if (seq !== renderSeq) return;
        const host = document.createElement('div');
        main.replaceChildren(host);
        gallery = mount(host);
      } catch (error) {
        if (seq === renderSeq) main.innerHTML = `<p role="alert">${t('loadFail')}</p>`;
        console.error(error);
        return;
      }
    }
    gallery.show(path.split('/')[2], params, lang);
  }
  function route() {
    document.body.classList.remove('nav-open');
    $('#menu').setAttribute('aria-expanded', 'false');
    syncSide();
    const [h, query] = (location.hash.slice(1) || '/').split('?');
    const ui = h === '/ui' || h.startsWith('/ui/');
    const params = new URLSearchParams(ui || h === '/catalog' ? query : '');
    $('#q').placeholder = t(ui ? 'uiSearch' : 'searchPh');
    $('.search .sr').textContent = $('#q').placeholder;
    state.skill = catalogSkills.find(s => s.id === params.get('skill'))?.id || 'all';
    state.kind = ['pattern', 'anti', 'guide'].includes(params.get('kind')) ? params.get('kind') : 'all';
    state.q = params.get('q') || '';
    if ($('#q').value !== state.q) $('#q').value = state.q;
    const m = h.match(/^\/p\/([\w-]+)/);
    renderSeq++;
    if (ui) {
      document.title = t('ui') + ' · Agent Patterns';
      window.scrollTo(0, 0);
      renderUI(h, params, renderSeq);
      return;
    }
    if (gallery) { gallery.destroy(); gallery = null; }
    if (m) {
      if (bySlug[m[1]]) renderDetail(bySlug[m[1]]);
      else $('#main').innerHTML = `<div class="section"><div class="empty">${t('notFound')} <a href="#/">${t('home')}</a></div></div>`;
      return;
    }
    document.title = 'Agent Patterns · AI Agent Builder Skills';
    if (h === '/catalog') renderCatalog();
    else if (h === '/map' || h === '/start') renderMap(h === '/start' ? 'start' : null);
    else renderHome();
  }
  function applyLang() {
    document.documentElement.lang = lang;
    $('#q').placeholder = t('searchPh');
    $('#menu').setAttribute('aria-label', t('menu'));
    $('#lang span').textContent = lang === 'vi' ? 'EN' : 'VI';
    $('#lang').setAttribute('aria-label', lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    renderSide();
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'vi' ? 'en' : 'vi'; localStorage.setItem('lang', lang); applyLang();
    const y = window.scrollY; route(); window.scrollTo(0, y);
  });
  $('#theme').addEventListener('click', () => {
    const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = th;
  });
  function handleSearch() {
    if (!/^#\/ui(?:[/?]|$)/.test(location.hash)) return updateCatalog();
    const params = new URLSearchParams(location.hash.split('?')[1]);
    params.delete('view');
    params.delete('style');
    params.delete('page');
    if (state.q) params.set('q', state.q);
    else params.delete('q');
    history.replaceState(null, '', '#/ui' + (params.size ? '?' + params : ''));
    route();
  }
  $('#q').addEventListener('input', e => {
    state.q = e.target.value;
    handleSearch();
  });
  $('#menu').addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    $('#menu').setAttribute('aria-expanded', String(open));
    if (open) $('.sn-top').focus();
  });
  $('#scrim').addEventListener('click', () => { document.body.classList.remove('nav-open'); $('#menu').setAttribute('aria-expanded', 'false'); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.composedPath().some(el => el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName))) {
      e.preventDefault();
      if (document.body.classList.contains('nav-open')) $('#menu').click();
      const q = $('#q');
      q.focus();
    }
    if (e.key === 'Escape') {
      if (document.body.classList.contains('nav-open')) { document.body.classList.remove('nav-open'); $('#menu').setAttribute('aria-expanded', 'false'); }
      else if (document.activeElement === $('#q') && state.q) {
        e.preventDefault();
        $('#q').value = state.q = '';
        handleSearch();
      }
    }
  });
  // A second click on the active route produces no hashchange.
  $('#sidenav').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.hash === location.hash) route();
  });
  window.addEventListener('hashchange', route);
  applyLang();
  route();
})();
