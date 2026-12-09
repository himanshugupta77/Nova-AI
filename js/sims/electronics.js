(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // EL-01: Digital Logic Gates
  root.NOVA_SIMS['el-01-gates'] = (ctx) => {
    const sk = K();
    const state = { gate: 'AND', a: true, b: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function evalGate(g, a, b) {
      const A = a ? 1 : 0, B = b ? 1 : 0;
      if (g === 'AND') return A & B;
      if (g === 'OR') return A | B;
      if (g === 'NAND') return (A & B) ^ 1;
      if (g === 'NOR') return (A | B) ^ 1;
      if (g === 'XOR') return A ^ B;
      return (A ^ B) ^ 1; // XNOR
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const out = evalGate(state.gate, state.a, state.b);
      const gx = w * 0.34, gy = h * 0.48;

      // Wires A and B
      const drawWire = (x1, y1, x2, y2, high) => {
        c.strokeStyle = high ? '#1b6e42' : '#86827a';
        c.lineWidth = high ? 3.2 : 2;
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      };
      drawWire(70, gy - 24, gx - 42, gy - 24, state.a);
      drawWire(70, gy + 24, gx - 42, gy + 24, state.b);
      drawWire(gx + 54, gy, w * 0.56, gy, !!out);

      // Gate Body Box + Symbol
      c.fillStyle = '#fff'; c.strokeStyle = '#141414'; c.lineWidth = 2.4;
      c.fillRect(gx - 42, gy - 44, 86, 88); c.strokeRect(gx - 42, gy - 44, 86, 88);
      if (state.gate.startsWith('N') || state.gate === 'XNOR') {
        c.beginPath(); c.arc(gx + 49, gy, 5, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      c.fillStyle = '#141414'; c.font = '700 15px Inter'; c.textAlign = 'center';
      c.fillText(state.gate, gx + 1, gy + 5);

      // Input badges & Output LED
      [['A', state.a, gy - 24], ['B', state.b, gy + 24]].forEach(([lbl, val, yy]) => {
        c.fillStyle = val ? '#1b6e42' : '#fff';
        c.beginPath(); c.arc(48, yy, 16, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1.6; c.stroke();
        c.fillStyle = val ? '#fff' : '#141414'; c.font = '700 12px Inter';
        c.fillText(`${lbl}=${val ? 1 : 0}`, 48, yy + 4);
      });
      c.fillStyle = out ? '#f26b1d' : '#e6e2d8';
      c.beginPath(); c.arc(w * 0.58, gy, 19, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.stroke();
      c.fillStyle = out ? '#fff' : '#141414'; c.font = '700 12px Inter';
      c.fillText(`Q=${out}`, w * 0.58, gy + 4);

      // Truth Table on right
      const tx = w * 0.68, ty = 64;
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText(`${state.gate} Truth Table`, tx, ty);
      c.fillText('A   B   |   Q', tx, ty + 24);
      [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([aa, bb], i) => {
        const y = ty + 52 + i * 28;
        const q = evalGate(state.gate, aa, bb);
        const active = aa === (state.a ? 1 : 0) && bb === (state.b ? 1 : 0);
        if (active) {
          c.fillStyle = 'rgba(242,107,29,0.22)';
          c.fillRect(tx - 8, y - 15, 118, 22);
        }
        c.fillStyle = '#141414'; c.font = active ? '700 12px Inter' : '500 12px Inter';
        c.fillText(`${aa}   ${bb}   |   ${q}`, tx, y);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'gate', label: 'Logic Gate', options: ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], default: 'AND' },
      { type: 'toggle', key: 'a', label: 'Input A (HIGH = 1)', default: true },
      { type: 'toggle', key: 'b', label: 'Input B (HIGH = 1)', default: false }
    ], state, () => render());

    ctx.setBadge('Digital Gate Bench');
    return {
      tick() { render(); },
      step() { state.b = !state.b; render(); },
      render,
      reset() { state.gate = 'AND'; state.a = true; state.b = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const out = evalGate(state.gate, state.a, state.b);
        const eqTest = state.gate === 'XNOR' && ((state.a ? 1 : 0) === (state.b ? 1 : 0)) && out === 1;
        return {
          inputs: { gate: state.gate, a: state.a, b: state.b },
          metrics: [
            { label: 'Selected Gate', value: state.gate },
            { label: 'Inputs (A, B)', value: `(${state.a ? 1 : 0}, ${state.b ? 1 : 0})` },
            { label: 'Output Q', value: `${out} (${out ? 'HIGH 5V' : 'LOW 0V'})` },
            { label: 'XNOR Equality (A=B)', value: eqTest ? 'Matched ✓' : 'Select XNOR & A=B' }
          ],
          challengePassed: eqTest
        };
      },
      destroy() {}
    };
  };

  // EL-02: Boolean Algebra (3-Variable K-Map Simplifier)
  root.NOVA_SIMS['el-02-boolean'] = (ctx) => {
    const sk = K();
    // 3-variable K-Map rows: A in [0,1], cols BC in [00, 01, 11, 10] (indices [0,1,3,2] and [4,5,7,6])
    const state = {
      preset: 'Mixed 2-Term',
      cells: [0, 1, 0, 1, 0, 0, 1, 0] // m0..m7
    };
    const presets = {
      'Mixed 2-Term': [1, 1, 0, 0, 0, 1, 0, 0],
      'Full Quad Row (m4..m7)': [0, 0, 0, 0, 1, 1, 1, 1],
      'Quad Column C=1 (m1,m3,m5,m7)': [0, 1, 0, 1, 0, 1, 0, 1],
      'Checkerboard (XOR)': [0, 1, 1, 0, 1, 0, 0, 1]
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function simplifyKMap(c) {
      const minterms = [];
      for (let i = 0; i < 8; i++) if (c[i]) minterms.push(i);
      const count = minterms.length;
      if (count === 0) return { expr: '0', literals: 0, quads: 0 };
      if (count === 8) return { expr: '1', literals: 0, quads: 1 };
      // Check 4-cell quads (1-literal terms)
      const quadGroups = [
        { idx: [0, 1, 2, 3], lbl: "A'" },
        { idx: [4, 5, 6, 7], lbl: 'A' },
        { idx: [0, 1, 4, 5], lbl: "B'" },
        { idx: [2, 3, 6, 7], lbl: 'B' },
        { idx: [0, 2, 4, 6], lbl: "C'" },
        { idx: [1, 3, 5, 7], lbl: 'C' }
      ];
      for (const q of quadGroups) {
        if (q.idx.every(i => c[i]) && count === 4) {
          return { expr: q.lbl, literals: 1, quads: 1 };
        }
      }
      // General SOP literal estimate
      const covered = new Set();
      const terms = [];
      quadGroups.forEach(q => {
        if (q.idx.every(i => c[i])) {
          terms.push(q.lbl);
          q.idx.forEach(i => covered.add(i));
        }
      });
      const pairs = [
        { idx: [0, 1], lbl: "A'B'" }, { idx: [2, 3], lbl: "A'B" }, { idx: [4, 5], lbl: "AB'" }, { idx: [6, 7], lbl: 'AB' },
        { idx: [0, 2], lbl: "A'C'" }, { idx: [1, 3], lbl: "A'C" }, { idx: [4, 6], lbl: "AC'" }, { idx: [5, 7], lbl: 'AC' },
        { idx: [0, 4], lbl: "B'C'" }, { idx: [1, 5], lbl: "B'C" }, { idx: [2, 6], lbl: "BC'" }, { idx: [3, 7], lbl: 'BC' }
      ];
      pairs.forEach(p => {
        if (p.idx.every(i => c[i]) && p.idx.some(i => !covered.has(i))) {
          terms.push(p.lbl);
          p.idx.forEach(i => covered.add(i));
        }
      });
      minterms.forEach(m => {
        if (!covered.has(m)) terms.push(`m${m}`);
      });
      return { expr: terms.join(' + '), literals: terms.length * 2, quads: 0 };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const simp = simplifyKMap(state.cells);
      const ox = 110, oy = 76, cw = 84, ch = 64;
      const colOrder = [0, 1, 3, 2], colLbl = ['00', '01', '11', '10'];

      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'center';
      c.fillText('A \\ BC', ox - 36, oy - 16);
      colLbl.forEach((lbl, ci) => c.fillText(lbl, ox + ci * cw + cw / 2, oy - 16));
      ['A=0', 'A=1'].forEach((lbl, ri) => c.fillText(lbl, ox - 36, oy + ri * ch + ch / 2 + 4));

      for (let r = 0; r < 2; r++) {
        for (let ci = 0; ci < 4; ci++) {
          const idx = r * 4 + colOrder[ci];
          const val = state.cells[idx];
          const x = ox + ci * cw, y = oy + r * ch;
          c.fillStyle = val ? '#1b6e42' : '#fff';
          c.fillRect(x, y, cw - 4, ch - 4);
          c.strokeStyle = '#141414'; c.lineWidth = 1.6; c.strokeRect(x, y, cw - 4, ch - 4);
          c.fillStyle = val ? '#fff' : '#141414'; c.font = '700 18px Inter';
          c.fillText(String(val), x + cw / 2 - 2, y + ch / 2 + 6);
          c.font = '10px Inter'; c.fillStyle = val ? 'rgba(255,255,255,0.8)' : '#86827a';
          c.fillText(`m${idx}`, x + cw - 18, y + ch - 10);
        }
      }
      c.fillStyle = '#141414'; c.font = '700 14px Inter'; c.textAlign = 'left';
      c.fillText(`Simplified SOP:  F(A,B,C) = ${simp.expr}`, 24, h - 22);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'preset', label: 'Minterm Preset', options: Object.keys(presets), default: 'Mixed 2-Term' },
      { type: 'button', key: 'loadQuad', text: 'Form 4-Minterm Quad (F = A)', action: () => { state.preset = 'Full Quad Row (m4..m7)'; state.cells = presets['Full Quad Row (m4..m7)'].slice(); render(); ctx.notifyChange(); } }
    ], state, () => { state.cells = presets[state.preset].slice(); render(); });

    state.cells = presets['Mixed 2-Term'].slice();
    ctx.setBadge('Karnaugh Map Simplifier');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.preset = 'Mixed 2-Term'; state.cells = presets['Mixed 2-Term'].slice(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const simp = simplifyKMap(state.cells);
        const minCount = state.cells.filter(Boolean).length;
        const passed = minCount === 4 && simp.quads === 1 && simp.literals === 1;
        return {
          inputs: { preset: state.preset },
          metrics: [
            { label: 'Active Minterms', value: `${minCount} / 8` },
            { label: 'Minimized SOP', value: simp.expr },
            { label: 'Literal Count', value: `${simp.literals}` },
            { label: '4-Minterm 1-Literal Quad', value: passed ? 'Simplified ✓' : 'Select Quad' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-03: Half Adder
  root.NOVA_SIMS['el-03-half-adder'] = (ctx) => {
    const sk = K();
    const state = { a: true, b: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const A = state.a ? 1 : 0, B = state.b ? 1 : 0;
      const sum = A ^ B, carry = A & B;

      const drawWire = (x1, y1, x2, y2, hi) => {
        c.strokeStyle = hi ? '#1b6e42' : '#86827a'; c.lineWidth = hi ? 3 : 2;
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      };
      drawWire(76, 95, 220, 95, A);
      drawWire(76, 185, 220, 185, B);
      drawWire(150, 95, 150, 172, A); drawWire(150, 172, 220, 172, A);
      drawWire(172, 185, 172, 112, B); drawWire(172, 112, 220, 112, B);
      drawWire(305, 102, w * 0.6, 102, sum);
      drawWire(305, 180, w * 0.6, 180, carry);

      [['XOR (Sum)', 220, 74], ['AND (Carry)', 220, 152]].forEach(([lbl, x, y]) => {
        c.fillStyle = '#fff'; c.fillRect(x, y, 86, 54);
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(x, y, 86, 54);
        c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(lbl, x + 43, y + 31);
      });

      [['A', A, 95], ['B', B, 185]].forEach(([lbl, val, y]) => {
        c.fillStyle = val ? '#1b6e42' : '#fff';
        c.beginPath(); c.arc(54, y, 16, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.stroke();
        c.fillStyle = val ? '#fff' : '#141414'; c.font = '700 12px Inter';
        c.fillText(`${lbl}=${val}`, 54, y + 4);
      });

      [['SUM', sum, 102], ['CARRY', carry, 180]].forEach(([lbl, val, y]) => {
        c.fillStyle = val ? '#f26b1d' : '#e6e2d8';
        c.beginPath(); c.arc(w * 0.63, y, 19, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.stroke();
        c.fillStyle = val ? '#fff' : '#141414'; c.font = '700 11px Inter';
        c.fillText(`${lbl}=${val}`, w * 0.63, y + 4);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'toggle', key: 'a', label: 'Bit A (1 / 0)', default: true },
      { type: 'toggle', key: 'b', label: 'Bit B (1 / 0)', default: false }
    ], state, () => render());

    ctx.setBadge('1-Bit Half Adder');
    return {
      tick() { render(); },
      step() { state.b = !state.b; render(); },
      render,
      reset() { state.a = true; state.b = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const A = state.a ? 1 : 0, B = state.b ? 1 : 0;
        const sum = A ^ B, carry = A & B;
        return {
          inputs: { a: state.a, b: state.b },
          metrics: [
            { label: 'Inputs (A, B)', value: `(${A}, ${B})` },
            { label: 'Sum (A ⊕ B)', value: `${sum}` },
            { label: 'Carry (A · B)', value: `${carry}` },
            { label: 'A=1, B=1 → 10₂', value: (A === 1 && B === 1 && carry === 1 && sum === 0) ? 'Verified ✓' : 'Set A=1, B=1' }
          ],
          challengePassed: A === 1 && B === 1 && carry === 1 && sum === 0
        };
      },
      destroy() {}
    };
  };

  // EL-04: Full Adder (4-Bit Ripple-Carry Adder)
  root.NOVA_SIMS['el-04-full-adder'] = (ctx) => {
    const sk = K();
    const state = { a: 9, b: 5, cin: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function rippleAdd() {
      const stages = [];
      let c = state.cin ? 1 : 0;
      for (let bit = 0; bit < 4; bit++) {
        const ab = (state.a >> bit) & 1;
        const bb = (state.b >> bit) & 1;
        const sum = ab ^ bb ^ c;
        const cout = (ab & bb) | (c & (ab ^ bb));
        stages.push({ bit, ab, bb, cin: c, sum, cout });
        c = cout;
      }
      const total = state.a + state.b + (state.cin ? 1 : 0);
      return { stages, total, cout: c };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const res = rippleAdd();
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`4-Bit Ripple Adder: ${state.a} (${state.a.toString(2).padStart(4, '0')}) + ${state.b} (${state.b.toString(2).padStart(4, '0')}) + Cin=${state.cin ? 1 : 0} = ${res.total}`, 20, 24);

      const boxW = Math.min(115, (w - 90) / 4 - 22);
      res.stages.forEach((st, idx) => {
        // Draw MSB on left, LSB on right (i = 3 - st.bit)
        const pos = 3 - st.bit;
        const x = 60 + pos * (boxW + 24), y = 74;
        c.fillStyle = '#fff'; c.fillRect(x, y, boxW, 88);
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(x, y, boxW, 88);
        c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(`FA Bit ${st.bit}`, x + boxW / 2, y + 22);
        c.font = '11px Inter';
        c.fillText(`A${st.bit}=${st.ab}  B${st.bit}=${st.bb}`, x + boxW / 2, y + 44);
        c.fillText(`Cin=${st.cin}  Cout=${st.cout}`, x + boxW / 2, y + 64);

        // Sum LED below
        c.fillStyle = st.sum ? '#1b6e42' : '#e6e2d8';
        c.beginPath(); c.arc(x + boxW / 2, y + 124, 16, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.stroke();
        c.fillStyle = st.sum ? '#fff' : '#141414'; c.font = '700 12px Inter';
        c.fillText(`S${st.bit}=${st.sum}`, x + boxW / 2, y + 128);
      });
      // Overflow LED
      c.fillStyle = res.cout ? '#b42318' : '#e6e2d8';
      c.beginPath(); c.arc(46, 200, 18, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#141414'; c.stroke();
      c.fillStyle = res.cout ? '#fff' : '#141414'; c.font = '700 11px Inter';
      c.fillText(`OVF=${res.cout}`, 46, 204);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'a', label: 'Input A (0..15)', min: 0, max: 15, step: 1, default: 9 },
      { type: 'range', key: 'b', label: 'Input B (0..15)', min: 0, max: 15, step: 1, default: 5 },
      { type: 'toggle', key: 'cin', label: 'Carry-In Cin', default: false }
    ], state, () => render());

    ctx.setBadge('4-Bit Ripple-Carry');
    return {
      tick() { render(); },
      step() { state.b = (state.b + 1) % 16; render(); },
      render,
      reset() { state.a = 9; state.b = 5; state.cin = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const res = rippleAdd();
        const bin4 = (res.total & 15).toString(2).padStart(4, '0');
        const passed = res.total === 16 && res.cout === 1;
        return {
          inputs: { a: state.a, b: state.b, cin: state.cin },
          metrics: [
            { label: 'Total Sum', value: `${res.total}` },
            { label: '4-Bit Output S[3:0]', value: `${bin4}₂` },
            { label: 'Carry-Out (C4)', value: `${res.cout} ${res.cout ? '(Overflow!)' : ''}` },
            { label: '4-Bit Overflow = 16', value: passed ? 'Triggered ✓' : 'Aim for sum 16' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-05: Multiplexer and Demultiplexer
  root.NOVA_SIMS['el-05-mux'] = (ctx) => {
    const sk = K();
    const state = { mode: '4:1 MUX', d0: true, d1: false, d2: false, d3: false, s1: false, s0: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const sel = (state.s1 ? 2 : 0) + (state.s0 ? 1 : 0);
      const d = [state.d0, state.d1, state.d2, state.d3].map(v => v ? 1 : 0);
      const gx = w * 0.44, gy = h * 0.5;

      c.fillStyle = '#fff'; c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.beginPath();
      c.moveTo(gx - 42, gy - 84); c.lineTo(gx + 42, gy - 54);
      c.lineTo(gx + 42, gy + 54); c.lineTo(gx - 42, gy + 84); c.closePath();
      c.fill(); c.stroke();
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'center';
      c.fillText(state.mode, gx, gy + 5);

      d.forEach((bit, idx) => {
        const yy = gy - 60 + idx * 40;
        const active = idx === sel;
        c.strokeStyle = active ? '#f26b1d' : (bit ? '#1b6e42' : '#86827a');
        c.lineWidth = active ? 3.2 : 2;
        c.beginPath(); c.moveTo(90, yy); c.lineTo(gx - 42, yy); c.stroke();
        c.fillStyle = active ? '#f26b1d' : '#141414'; c.font = '700 12px Inter'; c.textAlign = 'right';
        c.fillText(`D${idx}=${bit}`, 82, yy + 4);
      });

      const out = d[sel];
      c.strokeStyle = out ? '#1b6e42' : '#86827a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(gx + 42, gy); c.lineTo(w * 0.72, gy); c.stroke();
      c.fillStyle = out ? '#1b6e42' : '#e6e2d8';
      c.beginPath(); c.arc(w * 0.76, gy, 20, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#141414'; c.stroke();
      c.fillStyle = out ? '#fff' : '#141414'; c.font = '700 12px Inter'; c.textAlign = 'center';
      c.fillText(`Y=${out}`, w * 0.76, gy + 4);
      c.fillStyle = '#141414'; c.fillText(`Selector S1S0 = ${state.s1 ? 1 : 0}${state.s0 ? 1 : 0} (Channel D${sel})`, gx, gy + 108);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mode', label: 'Mode', options: ['4:1 MUX', '1:4 DEMUX'], default: '4:1 MUX' },
      { type: 'toggle', key: 'd0', label: 'Data D0', default: true },
      { type: 'toggle', key: 'd1', label: 'Data D1', default: false },
      { type: 'toggle', key: 'd2', label: 'Data D2', default: false },
      { type: 'toggle', key: 'd3', label: 'Data D3', default: false },
      { type: 'toggle', key: 's1', label: 'Select S1', default: false },
      { type: 'toggle', key: 's0', label: 'Select S0', default: false }
    ], state, () => render());

    ctx.setBadge('Data Selector Routing');
    return {
      tick() { render(); },
      step() { const s = ((state.s1 ? 2 : 0) + (state.s0 ? 1 : 0) + 1) % 4; state.s1 = !!(s & 2); state.s0 = !!(s & 1); render(); },
      render,
      reset() { state.d0 = true; state.d1 = false; state.d2 = false; state.d3 = false; state.s1 = false; state.s0 = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const sel = (state.s1 ? 2 : 0) + (state.s0 ? 1 : 0);
        const d = [state.d0, state.d1, state.d2, state.d3].map(v => v ? 1 : 0);
        const passed = state.mode === '4:1 MUX' && d.join('') === '1001' && sel === 3 && d[sel] === 1;
        return {
          inputs: { mode: state.mode, sel, pattern: d.join('') },
          metrics: [
            { label: 'Select Bits S1S0', value: `${state.s1 ? 1 : 0}${state.s0 ? 1 : 0}` },
            { label: 'Active Line', value: `D${sel}` },
            { label: 'Routed Output Y', value: `${d[sel]}` },
            { label: 'MUX [1,0,0,1] S=11', value: passed ? 'Routed ✓' : 'Set pattern' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-06: Flip-Flops (Sequential Timing)
  root.NOVA_SIMS['el-06-flipflops'] = (ctx) => {
    const sk = K();
    const state = { type: 'JK', jOrD: true, k: true, q: 0, clocks: 0, toggleClocks: 0, hist: [0] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function pulseClock() {
      const prev = state.q;
      if (state.type === 'D') state.q = state.jOrD ? 1 : 0;
      else if (state.type === 'T') state.q = state.jOrD ? (1 - state.q) : state.q;
      else {
        const J = state.jOrD ? 1 : 0, Kk = state.k ? 1 : 0;
        if (J === 1 && Kk === 1) state.q = 1 - state.q;
        else if (J === 1 && Kk === 0) state.q = 1;
        else if (J === 0 && Kk === 1) state.q = 0;
      }
      state.clocks++;
      if (state.q !== prev) state.toggleClocks++;
      state.hist.push(state.q);
      if (state.hist.length > 16) state.hist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      // Flip-flop block
      c.fillStyle = '#fff'; c.fillRect(36, 52, 130, 120);
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(36, 52, 130, 120);
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'center';
      c.fillText(`${state.type} Flip-Flop`, 101, 80);
      c.font = '600 12px Inter';
      c.fillText(state.type === 'JK' ? `J=${state.jOrD ? 1 : 0}  K=${state.k ? 1 : 0}` : `${state.type}=${state.jOrD ? 1 : 0}`, 101, 108);
      c.fillStyle = state.q ? '#1b6e42' : '#b42318';
      c.fillText(`Q = ${state.q}   Q' = ${1 - state.q}`, 101, 144);

      // Right waveform history
      const wx = 196, ww = w - wx - 24, wy = 70, wh = 100;
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText('Output Q(t) Clock-Edge Waveform', wx, 46);
      c.strokeStyle = 'rgba(20,20,20,0.2)'; c.strokeRect(wx, wy, ww, wh);
      const stepW = ww / Math.max(1, state.hist.length);
      c.strokeStyle = '#f26b1d'; c.lineWidth = 2.8;
      c.beginPath();
      state.hist.forEach((v, i) => {
        const x = wx + i * stepW, y = v ? wy + 18 : wy + wh - 18;
        if (i === 0) c.moveTo(x, y);
        else { const py = state.hist[i - 1] ? wy + 18 : wy + wh - 18; c.lineTo(x, py); c.lineTo(x, y); }
        c.lineTo(x + stepW, y);
      });
      c.stroke();
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'type', label: 'Flip-Flop Type', options: ['JK', 'D', 'T'], default: 'JK' },
      { type: 'toggle', key: 'jOrD', label: 'Input J / D / T (HIGH=1)', default: true },
      { type: 'toggle', key: 'k', label: 'Input K (JK mode HIGH=1)', default: true },
      { type: 'button', key: 'clk', text: 'Send Rising Clock Edge ↑', action: () => { pulseClock(); render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('Edge-Triggered Bistable');
    return {
      tick(dt) { acc += dt; if (acc >= 0.45) { acc = 0; pulseClock(); } render(); },
      step() { pulseClock(); render(); },
      render,
      reset() { state.q = 0; state.clocks = 0; state.toggleClocks = 0; state.hist = [0]; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        return {
          inputs: { type: state.type, jOrD: state.jOrD, k: state.k },
          metrics: [
            { label: 'Clock Edges', value: `${state.clocks}` },
            { label: 'Toggle Transitions', value: `${state.toggleClocks}` },
            { label: 'Current State Q', value: `${state.q}` },
            { label: '6+ Toggle Clocks', value: state.toggleClocks >= 6 ? 'Toggled ✓' : 'Pulse clock' }
          ],
          challengePassed: state.toggleClocks >= 6
        };
      },
      destroy() {}
    };
  };

  // EL-07: Counters and Registers
  root.NOVA_SIMS['el-07-counters'] = (ctx) => {
    const sk = K();
    const state = { mode: '4-Bit Shift Register', serialIn: true, bits: [0, 0, 0, 0], clocks: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function stepClk() {
      if (state.mode === '4-Bit Shift Register') {
        state.bits = [state.serialIn ? 1 : 0, state.bits[0], state.bits[1], state.bits[2]];
      } else {
        const val = ((state.bits[0] * 8 + state.bits[1] * 4 + state.bits[2] * 2 + state.bits[3]) + 1) % 16;
        state.bits = [(val >> 3) & 1, (val >> 2) & 1, (val >> 1) & 1, val & 1];
      }
      state.clocks++;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const val = state.bits[0] * 8 + state.bits[1] * 4 + state.bits[2] * 2 + state.bits[3];
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`${state.mode}   |   Value: ${state.bits.join('')}₂ (${val})   |   Clocks: ${state.clocks}`, 20, 26);

      const bw = 76, gap = 24, sx = w * 0.5 - 2 * (bw + gap) + gap / 2, cy = h * 0.52;
      state.bits.forEach((b, idx) => {
        const x = sx + idx * (bw + gap);
        c.fillStyle = b ? '#1b6e42' : '#fff';
        c.fillRect(x, cy - 38, bw, 76);
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(x, cy - 38, bw, 76);
        c.fillStyle = b ? '#fff' : '#141414'; c.font = '700 22px Inter'; c.textAlign = 'center';
        c.fillText(String(b), x + bw / 2, cy + 8);
        c.font = '600 11px Inter'; c.fillStyle = '#86827a';
        c.fillText(`Q${idx}`, x + bw / 2, cy + 56);
        if (idx < 3) sk.drawArrow(c, x + bw, cy, x + bw + gap, cy, '#1d4fd6', 2);
      });
    }

    let acc = 0;
    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mode', label: 'Register Mode', options: ['4-Bit Shift Register', '4-Bit Ripple Up-Counter'], default: '4-Bit Shift Register' },
      { type: 'toggle', key: 'serialIn', label: 'Serial Input D_in (Shift mode)', default: true },
      { type: 'button', key: 'clk', text: 'Pulse Clock ↑', action: () => { stepClk(); render(); ctx.notifyChange(); } },
      { type: 'button', key: 'load1010', text: 'Shift 1-0-1-0 Preset', action: () => { state.mode = '4-Bit Shift Register'; state.bits = [1, 0, 1, 0]; state.clocks += 4; render(); ctx.notifyChange(); } }
    ], state, () => render());

    ctx.setBadge('Sequential Registers');
    return {
      tick(dt) { acc += dt; if (acc >= 0.55) { acc = 0; stepClk(); } render(); },
      step() { stepClk(); render(); },
      render,
      reset() { state.bits = [0, 0, 0, 0]; state.clocks = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const pattern = state.bits.join('');
        return {
          inputs: { mode: state.mode, serialIn: state.serialIn },
          metrics: [
            { label: 'Register [Q0..Q3]', value: pattern },
            { label: 'Decimal Equivalent', value: `${parseInt(pattern, 2)}` },
            { label: 'Clock Cycles', value: `${state.clocks}` },
            { label: 'Target Shift 1010', value: pattern === '1010' ? 'Latched ✓' : 'Shift 1010' }
          ],
          challengePassed: pattern === '1010'
        };
      },
      destroy() {}
    };
  };

  // EL-08: Semiconductor Diodes
  root.NOVA_SIMS['el-08-diode'] = (ctx) => {
    const sk = K();
    const state = { diode: 'Red LED', vs: 5.0, rSeries: 220 };
    const vfMap = { 'Silicon 1N4148': 0.7, 'Red LED': 2.0, 'Blue LED': 3.2, 'Schottky': 0.35 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    function solveCircuit() {
      const vf = vfMap[state.diode];
      const Id_A = Math.max(0, (state.vs - vf) / Math.max(10, state.rSeries));
      const Id_mA = Id_A * 1000;
      const Vd = state.vs >= vf ? vf : state.vs;
      const Pd_mW = Vd * Id_mA;
      return { vf, Vd, Id_mA, Pd_mW };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const sol = solveCircuit();
      // Simple series circuit schematic
      c.strokeStyle = '#141414'; c.lineWidth = 2.2;
      c.strokeRect(80, 60, w - 160, h - 120);
      c.fillStyle = '#fff'; c.fillRect(58, h / 2 - 22, 44, 44); c.strokeRect(58, h / 2 - 22, 44, 44);
      c.fillStyle = '#141414'; c.font = '700 11px Inter'; c.textAlign = 'center';
      c.fillText(`${state.vs.toFixed(1)}V`, 80, h / 2 + 4);
      c.fillStyle = '#fff'; c.fillRect(w / 2 - 40, 46, 80, 28); c.strokeRect(w / 2 - 40, 46, 80, 28);
      c.fillStyle = '#141414'; c.fillText(`${state.rSeries} Ω`, w / 2, 64);

      const glow = Math.min(1, sol.Id_mA / 25);
      c.fillStyle = state.diode.includes('Red') ? `rgba(210,35,25,${0.25 + 0.75 * glow})`
        : state.diode.includes('Blue') ? `rgba(29,79,214,${0.25 + 0.75 * glow})`
          : (sol.Id_mA > 0 ? '#1b6e42' : '#e6e2d8');
      c.beginPath(); c.arc(w - 80, h / 2, 24, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = glow > 0.35 ? '#fff' : '#141414'; c.font = '700 10px Inter';
      c.fillText(`${sol.Id_mA.toFixed(1)}mA`, w - 80, h / 2 + 4);

      // Shockley I-V curve + DC load line
      const ivPts = [], loadPts = [];
      for (let v = 0; v <= Math.max(4, state.vs); v += 0.15) {
        const cur = v > sol.vf - 0.15 ? Math.min(60, 0.5 * Math.exp((v - sol.vf + 0.1) * 8)) : 0;
        ivPts.push({ x: v, y: cur });
        const iLoad = Math.max(0, ((state.vs - v) / state.rSeries) * 1000);
        if (iLoad <= 60) loadPts.push({ x: v, y: iLoad });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Diode I-V Curve (mA)', color: '#1d4fd6', points: ivPts },
        { label: 'Resistor Load Line (mA)', color: '#f26b1d', points: loadPts }
      ], { xMin: 0, xMax: Math.max(5.5, state.vs), yMin: 0, yMax: 55, title: 'Diode I-V Characteristic & Q-Point Load Line' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'diode', label: 'Semiconductor Device', options: Object.keys(vfMap), default: 'Red LED' },
      { type: 'range', key: 'vs', label: 'Source Voltage Vs (V)', min: 0.5, max: 12, step: 0.2, default: 5.0 },
      { type: 'range', key: 'rSeries', label: 'Series Resistor R (Ω)', min: 50, max: 500, step: 10, default: 220 }
    ], state, () => render());

    ctx.setBadge('Shockley I-V & Load Line');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.diode = 'Red LED'; state.vs = 5.0; state.rSeries = 220; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const sol = solveCircuit();
        const passed = state.diode === 'Red LED' && Math.abs(state.vs - 5.0) < 0.25 && sol.Id_mA >= 18 && sol.Id_mA <= 22;
        return {
          inputs: { diode: state.diode, vs: state.vs, rSeries: state.rSeries },
          metrics: [
            { label: 'Forward Current I_D', value: `${sol.Id_mA.toFixed(1)} mA` },
            { label: 'Diode Voltage V_D', value: `${sol.Vd.toFixed(2)} V` },
            { label: 'Dissipated Power', value: `${sol.Pd_mW.toFixed(1)} mW` },
            { label: 'Red LED 18-22mA @5V', value: passed ? 'Optimal Drive ✓' : 'Adjust R (~150Ω)' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-09: Half-Wave and Full-Wave Rectifiers
  root.NOVA_SIMS['el-09-rectifier'] = (ctx) => {
    const sk = K();
    const state = { topology: 'Half-Wave', vPeak: 14, capUF: 100, loadOhm: 500, freqHz: 50 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function analyze() {
      const vdDrop = state.topology === 'Full-Wave Bridge' ? 1.4 : 0.7;
      const vMax = Math.max(0, state.vPeak - vdDrop);
      const pulFreq = state.topology === 'Full-Wave Bridge' ? state.freqHz * 2 : state.freqHz;
      const C = state.capUF * 1e-6;
      const ripple = state.capUF <= 1 ? vMax : Math.min(vMax, vMax / Math.max(1, pulFreq * state.loadOhm * C));
      const vDC = Math.max(0, vMax - ripple / 2);
      return { vMax, ripple, vDC, pulFreq };
    }

    function render() {
      const a = analyze();
      const acPts = [], recPts = [];
      for (let i = 0; i <= 120; i++) {
        const ms = (i / 120) * 40;
        const th = 2 * Math.PI * state.freqHz * (ms / 1000);
        const vac = state.vPeak * Math.sin(th);
        acPts.push({ x: ms, y: vac });
        const raw = state.topology === 'Full-Wave Bridge' ? Math.abs(vac) - 1.4 : Math.max(0, vac - 0.7);
        const drop = state.capUF <= 1 ? Math.max(0, raw) : Math.max(a.vMax - a.ripple * (0.5 + 0.5 * Math.cos(2 * Math.PI * a.pulFreq * ms / 1000)), raw);
        recPts.push({ x: ms, y: Math.max(0, drop) });
      }
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: 'AC Input (V)', color: '#86827a', dashed: true, points: acPts },
        { label: `${state.topology} + Filter Output (V)`, color: '#f26b1d', points: recPts }
      ], { xMin: 0, xMax: 40, title: `Rectified DC Waveform (V_DC=${a.vDC.toFixed(2)}V, Ripple=${a.ripple.toFixed(2)}Vpp)` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'topology', label: 'Rectifier Bridge', options: ['Half-Wave', 'Full-Wave Bridge'], default: 'Half-Wave' },
      { type: 'range', key: 'vPeak', label: 'AC Secondary Peak Vp (V)', min: 6, max: 24, step: 1, default: 14 },
      { type: 'range', key: 'capUF', label: 'Filter Capacitor C (µF)', min: 0, max: 2200, step: 50, default: 100 },
      { type: 'range', key: 'loadOhm', label: 'Load Resistance R_L (Ω)', min: 100, max: 1500, step: 50, default: 500 }
    ], state, () => render());

    ctx.setBadge('Diode Rectifier + Filter');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.topology = 'Half-Wave'; state.vPeak = 14; state.capUF = 100; state.loadOhm = 500; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = analyze();
        const passed = state.topology === 'Full-Wave Bridge' && a.vDC >= 10 && a.ripple <= 0.6;
        return {
          inputs: { topology: state.topology, vPeak: state.vPeak, capUF: state.capUF, loadOhm: state.loadOhm },
          metrics: [
            { label: 'Average V_DC', value: `${a.vDC.toFixed(2)} V` },
            { label: 'Ripple V_pp', value: `${a.ripple.toFixed(2)} V` },
            { label: 'Ripple Freq', value: `${a.pulFreq} Hz` },
            { label: 'DC≥10V & Ripple≤0.6V', value: passed ? 'Filtered ✓' : 'Reduce ripple' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-10: Transistor as a Switch
  root.NOVA_SIMS['el-10-bjt-switch'] = (ctx) => {
    const sk = K();
    const state = { vcc: 5.0, vin: 3.3, rbOhm: 10000, rcOhm: 100, beta: 100 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function analyzeBJT() {
      const vbe = 0.7;
      const ib_A = state.vin > vbe ? (state.vin - vbe) / Math.max(100, state.rbOhm) : 0;
      const icSat = (state.vcc - 0.15) / Math.max(10, state.rcOhm);
      const icIdeal = state.beta * ib_A;
      const saturated = icIdeal >= icSat && ib_A > 0;
      const ic = Math.min(icIdeal, icSat);
      const vce = ib_A <= 0 ? state.vcc : Math.max(0.15, state.vcc - ic * state.rcOhm);
      const region = ib_A <= 0 ? 'Cutoff (OFF)' : saturated ? 'Saturation (ON Switch)' : 'Active (Linear)';
      return { ib_mA: ib_A * 1000, ic_mA: ic * 1000, vce, region, icSat_mA: icSat * 1000 };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const a = analyzeBJT();
      const g = sk.drawGrid(c, w, h, 0, state.vcc + 0.5, 0, a.icSat_mA * 1.25);

      // Load line
      c.strokeStyle = '#1d4fd6'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(g.toX(0), g.toY(a.icSat_mA)); c.lineTo(g.toX(state.vcc), g.toY(0)); c.stroke();

      // Q-point
      c.fillStyle = a.vce <= 0.25 ? '#1b6e42' : '#f26b1d';
      c.beginPath(); c.arc(g.toX(a.vce), g.toY(a.ic_mA), 8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#141414'; c.lineWidth = 1.6; c.stroke();
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText(`Q(${a.vce.toFixed(2)}V, ${a.ic_mA.toFixed(1)}mA) — ${a.region}`, g.toX(a.vce) + 12, g.toY(a.ic_mA) - 6);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'vin', label: 'Base Control Vin (V)', min: 0, max: 5, step: 0.1, default: 3.3 },
      { type: 'range', key: 'rbOhm', label: 'Base Resistor R_B (Ω)', min: 470, max: 22000, step: 250, default: 10000 },
      { type: 'range', key: 'rcOhm', label: 'Collector Load R_C (Ω)', min: 50, max: 500, step: 25, default: 100 }
    ], state, () => render());

    ctx.setBadge('NPN Saturation Switch');
    return {
      tick() { render(); },
      step() { state.rbOhm = 2200; render(); },
      render,
      reset() { state.vin = 3.3; state.rbOhm = 10000; state.rcOhm = 100; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = analyzeBJT();
        const passed = Math.abs(state.vin - 3.3) < 0.15 && a.vce <= 0.25;
        return {
          inputs: { vin: state.vin, rbOhm: state.rbOhm, rcOhm: state.rcOhm },
          metrics: [
            { label: 'Operating Region', value: a.region },
            { label: 'Base Current I_B', value: `${a.ib_mA.toFixed(2)} mA` },
            { label: 'Collector Current I_C', value: `${a.ic_mA.toFixed(1)} mA` },
            { label: 'V_CE ≤ 0.25V @ 3.3V', value: passed ? `V_CE=${a.vce.toFixed(2)}V ✓` : `V_CE=${a.vce.toFixed(2)}V` }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-11: Transistor Amplifier
  root.NOVA_SIMS['el-11-bjt-amp'] = (ctx) => {
    const sk = K();
    const state = { vcc: 10, r2K: 3.0, rcK: 2.2, reK: 0.47, ceBypass: false, vinAmpMV: 60 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');

    function analyzeAmp() {
      const vb = state.vcc * (state.r2K / (10 + state.r2K));
      const ve = Math.max(0, vb - 0.7);
      const ic_mA = ve / Math.max(0.05, state.reK);
      const vceQ = Math.max(0.2, state.vcc - ic_mA * (state.rcK + state.reK));
      const reSmall = 0.025 / Math.max(0.1, ic_mA); // in kOhm
      const avMag = state.ceBypass ? (state.rcK / reSmall) : (state.rcK / (state.reK + reSmall));
      const vinV = state.vinAmpMV / 1000;
      const idealPeak = avMag * vinV;
      const head = Math.min(state.vcc - vceQ - 0.3, vceQ - 0.2);
      const clipPct = idealPeak > Math.max(0.01, head) ? Math.min(100, ((idealPeak - Math.max(0, head)) / idealPeak) * 100) : 0;
      return { vceQ, ic_mA, av: -avMag, clipPct, head };
    }

    function render() {
      const a = analyzeAmp();
      const inPts = [], outPts = [];
      for (let i = 0; i <= 120; i++) {
        const ms = (i / 120) * 4;
        const vin = (state.vinAmpMV / 1000) * Math.sin(2 * Math.PI * ms);
        const voutRaw = a.vceQ + a.av * vin;
        const vout = Math.max(0.2, Math.min(state.vcc - 0.2, voutRaw));
        inPts.push({ x: ms, y: vin * 10 + a.vceQ });
        outPts.push({ x: ms, y: vout });
      }
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: 'Vin (×10 offset)', color: '#1d4fd6', dashed: true, points: inPts },
        { label: `Vout (VCEQ=${a.vceQ.toFixed(2)}V, Av=${a.av.toFixed(1)})`, color: '#f26b1d', points: outPts }
      ], { xMin: 0, xMax: 4, yMin: 0, yMax: state.vcc, title: 'Common-Emitter Class-A Amplifier Output Swing & Clipping' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'r2K', label: 'Bias Divider R2 (kΩ)', min: 1.0, max: 6.0, step: 0.2, default: 3.0 },
      { type: 'range', key: 'rcK', label: 'Collector R_C (kΩ)', min: 0.5, max: 4.7, step: 0.1, default: 2.2 },
      { type: 'toggle', key: 'ceBypass', label: 'Emitter Bypass Cap C_E', default: false },
      { type: 'range', key: 'vinAmpMV', label: 'Input Signal Amplitude (mV)', min: 10, max: 200, step: 10, default: 60 }
    ], state, () => render());

    ctx.setBadge('Class-A Common Emitter');
    return {
      tick() { render(); },
      step() { state.ceBypass = true; state.r2K = 2.6; render(); },
      render,
      reset() { state.r2K = 3.0; state.rcK = 2.2; state.ceBypass = false; state.vinAmpMV = 60; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = analyzeAmp();
        const passed = a.vceQ >= 4.5 && a.vceQ <= 5.5 && Math.abs(a.av) >= 10 && a.clipPct === 0;
        return {
          inputs: { r2K: state.r2K, rcK: state.rcK, ceBypass: state.ceBypass, vinAmpMV: state.vinAmpMV },
          metrics: [
            { label: 'Q-Point V_CEQ', value: `${a.vceQ.toFixed(2)} V` },
            { label: 'Voltage Gain Av', value: `${a.av.toFixed(1)}` },
            { label: 'Waveform Clipping', value: `${a.clipPct.toFixed(1)}%` },
            { label: 'Q∈[4.5,5.5], |Av|≥10, 0% clip', value: passed ? 'Linear Class-A ✓' : 'Tune Q-pt/Gain' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-12: Operational Amplifier
  root.NOVA_SIMS['el-12-opamp'] = (ctx) => {
    const sk = K();
    const state = { topology: 'Inverting', vin: 2.0, rinK: 10, rfK: 10, rail: 15 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcOpAmp() {
      let gain = 1;
      if (state.topology === 'Inverting') gain = -(state.rfK / Math.max(0.5, state.rinK));
      else if (state.topology === 'Non-Inverting') gain = 1 + (state.rfK / Math.max(0.5, state.rinK));
      const voutIdeal = gain * state.vin;
      const vout = Math.max(-state.rail, Math.min(state.rail, voutIdeal));
      return { gain, vout, clipped: Math.abs(voutIdeal) > state.rail };
    }

    function render() {
      const a = calcOpAmp();
      const inPts = [], outPts = [];
      for (let i = 0; i <= 100; i++) {
        const ms = (i / 100) * 10;
        const vin = state.vin * Math.sin(2 * Math.PI * ms / 5);
        const vout = Math.max(-state.rail, Math.min(state.rail, a.gain * vin));
        inPts.push({ x: ms, y: vin });
        outPts.push({ x: ms, y: vout });
      }
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: `Vin (peak ${state.vin}V)`, color: '#1d4fd6', points: inPts },
        { label: `Vout (Gain ${a.gain.toFixed(2)})`, color: '#f26b1d', points: outPts }
      ], { xMin: 0, xMax: 10, yMin: -state.rail - 1, yMax: state.rail + 1, title: `${state.topology} Op-Amp Transfer Scope (±${state.rail}V Rails)` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'topology', label: 'Op-Amp Topology', options: ['Inverting', 'Non-Inverting', 'Voltage Follower'], default: 'Inverting' },
      { type: 'range', key: 'vin', label: 'Input Voltage Vin (V)', min: 0.5, max: 8, step: 0.5, default: 2.0 },
      { type: 'range', key: 'rinK', label: 'Input Resistor Rin (kΩ)', min: 1, max: 20, step: 1, default: 10 },
      { type: 'range', key: 'rfK', label: 'Feedback Resistor Rf (kΩ)', min: 1, max: 60, step: 1, default: 10 }
    ], state, () => render());

    ctx.setBadge('Negative Feedback Op-Amp');
    return {
      tick() { render(); },
      step() { state.rfK = 40; render(); },
      render,
      reset() { state.topology = 'Inverting'; state.vin = 2.0; state.rinK = 10; state.rfK = 10; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = calcOpAmp();
        const passed = state.topology === 'Inverting' && Math.abs(a.gain + 4) < 0.05 && Math.abs(state.vin - 2.0) < 0.05;
        return {
          inputs: { topology: state.topology, vin: state.vin, rinK: state.rinK, rfK: state.rfK },
          metrics: [
            { label: 'Closed-Loop Gain A_v', value: `${a.gain.toFixed(2)}` },
            { label: 'Peak Output V_out', value: `${a.vout.toFixed(2)} V` },
            { label: 'Rail Saturation', value: a.clipped ? 'Clipped ±15V!' : 'Linear ✓' },
            { label: 'Gain = -4 @ Vin=2V', value: passed ? 'Exact (-8V) ✓' : 'Set Rf = 4×Rin' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-13: RC Charging and Discharging
  root.NOVA_SIMS['el-13-rc'] = (ctx) => {
    const sk = K();
    const state = { vSrc: 10, rK: 10, cUF: 100, charging: true, t: 0, vc: 0, trail: [{ x: 0, y: 0 }] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    const tau = () => (state.rK * 1000) * (state.cUF * 1e-6);

    function stepRC(dt) {
      const T = Math.max(0.05, tau());
      const target = state.charging ? state.vSrc : 0;
      const alpha = 1 - Math.exp(-dt / T);
      state.vc = state.vc + (target - state.vc) * alpha;
      state.t += dt;
      state.trail.push({ x: state.t, y: state.vc });
      if (state.trail.length > 160) state.trail.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const T = tau();
      const fillFrac = Math.max(0, Math.min(1, state.vc / Math.max(1, state.vSrc)));
      // Plate diagram
      const cx = w * 0.5, cy = h * 0.52;
      c.fillStyle = '#fff'; c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.fillRect(cx - 110, cy - 55, 220, 110); c.strokeRect(cx - 110, cy - 55, 220, 110);
      c.fillStyle = `rgba(29,79,214,${0.18 + 0.65 * fillFrac})`;
      c.fillRect(cx - 108, cy + 53 - fillFrac * 106, 216, fillFrac * 106);
      c.fillStyle = '#141414'; c.font = '700 15px Inter'; c.textAlign = 'center';
      c.fillText(`V_C = ${state.vc.toFixed(2)} V / ${state.vSrc} V`, cx, cy - 4);
      c.font = '600 12px Inter';
      c.fillText(`τ = RC = ${T.toFixed(2)} s   |   t = ${state.t.toFixed(2)} s (${(state.t / T).toFixed(2)}τ)`, cx, cy + 20);

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Capacitor Voltage V_C(t)', color: '#1d4fd6', points: state.trail }
      ], { yMin: 0, yMax: state.vSrc + 1, title: `RC Exponential ${state.charging ? 'Charging' : 'Discharging'} Transient` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'vSrc', label: 'Source Voltage Vs (V)', min: 3, max: 15, step: 1, default: 10 },
      { type: 'range', key: 'rK', label: 'Resistor R (kΩ)', min: 1, max: 50, step: 1, default: 10 },
      { type: 'range', key: 'cUF', label: 'Capacitor C (µF)', min: 20, max: 300, step: 20, default: 100 },
      { type: 'toggle', key: 'charging', label: 'Switch Position (ON=Charge, OFF=Discharge)', default: true }
    ], state, () => render());

    ctx.setBadge('First-Order RC Transient');
    return {
      tick(dt) { stepRC(dt); render(); },
      step() { stepRC(0.25); render(); },
      render,
      reset() { state.t = 0; state.vc = state.charging ? 0 : state.vSrc; state.trail = [{ x: 0, y: state.vc }]; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const T = tau();
        const passed = state.charging && Math.abs(T - 2.0) <= 0.12 && state.t >= T;
        return {
          inputs: { vSrc: state.vSrc, rK: state.rK, cUF: state.cUF, charging: state.charging },
          metrics: [
            { label: 'Time Constant τ', value: `${T.toFixed(2)} s` },
            { label: 'Capacitor Voltage', value: `${state.vc.toFixed(2)} V` },
            { label: 'Elapsed τ Units', value: `${(state.t / T).toFixed(2)} τ` },
            { label: 'τ≈2.00s & t > 1τ', value: passed ? 'Reached ✓' : 'Adjust R·C & run' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-14: RLC Circuits
  root.NOVA_SIMS['el-14-rlc'] = (ctx) => {
    const sk = K();
    const state = { vs: 12, freq: 500, rOhm: 40, lMH: 40, cUF: 1.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function analyzeRLC(fOverride) {
      const f = fOverride ?? state.freq;
      const L = state.lMH * 1e-3, C = state.cUF * 1e-6;
      const w = 2 * Math.PI * f;
      const XL = w * L, XC = 1 / Math.max(1e-9, w * C);
      const Z = Math.sqrt(state.rOhm ** 2 + (XL - XC) ** 2);
      const I_mA = (state.vs / Z) * 1000;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      const Q = (1 / state.rOhm) * Math.sqrt(L / C);
      return { XL, XC, Z, I_mA, f0, Q };
    }

    function render() {
      const a = analyzeRLC();
      const iCurve = [];
      const maxF = Math.max(1600, a.f0 * 2);
      for (let f = 100; f <= maxF; f += Math.max(15, maxF / 80)) {
        iCurve.push({ x: Math.round(f), y: analyzeRLC(f).I_mA });
      }
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: `Current I(f) mA [Active f=${state.freq}Hz -> ${a.I_mA.toFixed(1)}mA]`, color: '#1b6e42', points: iCurve }
      ], { xMin: 100, xMax: maxF, yMin: 0, title: `Series RLC Resonance Curve (f₀=${a.f0.toFixed(0)} Hz, Q=${a.Q.toFixed(2)})` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'freq', label: 'Drive Frequency f (Hz)', min: 200, max: 1600, step: 10, default: 500 },
      { type: 'range', key: 'rOhm', label: 'Series Resistance R (Ω)', min: 10, max: 150, step: 5, default: 40 },
      { type: 'range', key: 'lMH', label: 'Inductance L (mH)', min: 10, max: 100, step: 5, default: 40 },
      { type: 'range', key: 'cUF', label: 'Capacitance C (µF)', min: 0.4, max: 4.0, step: 0.2, default: 1.0 }
    ], state, () => render());

    ctx.setBadge('RLC Bandpass Resonance');
    return {
      tick() { render(); },
      step() { state.freq = Math.round(analyzeRLC().f0); render(); },
      render,
      reset() { state.freq = 500; state.rOhm = 40; state.lMH = 40; state.cUF = 1.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = analyzeRLC();
        const passed = a.Q >= 4.0 && Math.abs(state.freq - a.f0) <= 25;
        return {
          inputs: { freq: state.freq, rOhm: state.rOhm, lMH: state.lMH, cUF: state.cUF },
          metrics: [
            { label: 'Resonant Freq f₀', value: `${a.f0.toFixed(1)} Hz` },
            { label: 'Impedance |Z|', value: `${a.Z.toFixed(1)} Ω` },
            { label: 'Quality Factor Q', value: `${a.Q.toFixed(2)}` },
            { label: 'Q≥4 & |f-f₀|≤25Hz', value: passed ? 'Resonant Peak ✓' : 'Tune L/C/R & f' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-15: AC Circuits and Phasors
  root.NOVA_SIMS['el-15-phasors'] = (ctx) => {
    const sk = K();
    const state = { vRms: 120, rLoad: 120, xL: 90, pfcCapUF: 0, phase: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function analyzeAC() {
      const w = 2 * Math.PI * 60;
      const Y_real = state.rLoad / (state.rLoad ** 2 + state.xL ** 2);
      const Y_imag_L = -state.xL / (state.rLoad ** 2 + state.xL ** 2);
      const Y_imag_C = w * (state.pfcCapUF * 1e-6);
      const Y_tot = Math.hypot(Y_real, Y_imag_L + Y_imag_C);
      const I_rms = state.vRms * Y_tot;
      const phiRad = Math.atan2(Y_imag_L + Y_imag_C, Y_real); // I leads V if positive
      const pf = Math.cos(phiRad);
      const S = state.vRms * I_rms;
      const P = S * pf;
      const Q = S * Math.sin(-phiRad);
      return { I_rms, phiRad, pf, P, Q, S };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const a = analyzeAC();
      // Left: Rotating V and I Phasors
      const cx = w * 0.3, cy = h * 0.54, scale = Math.min(100, h * 0.34);
      c.strokeStyle = 'rgba(20,20,20,0.16)'; c.beginPath(); c.arc(cx, cy, scale, 0, Math.PI * 2); c.stroke();
      const vx = cx + scale * Math.cos(state.phase), vy = cy - scale * Math.sin(state.phase);
      const ixLen = Math.min(scale * 1.15, (a.I_rms / 1.5) * scale * 0.8);
      const ix = cx + ixLen * Math.cos(state.phase + a.phiRad), iy = cy - ixLen * Math.sin(state.phase + a.phiRad);
      sk.drawArrow(c, cx, cy, vx, vy, '#1d4fd6', 2.8);
      sk.drawArrow(c, cx, cy, ix, iy, '#f26b1d', 2.6);
      c.fillStyle = '#1d4fd6'; c.font = '700 11px Inter'; c.textAlign = 'center';
      c.fillText('V (120V)', vx, vy - 10);
      c.fillStyle = '#f26b1d'; c.fillText(`I (${a.I_rms.toFixed(2)}A)`, ix, iy + 14);

      // Right: Power Triangle P, Q, S
      const px = w * 0.58, py = h * 0.68, pw = 180;
      const qh = Math.max(-110, Math.min(110, (a.Q / Math.max(1, a.P)) * pw));
      c.strokeStyle = '#1b6e42'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + pw, py); c.stroke();
      c.strokeStyle = '#b42318'; c.beginPath(); c.moveTo(px + pw, py); c.lineTo(px + pw, py - qh); c.stroke();
      c.strokeStyle = '#141414'; c.beginPath(); c.moveTo(px, py); c.lineTo(px + pw, py - qh); c.stroke();
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Real Power P = ${a.P.toFixed(1)} W`, px, py + 20);
      c.fillText(`Reactive Q = ${a.Q.toFixed(1)} VAR`, px + pw + 8, py - qh / 2);
      c.fillText(`PF = cos(φ) = ${a.pf.toFixed(3)}`, px, 42);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'rLoad', label: 'Load Resistance R (Ω)', min: 60, max: 140, step: 10, default: 120 },
      { type: 'range', key: 'xL', label: 'Inductive Reactance X_L (Ω)', min: 0, max: 150, step: 10, default: 90 },
      { type: 'range', key: 'pfcCapUF', label: 'Shunt PFC Capacitor (µF @ 60Hz)', min: 0, max: 20, step: 0.5, default: 0 }
    ], state, () => render());

    ctx.setBadge('AC Phasors & PFC');
    return {
      tick(dt) { state.phase = (state.phase + dt * 2.2) % (Math.PI * 2); render(); },
      step() { state.phase += 0.4; render(); },
      render,
      reset() { state.rLoad = 120; state.xL = 90; state.pfcCapUF = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = analyzeAC();
        const passed = a.pf >= 0.98 && a.P >= 100;
        return {
          inputs: { rLoad: state.rLoad, xL: state.xL, pfcCapUF: state.pfcCapUF },
          metrics: [
            { label: 'Power Factor', value: `${a.pf.toFixed(3)}` },
            { label: 'Real Power P', value: `${a.P.toFixed(1)} W` },
            { label: 'Reactive Power Q', value: `${a.Q.toFixed(1)} VAR` },
            { label: 'PF ≥ 0.98 & P ≥ 100W', value: passed ? 'Corrected ✓' : 'Add PFC cap' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EL-16: Analog-to-Digital Conversion
  root.NOVA_SIMS['el-16-adc'] = (ctx) => {
    const sk = K();
    const state = { bits: 4, fsHz: 12, finHz: 2.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function analyzeADC() {
      const levels = Math.pow(2, state.bits);
      const sqnr = 6.02 * state.bits + 1.76;
      const ratio = state.fsHz / Math.max(0.1, state.finHz);
      const aliased = ratio < 2.0;
      const lsbMV = (5000 / levels).toFixed(1);
      return { levels, sqnr, ratio, aliased, lsbMV };
    }

    function render() {
      const a = analyzeADC();
      const analog = [], digital = [];
      for (let i = 0; i <= 140; i++) {
        const t = i / 140;
        const v = 2.5 + 2.4 * Math.sin(2 * Math.PI * state.finHz * t);
        analog.push({ x: t, y: v });
      }
      const stepT = 1 / state.fsHz;
      const qStep = 5.0 / (a.levels - 1);
      for (let n = 0; n <= state.fsHz; n++) {
        const t0 = n * stepT, t1 = Math.min(1, (n + 1) * stepT);
        const vRaw = 2.5 + 2.4 * Math.sin(2 * Math.PI * state.finHz * t0);
        const vQ = Math.round(vRaw / qStep) * qStep;
        digital.push({ x: t0, y: vQ });
        digital.push({ x: t1, y: vQ });
      }
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: `Analog Input (${state.finHz} Hz)`, color: '#1d4fd6', dashed: true, points: analog },
        { label: `${state.bits}-Bit Quantized ZOH (${a.levels} levels)`, color: '#f26b1d', points: digital }
      ], { xMin: 0, xMax: 1, yMin: -0.2, yMax: 5.2, title: `Sampling & Quantization (SQNR=${a.sqnr.toFixed(1)}dB, fs/fin=${a.ratio.toFixed(1)}×)` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'bits', label: 'ADC Resolution (Bits)', min: 2, max: 12, step: 1, default: 4 },
      { type: 'range', key: 'fsHz', label: 'Sample Rate fs (Hz)', min: 2, max: 40, step: 2, default: 12 },
      { type: 'range', key: 'finHz', label: 'Input Signal fin (Hz)', min: 1, max: 6, step: 0.5, default: 2.0 }
    ], state, () => render());

    ctx.setBadge('Nyquist + Quantizer');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.bits = 4; state.fsHz = 12; state.finHz = 2.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = analyzeADC();
        const passed = a.sqnr >= 45 && a.ratio >= 8;
        return {
          inputs: { bits: state.bits, fsHz: state.fsHz, finHz: state.finHz },
          metrics: [
            { label: 'Quantization Levels', value: `${a.levels}` },
            { label: 'Ideal SQNR', value: `${a.sqnr.toFixed(1)} dB` },
            { label: 'Oversampling fs/fin', value: `${a.ratio.toFixed(1)}×` },
            { label: 'SQNR≥45dB & fs/fin≥8', value: passed ? 'High Fidelity ✓' : 'Increase bits/fs' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };
})(window);
