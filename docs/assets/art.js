/* Illustration kit: tiny SVG helpers + one function per pattern slug.
   Color grammar: llm = model proposes, code = harness enforces, data = evidence/state,
   user = humans and what they hand in (requests, prompts, approvals), warn = risk. Timing: every animated element shares a cycle T (seconds);
   a, b are fractions of that cycle. */
(() => {
  'use strict';
  let uid = 0;
  const k = v => Math.max(0, Math.min(1, v)).toFixed(3);
  const K = {};

  K.svg = (body, label, w = 640, h = 360) => {
    const id = 'ah' + (++uid);
    return `<svg class="art" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>${body.split('url(#H)').join(`url(#${id})`)}</svg>`;
  };
  K.tx = (x, y, s, cls = '') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
  K.cap = (x, y, s) => K.tx(x, y, s, 'cap');
  K.box = (x, y, w, h, l, tone = 'code', sub = '', rx = 10) =>
    `<g class="n ${tone}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>${l ? K.tx(x + w / 2, y + h / 2 - (sub ? 8 : 0), l) : ''}${sub ? K.tx(x + w / 2, y + h / 2 + 11, sub, 'sb') : ''}</g>`;
  K.circ = (cx, cy, r, l, tone = 'code', sub = '') =>
    `<g class="n ${tone}"><circle cx="${cx}" cy="${cy}" r="${r}"/>${l ? K.tx(cx, cy - (sub ? 7 : 0), l) : ''}${sub ? K.tx(cx, cy + 11, sub, 'sb') : ''}</g>`;
  K.dia = (cx, cy, s, tone = 'code') => `<g class="n ${tone}"><polygon points="${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}"/></g>`;
  K.db = (x, y, w, h, l, tone = 'data', sub = '') => {
    const rx = w / 2, ry = 8;
    return `<g class="n ${tone}"><path d="M${x} ${y + ry}v${h - 2 * ry}a${rx} ${ry} 0 0 0 ${w} 0v${-(h - 2 * ry)}"/><ellipse cx="${x + rx}" cy="${y + ry}" rx="${rx}" ry="${ry}"/>${K.tx(x + rx, y + h / 2 + (sub ? -2 : 4), l)}${sub ? K.tx(x + rx, y + h / 2 + 14, sub, 'sb') : ''}</g>`;
  };
  K.person = (cx, cy, l = '', tone = 'user') =>
    `<g class="n ${tone}"><circle cx="${cx}" cy="${cy - 13}" r="9"/><path d="M${cx - 16} ${cy + 15}a16 16 0 0 1 32 0z"/></g>${l ? K.tx(cx, cy + 32, l) : ''}`;
  K.frame = (x, y, w, h, title, tone = 'mute') =>
    `<g class="n ${tone}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></g><path d="M${x} ${y + 24}h${w}" class="e" style="opacity:.4"/><circle cx="${x + 13}" cy="${y + 12}" r="3.2" class="fill-line"/><circle cx="${x + 24}" cy="${y + 12}" r="3.2" class="fill-line"/><circle cx="${x + 35}" cy="${y + 12}" r="3.2" class="fill-line"/>${K.tx(x + 48, y + 13, title, 'sb l')}`;
  K.lines = (x, y, w, n, gap = 11, cls = 'fill-line') =>
    Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${Math.round(w * (0.5 + ((i * 37) % 47) / 100))}" height="4.5" rx="2.2" class="${cls}"/>`).join('');
  K.e = (d, tone = '', fl = false, arrow = true) => `<path class="e ${tone} ${fl ? 'fl' : ''}" d="${d}" ${arrow ? 'marker-end="url(#H)"' : ''}/>`;
  // Packet that travels path d during [a, b] of a T-second cycle.
  K.pk = (d, T, a, b, tone = 'llm', r = 6) =>
    `<circle r="${r}" class="dot ${tone}" opacity="0"><animateMotion dur="${T}s" repeatCount="indefinite" path="${d}" keyPoints="0;0;1;1" keyTimes="0;${k(a)};${k(b)};1" calcMode="linear"/><animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${k(a)};${k(Math.min(a + .01, b))};${k(b)};${k(Math.min(b + .01, 1))};1"/></circle>`;
  // Same, but carries arbitrary content (drawn around 0,0).
  K.pkg = (content, d, T, a, b) =>
    `<g opacity="0">${content}<animateMotion dur="${T}s" repeatCount="indefinite" path="${d}" keyPoints="0;0;1;1" keyTimes="0;${k(a)};${k(b)};1" calcMode="linear"/><animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${k(a)};${k(Math.min(a + .01, b))};${k(b)};${k(Math.min(b + .01, 1))};1"/></g>`;
  // Continuous loop along a path.
  K.lp = (d, dur, tone = 'llm', r = 5, phase = 0) =>
    `<circle r="${r}" class="dot ${tone}"><animateMotion dur="${dur}s" begin="${-phase}s" repeatCount="indefinite" path="${d}"/></circle>`;
  // Content visible only during [a, b].
  K.win = (c, T, a, b) => {
    const a2 = Math.min(a + .02, b), b2 = Math.min(b + .02, 1);
    return `<g opacity="0">${c}<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${k(a)};${k(a2)};${k(b)};${k(b2)};1"/></g>`;
  };
  K.glow = (x, y, w, h, T, a, b, tone = 'llm', rx = 12) =>
    K.win(`<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="${rx}" fill="none" class="stroke-${tone}" stroke-width="3"/>`, T, a, b);
  K.glowC = (cx, cy, r, T, a, b, tone = 'llm') =>
    K.win(`<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="none" class="stroke-${tone}" stroke-width="3"/>`, T, a, b);
  K.ok = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" class="fill-data"/><path d="M-5 0l3.5 3.5L5.5-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  K.no = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" class="fill-warn"/><path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`;
  K.lock = (x, y, tone = 'code') => `<g transform="translate(${x} ${y})"><path d="M-5-3v-4a5 5 0 0 1 10 0v4" fill="none" class="stroke-${tone}" stroke-width="2"/><rect x="-8" y="-3" width="16" height="12" rx="2.5" class="fill-${tone}"/></g>`;
  // Animated bar: grows its width from 0 to w during [a, b].
  K.barW = (x, y, w, h, T, a, b, cls = 'fill-code') =>
    `<rect x="${x}" y="${y}" width="0" height="${h}" rx="${Math.min(4, h / 2)}" class="${cls}"><animate attributeName="width" dur="${T}s" repeatCount="indefinite" values="0;0;${w};${w}" keyTimes="0;${k(a)};${k(b)};1"/></rect>`;
  K.barH = (x, yBase, w, h, T, a, b, cls = 'fill-code') =>
    `<rect x="${x}" y="${yBase}" width="${w}" height="0" rx="3" class="${cls}"><animate attributeName="height" dur="${T}s" repeatCount="indefinite" values="0;0;${h};${h}" keyTimes="0;${k(a)};${k(b)};1"/><animate attributeName="y" dur="${T}s" repeatCount="indefinite" values="${yBase};${yBase};${yBase - h};${yBase - h}" keyTimes="0;${k(a)};${k(b)};1"/></rect>`;
  K.code = (x, y, rows, gap = 17) => rows.map((r, i) => {
    const [s, cls] = Array.isArray(r) ? r : [r, ''];
    return `<text class="mono l ${cls}" x="${x}" y="${y + i * gap}">${s}</text>`;
  }).join('');
  K.pill = (x, y, w, l, tone = 'mute', h = 26) => `<g class="n ${tone}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/></g>${K.tx(x + w / 2, y + h / 2 + 1, l, 'mono')}`;

  const A = {};
  window.ART = A;
  window.ARTKIT = K;
  const { svg, tx, cap, box, circ, dia, db, person, frame, lines, e, pk, pkg, lp, win, glow, glowC, ok, no, lock, barW, barH, code, pill } = K;

  A._fallback = () => svg(box(220, 140, 200, 80, 'Pattern', 'code'), 'Pattern');

  /* ---------- Home map: one clickable zone per pattern group ---------- */
  // L: localized labels. Zone ids match GROUPS in app.js.
  A._map = L => {
    const T = 7;
    const zone = (id, tone, label, body) => `<g class="zone" data-zone="${id}" style="color:var(--${tone})" tabindex="0" role="button" aria-label="${label}">${body}</g>`;
    const card = (x, y, w, h, tone, rx = 14) => `<g class="n ${tone}"><rect class="zbg" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/></g>`;
    const head = (x, y, label, tone) => `<text class="cap l t-${tone}" x="${x}" y="${y}">${label.toUpperCase()}</text>`;
    const ICON = {
      tools: '<path d="M10.2 2a3.6 3.6 0 0 0-3.4 4.9L2.5 11.2a1.5 1.5 0 0 0 2.1 2.1l4.3-4.3A3.6 3.6 0 0 0 13.8 5.6l-2.1 2.1-2-.4-.4-2z"/>',
      runtime: '<path d="M2 12.5a6 6 0 0 1 12 0"/><path d="M8 12.5l3-4"/>',
      safety: '<path d="M8 1.5l5.5 2.2v4c0 3.4-2.3 5.9-5.5 6.8-3.2-.9-5.5-3.4-5.5-6.8v-4z"/><path d="M5.6 8l1.6 1.6 3.2-3.2"/>',
      context: '<ellipse cx="8" cy="3.5" rx="5.5" ry="2"/><path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2"/>'
    };
    // Each chip is its own zone (one topic) nested inside the harness zone.
    const chip = (cx, cy, id, l) => zone(id, 'code', l, `<rect x="${cx - 54}" y="${cy - 15}" width="108" height="30" rx="15" class="chip zbg"/>` +
      `<g transform="translate(${cx - 44} ${cy - 8})" fill="none" class="stroke-code" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[id]}</g>` +
      `<text class="mono l" x="${cx - 22}" y="${cy + 1}">${l}</text>`);
    let b = '';

    // User.
    b += person(44, 200, '', 'mute') + tx(44, 240, L.user, 'sb');
    // Prompt design.
    b += zone('prompt', 'user', L.prompt, card(92, 124, 132, 150, 'user') + head(106, 146, L.prompt, 'user') +
      `<rect x="126" y="180" width="64" height="76" rx="6" class="chip stroke-user"/><path d="M178 180v12h12" fill="none" class="stroke-user" stroke-width="1.4"/>` +
      lines(136, 202, 44, 4, 12, 'fill-user'));
    // Harness ring with its controls.
    b += zone('harness', 'code', L.harness, card(262, 30, 300, 316, 'code', 26) + head(284, 54, L.harness, 'code') +
      chip(330, 86, 'tools', L.tools) + chip(494, 86, 'context', L.context) + chip(330, 314, 'safety', L.safety) + chip(494, 314, 'runtime', L.runtime));
    // Architecture: how model calls are arranged. One call fans out to two in parallel,
    // they merge, and the result can loop back for another pass.
    const callBox = (x, y, w, h) => `<g class="n llm"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></g>${tx(x + w / 2, y + h / 2 + 1, 'LLM', 'mono')}`;
    const toB = 'M366 200C381 200 381 166 396 166', toC = 'M366 200C381 200 381 234 396 234';
    const fromB = 'M448 166C462 166 462 200 476 200', fromC = 'M448 234C462 234 462 200 476 200';
    const loop = 'M496 216C496 278 340 278 340 216';
    b += zone('arch', 'llm', L.arch, card(296, 114, 232, 178, 'llm', 16) + head(312, 134, L.arch, 'llm') +
      [toB, toC, fromB, fromC].map(d => e(d, 'llm', false)).join('') + e(loop, 'llm', true) +
      callBox(314, 184, 52, 32) + callBox(396, 152, 52, 28) + callBox(396, 220, 52, 28) + callBox(476, 184, 40, 32).replace('>LLM<', '>✓<') +
      pk(`${toB}H448${fromB.slice(fromB.indexOf('C'))}`, T, .2, .34, 'llm', 4) + pk(`${toC}H448${fromC.slice(fromC.indexOf('C'))}`, T, .2, .34, 'llm', 4) +
      pk(loop, T, .35, .44, 'llm', 4));
    // Evaluation.
    const bars = [[628, 30], [652, 52], [676, 40], [700, 62]];
    b += zone('eval', 'data', L.evalz, card(600, 124, 134, 150, 'data') + head(614, 146, L.evalz, 'data') +
      `<path d="M616 256h104" class="stroke-mute" stroke-width="1.4"/>` +
      // Bars rest at a third of their height, then rise when the trace arrives.
      bars.map(([x, h], i) => { const lo = Math.round(h / 3), kt = `0;${(.55 + i * .05).toFixed(2)};${(.72 + i * .05).toFixed(2)};1`;
        return `<rect x="${x - 7}" y="${256 - lo}" width="14" height="${lo}" rx="3" class="fill-data"><animate attributeName="height" dur="${T}s" repeatCount="indefinite" values="${lo};${lo};${h};${h}" keyTimes="${kt}"/><animate attributeName="y" dur="${T}s" repeatCount="indefinite" values="${256 - lo};${256 - lo};${256 - h};${256 - h}" keyTimes="${kt}"/></rect>`; }).join('') +
      K.win(ok(716, 146, .8), T, .9, .99));
    // RAG: the document store that feeds the harness's context.
    b += zone('rag', 'data', L.rag, card(600, 24, 134, 84, 'data') + head(614, 46, L.rag, 'data') +
      `<g class="stroke-data" fill="none" stroke-width="1.6"><ellipse cx="646" cy="64" rx="20" ry="5"/><path d="M626 64v26c0 2.8 9 5 20 5s20-2.2 20-5V64M626 77c0 2.8 9 5 20 5s20-2.2 20-5"/></g>` +
      lines(678, 66, 40, 3, 10, 'fill-data'));
    b += e('M598 86H550', 'data', true) + pk('M598 86H550', T, .12, .22, 'data', 4);
    // Anti-patterns: risks that hit the harness from below.
    b += zone('anti', 'warn', L.anti, card(92, 368, 642, 46, 'warn', 12) +
      `<g transform="translate(116 391)"><path d="M0-10L10 8H-10z" class="fill-warn"/><path d="M0-3.5v5M0 4.6v.4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>` +
      `<text class="cap l t-warn" x="136" y="392">${L.anti.toUpperCase()}</text>` +
      [340, 412, 484].map((x, i) => `<path d="M${x} 366V350" class="stroke-warn" stroke-width="1.6" stroke-dasharray="3 4" opacity=".7"/><circle cx="${x}" cy="350" r="3" class="fill-warn pulse" style="animation-delay:${i * .4}s"/>`).join(''));
    // Flow: user to prompt to model, then trace out to evaluation.
    b += e('M70 200H90', '', false) + e('M224 200H260', 'user', true) + e('M562 200H598', 'data', true);
    b += pk('M70 200H92', T, 0, .06, 'user', 4.5) + pk('M224 200H314', T, .08, .19, 'user', 4.5) + pk('M516 200H598', T, .46, .58, 'data', 4.5);
    return svg(b, L.aria, 760, 430);
  };

  /* ================= Architecture ================= */
  A['augmented-llm'] = () => {
    const T = 7;
    return svg(
      cap(320, 24, 'ONE STRUCTURED CALL · NO LOOP') +
      e('M86 180H146', 'user') + e('M220 104V146', 'data') + e('M220 264V214', 'data') + e('M292 180H326') + e('M452 180H486', 'llm') +
      person(56, 178, 'Request') +
      db(160, 40, 120, 62, 'Retrieval') + db(160, 264, 120, 62, 'Memory') +
      box(150, 150, 142, 60, 'Assemble', 'code', 'context + schema') +
      box(330, 150, 122, 60, 'LLM', 'llm', '1 call') +
      box(490, 150, 132, 60, 'Validate', 'code', 'JSON schema') +
      pk('M86 180H146', T, 0, .14, 'user') + pk('M220 104V146', T, .12, .26, 'data') + pk('M220 264V214', T, .12, .26, 'data') +
      pk('M292 180H326', T, .3, .42, 'code') + glow(330, 150, 122, 60, T, .42, .6, 'llm') +
      pk('M452 180H486', T, .6, .72, 'llm') + win(ok(556, 244) + tx(556, 276, 'typed output', 'sb'), T, .74, .98),
      'Augmented LLM: retrieval and memory feed one validated model call');
  };

  A['prompt-chaining'] = () => {
    const T = 8, t = x => .02 + (x - 90) / 510 * .83;
    return svg(
      cap(320, 40, 'FIXED STEPS · CODE GATES BETWEEN THEM') +
      e('M90 180H604') + pk('M90 180H604', T, .02, .85, 'data', 7) +
      box(20, 155, 70, 50, 'Input', 'user') +
      box(110, 152, 100, 56, 'Outline', 'llm') + dia(250, 180, 18) + tx(250, 216, 'gate', 'sb') +
      box(290, 152, 100, 56, 'Draft', 'llm') + dia(430, 180, 18) + tx(430, 216, 'gate', 'sb') +
      box(470, 152, 100, 56, 'Polish', 'llm') +
      `<path class="e warn fl" d="M430 200Q400 262 345 212" marker-end="url(#H)"/>` + tx(396, 268, 'fail → retry', 'sb') +
      glow(110, 152, 100, 56, T, t(110), t(210)) + glow(290, 152, 100, 56, T, t(290), t(390)) + glow(470, 152, 100, 56, T, t(470), t(570)) +
      win(ok(250, 140), T, t(250), .97) + win(ok(430, 140), T, t(430), .97) + win(ok(612, 180), T, .86, .97),
      'Prompt chaining: LLM steps separated by programmatic gates');
  };

  A['intent-routing'] = () => {
    const T = 8, ys = [40, 120, 200, 280];
    const dests = [['FAQ · small model', 'code'], ['Refund workflow', 'code'], ['Hard case · large model', 'llm'], ['Low confidence → human', 'user']];
    let b = cap(320, 20, 'CLASSIFY ONCE · DISPATCH BY ROUTE') + e('M84 180H128');
    dests.forEach(([l, tn], i) => {
      const y = ys[i] + 25, d = `M242 180C320 180 320 ${y} 396 ${y}`;
      b += e(d, tn) + box(400, ys[i], 222, 50, l, tn);
      b += pk('M84 180H128', T, i * .25, i * .25 + .07, 'user') + pk(d, T, i * .25 + .09, i * .25 + .2, tn) + glow(400, ys[i], 222, 50, T, i * .25 + .2, i * .25 + .25, tn);
    });
    b += person(56, 178, 'Request') + box(130, 150, 112, 60, 'Router', 'llm', 'route · conf.') + tx(186, 232, 'rules first', 'sb');
    return svg(b, 'Intent routing: one classifier dispatches to specialized paths');
  };

  A.parallelization = () => {
    const T = 6;
    let b = cap(160, 24, 'SECTIONING') + cap(480, 24, 'VOTING') + `<path d="M320 40V340" class="e" style="stroke-dasharray:3 6"/>`;
    [60, 155, 250].forEach((y, i) => {
      const d1 = `M128 180C150 180 140 ${y + 23} 162 ${y + 23}`, d2 = `M246 ${y + 23}C268 ${y + 23} 262 180 280 180`;
      b += e(d1) + e(d2) + box(164, y, 82, 46, 'Part ' + 'ABC'[i], 'llm');
      b += pk(d1, T, .1, .25, 'code') + pk(d2, T, .45 + i * .04, .6 + i * .04, 'data');
      const d3 = `M402 180C420 180 410 ${y + 23} 428 ${y + 23}`, d4 = `M512 ${y + 23}C530 ${y + 23} 525 180 542 180`;
      b += e(d3) + e(d4) + box(430, y, 82, 46, 'Vote ' + (i + 1), 'llm');
      b += pk(d3, T, .1, .25, 'code') + pk(d4, T, .45, .6, i === 2 ? 'warn' : 'data');
      b += win(i === 2 ? no(512, y) : ok(512, y), T, .3, .98);
    });
    b += box(20, 155, 72, 50, 'Task', 'user') + e('M92 180H108') + circ(118, 180, 10, '', 'code');
    b += circ(290, 180, 14, '', 'code') + tx(290, 210, 'merge', 'sb');
    b += box(340, 155, 62, 50, 'Q', 'user');
    b += box(544, 150, 84, 60, 'Majority', 'code', '2 of 3') + win(ok(586, 240), T, .62, .98);
    return svg(b, 'Parallelization: sectioning splits work, voting aggregates independent judgments');
  };

  A['state-machine-graph'] = () => {
    const T = 10;
    const S = { d: [170, 180], r: [340, 180], ok: [545, 90], p: [545, 275] };
    const seq = [['d', 0, .16], ['r', .2, .32], ['d', .36, .48], ['r', .52, .6], ['p', .64, .76], ['r', .8, .86], ['ok', .9, 1]];
    let b = cap(320, 24, 'TYPED STATE GRAPH · CHECKPOINT EVERY STEP');
    const E1 = 'M210 172H298', E2 = 'M318 216Q255 272 192 216', E3 = 'M378 165Q450 100 503 92', E4 = 'M378 196Q450 262 503 272', E5 = 'M520 240Q470 210 382 192', E0 = 'M58 180H128';
    b += e(E0) + e(E1, 'llm') + e(E2, 'warn') + e(E3, 'data') + e(E4, 'user') + e(E5, 'code', true);
    b += tx(254, 160, 'submit', 'sb') + tx(255, 268, 'fix · max 3', 'sb') + tx(455, 112, 'approve', 'sb') + tx(430, 266, 'needs input', 'sb') + tx(468, 212, 'resume', 'sb');
    b += `<circle cx="48" cy="180" r="9" class="fill-code"/>`;
    b += circ(170, 180, 40, 'Draft', 'llm') + circ(340, 180, 40, 'Review', 'llm') + circ(545, 90, 38, 'Done', 'data') + circ(545, 275, 38, 'Paused', 'user', 'human');
    seq.forEach(([s, a, z]) => { b += glowC(S[s][0], S[s][1], s === 'ok' || s === 'p' ? 38 : 40, T, a, z, s === 'p' ? 'user' : s === 'ok' ? 'data' : 'llm'); });
    b += pk(E1, T, .16, .2, 'llm') + pk(E2, T, .32, .36, 'warn') + pk(E1, T, .48, .52, 'llm') + pk(E4, T, .6, .64, 'user') + pk(E5, T, .76, .8, 'code') + pk(E3, T, .86, .9, 'data');
    [[170, 238], [340, 238]].forEach(([x, y]) => { b += db(x - 12, y + 10, 24, 22, '', 'data'); });
    return svg(b, 'State machine: explicit transitions, bounded fix loop, durable pause');
  };

  A['react-loop'] = () => {
    const T = 8, cx = 240, cy = 182, R = 108;
    const ring = `M${cx} ${cy - R}A${R} ${R} 0 1 1 ${cx - .1} ${cy - R}`;
    let b = cap(320, 22, 'REASON → ACT → OBSERVE · BOUNDED');
    b += `<path d="${ring}" class="e fl" style="opacity:.6"/>`;
    b += `<circle r="7" class="dot llm"><animateMotion dur="${T / 4}s" repeatCount="indefinite" path="${ring}"/></circle>`;
    b += box(cx - 58, cy - R - 26, 116, 52, 'Reason', 'llm') + box(cx + 40, cy + 40, 116, 52, 'Act', 'code', 'typed tool') + box(cx - 156, cy + 40, 116, 52, 'Observe', 'data', 'result');
    ['step 1 / 8', 'step 2 / 8', 'step 3 / 8', 'step 4 / 8'].forEach((s, i) => { b += win(tx(cx, cy, s, 'mono'), T, i / 4, (i + 1) / 4 - .02); });
    b += e(`M${cx + 58} ${cy - R}H468`, 'data') + box(470, cy - R - 24, 150, 48, 'Final answer', 'data') + pk(`M${cx + 58} ${cy - R}H468`, T, .92, 1, 'data');
    b += box(452, 214, 168, 92, 'Harness', 'code', 'max_steps · budget') + tx(536, 288, 'dedupe · stop_reason', 'sb');
    return svg(b, 'ReAct loop: reason, act with a tool, observe, repeat within step caps');
  };

  A['plan-and-execute'] = () => {
    const T = 10, rows = ['Find order', 'Check policy', 'Issue refund', 'Notify user'];
    let b = cap(320, 22, 'PLAN IS STATE · REPLAN IS BOUNDED');
    b += box(24, 145, 120, 70, 'Planner', 'llm', 'writes ledger') + box(492, 145, 124, 70, 'Executor', 'code', '+ tools');
    b += `<g class="n mute"><rect x="190" y="44" width="250" height="276" rx="14"/></g>` + tx(315, 68, 'Task ledger', '');
    b += e('M144 180H186', 'llm') + e('M490 180H444', 'code');
    rows.forEach((r, i) => {
      const y = 100 + i * 52;
      b += `<rect x="208" y="${y - 14}" width="28" height="28" rx="7" fill="none" class="stroke-mute" stroke-width="2"/>` + tx(250, y, `${i + 1}`, 'sb');
      if (i === 2) {
        b += win(tx(268, y, r, 'l'), T, 0, .46) + win(`<text class="l t-user" x="268" y="${y}">Store credit</text>` + tx(388, y + 1, 'replanned', 'sb'), T, .46, 1);
      } else b += tx(268, y, r, 'l');
    });
    const at = [.12, .3, .68, .86];
    at.forEach((a, i) => { const y = 100 + i * 52; b += pk(`M490 180L444 ${y}`, T, a - .08, a, 'code', 5) + win(ok(222, y, .9), T, a, .98); });
    b += pk('M144 180L186 204', T, .42, .48, 'llm') + win(tx(84, 236, 'replan 1 / 3', 'mono t-user'), T, .44, .98) + glow(204, 192 - 4, 222, 32, T, .46, .62, 'user', 8);
    return svg(b, 'Plan and execute: a persisted ledger, steps ticked off, one bounded replan');
  };

  A['evaluator-optimizer'] = () => {
    const T = 9;
    let b = cap(320, 20, 'GENERATE → CHECK → CRITIQUE · MAX 3 ROUNDS');
    const g2d = 'M158 180H206', d2c = 'M292 180H330', c2e = 'M420 180H458', back = 'M520 146C500 60 160 60 100 140', out = 'M525 216V258';
    b += e(g2d, 'llm') + e(d2c) + e(c2e) + `<path class="e warn fl" d="${back}" marker-end="url(#H)"/>` + e(out, 'data');
    b += tx(310, 74, 'defects → revise', 'sb');
    b += box(36, 145, 122, 70, 'Generator', 'llm') + `<g class="n data"><rect x="208" y="140" width="84" height="80" rx="8"/></g>` + lines(220, 156, 60, 5, 12);
    b += box(332, 152, 88, 56, 'Checks', 'code', 'tests · lint');
    b += `<rect x="452" y="134" width="150" height="84" rx="14" fill="none" class="stroke-mute" stroke-dasharray="4 5" stroke-width="1.5"/>` + box(462, 145, 130, 64, 'Evaluator', 'llm', 'fixed rubric');
    b += box(470, 262, 112, 46, 'Accepted', 'data');
    const r = (o) => pk(g2d, T, o, o + .07, 'llm') + pk(d2c, T, o + .08, o + .15, 'data') + pk(c2e, T, o + .16, o + .23, 'code');
    b += r(0) + pk(back, T, .25, .4, 'warn') + r(.45) + pk(out, T, .72, .8, 'data') + win(ok(600, 285), T, .8, .98);
    b += win(tx(97, 236, 'round 1', 'mono'), T, 0, .43) + win(tx(97, 236, 'round 2', 'mono'), T, .45, .98);
    return svg(b, 'Evaluator-optimizer: separate evaluator returns defects until the draft passes');
  };

  A['orchestrator-workers'] = () => {
    const T = 8, xs = [40, 190, 340, 490];
    let b = cap(320, 352 - 14, 'ISOLATED WORKERS · BUDGETED FAN-OUT');
    xs.forEach((x, i) => {
      const d = `M320 86C320 130 ${x + 55} 120 ${x + 55} 164`, up = `M${x + 55} 164C${x + 55} 120 320 130 320 86`;
      b += e(d, '', true) + `<rect x="${x - 10}" y="150" width="130" height="110" rx="12" fill="none" class="stroke-mute" stroke-dasharray="4 5" stroke-width="1.5"/>`;
      b += box(x, 168, 110, 56, `Worker ${i + 1}`, 'llm', 'read-only') + tx(x + 55, 246, 'own context', 'sb');
      b += pk(d, T, .05 + i * .03, .22 + i * .03, 'llm') + pk(up, T, .42 + i * .05, .58 + i * .05, 'data');
    });
    b += box(250, 30, 140, 56, 'Orchestrator', 'llm', 'brief · synthesize') + e('M390 58H446', 'data') + box(450, 36, 160, 44, 'Cited synthesis', 'data');
    b += pk('M390 58H446', T, .8, .9, 'data');
    b += `<rect x="40" y="290" width="560" height="10" rx="5" class="fill-line"/>` + K.barW(40, 290, 470, 10, T, 0, .9, 'fill-code') + `<path d="M600 284v22" class="stroke-warn" stroke-width="2"/>` + tx(40, 316, 'token budget', 'sb l');
    return svg(b, 'Orchestrator-workers: briefs fan out to isolated workers, findings return for synthesis');
  };

  A['multi-agent-topologies'] = () => {
    const T = 6;
    let b = '';
    [[10, 10, 'ORCHESTRATOR'], [330, 10, 'HANDOFF'], [10, 190, 'SUPERVISOR'], [330, 190, 'BLACKBOARD']].forEach(([x, y, l]) => {
      b += `<rect x="${x}" y="${y}" width="300" height="160" rx="14" class="stroke-mute" fill="none" stroke-dasharray="4 6"/>` + cap(x + 150, y + 20, l);
    });
    [[90, 130], [160, 130], [230, 130]].forEach(([x, y], i) => {
      const d = `M160 72L${x} ${y - 14}`;
      b += e(d, '', false, false) + pk(d, T, .05 + i * .05, .3 + i * .05, 'llm', 4) + pk(`M${x} ${y - 14}L160 72`, T, .55, .8, 'data', 4) + circ(x, y, 14, '', 'llm');
    });
    b += circ(160, 62, 18, '', 'llm');
    const hop = 'M400 100H490H580';
    b += e('M418 100H470') + e('M508 100H560') + circ(400, 100, 18, 'A', 'llm') + circ(490, 100, 18, 'B', 'llm') + circ(580, 100, 18, 'C', 'llm') + pk(hop, T, .05, .8, 'data', 5) + tx(490, 146, 'hop limit · summary', 'sb');
    [[75, 238], [245, 238], [75, 322], [245, 322]].forEach(([x, y], i) => {
      b += `<path class="e" d="M160 280L${x} ${y}"/>` + pk(`M160 280L${x} ${y}L160 280`, T, i * .24, i * .24 + .2, 'code', 4) + circ(x, y, 13, '', 'llm');
    });
    b += circ(160, 280, 20, 'S', 'code');
    b += box(420, 252, 140, 60, 'Board', 'data', 'shared state');
    [[372, 230], [608, 230], [372, 330], [608, 330]].forEach(([x, y], i) => {
      const d = `M${x} ${y}L${x < 490 ? 420 : 560} ${y < 280 ? 262 : 302}`;
      b += `<path class="e" d="${d}"/>` + pk(d, T, i * .22, i * .22 + .15, 'llm', 4) + circ(x, y, 12, '', 'llm');
    });
    return svg(b, 'Four multi-agent topologies: orchestrator, handoff, supervisor, blackboard');
  };

  A['subagent-isolation'] = () => {
    const T = 9;
    let b = cap(320, 352 - 12, 'EXPLORE IN A CHILD WINDOW · RETURN ONLY THE SUMMARY');
    b += frame(24, 50, 250, 250, 'parent context') + lines(40, 92, 200, 6, 14);
    b += frame(366, 34, 250, 282, 'child context (isolated)');
    for (let i = 0; i < 14; i++) b += win(`<rect x="382" y="${70 + i * 15}" width="${120 + ((i * 53) % 90)}" height="5" rx="2.5" class="fill-mute"/>`, T, .2 + i * .022, .62);
    b += e('M274 110C320 110 320 80 362 80', 'llm') + pk('M274 110C320 110 320 80 362 80', T, .04, .18, 'llm') + tx(318, 72, 'brief', 'sb');
    const ret = 'M366 270C320 270 320 250 280 250';
    b += e(ret, 'data') + pkg(`<rect x="-16" y="-10" width="32" height="20" rx="5" class="fill-data"/>`, ret, T, .64, .78);
    b += win(box(40, 190, 218, 50, 'summary + 3 cites', 'data'), T, .78, .98);
    b += win(tx(491, 300, 'discarded after return', 'sb'), T, .66, .98);
    return svg(b, 'Subagent isolation: heavy reading stays in the child; the parent gets a compact summary');
  };

  A['agentic-search'] = () => {
    const T = 9;
    let b = cap(320, 22, 'HYBRID RETRIEVAL → RERANK → CITED ANSWER');
    const q1 = 'M108 180C130 180 128 105 148 105', q2 = 'M108 180C130 180 128 255 148 255', l1 = 'M280 105C300 105 300 150 322 150', l2 = 'M280 255C300 255 300 210 322 210';
    b += e(q1) + e(q2) + e(l1) + e(l2);
    b += box(18, 152, 90, 56, 'Query', 'user') + box(150, 80, 130, 50, 'Lexical', 'code', 'BM25 · ids') + box(150, 230, 130, 50, 'Semantic', 'code', 'vectors');
    b += `<g class="n code"><polygon points="324,96 420,140 420,220 324,264"/></g>` + tx(374, 180, 'Rerank');
    [[0, 'llm'], [1, 'llm'], [2, 'llm']].forEach(([i]) => {
      b += pk(q1, T, .02 + i * .02, .14 + i * .02, 'user', 4) + pk(q2, T, .02 + i * .02, .14 + i * .02, 'user', 4);
      b += pk(l1, T, .16 + i * .03, .28 + i * .03, 'code', 4) + pk(l2, T, .16 + i * .03, .28 + i * .03, 'code', 4);
    });
    [110, 165, 220].forEach((y, i) => {
      b += `<path class="e" d="M420 180L448 ${y + 15}"/>` + `<g class="n data"><path d="M450 ${y}h30l10 10v26h-40z"/></g>` + tx(470, y + 20, `[${i + 1}]`, 'sb');
      b += pk(`M420 180L450 ${y + 15}`, T, .34, .42, 'data', 4);
    });
    b += e('M492 180H528', 'data') + box(530, 140, 92, 80, 'Answer', 'llm', '[1] [3]') + pk('M492 180H528', T, .46, .56, 'data');
    b += win(`<path d="M560 222C560 300 470 300 470 252" class="e data fl"/><path d="M590 222C590 320 470 330 470 254" class="e data fl" style="opacity:.4"/>` + tx(560, 318, 'every claim → source', 'sb'), T, .6, .98);
    b += `<path class="e fl" d="M576 140C576 40 63 40 63 148" marker-end="url(#H)" style="opacity:.45"/>` + tx(320, 50, 'reformulate · max 2 hops', 'sb');
    return svg(b, 'Agentic search: lexical and semantic retrieval, rerank, answer with citations');
  };

  A['tiered-memory'] = () => {
    const T = 9;
    const para = (x, y, w, h, tone, l, sub) => `<g class="n ${tone}"><path d="M${x + 24} ${y}h${w}l-24 ${h}h${-w}z"/></g>${tx(x + w / 2 + 12, y + h / 2 - 7, l)}${tx(x + w / 2 + 12, y + h / 2 + 11, sub, 'sb')}`;
    let b = cap(320, 20, 'THREE TIERS · DIFFERENT LIFETIMES');
    b += box(20, 150, 100, 60, 'Agent', 'llm');
    b += para(160, 40, 440, 64, 'llm', 'Turn window', 'this request · evicted');
    b += para(160, 145, 440, 64, 'code', 'Thread checkpoint', 'per thread_id · resume');
    b += para(160, 252, 138, 64, 'data', 'tenant A', 'provenance · ttl') + para(312, 252, 138, 64, 'mute', 'tenant B', '') + para(464, 252, 138, 64, 'mute', 'tenant C', '');
    b += lock(393, 300, 'code') + lock(545, 300, 'code');
    const w1 = 'M120 168C150 168 160 72 190 72', w2 = 'M120 180C150 180 160 177 190 177', w3 = 'M120 195C150 240 180 284 220 284', r3 = 'M226 270C180 250 150 215 120 202';
    b += e(w1, 'llm') + e(w2, 'code') + e(w3, 'data') + pk(w1, T, .02, .14, 'llm') + pk(w2, T, .18, .3, 'code') + pk(w3, T, .36, .5, 'data') + pk(r3, T, .62, .76, 'data');
    b += win(tx(120, 316, 'where tenant_id = A', 'mono t-data'), T, .6, .9);
    return svg(b, 'Tiered memory: turn context, thread checkpoints, and tenant-scoped long-term records');
  };

  A['clarify-before-acting'] = () => {
    const T = 10;
    let b = cap(320, 22, 'REQUIRED SLOT MISSING? ASK ONE QUESTION, THEN ACT');
    b += person(56, 186, 'Request');
    b += `<g class="n code"><rect x="150" y="96" width="210" height="150" rx="12"/></g>` + tx(166, 118, 'task slots', 'sb l');
    b += K.code(166, 146, ['account: acme', ['date:    inferred', 't-user']], 26);
    b += win(K.code(166, 198, [['env:     ? missing', 't-warn']]), T, 0, .62) + win(K.code(166, 198, [['env:     staging', 't-data']]), T, .64, .98);
    b += tx(166, 228, 'required: account, env', 'sb l');
    const req = 'M86 186H146', ask = 'M360 140C380 140 380 88 396 88', back = 'M400 76C260 44 100 60 64 158', act = 'M360 220C380 220 380 262 396 262';
    b += e(req, 'user') + e(ask, 'code') + `<path class="e user fl" d="${back}" marker-end="url(#H)"/>` + e(act, 'code');
    b += box(400, 60, 220, 56, 'Ask one question', 'user', 'prod or staging?') + box(400, 234, 220, 56, 'Call tool', 'code', 'env = staging');
    b += tx(510, 140, 'no tool call yet', 'sb');
    b += pk(req, T, .02, .1, 'user') + glow(150, 96, 210, 150, T, .1, .22, 'code') + glow(150, 182, 210, 30, T, .14, .5, 'warn', 8);
    b += pk(ask, T, .22, .3, 'code') + glow(400, 60, 220, 56, T, .3, .42, 'user');
    b += pk(back, T, .42, .54, 'user') + pk(req, T, .55, .63, 'user');
    b += pk(act, T, .68, .76, 'code') + glow(400, 234, 220, 56, T, .76, .9, 'code') + win(ok(606, 234), T, .8, .98);
    return svg(b, 'Clarify before acting: a missing required slot triggers one question before any tool call');
  };

  A['test-time-compute'] = () => {
    const T = 9, ys = [76, 132, 188, 244], ans = ['A', 'A', 'B', 'A'];
    let b = cap(320, 22, 'HARD REQUEST: SAMPLE N, CHECK, KEEP THE BEST');
    b += box(14, 160, 80, 56, 'Request', 'user') + e('M94 188H110') + dia(130, 188, 18) + tx(130, 222, 'hard?', 'sb');
    b += e('M130 170V64H186', 'llm') + box(188, 36, 120, 48, '1 call', 'llm', 'easy') + tx(130, 54, 'no', 'sb');
    ys.forEach((y, i) => {
      const cy = y + 22 + 30, din = `M148 188C176 188 172 ${cy} 206 ${cy}`, dout = `M330 ${cy}C356 ${cy} 352 214 386 214`;
      b += e(din, 'llm') + box(208, y + 30, 122, 44, 'Sample ' + (i + 1), 'llm', 'answer ' + ans[i]) + e(dout, 'llm');
      b += pk(din, T, .08, .2, 'llm') + pk(dout, T, .34 + i * .03, .46 + i * .03, ans[i] === 'B' ? 'warn' : 'llm');
      b += win(ans[i] === 'B' ? no(330, y + 30) : ok(330, y + 30), T, .6, .98);
    });
    b += box(388, 184, 112, 60, 'Check', 'code', 'vote · tests') + tx(444, 262, 'budget N = 4', 'sb');
    b += e('M500 214H520', 'data') + box(522, 184, 104, 60, 'Answer A', 'data', '3 of 4 agree');
    b += glow(388, 184, 112, 60, T, .5, .62, 'code') + glow(522, 184, 104, 60, T, .66, .96, 'data');
    b += tx(444, 320, 'stop early when samples agree', 'sb');
    return svg(b, 'Test-time compute: hard requests get several samples, a check picks the best; easy ones get one call');
  };

  A['self-improvement-loop'] = () => {
    const T = 12;
    let b = cap(320, 22, 'PROPOSE A CHANGE · KEEP IT ONLY IF HELD-OUT EVALS PASS');
    b += box(16, 160, 108, 60, 'Agent runs', 'llm', 'uses playbook') + box(164, 160, 108, 60, 'Reflect', 'llm', 'propose edit') + box(312, 160, 100, 60, 'Diff', 'code', '+1 rule');
    b += dia(470, 190, 24) + tx(500, 196, 'held-out eval', 'sb l');
    b += db(520, 56, 104, 64, 'Playbook', 'data', 'versioned') + box(420, 270, 100, 48, 'Rejected', 'warn', 'regression');
    const r1 = 'M124 190H162', r2 = 'M272 190H310', r3 = 'M412 190H444', pass = 'M470 166V88H518', fail = 'M470 214V268', loop = 'M520 76H70V158';
    b += e(r1, 'llm') + e(r2, 'code') + e(r3, 'code') + e(pass, 'data') + e(fail, 'warn') + `<path class="e data fl" d="${loop}" marker-end="url(#H)"/>`;
    b += tx(500, 128, 'pass', 'sb') + tx(492, 248, 'fail', 'sb') + tx(290, 92, 'next runs read the new version', 'sb');
    [[0, 'pass'], [.5, 'fail']].forEach(([o, r]) => {
      b += pk(r1, T, o + .02, o + .08, 'llm') + pk(r2, T, o + .1, o + .16, 'code') + pk(r3, T, o + .18, o + .23, 'code') + glow(446, 166, 48, 48, T, o + .23, o + .3, r === 'pass' ? 'data' : 'warn', 6);
      b += r === 'pass' ? pk(pass, T, o + .3, o + .36, 'data') + glow(520, 56, 104, 64, T, o + .36, o + .42, 'data') + pk(loop, T, o + .4, o + .49, 'data')
        : pk(fail, T, o + .3, o + .36, 'warn') + glow(420, 270, 100, 48, T, o + .36, o + .48, 'warn');
    });
    b += win(tx(572, 136, 'v12 → v13', 'mono t-data'), T, .36, .98) + win(no(520, 270), T, .86, .98);
    return svg(b, 'Self-improvement loop: reflections become versioned diffs that enter the playbook only after held-out evals pass');
  };
})();
