const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const catalog = require(path.join(rootDir, 'js/data'));
global.window = globalThis;
global.NOVA_CATALOG = catalog;
global.NOVA_ANNOTATIONS = require(path.join(rootDir, 'js/sims/annotations'));
require(path.join(rootDir, 'js/sims/models3d'));
global.NOVA_SIMS = {};

const subjectFiles = {
  Physics: 'physics',
  Chemistry: 'chemistry',
  Biology: 'biology',
  Mathematics: 'math',
  'Computer Science & DSA': 'cs',
  'AI & Machine Learning': 'aiml',
  Electronics: 'electronics',
  Engineering: 'engineering'
};
for (const file of Object.values(subjectFiles)) require(path.join(rootDir, `js/sims/${file}`));
require(path.join(rootDir, 'js/sims/index'));

const visuallyInspected = new Set([
  'bio-07-translation', 'bio-12-photosynthesis', 'bio-13-respiration',
  'bio-14-enzyme', 'mat-05-waves', 'ai-09-nn-forward'
]);
const browserPlaybackChecked = new Map([
  ['bio-07-translation', 'Browser Step/Reset checked'],
  ['bio-12-photosynthesis', 'Browser Play/Pause/Reset checked'],
  ['mat-05-waves', 'Browser Play/Pause checked']
]);
const modeCounts = catalog.ALL_BOOKS.reduce((counts, book) => {
  const mode = global.NOVA_3D_MODELS.getMode(book);
  counts[mode] = (counts[mode] || 0) + 1;
  return counts;
}, {});
const registeredCount = Object.keys(global.NOVA_SIMS).filter(id => catalog.ALL_BOOKS.some(book => book.simId === id)).length;
const definitionLabelReviewCount = catalog.ALL_BOOKS.filter(book =>
  global.NOVA_ANNOTATIONS.getAnnotationsForBook(book).some(a => /^def-\d+$/.test(a.id))
).length;
const nativeThreeGaps = catalog.ALL_BOOKS.filter(book => {
  const factory = global.NOVA_SIMS[book.simId];
  return global.NOVA_3D_MODELS.getMode(book) === '3d' &&
    !(typeof factory === 'function' && factory.toString().includes('mountThreeScene(ctx.stageWrap'));
}).length;

