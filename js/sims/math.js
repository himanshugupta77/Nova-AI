(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // MAT-01: Function Transformations
  root.NOVA_SIMS['mat-01-transforms'] = (ctx) => {
    const sk = K();
    const PARENTS = {
      quad: { lbl: 'x²', fn: x => x * x },
      abs: { lbl: '|x|', fn: x => Math.abs(x) },
      sin: { lbl: 'sin(x)', fn: x => Math.sin(x) },
      sqrt: { lbl: '√x', fn: x => (x >= 0 ? Math.sqrt(x) : NaN) },
      exp: { lbl: '2^x', fn: x => Math.pow(2, x) }
    };
    const state = { parent: 'quad', a: 1, b: 1, h: 0, k: 0, playhead: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      const fn = PARENTS[state.parent].fn;
      const p = state.playhead;
      const a = 1 + (state.a - 1) * p, b = 1 + (state.b - 1) * p;
      const shiftX = state.h * p, shiftY = state.k * p;
      const pPts = [], tPts = [];
      for (let x = -6; x <= 6; x += 0.08) {
        pPts.push({ x, y: fn(x) });
        tPts.push({ x, y: a * fn(b * (x - shiftX)) + shiftY });
      }
      sk.drawLineSeries(c, w, h, [
        { label: `Parent ${PARENTS[state.parent].lbl}`, color: '#86827a', dashed: true, points: pPts },
        { label: 'g(x)', color: '#1d4fd6', points: tPts }
      ], { xMin: -6, xMax: 6, yMin: -6, yMax: 8, title: `Applying transform · ${Math.round(p * 100)}% · g(x) = ${state.a}·f(${state.b}(x − ${state.h})) + ${state.k}` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'parent', label: 'Parent Function', options: Object.entries(PARENTS).map(([k, v]) => ({ value: k, label: v.lbl })), default: 'quad' },
      { type: 'range', key: 'a', label: 'Vertical Scale a', min: -3, max: 3, step: 0.25, unit: '', default: 1 },
      { type: 'range', key: 'b', label: 'Horizontal Scale b', min: 0.25, max: 3, step: 0.25, unit: '', default: 1 },
      { type: 'range', key: 'h', label: 'Horizontal Shift h', min: -4, max: 4, step: 0.5, unit: '', default: 0 },
      { type: 'range', key: 'k', label: 'Vertical Shift k', min: -4, max: 5, step: 0.5, unit: '', default: 0 }
    ], state, () => render());

    render();
    ctx.setBadge('Affine Function Transform');
    return {
      tick(dt = 0) { state.playhead = Math.min(1, state.playhead + Math.max(0, dt) * 0.5); render(); if (state.playhead >= 1) ctx.onRunState?.(false); },
      step() { state.playhead = Math.min(1, state.playhead + 0.12); render(); }, render,
      reset() { state.a = 1; state.b = 1; state.h = 0; state.k = 0; state.playhead = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        return {
          inputs: { parent: state.parent, a: state.a, b: state.b, h: state.h, k: state.k },
          timeline: { progress: state.playhead, label: `${Math.round(state.playhead * 100)}% transformation` },
          finished: state.playhead >= 1,
          metrics: [
            { label: 'Anchor (0,0) ↦', value: `(${state.h}, ${state.k})` },
            { label: 'Reflection', value: state.a < 0 ? 'Inverted X-axis' : 'Upright' },
            { label: 'H-Stretch', value: `${(1 / state.b).toFixed(2)}×` },
            { label: 'g(h)', value: `${(state.a * PARENTS[state.parent].fn(0) + state.k).toFixed(2)}` }
          ],
          challengePassed: state.parent === 'quad' && state.h === -2 && state.k === 4 && state.a < 0
        };
      },
      destroy() {}
    };
  };

  // MAT-02: Linear and Quadratic Equations (2D Neon Progressive Parabola)
  root.NOVA_SIMS['mat-02-quadratics'] = (ctx) => {
    const sk = K();
    const state = { a: 1, b: -4, c: 3, mLine: 0, showLine: false, prog: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function solve() {
      const disc = state.b * state.b - 4 * state.a * state.c;
      const xv = -state.b / (2 * state.a);
      const yv = state.a * xv * xv + state.b * xv + state.c;
      const roots = disc >= 0 ? [(-state.b - Math.sqrt(disc)) / (2 * state.a), (-state.b + Math.sqrt(disc)) / (2 * state.a)] : [];
      return { disc, xv, yv, roots };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const xMin = -5, xMax = 7;
      const xCur = xMin + (xMax - xMin) * state.prog;
      const pts = [];
      if (state.prog > 0.005) {
        for (let x = xMin; x <= xCur; x += 0.08) pts.push({ x, y: state.a * x * x + state.b * x + state.c });
      }
      const series = [{ label: 'y = ax²+bx+c', color: '#FF8A24', gradEnd: '#FF1744', points: pts }];
      if (state.showLine && state.prog > 0.005) {
        const lPts = []; for (let x = xMin; x <= xCur; x += 0.25) lPts.push({ x, y: state.mLine * x + 1 });
        series.push({ label: 'Line mx+1', color: '#00E5FF', gradEnd: '#3685FF', points: lPts });
      }
      sk.drawLineSeries(c, w, h, series, { xMin, xMax, yMin: -6, yMax: 10, title: `Parabola: ${state.a}x² + ${state.b}x + ${state.c}` });
      const g = { pad: { l: 46, r: 16, t: 22, b: 26 }, pw: w - 62, ph: h - 48 };
      const hx = g.pad.l + ((xCur - xMin) / (xMax - xMin)) * g.pw;
      const yCur = state.a * xCur * xCur + state.b * xCur + state.c;
      const hy = Math.max(g.pad.t, Math.min(g.pad.t + g.ph, g.pad.t + g.ph - ((yCur + 6) / 16) * g.ph));
      c.save();
      c.strokeStyle = 'rgba(57, 255, 136, 0.55)'; c.setLineDash([4, 4]); c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(hx, g.pad.t); c.lineTo(hx, g.pad.t + g.ph); c.stroke();
      c.setLineDash([]);
      c.shadowColor = '#FF8A24'; c.shadowBlur = 12; c.fillStyle = '#FFE45C';
      c.beginPath(); c.arc(hx, hy, 5.5, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'a', label: 'Coeff a', min: -2, max: 2, step: 0.25, unit: '', default: 1 },
      { type: 'range', key: 'b', label: 'Coeff b', min: -8, max: 8, step: 0.5, unit: '', default: -4 },
      { type: 'range', key: 'c', label: 'Constant c', min: -4, max: 12, step: 0.5, unit: '', default: 3 },
      { type: 'toggle', key: 'showLine', label: 'Overlay Linear Secant', default: false }
    ], state, () => { if (state.a === 0) state.a = 0.25; render(); });

    render();
    ctx.setBadge('2D Neon Quadratics');
    return {
      tick(dt) {
        if (state.prog < 1) state.prog = Math.min(1, state.prog + dt * 0.55);
        if (state.prog >= 1) ctx.onRunState?.(false);
        render();
      },
      step() { state.prog = Math.min(1, state.prog + 0.1); render(); },
      seek(frac) { state.prog = Math.max(0, Math.min(1, frac)); render(); },
      render,
      reset() { state.a = 1; state.b = -4; state.c = 3; state.prog = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const s = solve();
        return {
          inputs: { a: state.a, b: state.b, c: state.c },
          finished: state.prog >= 1,
          timeline: { progress: state.prog, label: `${Math.round(state.prog * 100)}% plotted` },
          metrics: [
            { label: 'Discriminant Δ', value: `${s.disc.toFixed(2)}` },
            { label: 'Real Roots', value: s.disc > 0.01 ? s.roots.map(r => r.toFixed(2)).join(', ') : (Math.abs(s.disc) <= 0.01 ? `${s.xv.toFixed(2)} (double)` : 'Complex') },
            { label: 'Vertex (h, k)', value: `(${s.xv.toFixed(2)}, ${s.yv.toFixed(2)})` },
            { label: 'Root Count', value: s.disc > 0.01 ? '2 Distinct' : (Math.abs(s.disc) <= 0.01 ? '1 Tangent' : '0 Real') }
          ],
          challengePassed: Math.abs(state.a - 1) < 0.1 && Math.abs(state.b + 6) < 0.1 && Math.abs(s.disc) <= 0.05
        };
      },
      destroy() {}
    };
  };

  // MAT-03: Polynomial Graphs and Roots (2D Neon Progressive Construction)
  root.NOVA_SIMS['mat-03-poly'] = (ctx) => {
    const sk = K();
    const state = { a: 0.25, r1: -2, m1: 1, r2: 0, m2: 2, r3: 2, m3: 1, prog: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    const evalP = x => state.a * Math.pow(x - state.r1, state.m1) * Math.pow(x - state.r2, state.m2) * Math.pow(x - state.r3, state.m3);

    function render() {
      const { ctx: c, w, h } = main;
      const xMin = -4, xMax = 4, xCur = xMin + (xMax - xMin) * state.prog;
      const pts = [];
      if (state.prog > 0.005) {
        for (let x = xMin; x <= xCur; x += 0.05) pts.push({ x, y: evalP(x) });
      }
      sk.drawLineSeries(c, w, h, [{ label: 'P(x)', color: '#B45CFF', gradEnd: '#FF3DAB', points: pts }], { xMin, xMax, yMin: -6, yMax: 6, title: 'Factored Polynomial Root Multiplicity Lab' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'a', label: 'Leading Coeff a', min: -1, max: 1, step: 0.25, unit: '', default: 0.25 },
      { type: 'range', key: 'r1', label: 'Root r₁', min: -3, max: 3, step: 0.5, unit: '', default: -2 },
      { type: 'range', key: 'm1', label: 'Mult m₁', min: 1, max: 3, step: 1, unit: '', default: 1 },
      { type: 'range', key: 'r2', label: 'Root r₂', min: -3, max: 3, step: 0.5, unit: '', default: 0 },
      { type: 'range', key: 'm2', label: 'Mult m₂', min: 1, max: 3, step: 1, unit: '', default: 2 },
      { type: 'range', key: 'r3', label: 'Root r₃', min: -3, max: 3, step: 0.5, unit: '', default: 2 },
      { type: 'range', key: 'm3', label: 'Mult m₃', min: 1, max: 3, step: 1, unit: '', default: 1 }
    ], state, () => { if (state.a === 0) state.a = 0.25; render(); });

    render();
    ctx.setBadge('2D Neon Polynomials');
    return {
      tick(dt) {
        if (state.prog < 1) state.prog = Math.min(1, state.prog + dt * 0.55);
        if (state.prog >= 1) ctx.onRunState?.(false);
        render();
      },
      step() { state.prog = Math.min(1, state.prog + 0.1); render(); },
      seek(frac) { state.prog = Math.max(0, Math.min(1, frac)); render(); },
      render,
      reset() { state.a = 0.25; state.r1 = -2; state.m1 = 1; state.r2 = 0; state.m2 = 2; state.r3 = 2; state.m3 = 1; state.prog = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const deg = state.m1 + state.m2 + state.m3;
        return {
          inputs: { a: state.a, roots: [state.r1, state.r2, state.r3], mults: [state.m1, state.m2, state.m3] },
          finished: state.prog >= 1,
          timeline: { progress: state.prog, label: `${Math.round(state.prog * 100)}% plotted` },
          metrics: [
            { label: 'Total Degree', value: String(deg) },
            { label: 'Left / Right Ends', value: `${(state.a * (deg % 2 ? -1 : 1)) > 0 ? '+∞' : '−∞'} / ${state.a > 0 ? '+∞' : '−∞'}` },
            { label: 'r₂ Behavior', value: state.m2 === 2 ? 'Tangent Bounce' : (state.m2 === 3 ? 'S-Inflection' : 'Clean Cross') },
            { label: 'Max Turning Pts', value: String(deg - 1) }
          ],
          challengePassed: deg === 4 && state.a > 0 && state.r1 === -2 && state.m1 === 1 && state.r2 === 0 && state.m2 === 2 && state.r3 === 2 && state.m3 === 1
        };
      },
      destroy() {}
    };
  };

  // MAT-04: Trigonometric Unit Circle (Pure 2D Neon Unit Circle + Progressive Gradient Sine/Cosine Plot)
  root.NOVA_SIMS['mat-04-unitcircle'] = (ctx) => {
    const sk = K();
    const state = { deg: 0, unitMode: 'radians', finished: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 175);

    function renderGraph() {
      const c = graph.ctx, w = graph.w, h = graph.h;
      const g = sk.drawGrid(c, w, h, 0, 360, -1.25, 1.25, { l: 44, r: 16, t: 24, b: 24 });
      c.fillStyle = '#F5ECF0'; c.font = '600 11.5px Inter, sans-serif'; c.textAlign = 'left';
      const rad = (state.deg * Math.PI) / 180;
      c.fillText(`Progressive sin(θ) & cos(θ) from θ=0° to ${state.deg.toFixed(0)}° (${(rad / Math.PI).toFixed(2)}π rad)`, g.pad.l, 15);

      if (state.deg > 0) {
        const drawProgressive = (fn, colStart, colEnd, glow) => {
          const steps = Math.max(2, Math.ceil(state.deg / 2));
          const xEnd = g.toX(state.deg);
          const lg = c.createLinearGradient(g.toX(0), 0, Math.max(g.toX(0) + 12, xEnd), 0);
          lg.addColorStop(0, colStart);
          lg.addColorStop(1, colEnd);
          c.save();
          c.strokeStyle = lg;
          c.shadowColor = glow;
          c.shadowBlur = 12;
          c.lineWidth = 3;
          c.beginPath();
          for (let i = 0; i <= steps; i++) {
            const d = (state.deg * i) / steps;
            const px = g.toX(d), py = g.toY(fn((d * Math.PI) / 180));
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.stroke();
          c.restore();
        };
        drawProgressive(Math.sin, '#FF8A24', '#FF1744', '#FF315A');
        drawProgressive(Math.cos, '#3685FF', '#00E5FF', '#00E5FF');
      }

      const hx = g.toX(state.deg);
      c.save();
      c.strokeStyle = 'rgba(57, 255, 136, 0.72)'; c.setLineDash([4, 3]); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(hx, g.pad.t); c.lineTo(hx, g.pad.t + g.ph); c.stroke();
      c.setLineDash([]);
      c.shadowColor = '#FF315A'; c.shadowBlur = 10; c.fillStyle = '#FF8A24';
      c.beginPath(); c.arc(hx, g.toY(Math.sin(rad)), 5.5, 0, Math.PI * 2); c.fill();
      c.shadowColor = '#00E5FF'; c.shadowBlur = 10; c.fillStyle = '#00E5FF';
      c.beginPath(); c.arc(hx, g.toY(Math.cos(rad)), 5.5, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    function render() {
      const { ctx: c, w, h } = main;
      sk.clearNeonStage(c, w, h);
      const rad = (state.deg * Math.PI) / 180;
      const cx = w * 0.5, cy = h * 0.5, R = Math.min(w, h) * 0.36;

      // Subtle glowing polar grid rings & axes
      c.save();
      c.strokeStyle = 'rgba(180, 92, 255, 0.16)'; c.lineWidth = 1;
      [0.33, 0.66, 1.33].forEach(f => { c.beginPath(); c.arc(cx, cy, R * f, 0, Math.PI * 2); c.stroke(); });
      c.strokeStyle = 'rgba(245, 236, 240, 0.34)'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(cx - R - 34, cy); c.lineTo(cx + R + 34, cy); c.moveTo(cx, cy - R - 34); c.lineTo(cx, cy + R + 34); c.stroke();

      // Main neon pink unit circle
      c.shadowColor = '#FF3DAB'; c.shadowBlur = 14;
      c.strokeStyle = '#FF3DAB'; c.lineWidth = 2.8;
      c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();

      const px = cx + R * Math.cos(rad), py = cy - R * Math.sin(rad);

      // Central angle sector arc (#39FF88)
      if (state.deg > 1) {
        c.shadowColor = '#39FF88'; c.shadowBlur = 10;
        c.fillStyle = 'rgba(57, 255, 136, 0.16)';
        c.strokeStyle = '#39FF88'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R * 0.24, 0, -rad, true); c.closePath(); c.fill(); c.stroke();
      }

      // Cosine beam along X (blue -> cyan gradient)
      const cosG = c.createLinearGradient(cx, cy, px, cy);
      cosG.addColorStop(0, '#3685FF'); cosG.addColorStop(1, '#00E5FF');
      c.shadowColor = '#00E5FF'; c.shadowBlur = 12; c.strokeStyle = cosG; c.lineWidth = 3.8;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, cy); c.stroke();

      // Sine beam vertical Y (orange -> red gradient)
      const sinG = c.createLinearGradient(px, cy, px, py);
      sinG.addColorStop(0, '#FF8A24'); sinG.addColorStop(1, '#FF1744');
      c.shadowColor = '#FF315A'; c.shadowBlur = 12; c.strokeStyle = sinG; c.lineWidth = 3.8;
      c.beginPath(); c.moveTo(px, cy); c.lineTo(px, py); c.stroke();

      // Radius vector (r = 1)
      c.shadowColor = '#B45CFF'; c.shadowBlur = 10; c.strokeStyle = '#F5ECF0'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();

      // Moving point P(cos θ, sin θ)
      c.shadowColor = '#B45CFF'; c.shadowBlur = 18; c.fillStyle = '#B45CFF';
      c.beginPath(); c.arc(px, py, 8.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#00E5FF'; c.lineWidth = 2; c.stroke();
      c.restore();

      // Coordinate live badge
      c.fillStyle = '#F5ECF0'; c.font = '700 12.5px Inter, sans-serif'; c.textAlign = 'left';
      c.fillText(`P(cos θ, sin θ) = (${Math.cos(rad).toFixed(3)}, ${Math.sin(rad).toFixed(3)})`, 18, 26);

      renderGraph();
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'deg', label: 'Angle θ', min: 0, max: 360, step: 1, unit: '°', default: 0 },
      { type: 'select', key: 'unitMode', label: 'Angle Unit', options: [{ value: 'radians', label: 'Radians (π)' }, { value: 'degrees', label: 'Degrees (°)' }], default: 'radians' }
    ], state, () => { state.finished = state.deg >= 360; render(); });

    render();
    ctx.setBadge('2D Neon Unit Circle');
    return {
      tick(dt) {
        if (state.deg < 360) {
          state.deg = Math.min(360, state.deg + dt * 48);
          refs.deg?.set(Math.round(state.deg));
        }
        state.finished = state.deg >= 360;
        if (state.finished) ctx.onRunState?.(false);
        render();
      },
      step() {
        state.deg = Math.min(360, state.deg + 15);
        refs.deg?.set(Math.round(state.deg));
        state.finished = state.deg >= 360;
        render();
      },
      seek(frac) {
        state.deg = Math.max(0, Math.min(360, Math.round(frac * 360)));
        refs.deg?.set(state.deg);
        state.finished = state.deg >= 360;
        render();
      },
      render,
      reset() {
        state.deg = 0; state.finished = false;
        refs.deg?.set(0);
        render();
      },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const rad = (state.deg * Math.PI) / 180;
        const co = Math.cos(rad), si = Math.sin(rad);
        const ta = Math.abs(co) < 1e-4 ? Infinity : si / co;
        return {
          inputs: { deg: +state.deg.toFixed(1), unitMode: state.unitMode },
          finished: state.finished,
          timeline: { progress: state.deg / 360, label: state.unitMode === 'degrees' ? `${state.deg.toFixed(0)}° / 360°` : `${(rad / Math.PI).toFixed(2)}π / 2π rad` },
          dynamicAnnotations: [
            { id: 'point', nx: 0.5 + 0.34 * co, ny: 0.5 - 0.34 * si },
            { id: 'cos', nx: 0.5 + 0.17 * co, ny: 0.54 },
            { id: 'sin', nx: 0.5 + 0.34 * co, ny: 0.5 - 0.17 * si },
            { id: 'radius', nx: 0.5 + 0.17 * co, ny: 0.5 - 0.17 * si },
            { id: 'angle', nx: 0.5 + 0.12 * Math.cos(rad * 0.5), ny: 0.5 - 0.12 * Math.sin(rad * 0.5) }
          ],
          metrics: [
            { label: 'Angle θ', value: state.unitMode === 'degrees' ? `${state.deg.toFixed(1)}°` : `${(rad / Math.PI).toFixed(2)}π (${state.deg.toFixed(0)}°)` },
            { label: 'cos θ (Cyan x)', value: co.toFixed(4) },
            { label: 'sin θ (Orange-Red y)', value: si.toFixed(4) },
            { label: 'tan θ', value: Number.isFinite(ta) ? ta.toFixed(3) : 'Undefined' }
          ],
          challengePassed: Math.abs(state.deg - 135) <= 2
        };
      },
      destroy() {}
    };
  };

  // MAT-05: Sine and Cosine Wave Explorer (Pure 2D Neon Progressive Curve Construction)
  root.NOVA_SIMS['mat-05-waves'] = (ctx) => {
    const sk = K();
    const MAX_X = Math.PI * 2;
    const state = { A: 1.5, B: 1.0, phiDeg: 0, D: 0, overlay: 'cos', playhead: 0, angleUnit: 'rad', finished: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function evalPrimary(x) {
      const phi = (state.phiDeg * Math.PI) / 180;
      return state.A * Math.sin(state.B * x + phi) + state.D;
    }

    function evalOverlay(x) {
      if (state.overlay === 'cos') return state.A * Math.cos(state.B * x + (state.phiDeg * Math.PI) / 180) + state.D;
      if (state.overlay === 'target_cos') return 2 * Math.cos(2 * x);
      if (state.overlay === 'beats') return Math.sin(6 * x) + Math.sin(7 * x);
      return (4 / Math.PI) * (Math.sin(x) + Math.sin(3 * x) / 3 + Math.sin(5 * x) / 5);
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, 0, MAX_X, -3.5, 3.5, { l: 52, r: 24, t: 42, b: 42 });

      // Sub-grid π markings along x-axis
      c.save();
      c.fillStyle = '#D8C3CC'; c.font = '600 10.5px Inter, sans-serif'; c.textAlign = 'center';
      [['0', 0], ['π/2', Math.PI / 2], ['π', Math.PI], ['3π/2', 1.5 * Math.PI], ['2π', MAX_X]].forEach(([lbl, xv]) => {
        const px = g.toX(xv);
        c.strokeStyle = 'rgba(0, 229, 255, 0.14)'; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(px, g.pad.t); c.lineTo(px, g.pad.t + g.ph); c.stroke();
        c.fillText(lbl, px, g.pad.t + g.ph + 30);
      });
      c.setLineDash([]);
      c.restore();

      const ovLabel = state.overlay === 'cos' ? 'Cosine A cos(Bx+φ)+D' : state.overlay === 'target_cos' ? 'Target 2cos(2x)' : state.overlay === 'beats' ? 'Acoustic Beats' : 'Fourier Square';
      c.fillStyle = '#F5ECF0'; c.font = '700 12.5px Inter, sans-serif'; c.textAlign = 'left';
      c.fillText(`y₁ = ${state.A} sin(${state.B}x + ${state.phiDeg}°) + ${state.D}`, g.pad.l, 22);

      // Strictly progressive left-to-right construction: at x = 0, axes + origin ONLY!
      if (state.playhead > 0.005) {
        const steps = Math.max(4, Math.ceil((state.playhead / MAX_X) * 200));
        const xEndPx = g.toX(state.playhead);
        const drawPartial = (fn, c1, c2, glow, dashed) => {
          c.save();
          const lg = c.createLinearGradient(g.toX(0), 0, Math.max(g.toX(0) + 12, xEndPx), 0);
          lg.addColorStop(0, c1);
          lg.addColorStop(1, c2);
          c.strokeStyle = lg;
          c.shadowColor = glow;
          c.shadowBlur = dashed ? 8 : 13;
          c.lineWidth = dashed ? 2.4 : 3.2;
          if (dashed) c.setLineDash([6, 4]);
          c.beginPath();
          for (let i = 0; i <= steps; i++) {
            const x = (state.playhead * i) / steps;
            const px = g.toX(x), py = Math.max(g.pad.t, Math.min(g.pad.t + g.ph, g.toY(fn(x))));
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.stroke();
          c.restore();
        };
        drawPartial(evalOverlay, '#3685FF', '#00E5FF', '#00E5FF', state.overlay !== 'cos');
        drawPartial(evalPrimary, '#FF8A24', '#FF1744', '#FF315A', false);
      }

      // Active green neon tracking line & synchronized dots
      const pxHead = g.toX(state.playhead);
      const y1 = evalPrimary(state.playhead);
      const y2 = evalOverlay(state.playhead);
      const py1 = Math.max(g.pad.t, Math.min(g.pad.t + g.ph, g.toY(y1)));
      const py2 = Math.max(g.pad.t, Math.min(g.pad.t + g.ph, g.toY(y2)));

      c.save();
      c.strokeStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = 9; c.lineWidth = 1.8; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(pxHead, g.pad.t); c.lineTo(pxHead, g.pad.t + g.ph); c.stroke();
      c.setLineDash([]);

      c.fillStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.shadowBlur = 12;
      c.beginPath(); c.arc(pxHead, py2, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FF8A24'; c.shadowColor = '#FF1744'; c.shadowBlur = 14;
      c.beginPath(); c.arc(pxHead, py1, 7, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#F5ECF0'; c.lineWidth = 1.5; c.stroke();
      c.restore();

      c.fillStyle = '#00E5FF'; c.font = '700 11.5px Inter, sans-serif'; c.textAlign = 'right';
      c.fillText(`${ovLabel} (Blue-Cyan)  |  Sine (Orange-Red)`, w - 24, 22);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'A', label: 'Amplitude A', min: 0.2, max: 2.5, step: 0.1, unit: '', default: 1.5 },
      { type: 'range', key: 'B', label: 'Frequency B', min: 0.5, max: 4.0, step: 0.5, unit: '', default: 1.0 },
      { type: 'range', key: 'phiDeg', label: 'Phase Shift φ', min: 0, max: 360, step: 15, unit: '°', default: 0 },
      { type: 'range', key: 'D', label: 'Midline D', min: -2, max: 2, step: 0.5, unit: '', default: 0 },
      { type: 'select', key: 'overlay', label: 'Reference / Cosine Wave', options: [
        { value: 'cos', label: 'Synchronized cos(Bx+φ)' },
        { value: 'target_cos', label: 'Target Challenge 2cos(2x)' },
        { value: 'beats', label: 'Acoustic Beats' },
        { value: 'square', label: 'Fourier Odd Harmonics' }
      ], default: 'cos' }
    ], state, () => render());

    render();
    ctx.setBadge('2D Progressive Sinusoid');
    return {
      tick(dt) {
        if (state.playhead < MAX_X) {
          state.playhead = Math.min(MAX_X, state.playhead + dt * 1.45);
        }
        state.finished = state.playhead >= MAX_X;
        if (state.finished) ctx.onRunState?.(false);
        render();
      },
      step() {
        state.playhead = Math.min(MAX_X, state.playhead + 0.25);
        state.finished = state.playhead >= MAX_X;
        render();
      },
      seek(frac) {
        state.playhead = Math.max(0, Math.min(MAX_X, frac * MAX_X));
        state.finished = state.playhead >= MAX_X;
        render();
      },
      render,
      reset() {
        state.playhead = 0; state.finished = false;
        render();
      },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const y1 = evalPrimary(state.playhead);
        const y2 = evalOverlay(state.playhead);
        const deg = (state.playhead * 180) / Math.PI;
        return {
          inputs: { A: state.A, B: state.B, phiDeg: state.phiDeg, D: state.D, overlay: state.overlay, x: +state.playhead.toFixed(2) },
          finished: state.finished,
          timeline: { progress: state.playhead / MAX_X, label: `x = ${state.playhead.toFixed(2)} rad (${deg.toFixed(0)}°)` },
          dynamicAnnotations: [
            { id: 'playhead', nx: Math.max(0.08, Math.min(0.92, 0.08 + 0.84 * (state.playhead / MAX_X))), ny: 0.5 },
            { id: 'sinecurve', nx: Math.max(0.12, Math.min(0.88, 0.08 + 0.84 * (state.playhead / MAX_X))), ny: Math.max(0.18, Math.min(0.82, 0.5 - (y1 / 7))) },
            { id: 'cosinecurve', nx: Math.max(0.12, Math.min(0.88, 0.08 + 0.84 * (state.playhead / MAX_X))), ny: Math.max(0.18, Math.min(0.82, 0.5 - (y2 / 7))) }
          ],
          metrics: [
            { label: 'Playhead x', value: `${state.playhead.toFixed(2)} rad (${deg.toFixed(0)}°)` },
            { label: 'sin(x) / y₁', value: y1.toFixed(3) },
            { label: 'cos(x) / y₂', value: y2.toFixed(3) },
            { label: 'Period T', value: `${(2 * Math.PI / state.B).toFixed(2)} rad` }
          ],
          challengePassed: Math.abs(state.A - 2.0) < 0.05 && Math.abs(state.B - 2.0) < 0.05 && Math.abs(state.phiDeg - 90) < 3 && state.D === 0
        };
      },
      destroy() {}
    };
  };

  // MAT-06: Vector Operations (2D Neon Vector Parallelogram, Dot & Cross Area)
  root.NOVA_SIMS['mat-06-vectors'] = (ctx) => {
    const sk = K();
    const state = { ux: 3, uy: 2, vx: 1, vy: 3, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -6, 6, -6, 6);
      const ox = g.toX(0), oy = g.toY(0);
      c.save();
      c.fillStyle = 'rgba(180, 92, 255, 0.16)';
      c.strokeStyle = 'rgba(180, 92, 255, 0.55)'; c.setLineDash([4, 3]); c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(ox, oy); c.lineTo(g.toX(state.ux), g.toY(state.uy)); c.lineTo(g.toX(state.ux + state.vx), g.toY(state.uy + state.vy)); c.lineTo(g.toX(state.vx), g.toY(state.vy)); c.closePath(); c.fill(); c.stroke();
      c.setLineDash([]);
      c.restore();
      sk.drawArrow(c, ox, oy, g.toX(state.ux), g.toY(state.uy), '#00E5FF', 3.2);
      sk.drawArrow(c, ox, oy, g.toX(state.vx), g.toY(state.vy), '#FF8A24', 3.2);
      sk.drawArrow(c, ox, oy, g.toX(state.ux + state.vx), g.toY(state.uy + state.vy), '#39FF88', 2.8);
      const p = (state.playTime % 2) / 2;
      const px = p < 0.5 ? state.ux * p * 2 : state.ux + state.vx * (p - 0.5) * 2;
      const py = p < 0.5 ? state.uy * p * 2 : state.uy + state.vy * (p - 0.5) * 2;
      c.save(); c.fillStyle = '#FFB45E'; c.shadowColor = '#FF873D'; c.shadowBlur = 15;
      c.beginPath(); c.arc(g.toX(px), g.toY(py), 6, 0, Math.PI * 2); c.fill(); c.restore();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'ux', label: 'u_x', min: -5, max: 5, step: 0.5, unit: '', default: 3 },
      { type: 'range', key: 'uy', label: 'u_y', min: -5, max: 5, step: 0.5, unit: '', default: 2 },
      { type: 'range', key: 'vx', label: 'v_x', min: -5, max: 5, step: 0.5, unit: '', default: 1 },
      { type: 'range', key: 'vy', label: 'v_y', min: -5, max: 5, step: 0.5, unit: '', default: 3 }
    ], state, () => render());

    render();
    ctx.setBadge('2D Neon Vector Algebra');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); },
      render,
      reset() { state.ux = 3; state.uy = 2; state.vx = 1; state.vy = 3; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const dot = state.ux * state.vx + state.uy * state.vy;
        const mu = Math.hypot(state.ux, state.uy), mv = Math.hypot(state.vx, state.vy);
        const ang = (mu > 0 && mv > 0) ? (Math.acos(Math.max(-1, Math.min(1, dot / (mu * mv)))) * 180 / Math.PI) : 0;
        const area = Math.abs(state.ux * state.vy - state.uy * state.vx);
        return {
          inputs: { ux: state.ux, uy: state.uy, vx: state.vx, vy: state.vy },
          metrics: [
            { label: 'Dot Product u · v', value: dot.toFixed(2) },
            { label: 'Angle θ', value: `${ang.toFixed(1)}°` },
            { label: 'Cross Area |u×v|', value: `${area.toFixed(2)}` },
            { label: 'Sum u + v', value: `(${state.ux + state.vx}, ${state.uy + state.vy})` }
          ],
          challengePassed: mu > 0.1 && mv > 0.1 && Math.abs(ang - 90) <= 1.0
        };
      },
      destroy() {}
    };
  };

  // MAT-07: Matrices & Transformations
  root.NOVA_SIMS['mat-07-matrices'] = (ctx) => {
    const sk = K();
    const state = { a: 1, b: 1, c: 0, d: 1, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -4, 4, -4, 4);
      const tx = (x, y) => [state.a * x + state.b * y, state.c * x + state.d * y];

      // Transformed grid lines
      c.strokeStyle = 'rgba(29,79,214,0.22)'; c.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const [x1, y1] = tx(-3, i), [x2, y2] = tx(3, i);
        c.beginPath(); c.moveTo(g.toX(x1), g.toY(y1)); c.lineTo(g.toX(x2), g.toY(y2)); c.stroke();
        const [x3, y3] = tx(i, -3), [x4, y4] = tx(i, 3);
        c.beginPath(); c.moveTo(g.toX(x3), g.toY(y3)); c.lineTo(g.toX(x4), g.toY(y4)); c.stroke();
      }
      // Unit square image
      const p00 = tx(0, 0), p10 = tx(1, 0), p11 = tx(1, 1), p01 = tx(0, 1);
      c.fillStyle = 'rgba(242,107,29,0.26)'; c.strokeStyle = '#f26b1d'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(g.toX(p00[0]), g.toY(p00[1])); c.lineTo(g.toX(p10[0]), g.toY(p10[1]));
      c.lineTo(g.toX(p11[0]), g.toY(p11[1])); c.lineTo(g.toX(p01[0]), g.toY(p01[1])); c.closePath(); c.fill(); c.stroke();

      // Basis vectors i-hat & j-hat
      sk.drawArrow(c, g.toX(0), g.toY(0), g.toX(state.a), g.toY(state.c), '#1b6e42', 3);
      sk.drawArrow(c, g.toX(0), g.toY(0), g.toX(state.b), g.toY(state.d), '#ec3d8c', 3);
      const p = (state.playTime % 2) / 2;
      const q = p < 0.5 ? [p * 2, 0] : p < 1 ? [1, (p - 0.5) * 2] : [1, 1];
      const [qx, qy] = tx(q[0], q[1]);
      c.save(); c.fillStyle = '#FFB45E'; c.shadowColor = '#FF873D'; c.shadowBlur = 14;
      c.beginPath(); c.arc(g.toX(qx), g.toY(qy), 6, 0, Math.PI * 2); c.fill(); c.restore();
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'a', label: 'a (î_x)', min: -3, max: 3, step: 0.25, unit: '', default: 1 },
      { type: 'range', key: 'b', label: 'b (ĵ_x)', min: -3, max: 3, step: 0.25, unit: '', default: 1 },
      { type: 'range', key: 'c', label: 'c (î_y)', min: -3, max: 3, step: 0.25, unit: '', default: 0 },
      { type: 'range', key: 'd', label: 'd (ĵ_y)', min: -3, max: 3, step: 0.25, unit: '', default: 1 },
      { type: 'button', label: 'Preset: Rotate 45°', onClick: () => {
        refs.a.set(0.71); refs.b.set(-0.71); refs.c.set(0.71); refs.d.set(0.71);
      } }
    ], state, () => render());

    render();
    ctx.setBadge('2×2 Linear Space');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); }, render,
      reset() { refs.a.set(1); refs.b.set(0); refs.c.set(0); refs.d.set(1); state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const det = state.a * state.d - state.b * state.c;
        const tr = state.a + state.d;
        const disc = tr * tr - 4 * det;
        return {
          inputs: { a: state.a, b: state.b, c: state.c, d: state.d },
          metrics: [
            { label: 'Determinant ad−bc', value: det.toFixed(2) },
            { label: 'Space Status', value: Math.abs(det) < 0.02 ? 'Singular (Collapsed)' : (det < 0 ? 'Inverted Orientation' : 'Invertible') },
            { label: 'Trace', value: tr.toFixed(2) },
            { label: 'Real Eigenvalues', value: disc >= 0 ? 'Yes (2 Real)' : 'Complex Rotation' }
          ],
          challengePassed: Math.abs(det - 2.0) <= 0.1 && Math.abs(state.a - 2) < 0.1 && Math.abs(state.b) > 0.1
        };
      },
      destroy() {}
    };
  };

  // MAT-08: Analytic Planes & Normals (2D Isometric Projection Canvas — Strictly 2D Math!)
  root.NOVA_SIMS['mat-08-3dgeo'] = (ctx) => {
    const sk = K();
    const state = { surface: 'plane', a: 1, b: 1, c: 2, d: 2, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function projectIso(x, y, z, cx, cy, sc) {
      return [
        cx + (x - y * 0.78) * sc,
        cy - (z + x * 0.25 + y * 0.35) * sc
      ];
    }

    function render() {
      const { ctx: c, w, h } = main;
      sk.clearNeonStage(c, w, h);
      const cx = w * 0.5, cy = h * 0.58, sc = Math.min(w, h) * 0.085;

      // Isometric projected XYZ basis axes
      const [ox, oy] = projectIso(0, 0, 0, cx, cy, sc);
      sk.drawArrow(c, ox, oy, ...projectIso(3.5, 0, 0, cx, cy, sc), '#FF315A', 2.2);
      sk.drawArrow(c, ox, oy, ...projectIso(0, 3.5, 0, cx, cy, sc), '#39FF88', 2.2);
      sk.drawArrow(c, ox, oy, ...projectIso(0, 0, 3.2, cx, cy, sc), '#00E5FF', 2.2);

      if (state.surface === 'plane') {
        const denom = Math.abs(state.c) > 0.1 ? state.c : 0.2;
        const corners = [[-2, -2], [2, -2], [2, 2], [-2, 2]].map(([x, y]) => {
          const z = (state.d - state.a * x - state.b * y) / denom;
          return projectIso(x, y, Math.max(-3.5, Math.min(3.5, z)), cx, cy, sc);
        });
        c.save();
        c.fillStyle = 'rgba(54, 133, 255, 0.24)';
        c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.shadowBlur = 12; c.lineWidth = 2.4;
        c.beginPath();
        corners.forEach(([px, py], i) => (i === 0 ? c.moveTo(px, py) : c.lineTo(px, py)));
        c.closePath(); c.fill(); c.stroke();
        c.restore();

        const zCenter = state.d / denom;
        const [bx, by] = projectIso(0, 0, Math.max(-3, Math.min(3, zCenter)), cx, cy, sc);
        const [nx, ny] = projectIso(state.a * 0.85, state.b * 0.85, Math.max(-3, Math.min(3, zCenter)) + state.c * 0.85, cx, cy, sc);
        sk.drawArrow(c, bx, by, nx, ny, '#FF1744', 3.4);
      } else {
        c.save();
        c.strokeStyle = '#FF8A24'; c.shadowColor = '#FF8A24'; c.shadowBlur = 8; c.lineWidth = 1.6;
        for (let x = -2.2; x <= 2.2; x += 0.55) {
          c.beginPath();
          for (let y = -2.2; y <= 2.2; y += 0.22) {
            const z = state.surface === 'saddle' ? (x * x - y * y) * 0.28 : (x * x + y * y) * 0.24;
            const [px, py] = projectIso(x, y, z, cx, cy, sc);
            if (y === -2.2) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.stroke();
        }
        c.restore();
      }
      const phase = (state.playTime % 2) / 2;
      const tx = -1.8 + phase * 3.6;
      const ty = state.surface === 'plane' ? 0 : Math.sin(phase * Math.PI * 2) * 1.6;
      const tz = state.surface === 'plane'
        ? Math.max(-3.5, Math.min(3.5, (state.d - state.a * tx - state.b * ty) / (Math.abs(state.c) > 0.1 ? state.c : 0.2)))
        : (state.surface === 'saddle' ? (tx * tx - ty * ty) * 0.28 : (tx * tx + ty * ty) * 0.24);
      const [mx, my] = projectIso(tx, ty, tz, cx, cy, sc);
      c.save(); c.fillStyle = '#FFB45E'; c.shadowColor = '#FF873D'; c.shadowBlur = 15;
      c.beginPath(); c.arc(mx, my, 5.5, 0, Math.PI * 2); c.fill(); c.restore();
      c.fillStyle = '#F5ECF0'; c.font = '700 13px Inter, sans-serif'; c.textAlign = 'left';
      c.fillText(`2D Isometric Projection: ${state.a}x + ${state.b}y + ${state.c}z = ${state.d}`, 18, 26);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'surface', label: 'Geometric Object', options: [{ value: 'plane', label: 'Plane ax+by+cz=d + Normal' }, { value: 'paraboloid', label: 'Elliptic Paraboloid z=x²+y²' }, { value: 'saddle', label: 'Hyperbolic Saddle z=x²−y²' }], default: 'plane' },
      { type: 'range', key: 'a', label: 'Normal a (x)', min: -3, max: 3, step: 1, unit: '', default: 1 },
      { type: 'range', key: 'b', label: 'Normal b (y)', min: -3, max: 3, step: 1, unit: '', default: 1 },
      { type: 'range', key: 'c', label: 'Normal c (z)', min: -3, max: 3, step: 1, unit: '', default: 2 },
      { type: 'range', key: 'd', label: 'Offset d', min: -4, max: 4, step: 1, unit: '', default: 2 }
    ], state, () => render());

    render();
    ctx.setBadge('2D Neon Coordinate Geometry');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); }, render,
      reset() { state.a = 1; state.b = 1; state.c = 2; state.d = 2; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const norm = Math.hypot(state.a, state.b, state.c);
        const dist = norm > 0 ? Math.abs(state.d) / norm : 0;
        return {
          inputs: { surface: state.surface, a: state.a, b: state.b, c: state.c, d: state.d },
          metrics: [
            { label: 'Normal |n|', value: norm.toFixed(2) },
            { label: 'Origin Distance', value: `${dist.toFixed(2)} units` },
            { label: 'Plane Eq', value: `${state.a}x + ${state.b}y + ${state.c}z = ${state.d}` },
            { label: 'Curvature', value: state.surface === 'saddle' ? 'Indefinite Saddle' : (state.surface === 'paraboloid' ? 'Positive Bowl' : 'Flat Plane') }
          ],
          challengePassed: state.surface === 'plane' && state.a === 2 && state.b === 2 && state.c === 1 && state.d === 3
        };
      },
      destroy() {}
    };
  };

  // MAT-09: Limits and Continuity
  root.NOVA_SIMS['mat-09-limits'] = (ctx) => {
    const sk = K();
    const CASES = {
      hole: { name: 'Removable Hole (x²−4)/(x−2)', c: 2, fn: x => (Math.abs(x - 2) < 1e-4 ? NaN : (x * x - 4) / (x - 2)), fAtC: NaN, L: 4 },
      jump: { name: 'Jump Discontinuity |x|/x', c: 0, fn: x => (x === 0 ? NaN : x / Math.abs(x)), fAtC: 0, L: 'DNE (−1 vs +1)' },
      sinc: { name: 'Trigonometric sin(x)/x', c: 0, fn: x => (Math.abs(x) < 1e-4 ? NaN : Math.sin(x) / x), fAtC: NaN, L: 1 }
    };
    const state = { kind: 'hole', delta: 0.5 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      const cfg = CASES[state.kind], pts = [];
      for (let x = cfg.c - 4; x <= cfg.c + 4; x += 0.06) pts.push({ x, y: cfg.fn(x) });
      sk.drawLineSeries(c, w, h, [{ label: 'f(x)', color: '#1d4fd6', points: pts }], { xMin: cfg.c - 4, xMax: cfg.c + 4, yMin: -2, yMax: 7, title: cfg.name });

      const g = sk.drawGrid(c, w, h, cfg.c - 4, cfg.c + 4, -2, 7, { l: 46, r: 16, t: 22, b: 26 });
      c.strokeStyle = '#1d4fd6'; c.lineWidth = 2.5; c.beginPath();
      let st = false;
      pts.forEach(p => { if (!Number.isFinite(p.y)) { st = false; return; } if (!st) { c.moveTo(g.toX(p.x), g.toY(p.y)); st = true; } else c.lineTo(g.toX(p.x), g.toY(p.y)); });
      c.stroke();

      // Left and right probe points
      const xl = cfg.c - state.delta, xr = cfg.c + state.delta;
      [[xl, '#f0491f'], [xr, '#1b6e42']].forEach(([x, col]) => {
        c.fillStyle = col; c.beginPath(); c.arc(g.toX(x), g.toY(cfg.fn(x)), 6.5, 0, Math.PI * 2); c.fill();
      });
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'kind', label: 'Limit Function', options: Object.entries(CASES).map(([k, v]) => ({ value: k, label: v.name })), default: 'hole' },
      { type: 'range', key: 'delta', label: 'Approach Gap δ', min: 0.005, max: 1.5, step: 0.005, unit: '', default: 0.5 }
    ], state, () => render());

    render();
    ctx.setBadge('One-Sided Limit Probes');
    return {
      tick(dt = 0) { refs.delta.set(Math.max(0.005, state.delta * Math.exp(-Math.max(0, dt) * 0.7))); render(); },
      step() { refs.delta.set(Math.max(0.005, state.delta * 0.78)); render(); }, render,
      reset() { refs.delta.set(0.5); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const cfg = CASES[state.kind];
        const yL = cfg.fn(cfg.c - state.delta), yR = cfg.fn(cfg.c + state.delta);
        return {
          inputs: { kind: state.kind, delta: state.delta },
          metrics: [
            { label: 'Left f(c − δ)', value: yL.toFixed(4) },
            { label: 'Right f(c + δ)', value: yR.toFixed(4) },
            { label: 'Two-Sided Limit', value: String(cfg.L) },
            { label: 'Continuous?', value: 'No (Missing/Jump)' }
          ],
          challengePassed: state.kind === 'hole' && state.delta <= 0.02
        };
      },
      destroy() {}
    };
  };

  // MAT-10: Differentiation and Tangent Lines
  root.NOVA_SIMS['mat-10-derivatives'] = (ctx) => {
    const sk = K();
    const FNS = {
      cubic: { name: '0.25x³ − x', f: x => 0.25 * x * x * x - x, df: x => 0.75 * x * x - 1 },
      sin: { name: 'sin(x)', f: x => Math.sin(x), df: x => Math.cos(x) },
      quad: { name: '0.4x²', f: x => 0.4 * x * x, df: x => 0.8 * x }
    };
    const state = { fn: 'cubic', x0: 0.5, h: 1.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 170);

    function render() {
      const { ctx: c, w, h } = main;
      const cur = FNS[state.fn];
      const fPts = [], dPts = [], tanPts = [], secPts = [];
      const y0 = cur.f(state.x0), mTan = cur.df(state.x0);
      const x1 = state.x0 + state.h, y1 = cur.f(x1);
      const mSec = (y1 - y0) / state.h;

      for (let x = -4; x <= 4; x += 0.08) {
        fPts.push({ x, y: cur.f(x) });
        dPts.push({ x, y: cur.df(x) });
        tanPts.push({ x, y: y0 + mTan * (x - state.x0) });
        secPts.push({ x, y: y0 + mSec * (x - state.x0) });
      }
      sk.drawLineSeries(c, w, h, [
        { label: 'f(x)', color: '#141414', points: fPts },
        { label: 'Tangent', color: '#1b6e42', points: tanPts },
        { label: 'Secant', color: '#f26b1d', dashed: true, points: secPts }
      ], { xMin: -4, xMax: 4, yMin: -4, yMax: 4, title: `Secant → Tangent Slope Convergence (${cur.name})` });

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'f′(x)', color: '#1d4fd6', points: dPts }
      ], { xMin: -4, xMax: 4, yMin: -4, yMax: 5, title: `Derivative Function f′(x) (f′(${state.x0}) = ${mTan.toFixed(2)})` });
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'fn', label: 'Curve f(x)', options: Object.entries(FNS).map(([k, v]) => ({ value: k, label: v.name })), default: 'cubic' },
      { type: 'range', key: 'x0', label: 'Probe x₀', min: -3, max: 3, step: 0.05, unit: '', default: 0.5 },
      { type: 'range', key: 'h', label: 'Secant Step h', min: 0.02, max: 2.0, step: 0.02, unit: '', default: 1.0 }
    ], state, () => render());

    render();
    ctx.setBadge('Secant → Tangent Lab');
    return {
      tick(dt = 0) { refs.h.set(Math.max(0.02, state.h * Math.exp(-Math.max(0, dt) * 0.9))); render(); },
      step() { refs.h.set(Math.max(0.02, state.h * 0.8)); render(); }, render,
      reset() { refs.x0.set(0.5); refs.h.set(1.0); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const cur = FNS[state.fn];
        const mTan = cur.df(state.x0);
        const mSec = (cur.f(state.x0 + state.h) - cur.f(state.x0)) / state.h;
        return {
          inputs: { fn: state.fn, x0: state.x0, h: state.h },
          metrics: [
            { label: 'Tangent f′(x₀)', value: mTan.toFixed(3) },
            { label: 'Secant Slope', value: mSec.toFixed(3) },
            { label: 'Error |Sec−Tan|', value: Math.abs(mSec - mTan).toFixed(4) },
            { label: 'f(x₀)', value: cur.f(state.x0).toFixed(2) }
          ],
          challengePassed: state.fn === 'cubic' && Math.abs(mTan) < 0.05
        };
      },
      destroy() {}
    };
  };

  // MAT-11: Derivatives and Optimization
  root.NOVA_SIMS['mat-11-optimization'] = (ctx) => {
    const sk = K();
    const state = { problem: 'fence', x: 18 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function evalObj(x) {
      if (state.problem === 'fence') return { val: x * (120 - 2 * x), dval: 120 - 4 * x, unit: 'm²', maxX: 60, opt: 30, lbl: 'River Pasture Area (2x+y=120m)' };
      return { val: x * Math.pow(12 - 2 * x, 2), dval: 12 * x * x - 96 * x + 144, unit: 'cm³', maxX: 6, opt: 2, lbl: 'Open-Top Box Volume (12×12cm)' };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const cur = evalObj(state.x);
      const xMax = cur.maxX;
      const pts = [];
      for (let t = 0; t <= xMax; t += xMax / 60) pts.push({ x: t, y: evalObj(t).val });
      sk.drawLineSeries(c, w, h, [{ label: 'Objective', color: '#1f4a3a', points: pts }], { xMin: 0, xMax, title: `${cur.lbl} — Current = ${cur.val.toFixed(1)} ${cur.unit}` });
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'problem', label: 'Optimization Problem', options: [{ value: 'fence', label: 'River Fence Area (120m)' }, { value: 'box', label: 'Open-Top Box (12×12cm)' }], default: 'fence' },
      { type: 'range', key: 'x', label: 'Design Variable x', min: 1, max: 58, step: 0.5, unit: '', default: 18 }
    ], state, (k) => {
      if (k === 'problem') {
        const isFence = state.problem === 'fence';
        refs.x.inp.max = isFence ? 58 : 5.8;
        refs.x.inp.step = isFence ? 0.5 : 0.1;
        refs.x.set(isFence ? 18 : 1.5);
      }
      render();
    });

    render();
    ctx.setBadge('Applied Max/Min Calculus');
    return {
      tick(dt = 0) {
        const cur = evalObj(state.x);
        const next = Math.max(1, Math.min(cur.maxX - 0.05, state.x + cur.dval * Math.max(0, dt) * 0.02));
        refs.x.set(next);
        render();
        if (Math.abs(evalObj(state.x).dval) < 0.25) ctx.onRunState?.(false);
      },
      step() {
        const cur = evalObj(state.x);
        refs.x.set(Math.max(1, Math.min(cur.maxX - 0.05, state.x + cur.dval * 0.003)));
        render();
      }, render,
      reset() { state.x = state.problem === 'fence' ? 18 : 1.5; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const cur = evalObj(state.x);
        return {
          inputs: { problem: state.problem, x: state.x },
          timeline: { progress: Math.max(0, Math.min(1, 1 - Math.abs(state.x - cur.opt) / cur.maxX)), label: `x = ${state.x.toFixed(2)} · optimum x* = ${cur.opt}` },
          metrics: [
            { label: 'Objective Value', value: `${cur.val.toFixed(1)} ${cur.unit}` },
            { label: 'Slope dV/dx', value: cur.dval.toFixed(2) },
            { label: 'Optimal x*', value: String(cur.opt) },
            { label: 'Concavity f″', value: '< 0 (Local Max)' }
          ],
          challengePassed: state.problem === 'fence' && cur.val >= 1790
        };
      },
      destroy() {}
    };
  };

  // MAT-12: Integral Visualizer
  root.NOVA_SIMS['mat-12-integral'] = (ctx) => {
    const sk = K();
    const FNS = {
      para: { name: '4 − x²', f: x => 4 - x * x, F: x => 4 * x - (x * x * x) / 3 },
      quad: { name: '0.25 x²', f: x => 0.25 * x * x, F: x => (x * x * x) / 12 },
      sin: { name: 'sin(x) + 1', f: x => Math.sin(x) + 1, F: x => -Math.cos(x) + x }
    };
    const state = { fn: 'para', a: -2, b: 2, n: 6, rule: 'mid', prog: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function compute() {
      const cur = FNS[state.fn], a = Math.min(state.a, state.b - 0.5), b = Math.max(state.a + 0.5, state.b);
      const dx = (b - a) / state.n;
      let sum = 0; const rects = [];
      for (let i = 0; i < state.n; i++) {
        const xL = a + i * dx, xR = xL + dx;
        let h;
        if (state.rule === 'left') h = cur.f(xL);
        else if (state.rule === 'right') h = cur.f(xR);
        else if (state.rule === 'mid') h = cur.f(0.5 * (xL + xR));
        else h = 0.5 * (cur.f(xL) + cur.f(xR));
        sum += h * dx;
        rects.push({ xL, xR, hL: cur.f(xL), hR: cur.f(xR), h });
      }
      const exact = cur.F(b) - cur.F(a);
      return { sum, exact, err: Math.abs(sum - exact), rects, a, b };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const cur = FNS[state.fn], res = compute();
      const g = sk.drawGrid(c, w, h, -3.5, 4.5, -1.5, 5.5);
      const visibleCount = Math.round(res.rects.length * state.prog);
      res.rects.slice(0, visibleCount).forEach(r => {
        c.fillStyle = 'rgba(255, 138, 36, 0.28)'; c.strokeStyle = '#FF8A24'; c.lineWidth = 1.4;
        if (state.rule === 'trap') {
          c.beginPath(); c.moveTo(g.toX(r.xL), g.toY(0)); c.lineTo(g.toX(r.xL), g.toY(r.hL));
          c.lineTo(g.toX(r.xR), g.toY(r.hR)); c.lineTo(g.toX(r.xR), g.toY(0)); c.closePath(); c.fill(); c.stroke();
        } else {
          const y0 = g.toY(0), yh = g.toY(r.h);
          c.fillRect(g.toX(r.xL), Math.min(y0, yh), g.toX(r.xR) - g.toX(r.xL), Math.abs(y0 - yh));
          c.strokeRect(g.toX(r.xL), Math.min(y0, yh), g.toX(r.xR) - g.toX(r.xL), Math.abs(y0 - yh));
        }
      });
      if (state.prog > 0.005) {
        const xMaxCur = -3.5 + 8.0 * state.prog;
        c.save();
        const lg = c.createLinearGradient(g.toX(-3.5), 0, g.toX(xMaxCur), 0);
        lg.addColorStop(0, '#00E5FF'); lg.addColorStop(1, '#39FF88');
        c.strokeStyle = lg; c.shadowColor = '#00E5FF'; c.shadowBlur = 10; c.lineWidth = 2.8; c.beginPath();
        for (let x = -3.5; x <= xMaxCur; x += 0.05) x === -3.5 ? c.moveTo(g.toX(x), g.toY(cur.f(x))) : c.lineTo(g.toX(x), g.toY(cur.f(x)));
        c.stroke();
        c.restore();
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'fn', label: 'Integrand f(x)', options: Object.entries(FNS).map(([k, v]) => ({ value: k, label: v.name })), default: 'para' },
      { type: 'select', key: 'rule', label: 'Riemann Rule', options: [{ value: 'left', label: 'Left Sum' }, { value: 'right', label: 'Right Sum' }, { value: 'mid', label: 'Midpoint Rule' }, { value: 'trap', label: 'Trapezoidal Rule' }], default: 'mid' },
      { type: 'range', key: 'n', label: 'Partitions n', min: 2, max: 60, step: 1, unit: '', default: 6 },
      { type: 'range', key: 'a', label: 'Lower Bound a', min: -3, max: 2, step: 0.5, unit: '', default: -2 },
      { type: 'range', key: 'b', label: 'Upper Bound b', min: -1, max: 4, step: 0.5, unit: '', default: 2 }
    ], state, () => render());

    render();
    ctx.setBadge('2D Neon Riemann Integral');
    return {
      tick(dt) {
        if (state.prog < 1) state.prog = Math.min(1, state.prog + dt * 0.5);
        if (state.prog >= 1) ctx.onRunState?.(false);
        render();
      },
      step() { state.prog = Math.min(1, state.prog + 0.12); render(); },
      seek(frac) { state.prog = Math.max(0, Math.min(1, frac)); render(); },
      render,
      reset() { state.n = 6; state.rule = 'mid'; state.prog = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const res = compute();
        const errPct = res.exact !== 0 ? (res.err / Math.abs(res.exact)) * 100 : 0;
        return {
          inputs: { fn: state.fn, a: state.a, b: state.b, n: state.n, rule: state.rule },
          finished: state.prog >= 1,
          timeline: { progress: state.prog, label: `${Math.round(state.prog * 100)}% integrated` },
          metrics: [
            { label: 'Riemann Approx', value: res.sum.toFixed(4) },
            { label: 'Exact ∫f(x)dx', value: res.exact.toFixed(4) },
            { label: 'Abs Error', value: res.err.toFixed(4) },
            { label: 'Rel Error %', value: `${errPct.toFixed(2)}%` }
          ],
          challengePassed: state.fn === 'para' && state.a === -2 && state.b === 2 && state.rule === 'mid' && errPct < 1.0
        };
      },
      destroy() {}
    };
  };

  // MAT-13: Differential Equations (Slope Field)
  root.NOVA_SIMS['mat-13-diffeq'] = (ctx) => {
    const sk = K();
    const ODES = {
      logistic: { name: 'Logistic: r·y(1 − y/4)', f: (x, y, r) => r * y * (1 - y / 4) },
      cooling: { name: 'Cooling: −r(y − 1)', f: (x, y, r) => -r * (y - 1) },
      spiral: { name: 'Oscillating: cos(x) − 0.2y', f: (x, y, r) => r * Math.cos(x) - 0.2 * y }
    };
    const state = { ode: 'logistic', r: 1.2, y0: 0.5, prog: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function traceCurve(yStart) {
      const fn = ODES[state.ode].f;
      const pts = []; let y = yStart; const dx = 0.08;
      for (let x = 0; x <= 8; x += dx) {
        pts.push({ x, y });
        const k1 = fn(x, y, state.r);
        const k2 = fn(x + dx * 0.5, y + dx * 0.5 * k1, state.r);
        y += k2 * dx;
        if (Math.abs(y) > 20) break;
      }
      return pts;
    }

    main.canvas.addEventListener('pointerdown', (e) => {
      const rect = main.canvas.getBoundingClientRect();
      const my = e.clientY - rect.top;
      const yVal = 6 - ((my - 22) / (main.h - 58)) * 6.5;
      state.y0 = Math.max(-0.2, Math.min(5.8, Math.round(yVal * 10) / 10));
      render(); ctx.notifyChange();
    });

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, 0, 8, -0.5, 6);
      const fn = ODES[state.ode].f;
      c.strokeStyle = 'rgba(0, 229, 255, 0.34)'; c.lineWidth = 1.4;
      for (let x = 0.3; x < 7.8; x += 0.5) {
        for (let y = 0; y <= 5.5; y += 0.5) {
          const sl = fn(x, y, state.r);
          const ang = Math.atan(sl * 0.8);
          const px = g.toX(x), py = g.toY(y);
          c.beginPath(); c.moveTo(px - 8 * Math.cos(ang), py + 8 * Math.sin(ang));
          c.lineTo(px + 8 * Math.cos(ang), py - 8 * Math.sin(ang)); c.stroke();
        }
      }
      const pts = traceCurve(state.y0);
      const count = Math.max(1, Math.floor(pts.length * state.prog));
      if (state.prog > 0.01 && count > 1) {
        c.save();
        const lg = c.createLinearGradient(g.toX(0), 0, g.toX(8), 0);
        lg.addColorStop(0, '#FF8A24'); lg.addColorStop(1, '#FF1744');
        c.strokeStyle = lg; c.shadowColor = '#FF315A'; c.shadowBlur = 12; c.lineWidth = 3; c.beginPath();
        pts.slice(0, count).forEach((p, i) => i === 0 ? c.moveTo(g.toX(p.x), g.toY(p.y)) : c.lineTo(g.toX(p.x), g.toY(p.y)));
        c.stroke();
        c.restore();
      }
      const tip = pts[Math.min(pts.length - 1, Math.max(0, count - 1))] || { x: 0, y: state.y0 };
      c.fillStyle = '#39FF88'; c.beginPath(); c.arc(g.toX(tip.x), g.toY(tip.y), 6, 0, Math.PI * 2); c.fill();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'ode', label: 'Differential Eq', options: Object.entries(ODES).map(([k, v]) => ({ value: k, label: v.name })), default: 'logistic' },
      { type: 'range', key: 'r', label: 'Rate Parameter r', min: 0.2, max: 2.0, step: 0.1, unit: '', default: 1.2 },
      { type: 'range', key: 'y0', label: 'Initial y(0)', min: 0.1, max: 5.5, step: 0.1, unit: '', default: 0.5 }
    ], state, () => render());

    render();
    ctx.setBadge('2D Neon Slope Field');
    return {
      tick(dt) {
        if (state.prog < 1) state.prog = Math.min(1, state.prog + dt * 0.5);
        if (state.prog >= 1) ctx.onRunState?.(false);
        render();
      },
      step() { state.prog = Math.min(1, state.prog + 0.12); render(); },
      seek(frac) { state.prog = Math.max(0, Math.min(1, frac)); render(); },
      render,
      reset() { state.y0 = 0.5; state.prog = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const pts = traceCurve(state.y0);
        const yEnd = pts[pts.length - 1]?.y ?? state.y0;
        const maxSlope = state.ode === 'logistic' ? state.r * 4 * 0.25 : Math.abs(ODES[state.ode].f(0, state.y0, state.r));
        return {
          inputs: { ode: state.ode, r: state.r, y0: state.y0 },
          finished: state.prog >= 1,
          timeline: { progress: state.prog, label: `${Math.round(state.prog * 100)}% integrated` },
          metrics: [
            { label: 'Initial y(0)', value: state.y0.toFixed(2) },
            { label: 'End y(8)', value: yEnd.toFixed(3) },
            { label: 'Peak Inflection Slope', value: maxSlope.toFixed(2) },
            { label: 'Attractor Eq', value: state.ode === 'logistic' ? 'K = 4.0 (Stable)' : (state.ode === 'cooling' ? 'y = 1.0' : 'Periodic') }
          ],
          challengePassed: state.ode === 'logistic' && Math.abs(state.y0 - 0.5) <= 0.15 && yEnd >= 3.7
        };
      },
      destroy() {}
    };
  };

  // MAT-14: Probability Simulator (Monte Carlo π / Dice / Coin LLN)
  root.NOVA_SIMS['mat-14-probability'] = (ctx) => {
    const sk = K();
    const state = { exp: 'pi', batch: 50, total: 0, inside: 0, darts: [], diceCounts: new Array(13).fill(0), coinHist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);

    function reset() { state.total = 0; state.inside = 0; state.darts = []; state.diceCounts.fill(0); state.coinHist = []; }
    function runBatch(n) {
      for (let i = 0; i < n; i++) {
        state.total++;
        if (state.exp === 'pi') {
          const x = Math.random(), y = Math.random(), hit = x * x + y * y <= 1;
          if (hit) state.inside++;
          if (state.darts.length < 1500) state.darts.push({ x, y, hit });
        } else if (state.exp === 'dice') {
          const s = Math.ceil(Math.random() * 6) + Math.ceil(Math.random() * 6);
          state.diceCounts[s]++;
        } else {
          if (Math.random() < 0.5) state.inside++;
          if (state.total % Math.max(1, Math.floor(state.total / 150)) === 0) state.coinHist.push({ x: state.total, y: state.inside / state.total });
        }
      }
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      if (state.exp === 'pi') {
        const s = Math.min(w - 100, h - 70), ox = (w - s) * 0.5, oy = 35;
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(ox, oy, s, s);
        c.beginPath(); c.arc(ox, oy + s, s, -Math.PI / 2, 0); c.stroke();
        state.darts.forEach(d => {
          c.fillStyle = d.hit ? '#1b6e42' : '#f0491f';
          c.fillRect(ox + d.x * s - 1.5, oy + (1 - d.y) * s - 1.5, 3, 3);
        });
      } else if (state.exp === 'dice') {
        const maxC = Math.max(1, ...state.diceCounts);
        for (let s = 2; s <= 12; s++) {
          const bx = 45 + (s - 2) * ((w - 90) / 11), bw = (w - 130) / 11;
          const bh = (state.diceCounts[s] / maxC) * (h - 90);
          c.fillStyle = s === 7 ? '#f26b1d' : '#1d4fd6';
          c.fillRect(bx, h - 45 - bh, bw, bh);
          c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'center';
          c.fillText(String(s), bx + bw / 2, h - 24);
        }
      } else {
        sk.drawLineSeries(c, w, h, [{ label: 'Heads Ratio', color: '#1d4fd6', points: state.coinHist }], { xMin: 0, xMax: Math.max(20, state.total), yMin: 0, yMax: 1, title: 'Coin Flip Law of Large Numbers (→ 0.50)' });
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'exp', label: 'Experiment', options: [{ value: 'pi', label: 'Monte Carlo π Darts' }, { value: 'dice', label: '2-Dice Sum Histogram' }, { value: 'coin', label: 'Coin LLN Convergence' }], default: 'pi' },
      { type: 'range', key: 'batch', label: 'Trials / Tick', min: 10, max: 200, step: 10, unit: '', default: 50 },
      { type: 'button', label: 'Throw +500 Trials', onClick: () => runBatch(500) }
    ], state, (k) => { if (k === 'exp') reset(); render(); });

    runBatch(300);
    render();
    ctx.setBadge('Monte Carlo Probabilities');
    return {
      tick(dt) { if (state.total < 5000) { runBatch(Math.max(5, Math.round(state.batch * dt * 2))); render(); } },
      step() { runBatch(state.batch); render(); },
      render,
      reset() { reset(); runBatch(100); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const piEst = state.exp === 'pi' && state.total > 0 ? (4 * state.inside) / state.total : Math.PI;
        return {
          inputs: { exp: state.exp, total: state.total },
          metrics: [
            { label: 'Total Trials N', value: String(state.total) },
            { label: state.exp === 'pi' ? 'Estimated π' : 'Empirical Rate', value: state.exp === 'pi' ? piEst.toFixed(4) : `${((state.inside / (state.total || 1)) * 100).toFixed(1)}%` },
            { label: 'Error vs Exact', value: state.exp === 'pi' ? `${Math.abs(piEst - Math.PI).toFixed(4)}` : 'O(1/√N)' },
            { label: 'Theoretical Target', value: state.exp === 'pi' ? '3.1416' : (state.exp === 'dice' ? 'Peak at 7 (16.7%)' : '0.5000') }
          ],
          challengePassed: state.exp === 'pi' && state.total >= 1000 && Math.abs(piEst - Math.PI) < 0.035
        };
      },
      destroy() {}
    };
  };

  // MAT-15: Statistics & Distributions (Normal + CLT)
  root.NOVA_SIMS['mat-15-stats'] = (ctx) => {
    const sk = K();
    const state = { mode: 'clt', mu: 0, sigma: 1, n: 16, means: [] };
    const main = sk.setupCanvas(ctx.stageWrap);

    function sampleMeans(batch) {
      for (let i = 0; i < batch; i++) {
        let sum = 0;
        for (let k = 0; k < state.n; k++) sum += Math.random(); // Uniform[0,1]
        state.means.push(sum / state.n);
      }
      if (state.means.length > 2000) state.means = state.means.slice(-2000);
    }

    function render() {
      const { ctx: c, w, h } = main;
      if (state.mode === 'normal') {
        const pts = [];
        for (let x = -4; x <= 4; x += 0.08) {
          const z = (x - state.mu) / state.sigma;
          pts.push({ x, y: Math.exp(-0.5 * z * z) / (state.sigma * Math.sqrt(2 * Math.PI)) });
        }
        sk.drawLineSeries(c, w, h, [{ label: 'PDF f(x)', color: '#1f4a3a', points: pts }], { xMin: -4, xMax: 4, yMin: 0, yMax: 0.9, title: `Gaussian N(μ=${state.mu}, σ=${state.sigma}) — 68–95–99.7 Rule` });
      } else {
        const bins = new Array(24).fill(0);
        state.means.forEach(m => { const bi = Math.min(23, Math.max(0, Math.floor(m * 24))); bins[bi]++; });
        const maxB = Math.max(1, ...bins);
        c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
        const bw = (w - 80) / 24;
        bins.forEach((cnt, i) => {
          const bh = (cnt / maxB) * (h - 90);
          c.fillStyle = '#1d4fd6';
          c.fillRect(40 + i * bw + 1, h - 42 - bh, bw - 2, bh);
        });
        c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'center';
        c.fillText(`CLT Distribution of Sample Means from Uniform[0,1] (n=${state.n}, N_batches=${state.means.length})`, w * 0.5, 28);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mode', label: 'Lab Mode', options: [{ value: 'clt', label: 'CLT Sampling (Uniform → Bell)' }, { value: 'normal', label: 'Normal PDF N(μ, σ)' }], default: 'clt' },
      { type: 'range', key: 'n', label: 'CLT Sample Size n', min: 1, max: 36, step: 1, unit: '', default: 16 },
      { type: 'range', key: 'mu', label: 'Normal Mean μ', min: -2, max: 2, step: 0.25, unit: '', default: 0 },
      { type: 'range', key: 'sigma', label: 'Normal Std σ', min: 0.5, max: 2.5, step: 0.1, unit: '', default: 1 },
      { type: 'button', label: 'Draw +200 Sample Means', onClick: () => sampleMeans(200) }
    ], state, (k) => { if (k === 'n') state.means = []; render(); });

    sampleMeans(200);
    render();
    ctx.setBadge('Normal & CLT Sampling');
    return {
      tick(dt) { if (state.mode === 'clt' && state.means.length < 800 && Math.random() < dt * 8) { sampleMeans(40); render(); } },
      step() { sampleMeans(100); render(); },
      render,
      reset() { state.means = []; sampleMeans(100); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const se = 0.2887 / Math.sqrt(state.n);
        return {
          inputs: { mode: state.mode, n: state.n, mu: state.mu, sigma: state.sigma },
          metrics: [
            { label: 'Sample Batches', value: String(state.means.length) },
            { label: 'Theoretical SE (σ/√n)', value: se.toFixed(4) },
            { label: 'Mean Center', value: state.mode === 'clt' ? '0.500' : state.mu.toFixed(2) },
            { label: 'Shape', value: state.n >= 12 ? 'Gaussian Bell ✓' : 'Flattish' }
          ],
          challengePassed: state.mode === 'clt' && state.n >= 16 && state.means.length >= 300
        };
      },
      destroy() {}
    };
  };

  // MAT-16: Complex Numbers and Argand Plane
  root.NOVA_SIMS['mat-16-complex'] = (ctx) => {
    const sk = K();
    const state = { op: 'pow', a1: 0.71, b1: 0.71, a2: 0, b2: 1, n: 8, currentN: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -3, 3, -3, 3);
      const ox = g.toX(0), oy = g.toY(0);
      c.strokeStyle = 'rgba(20,20,20,0.16)';
      c.beginPath(); c.arc(ox, oy, Math.abs(g.toX(1) - ox), 0, Math.PI * 2); c.stroke();

      sk.drawArrow(c, ox, oy, g.toX(state.a1), g.toY(state.b1), '#1d4fd6', 2.8);
      if (state.op === 'mul') {
        sk.drawArrow(c, ox, oy, g.toX(state.a2), g.toY(state.b2), '#f26b1d', 2.5);
        const rx = state.a1 * state.a2 - state.b1 * state.b2, ry = state.a1 * state.b2 + state.b1 * state.a2;
        const mulProgress = Math.min(1, state.currentN / Math.max(1, state.n));
        sk.drawArrow(c, ox, oy, g.toX(rx * mulProgress), g.toY(ry * mulProgress), '#ec3d8c', 3);
        c.fillStyle = '#F5ECF0'; c.font = '12px Inter'; c.textAlign = 'left';
        c.fillText(`Product vector · ${Math.round(mulProgress * 100)}%`, 18, 24);
      } else {
        let zx = 1, zy = 0;
        const shownN = Math.min(state.n, Math.floor(state.currentN));
        for (let k = 1; k <= shownN; k++) {
          const nx = zx * state.a1 - zy * state.b1, ny = zx * state.b1 + zy * state.a1;
          zx = nx; zy = ny;
          c.fillStyle = '#1b6e42';
          c.beginPath(); c.arc(g.toX(zx), g.toY(zy), 4.5, 0, Math.PI * 2); c.fill();
        }
        const r = Math.hypot(state.a1, state.b1), theta = Math.atan2(state.b1, state.a1);
        const zrx = Math.pow(r, state.currentN) * Math.cos(theta * state.currentN);
        const zry = Math.pow(r, state.currentN) * Math.sin(theta * state.currentN);
        c.save(); c.fillStyle = '#FF3DAB'; c.shadowColor = '#FF3DAB'; c.shadowBlur = 14;
        c.beginPath(); c.arc(g.toX(zrx), g.toY(zry), 7, 0, Math.PI * 2); c.fill(); c.restore();
        c.fillStyle = '#F5ECF0'; c.font = '12px Inter'; c.textAlign = 'left';
        c.fillText(`Power sequence · z^${state.currentN.toFixed(1)} of z^${state.n}`, 18, 24);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'op', label: 'Operation', options: [{ value: 'pow', label: 'De Moivre Power (z₁^n)' }, { value: 'mul', label: 'Complex Multiply (z₁ · z₂)' }], default: 'pow' },
      { type: 'range', key: 'a1', label: 'Re(z₁)', min: -2, max: 2, step: 0.01, unit: '', default: 0.71 },
      { type: 'range', key: 'b1', label: 'Im(z₁)', min: -2, max: 2, step: 0.01, unit: '', default: 0.71 },
      { type: 'range', key: 'n', label: 'Power n', min: 1, max: 12, step: 1, unit: '', default: 8 }
    ], state, () => render());

    render();
    ctx.setBadge('Argand & Euler Polar');
    return {
      tick(dt = 0) { state.currentN = Math.min(state.n, state.currentN + Math.max(0, dt) * 1.5); render(); if (state.currentN >= state.n) ctx.onRunState?.(false); },
      step() { state.currentN = Math.min(state.n, state.currentN + 1); render(); }, render,
      reset() { state.a1 = 0.71; state.b1 = 0.71; state.n = 8; state.currentN = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const r = Math.hypot(state.a1, state.b1);
        const theta = Math.atan2(state.b1, state.a1) * 180 / Math.PI;
        const rn = Math.pow(r, state.n), tn = (theta * state.n) % 360;
        return {
          inputs: { op: state.op, a1: state.a1, b1: state.b1, n: state.n },
          timeline: { progress: state.n ? state.currentN / state.n : 0, label: `z^${state.currentN.toFixed(1)} / z^${state.n}` },
          finished: state.currentN >= state.n,
          metrics: [
            { label: 'Modulus |z₁|', value: r.toFixed(3) },
            { label: 'Argument θ', value: `${theta.toFixed(1)}°` },
            { label: 'z₁^n Polar', value: `${rn.toFixed(2)} ∠ ${tn.toFixed(1)}°` },
            { label: 'z₁^n Rect', value: `${(rn * Math.cos(tn * Math.PI / 180)).toFixed(2)} + ${(rn * Math.sin(tn * Math.PI / 180)).toFixed(2)}i` }
          ],
          challengePassed: state.op === 'pow' && state.n === 8 && Math.abs(r - 1.0) <= 0.05 && Math.abs(theta - 45) <= 4
        };
      },
      destroy() {}
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
