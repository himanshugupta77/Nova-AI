(function (root) {
  let threePromise = null;
  let orbitControlsPromise = null;
  let bloomPromise = null;

  const NEON = {
    red: '#FF4E42',
    crimson: '#FF5C4D',
    pink: '#FF3DAB',
    orange: '#FF873D',
    amber: '#FFB45E',
    burnt: '#A64B20',
    warm: '#D96B32',
    bronze: '#71401F',
    yellow: '#FFB45E',
    green: '#39FF88',
    cyan: '#00E5FF',
    blue: '#3685FF',
    purple: '#B45CFF',
    ink: '#F4F1EA',
    mute: '#D6C6BD'
  };

  const PALETTE_BG = ['#050505', '#060608', '#08080A', '#0A0A0D', '#0D0B0A'];

  const LEGACY_COLOR_MAP = {
    '#141414': '#F4F1EA',
    '#2f2e2b': '#E6DDD5',
    '#1d4fd6': '#3685FF',
    '#2563eb': '#3685FF',
    '#f26b1d': '#FF873D',
    '#f0491f': '#FF873D',
    '#1b6e42': '#39FF88',
    '#15803d': '#39FF88',
    '#5c4b99': '#B45CFF',
    '#b42318': '#FF4E42',
    '#dc2626': '#FF4E42',
    '#ec3d8c': '#FF3DAB',
    '#d92d7c': '#FF3DAB',
    '#0e7490': '#00E5FF',
    '#d97706': '#FFB45E',
    '#f5e72d': '#FFB45E',
    '#f5c542': '#FFB45E',
    '#86827a': '#B4AEA6',
    '#99958c': '#A8A29A',
    '#e6e0d2': 'rgba(255, 255, 255, 0.08)',
    '#ede9de': 'rgba(255, 255, 255, 0.06)',
    '#d6d0c4': 'rgba(255, 255, 255, 0.10)',
    '#fffdf8': 'rgba(255, 255, 255, 0.05)'
  };

  function mapNeonColor(val) {
    if (typeof val !== 'string') return val;
    const low = val.trim().toLowerCase();
    if (low.startsWith('rgba(20,20,20,') || low.startsWith('rgba(20, 20, 20,')) {
      return val.replace(/rgba\(\s*20\s*,\s*20\s*,\s*20/i, 'rgba(244, 241, 234');
    }
    return LEGACY_COLOR_MAP[low] || val;
  }

  function clearNeonStage(ctx, w, h) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#050505');
    grad.addColorStop(0.5, '#070709');
    grad.addColorStop(1, '#09090B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const rad = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.48, Math.max(w, h) * 0.55);
    rad.addColorStop(0, 'rgba(30, 32, 38, 0.24)');
    rad.addColorStop(1, 'rgba(5, 5, 5, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }

  function installNeonThemeProxy(rawCtx, canvas) {
    if (!rawCtx || rawCtx.__novaNeonProxy) return rawCtx;
    const bgHexes = new Set(['#fbfaf6', '#f9f6ef', '#f4f1ea', '#ffffff', '#fff', '#0b0709']);
    const origFillRect = rawCtx.fillRect.bind(rawCtx);
    const origFill = rawCtx.fill.bind(rawCtx);
    const origClearRect = rawCtx.clearRect.bind(rawCtx);
    const origStroke = rawCtx.stroke.bind(rawCtx);
    const origStrokeRect = rawCtx.strokeRect.bind(rawCtx);
    let lastRawFill = '';

    const protoObj = typeof CanvasRenderingContext2D !== 'undefined'
      ? CanvasRenderingContext2D.prototype
      : Object.getPrototypeOf(rawCtx);
    const fillDesc = protoObj ? Object.getOwnPropertyDescriptor(protoObj, 'fillStyle') : null;
    const strokeDesc = protoObj ? Object.getOwnPropertyDescriptor(protoObj, 'strokeStyle') : null;

    if (fillDesc && fillDesc.set && fillDesc.get) {
      Object.defineProperty(rawCtx, 'fillStyle', {
        get() { return fillDesc.get.call(this); },
        set(v) {
          lastRawFill = typeof v === 'string' ? v.trim().toLowerCase() : '';
          if (bgHexes.has(lastRawFill)) {
            fillDesc.set.call(this, v);
          } else {
            fillDesc.set.call(this, mapNeonColor(v));
          }
        },
        configurable: true
      });
    }
    if (strokeDesc && strokeDesc.set && strokeDesc.get) {
      Object.defineProperty(rawCtx, 'strokeStyle', {
        get() { return strokeDesc.get.call(this); },
        set(v) { strokeDesc.set.call(this, mapNeonColor(v)); },
        configurable: true
      });
    }

    rawCtx.clearRect = function (x, y, w, h) {
      origClearRect(x, y, w, h);
      const cw = canvas?.clientWidth || 600;
      const ch = canvas?.clientHeight || 360;
      if (Math.abs(w) >= cw * 0.72 && Math.abs(h) >= ch * 0.72) {
        clearNeonStage(rawCtx, cw, ch);
      }
    };

    rawCtx.fillRect = function (x, y, w, h) {
      const cw = canvas?.clientWidth || 600;
      const ch = canvas?.clientHeight || 360;
      if (bgHexes.has(lastRawFill) && Math.abs(w) >= cw * 0.72 && Math.abs(h) >= ch * 0.72) {
        clearNeonStage(rawCtx, cw, ch);
        return;
      }
      if (lastRawFill === '#fbfaf6' || lastRawFill === '#f9f6ef' || lastRawFill === '#f4f1ea' || lastRawFill === '#ffffff' || lastRawFill === '#fff') {
        if (fillDesc?.set) fillDesc.set.call(rawCtx, '#121216');
      }
      const prevBlur = rawCtx.shadowBlur;
      const prevCol = rawCtx.shadowColor;
      if (!prevBlur && String(rawCtx.fillStyle || '').startsWith('#')) {
        rawCtx.shadowColor = rawCtx.fillStyle;
        rawCtx.shadowBlur = 7;
      }
      origFillRect(x, y, w, h);
      rawCtx.shadowBlur = prevBlur;
      rawCtx.shadowColor = prevCol;
    };

    rawCtx.fill = function (...args) {
      if (lastRawFill === '#fbfaf6' || lastRawFill === '#f9f6ef' || lastRawFill === '#f4f1ea' || lastRawFill === '#ffffff' || lastRawFill === '#fff') {
        if (fillDesc?.set) fillDesc.set.call(rawCtx, '#121216');
      }
      const prevBlur = rawCtx.shadowBlur;
      const prevCol = rawCtx.shadowColor;
      if (!prevBlur && String(rawCtx.fillStyle || '').startsWith('#')) {
        rawCtx.shadowColor = rawCtx.fillStyle;
        rawCtx.shadowBlur = 8;
      }
      const res = origFill(...args);
      rawCtx.shadowBlur = prevBlur;
      rawCtx.shadowColor = prevCol;
      return res;
    };

    rawCtx.stroke = function (...args) {
      const prevBlur = rawCtx.shadowBlur;
      const prevCol = rawCtx.shadowColor;
      if (!prevBlur) {
        const sc = String(rawCtx.strokeStyle || '');
        if (sc.startsWith('#') && sc.toLowerCase() !== '#f4f1ea') {
          rawCtx.shadowColor = sc;
          rawCtx.shadowBlur = 7;
        }
      }
      const res = origStroke(...args);
      rawCtx.shadowBlur = prevBlur;
      rawCtx.shadowColor = prevCol;
      return res;
    };

    rawCtx.strokeRect = function (...args) {
      const prevBlur = rawCtx.shadowBlur;
      const prevCol = rawCtx.shadowColor;
      if (!prevBlur && String(rawCtx.strokeStyle || '').startsWith('#')) {
        rawCtx.shadowColor = rawCtx.strokeStyle;
        rawCtx.shadowBlur = 8;
      }
      const res = origStrokeRect(...args);
      rawCtx.shadowBlur = prevBlur;
      rawCtx.shadowColor = prevCol;
      return res;
    };

    rawCtx.__novaNeonProxy = true;
    return rawCtx;
  }

  async function loadThree() {
    if (root.THREE) return root.THREE;
    if (!threePromise) {
      threePromise = import('/vendor/three/three.module.js')
        .then(mod => {
          root.THREE = mod;
          return mod;
        })
        .catch((err) => {
          console.warn('[NOVA] Three.js could not be loaded from /vendor/three. Open NOVA through its local server (npm start), not as a file:// page.', err);
          return null;
        });
    }
    return threePromise;
  }

  async function loadOrbitControls() {
    if (root.THREE_OrbitControls) return root.THREE_OrbitControls;
    if (!orbitControlsPromise) {
      orbitControlsPromise = import('/vendor/three-addons/controls/OrbitControls.js')
        .then(mod => {
          root.THREE_OrbitControls = mod.OrbitControls || null;
          return root.THREE_OrbitControls;
        })
        .catch(() => null);
    }
    return orbitControlsPromise;
  }

  async function loadBloomModules() {
    if (root.THREE_Bloom) return root.THREE_Bloom;
    if (!bloomPromise) {
      bloomPromise = Promise.all([
        import('/vendor/three-addons/postprocessing/EffectComposer.js'),
        import('/vendor/three-addons/postprocessing/RenderPass.js'),
        import('/vendor/three-addons/postprocessing/UnrealBloomPass.js')
      ])
        .then(([compMod, renderMod, bloomMod]) => {
          root.THREE_Bloom = {
            EffectComposer: compMod.EffectComposer,
            RenderPass: renderMod.RenderPass,
            UnrealBloomPass: bloomMod.UnrealBloomPass
          };
          return root.THREE_Bloom;
        })
        .catch(() => null);
    }
    return bloomPromise;
  }

  function hasWebGL() {
    try {
      const c = document.createElement('canvas');
      // Three r187 no longer supports WebGL 1; test the actual context it needs.
      return !!c.getContext('webgl2');
    } catch (_) {
      return false;
    }
  }

  function setupCanvas(container, heightPx) {
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = installNeonThemeProxy(canvas.getContext('2d'), canvas);
    const state = { canvas, ctx, w: 600, h: 400, dpr: 1 };

    function resize() {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width || 640));
      const h = Math.max(1, Math.round(rect.height || heightPx || 400));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      state.w = w;
      state.h = h;
      state.dpr = dpr;
      state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    state.resize = resize;
    resize();
    return state;
  }

  function drawGrid(ctx, w, h, xMin, xMax, yMin, yMax, pad = { l: 48, r: 22, t: 22, b: 36 }, opts = {}) {
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const toX = x => pad.l + ((x - xMin) / (xMax - xMin || 1)) * pw;
    const toY = y => pad.t + ph - ((y - yMin) / (yMax - yMin || 1)) * ph;
    const light = !!opts.light;

    if (light) {
      ctx.fillStyle = '#fbfaf6';
      ctx.fillRect(0, 0, w, h);
    } else {
      clearNeonStage(ctx, w, h);
    }

    ctx.strokeStyle = light ? 'rgba(20,20,20,0.06)' : 'rgba(255, 135, 61, 0.08)';
    ctx.lineWidth = 1;
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const gx = pad.l + (pw * i) / steps;
      const gy = pad.t + (ph * i) / steps;
      ctx.beginPath(); ctx.moveTo(gx, pad.t); ctx.lineTo(gx, pad.t + ph); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(pad.l + pw, gy); ctx.stroke();
    }

    // Zero axes if inside range
    ctx.strokeStyle = light ? 'rgba(20,20,20,0.28)' : 'rgba(244, 241, 234, 0.28)';
    ctx.lineWidth = 1.25;
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toY(0);
      ctx.beginPath(); ctx.moveTo(pad.l, y0); ctx.lineTo(pad.l + pw, y0); ctx.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toX(0);
      ctx.beginPath(); ctx.moveTo(x0, pad.t); ctx.lineTo(x0, pad.t + ph); ctx.stroke();
    }

    // Border & ticks
    ctx.strokeStyle = light ? 'rgba(20,20,20,0.14)' : 'rgba(255, 135, 61, 0.22)';
    ctx.strokeRect(pad.l, pad.t, pw, ph);

    ctx.fillStyle = light ? '#86827a' : '#A8A29C';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i <= steps; i += 2) {
      const xv = xMin + ((xMax - xMin) * i) / steps;
      ctx.fillText(Math.abs(xv) < 0.01 ? '0' : xv.toFixed(Math.abs(xMax - xMin) < 10 ? 1 : 0), toX(xv), pad.t + ph + 16);
    }
    ctx.textAlign = 'right';
    for (let i = 0; i <= steps; i += 2) {
      const yv = yMin + ((yMax - yMin) * i) / steps;
      ctx.fillText(Math.abs(yv) < 0.01 ? '0' : yv.toFixed(Math.abs(yMax - yMin) < 10 ? 1 : 0), pad.l - 7, toY(yv) + 4);
    }

    return { toX, toY, pw, ph, pad };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color = '#f7f1ee', width = 2.2, headLen = 9) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(ang - Math.PI / 6), y2 - headLen * Math.sin(ang - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(ang + Math.PI / 6), y2 - headLen * Math.sin(ang + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawLineSeries(ctx, w, h, seriesList, opts = {}) {
    const xMin = opts.xMin ?? 0;
    const xMax = opts.xMax ?? 10;
    let yMin = opts.yMin;
    let yMax = opts.yMax;
    if (yMin == null || yMax == null) {
      let lo = Infinity, hi = -Infinity;
      for (const s of seriesList) {
        for (const p of (s.points || [])) {
          if (Number.isFinite(p.y)) {
            if (p.y < lo) lo = p.y;
            if (p.y > hi) hi = p.y;
          }
        }
      }
      if (!Number.isFinite(lo)) { lo = 0; hi = 1; }
      if (Math.abs(hi - lo) < 1e-5) { lo -= 1; hi += 1; }
      const margin = (hi - lo) * 0.12;
      yMin = opts.yMin ?? (lo - margin);
      yMax = opts.yMax ?? (hi + margin);
    }

    const g = drawGrid(ctx, w, h, xMin, xMax, yMin, yMax, { l: 46, r: 16, t: 22, b: 26 }, { light: !!opts.light });

    if (opts.title) {
      ctx.fillStyle = opts.light ? '#141414' : '#f7f1ee';
      ctx.font = '600 11.5px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(opts.title, g.pad.l, 15);
    }

    if (opts.xLabel || opts.yLabel) {
      ctx.save();
      ctx.fillStyle = opts.light ? '#69645f' : '#A8A29C';
      ctx.font = '10px Inter, sans-serif';
      if (opts.xLabel) {
        ctx.textAlign = 'right';
        ctx.fillText(opts.xLabel, g.pad.l + g.pw, h - 4);
      }
      if (opts.yLabel) {
        ctx.translate(11, g.pad.t + g.ph * 0.5);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = 'center';
        ctx.fillText(opts.yLabel, 0, 0);
      }
      ctx.restore();
    }

    seriesList.forEach((s, idx) => {
      const pts = s.points || [];
      if (!pts.length) return;
      const rawProgress = Number.isFinite(opts.progress)
        ? opts.progress
        : (Number.isFinite(root.NOVA_GRAPH_PROGRESS) ? root.NOVA_GRAPH_PROGRESS : 1);
      const progress = opts.progressive === false || s.progressive === false
        ? 1
        : Math.max(0, Math.min(1, rawProgress));
      let visiblePts = [];
      if (progress > 0) {
        if (pts.length === 1) {
          visiblePts = [pts[0]];
        } else {
          const segmentPosition = (pts.length - 1) * progress;
          const completeSegments = Math.floor(segmentPosition);
          const partialSegment = segmentPosition - completeSegments;
          visiblePts = pts.slice(0, Math.min(pts.length, completeSegments + 1));
          if (completeSegments < pts.length - 1 && partialSegment > 0) {
            const a = pts[completeSegments], b = pts[completeSegments + 1];
            if (Number.isFinite(a?.x) && Number.isFinite(a?.y) && Number.isFinite(b?.x) && Number.isFinite(b?.y)) {
              visiblePts.push({
                x: a.x + (b.x - a.x) * partialSegment,
                y: a.y + (b.y - a.y) * partialSegment
              });
            }
          }
        }
      }
      ctx.save();
      const baseCol = mapNeonColor(s.color || ['#FF8A24', '#00E5FF', '#39FF88', '#B45CFF'][idx % 4]);
      const gradEnd = s.gradEnd || ['#FF1744', '#3685FF', '#00E5FF', '#FF3DAB'][idx % 4];
      let strokeRef = baseCol;
      if (!opts.light && (s.grad !== false) && g.pw > 20) {
        const lg = ctx.createLinearGradient(g.pad.l, 0, g.pad.l + g.pw, 0);
        lg.addColorStop(0, baseCol);
        lg.addColorStop(1, gradEnd);
        strokeRef = lg;
      }
      ctx.strokeStyle = strokeRef;
      const tracePath = () => {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < visiblePts.length; i++) {
          const pt = visiblePts[i];
          if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y)) { started = false; continue; }
          const px = g.toX(pt.x);
          const py = Math.max(g.pad.t, Math.min(g.pad.t + g.ph, g.toY(pt.y)));
          if (!started) { ctx.moveTo(px, py); started = true; }
          else ctx.lineTo(px, py);
        }
      };

      const coreWidth = s.width || 2.5;
      if (s.dashed) ctx.setLineDash([5, 4]);
      if (!opts.light && visiblePts.length) {
        // Controlled outer luminous glow pass before crisp bright core
        ctx.save();
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = coreWidth + 5;
        ctx.shadowColor = baseCol;
        ctx.shadowBlur = 14;
        tracePath();
        ctx.stroke();
        ctx.restore();
        ctx.shadowColor = baseCol;
        ctx.shadowBlur = 6;
      }
      if (visiblePts.length) {
        ctx.lineWidth = coreWidth;
        tracePath();
        ctx.stroke();
        const marker = visiblePts[visiblePts.length - 1];
        if (s.marker !== false && Number.isFinite(marker?.x) && Number.isFinite(marker?.y)) {
          const mx = g.toX(marker.x);
          const my = Math.max(g.pad.t, Math.min(g.pad.t + g.ph, g.toY(marker.y)));
          ctx.fillStyle = gradEnd;
          ctx.shadowColor = baseCol;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (s.label) {
        ctx.setLineDash([]);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.font = '600 10.5px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(s.label, w - 18 - idx * 82, 15);
      }
      ctx.restore();
    });
  }

  function buildControls(container, defs, state, onUpdate) {
    container.innerHTML = '';
    const refs = {};
    defs.forEach(def => {
      const row = document.createElement('div');
      row.className = 'sim-ctrl-row';
      if (def.type === 'range') {
        const val = state[def.key] ?? def.default;
        state[def.key] = val;
        const min = parseFloat(def.min);
        const max = parseFloat(def.max);
        const calcPct = v => {
          const num = parseFloat(v);
          const span = (Number.isFinite(max) && Number.isFinite(min) && max !== min) ? (max - min) : 1;
          const pct = Math.max(0, Math.min(100, ((num - (Number.isFinite(min) ? min : 0)) / span) * 100));
          return `${pct.toFixed(2)}%`;
        };
        row.innerHTML = `
          <div class="sim-ctrl-head">
            <span>${def.label}</span>
            <span class="sim-ctrl-val">${val}${def.unit ? ' ' + def.unit : ''}</span>
          </div>
          <input type="range" class="sim-range-input" min="${def.min}" max="${def.max}" step="${def.step || 1}" value="${val}" style="--pct: ${calcPct(val)}" />
        `;
        const inp = row.querySelector('input');
        const lbl = row.querySelector('.sim-ctrl-val');
        inp.addEventListener('input', () => {
          state[def.key] = parseFloat(inp.value);
          inp.style?.setProperty?.('--pct', calcPct(state[def.key]));
          lbl.textContent = `${state[def.key]}${def.unit ? ' ' + def.unit : ''}`;
          onUpdate(def.key, state[def.key]);
        });
        refs[def.key] = {
          inp,
          lbl,
          set(v) {
            state[def.key] = v;
            inp.value = v;
            inp.style?.setProperty?.('--pct', calcPct(v));
            lbl.textContent = `${v}${def.unit ? ' ' + def.unit : ''}`;
          }
        };
      } else if (def.type === 'select') {
        const val = state[def.key] ?? def.default ?? def.options[0]?.value ?? def.options[0];
        state[def.key] = val;
        const optsHtml = def.options.map(o => {
          const v = typeof o === 'object' ? o.value : o;
          const t = typeof o === 'object' ? o.label : o;
          return `<option value="${v}" ${String(v) === String(val) ? 'selected' : ''}>${t}</option>`;
        }).join('');
        row.innerHTML = `
          <div class="sim-ctrl-head"><span>${def.label}</span></div>
          <select>${optsHtml}</select>
        `;
        const sel = row.querySelector('select');
        sel.addEventListener('change', () => {
          state[def.key] = def.numeric ? parseFloat(sel.value) : sel.value;
          onUpdate(def.key, state[def.key]);
        });
        refs[def.key] = { sel, set(v) { state[def.key] = v; sel.value = String(v); } };
      } else if (def.type === 'toggle') {
        const val = Boolean(state[def.key] ?? def.default);
        state[def.key] = val;
        row.className = 'sim-toggle-row';
        row.innerHTML = `
          <span>${def.label}</span>
          <input type="checkbox" class="sim-toggle-input" ${val ? 'checked' : ''} />
        `;
        const chk = row.querySelector('input');
        chk.addEventListener('change', () => {
          state[def.key] = chk.checked;
          onUpdate(def.key, state[def.key]);
        });
        refs[def.key] = { chk, set(v) { state[def.key] = !!v; chk.checked = !!v; } };
      } else if (def.type === 'text') {
        const val = state[def.key] ?? def.default ?? '';
        state[def.key] = val;
        row.innerHTML = `
          <div class="sim-ctrl-head"><span>${def.label}</span></div>
          <input type="text" value="${String(val).replace(/"/g, '&quot;')}" />
        `;
        const inp = row.querySelector('input');
        inp.addEventListener('input', () => {
          state[def.key] = inp.value;
          onUpdate(def.key, state[def.key]);
        });
        refs[def.key] = { inp };
      } else if (def.type === 'button') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ws-btn-sm';
        btn.textContent = def.label || def.text || 'Run Action';
        btn.addEventListener('click', () => {
          const handler = def.onClick || def.action;
          if (handler) handler();
          if (!def.action) onUpdate(def.key || 'action', true);
        });
        row.appendChild(btn);
      }
      container.appendChild(row);
    });
    return refs;
  }

  function renderMetrics(el, list) {
    el.innerHTML = (list || []).map(m => `
      <div class="sim-metric">
        <div class="sim-metric-label">${m.label}</div>
        <div class="sim-metric-val">${m.value}</div>
      </div>
    `).join('');
  }

  async function mountThreeScene(container, setupFn, opts = {}) {
    // Keep each topic's 2D canvas alive in its own layer while its authored
    // Three.js scene mounts into the matching 3D view layer.
    container = container?.__nova3dTarget || container;
    if (!container) return null;
    const announceUnavailable = () => {
      if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
        window.dispatchEvent(new CustomEvent('nova:three-change', { detail: { container, controller: null } }));
      }
    };
    if (!hasWebGL()) { announceUnavailable(); return null; }
    container.__novaThreePending = true;
    const [THREE, OrbitControlsCls, BloomMods] = await Promise.all([loadThree(), loadOrbitControls(), loadBloomModules()]);
    if (!THREE || container.isConnected === false) {
      container.__novaThreePending = false;
      announceUnavailable();
      return null;
    }

    const rect = container.getBoundingClientRect();
    const w = Math.max(320, rect.width || 720);
    const h = Math.max(300, rect.height || 520);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      container.__novaThreePending = false;
      announceUnavailable();
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    if (renderer.shadowMap) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    if ('toneMapping' in renderer && THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
    }
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    if (opts.fog !== false) {
      scene.fog = new THREE.FogExp2(0x050505, opts.fogDensity ?? 0.028);
    }
    const camera = new THREE.PerspectiveCamera(opts.fov || 44, w / h, 0.1, 260);

    // Pitch-black #050505 scientific environment with restrained key & rim highlights
    const hemi = new THREE.HemisphereLight(0xf0f4ff, 0x050505, 0.44);
    const amb = new THREE.AmbientLight(0xffffff, 0.16);
    const dir = new THREE.DirectionalLight(0xfff5ec, 1.15);
    dir.position.set(7, 13, 9);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 36;
    const dLim = 9;
    dir.shadow.camera.left = -dLim;
    dir.shadow.camera.right = dLim;
    dir.shadow.camera.top = dLim;
    dir.shadow.camera.bottom = -dLim;
    dir.shadow.bias = -0.0005;

    const cyanRim = new THREE.DirectionalLight(0x00E5FF, 0.36);
    cyanRim.position.set(-7, 6, -7);
    const orangeRim = new THREE.PointLight(0xFF873D, 0.65, 22, 1.5);
    orangeRim.position.set(-4.5, 2.5, 6);
    scene.add(hemi, amb, dir, cyanRim, orangeRim);

    let composer = null;
    let bloomPass = null;
    const origRender = renderer.render.bind(renderer);
    let inComposer = false;

    if (BloomMods?.EffectComposer && BloomMods?.RenderPass && BloomMods?.UnrealBloomPass && typeof document !== 'undefined') {
      try {
        composer = new BloomMods.EffectComposer(renderer);
        composer.addPass(new BloomMods.RenderPass(scene, camera));
        bloomPass = new BloomMods.UnrealBloomPass(new THREE.Vector2(w, h), 0.36, 0.42, 0.58);
        composer.addPass(bloomPass);
        renderer.render = (s, c) => {
          if (inComposer || s !== scene || c !== camera) return origRender(s, c);
          inComposer = true;
          try { composer.render(); }
          catch (_) { origRender(s, c); }
          finally { inComposer = false; }
        };
      } catch (_) {
        composer = null;
      }
    }

    const defYaw = opts.yaw ?? 0.58;
    const defPitch = opts.pitch ?? 0.38;
    const defRadius = opts.radius ?? 9.2;
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'none';
    dom.style.userSelect = 'none';
    dom.style.webkitUserSelect = 'none';

    const orbit = {
      yaw: defYaw, pitch: defPitch, radius: defRadius,
      targetYaw: defYaw, targetPitch: defPitch, targetRadius: defRadius,
      target: new THREE.Vector3(0, 0, 0),
      targetFocus: new THREE.Vector3(0, 0, 0),
      dragging: false, panning: false, lx: 0, ly: 0, startX: 0, startY: 0,
      defaultView: { yaw: defYaw, pitch: defPitch, radius: defRadius },
      defaultFocus: new THREE.Vector3(0, 0, 0),
      controls: null
    };

    let controls = null;
    let activeTween = null;
    let lastSnapYaw = defYaw;
    let lastSnapPitch = defPitch;
    let lastSnapRadius = defRadius;
    const minCameraRadius = opts.minRadius ?? 1.25;
    const maxCameraRadius = opts.maxRadius ?? 48;

    function applySphericalCamera(y, p, r, tgt) {
      camera.position.set(
        tgt.x + r * Math.cos(p) * Math.sin(y),
        tgt.y + r * Math.sin(p),
        tgt.z + r * Math.cos(p) * Math.cos(y)
      );
      camera.lookAt(tgt);
      camera.updateMatrixWorld();
    }

    if (OrbitControlsCls) {
      controls = new OrbitControlsCls(camera, dom);
      controls.enableDamping = true;
      controls.dampingFactor = 0.085;
      controls.enableRotate = true;
      controls.enablePan = true;
      controls.screenSpacePanning = true;
      controls.enableZoom = true;
      controls.minDistance = minCameraRadius;
      controls.maxDistance = maxCameraRadius;
      controls.maxPolarAngle = Math.PI * 0.96;
      controls.target.copy(orbit.targetFocus);
      orbit.controls = controls;
      applySphericalCamera(defYaw, defPitch, defRadius, controls.target);
      controls.update();

      controls.addEventListener('start', () => {
        activeTween = null;
        dom.style.cursor = 'grabbing';
      });
      controls.addEventListener('end', () => {
        dom.style.cursor = 'grab';
      });
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const pickHandlers = [];
    const customTargets = new Map();
    let highlightedId = null;

    function enableMeshShadows(targetRoot) {
      (targetRoot || scene).traverse(obj => {
        if (!obj.isMesh || obj.userData?.noShadow) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        const mostlyTransparent = mats.length > 0 && mats.every(m => m && m.transparent && m.opacity < 0.5);
        obj.castShadow = !mostlyTransparent;
        obj.receiveShadow = true;
      });
    }

    function getAllPickables() {
      const list = [];
      scene.traverse(obj => {
        if (obj.userData && obj.userData.annotationId && obj.visible) list.push(obj);
      });
      return list;
    }

    function componentAnnotationId(obj) {
      let current = obj;
      while (current) {
        if (current.userData?.annotationId) return current.userData.annotationId;
        if (current.userData?.noHighlight) return null;
        current = current.parent;
      }
      return null;
    }

    function getAnnotatedBounds() {
      const box = new THREE.Box3();
      let found = false;
      scene.traverse(obj => {
        if (!obj.isMesh || !obj.visible || !componentAnnotationId(obj) || !obj.geometry) return;
        obj.updateWorldMatrix?.(true, false);
        const part = new THREE.Box3().setFromObject(obj);
        if (part.isEmpty()) return;
        box.union(part);
        found = true;
      });
      if (!found || box.isEmpty()) return null;
      return { center: box.getCenter(new THREE.Vector3()), size: box.getSize(new THREE.Vector3()) };
    }

    function clearOutlineHalos() {
      const toRemove = [];
      scene.traverse(obj => {
        if (obj.userData && obj.userData._novaOutlineHalo) toRemove.push(obj);
      });
      toRemove.forEach(halo => {
        halo.parent?.remove(halo);
        halo.material?.dispose?.();
      });
    }

    function applyHighlight(selectedId) {
      highlightedId = selectedId || null;
      clearOutlineHalos();
      scene.traverse(obj => {
        if (!obj.isMesh || !obj.material || obj.userData?._novaOutlineHalo) return;
        const aid = componentAnnotationId(obj);
        const isHit = Boolean(highlightedId && aid === highlightedId);
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m, mi) => {
          if (!m || !m.emissive) return;
          if (!obj.userData._baseEmissive) obj.userData._baseEmissive = [];
          if (!obj.userData._baseEmissiveInt) obj.userData._baseEmissiveInt = [];
          if (!obj.userData._baseEmissive[mi]) {
            obj.userData._baseEmissive[mi] = m.emissive.clone();
            obj.userData._baseEmissiveInt[mi] = m.emissiveIntensity ?? 1;
          }
          if (isHit) {
            if (!obj.userData._clonedForHighlight) {
              obj.material = Array.isArray(obj.material) ? mats.map(x => x.clone()) : obj.material.clone();
              obj.userData._clonedForHighlight = true;
            }
            const curM = Array.isArray(obj.material) ? obj.material[mi] : obj.material;
            curM.emissive.setHex(0xFF873D);
            if ('emissiveIntensity' in curM) curM.emissiveIntensity = Math.max(1.18, (obj.userData._baseEmissiveInt[mi] || 1) * 1.22);
          } else {
            m.emissive.copy(obj.userData._baseEmissive[mi]);
            if ('emissiveIntensity' in m) m.emissiveIntensity = obj.userData._baseEmissiveInt[mi];
          }
        });
        if (aid) {
          if (!obj.userData.noScale) {
            if (!obj.userData._baseScale) obj.userData._baseScale = obj.scale.clone();
            const bs = obj.userData._baseScale;
            obj.scale.set(bs.x * (isHit ? 1.10 : 1), bs.y * (isHit ? 1.10 : 1), bs.z * (isHit ? 1.10 : 1));
          }
          if (obj.userData.noOutlineHalo && mOpacityHost(obj)) {
            const matArr = Array.isArray(obj.material) ? obj.material : [obj.material];
            matArr.forEach(mt => {
              if (mt._baseOp == null) mt._baseOp = mt.opacity ?? 1;
              mt.opacity = isHit ? Math.min(1, mt._baseOp * 1.35) : mt._baseOp;
            });
          }
          if (isHit && !obj.userData.noOutlineHalo && obj.geometry && !(Array.isArray(obj.material) ? obj.material[0]?.transparent : obj.material.transparent && obj.material.opacity < 0.45)) {
            const halo = new THREE.Mesh(
              obj.geometry,
              new THREE.MeshBasicMaterial({
                color: 0xFFB45E,
                wireframe: true,
                transparent: true,
                opacity: 0.45
              })
            );
            halo.scale.setScalar(1.06);
            halo.userData._novaOutlineHalo = true;
            halo.userData.noShadow = true;
            obj.add(halo);
          }
        }
      });
    }
    function mOpacityHost(obj) {
      const m = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      return Boolean(m && 'opacity' in m);
    }
    function refreshHighlight() {
      if (highlightedId) applyHighlight(highlightedId);
    }

    function startViewTween(yaw, pitch, radius, focusVec) {
      orbit.targetYaw = yaw;
      orbit.targetPitch = pitch;
      if (radius != null) orbit.targetRadius = radius;
      if (focusVec) orbit.targetFocus.copy(focusVec);
      lastSnapYaw = orbit.targetYaw;
      lastSnapPitch = orbit.targetPitch;
      lastSnapRadius = orbit.targetRadius;
      activeTween = {
        yaw: orbit.targetYaw,
        pitch: orbit.targetPitch,
        radius: orbit.targetRadius,
        focus: orbit.targetFocus.clone()
      };
    }

    function setView(preset) {
      const focus = orbit.defaultFocus;
      if (preset === 'front') {
        startViewTween(0, 0.04, null, focus);
      } else if (preset === 'back') {
        startViewTween(Math.PI, 0.04, null, focus);
      } else if (preset === 'left') {
        startViewTween(-Math.PI / 2, 0.04, null, focus);
      } else if (preset === 'right' || preset === 'side') {
        startViewTween(Math.PI / 2, 0.04, null, focus);
      } else if (preset === 'top') {
        startViewTween(0, Math.PI / 2 - 0.04, null, focus);
      } else if (preset === 'iso') {
        startViewTween(0.62, 0.44, null, focus);
      } else {
        startViewTween(orbit.defaultView.yaw, orbit.defaultView.pitch, orbit.defaultView.radius, focus);
      }
    }

    let pinchDist = 0;
    const onContext = e => e.preventDefault();
    const onDown = e => {
      orbit.startX = e.clientX;
      orbit.startY = e.clientY;
      if (!controls) {
        e.preventDefault?.();
        try { dom.setPointerCapture?.(e.pointerId); } catch (_) {}
        if (e.button === 2 || e.shiftKey) orbit.panning = true;
        else orbit.dragging = true;
        orbit.lx = e.clientX; orbit.ly = e.clientY;
        dom.style.cursor = orbit.panning ? 'move' : 'grabbing';
      }
    };
    const onMove = e => {
      if (controls || (!orbit.dragging && !orbit.panning)) return;
      const dx = e.clientX - orbit.lx, dy = e.clientY - orbit.ly;
      if (orbit.panning) {
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
        const scale = orbit.radius * 0.0022;
        orbit.targetFocus.addScaledVector(right, -dx * scale).addScaledVector(up, dy * scale);
      } else {
        orbit.targetYaw -= dx * 0.0085;
        orbit.targetPitch = Math.max(-1.42, Math.min(1.52, orbit.targetPitch + dy * 0.0085));
      }
      orbit.lx = e.clientX; orbit.ly = e.clientY;
    };
    const onUp = e => {
      const moved = Math.hypot(e.clientX - orbit.startX, e.clientY - orbit.startY);
      const wasClick = e.button === 0 && moved < 6;
      if (!controls) {
        try { if (dom.hasPointerCapture?.(e.pointerId)) dom.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      orbit.dragging = false; orbit.panning = false;
      dom.style.cursor = 'grab';
      if (wasClick) {
        const r = dom.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
        pointerNdc.y = -((e.clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(getAllPickables(), true);
        if (hits.length) {
          let cur = hits[0].object;
          while (cur && !cur.userData?.annotationId) cur = cur.parent;
          const aid = cur?.userData?.annotationId;
          if (aid) {
            applyHighlight(aid);
            pickHandlers.forEach(fn => fn(aid));
          }
        } else {
          applyHighlight(null);
          pickHandlers.forEach(fn => fn(null));
        }
      }
    };
    const onWheel = e => {
      if (controls) return;
      e.preventDefault();
      orbit.targetRadius = Math.max(minCameraRadius, Math.min(maxCameraRadius, orbit.targetRadius + e.deltaY * 0.01));
    };
    const onTouchStart = e => {
      if (controls) return;
      if (e.touches.length === 2) {
        orbit.dragging = false;
        pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      }
    };
    const onTouchMove = e => {
      if (controls) return;
      if (e.touches.length === 2) {
        e.preventDefault();
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        orbit.targetRadius = Math.max(minCameraRadius, Math.min(maxCameraRadius, orbit.targetRadius - (d - pinchDist) * 0.025));
        pinchDist = d;
      }
    };
    function resizeThree() {
      const r = container.getBoundingClientRect();
      const nw = Math.max(320, r.width || 720);
      const nh = Math.max(300, r.height || 520);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      if (composer?.setSize) composer.setSize(nw, nh);
      if (bloomPass?.resolution?.set) bloomPass.resolution.set(nw, nh);
    }

    dom.addEventListener('contextmenu', onContext);
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resizeThree);
    const resizeObs = typeof ResizeObserver === 'function' ? new ResizeObserver(() => resizeThree()) : null;
    if (resizeObs) resizeObs.observe(container);
    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    dom.addEventListener('touchmove', onTouchMove, { passive: false });

    const userHandles = setupFn ? setupFn(THREE, scene, camera, renderer, orbit) : {};
    const explicitFocus = opts.targetFocus || opts.target || opts.focus ||
      orbit.targetFocus.lengthSq() > 1e-6 || orbit.target.lengthSq() > 1e-6;
    const requestedFocus = opts.targetFocus || opts.target || opts.focus;
    if (requestedFocus?.isVector3) orbit.defaultFocus.copy(requestedFocus);
    else orbit.defaultFocus.copy(orbit.targetFocus);
    if (!explicitFocus) {
      const bounds = getAnnotatedBounds();
      if (bounds) {
        orbit.defaultFocus.copy(bounds.center);
        orbit.targetFocus.copy(bounds.center);
        orbit.target.copy(bounds.center);
        if (controls) controls.target.copy(bounds.center);
        if (opts.radius == null) {
          const tanVertical = Math.tan(THREE.MathUtils.degToRad(camera.fov || 45) * 0.5);
          const tanHorizontal = tanVertical * Math.max(0.45, camera.aspect || 1);
          const verticalFit = bounds.size.y * 0.5 / Math.max(0.01, tanVertical);
          const horizontalFit = bounds.size.x * 0.5 / Math.max(0.01, tanHorizontal);
          const depthFit = bounds.size.z * 0.65;
          orbit.radius = Math.max(minCameraRadius, Math.min(maxCameraRadius, Math.max(verticalFit, horizontalFit, depthFit, 1.5) * 1.22));
          orbit.targetRadius = orbit.radius;
          orbit.defaultView.radius = orbit.radius;
        }
        applySphericalCamera(orbit.yaw, orbit.pitch, orbit.radius, bounds.center);
        if (controls) controls.update();
      }
    }
    enableMeshShadows(scene);

    function updateCamera() {
      // Detect external programmatic writes to orbit.targetPitch / targetYaw / targetRadius
      if (
        Math.abs(orbit.targetYaw - lastSnapYaw) > 1e-4 ||
        Math.abs(orbit.targetPitch - lastSnapPitch) > 1e-4 ||
        Math.abs(orbit.targetRadius - lastSnapRadius) > 1e-4
      ) {
        startViewTween(orbit.targetYaw, orbit.targetPitch, orbit.targetRadius, orbit.targetFocus);
      }

      if (controls) {
        if (activeTween) {
          const offset = camera.position.clone().sub(controls.target);
          const curR = Math.max(0.5, offset.length());
          const curPitch = Math.asin(Math.max(-0.999, Math.min(0.999, offset.y / curR)));
          const curYaw = Math.atan2(offset.x, offset.z);

          let dYaw = activeTween.yaw - curYaw;
          while (dYaw > Math.PI) dYaw -= Math.PI * 2;
          while (dYaw < -Math.PI) dYaw += Math.PI * 2;

          const lerpF = 0.22;
          const nextYaw = curYaw + dYaw * lerpF;
          const nextPitch = curPitch + (activeTween.pitch - curPitch) * lerpF;
          const nextR = curR + (activeTween.radius - curR) * lerpF;
          controls.target.lerp(activeTween.focus, lerpF);
          applySphericalCamera(nextYaw, nextPitch, nextR, controls.target);
          controls.update();

          orbit.yaw = nextYaw;
          orbit.pitch = nextPitch;
          orbit.radius = nextR;
          orbit.target.copy(controls.target);

          if (Math.abs(dYaw) < 0.01 && Math.abs(activeTween.pitch - curPitch) < 0.01 && Math.abs(activeTween.radius - curR) < 0.02) {
            applySphericalCamera(activeTween.yaw, activeTween.pitch, activeTween.radius, activeTween.focus);
            controls.target.copy(activeTween.focus);
            controls.update();
            activeTween = null;
          }
        } else {
          controls.update();
          const offset = camera.position.clone().sub(controls.target);
          const r = Math.max(0.5, offset.length());
          orbit.radius = r;
          orbit.pitch = Math.asin(Math.max(-0.999, Math.min(0.999, offset.y / r)));
          orbit.yaw = Math.atan2(offset.x, offset.z);
          orbit.target.copy(controls.target);
          orbit.targetYaw = orbit.yaw;
          orbit.targetPitch = orbit.pitch;
          orbit.targetRadius = orbit.radius;
          orbit.targetFocus.copy(controls.target);
          lastSnapYaw = orbit.yaw;
          lastSnapPitch = orbit.pitch;
          lastSnapRadius = orbit.radius;
        }
        camera.updateMatrixWorld();
      } else {
        const lerpF = 0.24;
        orbit.yaw += (orbit.targetYaw - orbit.yaw) * lerpF;
        orbit.pitch += (orbit.targetPitch - orbit.pitch) * lerpF;
        orbit.radius += (orbit.targetRadius - orbit.radius) * lerpF;
        orbit.target.lerp(orbit.targetFocus, lerpF);
        lastSnapYaw = orbit.targetYaw;
        lastSnapPitch = orbit.targetPitch;
        lastSnapRadius = orbit.targetRadius;
        applySphericalCamera(orbit.yaw, orbit.pitch, orbit.radius, orbit.target);
      }
    }

    function projectToScreen(idOrVec, width, height) {
      let wp = null;
      if (typeof idOrVec === 'string') {
        if (customTargets.has(idOrVec)) {
          const val = customTargets.get(idOrVec);
          if (typeof val === 'function') wp = val();
          else if (val?.isObject3D) { wp = new THREE.Vector3(); val.getWorldPosition(wp); }
          else if (val?.isVector3) wp = val.clone();
        } else {
          scene.traverse(obj => {
            if (!wp && obj.userData?.annotationId === idOrVec) {
              wp = new THREE.Vector3();
              obj.getWorldPosition(wp);
            }
          });
        }
      } else if (idOrVec?.isObject3D) {
        wp = new THREE.Vector3();
        idOrVec.getWorldPosition(wp);
      } else if (idOrVec?.isVector3) {
        wp = idOrVec.clone();
      }
      if (!wp) return null;
      const proj = wp.project(camera);
      if (proj.z > 1.05 || proj.z < -1.05) return null;
      return {
        x: (proj.x * 0.5 + 0.5) * width,
        y: (-proj.y * 0.5 + 0.5) * height,
        z: proj.z
      };
    }

    function registerAnnotationTarget(id, targetOrFn) {
      customTargets.set(id, targetOrFn);
    }

    function onPickAnnotation(fn) {
      if (typeof fn === 'function') pickHandlers.push(fn);
    }

    function zoomBy(factor) {
      const safeFactor = Number(factor);
      if (!Number.isFinite(safeFactor) || safeFactor <= 0) return;
      const focus = controls ? controls.target.clone() : orbit.targetFocus.clone();
      const offset = camera.position.clone().sub(focus);
      const currentRadius = Math.max(0.001, offset.length());
      const nextRadius = Math.max(minCameraRadius, Math.min(maxCameraRadius, currentRadius * safeFactor));
      activeTween = null;
      if (controls) {
        if (offset.lengthSq() < 1e-8) offset.set(0, 0, 1);
        offset.setLength(nextRadius);
        camera.position.copy(focus).add(offset);
        camera.lookAt(focus);
        controls.update();
        const liveOffset = camera.position.clone().sub(controls.target);
        const liveRadius = Math.max(minCameraRadius, liveOffset.length());
        orbit.yaw = orbit.targetYaw = Math.atan2(liveOffset.x, liveOffset.z);
        orbit.pitch = orbit.targetPitch = Math.asin(Math.max(-0.999, Math.min(0.999, liveOffset.y / liveRadius)));
        orbit.radius = orbit.targetRadius = liveRadius;
        orbit.target.copy(controls.target);
        orbit.targetFocus.copy(controls.target);
      } else {
        startViewTween(orbit.targetYaw, orbit.targetPitch, nextRadius, focus);
      }
      lastSnapYaw = orbit.targetYaw;
      lastSnapPitch = orbit.targetPitch;
      lastSnapRadius = orbit.targetRadius;
    }

    function dispose() {
      dom.removeEventListener('contextmenu', onContext);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', resizeThree);
      if (resizeObs) resizeObs.disconnect();
      dom.removeEventListener('wheel', onWheel);
      dom.removeEventListener('touchstart', onTouchStart);
      dom.removeEventListener('touchmove', onTouchMove);
      if (controls && typeof controls.dispose === 'function') controls.dispose();
      renderer.render = origRender;
      if (composer?.dispose) composer.dispose();
      container.__novaThreePending = false;
      if (container.__novaThree) container.__novaThree = null;
      if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
        window.dispatchEvent(new CustomEvent('nova:three-change', { detail: { container, controller: null } }));
      }
      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => {
            if (m?.map?.isTexture) m.map.dispose();
            if (m?.dispose) m.dispose();
          });
        }
      });
      renderer.dispose();
      try { renderer.forceContextLoss?.(); } catch (_) {}
    }

    updateCamera();
    const controller = {
      THREE, scene, camera, renderer, orbit, controls,
      updateCamera, setView, zoomBy, resize: resizeThree,
      projectToScreen, registerAnnotationTarget, enableMeshShadows,
      highlightComponent: applyHighlight, refreshHighlight, onPickAnnotation,
      dispose, ...userHandles
    };
    container.__novaThree = controller;
    container.__novaThreePending = false;
    if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('nova:three-change', { detail: { container, controller } }));
    }
    return controller;
  }

  function addPerspectiveGrid(THREE, scene, opts = {}) {
    const size = opts.size ?? 24;
    const divisions = opts.divisions ?? 34;
    const y = opts.y ?? -1.65;
    const half = size * 0.5;
    const step = size / divisions;
    const maxR = half * 1.02;

    const bgC = new THREE.Color(0x050505);
    const minorC = new THREE.Color(opts.minorHex ?? 0x2F170B);
    const majorC = new THREE.Color(opts.accentHex ?? 0xA64B20);

    const pos = [];
    const col = [];
    const pushSeg = (x1, z1, x2, z2, baseCol) => {
      pos.push(x1, y, z1, x2, y, z2);
      const f1 = Math.max(0, 1 - Math.hypot(x1, z1) / maxR);
      const f2 = Math.max(0, 1 - Math.hypot(x2, z2) / maxR);
      const w1 = f1 * f1;
      const w2 = f2 * f2;
      col.push(
        bgC.r + (baseCol.r - bgC.r) * w1, bgC.g + (baseCol.g - bgC.g) * w1, bgC.b + (baseCol.b - bgC.b) * w1,
        bgC.r + (baseCol.r - bgC.r) * w2, bgC.g + (baseCol.g - bgC.g) * w2, bgC.b + (baseCol.b - bgC.b) * w2
      );
    };

    const segs = 12;
    for (let i = 0; i <= divisions; i++) {
      const coord = -half + i * step;
      const isMajor = i === Math.round(divisions / 2) || (i % 4 === 0);
      const cUse = isMajor ? majorC : minorC;
      for (let s = 0; s < segs; s++) {
        const a = -half + (s / segs) * size;
        const b = -half + ((s + 1) / segs) * size;
        pushSeg(a, coord, b, coord, cUse);
        pushSeg(coord, a, coord, b, cUse);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const grid = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: opts.opacity ?? 0.72 }));
    grid.userData.noShadow = true;
    scene.add(grid);
    return grid;
  }

  function createGlowOrb(THREE, opts = {}) {
    const r = opts.radius ?? 0.16;
    const color = opts.color ?? 0xFFB45E;
    const emissive = opts.emissive ?? 0xFF873D;
    const grp = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(r, 28, 28),
      new THREE.MeshStandardMaterial({
        color,
        emissive,
        emissiveIntensity: opts.emissiveIntensity ?? 0.85,
        roughness: opts.roughness ?? 0.18,
        metalness: opts.metalness ?? 0.25
      })
    );
    if (opts.noOutlineHalo) core.userData.noOutlineHalo = true;

    let halo;
    if (opts.softGlow && THREE.DataTexture && THREE.Sprite && THREE.SpriteMaterial) {
      const sz = 64;
      const data = new Uint8Array(sz * sz * 4);
      const cInner = new THREE.Color(color);
      const cOuter = new THREE.Color(emissive);
      const cMix = new THREE.Color();
      for (let y = 0; y < sz; y++) {
        for (let x = 0; x < sz; x++) {
          const nx = (x + 0.5) / sz * 2 - 1;
          const ny = (y + 0.5) / sz * 2 - 1;
          const d = Math.hypot(nx, ny);
          const falloff = d >= 1 ? 0 : Math.exp(-5.6 * d * d) * (1 - d * d);
          cMix.copy(cInner).lerp(cOuter, Math.min(1, d * 1.45));
          const p = (y * sz + x) * 4;
          data[p] = Math.round(cMix.r * 255);
          data[p + 1] = Math.round(cMix.g * 255);
          data[p + 2] = Math.round(cMix.b * 255);
          data[p + 3] = Math.round(falloff * 255);
        }
      }
      const glowTex = new THREE.DataTexture(data, sz, sz, THREE.RGBAFormat);
      glowTex.magFilter = THREE.LinearFilter;
      glowTex.minFilter = THREE.LinearFilter;
      glowTex.needsUpdate = true;

      halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          transparent: true,
          opacity: opts.haloOpacity ?? 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          depthTest: true
        })
      );
      const spScale = r * (opts.haloScale ?? 5.4);
      halo.scale.set(spScale, spScale, 1);
    } else {
      halo = new THREE.Mesh(
        new THREE.SphereGeometry(r * (opts.haloScale ?? 2.0), 20, 20),
        new THREE.MeshBasicMaterial({
          color: emissive,
          transparent: true,
          opacity: opts.haloOpacity ?? 0.22,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.BackSide
        })
      );
    }
    halo.userData.noShadow = true;
    halo.userData.noHighlight = true;
    grp.add(core, halo);
    grp.userData.core = core;
    grp.userData.halo = halo;
    return grp;
  }

  function createDynamicGlowTrail(THREE, maxPts = 140, opts = {}) {
    const cStart = new THREE.Color(opts.colorStart ?? 0xA64B20);
    const cEnd = new THREE.Color(opts.colorEnd ?? 0xFFB45E);
    const widthCore = opts.width ?? 0.045;
    const widthHalo = widthCore * (opts.haloMult ?? 3.1);

    const buildRibbon = (halfW, opacity, additive) => {
      const geo = new THREE.BufferGeometry();
      const vertsPerPt = 4; // cross-billboard (+Y and +Z normal widths for visibility from every angle)
      const positions = new Float32Array(maxPts * vertsPerPt * 3);
      const colors = new Float32Array(maxPts * vertsPerPt * 3);
      const indices = [];
      for (let i = 0; i < maxPts - 1; i++) {
        const b = i * vertsPerPt;
        const n = (i + 1) * vertsPerPt;
        indices.push(b, n, b + 1, b + 1, n, n + 1);
        indices.push(b + 2, n + 2, b + 3, b + 3, n + 2, n + 3);
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.setIndex(indices);
      geo.setDrawRange(0, 0);
      const mat = new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.userData.noShadow = true;
      return { mesh, geo, positions, colors, halfW };
    };

    const core = buildRibbon(widthCore, opts.coreOpacity ?? 0.95, false);
    const halo = buildRibbon(widthHalo, opts.haloOpacity ?? 0.28, true);
    core.mesh.userData.noScale = true;
    core.mesh.userData.noOutlineHalo = true;
    halo.mesh.userData.noScale = true;
    halo.mesh.userData.noHighlight = true;
    const group = new THREE.Group();
    group.add(halo.mesh, core.mesh);

    const tmpColor = new THREE.Color();
    function update(points) {
      const totalLen = points ? points.length : 0;
      const count = Math.min(maxPts, totalLen);
      if (count < 2) {
        core.geo.setDrawRange(0, 0);
        halo.geo.setDrawRange(0, 0);
        return;
      }
      const triCount = (count - 1) * 12;
      for (let i = 0; i < count; i++) {
        // Evenly resample when trail exceeds maxPts so long arcs never freeze mid-flight
        const srcIdx = totalLen <= maxPts ? i : Math.round((i / (count - 1)) * (totalLen - 1));
        const pPrevIdx = Math.max(0, srcIdx - 1);
        const pNextIdx = Math.min(totalLen - 1, srcIdx + 1);
        const p = points[srcIdx];
        const next = points[pNextIdx];
        const prev = points[pPrevIdx];
        let dx = next.x - prev.x;
        let dy = next.y - prev.y;
        const len = Math.hypot(dx, dy);
        if (len < 1e-6) { dx = 1; dy = 0; }
        else { dx /= len; dy /= len; }
        const nx = -dy, ny = dx;

        const frac = i / Math.max(1, count - 1);
        tmpColor.copy(cStart).lerp(cEnd, frac);
        const cr = tmpColor.r, cg = tmpColor.g, cb = tmpColor.b;

        [core, halo].forEach(rb => {
          const base = i * 4 * 3;
          const w = rb.halfW * (0.45 + 0.55 * frac);
          // Ribbon 1 in XY tangent plane
          rb.positions[base] = p.x + nx * w; rb.positions[base + 1] = p.y + ny * w; rb.positions[base + 2] = p.z;
          rb.positions[base + 3] = p.x - nx * w; rb.positions[base + 4] = p.y - ny * w; rb.positions[base + 5] = p.z;
          // Ribbon 2 in Z width for top/side 3D angles
          rb.positions[base + 6] = p.x; rb.positions[base + 7] = p.y; rb.positions[base + 8] = p.z + w;
          rb.positions[base + 9] = p.x; rb.positions[base + 10] = p.y; rb.positions[base + 11] = p.z - w;
          for (let k = 0; k < 4; k++) {
            rb.colors[base + k * 3] = cr;
            rb.colors[base + k * 3 + 1] = cg;
            rb.colors[base + k * 3 + 2] = cb;
          }
        });
      }
      core.geo.attributes.position.needsUpdate = true;
      core.geo.attributes.color.needsUpdate = true;
      core.geo.setDrawRange(0, triCount);
      halo.geo.attributes.position.needsUpdate = true;
      halo.geo.attributes.color.needsUpdate = true;
      halo.geo.setDrawRange(0, triCount);
    }

    return { group, update };
  }

  root.SimKit = {
    NEON,
    PALETTE_BG,
    clearNeonStage,
    mapNeonColor,
    loadThree,
    loadOrbitControls,
    loadBloomModules,
    hasWebGL,
    setupCanvas,
    drawGrid,
    drawArrow,
    drawLineSeries,
    buildControls,
    renderMetrics,
    addPerspectiveGrid,
    createGlowOrb,
    createDynamicGlowTrail,
    mountThreeScene
  };
})(typeof window !== 'undefined' ? window : globalThis);
