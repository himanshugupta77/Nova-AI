(function (root) {
  'use strict';

  const GREEK = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ',
    mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', varpi: 'ϖ', rho: 'ρ', sigma: 'σ', varsigma: 'ς',
    tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'ϕ', chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ',
    Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω'
  };

  const SYMBOLS = {
    pm: '±', mp: '∓', times: '×', cdot: '·', div: '÷', le: '≤', leq: '≤', ge: '≥', geq: '≥',
    ne: '≠', neq: '≠', approx: '≈', equiv: '≡', propto: '∝', infinity: '∞', infty: '∞',
    rightarrow: '→', to: '→', leftarrow: '←', leftrightarrow: '↔', Rightarrow: '⇒',
    Leftarrow: '⇐', mapsto: '↦', sum: '∑', prod: '∏', int: '∫', partial: '∂', nabla: '∇',
    degree: '°', angle: '∠', hbar: 'ℏ', ell: 'ℓ', therefore: '∴', because: '∵',
    langle: '⟨', rangle: '⟩', parallel: '∥', perp: '⊥', sim: '∼', cong: '≅'
  };

  const SUBSCRIPT = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
    '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎', a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ',
    k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ'
  };

  const SUPERSCRIPT = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾', n: 'ⁿ', i: 'ⁱ', a: 'ᵃ', e: 'ᵉ', o: 'ᵒ',
    x: 'ˣ', y: 'ʸ', z: 'ᶻ', t: 'ᵗ', m: 'ᵐ', r: 'ʳ', s: 'ˢ', h: 'ʰ'
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function isEscaped(source, index) {
    let slashes = 0;
    for (let pos = index - 1; pos >= 0 && source[pos] === '\\'; pos--) slashes++;
    return slashes % 2 === 1;
  }

  function findFenceEnd(source, start) {
    const lineEnd = source.indexOf('\n', start);
    const opening = (lineEnd < 0 ? source.slice(start) : source.slice(start, lineEnd)).replace(/\r$/, '');
    const match = /^ {0,3}(`{3,}|~{3,})/.exec(opening);
    if (!match) return -1;
    const marker = match[1][0] === '`' ? '\\x60' : '~';
    const close = new RegExp('^ {0,3}' + marker + '{' + match[1].length + ',}[ \\t]*$');
    if (lineEnd < 0) return source.length;

    let cursor = lineEnd + 1;
    while (cursor < source.length) {
      const nextLineEnd = source.indexOf('\n', cursor);
      const end = nextLineEnd < 0 ? source.length : nextLineEnd;
      const line = source.slice(cursor, end).replace(/\r$/, '');
      if (close.test(line)) return nextLineEnd < 0 ? source.length : nextLineEnd + 1;
      if (nextLineEnd < 0) break;
      cursor = nextLineEnd + 1;
    }
    return source.length;
  }

  function findCodeSpanEnd(source, start, runLength) {
    let cursor = start + runLength;
    while (cursor < source.length) {
      const next = source.indexOf('`', cursor);
      if (next < 0) return -1;
      let end = next + 1;
      while (source[end] === '`') end++;
      if (end - next === runLength) return end;
      cursor = end;
    }
    return -1;
  }

  function findMathEnd(source, start, delimiter, isSingleDollar) {
    let cursor = start;
    while (cursor < source.length) {
      let next;
      if (isSingleDollar) {
        next = source.indexOf('$', cursor);
        if (next < 0) return -1;
        if (!isEscaped(source, next) && source[next + 1] !== '$' && !/\s/.test(source[next - 1] || '')) return next;
        cursor = next + 1;
        continue;
      }
      next = source.indexOf(delimiter, cursor);
      if (next < 0) return -1;
      if (!isEscaped(source, next)) return next;
      cursor = next + delimiter.length;
    }
    return -1;
  }

  function tokenizeMath(source) {
    const tokens = [];
    let output = '';
    let index = 0;

    while (index < source.length) {
      const atLineStart = index === 0 || source[index - 1] === '\n';
      if (atLineStart) {
        const fenceEnd = findFenceEnd(source, index);
        if (fenceEnd >= 0) {
          output += source.slice(index, fenceEnd);
          index = fenceEnd;
          continue;
        }
      }

      if (source[index] === '`') {
        let runEnd = index + 1;
        while (source[runEnd] === '`') runEnd++;
        const spanEnd = findCodeSpanEnd(source, index, runEnd - index);
        if (spanEnd >= 0) {
          output += source.slice(index, spanEnd);
          index = spanEnd;
          continue;
        }
      }

      let open = '';
      let close = '';
      let displayMode = false;
      let singleDollar = false;
      if (source.startsWith('$$', index) && !isEscaped(source, index)) {
        open = close = '$$';
        displayMode = true;
      } else if (source.startsWith('\\[', index) && !isEscaped(source, index)) {
        open = '\\[';
        close = '\\]';
        displayMode = true;
      } else if (source.startsWith('\\(', index) && !isEscaped(source, index)) {
        open = '\\(';
        close = '\\)';
      } else if (source[index] === '$' && source[index + 1] !== '$' && !isEscaped(source, index)) {
        open = close = '$';
        singleDollar = true;
      }

      if (open) {
        const contentStart = index + open.length;
        const end = findMathEnd(source, contentStart, close, singleDollar);
        if (end > contentStart && source.slice(contentStart, end).trim()) {
          const placeholder = `NOVATUTORMATHPLACEHOLDER${tokens.length}END`;
          tokens.push({ placeholder, tex: source.slice(contentStart, end).trim(), displayMode });
          output += placeholder;
          index = end + close.length;
          continue;
        }
      }

      output += source[index];
      index++;
    }

    return { text: output, tokens };
  }

  function convertScript(value, map) {
    return Array.from(value).map(char => map[char] || char).join('');
  }

  function fallbackMath(tex) {
    let value = String(tex || '').trim();
    const chemistry = /^\\(?:ce|pu)\s*\{([\s\S]*)\}$/.exec(value);
    if (chemistry) {
      value = chemistry[1].replace(/([A-Z][a-z]?)(\d+)/g, '$1_{$2}');
      value = value.replace(/\s+<=>\s+/g, ' ⇌ ').replace(/\s+<->\s+/g, ' ↔ ')
        .replace(/\s+->\s+/g, ' → ').replace(/\s+<-\s+/g, ' ← ');
    }

    value = value
      .replace(/\\(?:d?frac|tfrac)\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1/$2)')
      .replace(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)')
      .replace(/\\(?:text|mathrm|operatorname|ce|pu|mathbf|mathit|mathsf|mathtt)\s*\{([^{}]*)\}/g, '$1')
      .replace(/\\(?:left|right|displaystyle|textstyle|scriptstyle|quad|qquad|,|;|!|:)/g, ' ')
      .replace(/\\(?:begin|end)\s*\{[^{}]*\}/g, ' ')
      .replace(/\\(?:overline|bar|vec|hat|tilde)\s*\{([^{}]*)\}/g, '$1');

    value = value.replace(/\\([A-Za-z]+)/g, (command, name) => GREEK[name] || SYMBOLS[name] || name);
    value = value
      .replace(/\\([{}$%&#_])/g, '$1')
      .replace(/\\\\/g, ' ')
      .replace(/\^\{([^{}]+)\}|\^([A-Za-z0-9+=()-])/g, (_all, group, single) => convertScript(group || single, SUPERSCRIPT))
      .replace(/_\{([^{}]+)\}|_([A-Za-z0-9+=()-])/g, (_all, group, single) => convertScript(group || single, SUBSCRIPT))
      .replace(/[{}]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    return value || String(tex || '').replace(/[\\${}]/g, '').trim();
  }

  function renderMath(token) {
    const katex = root.katex;
    if (katex && typeof katex.renderToString === 'function' && token.tex.length <= 6000) {
      try {
        return katex.renderToString(token.tex, {
          displayMode: token.displayMode,
          throwOnError: true,
          trust: false,
          strict: 'ignore',
          output: 'htmlAndMathml'
        });
      } catch (_) {
        // An unsupported command gets a compact readable form below.
      }
    }

    const readable = fallbackMath(token.tex);
    const style = token.displayMode ? ' tutor-math-fallback-block' : '';
    return `<span class="tutor-math-fallback${style}" aria-label="Math notation">${escapeHtml(readable)}</span>`;
  }

  function stripMarkdownForPlainText(value) {
    return String(value)
      .replace(/^\s{0,3}#{1,6}\s+/gm, '')
      .replace(/^\s*>\s?/gm, '')
      .replace(/^\s*[-*+]\s+/gm, '• ')
      .replace(/^\s*\d+[.)]\s+/gm, '')
      .replace(/\*\*(.*?)\*\*|__(.*?)__/g, '$1$2')
      .replace(/\*(.*?)\*|_(.*?)_/g, '$1$2')
      .replace(/`{1,3}([\s\S]*?)`{1,3}/g, '$1');
  }

  function plainFallback(source, tokens) {
    let value = stripMarkdownForPlainText(source);
    for (const token of tokens) value = value.split(token.placeholder).join(fallbackMath(token.tex));
    return `<div class="tutor-rich-text">${escapeHtml(value).replace(/\r?\n/g, '<br>')}</div>`;
  }

  function render(source) {
    const input = String(source == null ? '' : source);
    const parsedMath = tokenizeMath(input);
    const marked = root.marked;
    const purifier = root.DOMPurify;
    if (!marked || typeof marked.parse !== 'function' || !purifier || typeof purifier.sanitize !== 'function') {
      return plainFallback(input, parsedMath.tokens);
    }

    try {
      let html = marked.parse(parsedMath.text, { gfm: true, breaks: false });
      html = purifier.sanitize(html, { USE_PROFILES: { html: true } });
      for (const token of parsedMath.tokens) {
        html = html.split(token.placeholder).join(renderMath(token));
      }
      html = purifier.sanitize(html);
      return `<div class="tutor-rich-text">${html}</div>`;
    } catch (_) {
      return plainFallback(input, parsedMath.tokens);
    }
  }

  const api = { render };
  root.NovaTutorFormatting = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