function balancedBlock(source, marker, open, close) {
  const markerAt = source.indexOf(marker);
  if (markerAt < 0) return '';
  const start = source.indexOf(open, markerAt + marker.length);
  if (start < 0) return '';
  let depth = 0, quote = '', escaped = false;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === open) depth++;
    else if (ch === close && --depth === 0) return source.slice(start + 1, i);
  }
  return '';
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function short(value, max = 190) {
  const clean = String(value || '').replace(/\s+/g, ' ').trim().replaceAll('|', '\\|');
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

function namesFromSource(source, key) {
  const block = balancedBlock(source, `${key}:`, '[', ']');
  return unique([...block.matchAll(/label\s*:\s*(['"`])([\s\S]*?)\1/g)].map(m => m[2].replace(/\$\{[^}]+\}/g, '…')));
}

function snapshotInputNames(source) {
  const block = balancedBlock(source, 'inputs:', '{', '}');
  return unique([...block.matchAll(/(?:^|,)\s*([A-Za-z_$][\w$]*)\s*:/g)].map(m => m[1]));
}

function controlsFromSource(source) {
  const block = balancedBlock(source, 'buildControls(', '[', ']');
  return unique([...block.matchAll(/key\s*:\s*['"]([^'"]+)['"]/g)].map(m => m[1]));
}

function factoryPath(book) {
  return `js/sims/${subjectFiles[book.subjectName]}.js :: NOVA_SIMS[${book.simId}]`;
}

function sceneDescription(book, source, mode) {
  const directThree = source.includes('mountThreeScene(ctx.stageWrap');
  if (mode === 'hybrid') return 'Native enzyme–substrate 3D factory + synchronized Canvas Michaelis–Menten graph.';
  if (mode === '3d' && directThree) return 'Native Three.js geometry created in this simulation factory; Canvas is the WebGL fallback.';
  if (mode === '3d') return '3D declared; missing native topic scene — implementation gap.';
  return 'Topic-specific Canvas 2D factory; no generated scientific 3D overlay.';
}

const lines = [
  '# NOVA AI — 128 Simulation Implementation Audit',
  '',
  'Generated from the current catalog, one registered `NOVA_SIMS[simId]` factory per book, the annotation registry, each factory’s snapshot fields, and the educational content. Each row exposes the actual factory, declared mode, component names, math model, control keys, live metric labels, and playback handlers.',
  '',
  '## Root cause found in the initial implementation',
  '',
  '- `js/sims/models3d.js` selected a small set of generic scene archetypes for unrelated simulation IDs, so changing labels did not change the scientific model.',
  '- `js/workspace.js` mounted those generic overlays after native factories for selected subjects. The overlay cleared the stage container, replacing the factory canvas and obscuring its topic-specific drawing.',
  '- Several catalog mode flags did not match the renderer actually used, and the workspace mode badge trusted those flags rather than the registered simulation specification.',
  '- Some component labels came from generic education definitions rather than curated scene components. Rows identify these labels for anchor review instead of presenting them as visually verified.',
  '',
  '## Rebuild and audit coverage',
  '',
  `The current catalog has ${catalog.ALL_BOOKS.length} books and ${registeredCount} registered factories: ${modeCounts['2d'] || 0} 2D, ${modeCounts['3d'] || 0} native 3D, and ${modeCounts.hybrid || 0} hybrid. Native 3D factory gaps: ${nativeThreeGaps}. Browser visual review is complete for ${visuallyInspected.size} simulations. ${definitionLabelReviewCount} rows use definition-derived labels whose anchors still need individual review. Each book has a unique simulation ID scene key, and the generic archetype overlay is disabled.`,
  '',
  '**Scope note:** the automated engine suite exercises factory construction, tick, step, render, snapshots, reset, and disposal for all 128 entries. The audit does not claim 128 browser visual inspections; those remain pending. A row marked as a gap must be fixed before the corresponding acceptance item can be called complete.',
  ''
];

for (const subject of catalog.SUBJECTS) {
  const books = catalog.ALL_BOOKS.filter(book => book.subjectName === subject.name);
  lines.push(`## ${subject.name}`, '');
  lines.push('| Simulation ID / title | Concept / learning objective | Mode / actual renderer | Scientific scene objects / relationships | Playback and motion | Mathematical calculation | Adjustable variables | Live metric labels | Component labels | Playback tested | Visual inspection | Status |');
  lines.push('|---|---|---|---|---|---|---|---|---|---|---|---|');

  for (const book of books) {
    const factory = global.NOVA_SIMS[book.simId];
    const source = typeof factory === 'function' ? factory.toString() : '';
    const mode = global.NOVA_3D_MODELS.getMode(book);
    const annotations = global.NOVA_ANNOTATIONS.getAnnotationsForBook(book);
    const metricNames = namesFromSource(source, 'metrics');
    const inputs = snapshotInputNames(source);
    const controlKeys = controlsFromSource(source);
    const motion = book.edu?.guidedExperiment?.steps || [];
    const hasTick = /\btick\s*\(/.test(source);
    const hasStep = /\bstep\s*\(/.test(source);
    const hasReset = /\breset\s*\(/.test(source);
    const threeNative = source.includes('mountThreeScene(ctx.stageWrap');
    const gaps = [];
    if (typeof factory !== 'function') gaps.push('missing engine factory');
    if (mode === '3d' && !threeNative) gaps.push('declared 3D without native topic model');
    if (annotations.some(a => /^def-\d+$/.test(a.id))) gaps.push('definition-based labels; geometry anchors need review');
    if (!hasTick || !hasStep || !hasReset) gaps.push('playback handler review');
    const status = gaps.length
      ? `Review: ${gaps.join('; ')}`
      : visuallyInspected.has(book.simId)
        ? 'Topic factory present; browser visual review complete'
        : 'Topic factory present; browser visual review pending';
    const labelStatus = annotations.some(a => /^def-\d+$/.test(a.id)) ? 'Education-derived label set; verify every anchor against scene.' : 'Curated topic component labels.';
    const components = annotations.map(a => `${a.name} (${a.id})`).join('; ');
    const rels = annotations.map(a => `${a.id}→${(a.relatedConcepts || []).slice(0, 2).join('/')}`).join('; ');
    const scene = `${sceneDescription(book, source, mode)} Objects: ${components}. Relationships: ${rels}.`;
    const playback = `t=0, paused; tick=${hasTick ? 'yes' : 'no'}, step=${hasStep ? 'yes' : 'no'}, reset=${hasReset ? 'yes' : 'no'}. ${motion.join(' → ')}`;
    const variables = unique([...inputs, ...controlKeys, ...(book.edu?.variables || []).map(v => `${v.symbol} (${v.name}${v.unit ? `, ${v.unit}` : ''})`)]).join('; ');
    const metrics = metricNames.join('; ') || 'No statically named snapshot metrics; inspect factory snapshot.';
    const objective = (book.edu?.objectives || []).join('; ');
    const fields = [
      `**${book.simId}** · ${short(book.title, 84)}<br>${short(factoryPath(book), 130)}`,
      `**${short(book.topicName || book.title, 100)}**<br>${short(objective, 180)}`,
      `**${mode.toUpperCase()}**<br>${short(sceneDescription(book, source, mode), 140)}`,
      short(scene, 450),
      short(playback, 230),
      short(book.edu?.formula || 'No catalog formula.', 150),
      short(variables || 'No captured input keys.', 220),
      short(metrics, 180),
      `${short(annotations.map(a => a.name).join('; '), 210)}<br>${short(labelStatus, 105)}`,
      browserPlaybackChecked.get(book.simId) || 'Automated suite: tick/step/render/reset smoke',
      visuallyInspected.has(book.simId) ? 'Completed: browser visual inspection' : 'Pending: browser visual inspection',
      short(status, 150)
    ];
    lines.push(`| ${fields.join(' | ')} |`);
  }
  lines.push('');
}

const reportPath = path.join(rootDir, 'docs/SIMULATION_AUDIT.md');
fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
console.log(`Wrote ${catalog.ALL_BOOKS.length} simulation audit rows to ${path.relative(rootDir, reportPath)}`);
