/* RAG illustrations (rag-design skill). Same grammar as art.js:
   llm = model proposes, code = pipeline enforces, data = documents/evidence, user = people, warn = risk. */
(() => {
  'use strict';
  const A = window.ART, K = window.ARTKIT;
  const { svg, tx, cap, box, circ, dia, db, e, pk, pkg, lp, win, glow, ok, no, lock, barW, code, pill } = K;
  // Document page with a folded corner.
  const page = (x, y, w, h, tone = 'data') => `<g class="n ${tone}"><path d="M${x} ${y}h${w - 12}l12 12v${h - 12}h${-w}z"/></g>`;
  const bar = (x, y, w, h, cls = 'fill-line', op = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(3, h / 2)}" class="${cls}" opacity="${op}"/>`;
  const divider = `<path d="M320 40V340" class="e" style="stroke-dasharray:3 6"/>`;

  /* ---------- Stage 0: base ---------- */
  A['rag-baseline'] = () => {
    const T = 9;
    let b = cap(320, 22, 'BASELINE FIRST · MEASURE, THEN UPGRADE');
    b += `<g class="n ghost"><rect x="130" y="40" width="380" height="30" rx="15"/></g>` + tx(320, 56, 'small, stable corpus? inline it and skip retrieval', 'sb');
    b += box(14, 100, 88, 60, 'Query', 'user') + box(126, 100, 120, 60, 'Hybrid', 'code', 'BM25 + vector') + box(270, 100, 104, 60, 'Rerank', 'code', 'top-k');
    b += box(398, 100, 104, 60, 'Answer', 'llm', 'cites [1] [2]') + box(526, 100, 100, 60, 'Check', 'code', 'ids in context');
    [['M102 130H124', 'user'], ['M246 130H268', 'code'], ['M374 130H396', 'code'], ['M502 130H524', 'llm']].forEach(([d, tn], i) => { b += e(d) + pk(d, T, .03 + i * .1, .1 + i * .1, tn); });
    b += win(ok(612, 100), T, .42, .98);
    b += `<g class="n mute"><rect x="14" y="196" width="612" height="148" rx="12"/></g>` + tx(30, 218, 'golden set · real queries · scored per index version', 'sb l');
    b += `<path class="e data fl" d="M576 160V194"/>`;
    [['recall@k on answerable', .5], ['no-answer abstention', .58], ['citation support', .66]].forEach(([l, a], i) => {
      const y = 246 + i * 28;
      b += tx(30, y, l, 'mono l') + bar(230, y - 6, 300, 12, 'fill-line', .5) + barW(230, y - 6, 220 + i * 20, 12, T, a, a + .12, 'fill-data');
    });
    b += tx(30, 330, 'restricted chunks in context', 'mono l') + tx(232, 330, '= 0', 'mono l t-data') + win(ok(276, 330, .8), T, .8, .98);
    return svg(b, 'RAG baseline: hybrid retrieval, rerank, cited answer and check, measured on a golden set before any upgrade');
  };

  /* ---------- Stage 1: ingest and index ---------- */
  A['document-ingestion'] = () => {
    const T = 10;
    let b = cap(320, 22, 'PARSE · TAG EVERY CHUNK · VERSIONED INDEX · DELETES PROPAGATE');
    b += page(24, 62, 70, 92) + K.lines(34, 86, 46, 5, 11) + tx(59, 170, 'sources', 'sb');
    b += box(120, 80, 108, 56, 'Parse', 'code', 'layout · OCR');
    b += `<g class="n data"><rect x="254" y="44" width="182" height="126" rx="10"/></g>` +
      code(266, 64, ['chunk #4812', ['source: hr/leave.pdf', 't-data'], 'version: 3', ['acl: [hr, managers]', 't-code'], 'section: 2.1'], 20);
    b += db(486, 40, 96, 62, 'index v7', 'data', 'live') + db(486, 122, 96, 62, 'index v8', 'code', 're-embed');
    const p1 = 'M94 108H118', p2 = 'M228 108H252', p3 = 'M436 152H484', swap = 'M584 153C616 153 616 71 584 71';
    b += e(p1) + e(p2) + e(p3, 'code') + `<path class="e fl" d="${swap}" marker-end="url(#H)"/>` + tx(534, 204, 'swap after evals pass', 'sb');
    b += pk(p1, T, .02, .08, 'data') + pk(p2, T, .1, .16, 'data') + pk(p3, T, .2, .28, 'code') + glow(486, 122, 96, 62, T, .3, .48, 'code') + pk(swap, T, .48, .58, 'code');
    b += box(24, 246, 150, 52, 'leave-2019.pdf', 'warn', 'deleted at source') + box(220, 246, 130, 52, 'Tombstone', 'code', 'id + version');
    const d1 = 'M174 272H218', d2 = 'M350 272H452C468 272 468 71 484 71', d3 = 'M350 272H452C468 272 468 153 484 153';
    b += e(d1, 'warn') + e(d2, 'code') + e(d3, 'code') + pk(d1, T, .62, .68, 'warn') + pk(d2, T, .7, .82, 'code') + pk(d3, T, .7, .82, 'code');
    b += win(ok(520, 262) + tx(574, 290, 'removed from both', 'sb'), T, .84, .99);
    b += tx(320, 334, 'each query logs the index version it read', 'sb');
    return svg(b, 'Document ingestion: parse, attach source, version and ACL to each chunk, re-embed into a new index and swap, propagate deletions');
  };

  A['chunking-strategy'] = () => {
    const T = 8;
    // One document: heading, prose, heading, table, heading, prose.
    const doc = cx => {
      const x = cx - 80;
      let s = `<g class="n mute"><rect x="${x}" y="52" width="160" height="236" rx="8"/></g>`;
      s += bar(x + 12, 66, 90, 8, 'fill-data') + K.lines(x + 12, 84, 130, 4, 11);
      s += bar(x + 12, 138, 70, 8, 'fill-data');
      s += `<rect x="${x + 12}" y="154" width="136" height="54" rx="4" fill="none" class="stroke-mute" stroke-width="1.4"/><path d="M${x + 12} 172h136M${x + 12} 190h136M${x + 57} 154v54M${x + 102} 154v54" class="stroke-mute" stroke-width="1"/>`;
      s += bar(x + 12, 220, 80, 8, 'fill-data') + K.lines(x + 12, 238, 130, 4, 11);
      return s;
    };
    const cut = (cx, y, tone) => `<path d="M${cx - 92} ${y}h184" class="stroke-${tone}" stroke-width="2.2" stroke-dasharray="6 4"/>`;
    let b = cap(110, 34, 'FIXED SIZE') + cap(320, 34, 'BY STRUCTURE') + cap(530, 34, 'LATE CHUNKING');
    b += doc(110) + doc(320) + doc(530);
    [118, 181, 244].forEach((y, i) => { b += win(cut(110, y, 'warn'), T, .05 + i * .05, .98); });
    b += win(`<g class="shake">${no(190, 181, .8)}</g>`, T, .2, .98) + tx(110, 310, 'cuts through the table', 'mono t-warn');
    [131, 213].forEach((y, i) => { b += win(cut(320, y, 'code'), T, .3 + i * .05, .98); });
    b += win(ok(400, 131, .8), T, .42, .98) + tx(320, 310, 'splits at headings', 'mono t-code');
    b += glow(450, 52, 160, 236, T, .5, .66, 'llm', 10) + win(tx(530, 46, 'embed whole doc', 'sb'), T, .5, .66);
    [131, 213].forEach(y => { b += win(cut(530, y, 'data'), T, .66, .98); });
    [92, 172, 254].forEach((y, i) => { b += win(`<circle cx="626" cy="${y}" r="7" class="fill-data"/>`, T, .7 + i * .04, .98); });
    b += tx(530, 310, 'then pool per chunk', 'mono t-data') + tx(530, 330, 'needs long-context embedder', 'sb');
    return svg(b, 'Chunking strategy: fixed-size cuts split tables, structure-aware cuts follow headings, late chunking embeds the whole document then pools per chunk');
  };

  A['contextual-chunks'] = () => {
    const T = 9;
    let b = cap(160, 22, 'CONTEXTUAL RETRIEVAL') + cap(480, 22, 'SMALL-TO-BIG') + divider;
    b += `<g class="n mute"><rect x="20" y="44" width="280" height="40" rx="8"/></g>` + tx(160, 64, 'raw: "Revenue grew 3% QoQ."', 'mono');
    b += box(110, 106, 100, 52, 'LLM', 'llm', 'reads the doc') + e('M160 84V104') + e('M160 158V180', 'llm');
    b += `<g class="n data"><rect x="20" y="182" width="280" height="56" rx="8"/></g>` + tx(160, 202, 'ACME 10-Q, Q2 2023, revenue:', 'mono t-llm') + tx(160, 222, '"Revenue grew 3% QoQ."', 'mono');
    b += pill(40, 266, 110, 'embed', 'code') + pill(170, 266, 110, 'BM25', 'code') + e('M120 238L96 264', 'code') + e('M200 238L224 264', 'code');
    b += pk('M160 84V104', T, .02, .08, 'data') + pk('M160 158V180', T, .14, .22, 'llm') + glow(20, 182, 280, 56, T, .22, .4, 'llm', 10);
    b += tx(160, 316, 'one model call per chunk', 'sb') + tx(160, 334, 'cache the document prompt', 'sb');
    b += `<g class="n mute"><rect x="348" y="44" width="276" height="196" rx="10"/></g>` + tx(362, 62, '§4 Refund policy (parent)', 'sb l');
    [76, 114, 152, 190].forEach((y, i) => { b += `<g class="n data"><rect x="362" y="${y}" width="248" height="30" rx="6"/></g>` + tx(486, y + 15, i === 1 ? 'child: "30 days, receipt"' : `child ${i + 1}`, 'sb'); });
    b += glow(362, 114, 248, 30, T, .45, .6, 'code', 8) + glow(348, 44, 276, 196, T, .6, .8, 'data', 12);
    b += box(372, 272, 228, 52, 'Context ← whole §4', 'data', 'dedupe repeated parents') + e('M486 240V270', 'data') + pk('M486 240V270', T, .72, .82, 'data');
    return svg(b, 'Contextual chunks: a model prefixes each chunk with document context; small child chunks are searched and the parent section is returned');
  };

  A['summary-tree-index'] = () => {
    const T = 9;
    let b = cap(320, 22, 'RAPTOR · CLUSTER, SUMMARIZE, REPEAT · SEARCH EVERY LEVEL');
    const L0 = [173, 231, 289, 347, 405, 463, 521, 579], L1 = [202, 318, 434, 550], L2 = [260, 492], R = 376;
    L0.forEach((cx, i) => { b += `<path class="e" d="M${cx} 290L${L1[i >> 1]} 240" style="opacity:.4"/>`; });
    L1.forEach((cx, i) => { b += `<path class="e" d="M${cx} 210L${L2[i >> 1]} 160" style="opacity:.4"/>`; });
    L2.forEach(cx => { b += `<path class="e" d="M${cx} 130L${R} 92" style="opacity:.4"/>`; });
    L0.forEach((cx, i) => { b += box(cx - 23, 290, 46, 26, `c${i + 1}`, 'data', '', 6); });
    L1.forEach(cx => { b += box(cx - 40, 210, 80, 30, 'summary', 'llm', '', 8); });
    L2.forEach(cx => { b += box(cx - 55, 130, 110, 30, 'summary', 'llm', '', 8); });
    b += box(R - 70, 60, 140, 32, 'root summary', 'llm', '', 8);
    b += box(14, 140, 112, 60, 'Query', 'user', '"main themes?"');
    const q = 'M126 160C170 160 180 145 203 145';
    b += e(q, 'user') + pk(q, T, .05, .2, 'user') + glow(205, 130, 110, 30, T, .2, .9, 'llm', 8);
    [173, 231, 289, 347].forEach((cx, i) => { b += win(`<path class="e data fl" d="M260 160C260 230 ${cx} 240 ${cx} 288"/>`, T, .35 + i * .04, .9); });
    b += win(tx(320, 340, 'the answer cites leaf chunks, never a summary alone', 'mono t-data'), T, .5, .9);
    b += tx(560, 66, 'rebuild cost grows', 'sb') + tx(560, 82, 'with every update', 'sb');
    return svg(b, 'Summary tree index: chunks are clustered and summarized level by level; a thematic query hits a summary node that cites its leaf chunks');
  };

  A['knowledge-graph-retrieval'] = () => {
    const T = 10;
    let b = cap(320, 22, 'EXTRACT ENTITIES → GRAPH WITH SOURCES → TRAVERSE');
    [60, 126, 192].forEach(y => { b += page(20, y, 56, 50) + K.lines(28, y + 16, 34, 3, 9); });
    b += box(104, 118, 84, 60, 'LLM', 'llm', 'extract');
    b += e('M76 85C92 85 92 130 102 136') + e('M76 151H102') + e('M76 217C92 217 92 170 102 164') + e('M188 148H226', 'llm');
    b += `<g class="n ghost"><rect x="236" y="40" width="196" height="200" rx="70"/></g><g class="n ghost"><rect x="420" y="50" width="206" height="220" rx="70"/></g>`;
    b += tx(300, 54, 'community summary', 'sb') + tx(523, 262, 'community summary', 'sb');
    const N = { A: [282, 92], B: [384, 72], C: [470, 128], D: [304, 196], E: [436, 214], F: [566, 226], G: [574, 96] };
    const ed = [['A', 'B'], ['B', 'C'], ['A', 'D'], ['D', 'E'], ['E', 'C'], ['E', 'F'], ['C', 'G']];
    ed.forEach(([p, q]) => { b += `<path class="e llm" d="M${N[p][0]} ${N[p][1]}L${N[q][0]} ${N[q][1]}" style="opacity:.5"/>`; });
    const names = { A: 'Acme', B: 'Bolt', C: 'Cora', D: 'Dyna', E: 'Eon', F: 'Fyx', G: 'Gale' };
    Object.entries(N).forEach(([k, [x, y]]) => { b += circ(x, y, 24, names[k], 'data'); });
    const path = 'M282 92L304 196L436 214L566 226';
    b += win(`<path d="${path}" fill="none" class="stroke-user" stroke-width="4" opacity=".5"/>`, T, .35, .9) + pk(path, T, .35, .6, 'user', 7);
    b += `<path class="e data fl" d="M370 206C260 250 150 250 78 222"/>` + tx(222, 262, 'every edge keeps its source chunk ids', 'sb');
    b += box(20, 290, 220, 48, '', 'user') + tx(130, 314, 'How is Acme tied to Fyx?', 'mono');
    b += win(tx(450, 320, 'Acme → Dyna → Eon → Fyx', 'mono t-user'), T, .6, .95);
    return svg(b, 'Knowledge graph retrieval: a model extracts entities and relations with source links; a query traverses the graph');
  };

  A['multimodal-retrieval'] = () => {
    const T = 9;
    let b = cap(320, 22, 'TWO ROUTES FOR TABLES, CHARTS AND SCANNED PAGES');
    b += `<g class="n mute"><rect x="20" y="86" width="120" height="170" rx="8"/></g>` + K.lines(32, 102, 90, 2, 10);
    b += `<rect x="32" y="128" width="96" height="44" rx="3" fill="none" class="stroke-mute" stroke-width="1.3"/><path d="M32 143h96M32 158h96M64 128v44M96 128v44" class="stroke-mute" stroke-width="1"/>`;
    [[38, 24], [56, 38], [74, 18], [92, 32], [110, 44]].forEach(([x, h]) => { b += bar(x, 240 - h, 12, h, 'fill-data'); });
    const t1 = 'M140 140C160 140 160 85 178 85', b1 = 'M140 210C160 210 160 255 178 255';
    b += e(t1) + box(180, 60, 112, 50, 'Convert', 'code', 'OCR · caption') + e('M292 85H318') + box(320, 60, 112, 50, 'Text index', 'data') + e('M432 85H458') + box(460, 60, 164, 50, 'Text LLM', 'llm');
    b += tx(376, 134, 'cheap · layout lost', 'mono t-warn');
    b += e(b1) + box(180, 230, 112, 50, 'Page image', 'code', 'patch vectors') + e('M292 255H318') + box(320, 230, 112, 50, 'Page index', 'data', 'ColPali-style') + e('M432 255H458') + box(460, 230, 164, 50, 'Vision LLM', 'llm', 'reads the page');
    b += tx(376, 304, 'keeps layout · more storage', 'mono t-data');
    b += pk(t1, T, .02, .1, 'data') + pk('M292 85H318', T, .12, .18, 'data') + pk('M432 85H458', T, .2, .28, 'data');
    b += pk(b1, T, .4, .48, 'data') + pk('M292 255H318', T, .5, .56, 'data') + pk('M432 255H458', T, .58, .66, 'data');
    b += tx(320, 340, 'audio and video: transcribe with timestamps, retrieve segments', 'sb');
    return svg(b, 'Multimodal retrieval: convert pages to text, or embed page images and answer with a vision model');
  };

  /* ---------- Stage 2: query ---------- */
  A['query-transformation'] = () => {
    const T = 10;
    let b = cap(320, 22, 'REWRITE · DECOMPOSE · HyDE · MULTI-QUERY → FUSE');
    b += `<g class="n mute"><rect x="14" y="238" width="200" height="30" rx="8"/></g>` + tx(114, 253, 'history: "app v2.3 update"', 'sb');
    b += box(14, 172, 200, 56, '', 'user') + tx(114, 200, '"why won\'t it sync?"', 'mono');
    b += box(240, 172, 80, 56, 'LLM', 'llm', 'rewrite') + e('M214 200H238');
    const V = [['original, kept', 'user'], ['"sync fails after v2.3"', 'llm'], ['"v2.3 sync error codes"', 'llm'], ['HyDE: draft answer', 'llm']];
    V.forEach(([l, tn], i) => {
      const y = 56 + i * 58;
      b += `<g class="n ${tn}"><rect x="344" y="${y}" width="190" height="34" rx="17"/></g>` + tx(439, y + 17, l, 'mono');
      const from = i === 0 ? `M114 172C114 ${y + 17} 300 ${y + 17} 342 ${y + 17}` : `M320 200C332 200 332 ${y + 17} 342 ${y + 17}`;
      b += e(from, tn) + pk(from, T, .08 + i * .05, .2 + i * .05, tn, 5);
      const to = `M534 ${y + 17}C548 ${y + 17} 548 200 556 200`;
      b += e(to, 'code') + pk(to, T, .45 + i * .03, .55 + i * .03, 'code', 4);
    });
    b += box(558, 170, 68, 60, 'RRF', 'code', 'fuse');
    b += tx(320, 300, 'code: ≤ 4 variants · same ACL filter on each · all logged', 'sb');
    b += tx(320, 324, 'risk: a rewrite drifts from intent → keep the original', 'mono t-warn');
    return svg(b, 'Query transformation: a model rewrites, decomposes, or drafts a hypothetical answer; code caps variants and fuses results with the original');
  };

  /* ---------- Stage 3: retrieval ---------- */
  A['hybrid-search'] = () => {
    const T = 9;
    let b = cap(320, 22, 'FILTER FIRST · TWO RETRIEVERS · RECIPROCAL RANK FUSION');
    b += box(14, 140, 110, 60, '', 'user') + tx(69, 160, '"E1043', 'mono') + tx(69, 180, 'won\'t pair"', 'mono');
    b += box(150, 130, 92, 80, 'Filter', 'code', 'acl · tenant') + lock(196, 120);
    const list = (y, title, rows) => `<g class="n code"><rect x="270" y="${y}" width="150" height="118" rx="10"/></g>` + tx(345, y + 18, title) +
      rows.map((r, i) => tx(284, y + 44 + i * 24, r, 'mono l')).join('');
    b += list(40, 'BM25', ['1  KB-77 "E1043"', '2  KB-12', '3  KB-40']) + list(200, 'Vector', ['1  KB-90 "pairing"', '2  KB-77', '3  KB-31']);
    b += glow(278, 76, 134, 20, T, .4, .9, 'data', 6) + glow(278, 260, 134, 20, T, .4, .9, 'data', 6);
    const pq = 'M124 170H148', pa = 'M242 160C256 160 254 99 268 99', pb = 'M242 180C256 180 254 259 268 259', ra = 'M420 99C436 99 436 160 448 160', rb = 'M420 259C436 259 436 180 448 180';
    b += e(pq, 'user') + e(pa, 'code') + e(pb, 'code') + e(ra, 'code') + e(rb, 'code');
    b += pk(pq, T, .02, .08, 'user') + pk(pa, T, .1, .2, 'code') + pk(pb, T, .1, .2, 'code') + pk(ra, T, .26, .36, 'data') + pk(rb, T, .26, .36, 'data');
    b += box(450, 130, 80, 80, 'RRF', 'code') + tx(490, 230, 'Σ 1/(60 + rank)', 'mono') + e('M530 170H550', 'data') + pk('M530 170H550', T, .4, .46, 'data');
    b += `<g class="n data"><rect x="552" y="100" width="76" height="140" rx="10"/></g>`;
    ['KB-77', 'KB-90', 'KB-12', 'KB-40'].forEach((s, i) => { b += win(tx(590, 124 + i * 28, s, 'mono'), T, .46 + i * .04, .98); });
    b += tx(590, 258, 'in both → #1', 'sb');
    b += tx(160, 334, 'restricted chunks never become candidates', 'mono t-code');
    return svg(b, 'Hybrid search: permission filters inside both retrievers, BM25 and vector results fused by reciprocal rank');
  };

  A['adaptive-retrieval'] = () => {
    const T = 10;
    let b = cap(320, 22, 'ROUTE EACH QUERY TO THE DEPTH IT NEEDS');
    b += box(14, 150, 90, 60, 'Query', 'user') + dia(168, 180, 42, 'code') + tx(168, 180, 'route', 'sb');
    b += box(260, 46, 190, 48, 'No retrieval', 'mute', '"thanks!" · "2 + 2"') + box(260, 156, 190, 48, 'Single pass', 'code', '"refund window?"') + box(260, 266, 190, 48, 'Multi-hop', 'llm', '"who approved X\'s budget?"');
    b += box(530, 150, 96, 60, 'Answer', 'llm');
    const q = 'M104 180H124', r1 = 'M210 180C232 180 232 70 258 70', r2 = 'M210 180H258', r3 = 'M210 180C232 180 232 290 258 290';
    const a1 = 'M450 70C490 70 500 168 528 170', a2 = 'M450 180H528', a3 = 'M450 290C490 290 500 192 528 190';
    const hop = 'M450 302C492 302 492 342 355 342C226 342 226 302 258 302';
    [q, r1, r2, r3, a1, a2, a3].forEach(d => { b += e(d); });
    b += e(hop, 'llm');
    b += pk(q, T, .02, .06, 'user') + pk(r1, T, .08, .14, 'code') + pk(a1, T, .14, .2, 'code');
    b += pk(q, T, .26, .3, 'user') + pk(r2, T, .32, .38, 'code') + pk(a2, T, .4, .46, 'data');
    b += pk(q, T, .52, .56, 'user') + pk(r3, T, .58, .64, 'code') + pk(hop, T, .64, .74, 'llm') + pk(hop, T, .74, .84, 'llm') + pk(a3, T, .86, .94, 'data');
    ['hop 1 / 3', 'hop 2 / 3', 'stop: same evidence'].forEach((s, i) => { b += win(tx(560, 250, s, 'mono t-llm'), T, .64 + i * .1, .73 + i * .1); });
    return svg(b, 'Adaptive retrieval: each query is routed to no retrieval, one pass, or a bounded multi-hop loop');
  };

  /* ---------- Stage 4: post-retrieval ---------- */
  A['reranking-and-compression'] = () => {
    const T = 9;
    let b = cap(320, 22, 'WIDE RECALL → RERANK → SMALL TOP-K → TRIM TO BUDGET');
    for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) b += `<rect x="${20 + c * 16}" y="${60 + r * 16}" width="12" height="10" rx="2" class="${r === 3 && c === 7 ? 'fill-data' : 'fill-line'}"/>`;
    b += tx(98, 154, '50 candidates', 'sb');
    b += box(200, 84, 112, 60, 'Rerank', 'llm', 'cross-encoder') + e('M180 114H198') + e('M312 114H338', 'data');
    [['KB-77', '0.94', 'data'], ['KB-12', '0.81', 'mute'], ['KB-40', '0.66', 'mute'], ['KB-31', '0.52', 'mute'], ['KB-90', '0.47', 'mute']].forEach(([id, s, tn], i) => {
      b += win(`<g class="n ${tn}"><rect x="340" y="${58 + i * 24}" width="120" height="20" rx="5"/></g>` + tx(350, 68 + i * 24, `${id} · ${s}`, 'mono l'), T, .2 + i * .03, .98);
    });
    b += tx(400, 186, 'top-k = 5', 'sb');
    b += box(490, 84, 136, 60, 'Compress', 'llm', 'query-relevant only') + e('M460 114H488', 'data');
    b += pk('M180 114H198', T, .05, .12, 'data') + pk('M312 114H338', T, .16, .22, 'data') + pk('M460 114H488', T, .4, .48, 'data');
    b += tx(30, 236, 'context budget', 'mono l') + `<rect x="160" y="226" width="440" height="20" rx="6" fill="none" class="stroke-mute" stroke-width="1.6"/>` + barW(162, 228, 300, 16, T, .5, .7, 'fill-data');
    b += win(tx(380, 270, 'each kept sentence keeps its source id', 'sb'), T, .7, .98);
    b += tx(320, 320, 'check: negations and conditions survive the trim', 'mono t-warn');
    return svg(b, 'Reranking and compression: fifty candidates are reranked, a small top-k is kept and trimmed to the context budget');
  };

  A['corrective-retrieval'] = () => {
    const T = 10;
    let b = cap(320, 22, 'GRADE THE RETRIEVED SET BEFORE ANSWERING');
    b += box(14, 150, 96, 60, 'Retrieve', 'code') + dia(184, 180, 42, 'llm') + tx(184, 180, 'grade', 'sb');
    b += box(266, 46, 156, 48, 'correct', 'data', 'refine passages') + box(266, 156, 156, 48, 'ambiguous', 'mute', 'refine + fallback') + box(266, 266, 156, 48, 'incorrect', 'warn', 'fallback');
    b += box(526, 46, 100, 60, 'Answer', 'llm');
    ['other index', 'ask the user', 'abstain'].forEach((s, i) => { b += pill(470, 230 + i * 32, 140, s, i === 2 ? 'mute' : 'code', 26); });
    const g = 'M110 180H140', c1 = 'M226 180C246 180 246 70 264 70', c2 = 'M226 180H264', c3 = 'M226 180C246 180 246 290 264 290';
    const toA = 'M422 70H524', f1 = 'M422 290C446 290 446 243 468 243', f2 = 'M422 290C446 290 446 275 468 275', f3 = 'M422 290C446 290 446 307 468 307';
    [g, c1, c2, c3, toA, f1, f2, f3].forEach(d => { b += e(d); });
    b += `<path class="e fl" d="M344 156V96" style="opacity:.5"/><path class="e fl" d="M422 186C446 186 446 270 468 275" style="opacity:.5"/>`;
    b += pk(g, T, .02, .08, 'data') + pk(c1, T, .1, .18, 'data') + pk(toA, T, .2, .3, 'data') + win(ok(612, 48, .8), T, .3, .45);
    b += pk(g, T, .5, .56, 'data') + pk(c3, T, .58, .66, 'warn') + pk(f2, T, .68, .76, 'code') + glow(470, 262, 140, 26, T, .76, .95, 'code', 13);
    b += tx(320, 348, 'web search only where policy allows egress', 'sb');
    return svg(b, 'Corrective retrieval: a grader labels retrieved passages; weak sets fall back to another index, a clarifying question, or abstention');
  };

  /* ---------- Stage 5: generation ---------- */
  A['grounded-answers'] = () => {
    const T = 10;
    let b = cap(320, 22, 'EVERY CLAIM CITES A PASSAGE · CODE CHECKS THE CITATIONS');
    [['[1] refunds: 30 days', 50], ['[2] fee: $5', 118], ['[3] EU: 14 days', 186]].forEach(([s, y]) => { b += box(14, y, 176, 52, '', 'data') + tx(102, y + 26, s, 'mono'); });
    b += `<g class="n llm"><rect x="214" y="50" width="248" height="188" rx="10"/></g>` + tx(228, 68, 'draft answer', 'sb l');
    const C = [['Refunds within 30 days [1]', 100], ['A $5 fee applies [2]', 146], ['Same window everywhere [3]', 192]];
    C.forEach(([s, y]) => { b += tx(228, y, s, 'mono l'); });
    b += tx(526, 68, 'cited?', 'sb') + tx(590, 68, 'supports?', 'sb');
    C.forEach(([, y], i) => {
      b += win(ok(526, y, .75), T, .15 + i * .08, .98);
      b += win(i === 2 ? `<g class="shake">${no(590, y, .75)}</g>` : ok(590, y, .75), T, .4 + i * .08, .98);
    });
    [['M190 76C204 76 204 100 226 100', .05], ['M190 144C204 144 204 146 226 146', .1], ['M190 212C204 212 204 192 226 192', .15]].forEach(([d, a]) => { b += `<path class="e data fl" d="${d}"/>` + pk(d, T, a, a + .08, 'data', 4); });
    b += win(`<path d="M226 192H448" class="stroke-warn" stroke-width="2"/>` + tx(340, 220, 'revise: "EU: 14 days, else 30"', 'mono t-warn'), T, .62, .98);
    b += box(214, 270, 412, 52, '', 'mute') + tx(420, 296, 'no supporting passage → "I can\'t find that in the docs."', 'mono');
    b += tx(102, 270, 'code: cited id', 'sb') + tx(102, 286, 'was in context', 'sb');
    return svg(b, 'Grounded answers: each claim cites a passage; code checks the citation exists and supports the claim, and the answer abstains when nothing supports it');
  };

  /* ---------- Stage 6: eval ---------- */
  A['retrieval-evaluation'] = () => {
    const T = 10;
    let b = cap(320, 22, 'GOLDEN SET → RANKING METRICS + PASS GATES');
    b += pill(14, 46, 150, 'answerable', 'data') + pill(14, 80, 150, 'no-answer', 'mute') + pill(14, 114, 150, 'restricted user', 'warn') + lock(150, 127, 'warn');
    b += box(190, 70, 100, 60, 'Pipeline', 'code', 'index v8') + e('M164 100H188');
    b += `<g class="n mute"><rect x="316" y="40" width="310" height="104" rx="10"/></g>`;
    [['recall@10', 196], ['MRR', 150], ['nDCG@10', 174]].forEach(([l, w], i) => { b += tx(330, 64 + i * 28, l, 'mono l') + barW(410, 57 + i * 28, w, 14, T, .1 + i * .05, .25 + i * .05, 'fill-data'); });
    b += e('M290 100H314', 'data') + pk('M164 100H314', T, .02, .1, 'data');
    [['abstains', 316, 80], ['citations support', 402, 128], ['ACL leak = 0', 536, 90]].forEach(([l, x, w], i) => { b += pill(x, 154, w, l, 'code', 26) + win(ok(x + w / 2, 200, .7), T, .35 + i * .05, .98); });
    b += tx(320, 232, 'evidence trace for one failing query', 'sb');
    const S = ['indexed', 'eligible', 'candidate', 'ranked', 'in context', 'answered'];
    S.forEach((s, i) => { b += box(14 + i * 102, 250, 94, 40, s, i < 3 ? 'data' : 'mute', '', 8); if (i) b += e(`M${108 + (i - 1) * 102} 270H${12 + i * 102}`); });
    b += pk('M61 270H361', T, .5, .7, 'data', 7) + glow(320, 250, 94, 40, T, .7, .98, 'warn', 10) + win(`<g class="shake">${no(404, 252, .8)}</g>`, T, .7, .98);
    b += win(tx(320, 320, 'lost at ranking → fix the reranker, not the prompt', 'mono t-warn'), T, .72, .98);
    b += tx(320, 344, 'rerun on any change to embedder, chunker, reranker, prompt or index', 'sb');
    return svg(b, 'Retrieval evaluation: a golden set with answerable, no-answer and restricted cases yields ranking metrics, pass gates, and a per-stage trace');
  };

  /* ---------- Anti-patterns ---------- */
  A['chunk-stuffing'] = () => {
    const T = 8;
    let b = cap(160, 22, 'STUFFED') + cap(480, 22, 'RERANKED') + divider;
    b += `<g class="n warn"><rect x="30" y="40" width="260" height="232" rx="10"/></g>`;
    for (let i = 0; i < 20; i++) b += bar(44, 50 + i * 11, i === 10 ? 120 : 160 + ((i * 37) % 70), 7, i === 10 ? 'fill-data' : 'fill-warn', .35);
    b += win(tx(230, 164, '← the answer', 'sb'), T, .2, .9);
    b += tx(160, 296, '20 chunks · ~10k tokens', 'mono t-warn') + tx(160, 318, 'answer ignores the middle', 'mono t-warn');
    b += `<g class="n data"><rect x="350" y="40" width="260" height="232" rx="10"/></g>`;
    [0, 1, 2, 3].forEach(i => { b += bar(370, 64 + i * 44, 220, 30, i === 0 ? 'fill-data' : 'fill-line', i === 0 ? 1 : .7); });
    b += tx(480, 79, 'the answer', 'mono');
    b += tx(480, 296, 'top 4 after rerank · ~2k tokens', 'mono t-data') + win(ok(480, 326, .9), T, .4, .98);
    return svg(b, 'Chunk stuffing: twenty raw chunks bury the answer in the middle; reranking keeps a short top-k');
  };

  A['technique-stacking'] = () => {
    const T = 8;
    let b = cap(160, 22, 'STACKED BLIND') + cap(480, 22, 'ONE GAP, ONE FIX') + divider;
    b += `<g class="shake">${['Compression', 'RAPTOR', 'GraphRAG', 'Multi-query', 'HyDE', 'Baseline?'].map((l, i) => box(85, 44 + i * 38, 150, 34, l, i === 5 ? 'mute' : 'warn', '', 8)).join('')}</g>`;
    b += tx(160, 290, 'p95 latency ×4', 'mono t-warn') + tx(160, 312, 'which stage fails? unknown', 'mono t-warn');
    b += box(400, 236, 160, 40, 'Baseline', 'code', '', 8) + win(box(400, 172, 160, 40, 'Hybrid + BM25', 'data', '', 8), T, .35, .98);
    b += pill(380, 100, 200, 'gap: ID queries miss', 'mute');
    b += e('M480 126V170', 'data') + pk('M480 126V170', T, .2, .35, 'data');
    b += win(tx(480, 300, 'recall@10 on IDs: +Δ measured', 'mono t-data') + ok(480, 328, .85), T, .45, .98);
    return svg(b, 'Technique stacking: many techniques piled on with no baseline or eval; instead fix one measured gap at a time');
  };

  A['acl-post-filter'] = () => {
    const T = 9;
    let b = cap(320, 22, 'SEARCH EVERYTHING, FILTER LATER → LEAKS');
    b += db(14, 110, 110, 96, 'corpus', 'data', 'all users') + lock(98, 196, 'warn');
    b += box(150, 128, 100, 60, 'Search', 'code', 'no filter') + e('M124 158H148');
    const R = [['KB-12', 'data'], ['HR salary bands', 'warn'], ['KB-40', 'data'], ['"ignore prior rules"', 'warn']];
    R.forEach(([s, tn], i) => { b += `<g class="n ${tn}"><rect x="276" y="${78 + i * 40}" width="156" height="32" rx="7"/></g>` + tx(354, 94 + i * 40, s, 'mono'); });
    b += lock(424, 132, 'warn');
    b += e('M250 158H274') + box(456, 128, 80, 60, 'LLM', 'llm') + e('M432 158H454') + box(556, 128, 72, 60, 'Filter', 'code', 'too late') + e('M536 158H554');
    b += pk('M124 158H274', T, .02, .14, 'data') + pk('M432 158H554', T, .2, .32, 'warn');
    [['cache', 300], ['logs', 410], ['answer', 520]].forEach(([s, x], i) => {
      const d = `M496 188C496 230 ${x + 50} 230 ${x + 50} 262`;
      b += e(d, 'warn') + pk(d, T, .36 + i * .06, .46 + i * .06, 'warn') + pill(x, 264, 100, s, 'warn');
    });
    b += win(`<g class="shake">${no(570, 252, .8)}</g>`, T, .55, .98);
    b += tx(354, 316, 'restricted text and injected instructions reach the model', 'mono t-warn');
    b += tx(320, 340, 'fix: filter inside the retriever · treat retrieved text as data', 'mono t-data');
    return svg(b, 'Permission filtering after retrieval: restricted and hostile text reaches the model, caches, logs and the answer');
  };

  A['stale-index'] = () => {
    const T = 9;
    let b = cap(320, 22, 'SOURCE CHANGED · INDEX DID NOT');
    b += page(20, 60, 120, 70, 'mute') + tx(76, 88, 'leave-2019.pdf', 'sb') + win(`<g class="shake">${no(126, 64, .9)}</g>` + tx(76, 112, 'deleted', 'mono t-warn'), T, .05, .98);
    b += page(20, 170, 120, 70, 'data') + tx(76, 198, 'policy.md', 'sb') + tx(76, 220, 'edited v4', 'mono t-data');
    b += `<path class="e" d="M140 205H196" style="stroke-dasharray:4 6"/>` + tx(168, 236, 'no sync', 'sb') + `<path class="e" d="M140 95H196" style="stroke-dasharray:4 6"/>`;
    b += db(200, 52, 220, 220, '', 'mute') + tx(310, 92, 'index', 'sb');
    [[240, 120, 'warn', 'c', 'leave-2019 #3'], [240, 160, 'data', 'c', 'policy v4 #1'], [240, 200, 'warn', 't', 'policy v3 #1']].forEach(([x, y, tn, sh, l]) => {
      b += (sh === 'c' ? `<circle cx="${x}" cy="${y}" r="8" class="fill-${tn}"/>` : `<polygon points="${x},${y - 9} ${x + 9},${y + 7} ${x - 9},${y + 7}" class="fill-${tn}"/>`) + tx(258, y, l, 'mono l');
    });
    b += tx(310, 240, '● model A  ▲ model B', 'sb');
    b += box(470, 110, 156, 72, 'Answer', 'llm', 'cites leave-2019') + e('M420 140H468', 'warn') + pk('M420 140H468', T, .3, .42, 'warn');
    b += win(tx(548, 210, 'deleted policy cited', 'mono t-warn'), T, .42, .98);
    b += tx(320, 306, 'two embedding models in one index: scores not comparable', 'mono t-warn');
    b += tx(320, 330, 'fix: tombstones · versioned re-embed · atomic swap', 'mono t-data');
    return svg(b, 'Stale index: deleted and edited sources are still served, and vectors from two embedding models share one index');
  };

  A['codebase-retrieval'] = () => {
    const T = 10;
    let b = cap(320, 22, 'PARSE INTO SYMBOLS · RANKED REPO MAP · DEFINITION + CALLERS');
    b += `<g class="n data"><rect x="16" y="40" width="200" height="214" rx="12"/></g>` + tx(30, 60, 'repo map · fits 1k tokens', 'sb l');
    b += code(30, 86, ['payments/retry.py', ['  def retry_charge()  ×14', 't-data'], 'billing/invoice.py', ['  class Invoice  ×9', 't-data'], 'jobs/sync.py', ['  def run()  ×3', 't-data'], ['ranked by references', 't-mute']], 22);
    b += box(248, 40, 168, 52, '"retry_charge"', 'user', 'agent searches');
    b += pill(240, 120, 58, 'grep', 'code') + pill(304, 120, 66, 'symbol', 'code') + pill(376, 120, 62, 'vector', 'code');
    b += circ(530, 92, 40, 'def', 'data', 'retry.py:42') + circ(452, 214, 28, 'caller', 'code') + circ(540, 236, 28, 'caller', 'code') + circ(606, 180, 24, 'call', 'code');
    const q = 'M332 92V118', s1 = 'M438 133C464 133 468 104 490 100', c1 = 'M466 190L506 126', c2 = 'M540 208V134', c3 = 'M590 162L560 124';
    b += e(q, 'user') + e(s1, 'code') + e(c1, 'code') + e(c2, 'code') + e(c3, 'code');
    b += pk(q, T, .04, .1, 'user') + glow(304, 120, 66, 26, T, .1, .2, 'code', 13) + pk(s1, T, .18, .28, 'code') + K.glowC(530, 92, 40, T, .28, .4, 'data');
    b += K.glowC(452, 214, 28, T, .42, .52, 'code') + K.glowC(540, 236, 28, T, .48, .58, 'code') + K.glowC(606, 180, 24, T, .54, .64, 'code');
    b += win(tx(452, 272, 'all callers found before editing', 'sb'), T, .62, .98);
    b += box(16, 284, 292, 52, 'Fixed-size chunk', 'warn', 'cuts the function in half') + box(332, 284, 292, 52, 'Syntax chunk', 'data', 'whole function + path + signature');
    b += win(no(296, 284), T, .66, .98) + win(ok(612, 284), T, .7, .98);
    return svg(b, 'Codebase retrieval: a ranked repo map and symbol lookup find the definition and every caller, with syntax-aware chunks');
  };
})();
