(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NovaCovers = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  const cache = new Map();

  function escXml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function contrastInk(hex) {
    const clean = (hex || '#ecebe6').replace('#', '');
    if (clean.length !== 6) return '#141414';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum < 0.52 ? '#f4f1ea' : '#141414';
  }

  function wrapTitle(title, maxChars) {
    const words = String(title || '').split(/\s+/);
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const next = current ? current + ' ' + words[i] : words[i];
      if (next.length > maxChars && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);
    return lines.slice(0, 4);
  }

  function renderMotif(motif, fg, accent, seed) {
    const s = (seed % 7) + 1;
    const strokeSoft = fg === '#f4f1ea' ? 'rgba(244,241,234,0.28)' : 'rgba(20,20,20,0.20)';
    const fillSoft = fg === '#f4f1ea' ? 'rgba(244,241,234,0.10)' : 'rgba(20,20,20,0.06)';
    switch (motif) {
      case 'trajectory':
        return `
          <line x1="34" y1="278" x2="266" y2="278" stroke="${strokeSoft}" stroke-width="1.5"/>
          <line x1="50" y1="150" x2="50" y2="290" stroke="${strokeSoft}" stroke-width="1.5"/>
          <path d="M50 278 Q 145 ${110 + s * 6}, 252 278" fill="none" stroke="${fg}" stroke-width="3" stroke-dasharray="6 4"/>
          <circle cx="152" cy="${192 + s * 3}" r="11" fill="${accent}"/>
          <line x1="50" y1="278" x2="105" y2="205" stroke="${accent}" stroke-width="2.5"/>
          <circle cx="252" cy="278" r="6" fill="none" stroke="${fg}" stroke-width="2.5"/>
        `;
      case 'orbit':
        return `
          <ellipse cx="150" cy="215" rx="95" ry="44" transform="rotate(${-18 + s * 4} 150 215)" fill="none" stroke="${fg}" stroke-width="2"/>
          <ellipse cx="150" cy="215" rx="64" ry="26" transform="rotate(${24 - s * 3} 150 215)" fill="none" stroke="${strokeSoft}" stroke-width="1.5"/>
          <circle cx="136" cy="215" r="18" fill="${accent}"/>
          <circle cx="232" cy="196" r="8" fill="${fg}"/>
          <circle cx="88" cy="242" r="5" fill="${fg}"/>
        `;
      case 'wave':
        return `
          <line x1="30" y1="215" x2="270" y2="215" stroke="${strokeSoft}" stroke-width="1.5"/>
          <path d="M30 215 Q 60 ${150 + s * 4}, 90 215 T 150 215 T 210 215 T 270 215" fill="none" stroke="${fg}" stroke-width="3"/>
          <path d="M30 215 Q 60 ${255 - s * 4}, 90 215 T 150 215 T 210 215 T 270 215" fill="none" stroke="${accent}" stroke-width="2.2" stroke-dasharray="4 3"/>
        `;
      case 'optics':
        return `
          <ellipse cx="150" cy="215" rx="14" ry="62" fill="${fillSoft}" stroke="${fg}" stroke-width="2"/>
          <line x1="30" y1="215" x2="270" y2="215" stroke="${strokeSoft}" stroke-width="1.5"/>
          <polyline points="34,175 150,175 262,245" fill="none" stroke="${accent}" stroke-width="2.5"/>
          <polyline points="34,255 150,255 262,185" fill="none" stroke="${fg}" stroke-width="2"/>
          <circle cx="212" cy="215" r="5" fill="${accent}"/>
        `;
      case 'atom':
        return `
          <circle cx="150" cy="215" r="14" fill="${accent}"/>
          <ellipse cx="150" cy="215" rx="88" ry="30" fill="none" stroke="${fg}" stroke-width="1.8" transform="rotate(30 150 215)"/>
          <ellipse cx="150" cy="215" rx="88" ry="30" fill="none" stroke="${fg}" stroke-width="1.8" transform="rotate(-30 150 215)"/>
          <ellipse cx="150" cy="215" rx="88" ry="30" fill="none" stroke="${strokeSoft}" stroke-width="1.5" transform="rotate(90 150 215)"/>
          <circle cx="222" cy="186" r="5.5" fill="${fg}"/>
          <circle cx="84" cy="246" r="5.5" fill="${fg}"/>
        `;
      case 'molecule':
        return `
          <polygon points="150,152 204,183 204,245 150,276 96,245 96,183" fill="${fillSoft}" stroke="${fg}" stroke-width="2.5"/>
          <polygon points="150,168 190,191 190,237 150,260 110,237 110,191" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="5 4"/>
          <circle cx="150" cy="152" r="7" fill="${accent}"/>
          <circle cx="204" cy="245" r="7" fill="${fg}"/>
          <circle cx="96" cy="245" r="7" fill="${fg}"/>
        `;
      case 'flask':
        return `
          <path d="M126 148 H174 M134 148 V186 L92 268 Q88 276 98 276 H202 Q212 276 208 268 L166 186 V148" fill="${fillSoft}" stroke="${fg}" stroke-width="2.5"/>
          <path d="M104 242 H196 L206 268 Q208 274 200 274 H100 Q92 274 94 268 Z" fill="${accent}" opacity="0.85"/>
          <circle cx="140" cy="222" r="5" fill="${fg}"/>
          <circle cx="162" cy="204" r="4" fill="${fg}"/>
        `;
      case 'helix':
        return `
          <path d="M98 146 C 202 172, 98 214, 202 240 C 150 256, 120 268, 98 282" fill="none" stroke="${fg}" stroke-width="3"/>
          <path d="M202 146 C 98 172, 202 214, 98 240 C 150 256, 180 268, 202 282" fill="none" stroke="${accent}" stroke-width="3"/>
          <line x1="118" y1="164" x2="182" y2="164" stroke="${strokeSoft}" stroke-width="2"/>
          <line x1="126" y1="194" x2="174" y2="194" stroke="${strokeSoft}" stroke-width="2"/>
          <line x1="118" y1="224" x2="182" y2="224" stroke="${strokeSoft}" stroke-width="2"/>
          <line x1="122" y1="254" x2="178" y2="254" stroke="${strokeSoft}" stroke-width="2"/>
        `;
      case 'cell':
        return `
          <path d="M84 180 Q 150 132 218 174 Q 258 216 214 266 Q 148 292 86 254 Q 56 216 84 180 Z" fill="${fillSoft}" stroke="${fg}" stroke-width="2.5"/>
          <circle cx="148" cy="212" r="30" fill="${accent}" opacity="0.85"/>
          <circle cx="148" cy="212" r="11" fill="${fg}"/>
          <ellipse cx="196" cy="242" rx="18" ry="9" transform="rotate(-25 196 242)" fill="none" stroke="${fg}" stroke-width="2"/>
          <ellipse cx="104" cy="198" rx="14" ry="7" transform="rotate(35 104 198)" fill="none" stroke="${fg}" stroke-width="1.8"/>
        `;
      case 'calculus':
        return `
          <line x1="36" y1="268" x2="264" y2="268" stroke="${strokeSoft}" stroke-width="1.5"/>
          <line x1="56" y1="146" x2="56" y2="282" stroke="${strokeSoft}" stroke-width="1.5"/>
          <rect x="86" y="218" width="26" height="50" fill="${accent}" opacity="0.72"/>
          <rect x="116" y="196" width="26" height="72" fill="${accent}" opacity="0.58"/>
          <rect x="146" y="176" width="26" height="92" fill="${accent}" opacity="0.72"/>
          <rect x="176" y="164" width="26" height="104" fill="${accent}" opacity="0.58"/>
          <path d="M44 256 C 95 240, 145 168, 250 156" fill="none" stroke="${fg}" stroke-width="3"/>
        `;
      case 'circle':
        return `
          <line x1="36" y1="215" x2="264" y2="215" stroke="${strokeSoft}" stroke-width="1.5"/>
          <line x1="150" y1="140" x2="150" y2="286" stroke="${strokeSoft}" stroke-width="1.5"/>
          <circle cx="150" cy="215" r="64" fill="${fillSoft}" stroke="${fg}" stroke-width="2.5"/>
          <line x1="150" y1="215" x2="198" y2="173" stroke="${accent}" stroke-width="3"/>
          <line x1="198" y1="173" x2="198" y2="215" stroke="${fg}" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="198" cy="173" r="6" fill="${accent}"/>
        `;
      case 'matrix':
        return `
          <path d="M74 156 H58 V274 H74" fill="none" stroke="${fg}" stroke-width="3"/>
          <path d="M226 156 H242 V274 H226" fill="none" stroke="${fg}" stroke-width="3"/>
          <rect x="88" y="170" width="32" height="32" rx="4" fill="${accent}"/>
          <rect x="134" y="170" width="32" height="32" rx="4" fill="${fillSoft}" stroke="${fg}" stroke-width="1.8"/>
          <rect x="180" y="170" width="32" height="32" rx="4" fill="${fillSoft}" stroke="${fg}" stroke-width="1.8"/>
          <rect x="88" y="216" width="32" height="32" rx="4" fill="${fillSoft}" stroke="${fg}" stroke-width="1.8"/>
          <rect x="134" y="216" width="32" height="32" rx="4" fill="${accent}"/>
          <rect x="180" y="216" width="32" height="32" rx="4" fill="${fillSoft}" stroke="${fg}" stroke-width="1.8"/>
        `;
      case 'bars':
        return `
          <rect x="48" y="226" width="22" height="48" rx="3" fill="${fg}"/>
          <rect x="80" y="192" width="22" height="82" rx="3" fill="${accent}"/>
          <rect x="112" y="210" width="22" height="64" rx="3" fill="${fg}"/>
          <rect x="144" y="162" width="22" height="112" rx="3" fill="${accent}"/>
          <rect x="176" y="182" width="22" height="92" rx="3" fill="${fg}"/>
          <rect x="208" y="148" width="22" height="126" rx="3" fill="${fg}"/>
          <line x1="38" y1="278" x2="262" y2="278" stroke="${strokeSoft}" stroke-width="1.5"/>
        `;
      case 'tree':
        return `
          <line x1="150" y1="164" x2="96" y2="212" stroke="${fg}" stroke-width="2.2"/>
          <line x1="150" y1="164" x2="204" y2="212" stroke="${fg}" stroke-width="2.2"/>
          <line x1="96" y1="212" x2="68" y2="260" stroke="${strokeSoft}" stroke-width="2"/>
          <line x1="96" y1="212" x2="124" y2="260" stroke="${strokeSoft}" stroke-width="2"/>
          <line x1="204" y1="212" x2="176" y2="260" stroke="${strokeSoft}" stroke-width="2"/>
          <line x1="204" y1="212" x2="232" y2="260" stroke="${strokeSoft}" stroke-width="2"/>
          <circle cx="150" cy="164" r="14" fill="${accent}"/>
          <circle cx="96" cy="212" r="12" fill="${fg}"/>
          <circle cx="204" cy="212" r="12" fill="${fg}"/>
          <circle cx="68" cy="260" r="10" fill="${fillSoft}" stroke="${fg}" stroke-width="2"/>
          <circle cx="124" cy="260" r="10" fill="${fillSoft}" stroke="${fg}" stroke-width="2"/>
          <circle cx="176" cy="260" r="10" fill="${fillSoft}" stroke="${fg}" stroke-width="2"/>
          <circle cx="232" cy="260" r="10" fill="${accent}"/>
        `;
      case 'neural':
        return `
          <g stroke="${strokeSoft}" stroke-width="1.5">
            <line x1="68" y1="176" x2="150" y2="160"/><line x1="68" y1="176" x2="150" y2="215"/><line x1="68" y1="176" x2="150" y2="270"/>
            <line x1="68" y1="254" x2="150" y2="160"/><line x1="68" y1="254" x2="150" y2="215"/><line x1="68" y1="254" x2="150" y2="270"/>
            <line x1="150" y1="160" x2="232" y2="215"/><line x1="150" y1="215" x2="232" y2="215"/><line x1="150" y1="270" x2="232" y2="215"/>
          </g>
          <circle cx="68" cy="176" r="12" fill="${fg}"/><circle cx="68" cy="254" r="12" fill="${fg}"/>
          <circle cx="150" cy="160" r="12" fill="${accent}"/><circle cx="150" cy="215" r="12" fill="${fg}"/><circle cx="150" cy="270" r="12" fill="${accent}"/>
          <circle cx="232" cy="215" r="14" fill="${accent}"/>
        `;
      case 'circuit':
        return `
          <path d="M44 190 H94 L112 165 V265 L94 240 H44" fill="none" stroke="${fg}" stroke-width="2.4"/>
          <path d="M112 185 H160 Q205 185 205 215 Q205 245 160 245 H112 Z" fill="${fillSoft}" stroke="${fg}" stroke-width="2.6"/>
          <line x1="205" y1="215" x2="256" y2="215" stroke="${accent}" stroke-width="3"/>
          <circle cx="256" cy="215" r="7" fill="${accent}"/>
          <circle cx="44" cy="190" r="5" fill="${fg}"/>
          <circle cx="44" cy="240" r="5" fill="${fg}"/>
        `;
      case 'truss':
        return `
          <polygon points="56,262 150,164 244,262" fill="${fillSoft}" stroke="${fg}" stroke-width="2.6"/>
          <line x1="103" y1="213" x2="197" y2="213" stroke="${fg}" stroke-width="2"/>
          <line x1="103" y1="213" x2="150" y2="262" stroke="${accent}" stroke-width="2.4"/>
          <line x1="197" y1="213" x2="150" y2="262" stroke="${accent}" stroke-width="2.4"/>
          <line x1="150" y1="164" x2="150" y2="262" stroke="${fg}" stroke-width="2"/>
          <circle cx="150" cy="164" r="7" fill="${accent}"/>
          <circle cx="56" cy="262" r="7" fill="${fg}"/>
          <circle cx="244" cy="262" r="7" fill="${fg}"/>
        `;
      case 'robotics':
        return `
          <rect x="64" y="258" width="60" height="16" rx="4" fill="${fg}"/>
          <line x1="94" y1="258" x2="152" y2="192" stroke="${fg}" stroke-width="8" stroke-linecap="round"/>
          <line x1="152" y1="192" x2="228" y2="212" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
          <circle cx="94" cy="258" r="10" fill="${accent}"/>
          <circle cx="152" cy="192" r="10" fill="${fg}"/>
          <circle cx="228" cy="212" r="8" fill="none" stroke="${fg}" stroke-width="3"/>
          <path d="M182 146 A 78 78 0 0 1 248 232" fill="none" stroke="${strokeSoft}" stroke-width="2" stroke-dasharray="5 4"/>
        `;
      default:
        return `
          <circle cx="150" cy="215" r="56" fill="${fillSoft}" stroke="${fg}" stroke-width="2"/>
          <circle cx="150" cy="215" r="24" fill="${accent}"/>
          <line x1="56" y1="215" x2="244" y2="215" stroke="${strokeSoft}" stroke-width="1.5"/>
        `;
    }
  }

  function buildCoverSvg(book) {
    const bg = book.cover || '#ecebe6';
    const fg = contrastInk(bg);
    const accent = book.endpaper && book.endpaper !== bg ? book.endpaper : (fg === '#141414' ? '#d62b20' : '#f5e72d');
    const subFg = fg === '#f4f1ea' ? 'rgba(244,241,234,0.72)' : 'rgba(20,20,20,0.62)';
    const borderCol = fg === '#f4f1ea' ? 'rgba(244,241,234,0.22)' : 'rgba(20,20,20,0.16)';

    const lines = wrapTitle(book.title, 15);
    const fontSize = lines.length >= 3 ? 23 : (lines.some(l => l.length > 13) ? 24 : 28);
    const lineHeight = fontSize * 1.1;
    const titleSvg = lines.map((line, idx) =>
      `<text x="26" y="${78 + idx * lineHeight}" font-family="'Inter Tight', 'Inter', Arial, sans-serif" font-weight="700" font-size="${fontSize}" letter-spacing="-0.8" fill="${fg}">${escXml(line)}</text>`
    ).join('');

    const motifSvg = renderMotif(book.motif || 'orbit', fg, accent, book.index || 1);

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 398" width="300" height="398">
      <rect width="300" height="398" fill="${bg}"/>
      <rect x="14" y="14" width="272" height="370" fill="none" stroke="${borderCol}" stroke-width="1"/>
      <text x="26" y="38" font-family="'Inter', Arial, sans-serif" font-weight="600" font-size="10.5" letter-spacing="1.6" fill="${subFg}">${escXml((book.subjectName || book.category || '').toUpperCase())}</text>
      <text x="274" y="38" text-anchor="end" font-family="'Inter', Arial, sans-serif" font-weight="600" font-size="10.5" letter-spacing="1.2" fill="${subFg}">${escXml(book.code || 'SIM')}</text>
      <line x1="26" y1="48" x2="274" y2="48" stroke="${borderCol}" stroke-width="1"/>
      ${titleSvg}
      ${motifSvg}
      <line x1="26" y1="330" x2="274" y2="330" stroke="${borderCol}" stroke-width="1"/>
      <text x="26" y="350" font-family="'Inter', Arial, sans-serif" font-weight="600" font-size="10.5" fill="${fg}">${escXml(book.simulationType || 'Interactive Sim')}</text>
      <text x="26" y="368" font-family="'Inter', Arial, sans-serif" font-weight="500" font-size="9.5" fill="${subFg}">${escXml(book.difficulty || 'Intermediate')} · ${escXml(book.academicLevel || 'Undergraduate')}</text>
      <text x="274" y="368" text-anchor="end" font-family="'Inter Tight', Arial, sans-serif" font-weight="700" font-size="10" letter-spacing="0.8" fill="${fg}">NOVA AI</text>
    </svg>`;
  }

  function coverUrl(book) {
    const key = book.id || book.simId || book.title;
    if (cache.has(key)) return cache.get(key);
    const svg = buildCoverSvg(book);
    const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    cache.set(key, uri);
    return uri;
  }

  return { coverUrl, buildCoverSvg };
});
