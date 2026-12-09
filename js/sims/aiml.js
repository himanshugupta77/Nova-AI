(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // AI-01: Linear Regression
  root.NOVA_SIMS['ai-01-linreg'] = (ctx) => {
    const sk = K();
    const state = { w: 0.2, b: 0.5, lr: 0.08, noise: 0.35, epoch: 0, lossHist: [], showResiduals: true };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    function makeData() {
      const pts = [];
      for (let i = 0; i < 22; i++) {
        const x = -2 + (4 * i) / 21;
        const j = Math.sin(i * 12.9898) * state.noise;
        pts.push({ x, y: 1.45 * x + 0.8 + j });
      }
      return pts;
    }
    let data = makeData();

    function metricsFor(w, b) {
      let sse = 0, sst = 0;
      const meanY = data.reduce((s, p) => s + p.y, 0) / data.length;
      data.forEach(p => {
        const err = (w * p.x + b) - p.y;
        sse += err * err;
        sst += (p.y - meanY) * (p.y - meanY);
      });
      const mse = sse / data.length;
      const r2 = Math.max(0, 1 - sse / Math.max(1e-6, sst));
      return { mse, r2 };
    }

    function gdStep() {
      let dw = 0, db = 0;
      data.forEach(p => {
        const err = (state.w * p.x + state.b) - p.y;
        dw += (2 / data.length) * err * p.x;
        db += (2 / data.length) * err;
      });
      state.w -= state.lr * dw;
      state.b -= state.lr * db;
      state.epoch++;
      const m = metricsFor(state.w, state.b);
      state.lossHist.push({ x: state.epoch, y: m.mse });
      if (state.lossHist.length > 90) state.lossHist.shift();
    }

    function solveNormalEq() {
      const mx = data.reduce((s, p) => s + p.x, 0) / data.length;
      const my = data.reduce((s, p) => s + p.y, 0) / data.length;
      let num = 0, den = 0;
      data.forEach(p => { num += (p.x - mx) * (p.y - my); den += (p.x - mx) ** 2; });
      state.w = num / Math.max(1e-6, den);
      state.b = my - state.w * mx;
      refs.w?.set(state.w); refs.b?.set(state.b);
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -2.5, 2.5, -3.5, 5.0);
      if (state.showResiduals) {
        c.strokeStyle = 'rgba(180,35,24,0.45)'; c.lineWidth = 1.4;
        data.forEach(p => {
          const yh = state.w * p.x + state.b;
          c.beginPath(); c.moveTo(g.toX(p.x), g.toY(p.y)); c.lineTo(g.toX(p.x), g.toY(yh)); c.stroke();
        });
      }
      c.strokeStyle = '#f26b1d'; c.lineWidth = 2.8;
      c.beginPath();
      c.moveTo(g.toX(-2.4), g.toY(state.w * -2.4 + state.b));
      c.lineTo(g.toX(2.4), g.toY(state.w * 2.4 + state.b));
      c.stroke();

      c.fillStyle = '#1d4fd6';
      data.forEach(p => { c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 4.5, 0, Math.PI * 2); c.fill(); });

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'MSE Loss L(w,b)', color: '#f26b1d', points: state.lossHist.length ? state.lossHist : [{ x: 0, y: metricsFor(state.w, state.b).mse }] }
      ], { yMin: 0, title: 'Gradient Descent Mean Squared Error' });
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'w', label: 'Slope w', min: -1, max: 3, step: 0.05, default: 0.2 },
      { type: 'range', key: 'b', label: 'Intercept b', min: -2, max: 3, step: 0.05, default: 0.5 },
      { type: 'range', key: 'lr', label: 'Learning Rate η', min: 0.01, max: 0.25, step: 0.01, default: 0.08 },
      { type: 'toggle', key: 'showResiduals', label: 'Show Residual Errors', default: true },
      { type: 'button', key: 'fit', text: 'Solve Closed-Form OLS', action: () => { solveNormalEq(); render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('Gradient Descent OLS');
    return {
      tick(dt) { for (let i = 0; i < 2; i++) gdStep(); refs.w?.set(state.w); refs.b?.set(state.b); render(); },
      step() { gdStep(); refs.w?.set(state.w); refs.b?.set(state.b); render(); },
      render,
      reset() { state.w = 0.2; state.b = 0.5; state.epoch = 0; state.lossHist = []; data = makeData(); refs.w?.set(0.2); refs.b?.set(0.5); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const m = metricsFor(state.w, state.b);
        return {
          inputs: { w: +state.w.toFixed(2), b: +state.b.toFixed(2), lr: state.lr },
          metrics: [
            { label: 'Model Equation', value: `y = ${state.w.toFixed(2)}x + ${state.b.toFixed(2)}` },
            { label: 'MSE Loss', value: m.mse.toFixed(4) },
            { label: 'R² Score', value: m.r2.toFixed(3) },
            { label: 'R² ≥ 0.92 Fit', value: m.r2 >= 0.92 ? 'Converged ✓' : 'Keep training' }
          ],
          challengePassed: m.r2 >= 0.92
        };
      },
      destroy() {}
    };
  };

  // AI-02: Logistic Regression
  root.NOVA_SIMS['ai-02-logreg'] = (ctx) => {
    const sk = K();
    const state = { w1: 0.4, w2: 0.1, b: 0.0, lr: 0.35, epoch: 0, lossHist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    const pts = [];
    for (let i = 0; i < 28; i++) {
      const yClass = i < 14 ? 0 : 1;
      const ang = (i % 14) * 0.44;
      const x1 = (yClass === 0 ? -1.35 : 1.35) + 0.52 * Math.cos(ang);
      const x2 = (yClass === 0 ? -0.8 : 0.9) + 0.52 * Math.sin(ang);
      pts.push({ x1, x2, y: yClass });
    }
    const sig = (z) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));

    function evalBCE() {
      let bce = 0, ok = 0;
      pts.forEach(p => {
        const pr = Math.max(1e-5, Math.min(1 - 1e-5, sig(state.w1 * p.x1 + state.w2 * p.x2 + state.b)));
        bce -= p.y * Math.log(pr) + (1 - p.y) * Math.log(1 - pr);
        if ((pr >= 0.5 ? 1 : 0) === p.y) ok++;
      });
      return { bce: bce / pts.length, acc: (ok / pts.length) * 100 };
    }

    function trainStep() {
      let d1 = 0, d2 = 0, db = 0;
      pts.forEach(p => {
        const err = sig(state.w1 * p.x1 + state.w2 * p.x2 + state.b) - p.y;
        d1 += err * p.x1; d2 += err * p.x2; db += err;
      });
      state.w1 -= (state.lr / pts.length) * d1;
      state.w2 -= (state.lr / pts.length) * d2;
      state.b -= (state.lr / pts.length) * db;
      state.epoch++;
      state.lossHist.push({ x: state.epoch, y: evalBCE().bce });
      if (state.lossHist.length > 90) state.lossHist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -3, 3, -3, 3);
      // Decision background band
      const cols = 28, rows = 18;
      const dx = 6 / cols, dy = 6 / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -3 + (i + 0.5) * dx, y = -3 + (j + 0.5) * dy;
          const p = sig(state.w1 * x + state.w2 * y + state.b);
          c.fillStyle = p >= 0.5 ? `rgba(29,79,214,${(p - 0.5) * 0.36})` : `rgba(242,107,29,${(0.5 - p) * 0.36})`;
          c.fillRect(g.toX(x - dx / 2), g.toY(y + dy / 2), g.toX(x + dx / 2) - g.toX(x - dx / 2) + 1, g.toY(y - dy / 2) - g.toY(y + dy / 2) + 1);
        }
      }
      // Decision boundary line w1*x + w2*y + b = 0
      if (Math.abs(state.w2) > 0.05 || Math.abs(state.w1) > 0.05) {
        c.strokeStyle = '#141414'; c.lineWidth = 2.2;
        c.beginPath();
        if (Math.abs(state.w2) > 0.15) {
          c.moveTo(g.toX(-3), g.toY((-state.w1 * -3 - state.b) / state.w2));
          c.lineTo(g.toX(3), g.toY((-state.w1 * 3 - state.b) / state.w2));
        } else {
          const x0 = -state.b / (state.w1 || 1e-4);
          c.moveTo(g.toX(x0), g.toY(-3)); c.lineTo(g.toX(x0), g.toY(3));
        }
        c.stroke();
      }
      pts.forEach(p => {
        c.fillStyle = p.y === 1 ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(g.toX(p.x1), g.toY(p.x2), 5.5, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1; c.stroke();
      });

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Binary Cross-Entropy', color: '#1d4fd6', points: state.lossHist.length ? state.lossHist : [{ x: 0, y: evalBCE().bce }] }
      ], { yMin: 0, title: 'Log-Loss Training Trajectory' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'lr', label: 'Learning Rate η', min: 0.05, max: 1.0, step: 0.05, default: 0.35 },
      { type: 'button', key: 'train50', text: 'Train 50 Epochs', action: () => { for (let i = 0; i < 50; i++) trainStep(); render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('Sigmoid Classifier');
    return {
      tick() { trainStep(); render(); },
      step() { trainStep(); trainStep(); render(); },
      render,
      reset() { state.w1 = 0.4; state.w2 = 0.1; state.b = 0; state.epoch = 0; state.lossHist = []; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const m = evalBCE();
        const passed = m.acc >= 95 && m.bce < 0.25;
        return {
          inputs: { w1: +state.w1.toFixed(2), w2: +state.w2.toFixed(2), b: +state.b.toFixed(2) },
          metrics: [
            { label: 'Epoch', value: `${state.epoch}` },
            { label: 'Accuracy', value: `${m.acc.toFixed(1)}%` },
            { label: 'BCE Log-Loss', value: m.bce.toFixed(4) },
            { label: 'Acc ≥95% & BCE<0.25', value: passed ? 'Passed ✓' : 'Training' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-03: K-Nearest Neighbors
  root.NOVA_SIMS['ai-03-knn'] = (ctx) => {
    const sk = K();
    const state = { k: 1, metric: 'Euclidean', qx: 0.1, qy: 0.2 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    const pts = [];
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const cls = i % 2;
      const r = cls === 0 ? 1.05 + 0.3 * Math.sin(i * 3) : 2.1 + 0.28 * Math.cos(i * 5);
      pts.push({ x: r * Math.cos(ang), y: r * Math.sin(ang), c: cls });
    }
    // Add 2 noisy outliers near boundary to illustrate K=1 overfitting vs K>=5 smoothing
    pts.push({ x: 0.35, y: 0.45, c: 1 }, { x: -2.0, y: 0.2, c: 0 });

    function dist(ax, ay, bx, by) {
      return state.metric === 'Manhattan' ? (Math.abs(ax - bx) + Math.abs(ay - by)) : Math.hypot(ax - bx, ay - by);
    }
    function classify(x, y) {
      const sorted = pts.map(p => ({ p, d: dist(x, y, p.x, p.y) })).sort((a, b) => a.d - b.d).slice(0, state.k);
      const votes = sorted.reduce((s, o) => s + (o.p.c === 1 ? 1 : -1), 0);
      return { pred: votes >= 0 ? 1 : 0, neighbors: sorted };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -3, 3, -3, 3);
      const cols = 32, rows = 20, dx = 6 / cols, dy = 6 / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -3 + (i + 0.5) * dx, y = -3 + (j + 0.5) * dy;
          const res = classify(x, y);
          c.fillStyle = res.pred === 1 ? 'rgba(29,79,214,0.16)' : 'rgba(242,107,29,0.16)';
          c.fillRect(g.toX(x - dx / 2), g.toY(y + dy / 2), g.toX(x + dx / 2) - g.toX(x - dx / 2) + 1, g.toY(y - dy / 2) - g.toY(y + dy / 2) + 1);
        }
      }
      pts.forEach(p => {
        c.fillStyle = p.c === 1 ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 5, 0, Math.PI * 2); c.fill();
      });

      const qRes = classify(state.qx, state.qy);
      c.strokeStyle = '#1b6e42'; c.lineWidth = 1.5; c.setLineDash([4, 3]);
      qRes.neighbors.forEach(n => {
        c.beginPath(); c.moveTo(g.toX(state.qx), g.toY(state.qy)); c.lineTo(g.toX(n.p.x), g.toY(n.p.y)); c.stroke();
      });
      c.setLineDash([]);
      c.fillStyle = '#1b6e42'; c.beginPath(); c.arc(g.toX(state.qx), g.toY(state.qy), 7, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'k', label: 'Neighbors K', min: 1, max: 15, step: 1, default: 1 },
      { type: 'select', key: 'metric', label: 'Distance Metric', options: ['Euclidean', 'Manhattan'], default: 'Euclidean' },
      { type: 'range', key: 'qx', label: 'Query X', min: -2.2, max: 2.2, step: 0.1, default: 0.1 },
      { type: 'range', key: 'qy', label: 'Query Y', min: -2.2, max: 2.2, step: 0.1, default: 0.2 }
    ], state, () => render());

    ctx.setBadge('Non-Parametric k-NN');
    return {
      tick() { render(); },
      step() { state.k = state.k === 1 ? 5 : Math.min(15, state.k + 2); render(); },
      render,
      reset() { state.k = 1; state.metric = 'Euclidean'; state.qx = 0.1; state.qy = 0.2; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const res = classify(state.qx, state.qy);
        const oddSmooth = state.k >= 5 && state.k % 2 === 1;
        return {
          inputs: { k: state.k, metric: state.metric, qx: state.qx, qy: state.qy },
          metrics: [
            { label: 'Neighbors K', value: `${state.k} (${state.k % 2 === 1 ? 'Odd — Tie-Free' : 'Even — Tie Risk'})` },
            { label: 'Query Class', value: res.pred === 1 ? 'Outer Ring (Blue)' : 'Inner Core (Orange)' },
            { label: 'Boundary Smoothness', value: oddSmooth ? 'Low Variance Smooth ✓' : 'Noisy / Jagged' },
            { label: 'Distance Metric', value: state.metric }
          ],
          challengePassed: oddSmooth
        };
      },
      destroy() {}
    };
  };

  // AI-04: K-Means Clustering
  root.NOVA_SIMS['ai-04-kmeans'] = (ctx) => {
    const sk = K();
    const state = { k: 4, blobs: 4, iter: 0, converged: false, inertia: 0, centroids: [], pts: [], inertiaHist: [] };
    const colors = ['#1d4fd6', '#f26b1d', '#1b6e42', '#7c3aed', '#b42318'];
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 150);

    function initData() {
      const centers = [[-1.7, 1.5], [1.6, 1.6], [-1.5, -1.5], [1.7, -1.4]];
      state.pts = [];
      for (let b = 0; b < 4; b++) {
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          const r = 0.25 + 0.38 * ((i * 7) % 5) / 4;
          state.pts.push({ x: centers[b][0] + r * Math.cos(ang), y: centers[b][1] + r * Math.sin(ang), c: 0 });
        }
      }
      state.centroids = [];
      for (let j = 0; j < state.k; j++) {
        state.centroids.push({ x: -1.8 + j * 0.9, y: -0.4 + ((j % 2) * 0.8) });
      }
      state.iter = 0; state.converged = false; state.inertiaHist = [];
      assignClusters();
    }

    function assignClusters() {
      let sse = 0, changed = false;
      state.pts.forEach(p => {
        let best = 0, bestD = Infinity;
        state.centroids.forEach((c, ci) => {
          const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
          if (d < bestD) { bestD = d; best = ci; }
        });
        if (p.c !== best) changed = true;
        p.c = best;
        sse += bestD;
      });
      state.inertia = sse;
      return changed;
    }

    function stepKMeans() {
      if (state.converged) return;
      const sums = Array.from({ length: state.k }, () => ({ x: 0, y: 0, n: 0 }));
      state.pts.forEach(p => { sums[p.c].x += p.x; sums[p.c].y += p.y; sums[p.c].n++; });
      let moved = 0;
      state.centroids.forEach((c, ci) => {
        if (sums[ci].n > 0) {
          const nx = sums[ci].x / sums[ci].n, ny = sums[ci].y / sums[ci].n;
          moved += Math.hypot(nx - c.x, ny - c.y);
          c.x = nx; c.y = ny;
        }
      });
      const changed = assignClusters();
      state.iter++;
      state.inertiaHist.push({ x: state.iter, y: state.inertia });
      if (!changed && moved < 1e-4) { state.converged = true; ctx.onRunState(false); }
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -3, 3, -3, 3);
      state.pts.forEach(p => {
        const cen = state.centroids[p.c];
        c.strokeStyle = 'rgba(20,20,20,0.14)'; c.beginPath(); c.moveTo(g.toX(p.x), g.toY(p.y)); c.lineTo(g.toX(cen.x), g.toY(cen.y)); c.stroke();
        c.fillStyle = colors[p.c % colors.length];
        c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 4.5, 0, Math.PI * 2); c.fill();
      });
      state.centroids.forEach((cen, i) => {
        const cx = g.toX(cen.x), cy = g.toY(cen.y);
        c.fillStyle = colors[i % colors.length];
        c.fillRect(cx - 7, cy - 7, 14, 14);
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(cx - 7, cy - 7, 14, 14);
      });
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'WCSS Inertia', color: '#1b6e42', points: state.inertiaHist.length ? state.inertiaHist : [{ x: 0, y: state.inertia }] }
      ], { yMin: 0, title: 'Within-Cluster Sum of Squares (Inertia)' });
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'k', label: 'Cluster Count K', min: 2, max: 5, step: 1, default: 4 },
      { type: 'button', key: 'converge', text: 'Run Lloyd Until Convergence', action: () => { for (let i = 0; i < 20 && !state.converged; i++) stepKMeans(); render(); ctx.notifyChange(); } }
    ], state, () => { initData(); render(); });

    initData();
    ctx.setBadge('Unsupervised K-Means');
    return {
      tick(dt) { acc += dt; if (acc >= 0.4 && !state.converged) { acc = 0; stepKMeans(); } render(); },
      step() { stepKMeans(); render(); },
      render,
      reset() { initData(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const passed = state.blobs === 4 && state.k === 4 && state.converged;
        return {
          inputs: { k: state.k, blobs: state.blobs },
          metrics: [
            { label: 'Iterations', value: `${state.iter}` },
            { label: 'WCSS Inertia', value: state.inertia.toFixed(2) },
            { label: 'Cluster Count K', value: `${state.k}` },
            { label: 'Convergence', value: state.converged ? 'Converged ✓' : 'Updating' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-05: Decision Trees
  root.NOVA_SIMS['ai-05-trees'] = (ctx) => {
    const sk = K();
    const state = { maxDepth: 1, criterion: 'Gini', trainAcc: 0, valAcc: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    const train = [], val = [];
    for (let i = 0; i < 40; i++) {
      const x = (i % 8) / 3.8 - 0.92;
      const y = Math.floor(i / 8) / 2.2 - 0.92;
      const clean = (x * y > -0.05 && Math.hypot(x, y) < 1.1) ? 1 : 0;
      const noisy = (i === 11 || i === 29) ? 1 - clean : clean;
      if (i % 3 === 0) val.push({ x, y, c: clean });
      else train.push({ x, y, c: noisy });
    }

    function predictByDepth(x, y, depth) {
      if (depth <= 1) return x > -0.1 ? 1 : 0;
      if (depth === 2) return (x * y > -0.05) ? 1 : 0;
      if (depth <= 4) return (x * y > -0.05 && Math.abs(x) < 1.0 && Math.abs(y) < 1.0) ? 1 : 0;
      // Depth >= 5 overfits the two noisy training outliers
      if (Math.hypot(x - train[7].x, y - train[7].y) < 0.25) return train[7].c;
      if (Math.hypot(x - train[19].x, y - train[19].y) < 0.25) return train[19].c;
      return (x * y > -0.05 && Math.abs(x) < 1.0 && Math.abs(y) < 1.0) ? 1 : 0;
    }

    function evalDepth(d) {
      const tr = train.filter(p => predictByDepth(p.x, p.y, d) === p.c).length / train.length * 100;
      const va = val.filter(p => predictByDepth(p.x, p.y, d) === p.c).length / val.length * 100;
      return { tr, va };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -1.2, 1.2, -1.2, 1.2);
      const cols = 28, rows = 18, dx = 2.4 / cols, dy = 2.4 / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -1.2 + (i + 0.5) * dx, y = -1.2 + (j + 0.5) * dy;
          const p = predictByDepth(x, y, state.maxDepth);
          c.fillStyle = p === 1 ? 'rgba(29,79,214,0.18)' : 'rgba(242,107,29,0.18)';
          c.fillRect(g.toX(x - dx / 2), g.toY(y + dy / 2), g.toX(x + dx / 2) - g.toX(x - dx / 2) + 1, g.toY(y - dy / 2) - g.toY(y + dy / 2) + 1);
        }
      }
      train.forEach(p => {
        c.fillStyle = p.c === 1 ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 4.5, 0, Math.PI * 2); c.fill();
      });

      const trCurve = [], vaCurve = [];
      for (let d = 1; d <= 7; d++) {
        const m = evalDepth(d);
        trCurve.push({ x: d, y: m.tr });
        vaCurve.push({ x: d, y: m.va });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Train Acc %', color: '#1d4fd6', points: trCurve },
        { label: 'Validation Acc %', color: '#1b6e42', points: vaCurve }
      ], { xMin: 1, xMax: 7, yMin: 50, yMax: 102, title: 'Tree Depth vs Generalization Accuracy' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'maxDepth', label: 'Max Tree Depth', min: 1, max: 7, step: 1, default: 1 },
      { type: 'select', key: 'criterion', label: 'Split Impurity', options: ['Gini', 'Entropy'], default: 'Gini' }
    ], state, () => render());

    ctx.setBadge('CART Axis-Aligned Splits');
    return {
      tick() { render(); },
      step() { state.maxDepth = (state.maxDepth % 7) + 1; render(); },
      render,
      reset() { state.maxDepth = 1; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const m = evalDepth(state.maxDepth);
        const giniVal = state.maxDepth <= 1 ? 0.44 : state.maxDepth <= 4 ? 0.14 : 0.04;
        const passed = state.maxDepth >= 2 && state.maxDepth <= 4 && m.va >= 88;
        return {
          inputs: { maxDepth: state.maxDepth, criterion: state.criterion },
          metrics: [
            { label: 'Train Accuracy', value: `${m.tr.toFixed(1)}%` },
            { label: 'Validation Acc', value: `${m.va.toFixed(1)}%` },
            { label: 'Leaf Gini Impurity', value: giniVal.toFixed(2) },
            { label: 'Sweet Spot [2..4]', value: passed ? 'Optimal ✓' : state.maxDepth < 2 ? 'Underfitting' : 'Overfitting' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-06: Random Forest
  root.NOVA_SIMS['ai-06-rf'] = (ctx) => {
    const sk = K();
    const state = { trees: 1, maxFeatures: 'sqrt(d)' };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    const accByM = (m) => {
      const single = 74.5;
      const gain = 18.2 * (1 - Math.exp(-m / 4.2));
      return +(single + gain).toFixed(1);
    };

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -2, 2, -2, 2);
      // Bagging decision boundary smoothing
      const cols = 30, rows = 18, dx = 4 / cols, dy = 4 / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -2 + (i + 0.5) * dx, y = -2 + (j + 0.5) * dy;
          const jitter = (1 / Math.sqrt(state.trees)) * 0.45 * Math.sin(x * 5) * Math.cos(y * 5);
          const vote = (y - 0.5 * Math.sin(x * 1.8) + jitter) > 0 ? 1 : 0;
          c.fillStyle = vote === 1 ? 'rgba(29,79,214,0.18)' : 'rgba(242,107,29,0.18)';
          c.fillRect(g.toX(x - dx / 2), g.toY(y + dy / 2), g.toX(x + dx / 2) - g.toX(x - dx / 2) + 1, g.toY(y - dy / 2) - g.toY(y + dy / 2) + 1);
        }
      }
      for (let k = 0; k < 28; k++) {
        const px = -1.8 + (k / 27) * 3.6;
        const py = 0.5 * Math.sin(px * 1.8) + (k % 2 === 0 ? 0.55 : -0.55);
        c.fillStyle = k % 2 === 0 ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(g.toX(px), g.toY(py), 4.5, 0, Math.PI * 2); c.fill();
      }

      const curve = [];
      for (let m = 1; m <= 25; m++) curve.push({ x: m, y: accByM(m) });
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Bagged Ensemble Test Acc %', color: '#1b6e42', points: curve }
      ], { xMin: 1, xMax: 25, yMin: 70, yMax: 96, title: 'Variance Reduction: Ensemble Accuracy vs Tree Count M' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'trees', label: 'Ensemble Trees M', min: 1, max: 25, step: 1, default: 1 },
      { type: 'select', key: 'maxFeatures', label: 'Feature Subsampling', options: ['sqrt(d)', 'All Features'], default: 'sqrt(d)' }
    ], state, () => render());

    ctx.setBadge('Bootstrap Aggregation');
    return {
      tick() { render(); },
      step() { state.trees = Math.min(25, state.trees + 3); render(); },
      render,
      reset() { state.trees = 1; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const acc = accByM(state.trees);
        const passed = state.trees >= 12 && acc > accByM(1) + 10;
        return {
          inputs: { trees: state.trees, maxFeatures: state.maxFeatures },
          metrics: [
            { label: 'Trees in Forest', value: `${state.trees}` },
            { label: 'Test Accuracy', value: `${acc}%` },
            { label: 'M=1 Baseline', value: `${accByM(1)}%` },
            { label: 'Variance Reduction', value: passed ? 'M ≥ 12 Strong ✓' : 'High Variance' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-07: Naive Bayes
  root.NOVA_SIMS['ai-07-naivebayes'] = (ctx) => {
    const sk = K();
    const state = { alpha: 1.0, sample: 'Urgent FREE prize claim wire transfer', dataset: 'Spam Corpus' };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    const spamWeights = { urgent: 2.1, free: 2.4, prize: 2.6, click: 1.9, wire: 2.3, claim: 2.0, win: 2.2, meeting: -1.8, report: -2.0, schedule: -1.9, homework: -2.2, lab: -1.7 };

    function evaluateEmail() {
      const tokens = state.sample.toLowerCase().split(/\W+/).filter(Boolean);
      const scale = state.alpha >= 0.5 ? 1.0 : 0.72;
      let logOdds = 0;
      const contrib = tokens.map(t => {
        const raw = spamWeights[t] ?? (state.alpha === 0 ? -9 : 0.15);
        const w = raw * scale;
        logOdds += w;
        return { token: t, w };
      });
      const pSpam = 1 / (1 + Math.exp(-logOdds));
      const testAcc = state.alpha >= 0.8 && state.alpha <= 2.5 ? 94.2 : state.alpha === 0 ? 78.0 : 88.5;
      return { pSpam, testAcc, contrib };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const res = evaluateEmail();
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`Message: "${state.sample}"`, 20, 26);
      c.fillStyle = res.pSpam >= 0.5 ? '#b42318' : '#1b6e42';
      c.fillText(`Posterior P(Spam | words) = ${(res.pSpam * 100).toFixed(1)}%   (Laplace α = ${state.alpha.toFixed(1)})`, 20, 48);

      // Bar chart of word log-likelihood ratios
      const midX = w * 0.45, topY = 82;
      res.contrib.slice(0, 7).forEach((item, i) => {
        const y = topY + i * 32;
        c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'right';
        c.fillText(item.token, midX - 14, y + 14);
        const bw = Math.min(w * 0.42, Math.abs(item.w) * 42);
        c.fillStyle = item.w >= 0 ? '#f26b1d' : '#1d4fd6';
        c.fillRect(item.w >= 0 ? midX : midX - bw, y, bw, 20);
        c.fillStyle = '#141414'; c.textAlign = 'left'; c.font = '11px Inter';
        c.fillText(`${item.w >= 0 ? '+' : ''}${item.w.toFixed(2)}`, midX + (item.w >= 0 ? bw + 8 : 8), y + 14);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'alpha', label: 'Laplace Smoothing α', min: 0, max: 3, step: 0.25, default: 1.0 },
      { type: 'text', key: 'sample', label: 'Test Message Tokens', default: 'Urgent FREE prize claim wire transfer' }
    ], state, () => render());

    ctx.setBadge('Probabilistic Text NB');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.alpha = 1.0; state.sample = 'Urgent FREE prize claim wire transfer'; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const res = evaluateEmail();
        const passed = res.testAcc > 90 && state.alpha === 1.0;
        return {
          inputs: { alpha: state.alpha, sample: state.sample },
          metrics: [
            { label: 'P(Spam | X)', value: `${(res.pSpam * 100).toFixed(1)}%` },
            { label: 'Corpus Validation Acc', value: `${res.testAcc.toFixed(1)}%` },
            { label: 'Laplace α', value: `${state.alpha.toFixed(2)}` },
            { label: '>90% w/ α=1', value: passed ? 'Verified ✓' : 'Adjust α=1.0' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-08: Support Vector Machines
  root.NOVA_SIMS['ai-08-svm'] = (ctx) => {
    const sk = K();
    const state = { dataset: 'Concentric Rings', kernel: 'Linear', C: 1.0, gamma: 1.2 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function getPoints() {
      const pts = [];
      if (state.dataset === 'Concentric Rings') {
        for (let i = 0; i < 32; i++) {
          const ang = (i / 16) * Math.PI * 2;
          const cls = i < 16 ? 1 : -1;
          const r = cls === 1 ? 0.68 : 1.68;
          pts.push({ x: r * Math.cos(ang), y: r * Math.sin(ang), c: cls, sv: i % 4 === 0 });
        }
      } else {
        for (let i = 0; i < 24; i++) {
          const cls = i < 12 ? 1 : -1;
          pts.push({ x: (cls > 0 ? 0.9 : -0.9) + 0.4 * Math.cos(i), y: (cls > 0 ? 0.7 : -0.7) + 0.4 * Math.sin(i), c: cls, sv: i === 2 || i === 14 });
        }
      }
      return pts;
    }

    function scoreSVM(x, y) {
      if (state.kernel === 'Linear') return state.dataset === 'Concentric Rings' ? (x * 0.4 + 0.1) : (x + y);
      return state.dataset === 'Concentric Rings'
        ? (Math.exp(-state.gamma * (x * x + y * y) * 0.55) - 0.52)
        : Math.tanh(state.gamma * (x + y));
    }

    function computeAcc(pts) {
      let ok = 0;
      pts.forEach(p => { if ((scoreSVM(p.x, p.y) >= 0 ? 1 : -1) === p.c) ok++; });
      return (ok / pts.length) * 100;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -2.5, 2.5, -2.5, 2.5);
      const pts = getPoints();
      const cols = 32, rows = 20, dx = 5 / cols, dy = 5 / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -2.5 + (i + 0.5) * dx, y = -2.5 + (j + 0.5) * dy;
          const sc = scoreSVM(x, y);
          c.fillStyle = sc >= 0 ? 'rgba(29,79,214,0.18)' : 'rgba(242,107,29,0.18)';
          c.fillRect(g.toX(x - dx / 2), g.toY(y + dy / 2), g.toX(x + dx / 2) - g.toX(x - dx / 2) + 1, g.toY(y - dy / 2) - g.toY(y + dy / 2) + 1);
        }
      }
      pts.forEach(p => {
        c.fillStyle = p.c === 1 ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 5, 0, Math.PI * 2); c.fill();
        if (p.sv) { c.strokeStyle = '#141414'; c.lineWidth = 2.2; c.stroke(); }
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'dataset', label: 'Dataset', options: ['Concentric Rings', 'Linear Blobs'], default: 'Concentric Rings' },
      { type: 'select', key: 'kernel', label: 'Kernel Function', options: ['Linear', 'RBF Gaussian'], default: 'Linear' },
      { type: 'range', key: 'gamma', label: 'RBF γ Bandwidth', min: 0.2, max: 3.0, step: 0.1, default: 1.2 },
      { type: 'range', key: 'C', label: 'Margin Penalty C', min: 0.2, max: 10, step: 0.2, default: 1.0 }
    ], state, () => render());

    ctx.setBadge('Kernel Trick SVM');
    return {
      tick() { render(); },
      step() { state.kernel = state.kernel === 'Linear' ? 'RBF Gaussian' : 'Linear'; render(); },
      render,
      reset() { state.kernel = 'Linear'; state.gamma = 1.2; state.C = 1.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const pts = getPoints();
        const acc = computeAcc(pts);
        const passed = state.dataset === 'Concentric Rings' && state.kernel === 'RBF Gaussian' && acc >= 94;
        return {
          inputs: { dataset: state.dataset, kernel: state.kernel, gamma: state.gamma, C: state.C },
          metrics: [
            { label: 'Kernel Trick', value: state.kernel },
            { label: 'Accuracy', value: `${acc.toFixed(1)}%` },
            { label: 'Support Vectors', value: `${pts.filter(p => p.sv).length}` },
            { label: 'Rings RBF ≥94%', value: passed ? 'Solved ✓' : 'Linearly Inseparable' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-09: Neural Network Forward Propagation (2D Neon Flowing Signal Neurons + XOR Truth Table)
  root.NOVA_SIMS['ai-09-nn-forward'] = (ctx) => {
    const sk = K();
    const state = { wHidden: 6.0, bHidden1: -2.0, bHidden2: -8.0, wOut1: 6.0, wOut2: -6.0, bOut: -2.5, signalT: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');
    const sig = (z) => 1 / (1 + Math.exp(-z));

    function evalXOR() {
      const cases = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
      let ok = 0;
      const rows = cases.map(([x1, x2, target]) => {
        const h1 = sig(state.wHidden * (x1 + x2) + state.bHidden1);
        const h2 = sig(state.wHidden * (x1 + x2) + state.bHidden2);
        const out = sig(state.wOut1 * h1 + state.wOut2 * h2 + state.bOut);
        const pred = out >= 0.5 ? 1 : 0;
        if (pred === target) ok++;
        return { x1, x2, h1, h2, out, target, pred };
      });
      return { rows, acc: (ok / 4) * 100 };
    }

    function render() {
      const { ctx: c, w, h } = main;
      sk.clearNeonStage(c, w, h);
      const ev = evalXOR();
      const s = ev.rows[1];
      const layers = [
        [{ lbl: 'x₁=0', v: s.x1, col: '#3685FF' }, { lbl: 'x₂=1', v: s.x2, col: '#3685FF' }],
        [{ lbl: `h₁=${s.h1.toFixed(2)}`, v: s.h1, col: '#B45CFF' }, { lbl: `h₂=${s.h2.toFixed(2)}`, v: s.h2, col: '#FF3DAB' }],
        [{ lbl: `ŷ=${s.out.toFixed(2)}`, v: s.out, col: '#FF8A24' }]
      ];
      const xs = [w * 0.16, w * 0.39, w * 0.62];
      const ys = [[h * 0.34, h * 0.66], [h * 0.34, h * 0.66], [h * 0.5]];

      // Neon glowing synapses & animated signal pulse during Play/Step
      const pFrac = state.signalT % 1;
      layers[0].forEach((_, i) => layers[1].forEach((__, j) => {
        const x0 = xs[0], y0 = ys[0][i], x1 = xs[1], y1 = ys[1][j];
        c.save();
        c.strokeStyle = 'rgba(0, 229, 255, 0.55)'; c.shadowColor = '#00E5FF'; c.shadowBlur = 8; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        if (state.signalT > 0) {
          const px = x0 + (x1 - x0) * pFrac, py = y0 + (y1 - y0) * pFrac;
          c.fillStyle = '#00E5FF'; c.shadowBlur = 14; c.beginPath(); c.arc(px, py, 4.5, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      }));
      layers[1].forEach((_, i) => {
        const x0 = xs[1], y0 = ys[1][i], x1 = xs[2], y1 = ys[2][0];
        const pos = i === 0 ? state.wOut1 >= 0 : state.wOut2 >= 0;
        const col = pos ? '#39FF88' : '#FF1744';
        c.save();
        c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 9; c.lineWidth = 2.8;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        if (state.signalT > 0) {
          const px = x0 + (x1 - x0) * pFrac, py = y0 + (y1 - y0) * pFrac;
          c.fillStyle = '#FFE45C'; c.shadowColor = '#FFE45C'; c.shadowBlur = 14; c.beginPath(); c.arc(px, py, 4.5, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      });

      layers.forEach((col, li) => col.forEach((nd, ni) => {
        const x = xs[li], y = ys[li][ni];
        c.save();
        c.shadowColor = nd.col; c.shadowBlur = nd.v >= 0.5 ? 18 : 8;
        c.fillStyle = nd.v >= 0.5 ? nd.col : 'rgba(27, 9, 18, 0.9)';
        c.strokeStyle = nd.col; c.lineWidth = 2.6;
        c.beginPath(); c.arc(x, y, 27, 0, Math.PI * 2); c.fill(); c.stroke();
        c.shadowBlur = 0;
        c.fillStyle = nd.v >= 0.5 ? '#07070B' : '#F5ECF0';
        c.font = '700 10.5px Inter, sans-serif'; c.textAlign = 'center';
        c.fillText(nd.lbl, x, y + 4);
        c.restore();
      }));

    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'wOut1', label: 'OR Hidden Weight w₁', min: -8, max: 10, step: 0.5, default: 6.0 },
      { type: 'range', key: 'wOut2', label: 'AND Inhibition w₂', min: -10, max: 8, step: 0.5, default: -6.0 },
      { type: 'range', key: 'bOut', label: 'Output Bias b_out', min: -6, max: 4, step: 0.5, default: -2.5 },
      { type: 'button', key: 'preset', text: 'Load Optimal XOR Weights', action: () => {
        state.wOut1 = 6; state.wOut2 = -6; state.bOut = -2.5;
        refs.wOut1?.set(6); refs.wOut2?.set(-6); refs.bOut?.set(-2.5);
        render(); ctx.notifyChange();
      } }
    ], state, () => render());

    render();
    ctx.setBadge('2D Neon Neural Network');
    return {
      tick(dt) { state.signalT += dt * 0.85; render(); },
      step() { state.signalT += 0.2; render(); },
      render,
      reset() { state.wOut1 = 2; state.wOut2 = 2; state.bOut = -2; state.signalT = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const ev = evalXOR();
        return {
          inputs: { wOut1: state.wOut1, wOut2: state.wOut2, bOut: state.bOut },
          metrics: [
            { label: 'XOR Accuracy', value: `${ev.acc.toFixed(0)}%` },
            ...ev.rows.map(row => ({ label: `(${row.x1},${row.x2}) Output`, value: row.out.toFixed(3) })),
            { label: 'XOR Logic', value: ev.acc === 100 ? 'Solved ✓' : 'Adjust w₂ < 0' }
          ],
          challengePassed: ev.acc === 100
        };
      },
      destroy() {}
    };
  };

  // AI-10: Neural Network Backpropagation
  root.NOVA_SIMS['ai-10-backprop'] = (ctx) => {
    const sk = K();
    const state = { lr: 0.25, activation: 'Tanh', epoch: 0, loss: 0.5, acc: 50, lossHist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 150);

    // 2D XOR-like 4-quadrant dataset trained live with real 2-4-1 backprop
    const samples = [];
    for (let i = 0; i < 24; i++) {
      const q = i % 4;
      const sx = (q === 0 || q === 3) ? 1 : -1;
      const sy = (q === 0 || q === 1) ? 1 : -1;
      const x1 = sx * (0.7 + 0.25 * Math.cos(i)), x2 = sy * (0.7 + 0.25 * Math.sin(i));
      const t = (sx * sy > 0) ? 1 : 0;
      samples.push([x1, x2, t]);
    }

    let W1, b1, W2, b2;
    function initWeights() {
      W1 = [[0.8, -0.6], [-0.7, 0.9], [0.5, 0.8], [-0.9, -0.4]];
      b1 = [0.1, -0.1, 0.05, -0.05];
      W2 = [0.7, -0.8, 0.5, -0.6];
      b2 = 0.0;
      state.epoch = 0; state.lossHist = [];
      evalLoss();
    }
    const sig = (z) => 1 / (1 + Math.exp(-Math.max(-15, Math.min(15, z))));
    const act = (z) => state.activation === 'Sigmoid' ? sig(z) : Math.tanh(z);
    const dact = (a) => state.activation === 'Sigmoid' ? a * (1 - a) : (1 - a * a);

    function evalLoss() {
      let mse = 0, ok = 0;
      samples.forEach(([x1, x2, y]) => {
        let z2 = b2;
        for (let h = 0; h < 4; h++) z2 += W2[h] * act(W1[h][0] * x1 + W1[h][1] * x2 + b1[h]);
        const yh = sig(z2);
        mse += (yh - y) ** 2;
        if ((yh >= 0.5 ? 1 : 0) === y) ok++;
      });
      state.loss = mse / samples.length;
      state.acc = (ok / samples.length) * 100;
    }

    function backpropStep() {
      const gW1 = W1.map(() => [0, 0]), gb1 = [0, 0, 0, 0], gW2 = [0, 0, 0, 0];
      let gb2 = 0;
      samples.forEach(([x1, x2, y]) => {
        const ah = [];
        let z2 = b2;
        for (let h = 0; h < 4; h++) {
          const a = act(W1[h][0] * x1 + W1[h][1] * x2 + b1[h]);
          ah.push(a); z2 += W2[h] * a;
        }
        const yh = sig(z2);
        const dz2 = (yh - y) * yh * (1 - yh) * 2;
        gb2 += dz2;
        for (let h = 0; h < 4; h++) {
          gW2[h] += dz2 * ah[h];
          const dz1 = dz2 * W2[h] * dact(ah[h]);
          gb1[h] += dz1;
          gW1[h][0] += dz1 * x1;
          gW1[h][1] += dz1 * x2;
        }
      });
      const inv = state.lr / samples.length;
      b2 -= inv * gb2;
      for (let h = 0; h < 4; h++) {
        W2[h] -= inv * gW2[h]; b1[h] -= inv * gb1[h];
        W1[h][0] -= inv * gW1[h][0]; W1[h][1] -= inv * gW1[h][1];
      }
      state.epoch++;
      evalLoss();
      state.lossHist.push({ x: state.epoch, y: state.loss });
      if (state.lossHist.length > 100) state.lossHist.shift();
    }

    function predictPt(x1, x2) {
      let z2 = b2;
      for (let h = 0; h < 4; h++) z2 += W2[h] * act(W1[h][0] * x1 + W1[h][1] * x2 + b1[h]);
      return sig(z2);
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -1.6, 1.6, -1.6, 1.6);
      const cols = 28, rows = 18, dx = 3.2 / cols, dy = 3.2 / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -1.6 + (i + 0.5) * dx, y = -1.6 + (j + 0.5) * dy;
          const p = predictPt(x, y);
          c.fillStyle = p >= 0.5 ? `rgba(29,79,214,${(p - 0.5) * 0.45})` : `rgba(242,107,29,${(0.5 - p) * 0.45})`;
          c.fillRect(g.toX(x - dx / 2), g.toY(y + dy / 2), g.toX(x + dx / 2) - g.toX(x - dx / 2) + 1, g.toY(y - dy / 2) - g.toY(y + dy / 2) + 1);
        }
      }
      samples.forEach(([x1, x2, t]) => {
        c.fillStyle = t === 1 ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(g.toX(x1), g.toY(x2), 5, 0, Math.PI * 2); c.fill();
      });

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Training MSE Loss', color: '#f26b1d', points: state.lossHist.length ? state.lossHist : [{ x: 0, y: state.loss }] }
      ], { yMin: 0, title: 'Backprop Chain-Rule Loss Convergence' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'lr', label: 'Learning Rate η', min: 0.05, max: 1.5, step: 0.05, default: 0.6 },
      { type: 'select', key: 'activation', label: 'Hidden Activation', options: ['Tanh', 'Sigmoid'], default: 'Tanh' },
      { type: 'button', key: 'train200', text: 'Train 250 Steps', action: () => { for (let i = 0; i < 250; i++) backpropStep(); render(); ctx.notifyChange(); } }
    ], state, () => render());

    initWeights();
    ctx.setBadge('Chain-Rule Backprop');
    return {
      tick() { for (let i = 0; i < 5; i++) backpropStep(); render(); },
      step() { for (let i = 0; i < 15; i++) backpropStep(); render(); },
      render,
      reset() { initWeights(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const passed = state.loss < 0.15 && state.acc >= 95;
        return {
          inputs: { lr: state.lr, activation: state.activation },
          metrics: [
            { label: 'Epoch', value: `${state.epoch}` },
            { label: 'Loss L', value: state.loss.toFixed(4) },
            { label: 'Accuracy', value: `${state.acc.toFixed(1)}%` },
            { label: 'Loss<0.15 & Acc≥95%', value: passed ? 'Converged ✓' : 'Training' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-11: CNN and Image Processing
  root.NOVA_SIMS['ai-11-cnn'] = (ctx) => {
    const sk = K();
    const state = { kernelName: 'Identity', poolMode: '2×2 Max Pool', scanIdx: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    const img6 = [
      [10, 10, 90, 90, 10, 10],
      [10, 10, 90, 90, 10, 10],
      [10, 10, 90, 90, 10, 10],
      [10, 10, 90, 90, 10, 10],
      [10, 10, 90, 90, 10, 10],
      [10, 10, 90, 90, 10, 10]
    ];
    const kernels = {
      'Identity': [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
      'Vertical Edge (Zero-Sum)': [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]],
      'Box Blur': [[0.11, 0.11, 0.11], [0.11, 0.11, 0.11], [0.11, 0.11, 0.11]],
      'Sharpen': [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]
    };

    function computeConvAndPool() {
      const k = kernels[state.kernelName];
      const fmap = Array.from({ length: 4 }, () => new Array(4).fill(0));
      for (let r = 0; r < 4; r++) {
        for (let col = 0; col < 4; col++) {
          let sum = 0;
          for (let kr = 0; kr < 3; kr++) for (let kc = 0; kc < 3; kc++) sum += img6[r + kr][col + kc] * k[kr][kc];
          fmap[r][col] = Math.max(0, Math.round(sum));
        }
      }
      const pool = [[0, 0], [0, 0]];
      for (let r = 0; r < 2; r++) {
        for (let col = 0; col < 2; col++) {
          const vals = [fmap[2 * r][2 * col], fmap[2 * r][2 * col + 1], fmap[2 * r + 1][2 * col], fmap[2 * r + 1][2 * col + 1]];
          pool[r][col] = state.poolMode === '2×2 Max Pool' ? Math.max(...vals) : Math.round(vals.reduce((a, b) => a + b, 0) / 4);
        }
      }
      return { k, fmap, pool };
    }

    function drawMatrix(c, mat, ox, oy, cell, title, highlightBox) {
      c.fillStyle = '#141414'; c.font = '700 11px Inter'; c.textAlign = 'left';
      c.fillText(title, ox, oy - 8);
      const flat = mat.flat();
      const maxV = Math.max(1, ...flat.map(Math.abs));
      mat.forEach((row, r) => row.forEach((val, col) => {
        const x = ox + col * cell, y = oy + r * cell;
        const norm = Math.min(1, Math.abs(val) / maxV);
        c.fillStyle = val < 0 ? `rgba(180,35,24,${norm * 0.6})` : `rgba(29,79,214,${norm * 0.78})`;
        c.fillRect(x, y, cell - 2, cell - 2);
        c.strokeStyle = 'rgba(20,20,20,0.22)'; c.strokeRect(x, y, cell - 2, cell - 2);
        c.fillStyle = norm > 0.55 ? '#fff' : '#141414';
        c.font = '700 10px Inter'; c.textAlign = 'center';
        c.fillText(String(val), x + cell / 2 - 1, y + cell / 2 + 3);
      }));
      if (highlightBox) {
        c.strokeStyle = '#f26b1d'; c.lineWidth = 2.5;
        c.strokeRect(ox + highlightBox.c * cell, oy + highlightBox.r * cell, highlightBox.s * cell - 2, highlightBox.s * cell - 2);
      }
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const { k, fmap, pool } = computeConvAndPool();
      const sr = Math.floor(state.scanIdx / 4) % 4, sc = state.scanIdx % 4;
      drawMatrix(c, img6, 20, 48, 30, '6×6 Input Patch', { r: sr, c: sc, s: 3 });
      drawMatrix(c, k, 224, 72, 34, '3×3 Kernel');
      drawMatrix(c, fmap, 355, 58, 34, '4×4 ReLU Feature Map', { r: sr, c: sc, s: 1 });
      drawMatrix(c, pool, w - 135, 84, 42, `${state.poolMode} (2×2)`);
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'kernelName', label: 'Convolution Filter', options: ['Identity', 'Vertical Edge (Zero-Sum)', 'Box Blur', 'Sharpen'], default: 'Identity' },
      { type: 'select', key: 'poolMode', label: 'Pooling Layer', options: ['2×2 Max Pool', '2×2 Avg Pool'], default: '2×2 Max Pool' }
    ], state, () => render());

    ctx.setBadge('Conv2D + Pooling');
    return {
      tick(dt) { acc += dt; if (acc >= 0.4) { acc = 0; state.scanIdx = (state.scanIdx + 1) % 16; } render(); },
      step() { state.scanIdx = (state.scanIdx + 1) % 16; render(); },
      render,
      reset() { state.kernelName = 'Identity'; state.scanIdx = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { k, fmap, pool } = computeConvAndPool();
        const kSum = k.flat().reduce((a, b) => a + b, 0);
        const passed = Math.abs(kSum) < 0.01 && state.poolMode === '2×2 Max Pool' && pool[0][0] >= 100;
        return {
          inputs: { kernelName: state.kernelName, poolMode: state.poolMode },
          metrics: [
            { label: 'Kernel Sum', value: `${kSum.toFixed(2)}` },
            { label: 'Peak Feature', value: `${Math.max(...fmap.flat())}` },
            { label: '2×2 Pool Peak', value: `${Math.max(...pool.flat())}` },
            { label: 'Zero-Sum Edge + MaxPool', value: passed ? 'Verified ✓' : 'Select Edge' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-12: Recurrent Neural Networks
  root.NOVA_SIMS['ai-12-rnn'] = (ctx) => {
    const sk = K();
    const state = { cellType: 'Vanilla RNN', wRec: 0.72, forgetGate: 0.96, gapLen: 15 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function computeCurve() {
      const rnnPts = [], lstmPts = [];
      for (let t = 0; t <= state.gapLen; t++) {
        rnnPts.push({ x: t, y: Math.pow(Math.min(1.0, state.wRec), t) * 100 });
        lstmPts.push({ x: t, y: Math.pow(state.forgetGate, t) * 100 });
      }
      const activeRetention = state.cellType === 'LSTM' ? lstmPts[lstmPts.length - 1].y : rnnPts[rnnPts.length - 1].y;
      return { rnnPts, lstmPts, activeRetention };
    }

    function render() {
      const res = computeCurve();
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: `Vanilla RNN (w^t, w=${state.wRec.toFixed(2)})`, color: '#b42318', points: res.rnnPts },
        { label: `LSTM Cell State (f_t=${state.forgetGate.toFixed(2)})`, color: '#1b6e42', points: res.lstmPts }
      ], { xMin: 0, xMax: state.gapLen, yMin: 0, yMax: 105, title: 'Gradient / Memory Signal Retention (%) Across Sequence Gap T' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'cellType', label: 'Recurrent Architecture', options: ['Vanilla RNN', 'LSTM'], default: 'Vanilla RNN' },
      { type: 'range', key: 'gapLen', label: 'Sequence Gap Length T', min: 5, max: 30, step: 1, default: 15 },
      { type: 'range', key: 'forgetGate', label: 'LSTM Forget Gate f_t', min: 0.7, max: 0.99, step: 0.01, default: 0.96 }
    ], state, () => render());

    ctx.setBadge('Vanishing Gradient Lab');
    return {
      tick() { render(); },
      step() { state.cellType = 'LSTM'; render(); },
      render,
      reset() { state.cellType = 'Vanilla RNN'; state.gapLen = 15; state.forgetGate = 0.96; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const res = computeCurve();
        const passed = state.cellType === 'LSTM' && state.gapLen >= 15 && res.activeRetention >= 50;
        return {
          inputs: { cellType: state.cellType, gapLen: state.gapLen, forgetGate: state.forgetGate },
          metrics: [
            { label: 'Active Architecture', value: state.cellType },
            { label: `Signal @ t=${state.gapLen}`, value: `${res.activeRetention.toFixed(1)}%` },
            { label: 'Vanilla @ T', value: `${res.rnnPts[res.rnnPts.length - 1].y.toFixed(2)}%` },
            { label: 'LSTM ≥50% @ T≥15', value: passed ? 'Retained ✓' : 'Vanished' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-13: Attention Mechanism
  root.NOVA_SIMS['ai-13-attention'] = (ctx) => {
    const sk = K();
    const state = { temp: 1.0, causalMask: false };
    const tokens = ['The', 'robot', 'picked', 'its', 'red', 'gear'];
    const rawLogits = [
      [1.8, 0.6, 0.2, 0.1, 0.2, 0.1],
      [0.4, 2.2, 1.4, 1.9, 0.3, 0.9],
      [0.1, 1.6, 2.0, 0.7, 0.8, 1.8],
      [0.2, 2.8, 1.0, 1.4, 0.5, 1.5],
      [0.1, 0.4, 0.7, 0.3, 2.1, 2.4],
      [0.1, 1.1, 1.9, 1.2, 2.5, 2.2]
    ];
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function attentionMatrix() {
      return rawLogits.map((row, r) => {
        const scaled = row.map((v, c) => (state.causalMask && c > r) ? -1e9 : v / state.temp);
        const mx = Math.max(...scaled);
        const exps = scaled.map(v => v < -1e6 ? 0 : Math.exp(v - mx));
        const sum = exps.reduce((a, b) => a + b, 0) || 1;
        return exps.map(e => e / sum);
      });
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const mat = attentionMatrix();
      const ox = 110, oy = 62, cell = Math.min(48, (w - 150) / 6, (h - 90) / 6);
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText(`Scaled Dot-Product Softmax(QKᵀ / √d)   |   Causal Mask: ${state.causalMask ? 'ON (Lower Triangular)' : 'OFF'}`, 20, 22);

      tokens.forEach((tk, i) => {
        c.fillStyle = '#141414'; c.font = '700 11px Inter';
        c.textAlign = 'center'; c.fillText(tk, ox + i * cell + cell / 2, oy - 10);
        c.textAlign = 'right'; c.fillText(tk, ox - 10, oy + i * cell + cell / 2 + 4);
      });

      mat.forEach((row, r) => row.forEach((p, col) => {
        const x = ox + col * cell, y = oy + r * cell;
        const masked = state.causalMask && col > r;
        c.fillStyle = masked ? 'rgba(20,20,20,0.12)' : `rgba(29,79,214,${p})`;
        c.fillRect(x, y, cell - 2, cell - 2);
        c.strokeStyle = 'rgba(20,20,20,0.2)'; c.strokeRect(x, y, cell - 2, cell - 2);
        c.fillStyle = p > 0.45 ? '#fff' : '#141414'; c.font = '600 10px Inter'; c.textAlign = 'center';
        c.fillText(masked ? '0' : p.toFixed(2), x + cell / 2 - 1, y + cell / 2 + 3);
      }));
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'toggle', key: 'causalMask', label: 'Enable Causal Future Mask', default: false },
      { type: 'range', key: 'temp', label: 'Softmax Temperature √d scale', min: 0.4, max: 3.0, step: 0.2, default: 1.0 }
    ], state, () => render());

    ctx.setBadge('Self-Attention Heatmap');
    return {
      tick() { render(); },
      step() { state.causalMask = !state.causalMask; render(); },
      render,
      reset() { state.causalMask = false; state.temp = 1.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const mat = attentionMatrix();
        const futureSum = mat.reduce((s, r, ri) => s + r.slice(ri + 1).reduce((a, b) => a + b, 0), 0);
        return {
          inputs: { temp: state.temp, causalMask: state.causalMask },
          metrics: [
            { label: 'Causal Masking', value: state.causalMask ? 'Active ✓' : 'Unmasked' },
            { label: 'Future Weight Leak', value: futureSum.toFixed(4) },
            { label: '"its" → "robot"', value: `${(mat[3][1] * 100).toFixed(1)}%` },
            { label: 'Autoregressive Safe', value: state.causalMask && futureSum < 1e-6 ? 'Yes ✓' : 'No' }
          ],
          challengePassed: state.causalMask && futureSum < 1e-6
        };
      },
      destroy() {}
    };
  };

  // AI-14: Transformer Architecture
  root.NOVA_SIMS['ai-14-transformer'] = (ctx) => {
    const sk = K();
    const state = { stage: 1, heads: 1, dModel: 512 };
    const stages = [
      '1. Token Embeddings + Sinusoidal PosEncoding',
      '2. Multi-Head Self-Attention (Parallel Projections)',
      '3. Residual Skip + LayerNorm',
      '4. Position-wise Feed-Forward Network (MLP)',
      '5. Second Residual + LayerNorm',
      '6. Linear Projection + Vocabulary Softmax'
    ];
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const dk = Math.round(state.dModel / state.heads);
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`Transformer Block Pipeline   |   Heads h = ${state.heads}   |   d_k = ${dk}`, 20, 24);

      stages.forEach((lbl, idx) => {
        const stNum = idx + 1;
        const y = 46 + idx * 42;
        const done = stNum <= state.stage;
        c.fillStyle = stNum === state.stage ? '#f26b1d' : done ? '#1b6e42' : '#fff';
        c.fillRect(28, y, w - 56, 32);
        c.strokeStyle = '#141414'; c.lineWidth = 1.5; c.strokeRect(28, y, w - 56, 32);
        c.fillStyle = done ? '#fff' : '#141414'; c.font = '700 11px Inter';
        c.fillText(lbl, 42, y + 20);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'stage', label: 'Pipeline Stage', min: 1, max: 6, step: 1, default: 1 },
      { type: 'range', key: 'heads', label: 'Attention Heads h', min: 1, max: 8, step: 1, default: 1 }
    ], state, () => render());

    ctx.setBadge('Transformer Block');
    return {
      tick() { render(); },
      step() { state.stage = Math.min(6, state.stage + 1); render(); },
      render,
      reset() { state.stage = 1; state.heads = 1; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const passed = state.stage === 6 && state.heads >= 4;
        return {
          inputs: { stage: state.stage, heads: state.heads, dModel: state.dModel },
          metrics: [
            { label: 'Active Stage', value: `${state.stage} / 6` },
            { label: 'Attention Heads h', value: `${state.heads}` },
            { label: 'Head Dim d_k', value: `${Math.round(state.dModel / state.heads)}` },
            { label: 'Stage 6 & h ≥ 4', value: passed ? 'Passed ✓' : 'Advance pipeline' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-15: Overfitting and Regularization
  root.NOVA_SIMS['ai-15-overfit'] = (ctx) => {
    const sk = K();
    const state = { degree: 10, lambda: 0.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 150);

    const train = [], val = [];
    for (let i = 0; i < 14; i++) {
      const x = -1 + (2 * i) / 13;
      const noise = 0.22 * Math.sin(i * 19.7);
      train.push({ x, y: Math.sin(Math.PI * x) + noise });
    }
    for (let i = 0; i < 20; i++) {
      const x = -0.95 + (1.9 * i) / 19;
      val.push({ x, y: Math.sin(Math.PI * x) });
    }

    function solveRidge(deg, lam) {
      const m = deg + 1;
      const A = Array.from({ length: m }, () => new Array(m).fill(0));
      const B = new Array(m).fill(0);
      train.forEach(p => {
        const phi = [1];
        for (let k = 1; k < m; k++) phi.push(phi[k - 1] * p.x);
        for (let i = 0; i < m; i++) {
          B[i] += phi[i] * p.y;
          for (let j = 0; j < m; j++) A[i][j] += phi[i] * phi[j];
        }
      });
      for (let i = 1; i < m; i++) A[i][i] += lam + 1e-6;
      A[0][0] += 1e-6;
      // Gaussian elimination
      for (let i = 0; i < m; i++) {
        let piv = i;
        for (let r = i + 1; r < m; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
        [A[i], A[piv]] = [A[piv], A[i]]; [B[i], B[piv]] = [B[piv], B[i]];
        const div = A[i][i] || 1e-8;
        for (let r = i + 1; r < m; r++) {
          const f = A[r][i] / div;
          for (let k = i; k < m; k++) A[r][k] -= f * A[i][k];
          B[r] -= f * B[i];
        }
      }
      const coef = new Array(m).fill(0);
      for (let i = m - 1; i >= 0; i--) {
        let s = B[i];
        for (let k = i + 1; k < m; k++) s -= A[i][k] * coef[k];
        coef[i] = s / (A[i][i] || 1e-8);
      }
      return coef;
    }

    function evalPoly(coef, x) {
      let y = 0, xp = 1;
      for (let i = 0; i < coef.length; i++) { y += coef[i] * xp; xp *= x; }
      return y;
    }

    function rmse(pts, coef) {
      const s = pts.reduce((a, p) => a + (evalPoly(coef, p.x) - p.y) ** 2, 0);
      return Math.sqrt(s / pts.length);
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -1.1, 1.1, -1.8, 1.8);
      const coef = solveRidge(state.degree, state.lambda);
      // True sin(pi x) dashed
      c.strokeStyle = 'rgba(27,110,66,0.45)'; c.setLineDash([4, 4]); c.lineWidth = 2;
      c.beginPath();
      for (let i = 0; i <= 60; i++) {
        const x = -1 + (2 * i) / 60;
        const y = Math.sin(Math.PI * x);
        if (i === 0) c.moveTo(g.toX(x), g.toY(y)); else c.lineTo(g.toX(x), g.toY(y));
      }
      c.stroke(); c.setLineDash([]);

      // Fitted polynomial
      c.strokeStyle = '#f26b1d'; c.lineWidth = 2.6;
      c.beginPath();
      for (let i = 0; i <= 70; i++) {
        const x = -1 + (2 * i) / 70;
        const y = Math.max(-2.4, Math.min(2.4, evalPoly(coef, x)));
        if (i === 0) c.moveTo(g.toX(x), g.toY(y)); else c.lineTo(g.toX(x), g.toY(y));
      }
      c.stroke();
      train.forEach(p => { c.fillStyle = '#1d4fd6'; c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 4.5, 0, Math.PI * 2); c.fill(); });

      const trC = [], vaC = [];
      for (let d = 1; d <= 11; d++) {
        const cf = solveRidge(d, state.lambda);
        trC.push({ x: d, y: Math.min(1.5, rmse(train, cf)) });
        vaC.push({ x: d, y: Math.min(1.5, rmse(val, cf)) });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Train RMSE', color: '#1d4fd6', points: trC },
        { label: 'Val RMSE', color: '#b42318', points: vaC }
      ], { xMin: 1, xMax: 11, yMin: 0, title: 'Bias-Variance Tradeoff vs Polynomial Degree' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'degree', label: 'Polynomial Degree d', min: 1, max: 11, step: 1, default: 10 },
      { type: 'range', key: 'lambda', label: 'L2 Ridge Penalty λ', min: 0, max: 0.5, step: 0.01, default: 0 }
    ], state, () => render());

    ctx.setBadge('Ridge L2 Regularization');
    return {
      tick() { render(); },
      step() { state.lambda = Math.min(0.5, state.lambda + 0.02); render(); },
      render,
      reset() { state.degree = 10; state.lambda = 0; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const cf = solveRidge(state.degree, state.lambda);
        const trE = rmse(train, cf), vaE = rmse(val, cf);
        const passed = state.degree >= 9 && vaE <= 0.25;
        return {
          inputs: { degree: state.degree, lambda: state.lambda },
          metrics: [
            { label: 'Train RMSE', value: trE.toFixed(3) },
            { label: 'Validation RMSE', value: vaE.toFixed(3) },
            { label: 'L2 Penalty λ', value: state.lambda.toFixed(2) },
            { label: 'Deg≥9 & Val≤0.25', value: passed ? 'Regularized ✓' : 'Overfit' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // AI-16: PCA and Dimensionality Reduction
  root.NOVA_SIMS['ai-16-pca'] = (ctx) => {
    const sk = K();
    const state = { angleDeg: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 150);

    // Correlated 2D dataset aligned primarily along ~34 degrees
    const pts = [];
    const phi = (34 * Math.PI) / 180;
    for (let i = 0; i < 36; i++) {
      const u = ((i - 17.5) / 17.5) * 2.2;
      const v = 0.28 * Math.sin(i * 2.7);
      pts.push({
        x: u * Math.cos(phi) - v * Math.sin(phi),
        y: u * Math.sin(phi) + v * Math.cos(phi)
      });
    }

    function varianceForAngle(deg) {
      const rad = (deg * Math.PI) / 180;
      const ux = Math.cos(rad), uy = Math.sin(rad);
      const proj = pts.map(p => p.x * ux + p.y * uy);
      const mean = proj.reduce((a, b) => a + b, 0) / proj.length;
      const varProj = proj.reduce((s, z) => s + (z - mean) ** 2, 0) / proj.length;
      const totalVar = pts.reduce((s, p) => s + p.x * p.x + p.y * p.y, 0) / pts.length;
      return { varProj, totalVar, ratio: (varProj / totalVar) * 100, ux, uy };
    }

    let bestRatio = 0;
    for (let d = 0; d < 180; d++) {
      const r = varianceForAngle(d).ratio;
      if (r > bestRatio) bestRatio = r;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -2.6, 2.6, -2.2, 2.2);
      const st = varianceForAngle(state.angleDeg);

      // Principal axis line
      c.strokeStyle = '#f26b1d'; c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(g.toX(-3 * st.ux), g.toY(-3 * st.uy));
      c.lineTo(g.toX(3 * st.ux), g.toY(3 * st.uy));
      c.stroke();

      pts.forEach(p => {
        const z = p.x * st.ux + p.y * st.uy;
        const px = z * st.ux, py = z * st.uy;
        c.strokeStyle = 'rgba(180,35,24,0.35)'; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(g.toX(p.x), g.toY(p.y)); c.lineTo(g.toX(px), g.toY(py)); c.stroke();
        c.fillStyle = '#1d4fd6';
        c.beginPath(); c.arc(g.toX(p.x), g.toY(p.y), 4.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1b6e42';
        c.beginPath(); c.arc(g.toX(px), g.toY(py), 3.0, 0, Math.PI * 2); c.fill();
      });

      const vCurve = [];
      for (let d = 0; d <= 180; d += 5) vCurve.push({ x: d, y: varianceForAngle(d).ratio });
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Explained Variance % vs Axis Angle θ', color: '#1b6e42', points: vCurve }
      ], { xMin: 0, xMax: 180, yMin: 0, yMax: 100, title: 'Projected Variance Maximization (Eigenvalue PC1)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'angleDeg', label: 'Projection Axis Angle θ (°)', min: 0, max: 180, step: 1, default: 0 },
      { type: 'button', key: 'snapPC1', text: 'Maximize Eigenvalue PC1 (34°)', action: () => { state.angleDeg = 34; render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('Covariance Eigenvector');
    return {
      tick() { render(); },
      step() { state.angleDeg = (state.angleDeg + 4) % 180; render(); },
      render,
      reset() { state.angleDeg = 0; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const st = varianceForAngle(state.angleDeg);
        const rel = (st.ratio / bestRatio) * 100;
        return {
          inputs: { angleDeg: state.angleDeg },
          metrics: [
            { label: 'Projection Angle θ', value: `${state.angleDeg}°` },
            { label: 'Explained Variance', value: `${st.ratio.toFixed(1)}%` },
            { label: 'PC1 Optimal Ratio', value: `${rel.toFixed(1)}%` },
            { label: '≥98% Optimal PC1', value: rel >= 98 ? 'Aligned ✓' : 'Rotate axis' }
          ],
          challengePassed: rel >= 98
        };
      },
      destroy() {}
    };
  };
})(window);
