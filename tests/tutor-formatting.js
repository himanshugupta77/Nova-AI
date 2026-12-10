const assert = require('node:assert/strict');
const marked = require('marked');
const katex = require('katex');

require('../node_modules/katex/dist/contrib/mhchem.min.js');

global.window = {
  marked,
  katex,
  // Formatting fixtures focus on emitted Markdown and math markup; the app uses
  // the real browser DOMPurify bundle before and after inserting KaTeX output.
  DOMPurify: { sanitize: html => html }
};

const { render } = require('../js/tutor-formatting.js');

const sample = [
  '**Initial Velocity ($v_0$):**',
  '',
  'The launch angle is $\\theta$. The signed result is $\\pm$.',
  '',
  '- Horizontal: $v_x = v_0 \\cos(\\theta)$',
  '- Vertical: $v_y = v_0 \\sin(\\theta)$',
  '',
  '### Physics',
  '',
  'The force law is displayed below.',
  '',
  '\\[F = ma\\]',
  '',
  '$$x = v_0 t + \\frac{1}{2}gt^2$$',
  '',
  'Chemical reaction: $\\ce{2H_2 + O_2 -> 2H_2O}$.',
  '',
  'Fraction and subscript: $\\frac{1}{2}gt^2$. Inline code: `v_0 = 26`.',
  '',
  '```js',
  'const velocity = 26;',
  '```',
  '',
  'A final paragraph checks multiline spacing.'
].join('\n');

const html = render(sample);
const visible = html.replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/gi, '')
  .replace(/<math\b[\s\S]*?<\/math>/gi, '');

assert.match(html, /<strong>Initial Velocity/);
assert.match(html, /<ul>[\s\S]*<li>/);
assert.match(html, /<h3>Physics<\/h3>/);
assert.match(html, /<pre><code class="language-js">/);
assert.match(html, /<code>v_0 = 26<\/code>/);
assert.match(html, /<p>The force law is displayed below\.<\/p>/);
assert.match(html, /<p>A final paragraph checks multiline spacing\.<\/p>/);
assert.match(html, /class="katex-display"/);
assert.ok((html.match(/class="katex"/g) || []).length >= 7, 'expected inline, physics, fraction, and chemical math');
assert.doesNotMatch(visible, /\$|\\(?:theta|pm|frac|ce)\b/);

const unsupported = render('Unsupported notation: $\\notARealCommand{v_0} + \\theta$.');
assert.match(unsupported, /class="tutor-math-fallback/);
assert.match(unsupported, /v₀/);
assert.match(unsupported, /θ/);
assert.doesNotMatch(unsupported, /\$|\\notARealCommand|\\theta/);

const codeMath = render('Keep literal code as code: `$v_0$` and format real math $\\theta$.');
assert.match(codeMath, /<code>\$v_0\$<\/code>/);
assert.match(codeMath, /class="katex"/);

console.log('Tutor formatting checks passed: Markdown, lists, Greek, physics and chemical math, fractions, code, multiline paragraphs, unsupported-math fallback, and code-span protection.');
