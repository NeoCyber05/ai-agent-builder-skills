(() => {
  'use strict';
  const REPO = 'https://github.com/Neocyber05/ai-agent-builder-skills';
  const CARDS = window.CARDS, EX = window.EXPLAIN, ART = window.ART;
  const bySlug = Object.fromEntries(CARDS.map(c => [c.slug, c]));
  // Catalog order = key order of EXPLAIN; any card without an entry goes last.
  const LIST = Object.keys(EX).filter(s => bySlug[s]).map(s => bySlug[s])
    .concat(CARDS.filter(c => !EX[c.slug]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- i18n ---------- */
  const I = {
    vi: {
      skip: 'Bỏ qua tới nội dung', menu: 'Mục lục',
      footNote: 'Nội dung lấy từ các card trong <code>skills/*/references</code>.',
      introTitle: 'Agent Patterns',
      introLead: 'Tra cứu các pattern trong bộ AI Agent Builder Skills. Bấm vào từng phần của sơ đồ để xem pattern thuộc phần đó, mở một pattern để đọc nhanh, rồi vào trang chi tiết khi cần.',
      mapL: { user: 'Người dùng', prompt: 'Prompt', harness: 'Harness', tools: 'tool', context: 'bộ nhớ', safety: 'bảo mật', runtime: 'vận hành', rag: 'RAG', arch: 'Kiến trúc', evalz: 'Đánh giá', anti: 'Anti-patterns', aria: 'Sơ đồ hệ thống agent, mỗi phần là một nhóm pattern' },
      zoneD: {
        arch: 'Cách sắp xếp các lần gọi model: một lần gọi, chuỗi bước, vòng lặp hay nhiều agent. Bắt đầu từ đây để chọn hình dạng cho hệ thống.',
        harness: 'Lớp code bọc quanh model: tool, bộ nhớ, bảo mật, vận hành. Model đề xuất, harness quyết định. Bấm từng chip để xem riêng một chủ đề.'
      },
      viewDetail: 'Xem chi tiết', expandAll: 'Mở tất cả', collapseAll: 'Thu gọn', focusHint: 'Bấm một màu để làm nổi phần đó trong hình',
      sPatterns: 'pattern', sAnti: 'anti-pattern', sGuides: 'hướng dẫn',
      legendTitle: 'Cách đọc hình',
      lg: [['LLM đề xuất', 'Model suy luận, chọn tool, viết nháp.'], ['Code kiểm soát', 'Harness kiểm tra, giới hạn, ghi log.'], ['Dữ liệu', 'Tài liệu, kết quả tool, bộ nhớ.'], ['Con người', 'Người dùng, người duyệt.'], ['Rủi ro', 'Lỗi, tấn công, chi phí vượt mức.']],
      ladderEyebrow: 'Bắt đầu từ đâu', ladderTitle: 'Chọn mức tự chủ thấp nhất mà vẫn làm được việc',
      ladderLead: 'Càng sang phải, model càng được tự quyết nhiều hơn, đổi lại tốn tiền hơn, chậm hơn và khó kiểm soát hơn. Chỉ sang bậc tiếp theo khi bậc hiện tại không đủ.',
      axisLow: 'Ít tự chủ, rẻ, dễ đoán', axisHigh: 'Nhiều tự chủ, đắt, khó kiểm soát',
      catEyebrow: 'Danh mục', catTitle: 'Tất cả pattern', searchPh: 'Tìm pattern, ví dụ: retry, duyệt, bộ nhớ, MCP…',
      filterPh: 'Lọc nhanh…',
      all: 'Tất cả', kPattern: 'Pattern', kAnti: 'Anti-pattern', kGuide: 'Hướng dẫn', skill: 'skill', kind: 'loại', tier: 'tier',
      results: n => `${n} kết quả`, empty: 'Không có pattern nào khớp. Thử từ khoá khác hoặc bỏ bớt bộ lọc.',
      home: 'Trang chủ', overviewNav: 'Tổng quan', gist: 'Hiểu nhanh', analogy: 'Ví dụ đời thường', apply: 'Áp dụng thế nào',
      useAvoid: 'Khi nào dùng, khi nào tránh', use: 'Dùng khi', avoid: 'Tránh khi', symptoms: 'Dấu hiệu nhận biết',
      split: 'Chia trách nhiệm', llmProp: 'LLM đề xuất', codeEnf: 'Code kiểm soát',
      deep: 'Nội dung đầy đủ', overview: 'Tổng quan', loading: 'Đang tải nội dung…',
      loadFail: 'Không tải được nội dung card. Nếu bạn mở file trực tiếp, hãy chạy một web server (ví dụ <code>python -m http.server</code> trong thư mục <code>docs</code>).',
      onPage: 'Trên trang này', related: 'Liên quan', pairs: 'Đi cùng', requires: 'Cần có', conflicts: 'Xung đột',
      fixes: 'Cách sửa', fixedBy: 'Sửa anti-pattern', source: 'File nguồn', prev: 'Trước', next: 'Tiếp',
      pause: 'Tạm dừng', play: 'Chạy', replay: 'Phát lại', notFound: 'Không tìm thấy pattern này.',
      sev: 'mức độ', aka: 'Tên khác',
      copy: 'Sao chép prompt', copied: 'Đã sao chép', copyFail: 'Không sao chép được',
      copyHint: 'Chép nội dung card kèm một câu yêu cầu, dán thẳng vào ChatGPT, Claude hoặc Cursor.',
      prompt: {
        pattern: s => `Dưới đây là pattern \`${s}\` trong bộ AI Agent Builder Skills. Đọc kỹ, đối chiếu với dự án của tôi, chỉ ra chỗ nên áp dụng và đề xuất thay đổi cụ thể.`,
        anti: s => `Dưới đây là anti-pattern \`${s}\` trong bộ AI Agent Builder Skills. Kiểm tra dự án của tôi có mắc lỗi này không, chỉ ra vị trí cụ thể và cách sửa.`,
        guide: s => `Dưới đây là hướng dẫn \`${s}\` trong bộ AI Agent Builder Skills. Áp dụng nó vào dự án của tôi và đề xuất thay đổi cụ thể.`
      },
      kLabel: { pattern: 'Pattern', anti: 'Anti-pattern', guide: 'Hướng dẫn' }
    },
    en: {
      skip: 'Skip to content', menu: 'Contents',
      footNote: 'Content comes from the cards in <code>skills/*/references</code>.',
      introTitle: 'Agent Patterns',
      introLead: 'A reference for the patterns in AI Agent Builder Skills. Click a part of the map to see its patterns, open one for a quick read, and go to its page when you need more.',
      mapL: { user: 'User', prompt: 'Prompt', harness: 'Harness', tools: 'tools', context: 'memory', safety: 'security', runtime: 'runtime', rag: 'RAG', arch: 'Architecture', evalz: 'Evaluation', anti: 'Anti-patterns', aria: 'Agent system map, each part is a pattern group' },
      zoneD: {
        arch: 'How model calls are arranged: one call, a chain, a loop, or several agents. Start here to choose the shape of the system.',
        harness: 'The code around the model: tools, memory, security, runtime. The model proposes, the harness decides. Click a chip to see one topic.'
      },
      viewDetail: 'View details', expandAll: 'Expand all', collapseAll: 'Collapse all', focusHint: 'Click a color to highlight that part of the picture',
      sPatterns: 'patterns', sAnti: 'anti-patterns', sGuides: 'guides',
      legendTitle: 'Reading the pictures',
      lg: [['LLM proposes', 'Reasoning, tool choice, drafts.'], ['Code enforces', 'Harness checks, limits, records.'], ['Data', 'Documents, tool results, memory.'], ['People', 'Users, approvers.'], ['Risk', 'Failures, attacks, runaway cost.']],
      ladderEyebrow: 'Start here', ladderTitle: 'Pick the lowest level of autonomy that gets the job done',
      ladderLead: 'Further right, the model decides more on its own, and costs more, runs slower and is harder to control. Move up only when the current rung is not enough.',
      axisLow: 'Less autonomy, cheap, predictable', axisHigh: 'More autonomy, costly, harder to control',
      catEyebrow: 'Catalog', catTitle: 'Every pattern', searchPh: 'Search patterns, e.g. retry, approval, memory, MCP…',
      filterPh: 'Quick filter…',
      all: 'All', kPattern: 'Pattern', kAnti: 'Anti-pattern', kGuide: 'Guide', skill: 'skill', kind: 'kind', tier: 'tier',
      results: n => `${n} result${n === 1 ? '' : 's'}`, empty: 'No pattern matches. Try another keyword or clear a filter.',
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
      copyHint: 'Copies the card with a one-line request, ready to paste into ChatGPT, Claude or Cursor.',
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
    { id: 'agent-architecture', c: 'var(--llm)', name: 'Architecture', d: { vi: 'Chọn workflow hay agent; điều phối, truy xuất, bộ nhớ.', en: 'Workflow or agent; orchestration, retrieval and memory.' } },
    { id: 'agent-harness-engineering', c: 'var(--code)', name: 'Harness engineering', d: { vi: 'Tool, giới hạn vòng lặp, duyệt, bảo mật, tracing.', en: 'Tools, bounded loops, approvals, security and tracing.' } },
    { id: 'agent-evaluation', c: 'var(--data)', name: 'Evaluation', d: { vi: 'Đo độ thành công, độ ổn định, độ trễ và chi phí.', en: 'Measure success, consistency, latency and cost.' } },
    { id: 'agent-prompt-design', c: 'var(--user)', name: 'Prompt design', d: { vi: 'Đóng gói chỉ dẫn, output có cấu trúc.', en: 'Instruction packaging, structured output.' } },
    { id: 'agent-system-audit', c: 'var(--warn)', name: 'System audit', d: { vi: 'Rà soát bảo mật và độ tin cậy.', en: 'Security and reliability review.' } },
    { id: 'rag-design', c: 'var(--data)', name: 'RAG design', d: { vi: 'Thiết kế, gỡ lỗi và đánh giá pipeline truy xuất.', en: 'Design, debug and evaluate retrieval pipelines.' } }
  ];
  const skillOf = id => SKILLS.find(s => s.id === id) || SKILLS[0];
  // Reader-facing chapters by topic. Skills group cards by package; readers browse by problem.
  // Every card must sit in exactly one topic (checked below).
  const TOPICS = [
    { id: 'workflow', c: 'var(--llm)', name: { vi: 'Workflow & điều phối', en: 'Workflows' },
      d: { vi: 'Sắp xếp các lần gọi model: một lần gọi, chuỗi bước, rẽ nhánh, chạy song song, vòng lặp.', en: 'Arranging model calls: one call, chains, routing, parallel runs, loops.' },
      slugs: ['augmented-llm', 'prompt-chaining', 'intent-routing', 'parallelization', 'state-machine-graph', 'react-loop', 'plan-and-execute', 'evaluator-optimizer'] },
    { id: 'multi', c: 'var(--llm)', name: { vi: 'Multi-agent', en: 'Multi-agent' },
      d: { vi: 'Khi nào nên tách thành nhiều agent, và các agent chia việc, chia context ra sao.', en: 'When to split work across agents, and how they share tasks and context.' },
      slugs: ['orchestrator-workers', 'multi-agent-topologies', 'subagent-isolation'] },
    { id: 'context', c: 'var(--code)', name: { vi: 'Context & bộ nhớ', en: 'Context & memory' },
      d: { vi: 'Đưa đúng thông tin vào context: tìm kiếm, nén lịch sử, bộ nhớ dài hạn.', en: 'Getting the right information into context: search, compaction, long-term memory.' },
      slugs: ['agentic-search', 'tiered-memory', 'context-compaction', 'error-compaction'] },
    { id: 'rag', c: 'var(--data)', name: { vi: 'RAG & truy xuất', en: 'RAG & retrieval' },
      d: { vi: 'Dựng pipeline tìm tài liệu cho model: nạp và chia tài liệu, tìm kiếm, xếp hạng, trả lời có nguồn, và đo từng bước.', en: 'Building the pipeline that finds documents for the model: ingest and chunk, search, rank, answer with sources, and measure each step.' },
      slugs: ['rag-baseline', 'document-ingestion', 'chunking-strategy', 'contextual-chunks', 'summary-tree-index', 'knowledge-graph-retrieval', 'multimodal-retrieval', 'query-transformation', 'hybrid-search', 'adaptive-retrieval', 'reranking-and-compression', 'corrective-retrieval', 'grounded-answers', 'retrieval-evaluation'] },
    { id: 'tools', c: 'var(--code)', name: { vi: 'Tool & hành động', en: 'Tools & actions' },
      d: { vi: 'Thiết kế tool để model gọi đúng, tốn ít token và dễ kiểm soát.', en: 'Designing tools the model calls correctly, cheaply and under control.' },
      slugs: ['typed-tool-contracts', 'workflow-consolidation', 'protocol-interop-mcp', 'progressive-tool-authoring', 'code-as-action'] },
    { id: 'safety', c: 'var(--code)', name: { vi: 'Bảo mật & phê duyệt', en: 'Security & approvals' },
      d: { vi: 'Giới hạn quyền, chặn input độc hại, dừng lại chờ người duyệt trước hành động rủi ro.', en: 'Limiting permissions, blocking hostile input, pausing for a human before risky actions.' },
      slugs: ['break-lethal-trifecta', 'tool-authz-zero-trust', 'plan-then-execute-cfi', 'io-guardrails', 'delegated-identity', 'approval-interrupt'] },
    { id: 'runtime', c: 'var(--code)', name: { vi: 'Vận hành & độ bền', en: 'Runtime & reliability' },
      d: { vi: 'Giữ agent chạy ổn: lưu trạng thái, không chạy trùng, có fallback, kiểm soát chi phí và độ trễ.', en: 'Keeping agents running: saved state, no double effects, fallbacks, cost and latency.' },
      slugs: ['decoupled-agent-harness', 'durable-execution', 'idempotent-effects', 'bounded-fallback', 'background-runs', 'latency-and-prompt-caching'] },
    { id: 'eval', c: 'var(--data)', name: { vi: 'Đánh giá & giám sát', en: 'Evals & monitoring' },
      d: { vi: 'Đo chất lượng trước khi phát hành, theo dõi bằng trace, biến lỗi thật thành test.', en: 'Measuring quality before release, tracing in production, turning real failures into tests.' },
      slugs: ['multi-grader-eval-harness', 'judge-calibration', 'incident-regression', 'performance-regression', 'production-rollout', 'otel-agent-tracing'] },
    { id: 'prompt', c: 'var(--user)', name: { vi: 'Prompt & output', en: 'Prompts & output' },
      d: { vi: 'Đóng gói chỉ dẫn và định dạng output để model hiểu đúng việc.', en: 'Packaging instructions and shaping output so the model understands the job.' },
      slugs: ['instruction-packaging', 'structured-responses'] },
    { id: 'anti', c: 'var(--warn)', name: { vi: 'Anti-patterns', en: 'Anti-patterns' },
      d: { vi: 'Những cách làm hay gặp nhưng gây lỗi, kèm pattern để sửa.', en: 'Common approaches that cause failures, with the patterns that fix them.' },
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
  // Home map zones. A zone covers one or more topics; chips inside the harness pick one topic.
  const ZONES = {
    arch: ['workflow', 'multi'], harness: ['tools', 'context', 'safety', 'runtime'], rag: ['rag'], eval: ['eval'], prompt: ['prompt'], anti: ['anti'],
    tools: ['tools'], context: ['context'], safety: ['safety'], runtime: ['runtime']
  };
  const TOP_ZONES = ['arch', 'harness', 'rag', 'eval', 'prompt', 'anti'];

  const LADDER = [
    { slug: null, n: { vi: 'Code thường', en: 'Plain code' }, d: { vi: 'Luật đã rõ, không cần LLM.', en: 'Known rules, no LLM needed.' } },
    { slug: 'augmented-llm', short: 'Augmented LLM', d: { vi: 'Một lần gọi có context và schema.', en: 'One call with context and schema.' } },
    { slug: 'prompt-chaining', short: 'Prompt chaining', d: { vi: 'Các bước cố định, có kiểm tra.', en: 'Fixed steps with checks.' } },
    { slug: 'intent-routing', short: 'Intent routing', d: { vi: 'Nhiều loại request khác nhau.', en: 'Distinct request types.' } },
    { slug: 'parallelization', short: 'Parallelization', d: { vi: 'Việc con độc lập, chạy song song.', en: 'Independent subtasks.' } },
    { slug: 'state-machine-graph', short: 'State graph', d: { vi: 'Rẽ nhánh, retry, tạm dừng.', en: 'Branches, retries, pauses.' } },
    { slug: 'react-loop', short: 'ReAct loop', d: { vi: 'Bước sau phụ thuộc kết quả tool.', en: 'Next step depends on tools.' } },
    { slug: 'orchestrator-workers', short: 'Orchestrator-workers', d: { vi: 'Việc rộng, nhiều nguồn độc lập.', en: 'Broad, multi-source work.' } }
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
  const plain = s => String(s).replace(/\*\*|`/g, '');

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
      <label class="side-filter"><span class="sr">${t('filterPh')}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="sf" type="search" autocomplete="off" placeholder="${t('filterPh')}"></label>
      <nav aria-label="${t('menu')}">
        <a class="sn-top" href="#/">${t('overviewNav')}</a>
        ${GROUPS.map(g => `<details class="sn-group" data-g="${g.id}" style="--c:${g.c}"><summary>${ticon(g.id)}<span>${esc(gname(g))}</span><small>${g.items.length}</small></summary>
          <div class="sn-items">${g.items.map(c => `<a href="#/p/${c.slug}" data-slug="${c.slug}" data-q="${esc(fold([c.name, c.slug, c.kw].join(' ')))}">${esc(nameOf(c))}</a>`).join('')}</div></details>`).join('')}
      </nav>`;
    // Groups stay closed; only the current page's group opens. A filter opens every group with a match.
    $('#sf').addEventListener('input', e => {
      const q = fold(e.target.value.trim());
      document.querySelectorAll('#sidenav [data-q]').forEach(a => { a.hidden = q && !a.dataset.q.includes(q); });
      document.querySelectorAll('#sidenav .sn-group').forEach(g => {
        g.hidden = !g.querySelector('[data-q]:not([hidden])');
        if (q) g.open = !g.hidden;
      });
      if (!q) syncSide();
    });
    syncSide();
  }
  function syncSide() {
    const m = location.hash.match(/^#\/p\/([\w-]+)/);
    document.querySelectorAll('#sidenav a').forEach(a => a.removeAttribute('aria-current'));
    const cur = m ? $(`#sidenav [data-slug="${m[1]}"]`) : $('#sidenav .sn-top');
    const grp = m && cur ? cur.closest('.sn-group') : null;
    document.querySelectorAll('#sidenav .sn-group').forEach(g => { g.open = g === grp; });
    if (cur) { cur.setAttribute('aria-current', 'page'); if (m) cur.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------- Home ---------- */
  const state = { q: '', skill: 'all', kind: 'all', tier: 'all' };

  function renderHome(anchor) {
    const counts = { pattern: 0, anti: 0, guide: 0 };
    CARDS.forEach(c => counts[c.kind]++);
    const L = t('lg'), tones = ['var(--llm)', 'var(--code)', 'var(--data)', 'var(--user)', 'var(--warn)'];
    $('#main').innerHTML = `
      <section class="intro">
        <h1>${t('introTitle')}</h1>
        <p>${t('introLead')}</p>
        <div class="stats"><span><b>${counts.pattern}</b> ${t('sPatterns')}</span><span><b>${counts.anti}</b> ${t('sAnti')}</span><span><b>${counts.guide}</b> ${t('sGuides')}</span></div>
        <div class="explorer">
          <div class="map-wrap">${ART._map(t('mapL'))}</div>
          <div class="panel" id="panel" aria-live="polite"></div>
        </div>
        <div class="legend" aria-label="${t('legendTitle')}"><span class="lbl">${t('legendTitle')}</span>${L.map((x, i) => `<span class="lg" style="--c:${tones[i]}" title="${esc(x[1])}"><i></i><b>${x[0]}</b><small>${x[1]}</small></span>`).join('')}</div>
      </section>

      <section class="section" id="start">
        <div class="section-head"><div class="eyebrow">${t('ladderEyebrow')}</div><h2>${t('ladderTitle')}</h2><p>${t('ladderLead')}</p></div>
        <div class="ladder">${LADDER.map((r, i) => {
          const c = r.slug && bySlug[r.slug];
          const col = `color-mix(in srgb, var(--data) ${100 - i * 13}%, var(--warn))`;
          const inner = `<span class="n">0${i}</span><b>${c ? r.short : r.n[lang]}</b><span>${r.d[lang]}</span>`;
          return c ? `<a class="rung" style="--h:${i};--c:${col}" href="#/p/${r.slug}">${inner}</a>` : `<div class="rung" style="--h:${i};--c:${col}">${inner}</div>`;
        }).join('')}</div>
        <div class="ladder-axis"><span>← ${t('axisLow')}</span><span>${t('axisHigh')} →</span></div>
      </section>

      <section class="section" id="catalog">
        <div class="section-head"><div class="eyebrow">${t('catEyebrow')}</div><h2>${t('catTitle')}</h2></div>
        <div class="filters">
          <label class="search"><span class="sr">${t('searchPh')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            <input id="q" type="search" autocomplete="off" placeholder="${t('searchPh')}" value="${esc(state.q)}"><kbd>/</kbd></label>
          <div class="chips" role="group" aria-label="${t('skill')}"><span class="lbl">${t('skill')}</span>${chip('skill', 'all', t('all'))}${SKILLS.map(s => chip('skill', s.id, s.name)).join('')}</div>
          <div class="chips" role="group" aria-label="${t('kind')}"><span class="lbl">${t('kind')}</span>${chip('kind', 'all', t('all'))}${chip('kind', 'pattern', t('kPattern'))}${chip('kind', 'anti', t('kAnti'))}${chip('kind', 'guide', t('kGuide'))}
            <span class="lbl" style="margin-left:10px">${t('tier')}</span>${['all', 'T0', 'T1', 'T2'].map(x => chip('tier', x, x === 'all' ? t('all') : x)).join('')}
            <span class="result-count" id="count" aria-live="polite"></span></div>
        </div>
        <div class="grid" id="grid"></div>
      </section>`;
    $('#q').addEventListener('input', e => { state.q = e.target.value; renderGrid(); });
    $('#main').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => {
      state[b.dataset.f] = b.dataset.v; syncChips(); renderGrid();
    }));
    renderGrid();
    wireMap();
    if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
    else window.scrollTo(0, 0);
  }
  /* Map (master) and panel (detail): a zone lists its patterns; a pattern expands into a preview. */
  let zoneSel = 'arch';
  function wireMap() {
    const map = $('.map-wrap svg');
    setPlaying(map, true);
    map.querySelectorAll('.zone').forEach(z => {
      // Chips sit inside the harness zone; stop the click so the harness does not take it.
      const pick = ev => { ev.stopPropagation(); zoneSel = z.dataset.zone; renderPanel(); };
      z.addEventListener('click', pick);
      z.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(ev); } });
    });
    renderPanel();
  }
  const zoneName = id => ZONES[id].length > 1 ? t('mapL')[id] : gname(GROUPS.find(g => g.id === ZONES[id][0]));
  function renderPanel() {
    const ids = ZONES[zoneSel], gs = ids.map(id => GROUPS.find(g => g.id === id)), one = gs.length === 1;
    const top = TOP_ZONES.includes(zoneSel) ? zoneSel : 'harness';
    document.querySelectorAll('.map-wrap .zone').forEach(z => {
      z.classList.toggle('on', z.dataset.zone === zoneSel);
      z.classList.toggle('ctx', z.dataset.zone !== zoneSel && !!z.querySelector(`.zone[data-zone="${zoneSel}"]`));
    });
    $('.map-wrap').dataset.sel = zoneSel;
    $('#panel').style.setProperty('--c', gs[0].c);
    const list = g => `<ul class="p-list">${g.items.map(c => `<li data-slug="${c.slug}">
        <button type="button" class="p-item" aria-expanded="false"><span>${esc(nameOf(c))}</span>${tierOf(c) ? `<small>${tierOf(c)}</small>` : ''}</button>
        <div class="p-more" hidden></div></li>`).join('')}</ul>`;
    $('#panel').innerHTML = `
      <div class="p-tabs" role="tablist">${TOP_ZONES.map(z => `<button type="button" role="tab" data-zone="${z}" aria-selected="${z === top}" style="--c:${GROUPS.find(g => g.id === ZONES[z][0]).c}"><i></i>${esc(zoneName(z))}</button>`).join('')}</div>
      <h2>${one ? ticon(gs[0].id, 22) : '<i></i>'}${esc(zoneName(zoneSel))}</h2>
      <p class="p-desc">${one ? gs[0].d[lang] : t('zoneD')[zoneSel]}</p>
      <div class="p-scroll">${one ? list(gs[0]) : gs.map(g => `<h3 class="p-sub" style="--c:${g.c}">${ticon(g.id, 16)}${esc(gname(g))}</h3>${list(g)}`).join('')}</div>`;
    $('#panel').querySelectorAll('[role="tab"]').forEach(b => b.addEventListener('click', () => { zoneSel = b.dataset.zone; renderPanel(); }));
    $('#panel').querySelectorAll('.p-item').forEach(b => b.addEventListener('click', () => togglePreview(b)));
  }
  function togglePreview(btn) {
    const li = btn.parentElement, open = btn.getAttribute('aria-expanded') === 'true';
    $('#panel').querySelectorAll('.p-item[aria-expanded="true"]').forEach(o => { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.hidden = true; });
    if (open) return;
    const c = bySlug[li.dataset.slug], e = ex(c), more = btn.nextElementSibling;
    more.innerHTML = `<p>${md(e ? e.g : c.summary)}</p>
      <div class="p-acts"><a class="btn sm" href="#/p/${c.slug}">${t('viewDetail')} →</a>
      <button type="button" class="btn sm ghost copy-btn">${COPY_ICON}<span>${t('copy')}</span></button></div>`;
    btn.setAttribute('aria-expanded', 'true'); more.hidden = false;
    wireCopy(more.querySelector('.copy-btn'), c);
  }

  function chip(f, v, label) {
    return `<button class="chip" type="button" data-f="${f}" data-v="${v}" aria-pressed="${state[f] === v}">${esc(label)}</button>`;
  }
  function syncChips() {
    document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', state[b.dataset.f] === b.dataset.v));
  }
  function matches(c) {
    if (state.skill !== 'all' && !c.skills.includes(state.skill)) return false;
    if (state.kind !== 'all' && c.kind !== state.kind) return false;
    if (state.tier !== 'all' && tierOf(c) !== state.tier) return false;
    if (!state.q.trim()) return true;
    const e = EX[c.slug] || {};
    const hay = fold([c.slug, c.name, c.kw, c.summary, c.role, c.meta.Aliases, c.meta.Domain, e.vi && e.vi.g, e.en && e.en.g].join(' '));
    return fold(state.q).split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  }
  function cardHTML(c, i) {
    const e = ex(c), sev = c.meta.Severity;
    return `<a class="card ${c.kind}" href="#/p/${c.slug}" style="--i:${i}">
      <div class="thumb">${art(c.slug)}</div>
      <div class="body">
        <div class="meta"><span class="tag k-${c.kind}">${t('kLabel')[c.kind]}</span>${tierOf(c) ? `<span class="tag">${tierOf(c)}</span>` : ''}${sev ? `<span class="tag ${sev === 'critical' ? 'sev-critical' : ''}">${esc(sev)}</span>` : ''}${c.role ? `<span class="tag">${esc(c.role)}</span>` : ''}</div>
        <h3>${esc(nameOf(c))}</h3>
        <p>${esc(plain(e ? e.g : c.summary))}</p>
      </div></a>`;
  }
  function renderGrid() {
    const items = ORDER.filter(matches);
    const grid = $('#grid');
    $('#count').textContent = t('results')(items.length);
    if (!items.length) { grid.innerHTML = `<div class="empty">${t('empty')}</div>`; return; }
    let html = '', i = 0;
    for (const g of GROUPS) {
      const cs = g.items.filter(c => items.includes(c));
      if (!cs.length) continue;
      html += `<div class="group-title" style="--c:${g.c}"><h3>${ticon(g.id, 20)}${esc(gname(g))}</h3><span>${g.d[lang]}</span></div>`;
      html += cs.map(c => cardHTML(c, i++)).join('');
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
    const seq = ++renderSeq;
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
          <span class="hint">${t('copyHint')}</span>
        </div>
      </header>
      <figure class="stage ${c.kind}">
        ${art(c.slug)}
        <figcaption class="stage-bar">
          <button class="ctrl" type="button" id="pp"></button>
          <button class="ctrl" type="button" id="rp"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('replay')}</button>
          <span class="key" role="group" aria-label="${t('focusHint')}" title="${t('focusHint')}">${t('lg').map((x, i) => `<button type="button" aria-pressed="false" data-tone="${TONES[i]}"><i style="--c:var(--${TONES[i]})"></i>${x[0]}</button>`).join('')}</span>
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
  function route() {
    document.body.classList.remove('nav-open');
    $('#menu').setAttribute('aria-expanded', 'false');
    syncSide();
    const h = location.hash.slice(1) || '/';
    const m = h.match(/^\/p\/([\w-]+)/);
    document.querySelectorAll('.nav a').forEach(a => a.removeAttribute('aria-current'));
    if (m) {
      if (bySlug[m[1]]) renderDetail(bySlug[m[1]]);
      else $('#main').innerHTML = `<div class="section"><div class="empty">${t('notFound')} <a href="#/">${t('home')}</a></div></div>`;
      return;
    }
    document.title = 'Agent Patterns · AI Agent Builder Skills';
    const anchor = { '/start': 'start', '/catalog': 'catalog' }[h];
    const navA = anchor && document.querySelector(`.nav a[href="#${h}"]`);
    if (navA) navA.setAttribute('aria-current', 'page');
    // Re-render home only when coming from another view; otherwise just scroll.
    if ($('#catalog')) { anchor ? document.getElementById(anchor).scrollIntoView() : window.scrollTo(0, 0); }
    else renderHome(anchor);
  }
  function applyLang() {
    document.documentElement.lang = lang;
    $('#lang').textContent = lang === 'vi' ? 'EN' : 'VI';
    $('#lang').setAttribute('aria-label', lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    renderSide();
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'vi' ? 'en' : 'vi'; localStorage.setItem('lang', lang); applyLang();
    const y = window.scrollY; $('#main').innerHTML = ''; route(); window.scrollTo(0, y);
  });
  $('#theme').addEventListener('click', () => {
    const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = th; localStorage.setItem('theme', th);
  });
  $('#menu').addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    $('#menu').setAttribute('aria-expanded', String(open));
    if (open) $('#sf').focus();
  });
  $('#scrim').addEventListener('click', () => { document.body.classList.remove('nav-open'); $('#menu').setAttribute('aria-expanded', 'false'); });
  document.addEventListener('keydown', e => {
    const q = $('#q') || $('#sf');
    if (e.key === '/' && document.activeElement !== q && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    if (e.key === 'Escape') {
      if (document.body.classList.contains('nav-open')) { document.body.classList.remove('nav-open'); $('#menu').setAttribute('aria-expanded', 'false'); }
      else if ($('#q') && document.activeElement === $('#q')) { $('#q').value = ''; state.q = ''; renderGrid(); }
    }
  });
  window.addEventListener('hashchange', route);
  applyLang();
  route();
})();
