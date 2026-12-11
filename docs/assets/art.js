/* Illustration kit: tiny SVG helpers + one function per pattern slug.
   Color grammar: llm = model proposes, code = harness enforces, data = evidence/state,
   user = humans, warn = risk. Timing: every animated element shares a cycle T (seconds);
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
  // L: localized labels + n (pattern count per zone id). Zone ids match GROUPS in app.js.
  A._map = L => {
    const T = 7;
    const cnt = id => `${L.n[id] || 0} ${L.pat}`;
    const zone = (id, tone, label, body) => `<g class="zone" data-zone="${id}" style="color:var(--${tone})" tabindex="0" role="button" aria-label="${label}, ${cnt(id)}">${body}</g>`;
    const card = (x, y, w, h, tone, rx = 14) => `<g class="n ${tone}"><rect class="zbg" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/></g>`;
    const head = (x, y, w, id, label, tone) => `<text class="cap l t-${tone}" x="${x}" y="${y}">${label.toUpperCase()}</text><text class="sb" x="${x + w}" y="${y}" style="text-anchor:end">${cnt(id)}</text>`;
    // Small cards: title on one line, count under it.
    const head2 = (x, y, id, label, tone) => `<text class="cap l t-${tone}" x="${x}" y="${y}">${label.toUpperCase()}</text><text class="sb l" x="${x}" y="${y + 16}">${cnt(id)}</text>`;
    const ICON = {
      tool: '<circle cx="10" cy="6" r="3.6"/><path d="M7.4 8.6L2.5 13.5"/>',
      limit: '<path d="M2 12.5a6 6 0 0 1 12 0"/><path d="M8 12.5l3-4"/>',
      approve: '<circle cx="8" cy="8" r="6"/><path d="M5.2 8.2l2 2 3.8-4"/>',
      trace: '<path d="M2 4h12M2 8h8M2 12h10"/>'
    };
    const chip = (cx, cy, icon, l) => `<rect x="${cx - 52}" y="${cy - 15}" width="104" height="30" rx="15" class="chip"/>` +
      `<g transform="translate(${cx - 42} ${cy - 8})" fill="none" class="stroke-code" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[icon]}</g>` +
      `<text class="mono l" x="${cx - 20}" y="${cy + 1}">${l}</text>`;
    let b = `<defs><radialGradient id="map-core" cx=".4" cy=".35" r=".75"><stop offset="0" style="stop-color:var(--llm);stop-opacity:.7"/><stop offset="1" style="stop-color:var(--llm);stop-opacity:.12"/></radialGradient></defs>`;

    // User.
    b += person(44, 200, '', 'mute') + tx(44, 240, L.user, 'sb');
    // Prompt design.
    b += zone('agent-prompt-design', 'user', L.prompt, card(92, 124, 132, 150, 'user') + head2(106, 144, 'agent-prompt-design', L.prompt, 'user') +
      `<rect x="126" y="180" width="64" height="76" rx="6" class="chip stroke-user"/><path d="M178 180v12h12" fill="none" class="stroke-user" stroke-width="1.4"/>` +
      lines(136, 202, 44, 4, 12, 'fill-user'));
    // Harness ring with its controls.
    b += zone('agent-harness-engineering', 'code', L.harness, card(262, 30, 300, 316, 'code', 26) + head(284, 54, 256, 'agent-harness-engineering', L.harness, 'code') +
      chip(330, 86, 'tool', L.tools) + chip(494, 86, 'limit', L.limits) + chip(330, 314, 'approve', L.approve) + chip(494, 314, 'trace', L.trace));
    // Architecture: the model core and the calls arranged around it.
    const cx = 412, cy = 198, orbit = `M${cx} ${cy - 72}a72 72 0 1 1 -0.1 0z`;
    const sat = [[-140, 9], [-30, 8], [150, 10]].map(([deg, r]) => [cx + 72 * Math.cos(deg * Math.PI / 180), cy + 72 * Math.sin(deg * Math.PI / 180), r]);
    b += zone('agent-architecture', 'llm', L.arch,
      `<circle class="zbg arch" cx="${cx}" cy="${cy}" r="96" fill="transparent"/>` +
      `<circle cx="${cx}" cy="${cy}" r="72" fill="none" class="stroke-llm" stroke-dasharray="2 6" stroke-width="1.6" opacity=".7"/>` +
      sat.map(([x, y]) => `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" class="stroke-llm" stroke-width="1.2" opacity=".35"/>`).join('') +
      sat.map(([x, y, r]) => circ(+x.toFixed(1), +y.toFixed(1), r, '', 'llm')).join('') +
      `<circle cx="${cx}" cy="${cy}" r="38" fill="url(#map-core)" class="stroke-llm" stroke-width="2"/>` +
      `<circle cx="${cx}" cy="${cy}" r="38" fill="none" class="stroke-llm ring-pulse" stroke-width="1.5"/>` +
      tx(cx, cy, 'LLM') + `<text class="cap t-llm" x="${cx}" y="${cy + 88}">${L.arch.toUpperCase()}</text>` +
      lp(orbit, 8, 'llm', 4) + lp(orbit, 8, 'llm', 3, 4));
    // Evaluation.
    const bars = [[628, 30], [652, 52], [676, 40], [700, 62]];
    b += zone('agent-evaluation', 'data', L.evalz, card(600, 124, 134, 150, 'data') + head2(614, 144, 'agent-evaluation', L.evalz, 'data') +
      `<path d="M616 256h104" class="stroke-mute" stroke-width="1.4"/>` +
      // Bars rest at a third of their height, then rise when the trace arrives.
      bars.map(([x, h], i) => { const lo = Math.round(h / 3), kt = `0;${(.55 + i * .05).toFixed(2)};${(.72 + i * .05).toFixed(2)};1`;
        return `<rect x="${x - 7}" y="${256 - lo}" width="14" height="${lo}" rx="3" class="fill-data"><animate attributeName="height" dur="${T}s" repeatCount="indefinite" values="${lo};${lo};${h};${h}" keyTimes="${kt}"/><animate attributeName="y" dur="${T}s" repeatCount="indefinite" values="${256 - lo};${256 - lo};${256 - h};${256 - h}" keyTimes="${kt}"/></rect>`; }).join('') +
      K.win(ok(716, 146, .8), T, .9, .99));
    // Anti-patterns: risks that hit the harness from below.
    b += zone('anti', 'warn', L.anti, card(92, 368, 642, 46, 'warn', 12) +
      `<g transform="translate(116 391)"><path d="M0-10L10 8H-10z" class="fill-warn"/><path d="M0-3.5v5M0 4.6v.4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>` +
      `<text class="cap l t-warn" x="136" y="392">${L.anti.toUpperCase()}</text><text class="sb" x="718" y="392" style="text-anchor:end">${cnt('anti')}</text>` +
      [340, 412, 484].map((x, i) => `<path d="M${x} 366V350" class="stroke-warn" stroke-width="1.6" stroke-dasharray="3 4" opacity=".7"/><circle cx="${x}" cy="350" r="3" class="fill-warn pulse" style="animation-delay:${i * .4}s"/>`).join(''));
    // Flow: user to prompt to model, then trace out to evaluation.
    b += e('M70 200H90', '', false) + e('M224 200H260', 'user', true) + e('M562 198H598', 'data', true);
    b += pk('M70 200H92', T, 0, .06, 'user', 4.5) + pk('M224 200H374', T, .08, .26, 'user', 4.5) + pk(`M${cx + 38} ${cy}H598`, T, .36, .54, 'data', 4.5);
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
})();
