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
      skip: 'Bỏ qua tới nội dung', navStart: 'Bắt đầu', navCatalog: 'Danh mục', menu: 'Mục lục',
      footNote: 'Nội dung lấy từ các card trong <code>skills/*/references</code>.',
      introTitle: 'Agent Patterns',
      introLead: 'Tra cứu các pattern trong bộ AI Agent Builder Skills. Mỗi trang có hình minh hoạ, phần giải thích ngắn, các bước áp dụng và toàn bộ nội dung card. Nút <b>Sao chép prompt</b> giúp bạn mang card vào cuộc trò chuyện với AI.',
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
      skip: 'Skip to content', navStart: 'Start here', navCatalog: 'Catalog', menu: 'Contents',
      footNote: 'Content comes from the cards in <code>skills/*/references</code>.',
      introTitle: 'Agent Patterns',
      introLead: 'A reference for the patterns in AI Agent Builder Skills. Each page has an illustration, a short explanation, steps to apply it, and the full card. The <b>Copy prompt</b> button takes the card into your chat with an AI.',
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
    { id: 'agent-system-audit', c: 'var(--warn)', name: 'System audit', d: { vi: 'Rà soát bảo mật và độ tin cậy.', en: 'Security and reliability review.' } }
  ];
  const skillOf = id => SKILLS.find(s => s.id === id) || SKILLS[0];
  // Catalog chapters: owning skill for patterns and guides, one chapter for anti-patterns.
  const GROUPS = SKILLS.map(s => ({ ...s, items: LIST.filter(c => c.skill === s.id && c.kind !== 'anti') }))
    .concat([{ id: 'anti', c: 'var(--warn)', name: 'Anti-patterns', d: { vi: 'Những cách làm hay gặp nhưng gây lỗi.', en: 'Common approaches that cause failures.' }, items: LIST.filter(c => c.kind === 'anti') }])
    .filter(g => g.items.length);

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
        ${GROUPS.map(g => `<div class="sn-group" style="--c:${g.c}"><div class="sn-title"><i></i>${esc(g.name)}</div>
          ${g.items.map(c => `<a href="#/p/${c.slug}" data-slug="${c.slug}" data-q="${esc(fold(c.name + ' ' + c.slug))}">${esc(nameOf(c))}</a>`).join('')}</div>`).join('')}
      </nav>`;
    $('#sf').addEventListener('input', e => {
      const q = fold(e.target.value.trim());
      document.querySelectorAll('#sidenav [data-q]').forEach(a => { a.hidden = q && !a.dataset.q.includes(q); });
      document.querySelectorAll('#sidenav .sn-group').forEach(g => { g.hidden = !g.querySelector('[data-q]:not([hidden])'); });
    });
    syncSide();
  }
  function syncSide() {
    const m = location.hash.match(/^#\/p\/([\w-]+)/);
    document.querySelectorAll('#sidenav a').forEach(a => a.removeAttribute('aria-current'));
    const cur = m ? $(`#sidenav [data-slug="${m[1]}"]`) : $('#sidenav .sn-top');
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
    if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
    else window.scrollTo(0, 0);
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
    const hay = fold([c.slug, c.name, c.summary, c.role, c.meta.Aliases, c.meta.Domain, e.vi && e.vi.g, e.en && e.en.g].join(' '));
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
    const items = LIST.filter(matches);
    const grid = $('#grid');
    $('#count').textContent = t('results')(items.length);
    if (!items.length) { grid.innerHTML = `<div class="empty">${t('empty')}</div>`; return; }
    // Group into chapters when no skill filter is set.
    let html = '', i = 0;
    const groups = state.skill === 'all' ? GROUPS.map(g => [g, g.items.filter(c => items.includes(c))]) : [[null, items]];
    for (const [g, cs] of groups) {
      if (!cs.length) continue;
      if (g) html += `<div class="group-title" style="--c:${g.c}"><h3><i></i>${esc(g.name)}</h3><span>${g.d[lang]}</span></div>`;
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
    const e = ex(c), base = baseOf(c), sk = c.kind === 'anti' ? GROUPS[GROUPS.length - 1] : skillOf(c.skill);
    const idx = LIST.indexOf(c), prev = LIST[idx - 1], next = LIST[idx + 1];
    const m = c.meta, sev = m.Severity, src = `${base}${c.slug}.md`;

    const relGroups = [[t('pairs'), list(m['Pairs with'])], [t('requires'), list(m.Requires)], [t('conflicts'), list(m['Conflicts with'])],
      [t('fixes'), list(m['Fix Patterns'])], [t('fixedBy'), CARDS.filter(a => a.kind === 'anti' && list(a.meta['Fix Patterns']).includes(c.slug)).map(a => a.slug)]]
      .filter(g => g[1].length);
    const relHTML = relGroups.map(([lbl, slugs]) => `<div class="rl">${lbl}</div>${slugs.map(s => {
      const r = bySlug[s];
      return `<a href="#/p/${s}" style="--c:${r.kind === 'anti' ? 'var(--warn)' : skillOf(r.skill).c}"><i></i>${esc(nameOf(r))}</a>`;
    }).join('')}`).join('');

    $('#main').innerHTML = `<article class="detail">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">${t('home')}</a><span>/</span><a href="#/catalog">${esc(sk.name)}</a><span>/</span><span aria-current="page">${esc(nameOf(c))}</span></nav>
      <header class="d-head">
        <div class="meta"><span class="tag k-${c.kind}">${t('kLabel')[c.kind]}</span>${tierOf(c) ? `<span class="tag">${tierOf(c)}</span>` : ''}${c.role ? `<span class="tag">${esc(c.role)}</span>` : ''}${m.Domain && m.Domain !== c.role ? `<span class="tag">${esc(m.Domain)}</span>` : ''}${sev ? `<span class="tag ${sev === 'critical' ? 'sev-critical' : ''}">${t('sev')}: ${esc(sev)}</span>` : ''}${m.Maturity ? `<span class="tag">${esc(m.Maturity)}</span>` : ''}</div>
        <h1>${esc(nameOf(c))}</h1>
        <p class="sum" id="sum">${lang === 'en' ? md(c.summary, base) : ''}</p>
        ${m.Aliases && m.Aliases !== 'none' ? `<div class="aka">${t('aka')}: ${esc(m.Aliases)}</div>` : ''}
        <div class="actions">
          <button class="btn primary" type="button" id="copy" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>
            <span>${t('copy')}</span></button>
          <span class="hint">${t('copyHint')}</span><span class="sr" id="copy-live" aria-live="polite"></span>
        </div>
      </header>
      <figure class="stage ${c.kind}">
        ${art(c.slug)}
        <figcaption class="stage-bar">
          <button class="ctrl" type="button" id="pp"></button>
          <button class="ctrl" type="button" id="rp"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('replay')}</button>
          <span class="key">${t('lg').map((x, i) => `<span><i style="--c:${['var(--llm)', 'var(--code)', 'var(--data)', 'var(--user)', 'var(--warn)'][i]}"></i>${x[0]}</span>`).join('')}</span>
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
    document.title = `${nameOf(c)} · Agent Patterns`;
    window.scrollTo(0, 0);

    const l = lang;
    loadMd(l, c.slug).then(raw => {
      if (seq !== renderSeq) return;
      fillBody(c, parseCard(raw), e, base);
      const body = l === 'vi' ? `# ${c.name} (\`${c.slug}\`)\n\n${raw.trim()}\n` : raw;
      wireCopy(`${I[l].prompt[c.kind](c.slug)}\n\n---\n\n${body}`);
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
      add('deep', t('deep'), `<div class="deep">${deep.map(([ti, h], i) =>
        `<details ${i < 2 ? 'open' : ''}><summary>${esc(ti)}</summary><div class="inner">${h}</div></details>`).join('')}</div>`);
    }
    $('#dmain').innerHTML = secs.join('');
    $('#toc').innerHTML = toc.map(([id, ti]) => `<a href="#${id}" data-anchor="${id}">${ti}</a>`).join('');
    // In-page anchors must not change the hash, which drives routing.
    $('#toc').querySelectorAll('[data-anchor]').forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault(); document.getElementById(a.dataset.anchor).scrollIntoView();
    }));
  }

  function wireCopy(text) {
    const b = $('#copy'), label = $('#copy span'), live = $('#copy-live');
    b.disabled = false;
    let timer;
    b.addEventListener('click', () => {
      navigator.clipboard.writeText(text).then(() => {
        label.textContent = t('copied'); b.classList.add('done'); live.textContent = t('copied');
      }, () => { label.textContent = t('copyFail'); live.textContent = t('copyFail'); });
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = t('copy'); b.classList.remove('done'); }, 2200);
    });
  }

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
