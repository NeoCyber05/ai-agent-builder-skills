/* Interactive map and architecture diagrams. */
(() => {
  const A = window.ART;

  // Native buttons stay readable as the diagram reflows. Only the wires scale.
  A.map = (labels, icon) => {
    const node = (id, body = icon(id, 26)) =>
      `<button type="button" data-zone="${id}" aria-controls="panel">${body}<span>${labels[id]}</span></button>`;
    const graph = `<svg viewBox="0 0 134 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M18 27H30C44 27 38 9 54 9H80C96 9 90 27 104 27H116M30 27C44 27 38 45 54 45H80C96 45 90 27 104 27"/>
      <g fill="var(--panel)"><circle cx="12" cy="27" r="7"/><circle cx="122" cy="27" r="7"/></g>
      <g fill="currentColor"><rect x="60" y="2" width="14" height="14" rx="3"/><rect x="60" y="38" width="14" height="14" rx="3"/></g>
    </svg>`;
    const paths = ['M180 100H225Q250 100 250 125V175Q250 200 275 200H350',
      'M180 300H225Q250 300 250 275V225Q250 200 275 200H350',
      'M650 200H725Q750 200 750 175V125Q750 100 775 100H820',
      'M650 200H725Q750 200 750 225V275Q750 300 775 300H820'];
    return `<div class="map">
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" class="wires" aria-hidden="true">
        ${paths.map(d => `<path d="${d}"/><path class="signal" d="${d}" pathLength="100"/>`).join('')}
      </svg>
      <div class="port">${node('prompt')}${node('rag')}</div>
      <div class="harness">
        ${node('harness', icon('harness', 18))}
        ${node('tools', icon('tools'))}${node('context', icon('context'))}
        ${node('arch', graph)}
        ${node('safety', icon('safety'))}${node('runtime', icon('runtime'))}
      </div>
      <div class="port">${node('eval')}${node('anti')}</div>
    </div>`;
  };

  A.flow = i => {
    const diagrams = [
      ['M5 14H75', [[6,14],[74,14]]],
      ['M5 14H75', [[6,14],[40,14],[74,14]]],
      ['M5 14H75', [[6,14],[29,14],[52,14],[75,14]]],
      ['M6 14H26L43 5H74M26 14L43 23H74', [[6,14],[26,14],[74,5],[74,23]]],
      ['M6 14L39 5 74 14 39 23Z', [[6,14],[39,5],[39,23],[74,14]]],
      ['M6 5H40V23H74V5H40', [[6,5],[40,5],[40,23],[74,23]]],
      ['M6 14H74M55 14V4H25V14M55 14V24H25V14', [[6,14],[25,14],[55,14],[74,14]]],
      ['M6 14H26L48 5H74M26 14H74M26 14L48 23H74', [[6,14],[26,14],[74,5],[74,14],[74,23]]]
    ];
    const [d, nodes] = diagrams[i];
    return `<svg width="80" height="28" aria-hidden="true" fill="none" stroke-width="1.5" stroke="currentColor">
      <path d="${d}"/>${nodes.map(([cx,cy], n) => `<circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--panel)" ${i && n === 1 ? 'class="core"' : ''}/>`).join('')}
    </svg>`;
  };
})();
