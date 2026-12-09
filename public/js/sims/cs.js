(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // CS-01: Sorting Algorithms
  root.NOVA_SIMS['cs-01-sorting'] = (ctx) => {
    const sk = K();
    const state = {
      algo: 'Merge', preset: 'Reversed', n: 40, speed: 6,
      arr: [], ops: [], opIdx: 0, comparisons: 0, swaps: 0,
      activeA: -1, activeB: -1, sortedFlags: [], done: false, accum: 0
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 165);

    function makeArray(n, preset) {
      const a = [];
      for (let i = 0; i < n; i++) a.push(Math.round(12 + (88 * (i + 1)) / n));
      if (preset === 'Reversed') a.reverse();
      else if (preset === 'Random') {
        let s = n * 97 + 13;
        for (let i = n - 1; i > 0; i--) {
          s = (s * 1664525 + 1013904223) >>> 0;
          const j = s % (i + 1);
          [a[i], a[j]] = [a[j], a[i]];
        }
      } else if (preset === 'Nearly Sorted') {
        for (let i = 2; i < n; i += 7) [a[i - 1], a[i]] = [a[i], a[i - 1]];
      }
      return a;
    }

    function recordOps(base, algo) {
      const a = base.slice();
      const ops = [];
      const n = a.length;
      if (algo === 'Bubble') {
        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - 1 - i; j++) {
            ops.push({ t: 'cmp', i: j, j: j + 1 });
            if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; ops.push({ t: 'swap', i: j, j: j + 1 }); }
          }
          ops.push({ t: 'mark', i: n - 1 - i });
        }
        ops.push({ t: 'mark', i: 0 });
      } else if (algo === 'Selection') {
        for (let i = 0; i < n; i++) {
          let m = i;
          for (let j = i + 1; j < n; j++) {
            ops.push({ t: 'cmp', i: m, j });
            if (a[j] < a[m]) m = j;
          }
          if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; ops.push({ t: 'swap', i, j: m }); }
          ops.push({ t: 'mark', i });
        }
      } else if (algo === 'Insertion') {
        ops.push({ t: 'mark', i: 0 });
        for (let i = 1; i < n; i++) {
          let j = i;
          while (j > 0) {
            ops.push({ t: 'cmp', i: j - 1, j });
            if (a[j - 1] > a[j]) {
              [a[j - 1], a[j]] = [a[j], a[j - 1]];
              ops.push({ t: 'swap', i: j - 1, j });
              j--;
            } else break;
          }
          ops.push({ t: 'mark', i });
        }
      } else if (algo === 'Merge') {
        function mergeSort(l, r) {
          if (l >= r) return;
          const m = (l + r) >> 1;
          mergeSort(l, m);
          mergeSort(m + 1, r);
          const L = a.slice(l, m + 1), R = a.slice(m + 1, r + 1);
          let i = 0, j = 0, k = l;
          while (i < L.length && j < R.length) {
            ops.push({ t: 'cmp', i: l + i, j: m + 1 + j });
            if (L[i] <= R[j]) { a[k] = L[i++]; ops.push({ t: 'set', i: k, val: a[k] }); }
            else { a[k] = R[j++]; ops.push({ t: 'set', i: k, val: a[k] }); }
            k++;
          }
          while (i < L.length) { a[k] = L[i++]; ops.push({ t: 'set', i: k, val: a[k] }); k++; }
          while (j < R.length) { a[k] = R[j++]; ops.push({ t: 'set', i: k, val: a[k] }); k++; }
        }
        mergeSort(0, n - 1);
        for (let i = 0; i < n; i++) ops.push({ t: 'mark', i });
      } else {
        function qs(l, r) {
          if (l > r) return;
          if (l === r) { ops.push({ t: 'mark', i: l }); return; }
          const mid = (l + r) >> 1;
          [a[mid], a[r]] = [a[r], a[mid]];
          ops.push({ t: 'swap', i: mid, j: r });
          const piv = a[r];
          let p = l;
          for (let j = l; j < r; j++) {
            ops.push({ t: 'cmp', i: j, j: r });
            if (a[j] < piv) {
              if (p !== j) { [a[p], a[j]] = [a[j], a[p]]; ops.push({ t: 'swap', i: p, j }); }
              p++;
            }
          }
          if (p !== r) { [a[p], a[r]] = [a[r], a[p]]; ops.push({ t: 'swap', i: p, j: r }); }
          ops.push({ t: 'mark', i: p });
          qs(l, p - 1); qs(p + 1, r);
        }
        qs(0, n - 1);
      }
      return ops;
    }

    function rebuild() {
      state.arr = makeArray(state.n, state.preset);
      state.ops = recordOps(state.arr, state.algo);
      state.opIdx = 0; state.comparisons = 0; state.swaps = 0;
      state.activeA = -1; state.activeB = -1;
      state.sortedFlags = new Array(state.n).fill(false);
      state.done = false; state.accum = 0;
    }

    function applyOneOp() {
      if (state.opIdx >= state.ops.length) {
        state.done = true; state.activeA = -1; state.activeB = -1;
        state.sortedFlags.fill(true);
        ctx.onRunState(false);
        return false;
      }
      const op = state.ops[state.opIdx++];
      if (op.t === 'cmp') { state.comparisons++; state.activeA = op.i; state.activeB = op.j; }
      else if (op.t === 'swap') {
        state.swaps++; state.activeA = op.i; state.activeB = op.j;
        [state.arr[op.i], state.arr[op.j]] = [state.arr[op.j], state.arr[op.i]];
      } else if (op.t === 'set') {
        state.swaps++; state.activeA = op.i; state.activeB = -1;
        state.arr[op.i] = op.val;
      } else if (op.t === 'mark') {
        state.sortedFlags[op.i] = true;
      }
      if (state.opIdx >= state.ops.length) { state.done = true; state.sortedFlags.fill(true); }
      return true;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const pad = 28, bw = (w - pad * 2) / state.n;
      for (let i = 0; i < state.n; i++) {
        const val = state.arr[i];
        const bh = (val / 105) * (h - 58);
        const x = pad + i * bw, y = h - 26 - bh;
        c.fillStyle = (i === state.activeA || i === state.activeB) ? '#f26b1d'
          : state.sortedFlags[i] ? '#1b6e42' : '#1d4fd6';
        c.fillRect(x + 1, y, Math.max(2, bw - 2), bh);
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.algo} Sort | ${state.preset} (N=${state.n}) | Progress ${Math.round((state.opIdx / Math.max(1, state.ops.length)) * 100)}%`, 16, 20);

      const n2 = [], nlogn = [];
      for (let k = 8; k <= 64; k += 4) {
        n2.push({ x: k, y: (k * (k - 1)) / 2 });
        nlogn.push({ x: k, y: Math.round(k * Math.log2(k)) });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'O(N²) Bubble/Ins', color: '#b42318', points: n2 },
        { label: 'O(N log N) Merge/Quick', color: '#1b6e42', points: nlogn }
      ], { xMin: 8, xMax: 64, yMin: 0, title: 'Theoretical Comparisons vs Array Size N' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'algo', label: 'Algorithm', options: ['Bubble', 'Insertion', 'Selection', 'Merge', 'Quick'], default: 'Merge' },
      { type: 'select', key: 'preset', label: 'Initial Order', options: ['Reversed', 'Random', 'Nearly Sorted'], default: 'Reversed' },
      { type: 'range', key: 'n', label: 'Array Size N', min: 10, max: 60, step: 2, default: 40 },
      { type: 'range', key: 'speed', label: 'Playback Speed', min: 1, max: 20, step: 1, default: 6 },
      { type: 'button', key: 'runAll', text: 'Complete Sort Instantly', action: () => { while (applyOneOp()) {} render(); ctx.notifyChange(); } }
    ], state, () => { rebuild(); render(); });

    rebuild();
    ctx.setBadge('Algorithm Visualizer');
    return {
      tick(dt) {
        state.accum += dt * state.speed * 18;
        while (state.accum >= 1 && !state.done) { applyOneOp(); state.accum -= 1; }
        render();
      },
      step() { applyOneOp(); applyOneOp(); render(); },
      render,
      reset() { rebuild(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const complexity = (state.algo === 'Merge' || state.algo === 'Quick') ? 'O(N log N)' : 'O(N²)';
        const passed = state.done && state.n >= 40 && state.preset === 'Reversed' && state.comparisons < 250;
        return {
          inputs: { algo: state.algo, preset: state.preset, n: state.n },
          metrics: [
            { label: 'Comparisons', value: `${state.comparisons}` },
            { label: 'Swaps / Writes', value: `${state.swaps}` },
            { label: 'Complexity Class', value: complexity },
            { label: 'Status', value: state.done ? 'Sorted ✓' : 'In Progress' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-02: Binary Search
  root.NOVA_SIMS['cs-02-bsearch'] = (ctx) => {
    const sk = K();
    const state = {
      n: 32, target: 45, mode: 'Binary',
      arr: [], lo: 0, hi: 31, mid: -1, linIdx: 0,
      probes: 0, visited: [], foundIdx: -1, finished: false
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 160);

    function initSearch() {
      state.arr = [];
      for (let i = 0; i < state.n; i++) state.arr.push((i + 1) * 3); // multiples of 3: 3, 6, 9, ...
      state.lo = 0; state.hi = state.n - 1; state.mid = -1; state.linIdx = 0;
      state.probes = 0; state.visited = []; state.foundIdx = -1; state.finished = false;
    }

    function stepSearch() {
      if (state.finished) return;
      if (state.mode === 'Binary') {
        if (state.lo > state.hi) { state.finished = true; return; }
        const m = (state.lo + state.hi) >> 1;
        state.mid = m; state.probes++; state.visited.push(m);
        if (state.arr[m] === state.target) { state.foundIdx = m; state.finished = true; }
        else if (state.arr[m] < state.target) state.lo = m + 1;
        else state.hi = m - 1;
        if (state.lo > state.hi && state.foundIdx < 0) state.finished = true;
      } else {
        if (state.linIdx >= state.n) { state.finished = true; return; }
        const idx = state.linIdx++;
        state.mid = idx; state.probes++; state.visited.push(idx);
        if (state.arr[idx] === state.target) { state.foundIdx = idx; state.finished = true; }
        else if (state.arr[idx] > state.target || state.linIdx >= state.n) state.finished = true;
      }
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const cols = Math.min(16, state.n), rows = Math.ceil(state.n / cols);
      const padX = 24, padY = 48, cw = (w - padX * 2) / cols, ch = Math.min(48, (h - padY - 36) / rows);

      for (let i = 0; i < state.n; i++) {
        const r = Math.floor(i / cols), col = i % cols;
        const x = padX + col * cw + 2, y = padY + r * (ch + 10);
        const bw = cw - 4, bh = ch - 4;
        const inRange = state.mode === 'Binary' ? (i >= state.lo && i <= state.hi) : (i >= state.linIdx);
        let fill = inRange ? '#ffffff' : 'rgba(20,20,20,0.08)';
        let stroke = 'rgba(20,20,20,0.25)';
        if (state.visited.includes(i)) fill = 'rgba(29,79,214,0.16)';
        if (i === state.mid) { fill = '#f26b1d'; stroke = '#141414'; }
        if (i === state.foundIdx) { fill = '#1b6e42'; stroke = '#141414'; }

        c.fillStyle = fill; c.strokeStyle = stroke; c.lineWidth = i === state.mid ? 2 : 1;
        c.fillRect(x, y, bw, bh); c.strokeRect(x, y, bw, bh);
        c.fillStyle = (i === state.mid || i === state.foundIdx) ? '#fff' : (inRange ? '#141414' : '#86827a');
        c.font = '600 11px Inter'; c.textAlign = 'center';
        c.fillText(String(state.arr[i]), x + bw / 2, y + bh / 2 + 4);
        c.fillStyle = '#86827a'; c.font = '9px Inter';
        c.fillText(String(i), x + bw / 2, y + bh + 9);
      }

      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      const status = state.finished ? (state.foundIdx >= 0 ? `FOUND at index ${state.foundIdx}` : 'NOT IN ARRAY (Absent Target)')
        : `Searching for ${state.target} [${state.lo}..${state.hi}]`;
      c.fillText(`${state.mode} Search | ${status}`, 18, 24);

      const pBin = [], pLin = [];
      for (let k = 8; k <= 64; k += 4) {
        pBin.push({ x: k, y: Math.ceil(Math.log2(k + 1)) });
        pLin.push({ x: k, y: k });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Worst Binary O(log N)', color: '#1b6e42', points: pBin },
        { label: 'Worst Linear O(N)', color: '#b42318', points: pLin }
      ], { xMin: 8, xMax: 64, yMin: 0, title: 'Worst-Case Probes vs Array Size N' });
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mode', label: 'Search Strategy', options: ['Binary', 'Linear'], default: 'Binary' },
      { type: 'range', key: 'n', label: 'Array Length N', min: 16, max: 64, step: 4, default: 32 },
      { type: 'range', key: 'target', label: 'Target Value (multiples of 3 present)', min: 1, max: 200, step: 1, default: 47 },
      { type: 'button', key: 'runAll', text: 'Finish Search', action: () => { while (!state.finished) stepSearch(); render(); ctx.notifyChange(); } }
    ], state, () => { initSearch(); render(); });

    initSearch();
    ctx.setBadge('Divide & Conquer');
    return {
      tick(dt) {
        acc += dt;
        if (acc >= 0.45 && !state.finished) { acc = 0; stepSearch(); }
        if (state.finished) ctx.onRunState(false);
        render();
      },
      step() { stepSearch(); render(); },
      render,
      reset() { initSearch(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const absent = !state.arr.includes(state.target);
        const passed = state.finished && state.n >= 32 && absent && state.mode === 'Binary' && state.probes <= 6;
        return {
          inputs: { mode: state.mode, n: state.n, target: state.target },
          metrics: [
            { label: 'Probes Used', value: `${state.probes}` },
            { label: 'Active Window', value: state.mode === 'Binary' ? `[${state.lo} .. ${state.hi}]` : `${state.linIdx}..${state.n - 1}` },
            { label: 'log₂(N) Bound', value: `${Math.ceil(Math.log2(state.n + 1))} probes` },
            { label: 'Result', value: state.finished ? (state.foundIdx >= 0 ? `Idx ${state.foundIdx}` : 'Absent') : 'Running' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-03: Recursion and Call Stack
  root.NOVA_SIMS['cs-03-recursion'] = (ctx) => {
    const sk = K();
    const state = {
      fn: 'Fib', n: 7, memoized: false,
      events: [], cursor: 0, nodes: [], stack: [], memoHits: 0, calls: 0, maxDepth: 0, done: false, result: 0
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function buildTrace() {
      const nodes = [];
      const events = [];
      const memo = new Map();
      let nextId = 0;
      let calls = 0, hits = 0, maxD = 0;

      function simFib(k, parentId, depth) {
        const id = nextId++;
        calls++;
        if (depth > maxD) maxD = depth;
        const cached = state.memoized && memo.has(k);
        nodes.push({ id, label: `fib(${k})`, k, parentId, depth, cached, status: 'pending', ret: null, x: 0, y: 0 });
        events.push({ t: 'enter', id, label: `fib(${k})`, cached });
        let ans;
        if (cached) { hits++; ans = memo.get(k); }
        else if (k <= 1) ans = k;
        else { ans = simFib(k - 1, id, depth + 1) + simFib(k - 2, id, depth + 1); if (state.memoized) memo.set(k, ans); }
        events.push({ t: 'exit', id, ret: ans });
        return ans;
      }

      function simFact(k, parentId, depth) {
        const id = nextId++;
        calls++;
        if (depth > maxD) maxD = depth;
        nodes.push({ id, label: `fact(${k})`, k, parentId, depth, cached: false, status: 'pending', ret: null, x: 0, y: 0 });
        events.push({ t: 'enter', id, label: `fact(${k})`, cached: false });
        const ans = k <= 1 ? 1 : k * simFact(k - 1, id, depth + 1);
        events.push({ t: 'exit', id, ret: ans });
        return ans;
      }

      const finalRes = state.fn === 'Fib' ? simFib(state.n, -1, 0) : simFact(state.n, -1, 0);
      // Layout tree by DFS leaf x ordering
      let leafX = 0;
      const children = new Map();
      nodes.forEach(nd => {
        if (!children.has(nd.parentId)) children.set(nd.parentId, []);
        children.get(nd.parentId).push(nd);
      });
      function assignX(id) {
        const ch = children.get(id) || [];
        if (ch.length === 0) { nodes[id].rx = leafX++; return nodes[id].rx; }
        let sum = 0;
        ch.forEach(c => { sum += assignX(c.id); });
        nodes[id].rx = sum / ch.length;
        return nodes[id].rx;
      }
      if (nodes.length) assignX(0);
      const maxLeaf = Math.max(1, leafX - 1);
      nodes.forEach(nd => { nd.nx = nd.rx / maxLeaf; });

      state.nodes = nodes; state.events = events; state.cursor = 0;
      state.stack = []; state.calls = 0; state.memoHits = 0; state.maxDepth = 0;
      state.done = false; state.result = finalRes;
      state._totalCalls = calls; state._totalHits = hits;
    }

    function stepEvent() {
      if (state.cursor >= state.events.length) { state.done = true; ctx.onRunState(false); return false; }
      const ev = state.events[state.cursor++];
      const nd = state.nodes[ev.id];
      if (ev.t === 'enter') {
        nd.status = 'active';
        state.calls++;
        if (ev.cached) state.memoHits++;
        state.stack.push(nd);
        if (state.stack.length > state.maxDepth) state.maxDepth = state.stack.length;
      } else {
        nd.status = 'done';
        nd.ret = ev.ret;
        state.stack.pop();
      }
      if (state.cursor >= state.events.length) state.done = true;
      return true;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const treeW = w - 210, padX = 28, padY = 42;
      const maxD = Math.max(1, ...state.nodes.map(n => n.depth));
      const levelH = Math.min(54, (h - padY - 30) / (maxD + 0.5));

      state.nodes.forEach(nd => {
        if (nd.status === 'pending' && state.cursor > 0) return;
        const x = padX + nd.nx * (treeW - padX * 2);
        const y = padY + nd.depth * levelH;
        nd.px = x; nd.py = y;
        if (nd.parentId >= 0) {
          const p = state.nodes[nd.parentId];
          if (p.px !== undefined) {
            c.strokeStyle = nd.status === 'active' ? '#f26b1d' : 'rgba(20,20,20,0.22)';
            c.lineWidth = 1.5;
            c.beginPath(); c.moveTo(p.px, p.py); c.lineTo(x, y); c.stroke();
          }
        }
      });

      const r = state.nodes.length > 26 ? 11 : 15;
      state.nodes.forEach(nd => {
        if (nd.status === 'pending' && state.cursor > 0) return;
        if (nd.px === undefined) return;
        c.fillStyle = nd.status === 'active' ? '#f26b1d' : nd.cached ? '#1d4fd6' : nd.status === 'done' ? '#1b6e42' : '#e6e2d8';
        c.beginPath(); c.arc(nd.px, nd.py, r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1; c.stroke();
        c.fillStyle = nd.status === 'pending' ? '#141414' : '#fff';
        c.font = `600 ${r > 12 ? 9 : 8}px Inter`; c.textAlign = 'center';
        c.fillText(nd.status === 'done' ? `${nd.k}→${nd.ret}` : `${nd.k}`, nd.px, nd.py + 3);
      });

      // Right pane: Live Call Stack Frames
      const sx = w - 196;
      c.fillStyle = 'rgba(20,20,20,0.04)'; c.fillRect(sx, 14, 182, h - 28);
      c.strokeStyle = 'rgba(20,20,20,0.12)'; c.strokeRect(sx, 14, 182, h - 28);
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText('Call Stack Frames', sx + 12, 34);
      const visStack = state.stack.slice(-9);
      visStack.forEach((f, idx) => {
        const fy = h - 54 - idx * 28;
        c.fillStyle = idx === visStack.length - 1 ? '#f26b1d' : '#fff';
        c.fillRect(sx + 12, fy, 158, 23);
        c.strokeStyle = '#141414'; c.strokeRect(sx + 12, fy, 158, 23);
        c.fillStyle = idx === visStack.length - 1 ? '#fff' : '#141414';
        c.font = '600 11px Inter';
        c.fillText(`${f.label}${f.cached ? ' (memo hit)' : ''}`, sx + 20, fy + 15);
      });

      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.fn}(${state.n}) ${state.memoized ? '[Memoized]' : '[Naive Tree]'} — Calls: ${state.calls}`, 18, 22);
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'fn', label: 'Function', options: ['Fib', 'Factorial'], default: 'Fib' },
      { type: 'range', key: 'n', label: 'Input n', min: 3, max: 8, step: 1, default: 7 },
      { type: 'toggle', key: 'memoized', label: 'Enable Memoization Cache', default: false },
      { type: 'button', key: 'runAll', text: 'Complete Execution', action: () => { while (stepEvent()) {} render(); ctx.notifyChange(); } }
    ], state, () => { buildTrace(); render(); });

    buildTrace();
    ctx.setBadge('Recursion Tree & Stack');
    return {
      tick(dt) {
        acc += dt;
        const interval = state.events.length > 40 ? 0.12 : 0.28;
        while (acc >= interval && !state.done) { acc -= interval; stepEvent(); }
        render();
      },
      step() { stepEvent(); render(); },
      render,
      reset() { buildTrace(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const passed = state.done && state.fn === 'Fib' && state.n === 7 && state.memoized && state.calls <= 15;
        return {
          inputs: { fn: state.fn, n: state.n, memoized: state.memoized },
          metrics: [
            { label: 'Total Calls', value: `${state.calls}` },
            { label: 'Memo Cache Hits', value: `${state.memoHits}` },
            { label: 'Max Stack Depth', value: `${state.maxDepth}` },
            { label: 'Return Value', value: state.done ? `${state.result}` : 'Running...' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-04: Stack Operations (LIFO + RPN Evaluator)
  root.NOVA_SIMS['cs-04-stack'] = (ctx) => {
    const sk = K();
    const state = {
      pushVal: 12,
      rpnExpr: '3 4 + 2 * 10 +',
      stack: [5, 11],
      tokens: [], tokIdx: 0,
      lastOp: 'Initialized [5, 11]', rpnEvaluated: false
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function startRpn() {
      state.tokens = state.rpnExpr.trim().split(/\s+/).filter(Boolean);
      state.tokIdx = 0; state.stack = []; state.rpnEvaluated = false;
      state.lastOp = `Loaded RPN: ${state.tokens.join(' ')}`;
    }

    function stepRpnToken() {
      if (state.tokIdx >= state.tokens.length) return false;
      const tk = state.tokens[state.tokIdx++];
      if (/^-?\d+(\.\d+)?$/.test(tk)) {
        state.stack.push(Number(tk));
        state.lastOp = `PUSH ${tk}`;
      } else if (state.stack.length >= 2) {
        const b = state.stack.pop(), a = state.stack.pop();
        let res = a + b;
        if (tk === '-') res = a - b;
        else if (tk === '*') res = a * b;
        else if (tk === '/') res = b !== 0 ? +(a / b).toFixed(2) : 0;
        state.stack.push(res);
        state.lastOp = `POP ${a}, ${b} → ${a} ${tk} ${b} = ${res} → PUSH`;
      }
      if (state.tokIdx >= state.tokens.length) state.rpnEvaluated = true;
      return true;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const sx = w * 0.34, sw = Math.min(200, w * 0.36), botY = h - 38;
      // Stack bucket walls
      c.strokeStyle = '#141414'; c.lineWidth = 3;
      c.beginPath();
      c.moveTo(sx, 74); c.lineTo(sx, botY); c.lineTo(sx + sw, botY); c.lineTo(sx + sw, 74);
      c.stroke();

      const slotH = 34;
      state.stack.slice(0, 8).forEach((val, idx) => {
        const y = botY - (idx + 1) * (slotH + 4);
        const isTop = idx === state.stack.length - 1;
        c.fillStyle = isTop ? '#f26b1d' : '#1d4fd6';
        c.fillRect(sx + 8, y, sw - 16, slotH);
        c.fillStyle = '#fff'; c.font = '700 14px Inter'; c.textAlign = 'center';
        c.fillText(String(val), sx + sw / 2, y + 22);
        if (isTop) {
          sk.drawArrow(c, sx + sw + 52, y + slotH / 2, sx + sw + 6, y + slotH / 2, '#f26b1d', 2);
          c.fillStyle = '#141414'; c.textAlign = 'left'; c.font = '700 12px Inter';
          c.fillText(`TOP (${idx})`, sx + sw + 58, y + 22);
        }
      });

      if (state.tokens.length) {
        c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
        c.fillText('RPN Token Tape:', 18, 28);
        let tx = 135;
        state.tokens.forEach((tk, i) => {
          c.fillStyle = i < state.tokIdx ? '#1b6e42' : i === state.tokIdx ? '#f26b1d' : '#fff';
          c.fillRect(tx, 12, 32, 24);
          c.strokeStyle = '#141414'; c.lineWidth = 1; c.strokeRect(tx, 12, 32, 24);
          c.fillStyle = i <= state.tokIdx ? '#fff' : '#141414';
          c.textAlign = 'center'; c.fillText(tk, tx + 16, 28);
          tx += 38;
        });
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Last Action: ${state.lastOp}`, 18, h - 12);
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'pushVal', label: 'Value to Push', min: 1, max: 99, step: 1, default: 12 },
      { type: 'button', key: 'push', text: 'Push Value', action: () => { if (state.stack.length < 8) { state.stack.push(state.pushVal); state.lastOp = `PUSH ${state.pushVal}`; } render(); ctx.notifyChange(); } },
      { type: 'button', key: 'pop', text: 'Pop Top', action: () => { if (state.stack.length) { state.lastOp = `POP ${state.stack.pop()}`; } render(); ctx.notifyChange(); } },
      { type: 'text', key: 'rpnExpr', label: 'RPN Expression', default: '3 4 + 2 * 10 +' },
      { type: 'button', key: 'evalRpn', text: 'Evaluate RPN Expression', action: () => { startRpn(); while (stepRpnToken()) {} render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('LIFO Stack & RPN');
    return {
      tick(dt) {
        acc += dt;
        if (state.tokens.length && state.tokIdx < state.tokens.length && acc >= 0.45) {
          acc = 0; stepRpnToken(); render();
        } else if (state.tokens.length && state.tokIdx >= state.tokens.length) {
          ctx.onRunState(false); render();
        } else render();
      },
      step() { if (!state.tokens.length) startRpn(); stepRpnToken(); render(); },
      render,
      reset() { state.stack = [5, 11]; state.tokens = []; state.tokIdx = 0; state.rpnEvaluated = false; state.lastOp = 'Reset [5, 11]'; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const top = state.stack.length ? state.stack[state.stack.length - 1] : null;
        const passed = state.stack.length > 0 && top === 24 && state.rpnEvaluated;
        return {
          inputs: { rpnExpr: state.rpnExpr, pushVal: state.pushVal },
          metrics: [
            { label: 'Stack Size', value: `${state.stack.length} / 8` },
            { label: 'Top Element', value: top !== null ? `${top}` : 'Empty' },
            { label: 'Stack Contents', value: `[${state.stack.join(', ')}]` },
            { label: 'RPN Evaluated', value: state.rpnEvaluated ? 'Complete ✓' : 'Idle' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-05: Queue and Circular Queue
  root.NOVA_SIMS['cs-05-queue'] = (ctx) => {
    const sk = K();
    const CAP = 8;
    const state = { nextVal: 101, buf: new Array(CAP).fill(null), head: 0, tail: 0, count: 0, lastOp: 'Empty Queue' };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function enqueue(v) {
      if (state.count >= CAP) { state.lastOp = 'Queue Full (Overflow Prevented)'; return false; }
      const idx = state.tail;
      state.buf[idx] = v;
      state.tail = (state.tail + 1) % CAP;
      state.count++;
      state.nextVal++;
      state.lastOp = `ENQUEUE(${v}) @ slot ${idx} → tail=${state.tail}`;
      return true;
    }

    function dequeue() {
      if (state.count <= 0) { state.lastOp = 'Queue Empty (Underflow Prevented)'; return false; }
      const idx = state.head;
      const v = state.buf[idx];
      state.buf[idx] = null;
      state.head = (state.head + 1) % CAP;
      state.count--;
      state.lastOp = `DEQUEUE() = ${v} from slot ${idx} → head=${state.head}`;
      return true;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const cx = w * 0.34, cy = h * 0.54, rOut = Math.min(w * 0.25, h * 0.36), rIn = rOut * 0.52;

      for (let i = 0; i < CAP; i++) {
        const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / CAP;
        const a1 = a0 + (2 * Math.PI) / CAP - 0.04;
        const occ = state.buf[i] !== null;
        c.beginPath();
        c.arc(cx, cy, rOut, a0, a1);
        c.arc(cx, cy, rIn, a1, a0, true);
        c.closePath();
        c.fillStyle = occ ? (i === state.head ? '#1b6e42' : '#1d4fd6') : '#fff';
        c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1.5; c.stroke();

        const am = (a0 + a1) / 2, rm = (rOut + rIn) / 2;
        const tx = cx + rm * Math.cos(am), ty = cy + rm * Math.sin(am);
        c.fillStyle = occ ? '#fff' : '#86827a'; c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(occ ? String(state.buf[i]) : `[${i}]`, tx, ty + 4);
      }

      // Center label
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'center';
      c.fillText(`Count: ${state.count}/${CAP}`, cx, cy - 4);
      c.font = '600 11px Inter'; c.fillStyle = '#f26b1d';
      c.fillText(`head=${state.head}  tail=${state.tail}`, cx, cy + 14);

      // Right linear array backing strip
      const rx = w * 0.65, rw = w * 0.3;
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText('Backing Array & Pointers', rx, 34);
      for (let i = 0; i < CAP; i++) {
        const y = 48 + i * 31;
        c.fillStyle = state.buf[i] !== null ? '#1d4fd6' : '#fff';
        c.fillRect(rx, y, 76, 25);
        c.strokeStyle = '#141414'; c.strokeRect(rx, y, 76, 25);
        c.fillStyle = state.buf[i] !== null ? '#fff' : '#141414';
        c.font = '600 11px Inter'; c.fillText(`[${i}] ${state.buf[i] ?? '—'}`, rx + 8, y + 17);
        const ptrs = [];
        if (i === state.head) ptrs.push('HEAD');
        if (i === state.tail) ptrs.push('TAIL');
        if (ptrs.length) {
          c.fillStyle = '#f26b1d'; c.font = '700 11px Inter';
          c.fillText(`← ${ptrs.join(', ')}`, rx + 84, y + 17);
        }
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.fillText(state.lastOp, 18, h - 12);
    }

    let acc = 0, stepToggle = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'nextVal', label: 'Next Enqueue Value', min: 10, max: 999, step: 1, default: 101 },
      { type: 'button', key: 'enq', text: 'Enqueue', action: () => { enqueue(state.nextVal); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'deq', text: 'Dequeue', action: () => { dequeue(); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'wrapPreset', text: 'Trigger Wrap-Around Demo', action: () => {
        state.buf = new Array(CAP).fill(null); state.head = 0; state.tail = 0; state.count = 0;
        for (let k = 0; k < 6; k++) enqueue(10 + k);
        for (let k = 0; k < 5; k++) dequeue();
        for (let k = 0; k < 4; k++) enqueue(50 + k);
        render(); ctx.notifyChange();
      } }
    ], state, () => render());

    enqueue(10); enqueue(20); enqueue(30);
    ctx.setBadge('Ring Buffer O(1)');
    return {
      tick(dt) {
        acc += dt;
        if (acc >= 0.7) {
          acc = 0;
          if (stepToggle % 3 === 0) dequeue();
          else enqueue(state.nextVal);
          stepToggle++;
        }
        render();
      },
      step() { enqueue(state.nextVal); render(); },
      render,
      reset() { state.buf = new Array(CAP).fill(null); state.head = 0; state.tail = 0; state.count = 0; enqueue(10); enqueue(20); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const wrapped = state.count >= 4 && state.tail < state.head;
        return {
          inputs: { capacity: CAP, nextVal: state.nextVal },
          metrics: [
            { label: 'Active Count', value: `${state.count} / ${CAP}` },
            { label: 'Head Index', value: `${state.head}` },
            { label: 'Tail Index', value: `${state.tail}` },
            { label: 'Wrap-Around State', value: wrapped ? 'Wrapped (tail < head) ✓' : 'Linear' }
          ],
          challengePassed: wrapped
        };
      },
      destroy() {}
    };
  };

  // CS-06: Linked List
  root.NOVA_SIMS['cs-06-linkedlist'] = (ctx) => {
    const sk = K();
    const state = { val: 42, nodes: [10, 20, 30, 40], highlight: -1, reversedDone: false, msg: 'Initial 4-node list' };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const n = state.nodes.length;
      const boxW = Math.min(72, (w - 100) / Math.max(4, n + 0.5) - 24);
      const startX = 48, cy = h * 0.5;

      c.fillStyle = '#1b6e42'; c.font = '700 12px Inter'; c.textAlign = 'center';
      c.fillText('HEAD', startX + boxW / 2, cy - 38);
      sk.drawArrow(c, startX + boxW / 2, cy - 32, startX + boxW / 2, cy - 19, '#1b6e42', 2);

      state.nodes.forEach((v, idx) => {
        const x = startX + idx * (boxW + 26);
        const y = cy - 18;
        c.fillStyle = idx === state.highlight ? '#f26b1d' : '#fff';
        c.fillRect(x, y, boxW * 0.65, 36);
        c.fillStyle = '#e8e4da';
        c.fillRect(x + boxW * 0.65, y, boxW * 0.35, 36);
        c.strokeStyle = '#141414'; c.lineWidth = 1.5;
        c.strokeRect(x, y, boxW, 36);
        c.beginPath(); c.moveTo(x + boxW * 0.65, y); c.lineTo(x + boxW * 0.65, y + 36); c.stroke();

        c.fillStyle = idx === state.highlight ? '#fff' : '#141414';
        c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(String(v), x + boxW * 0.32, y + 22);
        c.fillStyle = '#86827a'; c.font = '10px Inter';
        c.fillText('•', x + boxW * 0.82, y + 22);

        if (idx < n - 1) {
          sk.drawArrow(c, x + boxW * 0.85, cy, x + boxW + 24, cy, '#1d4fd6', 2);
        } else {
          sk.drawArrow(c, x + boxW * 0.85, cy, x + boxW + 26, cy, '#b42318', 2);
          c.fillStyle = '#b42318'; c.font = '700 11px Inter'; c.textAlign = 'left';
          c.fillText('NULL', x + boxW + 30, cy + 4);
        }
      });

      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Singly Linked List (${n} nodes) | ${state.msg}`, 18, 26);
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'val', label: 'Node Value', min: 1, max: 99, step: 1, default: 42 },
      { type: 'button', key: 'insHead', text: 'Insert Head (O(1))', action: () => { if (state.nodes.length < 8) { state.nodes.unshift(state.val); state.highlight = 0; state.msg = `Prepended ${state.val}`; } render(); ctx.notifyChange(); } },
      { type: 'button', key: 'insTail', text: 'Insert Tail', action: () => { if (state.nodes.length < 8) { state.nodes.push(state.val); state.highlight = state.nodes.length - 1; state.msg = `Appended ${state.val}`; } render(); ctx.notifyChange(); } },
      { type: 'button', key: 'delTail', text: 'Delete Head', action: () => { if (state.nodes.length > 0) { const rm = state.nodes.shift(); state.highlight = -1; state.msg = `Removed ${rm}`; } render(); ctx.notifyChange(); } },
      { type: 'button', key: 'rev', text: 'Reverse List In-Place', action: () => { state.nodes.reverse(); state.reversedDone = true; state.highlight = 0; state.msg = 'Reversed pointers prev ← curr'; render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('Pointer Chain Lab');
    return {
      tick(dt) {
        acc += dt;
        if (acc >= 0.4 && state.nodes.length) { acc = 0; state.highlight = (state.highlight + 1) % state.nodes.length; }
        render();
      },
      step() { if (state.nodes.length) state.highlight = (state.highlight + 1) % state.nodes.length; render(); },
      render,
      reset() { state.nodes = [10, 20, 30, 40]; state.reversedDone = false; state.highlight = -1; state.msg = 'Reset 4-node list'; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const passed = state.nodes.length >= 5 && state.reversedDone;
        return {
          inputs: { val: state.val },
          metrics: [
            { label: 'Node Count', value: `${state.nodes.length}` },
            { label: 'Head Value', value: state.nodes.length ? `${state.nodes[0]}` : 'NULL' },
            { label: 'List Order', value: state.nodes.join(' → ') },
            { label: 'In-Place Reversal', value: state.reversedDone ? 'Completed ✓' : 'Not yet' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-07: Binary Search Tree
  root.NOVA_SIMS['cs-07-bst'] = (ctx) => {
    const sk = K();
    const state = { val: 45, root: null, count: 0, height: -1, lastPath: [], inorder: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function insertNode(node, v, path) {
      if (!node) return { v, left: null, right: null };
      path.push(node.v);
      if (v < node.v) node.left = insertNode(node.left, v, path);
      else if (v > node.v) node.right = insertNode(node.right, v, path);
      return node;
    }
    function calcMetrics(node) {
      if (!node) return { count: 0, h: -1 };
      const L = calcMetrics(node.left), R = calcMetrics(node.right);
      return { count: 1 + L.count + R.count, h: 1 + Math.max(L.h, R.h) };
    }
    function traverseInorder(node, out) {
      if (!node) return;
      traverseInorder(node.left, out); out.push(node.v); traverseInorder(node.right, out);
    }
    function refreshMeta() {
      const m = calcMetrics(state.root);
      state.count = m.count; state.height = m.h;
      state.inorder = []; traverseInorder(state.root, state.inorder);
    }
    function loadPreset(arr) {
      state.root = null; state.lastPath = [];
      arr.forEach(v => { state.root = insertNode(state.root, v, []); });
      refreshMeta();
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      function drawNode(nd, x, y, dx, depth) {
        if (!nd) return;
        const ny = y + 54;
        if (nd.left) {
          c.strokeStyle = 'rgba(20,20,20,0.3)'; c.lineWidth = 1.6;
          c.beginPath(); c.moveTo(x, y); c.lineTo(x - dx, ny); c.stroke();
          drawNode(nd.left, x - dx, ny, dx * 0.52, depth + 1);
        }
        if (nd.right) {
          c.strokeStyle = 'rgba(20,20,20,0.3)'; c.lineWidth = 1.6;
          c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, ny); c.stroke();
          drawNode(nd.right, x + dx, ny, dx * 0.52, depth + 1);
        }
        const hi = state.lastPath.includes(nd.v);
        c.fillStyle = hi ? '#f26b1d' : '#1d4fd6';
        c.beginPath(); c.arc(x, y, 16, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1.4; c.stroke();
        c.fillStyle = '#fff'; c.font = '700 11px Inter'; c.textAlign = 'center';
        c.fillText(String(nd.v), x, y + 4);
      }
      if (state.root) drawNode(state.root, w * 0.5, 52, Math.min(160, w * 0.22), 0);
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Inorder (Sorted): [${state.inorder.join(', ')}]`, 18, h - 14);
      c.fillText(`BST Height = ${state.height} | Nodes = ${state.count}`, 18, 22);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'val', label: 'Key to Insert/Search', min: 5, max: 95, step: 5, default: 45 },
      { type: 'button', key: 'ins', text: 'Insert Key', action: () => { const p = []; state.root = insertNode(state.root, state.val, p); state.lastPath = [...p, state.val]; refreshMeta(); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'balanced', text: 'Load Balanced 7-Node [40,20,60,10,30,50,70]', action: () => { loadPreset([40, 20, 60, 10, 30, 50, 70]); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'skew', text: 'Load Skewed Insert Order [10..70]', action: () => { loadPreset([10, 20, 30, 40, 50, 60, 70]); render(); ctx.notifyChange(); } }
    ], state, () => render());

    loadPreset([40, 20, 60, 10]);
    ctx.setBadge('Binary Search Tree');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { loadPreset([40, 20, 60, 10]); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const passed = state.count >= 7 && state.height <= 2;
        return {
          inputs: { val: state.val },
          metrics: [
            { label: 'Node Count', value: `${state.count}` },
            { label: 'Tree Height', value: `${state.height}` },
            { label: 'Optimal log₂(N)', value: `${Math.floor(Math.log2(Math.max(1, state.count)))}` },
            { label: 'Balanced 7-Node ≤2', value: passed ? 'Achieved ✓' : 'No' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-08: AVL Tree (Self-Balancing Rotations + Balance Factors)
  root.NOVA_SIMS['cs-08-avl'] = (ctx) => {
    const sk = K();
    const state = { val: 25, root: null, count: 0, height: -1, rotations: { LL: 0, RR: 0, LR: 0, RL: 0 }, lastLog: 'Initialized' };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    const ht = (n) => (n ? n.h : 0);
    const upd = (n) => { n.h = 1 + Math.max(ht(n.l), ht(n.r)); return n; };
    const bf = (n) => (n ? ht(n.l) - ht(n.r) : 0);

    function rotR(y) {
      const x = y.l, T2 = x.r;
      x.r = y; y.l = T2;
      upd(y); upd(x);
      return x;
    }
    function rotL(x) {
      const y = x.r, T2 = y.l;
      y.l = x; x.r = T2;
      upd(x); upd(y);
      return y;
    }
    function insertAVL(node, k) {
      if (!node) return { k, l: null, r: null, h: 1 };
      if (k < node.k) node.l = insertAVL(node.l, k);
      else if (k > node.k) node.r = insertAVL(node.r, k);
      else return node;
      upd(node);
      const b = bf(node);
      if (b > 1 && k < node.l.k) { state.rotations.LL++; state.lastLog = `LL Rotation @ ${node.k}`; return rotR(node); }
      if (b < -1 && k > node.r.k) { state.rotations.RR++; state.lastLog = `RR Rotation @ ${node.k}`; return rotL(node); }
      if (b > 1 && k > node.l.k) { state.rotations.LR++; state.lastLog = `LR Double Rotation @ ${node.k}`; node.l = rotL(node.l); return rotR(node); }
      if (b < -1 && k < node.r.k) { state.rotations.RL++; state.lastLog = `RL Double Rotation @ ${node.k}`; node.r = rotR(node.r); return rotL(node); }
      return node;
    }
    function countNodes(n) { return n ? 1 + countNodes(n.l) + countNodes(n.r) : 0; }
    function loadKeys(keys) {
      state.root = null; state.rotations = { LL: 0, RR: 0, LR: 0, RL: 0 }; state.lastLog = 'Fresh tree';
      keys.forEach(k => { state.root = insertAVL(state.root, k); });
      state.count = countNodes(state.root);
      state.height = state.root ? state.root.h - 1 : -1;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      function drawN(nd, x, y, dx) {
        if (!nd) return;
        const ny = y + 54;
        if (nd.l) { c.strokeStyle = 'rgba(20,20,20,0.3)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - dx, ny); c.stroke(); drawN(nd.l, x - dx, ny, dx * 0.52); }
        if (nd.r) { c.strokeStyle = 'rgba(20,20,20,0.3)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, ny); c.stroke(); drawN(nd.r, x + dx, ny, dx * 0.52); }
        const b = bf(nd);
        c.fillStyle = Math.abs(b) > 0 ? '#1d4fd6' : '#1b6e42';
        c.beginPath(); c.arc(x, y, 16, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1.4; c.stroke();
        c.fillStyle = '#fff'; c.font = '700 11px Inter'; c.textAlign = 'center';
        c.fillText(String(nd.k), x, y + 4);
        c.fillStyle = '#f26b1d'; c.font = '700 9px Inter';
        c.fillText(`bf:${b >= 0 ? '+' + b : b}`, x, y - 20);
      }
      if (state.root) drawN(state.root, w * 0.5, 58, Math.min(165, w * 0.22));
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Last Event: ${state.lastLog}`, 18, 22);
      c.fillText(`Rotations — LL:${state.rotations.LL}  RR:${state.rotations.RR}  LR:${state.rotations.LR}  RL:${state.rotations.RL}`, 18, h - 12);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'val', label: 'Key to Insert', min: 1, max: 99, step: 1, default: 25 },
      { type: 'button', key: 'ins', text: 'Insert & Auto-Balance', action: () => {
        state.root = insertAVL(state.root, state.val);
        state.count = countNodes(state.root); state.height = state.root ? state.root.h - 1 : -1;
        render(); ctx.notifyChange();
      } },
      { type: 'button', key: 'lr7', text: 'Demo LR Rotation + 7 Nodes', action: () => { loadKeys([50, 20, 60, 10, 30, 70, 25]); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'rl7', text: 'Demo RL Rotation + 7 Nodes', action: () => { loadKeys([30, 10, 60, 5, 45, 70, 50]); render(); ctx.notifyChange(); } }
    ], state, () => render());

    loadKeys([30, 15, 45]);
    ctx.setBadge('Self-Balancing AVL');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { loadKeys([30, 15, 45]); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const dbl = state.rotations.LR + state.rotations.RL;
        const passed = state.count >= 7 && dbl >= 1;
        return {
          inputs: { val: state.val },
          metrics: [
            { label: 'Nodes / Height', value: `${state.count} / ${state.height}` },
            { label: 'Single (LL/RR)', value: `${state.rotations.LL + state.rotations.RR}` },
            { label: 'Double (LR/RL)', value: `${dbl}` },
            { label: 'Invariant |bf| ≤ 1', value: 'Maintained ✓' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-09: Hashing and Collision Resolution
  root.NOVA_SIMS['cs-09-hashing'] = (ctx) => {
    const sk = K();
    const M = 13;
    const state = {
      strategy: 'Double',
      keyInput: 27,
      buckets: [],
      inserted: [],
      probeCounts: [],
      lastMsg: 'Ready'
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    function resetTable() {
      state.buckets = Array.from({ length: M }, () => []);
      state.inserted = []; state.probeCounts = []; state.lastMsg = 'Cleared 13-slot table';
    }

    function insertKey(k) {
      if (state.inserted.includes(k)) { state.lastMsg = `Key ${k} already present`; return; }
      if (state.strategy !== 'Chaining' && state.inserted.length >= M) { state.lastMsg = 'Open-address table full'; return; }
      const h1 = k % M;
      let probes = 1;
      if (state.strategy === 'Chaining') {
        probes = 1 + state.buckets[h1].length;
        state.buckets[h1].push(k);
        state.lastMsg = `h(${k})=${h1} chained (${probes} ops)`;
      } else {
        const step = state.strategy === 'Double' ? (7 - (k % 7)) : 1;
        let idx = h1;
        while (state.buckets[idx].length > 0 && probes <= M) {
          idx = (idx + step) % M;
          probes++;
        }
        state.buckets[idx].push(k);
        state.lastMsg = `Key ${k}: h1=${h1}, step=${step} → slot ${idx} (${probes} probes)`;
      }
      state.inserted.push(k);
      state.probeCounts.push(probes);
    }

    function loadMultiplesBatch() {
      resetTable();
      // 10 keys (alpha = 10/13 = 0.77) including multiples of 13 that collide heavily in Linear probing
      [13, 26, 39, 52, 65, 14, 27, 40, 5, 18].forEach(insertKey);
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const bw = (w - 40) / M;
      for (let i = 0; i < M; i++) {
        const x = 20 + i * bw, y = 46;
        c.fillStyle = '#141414'; c.font = '700 10px Inter'; c.textAlign = 'center';
        c.fillText(`[${i}]`, x + bw / 2, y - 6);
        const items = state.buckets[i];
        if (!items.length) {
          c.fillStyle = '#fff'; c.fillRect(x + 2, y, bw - 4, 40);
          c.strokeStyle = 'rgba(20,20,20,0.22)'; c.strokeRect(x + 2, y, bw - 4, 40);
          c.fillStyle = '#86827a'; c.font = '10px Inter'; c.fillText('—', x + bw / 2, y + 24);
        } else {
          items.forEach((kv, j) => {
            const cy = y + j * 36;
            c.fillStyle = j > 0 ? '#f26b1d' : '#1d4fd6';
            c.fillRect(x + 2, cy, bw - 4, 32);
            c.fillStyle = '#fff'; c.font = '700 11px Inter';
            c.fillText(String(kv), x + bw / 2, cy + 20);
          });
        }
      }
      const alpha = state.inserted.length / M;
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.strategy} | Load α = ${(alpha * 100).toFixed(0)}% (${state.inserted.length}/${M}) | ${state.lastMsg}`, 18, 22);

      const linCurve = [], dblCurve = [];
      for (let a = 0.1; a <= 0.92; a += 0.05) {
        linCurve.push({ x: +a.toFixed(2), y: 0.5 * (1 + 1 / Math.pow(1 - a, 2)) });
        dblCurve.push({ x: +a.toFixed(2), y: -Math.log(1 - a) / a });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Linear Probing Unsuccessful', color: '#b42318', points: linCurve },
        { label: 'Double Hashing Theoretical', color: '#1b6e42', points: dblCurve }
      ], { xMin: 0.1, xMax: 0.9, yMin: 1, title: 'Expected Probes vs Load Factor α' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'strategy', label: 'Collision Strategy', options: ['Linear', 'Double', 'Chaining'], default: 'Double' },
      { type: 'range', key: 'keyInput', label: 'Key k to Insert', min: 1, max: 120, step: 1, default: 27 },
      { type: 'button', key: 'ins', text: 'Insert Key', action: () => { insertKey(state.keyInput); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'batch', text: 'Insert 10 Colliding Keys (α=0.77)', action: () => { loadMultiplesBatch(); render(); ctx.notifyChange(); } }
    ], state, () => { const prev = state.inserted.slice(); resetTable(); prev.forEach(insertKey); render(); });

    resetTable();
    [13, 26, 5, 18].forEach(insertKey);
    ctx.setBadge('Hash Table Probing');
    return {
      tick() { render(); },
      step() { insertKey((state.keyInput + state.inserted.length * 13) % 119 + 1); render(); },
      render,
      reset() { resetTable(); [13, 26, 5, 18].forEach(insertKey); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const alpha = state.inserted.length / M;
        const avgProbes = state.probeCounts.length ? state.probeCounts.reduce((a, b) => a + b, 0) / state.probeCounts.length : 0;
        const passed = state.inserted.length > 0 && alpha >= 0.70 && state.strategy === 'Double' && avgProbes <= 3.0;
        return {
          inputs: { strategy: state.strategy, keyInput: state.keyInput },
          metrics: [
            { label: 'Load Factor α', value: `${alpha.toFixed(2)}` },
            { label: 'Avg Probes', value: `${avgProbes.toFixed(2)}` },
            { label: 'Inserted Keys', value: `${state.inserted.length} / ${M}` },
            { label: 'α≥0.70 & ≤3 Probes', value: passed ? 'Passed ✓' : 'Keep probing' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-10: BFS and DFS
  root.NOVA_SIMS['cs-10-bfs-dfs'] = (ctx) => {
    const sk = K();
    const ROWS = 9, COLS = 15;
    const state = {
      algo: 'BFS', wallPreset: '12 Walls',
      walls: new Set(), frontier: [], visited: new Set(), parent: new Map(), path: [],
      start: [4, 1], goal: [4, 13], found: false, finished: false, expanded: 0
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function buildWalls(preset) {
      state.walls.clear();
      const base = [[2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [7, 9], [8, 9]];
      if (preset === '12 Walls') base.forEach(([r, c]) => state.walls.add(`${r},${c}`));
      else if (preset === 'Open Maze') base.slice(0, 6).forEach(([r, c]) => state.walls.add(`${r},${c}`));
    }

    function resetSearch() {
      buildWalls(state.wallPreset);
      const skKey = `${state.start[0]},${state.start[1]}`;
      state.frontier = [skKey]; state.visited = new Set([skKey]);
      state.parent = new Map(); state.path = [];
      state.found = false; state.finished = false; state.expanded = 0;
    }

    function stepSearch() {
      if (state.finished) return false;
      if (!state.frontier.length) { state.finished = true; return false; }
      const cur = state.algo === 'BFS' ? state.frontier.shift() : state.frontier.pop();
      state.expanded++;
      const gKey = `${state.goal[0]},${state.goal[1]}`;
      if (cur === gKey) {
        state.found = true; state.finished = true;
        let k = gKey; const p = [];
        while (k) { p.unshift(k); k = state.parent.get(k); }
        state.path = p;
        return false;
      }
      const [r, col] = cur.split(',').map(Number);
      const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = col + dc;
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
        const nk = `${nr},${nc}`;
        if (state.walls.has(nk) || state.visited.has(nk)) continue;
        state.visited.add(nk);
        state.parent.set(nk, cur);
        state.frontier.push(nk);
      }
      return true;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const padX = 24, padY = 38;
      const cw = (w - padX * 2) / COLS, ch = (h - padY - 18) / ROWS;
      const pathSet = new Set(state.path), frontSet = new Set(state.frontier);
      const sKey = `${state.start[0]},${state.start[1]}`, gKey = `${state.goal[0]},${state.goal[1]}`;

      for (let r = 0; r < ROWS; r++) {
        for (let col = 0; col < COLS; col++) {
          const k = `${r},${col}`;
          const x = padX + col * cw, y = padY + r * ch;
          let fill = '#fff';
          if (state.walls.has(k)) fill = '#141414';
          else if (k === sKey) fill = '#1b6e42';
          else if (k === gKey) fill = '#b42318';
          else if (pathSet.has(k)) fill = '#f26b1d';
          else if (frontSet.has(k)) fill = 'rgba(242,107,29,0.35)';
          else if (state.visited.has(k)) fill = 'rgba(29,79,214,0.2)';
          c.fillStyle = fill; c.fillRect(x + 1, y + 1, cw - 2, ch - 2);
          c.strokeStyle = 'rgba(20,20,20,0.16)'; c.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
        }
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.algo} (${state.algo === 'BFS' ? 'Queue FIFO' : 'Stack LIFO'}) | Walls: ${state.walls.size} | Path Length: ${state.path.length || '—'}`, 24, 22);
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'algo', label: 'Traversal Mode', options: ['BFS', 'DFS'], default: 'BFS' },
      { type: 'select', key: 'wallPreset', label: 'Obstacle Layout', options: ['12 Walls', 'Open Maze'], default: '12 Walls' },
      { type: 'button', key: 'solve', text: 'Solve Instantly', action: () => { while (stepSearch()) {} render(); ctx.notifyChange(); } }
    ], state, () => { resetSearch(); render(); });

    resetSearch();
    ctx.setBadge('Graph Search BFS/DFS');
    return {
      tick(dt) { acc += dt; while (acc >= 0.045 && !state.finished) { acc -= 0.045; stepSearch(); } if (state.finished) ctx.onRunState(false); render(); },
      step() { stepSearch(); render(); },
      render,
      reset() { resetSearch(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const passed = state.found && state.algo === 'BFS' && state.walls.size >= 10;
        return {
          inputs: { algo: state.algo, wallPreset: state.wallPreset },
          metrics: [
            { label: 'Nodes Expanded', value: `${state.expanded}` },
            { label: 'Frontier Size', value: `${state.frontier.length}` },
            { label: 'Path Steps', value: state.path.length ? `${state.path.length - 1}` : '—' },
            { label: 'Shortest Guarantee', value: state.algo === 'BFS' ? 'Optimal ✓' : 'Non-Optimal' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-11: Dijkstra and A* Algorithms
  root.NOVA_SIMS['cs-11-dijkstra'] = (ctx) => {
    const sk = K();
    const ROWS = 10, COLS = 16;
    const state = { algo: 'A*', heuristicW: 1.0, open: [], closed: new Set(), gScore: new Map(), parent: new Map(), path: [], pathCost: 0, expansions: 0, found: false, finished: false };
    const start = [5, 1], goal = [5, 14];
    const walls = new Set(['2,7', '3,7', '4,7', '5,7', '6,7', '7,7', '8,7', '2,10', '3,10', '4,10']);
    const mud = new Set(['1,7', '1,8', '1,9', '6,10', '7,10', '8,10']);
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function hCost(r, c) { return state.algo === 'Dijkstra' ? 0 : state.heuristicW * (Math.abs(r - goal[0]) + Math.abs(c - goal[1])); }
    function resetAStar() {
      const skKey = `${start[0]},${start[1]}`;
      state.open = [{ k: skKey, f: hCost(start[0], start[1]) }];
      state.closed = new Set(); state.gScore = new Map([[skKey, 0]]);
      state.parent = new Map(); state.path = []; state.pathCost = 0;
      state.expansions = 0; state.found = false; state.finished = false;
    }

    function stepAStar() {
      if (state.finished) return false;
      while (state.open.length) {
        state.open.sort((a, b) => a.f - b.f);
        const cur = state.open.shift().k;
        if (state.closed.has(cur)) continue;
        state.closed.add(cur); state.expansions++;
        const gKey = `${goal[0]},${goal[1]}`;
        if (cur === gKey) {
          state.found = true; state.finished = true;
          state.pathCost = state.gScore.get(gKey);
          let k = gKey; const p = [];
          while (k) { p.unshift(k); k = state.parent.get(k); }
          state.path = p;
          return false;
        }
        const [r, col] = cur.split(',').map(Number);
        for (const [dr, dc] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) {
          const nr = r + dr, nc = col + dc;
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
          const nk = `${nr},${nc}`;
          if (walls.has(nk) || state.closed.has(nk)) continue;
          const stepW = mud.has(nk) ? 4 : 1;
          const ng = state.gScore.get(cur) + stepW;
          if (ng < (state.gScore.get(nk) ?? Infinity)) {
            state.gScore.set(nk, ng);
            state.parent.set(nk, cur);
            state.open.push({ k: nk, f: ng + hCost(nr, nc) });
          }
        }
        return true;
      }
      state.finished = true;
      return false;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const padX = 22, padY = 38, cw = (w - padX * 2) / COLS, ch = (h - padY - 16) / ROWS;
      const pSet = new Set(state.path), oSet = new Set(state.open.map(o => o.k));
      const sKey = `${start[0]},${start[1]}`, gKey = `${goal[0]},${goal[1]}`;
      for (let r = 0; r < ROWS; r++) {
        for (let col = 0; col < COLS; col++) {
          const k = `${r},${col}`, x = padX + col * cw, y = padY + r * ch;
          let fill = mud.has(k) ? '#d9cbb3' : '#fff';
          if (walls.has(k)) fill = '#141414';
          else if (k === sKey) fill = '#1b6e42';
          else if (k === gKey) fill = '#b42318';
          else if (pSet.has(k)) fill = '#f26b1d';
          else if (oSet.has(k)) fill = 'rgba(242,107,29,0.35)';
          else if (state.closed.has(k)) fill = 'rgba(29,79,214,0.22)';
          c.fillStyle = fill; c.fillRect(x + 1, y + 1, cw - 2, ch - 2);
          c.strokeStyle = 'rgba(20,20,20,0.15)'; c.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
        }
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.algo} (f = g + ${state.algo === 'Dijkstra' ? '0' : state.heuristicW.toFixed(1)}·h) | Expanded: ${state.expansions} | Cost: ${state.pathCost || '—'}`, 22, 22);
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'algo', label: 'Pathfinder', options: ['Dijkstra', 'A*'], default: 'A*' },
      { type: 'range', key: 'heuristicW', label: 'Heuristic Weight w (≤1 is admissible)', min: 0, max: 2.5, step: 0.25, default: 1.0 },
      { type: 'button', key: 'runAll', text: 'Solve Instantly', action: () => { while (stepAStar()) {} render(); ctx.notifyChange(); } }
    ], state, () => { resetAStar(); render(); });

    resetAStar();
    ctx.setBadge('Weighted Pathfinding');
    return {
      tick(dt) { acc += dt; while (acc >= 0.045 && !state.finished) { acc -= 0.045; stepAStar(); } if (state.finished) ctx.onRunState(false); render(); },
      step() { stepAStar(); render(); },
      render,
      reset() { resetAStar(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const isOptimal = state.algo === 'Dijkstra' || (state.heuristicW <= 1.0 && state.found);
        const passed = state.found && state.algo === 'A*' && state.expansions <= 45 && isOptimal;
        return {
          inputs: { algo: state.algo, heuristicW: state.heuristicW },
          metrics: [
            { label: 'Nodes Expanded', value: `${state.expansions}` },
            { label: 'Path Cost g', value: state.found ? `${state.pathCost}` : '—' },
            { label: 'Optimal Admissible', value: isOptimal ? 'Yes ✓' : 'Over-weighted' },
            { label: 'Goal Reached', value: state.found ? 'Yes ✓' : 'Running' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-12: CPU Scheduling
  root.NOVA_SIMS['cs-12-scheduling'] = (ctx) => {
    const sk = K();
    const state = { algo: 'FCFS', quantum: 2, timeline: [], results: [], avgWT: 0, avgTAT: 0, cursor: 0, maxT: 0 };
    const procs = [
      { id: 'P1', arr: 0, burst: 8, col: '#1d4fd6' },
      { id: 'P2', arr: 1, burst: 2, col: '#1b6e42' },
      { id: 'P3', arr: 2, burst: 1, col: '#f26b1d' },
      { id: 'P4', arr: 3, burst: 3, col: '#7c3aed' }
    ];
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function computeSchedule() {
      const rem = procs.map(p => ({ ...p, rem: p.burst, finish: 0 }));
      const timeline = [];
      let t = 0, completed = 0;
      const rrQ = []; const inQ = new Set();

      while (completed < rem.length) {
        const avail = rem.filter(p => p.arr <= t && p.rem > 0);
        if (!avail.length) { timeline.push({ id: 'IDLE', col: '#d4d0c5', t0: t, t1: t + 1 }); t++; continue; }

        if (state.algo === 'FCFS') {
          avail.sort((a, b) => a.arr - b.arr);
          const p = avail[0];
          timeline.push({ id: p.id, col: p.col, t0: t, t1: t + p.rem });
          t += p.rem; p.rem = 0; p.finish = t; completed++;
        } else if (state.algo === 'SJF') {
          avail.sort((a, b) => a.burst - b.burst || a.arr - b.arr);
          const p = avail[0];
          timeline.push({ id: p.id, col: p.col, t0: t, t1: t + p.rem });
          t += p.rem; p.rem = 0; p.finish = t; completed++;
        } else if (state.algo === 'SRTF') {
          avail.sort((a, b) => a.rem - b.rem || a.arr - b.arr);
          const p = avail[0];
          const last = timeline[timeline.length - 1];
          if (last && last.id === p.id) last.t1++;
          else timeline.push({ id: p.id, col: p.col, t0: t, t1: t + 1 });
          t++; p.rem--;
          if (p.rem === 0) { p.finish = t; completed++; }
        } else {
          rem.filter(p => p.arr <= t && p.rem > 0 && !inQ.has(p.id)).forEach(p => { rrQ.push(p); inQ.add(p.id); });
          const p = rrQ.shift();
          const slice = Math.min(state.quantum, p.rem);
          timeline.push({ id: p.id, col: p.col, t0: t, t1: t + slice });
          t += slice; p.rem -= slice;
          rem.filter(x => x.arr <= t && x.rem > 0 && !inQ.has(x.id)).forEach(x => { rrQ.push(x); inQ.add(x.id); });
          if (p.rem > 0) rrQ.push(p);
          else { p.finish = t; completed++; }
        }
      }
      state.timeline = timeline;
      state.maxT = t;
      state.results = rem.map(p => {
        const tat = p.finish - p.arr;
        return { id: p.id, arr: p.arr, burst: p.burst, finish: p.finish, tat, wt: tat - p.burst, col: p.col };
      });
      state.avgWT = state.results.reduce((s, r) => s + r.wt, 0) / state.results.length;
      state.avgTAT = state.results.reduce((s, r) => s + r.tat, 0) / state.results.length;
      state.cursor = t;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const pad = 24, gw = w - pad * 2;
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`CPU Gantt Chart — ${state.algo}${state.algo === 'Round Robin' ? ` (q=${state.quantum}ms)` : ''}`, pad, 26);

      state.timeline.forEach(seg => {
        if (seg.t0 >= state.cursor) return;
        const end = Math.min(seg.t1, state.cursor);
        const x0 = pad + (seg.t0 / state.maxT) * gw;
        const x1 = pad + (end / state.maxT) * gw;
        c.fillStyle = seg.col; c.fillRect(x0, 44, Math.max(2, x1 - x0 - 1), 44);
        c.fillStyle = '#fff'; c.font = '700 11px Inter'; c.textAlign = 'center';
        if (x1 - x0 > 18) c.fillText(seg.id, (x0 + x1) / 2, 70);
        c.fillStyle = '#86827a'; c.font = '10px Inter';
        c.fillText(`${seg.t0}`, x0, 102);
      });
      c.fillStyle = '#86827a'; c.textAlign = 'right';
      c.fillText(`${state.maxT}ms`, pad + gw, 102);

      // Process Table
      const ty = 132;
      c.fillStyle = '#141414'; c.font = '700 11px Inter'; c.textAlign = 'left';
      c.fillText('Process    Arrival    Burst    Finish    Turnaround    Waiting', pad, ty);
      state.results.forEach((r, i) => {
        const y = ty + 24 + i * 26;
        c.fillStyle = r.col; c.fillRect(pad, y - 10, 10, 10);
        c.fillStyle = '#141414'; c.font = '600 11px Inter';
        c.fillText(`${r.id}           ${r.arr}ms        ${r.burst}ms      ${r.finish}ms         ${r.tat}ms            ${r.wt}ms`, pad + 18, y);
      });
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'algo', label: 'Scheduler Policy', options: ['FCFS', 'SJF', 'SRTF', 'Round Robin'], default: 'FCFS' },
      { type: 'range', key: 'quantum', label: 'RR Time Quantum (ms)', min: 1, max: 6, step: 1, default: 2 }
    ], state, () => { computeSchedule(); render(); });

    computeSchedule();
    ctx.setBadge('OS Scheduler Lab');
    return {
      tick(dt) {
        if (state.cursor < state.maxT) { acc += dt * 3; while (acc >= 1 && state.cursor < state.maxT) { state.cursor++; acc--; } }
        render();
      },
      step() { state.cursor = Math.min(state.maxT, state.cursor + 1); render(); },
      render,
      reset() { state.cursor = 0; computeSchedule(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const finished = state.cursor >= state.maxT;
        return {
          inputs: { algo: state.algo, quantum: state.quantum },
          metrics: [
            { label: 'Avg Waiting Time', value: `${state.avgWT.toFixed(2)} ms` },
            { label: 'Avg Turnaround', value: `${state.avgTAT.toFixed(2)} ms` },
            { label: 'Total Span', value: `${state.maxT} ms` },
            { label: 'Avg WT < 4.0ms', value: (finished && state.avgWT < 4.0) ? 'Passed ✓' : 'Convoy Effect' }
          ],
          challengePassed: finished && state.avgWT < 4.0
        };
      },
      destroy() {}
    };
  };

  // CS-13: Operating System Deadlocks (Banker's Algorithm)
  root.NOVA_SIMS['cs-13-deadlock'] = (ctx) => {
    const sk = K();
    const state = { scenario: 'Unsafe Deadlock', allocB: 2, isSafe: false, checked: false, safeSeq: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function evaluateBanker() {
      const total = [10, 5, 7];
      const alloc = [
        [0, 1, 0],
        [2, 0, 0],
        [3, state.allocB, 2],
        [2, 1, 1]
      ];
      const max = [
        [7, 5, 3],
        [3, 2, 2],
        [9, 0 + state.allocB + 2, 2],
        [2, 2, 2]
      ];
      if (state.scenario === 'Unsafe Deadlock') {
        max[2] = [9, 6, 4]; // High need creates deadlock if P3/P2 blocked
      }
      const need = max.map((m, i) => m.map((v, r) => Math.max(0, v - alloc[i][r])));
      const used = [0, 1, 2].map(r => alloc.reduce((s, row) => s + row[r], 0));
      const avail = total.map((t, r) => t - used[r]);
      const work = avail.slice();
      const finish = [false, false, false, false];
      const seq = [];
      let progress = true;
      while (progress && seq.length < 4) {
        progress = false;
        for (let i = 0; i < 4; i++) {
          if (!finish[i] && need[i].every((nv, r) => nv <= work[r])) {
            for (let r = 0; r < 3; r++) work[r] += alloc[i][r];
            finish[i] = true;
            seq.push(`P${i}`);
            progress = true;
          }
        }
      }
      state.isSafe = seq.length === 4;
      state.safeSeq = seq;
      state.checked = true;
      return { alloc, max, need, avail };
    }

    let cachedData = evaluateBanker();

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const { alloc, need, avail } = cachedData;
      c.fillStyle = state.isSafe ? '#1b6e42' : '#b42318';
      c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(state.isSafe ? `SAFE STATE — Sequence: ${state.safeSeq.join(' → ')}` : `UNSAFE / DEADLOCK RISK — Partial: [${state.safeSeq.join(', ')}]`, 20, 26);

      c.fillStyle = '#141414'; c.font = '600 12px Inter';
      c.fillText(`Available Resources [A, B, C] = [${avail.join(', ')}]`, 20, 48);

      // Draw matrix + RAG nodes
      for (let i = 0; i < 4; i++) {
        const y = 78 + i * 52;
        const done = state.safeSeq.includes(`P${i}`);
        c.fillStyle = done ? '#1b6e42' : '#b42318';
        c.beginPath(); c.arc(44, y + 14, 18, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff'; c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(`P${i}`, 44, y + 18);

        c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
        c.fillText(`Alloc: [${alloc[i].join(', ')}]   Need: [${need[i].join(', ')}]`, 80, y + 18);
      }

      // Draw Resource boxes on right
      const rx = w * 0.62;
      ['R-A (10)', 'R-B (5)', 'R-C (7)'].forEach((lbl, r) => {
        const y = 80 + r * 68;
        c.fillStyle = '#fff'; c.fillRect(rx, y, 118, 42);
        c.strokeStyle = '#141414'; c.lineWidth = 1.5; c.strokeRect(rx, y, 118, 42);
        c.fillStyle = '#141414'; c.font = '700 11px Inter'; c.textAlign = 'center';
        c.fillText(`${lbl} Avail:${avail[r]}`, rx + 59, y + 25);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'scenario', label: 'Allocation Scenario', options: ['Unsafe Deadlock', 'Safe Allocation'], default: 'Unsafe Deadlock' },
      { type: 'range', key: 'allocB', label: 'P2 Held Units of R-B', min: 0, max: 3, step: 1, default: 2 },
      { type: 'button', key: 'runBanker', text: "Run Banker's Safety Check", action: () => { cachedData = evaluateBanker(); render(); ctx.notifyChange(); } }
    ], state, () => { cachedData = evaluateBanker(); render(); });

    ctx.setBadge("Banker's Algorithm");
    return {
      tick() { render(); },
      step() { cachedData = evaluateBanker(); render(); },
      render,
      reset() { state.scenario = 'Unsafe Deadlock'; state.allocB = 2; cachedData = evaluateBanker(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const passed = state.checked && state.isSafe && state.safeSeq.length === 4;
        return {
          inputs: { scenario: state.scenario, allocB: state.allocB },
          metrics: [
            { label: 'Available [A,B,C]', value: `[${cachedData.avail.join(', ')}]` },
            { label: 'Safety Status', value: state.isSafe ? 'SAFE ✓' : 'UNSAFE' },
            { label: 'Safe Sequence', value: state.safeSeq.length ? state.safeSeq.join('→') : 'None' },
            { label: 'Processes Cleared', value: `${state.safeSeq.length} / 4` }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-14: Virtual Memory and Page Replacement
  root.NOVA_SIMS['cs-14-vmem'] = (ctx) => {
    const sk = K();
    const state = { algo: 'FIFO', frames: 3, preset: 'Belady', stepIdx: 0, steps: [], faults: 0, hits: 0, finished: false };
    const strings = {
      Belady: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
      Locality: [1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 4]
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    function simulateAll(algo, frames, ref) {
      let mem = [], lastUsed = new Map(), faults = 0, hits = 0;
      const trace = [];
      ref.forEach((pg, idx) => {
        const hit = mem.includes(pg);
        if (hit) hits++;
        else {
          faults++;
          if (mem.length < frames) mem.push(pg);
          else if (algo === 'FIFO') { mem.shift(); mem.push(pg); }
          else if (algo === 'LRU') {
            let lruIdx = 0, oldest = Infinity;
            mem.forEach((m, mi) => { const u = lastUsed.get(m) ?? -1; if (u < oldest) { oldest = u; lruIdx = mi; } });
            mem[lruIdx] = pg;
          } else {
            let optIdx = 0, farthest = -1;
            mem.forEach((m, mi) => {
              const nxt = ref.indexOf(m, idx + 1);
              const dist = nxt === -1 ? Infinity : nxt;
              if (dist > farthest) { farthest = dist; optIdx = mi; }
            });
            mem[optIdx] = pg;
          }
        }
        lastUsed.set(pg, idx);
        trace.push({ pg, hit, mem: mem.slice() });
      });
      return { trace, faults, hits };
    }

    function rebuild() {
      const ref = strings[state.preset];
      const sim = simulateAll(state.algo, state.frames, ref);
      state.steps = sim.trace;
      state.stepIdx = ref.length;
      state.faults = sim.faults; state.hits = sim.hits;
      state.finished = true;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const ref = strings[state.preset];
      const cols = ref.length, pad = 26, cw = (w - pad * 2) / cols;
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.algo} Replacement | ${state.frames} Frames | String: ${ref.join(', ')}`, pad, 22);

      for (let i = 0; i < state.stepIdx; i++) {
        const st = state.steps[i], x = pad + i * cw;
        c.fillStyle = st.hit ? '#1b6e42' : '#b42318';
        c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(String(st.pg), x + cw / 2, 46);
        c.font = '700 9px Inter';
        c.fillText(st.hit ? 'HIT' : 'FLT', x + cw / 2, 60);

        for (let f = 0; f < state.frames; f++) {
          const y = 72 + f * 38;
          c.fillStyle = st.hit ? 'rgba(27,110,66,0.12)' : '#fff';
          c.fillRect(x + 3, y, cw - 6, 32);
          c.strokeStyle = 'rgba(20,20,20,0.28)'; c.strokeRect(x + 3, y, cw - 6, 32);
          c.fillStyle = '#141414'; c.font = '700 12px Inter';
          c.fillText(st.mem[f] !== undefined ? String(st.mem[f]) : '—', x + cw / 2, y + 21);
        }
      }

      const refArr = strings[state.preset];
      const fifoPts = [], optPts = [];
      for (let fc = 2; fc <= 6; fc++) {
        fifoPts.push({ x: fc, y: simulateAll('FIFO', fc, refArr).faults });
        optPts.push({ x: fc, y: simulateAll('Optimal', fc, refArr).faults });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'FIFO Faults', color: '#b42318', points: fifoPts },
        { label: 'Optimal Faults', color: '#1b6e42', points: optPts }
      ], { xMin: 2, xMax: 6, yMin: 4, title: 'Page Faults vs Frame Count (Belady Anomaly)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'algo', label: 'Replacement Policy', options: ['FIFO', 'LRU', 'Optimal'], default: 'FIFO' },
      { type: 'select', key: 'preset', label: 'Reference String', options: ['Belady', 'Locality'], default: 'Belady' },
      { type: 'range', key: 'frames', label: 'Physical Frames', min: 2, max: 5, step: 1, default: 3 }
    ], state, () => { rebuild(); render(); });

    rebuild();
    ctx.setBadge('Page Replacement Lab');
    return {
      tick() { render(); },
      step() { state.stepIdx = (state.stepIdx % strings[state.preset].length) + 1; render(); },
      render,
      reset() { rebuild(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const passed = state.finished && state.preset === 'Belady' && state.frames === 4 && state.faults <= 8;
        return {
          inputs: { algo: state.algo, frames: state.frames, preset: state.preset },
          metrics: [
            { label: 'Page Faults', value: `${state.faults}` },
            { label: 'Page Hits', value: `${state.hits}` },
            { label: 'Hit Ratio', value: `${Math.round((state.hits / strings[state.preset].length) * 100)}%` },
            { label: 'Belady 4-Frame ≤8', value: passed ? 'Passed ✓' : 'Keep tuning' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-15: Database Normalization and Transactions
  root.NOVA_SIMS['cs-15-db-norm'] = (ctx) => {
    const sk = K();
    const state = { normLevel: '1NF', isolation: 'Read Uncommitted', txActive: true };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function analyzeDB() {
      const schemaAnomalies = state.normLevel === '1NF' ? 2 : state.normLevel === '2NF' ? 1 : 0;
      const isoAnom = state.isolation === 'Read Uncommitted' ? 3 : state.isolation === 'Read Committed' ? 2 : state.isolation === 'Repeatable Read' ? 1 : 0;
      return {
        anomalies: schemaAnomalies + isoAnom,
        acidScore: 100 - (schemaAnomalies * 15 + isoAnom * 20),
        tables: state.normLevel === '1NF' ? ['Enrollment(StudentID, CourseID, StudentName, DeptName, DeptRoom)']
          : state.normLevel === '2NF' ? ['Students(StudentID, StudentName)', 'Courses(CourseID, DeptName, DeptRoom)', 'Enrollment(StudentID, CourseID)']
            : ['Students(StudentID, StudentName)', 'Departments(DeptName, DeptRoom)', 'Courses(CourseID, DeptName)', 'Enrollment(StudentID, CourseID)']
      };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const info = analyzeDB();
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`Relational Schema: ${state.normLevel}   |   Isolation Level: ${state.isolation}`, 20, 26);

      // Draw decomposed tables
      info.tables.forEach((tbl, i) => {
        const y = 48 + i * 44;
        c.fillStyle = state.normLevel === '3NF' ? 'rgba(27,110,66,0.12)' : 'rgba(242,107,29,0.14)';
        c.fillRect(20, y, w - 40, 34);
        c.strokeStyle = state.normLevel === '3NF' ? '#1b6e42' : '#f26b1d';
        c.lineWidth = 1.5; c.strokeRect(20, y, w - 40, 34);
        c.fillStyle = '#141414'; c.font = '600 11px Inter';
        c.fillText(tbl, 32, y + 21);
      });

      // Transaction lock / schedule timeline
      const sy = h - 98;
      c.fillStyle = '#141414'; c.font = '700 12px Inter';
      c.fillText('Concurrent T1 / T2 Transaction Schedule:', 20, sy);
      const issues = [];
      if (state.isolation === 'Read Uncommitted') issues.push('Dirty Read possible');
      if (state.isolation === 'Read Uncommitted' || state.isolation === 'Read Committed') issues.push('Non-Repeatable Read');
      if (state.isolation !== 'Serializable') issues.push('Phantom Read risk');
      c.fillStyle = info.anomalies === 0 ? '#1b6e42' : '#b42318';
      c.font = '600 12px Inter';
      c.fillText(issues.length ? `Concurrency Warnings: ${issues.join(' • ')}` : 'Serializable Lock Guarantee: Zero ACID Anomalies ✓', 20, sy + 24);
      c.fillStyle = '#86827a';
      c.fillText(state.normLevel === '3NF' ? 'No partial or transitive functional dependencies ✓' : 'Schema Anomaly: Update/Deletion redundancy present', 20, sy + 46);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'normLevel', label: 'Normal Form', options: ['1NF', '2NF', '3NF'], default: '1NF' },
      { type: 'select', key: 'isolation', label: 'SQL Isolation Level', options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], default: 'Read Uncommitted' }
    ], state, () => render());

    ctx.setBadge('Schema & ACID Lab');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.normLevel = '1NF'; state.isolation = 'Read Uncommitted'; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const info = analyzeDB();
        const passed = state.normLevel === '3NF' && state.isolation === 'Serializable' && info.anomalies === 0;
        return {
          inputs: { normLevel: state.normLevel, isolation: state.isolation },
          metrics: [
            { label: 'Table Count', value: `${info.tables.length}` },
            { label: 'Active Anomalies', value: `${info.anomalies}` },
            { label: 'ACID Integrity', value: `${info.acidScore}%` },
            { label: '3NF + Serializable', value: passed ? 'Verified ✓' : 'Vulnerable' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // CS-16: SQL Query Execution and Indexing
  root.NOVA_SIMS['cs-16-sql-index'] = (ctx) => {
    const sk = K();
    const state = { rowLog10: 5, method: 'Full Table Scan', selectivityPct: 0.1 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    function computeIO() {
      const rows = Math.round(Math.pow(10, state.rowLog10));
      const rowsPerPage = 100;
      const totalPages = Math.ceil(rows / rowsPerPage);
      const fanout = 100;
      const height = Math.max(1, Math.ceil(Math.log(Math.max(2, rows)) / Math.log(fanout)));
      const matches = Math.max(1, Math.round(rows * (state.selectivityPct / 100)));
      let pageReads = totalPages;
      if (state.method === 'B+ Tree Index') {
        pageReads = height + Math.min(matches, 6);
      } else if (state.method === 'Covering Index') {
        pageReads = height;
      }
      const ms = +(pageReads * 0.08).toFixed(2);
      return { rows, totalPages, height, pageReads, ms };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const io = computeIO();
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`SELECT * FROM events WHERE user_id = 42819   (${io.rows.toLocaleString()} rows)`, 20, 26);

      // Draw B+ Tree levels
      const cx = w * 0.5;
      for (let lvl = 0; lvl < io.height; lvl++) {
        const y = 52 + lvl * 48;
        const count = Math.min(5, Math.pow(2, lvl));
        const span = Math.min(w - 80, count * 92);
        for (let b = 0; b < count; b++) {
          const bx = cx - span / 2 + (b + 0.5) * (span / count) - 34;
          const active = (state.method !== 'Full Table Scan' && b === Math.floor(count / 2)) || state.method === 'Full Table Scan';
          c.fillStyle = active ? (state.method === 'Full Table Scan' ? '#b42318' : '#1b6e42') : '#fff';
          c.fillRect(bx, y, 68, 26);
          c.strokeStyle = '#141414'; c.strokeRect(bx, y, 68, 26);
          c.fillStyle = active ? '#fff' : '#141414'; c.font = '600 10px Inter'; c.textAlign = 'center';
          c.fillText(lvl === 0 ? 'Root Page' : lvl === io.height - 1 ? 'Leaf Page' : `Node L${lvl}`, bx + 34, y + 17);
        }
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Plan: ${state.method} | B+ Tree Height: ${io.height} | Page I/O Reads: ${io.pageReads.toLocaleString()}`, 20, h - 14);

      const scanPts = [], idxPts = [];
      for (let p = 3; p <= 7; p++) {
        const r = Math.pow(10, p);
        scanPts.push({ x: p, y: +Math.log10(r / 100).toFixed(2) });
        idxPts.push({ x: p, y: +Math.log10(Math.ceil(Math.log(r) / Math.log(100)) + 1).toFixed(2) });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'log₁₀(Full Scan Pages)', color: '#b42318', points: scanPts },
        { label: 'log₁₀(B+ Tree Index Pages)', color: '#1b6e42', points: idxPts }
      ], { xMin: 3, xMax: 7, yMin: 0, title: 'Log₁₀ Page Reads vs Table Scale (10³ to 10⁷ Rows)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'method', label: 'Query Execution Plan', options: ['Full Table Scan', 'B+ Tree Index', 'Covering Index'], default: 'Full Table Scan' },
      { type: 'range', key: 'rowLog10', label: 'Table Rows Exponent (10^k)', min: 3, max: 7, step: 1, default: 5 },
      { type: 'range', key: 'selectivityPct', label: 'Query Selectivity %', min: 0.001, max: 1, step: 0.05, default: 0.001 }
    ], state, () => render());

    ctx.setBadge('Query Planner & B+ Tree');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.rowLog10 = 5; state.method = 'Full Table Scan'; state.selectivityPct = 0.001; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const io = computeIO();
        const passed = io.rows >= 10000000 && state.method !== 'Full Table Scan' && io.pageReads <= 10;
        return {
          inputs: { rowLog10: state.rowLog10, method: state.method, selectivityPct: state.selectivityPct },
          metrics: [
            { label: 'Table Rows', value: io.rows.toLocaleString() },
            { label: 'Page Reads', value: io.pageReads.toLocaleString() },
            { label: 'Est. Latency', value: `${io.ms} ms` },
            { label: '10M Rows ≤10 Reads', value: passed ? 'Indexed ✓' : 'Too many I/Os' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };
})(window);
