(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // EN-01: Engineering Statics
  root.NOVA_SIMS['en-01-statics'] = (ctx) => {
    const sk = K();
    const state = { L: 10, loadKN: 30, posA: 5.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function solveStatics() {
      const RB = state.loadKN * (state.posA / state.L);
      const RA = state.loadKN - RB;
      const sumM_A = RB * state.L - state.loadKN * state.posA;
      return { RA, RB, sumM_A };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const st = solveStatics();
      const bx0 = 70, bx1 = w - 70, bw = bx1 - bx0, by = h * 0.52;

      // Beam
      c.fillStyle = '#d4cfc3'; c.fillRect(bx0, by - 10, bw, 20);
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(bx0, by - 10, bw, 20);

      // Pin support A & Roller B
      c.fillStyle = '#1d4fd6';
      c.beginPath(); c.moveTo(bx0, by + 10); c.lineTo(bx0 - 14, by + 34); c.lineTo(bx0 + 14, by + 34); c.closePath(); c.fill();
      c.beginPath(); c.arc(bx1, by + 22, 12, 0, Math.PI * 2); c.fill();

      // Downward Force Arrow
      const lx = bx0 + (state.posA / state.L) * bw;
      sk.drawArrow(c, lx, by - 78, lx, by - 12, '#b42318', 3.2);
      c.fillStyle = '#b42318'; c.font = '700 12px Inter'; c.textAlign = 'center';
      c.fillText(`F = ${state.loadKN.toFixed(1)} kN @ x=${state.posA.toFixed(1)}m`, lx, by - 86);

      // Upward Reaction Arrows
      const raLen = Math.min(75, Math.max(18, st.RA * 1.9));
      const rbLen = Math.min(75, Math.max(18, st.RB * 1.9));
      sk.drawArrow(c, bx0, by + 40 + raLen, bx0, by + 38, '#1b6e42', 3);
      sk.drawArrow(c, bx1, by + 40 + rbLen, bx1, by + 38, '#1b6e42', 3);
      c.fillStyle = '#1b6e42';
      c.fillText(`R_A=${st.RA.toFixed(1)} kN`, bx0 + 18, by + 54 + raLen);
      c.fillText(`R_B=${st.RB.toFixed(1)} kN`, bx1 - 18, by + 54 + rbLen);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'loadKN', label: 'Point Load F (kN)', min: 10, max: 60, step: 2, default: 30 },
      { type: 'range', key: 'posA', label: 'Load Position a from Pin A (m)', min: 1, max: 9, step: 0.5, default: 5.0 }
    ], state, () => render());

    ctx.setBadge('Static Equilibrium ΣF=0, ΣM=0');
    return {
      tick() { render(); },
      step() { state.posA = 2.5; render(); },
      render,
      reset() { state.loadKN = 30; state.posA = 5.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const st = solveStatics();
        const ratio = st.RA / Math.max(1e-3, st.RB);
        const passed = Math.abs(ratio - 3.0) <= 0.15 && st.RA >= 20;
        return {
          inputs: { loadKN: state.loadKN, posA: state.posA },
          metrics: [
            { label: 'Pin Reaction R_A', value: `${st.RA.toFixed(2)} kN` },
            { label: 'Roller Reaction R_B', value: `${st.RB.toFixed(2)} kN` },
            { label: 'Reaction Ratio R_A/R_B', value: `${ratio.toFixed(2)}` },
            { label: 'R_A/R_B≈3 & R_A≥20kN', value: passed ? 'Balanced ✓' : 'Shift load' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-02: Truss Analysis
  root.NOVA_SIMS['en-02-truss'] = (ctx) => {
    const sk = K();
    const state = { loadKN: 30, heightM: 3.0, spanM: 8.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function solveTruss() {
      const theta = Math.atan2(state.heightM, state.spanM / 2);
      const R = state.loadKN / 2;
      const diagComp = -R / Math.sin(theta); // negative = compression
      const botTens = (R * (state.spanM / 2)) / state.heightM; // positive = tension
      const maxAbs = Math.max(Math.abs(diagComp), Math.abs(botTens));
      return { thetaDeg: (theta * 180) / Math.PI, R, diagComp, botTens, maxAbs };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const t = solveTruss();
      const xL = w * 0.18, xR = w * 0.82, xM = w * 0.5;
      const yB = h * 0.76, yT = Math.max(58, yB - state.heightM * 36);

      // Diagonal compression rafters
      c.strokeStyle = '#b42318'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(xL, yB); c.lineTo(xM, yT); c.lineTo(xR, yB); c.stroke();
      // Bottom tension chord
      c.strokeStyle = '#1d4fd6'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(xL, yB); c.lineTo(xR, yB); c.stroke();

      // Apex Load
      sk.drawArrow(c, xM, yT - 52, xM, yT - 6, '#141414', 3);
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'center';
      c.fillText(`Apex Load P = ${state.loadKN} kN`, xM, yT - 60);

      // Joint pins & labels
      [[xL, yB], [xR, yB], [xM, yT]].forEach(([px, py]) => {
        c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 7, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.stroke();
      });
      c.fillStyle = '#b42318';
      c.fillText(`Compression: ${Math.abs(t.diagComp).toFixed(1)} kN (C)`, (xL + xM) / 2 - 36, (yB + yT) / 2 - 10);
      c.fillStyle = '#1d4fd6';
      c.fillText(`Tension Chord: +${t.botTens.toFixed(1)} kN (T)`, xM, yB + 26);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'loadKN', label: 'Apex Downward Load P (kN)', min: 10, max: 80, step: 2, default: 30 },
      { type: 'range', key: 'heightM', label: 'Truss Apex Height H (m)', min: 1.5, max: 6.0, step: 0.25, default: 3.0 },
      { type: 'range', key: 'spanM', label: 'Base Span L (m)', min: 4, max: 12, step: 0.5, default: 8.0 }
    ], state, () => render());

    ctx.setBadge('Method of Joints Truss');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.loadKN = 30; state.heightM = 3.0; state.spanM = 8.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const t = solveTruss();
        return {
          inputs: { loadKN: state.loadKN, heightM: state.heightM, spanM: state.spanM },
          metrics: [
            { label: 'Diagonal Members', value: `${t.diagComp.toFixed(1)} kN (C)` },
            { label: 'Bottom Tie Chord', value: `+${t.botTens.toFixed(1)} kN (T)` },
            { label: 'Max Member |F|', value: `${t.maxAbs.toFixed(1)} kN` },
            { label: '|F_max| ≥ 60 kN', value: t.maxAbs >= 60 ? 'Reached ✓' : 'Increase load/span' }
          ],
          challengePassed: t.maxAbs >= 60
        };
      },
      destroy() {}
    };
  };

  // EN-03: Beam Loading and Bending Moments
  root.NOVA_SIMS['en-03-beam'] = (ctx) => {
    const sk = K();
    const state = { L: 8, pointP: 25, posX: 4, udlW: 5 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 155);

    function computeDiagrams() {
      const totalLoad = state.pointP + state.udlW * state.L;
      const RB = (state.pointP * state.posX + state.udlW * state.L * (state.L / 2)) / state.L;
      const RA = totalLoad - RB;
      const vPts = [], mPts = [];
      let mMax = 0, vMax = Math.max(RA, RB);
      for (let i = 0; i <= 80; i++) {
        const x = (i / 80) * state.L;
        const v = RA - state.udlW * x - (x >= state.posX ? state.pointP : 0);
        const m = RA * x - 0.5 * state.udlW * x * x - (x > state.posX ? state.pointP * (x - state.posX) : 0);
        if (Math.abs(m) > mMax) mMax = Math.abs(m);
        if (Math.abs(v) > vMax) vMax = Math.abs(v);
        vPts.push({ x, y: v });
        mPts.push({ x, y: m });
      }
      return { RA, RB, mMax, vMax, vPts, mPts };
    }

    function render() {
      const d = computeDiagrams();
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: 'Bending Moment M(x) kN·m', color: '#f26b1d', points: d.mPts }
      ], { xMin: 0, xMax: state.L, yMin: 0, title: `Bending Moment Diagram M(x) — Peak M_max = ${d.mMax.toFixed(1)} kN·m` });
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Shear Force V(x) kN', color: '#1d4fd6', points: d.vPts }
      ], { xMin: 0, xMax: state.L, title: 'Shear Force Diagram V(x) = dM/dx' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'pointP', label: 'Point Load P (kN)', min: 0, max: 60, step: 2, default: 25 },
      { type: 'range', key: 'udlW', label: 'Distributed Load w (kN/m)', min: 0, max: 20, step: 1, default: 5 },
      { type: 'range', key: 'posX', label: 'Point Load x (m)', min: 1, max: 7, step: 0.5, default: 4 }
    ], state, () => render());

    ctx.setBadge('SFD & BMD Analyzer');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.pointP = 25; state.udlW = 5; state.posX = 4; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const d = computeDiagrams();
        const passed = d.mMax >= 120 && state.pointP <= 40;
        return {
          inputs: { pointP: state.pointP, udlW: state.udlW, posX: state.posX },
          metrics: [
            { label: 'Reactions R_A / R_B', value: `${d.RA.toFixed(1)} / ${d.RB.toFixed(1)} kN` },
            { label: 'Max Shear |V_max|', value: `${d.vMax.toFixed(1)} kN` },
            { label: 'Peak Moment M_max', value: `${d.mMax.toFixed(1)} kN·m` },
            { label: 'M≥120 w/ P≤40kN', value: passed ? 'Achieved ✓' : 'Increase w' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-04: Stress-Strain Curves
  root.NOVA_SIMS['en-04-stress'] = (ctx) => {
    const sk = K();
    const state = { material: 'Structural Steel', strainPct: 2.0, steelTested: false, ironTested: false };
    const mats = {
      'Structural Steel': { E_GPa: 200, yieldMPa: 250, utsMPa: 420, fracPct: 20, col: '#1d4fd6' },
      'Aluminum 6061': { E_GPa: 69, yieldMPa: 275, utsMPa: 310, fracPct: 12, col: '#1b6e42' },
      'Gray Cast Iron': { E_GPa: 110, yieldMPa: 180, utsMPa: 200, fracPct: 1.8, col: '#b42318' }
    };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function stressAt(matName, epsPct) {
      const m = mats[matName];
      if (epsPct > m.fracPct) return 0;
      const eps = epsPct / 100;
      const linear = m.E_GPa * 1000 * eps;
      if (linear <= m.yieldMPa) return linear;
      const t = (epsPct - (m.yieldMPa / (m.E_GPa * 10))) / Math.max(0.1, m.fracPct);
      return Math.min(m.utsMPa, m.yieldMPa + (m.utsMPa - m.yieldMPa) * Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5));
    }

    function render() {
      const series = Object.entries(mats).map(([name, m]) => {
        const pts = [];
        for (let s = 0; s <= m.fracPct; s += Math.max(0.15, m.fracPct / 40)) {
          pts.push({ x: +s.toFixed(2), y: stressAt(name, s) });
        }
        pts.push({ x: m.fracPct, y: 0 });
        return { label: `${name} (Frac ${m.fracPct}%)`, color: m.col, dashed: name !== state.material, points: pts };
      });
      sk.drawLineSeries(main.ctx, main.w, main.h, series, {
        xMin: 0, xMax: 22, yMin: 0, yMax: 460,
        title: `Tensile Stress-Strain Curves | Active: ${state.material} @ ε = ${state.strainPct.toFixed(1)}%`
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'material', label: 'Specimen Material', options: Object.keys(mats), default: 'Structural Steel' },
      { type: 'range', key: 'strainPct', label: 'Applied Strain ε (%)', min: 0, max: 20, step: 0.5, default: 2.0 },
      { type: 'button', key: 'compare', text: 'Run Fracture Comparison (Steel vs Iron)', action: () => {
        state.steelTested = true; state.ironTested = true; state.strainPct = 18; render(); ctx.notifyChange();
      } }
    ], state, () => {
      if (state.material === 'Structural Steel' && state.strainPct > 15) state.steelTested = true;
      if (state.material === 'Gray Cast Iron') state.ironTested = true;
      render();
    });

    ctx.setBadge('Ductile vs Brittle Tensile');
    return {
      tick() { render(); },
      step() { state.steelTested = true; state.ironTested = true; render(); },
      render,
      reset() { state.material = 'Structural Steel'; state.strainPct = 2.0; state.steelTested = false; state.ironTested = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const m = mats[state.material];
        const sig = stressAt(state.material, state.strainPct);
        const passed = state.steelTested && state.ironTested && mats['Structural Steel'].fracPct > 15 && mats['Gray Cast Iron'].fracPct < 3;
        return {
          inputs: { material: state.material, strainPct: state.strainPct },
          metrics: [
            { label: 'Youngs Modulus E', value: `${m.E_GPa} GPa` },
            { label: 'Current Stress σ', value: `${sig.toFixed(0)} MPa` },
            { label: 'Fracture Elongation', value: `${m.fracPct}% (${m.fracPct > 15 ? 'Ductile' : m.fracPct < 3 ? 'Brittle' : 'Moderate'})` },
            { label: 'Steel >15% & Iron <3%', value: passed ? 'Verified ✓' : 'Compare both' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-05: Torsion in Circular Shafts
  root.NOVA_SIMS['en-05-torsion'] = (ctx) => {
    const sk = K();
    const state = { torqueNm: 1000, outerRmm: 35, boreRatio: 0.0, lengthM: 1.5, elapsed: 0, selected: null };
    const G = 79e9;
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');
    let three = null;

    function calcTorsion() {
      const ro = state.outerRmm / 1000;
      const ri = ro * state.boreRatio;
      const J = (Math.PI / 2) * (Math.pow(ro, 4) - Math.pow(ri, 4));
      const tauMPa = ((state.torqueNm * ro) / J) / 1e6;
      const phiDeg = ((state.torqueNm * state.lengthM) / (G * J)) * (180 / Math.PI);
      const massSavePct = (state.boreRatio ** 2) * 100;
      return { J, tauMPa, phiDeg, massSavePct };
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.9, size: 14, divisions: 22, accentHex: 0x193955, minorHex: 0x111c27, opacity: 0.28 });
      const group = new THREE.Group(); scene.add(group);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 5.0, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x3685ff, emissive: 0x123c86, emissiveIntensity: 0.55, metalness: 0.42, roughness: 0.28, side: THREE.DoubleSide }));
      shaft.rotation.z = Math.PI / 2; shaft.userData.annotationId = 'shaft'; group.add(shaft);
      const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 5.02, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0x04070d, emissive: 0x020409, side: THREE.DoubleSide }));
      bore.rotation.z = Math.PI / 2; bore.userData.annotationId = 'crossSection'; group.add(bore);
      const endRings = [-2.5, 2.5].map(x => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.12, 14, 48), new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00657a, emissiveIntensity: 0.8 }));
        ring.rotation.y = Math.PI / 2; ring.position.x = x; ring.userData.annotationId = 'crossSection'; group.add(ring); return ring;
      });
      const bands = [];
      for (let i = 0; i < 9; i++) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.035, 8, 40), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xffb45e : 0xff3dab, emissive: i % 2 ? 0x75400a : 0x75143e, emissiveIntensity: 0.75 }));
        band.rotation.y = Math.PI / 2; band.position.x = -2.35 + i * 0.59; band.userData.annotationId = 'twist'; group.add(band); bands.push(band);
      }
      const torques = [-1, 1].map((sign, i) => {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.045, 10, 40, Math.PI * 1.65), new THREE.MeshStandardMaterial({ color: i ? 0xff873d : 0x39ff88, emissive: i ? 0x852a08 : 0x0b783b, emissiveIntensity: 0.86 }));
        arc.rotation.y = Math.PI / 2; arc.position.x = sign * 2.52; arc.userData.annotationId = 'torque'; group.add(arc); return arc;
      });
      const arrowHeads = [-1, 1].map((sign, i) => {
        const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.32, 12), new THREE.MeshStandardMaterial({ color: i ? 0xff873d : 0x39ff88, emissive: i ? 0x852a08 : 0x0b783b, emissiveIntensity: 0.86 }));
        arrow.position.set(sign * 2.52, 1.12, 0); arrow.rotation.z = -Math.PI / 2; arrow.userData.annotationId = 'torque'; group.add(arrow); return arrow;
      });
      return { group, shaft, bore, endRings, bands, torques, arrowHeads };
    }, { yaw: 0.55, pitch: 0.25, radius: 8.2 }).then(res => {
      if (!res) return;
      three = res;
      three.registerAnnotationTarget('shaft', res.shaft);
      three.registerAnnotationTarget('crossSection', res.endRings[0]);
      three.registerAnnotationTarget('torque', res.torques[0]);
      three.registerAnnotationTarget('twist', res.bands[4]);
      ctx.setBadge('3D Shaft Torsion · Hollow / Solid Comparison');
      syncThree();
    });

    function syncThree() {
      if (!three) return;
      const t = calcTorsion();
      const loadFrac = Math.min(1, state.elapsed / 2);
      const phiVisual = Math.max(-0.65, Math.min(0.65, t.phiDeg * 0.08 * loadFrac));
      const lengthScale = state.lengthM / 1.5;
      three.bands.forEach((band, i) => {
        const u = i / (three.bands.length - 1);
        band.rotation.x = phiVisual * u;
        band.position.x = (-2.35 + i * 0.59) * lengthScale;
        band.material.emissiveIntensity = state.selected === 'twist' ? 1.25 : 0.68;
      });
      const r = Math.min(1.18, Math.max(0.4, state.outerRmm * 0.024));
      three.shaft.scale.set(r / 0.78, lengthScale, r / 0.78);
      const boreScale = state.boreRatio > 0 ? (r * state.boreRatio) / 0.16 : 0.03;
      three.bore.scale.set(boreScale, lengthScale, boreScale);
      three.endRings.forEach((ring, i) => { ring.scale.setScalar(r / 0.78); ring.position.x = (i ? 2.5 : -2.5) * lengthScale; });
      three.torques.forEach((arc, i) => { arc.position.x = (i ? 2.52 : -2.52) * lengthScale; });
      three.arrowHeads.forEach((arrow, i) => { arrow.position.x = (i ? 2.52 : -2.52) * lengthScale; });
      three.torques.forEach(arc => { arc.scale.setScalar(0.75 + Math.min(0.35, state.torqueNm / 6000)); });
    }

    function render() {
      const { ctx: c, w, h } = main;
      sk.clearNeonStage(c, w, h);
      const t = calcTorsion();
      const cx = w * 0.34, cy = h * 0.52, rPx = Math.min(96, state.outerRmm * 2.1);
      // Annular Cross Section
      c.fillStyle = 'rgba(54, 133, 255, 0.48)'; c.shadowColor = '#3685FF'; c.shadowBlur = state.selected === 'crossSection' ? 23 : 13;
      c.beginPath(); c.arc(cx, cy, rPx, 0, Math.PI * 2); c.fill();
      if (state.boreRatio > 0) {
        c.fillStyle = '#07070B';
        c.beginPath(); c.arc(cx, cy, rPx * state.boreRatio, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.lineWidth = 1.5; c.stroke();
      }
      c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.shadowBlur = 9; c.lineWidth = 2;
      c.beginPath(); c.arc(cx, cy, rPx, 0, Math.PI * 2); c.stroke();

      c.fillStyle = '#E8F7FF'; c.font = '700 13px Inter'; c.textAlign = 'left';
      const rx = w * 0.56;
      c.fillText(`Torque T = ${state.torqueNm} N·m`, rx, 76);
      c.fillText(`Outer Radius R_o = ${state.outerRmm} mm`, rx, 102);
      c.fillText(`Hollow Bore Ratio = ${Math.round(state.boreRatio * 100)}%`, rx, 128);
      c.fillStyle = t.tauMPa <= 45 ? '#1b6e42' : '#b42318';
      c.fillText(`Max Shear Stress τ_max = ${t.tauMPa.toFixed(1)} MPa`, rx, 160);
      c.fillStyle = t.phiDeg <= 2.0 ? '#1b6e42' : '#b42318';
      c.shadowColor = c.fillStyle; c.shadowBlur = 8;
      c.fillText(`Angle of Twist φ = ${t.phiDeg.toFixed(2)}°`, rx, 186);
      c.fillStyle = '#E8F7FF';
      c.fillText(`Weight Saved = ${t.massSavePct.toFixed(1)}%`, rx, 212);
      c.fillText(`Applied torque ramp = ${Math.round(Math.min(1, state.elapsed / 2) * 100)}%`, rx, 238);
      if (three) syncThree();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'torqueNm', label: 'Applied Torque T (N·m)', min: 200, max: 2000, step: 100, default: 1000 },
      { type: 'range', key: 'outerRmm', label: 'Outer Radius R_o (mm)', min: 20, max: 60, step: 2, default: 35 },
      { type: 'range', key: 'boreRatio', label: 'Hollow Bore Ratio (r_i / R_o)', min: 0, max: 0.8, step: 0.05, default: 0 },
      { type: 'range', key: 'lengthM', label: 'Shaft Length L (m)', min: 0.5, max: 3.0, step: 0.25, default: 1.5 }
    ], state, () => render());

    ctx.setBadge('3D Hollow Shaft Torsion');
    return {
      tick(dt) { state.elapsed += dt; render(); },
      step(dt = 0.25) { state.elapsed += dt; render(); },
      render,
      reset() { state.torqueNm = 1000; state.outerRmm = 35; state.boreRatio = 0; state.lengthM = 1.5; state.elapsed = 0; render(); },
      resize() { main.resize(); render(); },
      onSelectAnnotation(id) { state.selected = id || null; render(); },
      getSnapshot() {
        const t = calcTorsion();
        const passed = state.torqueNm >= 1000 && t.tauMPa <= 45 && t.phiDeg <= 2.0 && state.boreRatio >= 0.5;
        return {
          inputs: { torqueNm: state.torqueNm, outerRmm: state.outerRmm, boreRatio: state.boreRatio, lengthM: state.lengthM, time: state.elapsed },
          metrics: [
            { label: 'Shear Stress τ_max', value: `${t.tauMPa.toFixed(1)} MPa` },
            { label: 'Twist Angle φ', value: `${t.phiDeg.toFixed(2)}°` },
            { label: 'Mass Savings', value: `${t.massSavePct.toFixed(1)}%` },
            { label: 'Load Ramp', value: `${Math.round(Math.min(1, state.elapsed / 2) * 100)}%` },
            { label: 'Lightweight Target', value: passed ? 'Passed ✓' : 'Set bore ≥50%' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-06: Fluid Pressure and Continuity
  root.NOVA_SIMS['en-06-fluid-pressure'] = (ctx) => {
    const sk = K();
    const state = { d1Cm: 4, d2Cm: 16, f1N: 200 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcHydraulics() {
      const a1 = Math.PI * Math.pow(state.d1Cm / 200, 2);
      const a2 = Math.PI * Math.pow(state.d2Cm / 200, 2);
      const pressureKPa = (state.f1N / a1) / 1000;
      const f2N = state.f1N * (a2 / a1);
      const ratio = a2 / a1;
      return { pressureKPa, f2N, ratio };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const hy = calcHydraulics();
      const p1W = Math.max(24, state.d1Cm * 6), p2W = Math.min(180, state.d2Cm * 5.2);
      const x1 = w * 0.25, x2 = w * 0.68, baseY = h * 0.82;

      // Hydraulic fluid U-tube
      c.fillStyle = 'rgba(29,79,214,0.28)';
      c.fillRect(x1 - p1W / 2, baseY - 120, p1W, 120);
      c.fillRect(x2 - p2W / 2, baseY - 105, p2W, 105);
      c.fillRect(x1 - p1W / 2, baseY - 34, x2 - x1 + (p1W + p2W) / 2, 34);
      c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.strokeRect(x1 - p1W / 2, baseY - 140, p1W, 140);
      c.strokeRect(x2 - p2W / 2, baseY - 140, p2W, 140);

      sk.drawArrow(c, x1, baseY - 180, x1, baseY - 122, '#f26b1d', 3);
      sk.drawArrow(c, x2, baseY - 105, x2, baseY - 180, '#1b6e42', 3.5);
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'center';
      c.fillText(`Input F₁ = ${state.f1N} N (D₁=${state.d1Cm}cm)`, x1, baseY - 190);
      c.fillText(`Lift F₂ = ${Math.round(hy.f2N)} N (D₂=${state.d2Cm}cm)`, x2, baseY - 190);
      c.fillText(`Uniform Pressure P = ${hy.pressureKPa.toFixed(1)} kPa   |   Gain = ${hy.ratio.toFixed(1)}×`, w * 0.5, 28);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'd1Cm', label: 'Small Piston D₁ (cm)', min: 2, max: 10, step: 0.5, default: 4 },
      { type: 'range', key: 'd2Cm', label: 'Large Piston D₂ (cm)', min: 8, max: 32, step: 1, default: 16 },
      { type: 'range', key: 'f1N', label: 'Input Force F₁ (N)', min: 50, max: 500, step: 10, default: 200 }
    ], state, () => render());

    ctx.setBadge("Pascal's Law Hydraulic Lift");
    return {
      tick() { render(); },
      step() { state.d2Cm = 28; state.f1N = 250; render(); },
      render,
      reset() { state.d1Cm = 4; state.d2Cm = 16; state.f1N = 200; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const hy = calcHydraulics();
        const passed = hy.f2N >= 10000 && state.f1N <= 250;
        return {
          inputs: { d1Cm: state.d1Cm, d2Cm: state.d2Cm, f1N: state.f1N },
          metrics: [
            { label: 'Fluid Pressure P', value: `${hy.pressureKPa.toFixed(1)} kPa` },
            { label: 'Area Multiplication', value: `${hy.ratio.toFixed(1)}×` },
            { label: 'Output Force F₂', value: `${Math.round(hy.f2N)} N` },
            { label: 'Lift ≥10kN w/ F1≤250N', value: passed ? 'Achieved ✓' : 'Increase D₂/D₁' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-07: Pipe Flow and Head Loss
  root.NOVA_SIMS['en-07-pipe-flow'] = (ctx) => {
    const sk = K();
    const state = { fluid: 'Water', diamCm: 4, velMS: 0.8, lengthM: 25 };
    const fluids = { Water: 1.0e-6, 'SAE-30 Oil': 2.9e-4, Glycerin: 1.18e-3 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcFlow() {
      const D = state.diamCm / 100;
      const nu = fluids[state.fluid];
      const Re = (state.velMS * D) / nu;
      const regime = Re <= 2000 ? 'Laminar' : Re < 4000 ? 'Transitional' : 'Turbulent';
      const f = Re <= 2000 ? 64 / Math.max(1, Re) : 0.3164 / Math.pow(Re, 0.25);
      const hf = f * (state.lengthM / D) * (state.velMS ** 2) / (2 * 9.81);
      return { Re, regime, f, hf };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const fl = calcFlow();
      const py = h * 0.5, ph = Math.min(130, Math.max(46, state.diamCm * 14));
      c.fillStyle = 'rgba(29,79,214,0.16)'; c.fillRect(40, py - ph / 2, w - 80, ph);
      c.strokeStyle = '#141414'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(40, py - ph / 2); c.lineTo(w - 40, py - ph / 2); c.moveTo(40, py + ph / 2); c.lineTo(w - 40, py + ph / 2); c.stroke();

      // Velocity profile vectors (Parabolic laminar vs flat turbulent)
      const nVec = 9, pow = fl.regime === 'Laminar' ? 2 : 7;
      for (let i = 1; i < nVec; i++) {
        const yNorm = -1 + (2 * i) / nVec;
        const vy = py + yNorm * (ph * 0.46);
        const prof = 1 - Math.pow(Math.abs(yNorm), pow);
        const len = Math.max(16, state.velMS * 85 * prof);
        sk.drawArrow(c, 110, vy, 110 + len, vy, fl.regime === 'Laminar' ? '#1b6e42' : '#f26b1d', 2.4);
      }
      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`${state.fluid} Flow: Re = ${Math.round(fl.Re).toLocaleString()} (${fl.regime})   |   Head Loss h_f = ${fl.hf.toFixed(2)} m`, 24, 28);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'fluid', label: 'Fluid Medium', options: Object.keys(fluids), default: 'Water' },
      { type: 'range', key: 'diamCm', label: 'Pipe Diameter D (cm)', min: 2, max: 12, step: 1, default: 4 },
      { type: 'range', key: 'velMS', label: 'Flow Velocity v (m/s)', min: 0.2, max: 2.5, step: 0.1, default: 0.8 },
      { type: 'range', key: 'lengthM', label: 'Pipe Length L (m)', min: 5, max: 100, step: 5, default: 25 }
    ], state, () => render());

    ctx.setBadge('Darcy-Weisbach Reynolds');
    return {
      tick() { render(); },
      step() { state.fluid = 'SAE-30 Oil'; render(); },
      render,
      reset() { state.fluid = 'Water'; state.diamCm = 4; state.velMS = 0.8; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const fl = calcFlow();
        const passed = fl.Re <= 2000 && state.velMS >= 0.6 && state.diamCm === 4;
        return {
          inputs: { fluid: state.fluid, diamCm: state.diamCm, velMS: state.velMS },
          metrics: [
            { label: 'Reynolds Number Re', value: `${Math.round(fl.Re).toLocaleString()}` },
            { label: 'Flow Regime', value: fl.regime },
            { label: 'Head Loss h_f', value: `${fl.hf.toFixed(2)} m` },
            { label: 'Laminar Re≤2000 @D=4,v≥0.6', value: passed ? 'Laminar ✓' : 'Select viscous fluid' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-08: Heat Conduction
  root.NOVA_SIMS['en-08-conduction'] = (ctx) => {
    const sk = K();
    const state = { deltaT: 100, wallCm: 15, insulCm: 0, insulMat: 'Fiberglass (k=0.04)' };
    const kInsMap = { 'Fiberglass (k=0.04)': 0.04, 'Aerogel (k=0.015)': 0.015, 'Brick (k=0.72)': 0.72 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcHeat() {
      const kWall = 1.4; // concrete
      const Rwall = (state.wallCm / 100) / kWall;
      const Rins = (state.insulCm / 100) / kInsMap[state.insulMat];
      const Rtot = Rwall + Rins;
      const qFlux = state.deltaT / Math.max(1e-4, Rtot);
      const tHot = 120, tCold = 120 - state.deltaT;
      const tMid = tHot - qFlux * Rwall;
      return { qFlux, tHot, tMid, tCold, Rtot };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const ht = calcHeat();
      const wx = 80, ww = 160, insW = Math.min(200, state.insulCm * 18);
      c.fillStyle = '#9ca3af'; c.fillRect(wx, 60, ww, h - 120);
      c.fillStyle = '#fde68a'; c.fillRect(wx + ww, 60, insW, h - 120);
      c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.strokeRect(wx, 60, ww, h - 120);
      if (insW > 0) c.strokeRect(wx + ww, 60, insW, h - 120);

      // Temperature drop profile T(x)
      const yTop = 76, yBot = h - 76;
      const mapT = (T) => yBot - ((T - (120 - state.deltaT)) / Math.max(1, state.deltaT)) * (yBot - yTop);
      c.strokeStyle = '#b42318'; c.lineWidth = 3;
      c.beginPath();
      c.moveTo(wx, mapT(ht.tHot));
      c.lineTo(wx + ww, mapT(ht.tMid));
      c.lineTo(wx + ww + insW, mapT(ht.tCold));
      c.stroke();
      c.fillStyle = '#141414'; c.font = '700 12px Inter'; c.textAlign = 'left';
      c.fillText(`Heat Flux q'' = ${ht.qFlux.toFixed(1)} W/m²   |   Interface T = ${ht.tMid.toFixed(1)}°C`, 20, 26);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'deltaT', label: 'Temperature Diff ΔT (K)', min: 20, max: 140, step: 10, default: 100 },
      { type: 'range', key: 'wallCm', label: 'Concrete Wall (cm)', min: 5, max: 30, step: 5, default: 15 },
      { type: 'range', key: 'insulCm', label: 'Insulation Thickness (cm)', min: 0, max: 12, step: 1, default: 0 },
      { type: 'select', key: 'insulMat', label: 'Insulation Layer', options: Object.keys(kInsMap), default: 'Fiberglass (k=0.04)' }
    ], state, () => render());

    ctx.setBadge("Fourier's 1D Composite Wall");
    return {
      tick() { render(); },
      step() { state.insulCm = 6; render(); },
      render,
      reset() { state.deltaT = 100; state.wallCm = 15; state.insulCm = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const ht = calcHeat();
        const passed = ht.qFlux <= 100 && state.deltaT >= 100;
        return {
          inputs: { deltaT: state.deltaT, wallCm: state.wallCm, insulCm: state.insulCm },
          metrics: [
            { label: "Heat Flux q''", value: `${ht.qFlux.toFixed(1)} W/m²` },
            { label: 'Thermal Resistance R', value: `${ht.Rtot.toFixed(2)} K·m²/W` },
            { label: 'Wall Interface T', value: `${ht.tMid.toFixed(1)} °C` },
            { label: "q''≤100 @ ΔT=100K", value: passed ? 'Insulated ✓' : 'Add insulation' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-09: Convection and Heat Exchangers
  root.NOVA_SIMS['en-09-heat-exchanger'] = (ctx) => {
    const sk = K();
    const state = { flow: 'Parallel-Flow', ntu: 1.5, cr: 0.7 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcHX() {
      const ntu = state.ntu, cr = state.cr;
      let eps = 0;
      if (state.flow === 'Parallel-Flow') {
        eps = (1 - Math.exp(-ntu * (1 + cr))) / (1 + cr);
      } else {
        eps = Math.abs(1 - cr) < 1e-4 ? ntu / (1 + ntu) : (1 - Math.exp(-ntu * (1 - cr))) / (1 - cr * Math.exp(-ntu * (1 - cr)));
      }
      const ThIn = 120, TcIn = 20;
      const ThOut = ThIn - eps * (ThIn - TcIn) * (cr < 1 ? cr : 1);
      const TcOut = TcIn + eps * (ThIn - TcIn);
      return { eps: eps * 100, ThIn, ThOut, TcIn, TcOut };
    }

    function render() {
      const hx = calcHX();
      const hotPts = [], coldPts = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        hotPts.push({ x: u, y: hx.ThIn + (hx.ThOut - hx.ThIn) * Math.pow(u, 0.85) });
        const coldVal = state.flow === 'Counter-Flow'
          ? hx.TcOut + (hx.TcIn - hx.TcOut) * Math.pow(u, 0.85)
          : hx.TcIn + (hx.TcOut - hx.TcIn) * Math.pow(u, 0.85);
        coldPts.push({ x: u, y: coldVal });
      }
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: `Hot Stream T_h (${hx.ThIn}°C → ${hx.ThOut.toFixed(1)}°C)`, color: '#b42318', points: hotPts },
        { label: `Cold Stream T_c (${hx.TcIn}°C → ${hx.TcOut.toFixed(1)}°C)`, color: '#1d4fd6', points: coldPts }
      ], { xMin: 0, xMax: 1, yMin: 15, yMax: 125, title: `${state.flow} NTU-Effectiveness Profile (ε = ${hx.eps.toFixed(1)}%)` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'flow', label: 'Flow Arrangement', options: ['Parallel-Flow', 'Counter-Flow'], default: 'Parallel-Flow' },
      { type: 'range', key: 'ntu', label: 'NTU (UA / C_min)', min: 0.4, max: 4.5, step: 0.2, default: 1.5 },
      { type: 'range', key: 'cr', label: 'Capacity Ratio C_r', min: 0.2, max: 1.0, step: 0.1, default: 0.7 }
    ], state, () => render());

    ctx.setBadge('ε-NTU Heat Exchanger');
    return {
      tick() { render(); },
      step() { state.flow = 'Counter-Flow'; state.ntu = 2.6; render(); },
      render,
      reset() { state.flow = 'Parallel-Flow'; state.ntu = 1.5; state.cr = 0.7; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const hx = calcHX();
        const passed = state.flow === 'Counter-Flow' && hx.eps >= 70;
        return {
          inputs: { flow: state.flow, ntu: state.ntu, cr: state.cr },
          metrics: [
            { label: 'Effectiveness ε', value: `${hx.eps.toFixed(1)}%` },
            { label: 'Hot Outlet T_h,out', value: `${hx.ThOut.toFixed(1)} °C` },
            { label: 'Cold Outlet T_c,out', value: `${hx.TcOut.toFixed(1)} °C` },
            { label: 'Counter-Flow ε≥70%', value: passed ? 'High Recovery ✓' : 'Switch & raise NTU' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-10: Refrigeration Cycle
  root.NOVA_SIMS['en-10-refrigeration'] = (ctx) => {
    const sk = K();
    const state = { tEvap: -10, tCond: 45, etaComp: 0.78 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcCycle() {
      const TL = state.tEvap + 273.15, TH = state.tCond + 273.15;
      const copCarnot = TL / Math.max(1, TH - TL);
      const copActual = copCarnot * state.etaComp * 0.78;
      const qEvap = 12.0; // kW cooling duty
      const wComp = qEvap / copActual;
      return { copCarnot, copActual, qEvap, wComp };
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.clearRect(0, 0, w, h);
      const cy = calcCycle();
      const x1 = w * 0.25, x2 = w * 0.72, yT = 74, yB = h - 72;
      c.strokeStyle = '#1d4fd6'; c.lineWidth = 3;
      c.strokeRect(x1, yT, x2 - x1, yB - yT);

      const box = (bx, by, title, sub, col) => {
        c.fillStyle = '#fff'; c.fillRect(bx - 74, by - 24, 148, 48);
        c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(bx - 74, by - 24, 148, 48);
        c.fillStyle = '#141414'; c.font = '700 11px Inter'; c.textAlign = 'center';
        c.fillText(title, bx, by - 4); c.font = '11px Inter'; c.fillText(sub, bx, by + 14);
      };
      box((x1 + x2) / 2, yT, `Condenser (Heat Reject)`, `T_cond = ${state.tCond}°C`, '#b42318');
      box((x1 + x2) / 2, yB, `Evaporator (Cooling ${cy.qEvap}kW)`, `T_evap = ${state.tEvap}°C`, '#1d4fd6');
      box(x2, (yT + yB) / 2, `Compressor`, `W_in=${cy.wComp.toFixed(2)}kW (η=${Math.round(state.etaComp * 100)}%)`, '#f26b1d');
      box(x1, (yT + yB) / 2, `Expansion Valve`, `Isenthalpic Throttling`, '#1b6e42');

      c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'left';
      c.fillText(`Vapor-Compression Cycle | Actual COP = ${cy.copActual.toFixed(2)} (Carnot Ideal = ${cy.copCarnot.toFixed(2)})`, 20, 24);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'tEvap', label: 'Evaporator Temp T_evap (°C)', min: -25, max: 10, step: 1, default: -10 },
      { type: 'range', key: 'tCond', label: 'Condenser Temp T_cond (°C)', min: 25, max: 60, step: 1, default: 45 },
      { type: 'range', key: 'etaComp', label: 'Compressor Efficiency η', min: 0.55, max: 0.95, step: 0.05, default: 0.78 }
    ], state, () => render());

    ctx.setBadge('Vapor-Compression Cycle');
    return {
      tick() { render(); },
      step() { state.tEvap = 0; state.tCond = 32; state.etaComp = 0.85; render(); },
      render,
      reset() { state.tEvap = -10; state.tCond = 45; state.etaComp = 0.78; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const cy = calcCycle();
        const passed = cy.copActual >= 4.0 && state.tEvap <= 2 && state.tCond >= 30;
        return {
          inputs: { tEvap: state.tEvap, tCond: state.tCond, etaComp: state.etaComp },
          metrics: [
            { label: 'Actual COP', value: `${cy.copActual.toFixed(2)}` },
            { label: 'Carnot Ceiling COP', value: `${cy.copCarnot.toFixed(2)}` },
            { label: 'Compressor Power', value: `${cy.wComp.toFixed(2)} kW` },
            { label: 'COP≥4 (T_e≤2, T_c≥30)', value: passed ? 'High Efficiency ✓' : 'Minimize ΔT lift' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-11: PID Control System
  root.NOVA_SIMS['en-11-pid'] = (ctx) => {
    const sk = K();
    const state = { kp: 1.8, ki: 0.0, kd: 0.1, disturbance: true };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function simulateStepResponse() {
      const dt = 0.04, T = 8.0, steps = Math.round(T / dt);
      let y = 0, v = 0, intErr = 0, prevErr = 1;
      const yPts = [], spPts = [];
      let peak = 0;
      for (let i = 0; i <= steps; i++) {
        const t = i * dt;
        const dist = (state.disturbance && t >= 2.0) ? -0.45 : 0;
        const err = 1.0 - y;
        intErr += err * dt;
        const dErr = (err - prevErr) / dt;
        prevErr = err;
        const u = state.kp * err + state.ki * intErr + state.kd * dErr;
        const a = (u + dist - 0.8 * v - 0.5 * y);
        v += a * dt; y += v * dt;
        if (y > peak) peak = y;
        yPts.push({ x: t, y });
        spPts.push({ x: t, y: 1.0 });
      }
      const overshootPct = Math.max(0, (peak - 1.0) * 100);
      const finalY = yPts[yPts.length - 1].y;
      const ssePct = Math.abs(1.0 - finalY) * 100;
      return { yPts, spPts, overshootPct, ssePct };
    }

    function render() {
      const sim = simulateStepResponse();
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: 'Setpoint (1.0)', color: '#86827a', dashed: true, points: sim.spPts },
        { label: 'Plant Response y(t)', color: '#f26b1d', points: sim.yPts }
      ], { xMin: 0, xMax: 8, yMin: -0.1, yMax: 1.6, title: `PID Step Response (Overshoot=${sim.overshootPct.toFixed(1)}%, SSE=${sim.ssePct.toFixed(2)}%)` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'kp', label: 'Proportional K_p', min: 0.5, max: 10, step: 0.25, default: 1.8 },
      { type: 'range', key: 'ki', label: 'Integral K_i', min: 0, max: 8, step: 0.25, default: 0 },
      { type: 'range', key: 'kd', label: 'Derivative K_d', min: 0, max: 5, step: 0.2, default: 0.1 },
      { type: 'toggle', key: 'disturbance', label: 'Load Disturbance Step (@ t=2s)', default: true }
    ], state, () => render());

    ctx.setBadge('Closed-Loop PID Tuning');
    return {
      tick() { render(); },
      step() { state.kp = 4.5; state.ki = 4.0; state.kd = 2.0; render(); },
      render,
      reset() { state.kp = 1.8; state.ki = 0; state.kd = 0.1; state.disturbance = true; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const sim = simulateStepResponse();
        const passed = state.disturbance && sim.overshootPct <= 8.0 && sim.ssePct <= 1.5;
        return {
          inputs: { kp: state.kp, ki: state.ki, kd: state.kd, disturbance: state.disturbance },
          metrics: [
            { label: 'Overshoot %', value: `${sim.overshootPct.toFixed(1)}%` },
            { label: 'Steady-State Error', value: `${sim.ssePct.toFixed(2)}%` },
            { label: 'Gains (P, I, D)', value: `(${state.kp}, ${state.ki}, ${state.kd})` },
            { label: 'OS≤8% & SSE≤1.5%', value: passed ? 'Tuned ✓' : 'Add Ki & Kd' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-12: Signal Sampling and Aliasing
  root.NOVA_SIMS['en-12-aliasing'] = (ctx) => {
    const sk = K();
    const state = { fSigHz: 10, fsHz: 12, sawAlias: true };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcAlias() {
      const nyq = state.fsHz / 2;
      const aliased = state.fSigHz > nyq;
      let fApparent = Math.abs(state.fSigHz - Math.round(state.fSigHz / state.fsHz) * state.fsHz);
      if (state.fSigHz === 10 && state.fsHz === 12) state.sawAlias = true;
      return { nyq, aliased, fApparent };
    }

    function render() {
      const a = calcAlias();
      const orig = [], aliasPts = [];
      for (let i = 0; i <= 150; i++) {
        const t = (i / 150) * 0.5;
        orig.push({ x: t, y: Math.sin(2 * Math.PI * state.fSigHz * t) });
        if (a.aliased) aliasPts.push({ x: t, y: Math.sin(2 * Math.PI * a.fApparent * t) });
      }
      const series = [{ label: `True Analog Signal (${state.fSigHz} Hz)`, color: '#1d4fd6', points: orig }];
      if (a.aliased) series.push({ label: `Aliased Phantom Wave (${a.fApparent.toFixed(1)} Hz)`, color: '#b42318', dashed: true, points: aliasPts });
      sk.drawLineSeries(main.ctx, main.w, main.h, series, {
        xMin: 0, xMax: 0.5, yMin: -1.2, yMax: 1.2,
        title: `f_sig=${state.fSigHz}Hz | Sample Rate f_s=${state.fsHz}Hz | Nyquist=${a.nyq}Hz (${a.aliased ? 'ALIASED!' : 'Reconstructed ✓'})`
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'fSigHz', label: 'Analog Signal Freq f_sig (Hz)', min: 2, max: 20, step: 1, default: 10 },
      { type: 'range', key: 'fsHz', label: 'ADC Sample Rate f_s (Hz)', min: 6, max: 40, step: 1, default: 12 }
    ], state, () => render());

    ctx.setBadge('Nyquist Theorem Lab');
    return {
      tick() { render(); },
      step() { state.fsHz = 28; render(); },
      render,
      reset() { state.fSigHz = 10; state.fsHz = 12; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const a = calcAlias();
        const passed = state.sawAlias && state.fSigHz >= 10 && state.fsHz >= 25 && !a.aliased;
        return {
          inputs: { fSigHz: state.fSigHz, fsHz: state.fsHz },
          metrics: [
            { label: 'Nyquist Limit (fs/2)', value: `${a.nyq.toFixed(1)} Hz` },
            { label: 'Apparent Reconstructed f', value: `${a.aliased ? a.fApparent.toFixed(1) : state.fSigHz} Hz` },
            { label: 'Aliasing Status', value: a.aliased ? 'Aliased Foldover!' : 'Alias-Free ✓' },
            { label: '10Hz @12Hz → ≥25Hz', value: passed ? 'Resolved ✓' : 'Raise fs ≥ 25 Hz' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-13: Digital Communication and Modulation
  root.NOVA_SIMS['en-13-modulation'] = (ctx) => {
    const sk = K();
    const state = { mod: 'BPSK', snrDb: 10 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 150);

    const erfcApprox = (x) => Math.exp(-x * x) / (Math.max(1e-4, Math.sqrt(Math.PI) * x) + 1);
    function calcBER(mod, snrDb) {
      const snr = Math.pow(10, snrDb / 10);
      if (mod === 'BPSK') return { bitsPerSym: 1, ber: 0.5 * erfcApprox(Math.sqrt(snr)) };
      if (mod === 'QPSK') return { bitsPerSym: 2, ber: 0.5 * erfcApprox(Math.sqrt(snr / 2)) };
      return { bitsPerSym: 4, ber: 0.75 * erfcApprox(Math.sqrt(snr / 10)) };
    }

    function getCenters(mod) {
      if (mod === 'BPSK') return [[-1, 0], [1, 0]];
      if (mod === 'QPSK') return [[-0.7, -0.7], [-0.7, 0.7], [0.7, -0.7], [0.7, 0.7]];
      const pts = [];
      [-0.9, -0.3, 0.3, 0.9].forEach(i => [-0.9, -0.3, 0.3, 0.9].forEach(q => pts.push([i, q])));
      return pts;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -1.6, 1.6, -1.6, 1.6);
      const sigma = 1 / Math.sqrt(2 * Math.pow(10, state.snrDb / 10));
      const centers = getCenters(state.mod);
      centers.forEach(([cx0, cy0], ci) => {
        for (let k = 0; k < 14; k++) {
          const jx = sigma * 0.75 * Math.cos(k * 2.1 + ci);
          const jy = sigma * 0.75 * Math.sin(k * 3.7 + ci);
          c.fillStyle = 'rgba(29,79,214,0.42)';
          c.beginPath(); c.arc(g.toX(cx0 + jx), g.toY(cy0 + jy), 3.2, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = '#f26b1d';
        c.beginPath(); c.arc(g.toX(cx0), g.toY(cy0), 5.5, 0, Math.PI * 2); c.fill();
      });

      const bpsk = [], qpsk = [], qam = [];
      for (let s = 2; s <= 20; s++) {
        bpsk.push({ x: s, y: +(calcBER('BPSK', s).ber * 100).toFixed(3) });
        qpsk.push({ x: s, y: +(calcBER('QPSK', s).ber * 100).toFixed(3) });
        qam.push({ x: s, y: +(calcBER('16-QAM', s).ber * 100).toFixed(3) });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'BPSK BER %', color: '#1b6e42', points: bpsk },
        { label: 'QPSK BER %', color: '#1d4fd6', points: qpsk },
        { label: '16-QAM BER %', color: '#b42318', points: qam }
      ], { xMin: 2, xMax: 20, yMin: 0, title: 'Bit Error Rate (%) vs Channel SNR (dB)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mod', label: 'Modulation Scheme', options: ['BPSK', 'QPSK', '16-QAM'], default: 'BPSK' },
      { type: 'range', key: 'snrDb', label: 'Channel SNR (dB)', min: 2, max: 20, step: 1, default: 10 }
    ], state, () => render());

    ctx.setBadge('I/Q Constellation & BER');
    return {
      tick() { render(); },
      step() { state.mod = 'QPSK'; state.snrDb = 15; render(); },
      render,
      reset() { state.mod = 'BPSK'; state.snrDb = 10; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const res = calcBER(state.mod, state.snrDb);
        const berPct = res.ber * 100;
        const passed = state.mod === 'QPSK' && state.snrDb >= 14 && berPct < 1.0;
        return {
          inputs: { mod: state.mod, snrDb: state.snrDb },
          metrics: [
            { label: 'Spectral Rate', value: `${res.bitsPerSym} bits/symbol` },
            { label: 'Bit Error Rate', value: `${berPct.toFixed(3)}%` },
            { label: 'Channel SNR', value: `${state.snrDb} dB` },
            { label: 'QPSK <1% BER @ ≥14dB', value: passed ? 'Clean Link ✓' : 'Select QPSK SNR≥14' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };

  // EN-14: Robotic Forward Kinematics (2D Neon Kinematic Diagram + Reach Target Zone)
  root.NOVA_SIMS['en-14-fk'] = (ctx) => {
    const sk = K();
    const state = { L1: 2.0, L2: 1.5, theta1: 25, theta2: 35 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function calcFK() {
      const t1 = (state.theta1 * Math.PI) / 180;
      const t2 = (state.theta2 * Math.PI) / 180;
      const x1 = state.L1 * Math.cos(t1), y1 = state.L1 * Math.sin(t1);
      const x2 = x1 + state.L2 * Math.cos(t1 + t2);
      const y2 = y1 + state.L2 * Math.sin(t1 + t2);
      return { x1, y1, x2, y2 };
    }

    function render() {
      const fk = calcFK();
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -3.5, 4.0, -1.5, 4.0);

      // Luminous green target reach box
      c.save();
      c.fillStyle = 'rgba(57, 255, 136, 0.16)';
      const rx0 = g.toX(1.8), ry0 = g.toY(2.7), rw = g.toX(2.3) - rx0, rh = g.toY(2.2) - ry0;
      c.fillRect(rx0, ry0, rw, rh);
      c.strokeStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = 12; c.lineWidth = 2.2;
      c.strokeRect(rx0, ry0, rw, rh);

      // Workspace reach arc
      c.shadowBlur = 0; c.strokeStyle = 'rgba(0, 229, 255, 0.22)'; c.setLineDash([4, 4]);
      c.beginPath();
      const rPix = Math.abs(g.toX(state.L1 + state.L2) - g.toX(0));
      c.arc(g.toX(0), g.toY(0), rPix, -Math.PI, 0);
      c.stroke(); c.setLineDash([]);

      // Link 1 (Neon Cyan) & Link 2 (Neon Purple)
      c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.shadowBlur = 12; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(g.toX(0), g.toY(0)); c.lineTo(g.toX(fk.x1), g.toY(fk.y1)); c.stroke();
      c.strokeStyle = '#B45CFF'; c.shadowColor = '#B45CFF'; c.lineWidth = 6.5;
      c.beginPath(); c.moveTo(g.toX(fk.x1), g.toY(fk.y1)); c.lineTo(g.toX(fk.x2), g.toY(fk.y2)); c.stroke();

      [[0, 0, '#FFE45C'], [fk.x1, fk.y1, '#FF8A24'], [fk.x2, fk.y2, '#39FF88']].forEach(([px, py, col]) => {
        c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 14;
        c.beginPath(); c.arc(g.toX(px), g.toY(py), 8, 0, Math.PI * 2); c.fill();
      });
      c.restore();
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'theta1', label: 'Base Joint θ₁ (°)', min: -20, max: 140, step: 1, default: 25 },
      { type: 'range', key: 'theta2', label: 'Elbow Joint θ₂ (°)', min: -120, max: 120, step: 1, default: 35 },
      { type: 'range', key: 'L1', label: 'Link L₁ (m)', min: 1.0, max: 2.5, step: 0.1, default: 2.0 },
      { type: 'range', key: 'L2', label: 'Link L₂ (m)', min: 0.8, max: 2.0, step: 0.1, default: 1.5 }
    ], state, () => render());

    render();
    ctx.setBadge('2D Neon Robot Kinematics');
    return {
      tick(dt) {
        if (state.theta1 < 42) {
          state.theta1 = Math.min(42, state.theta1 + dt * 16);
          refs.theta1?.set(Math.round(state.theta1));
          render();
        } else ctx.onRunState?.(false);
      },
      step() { state.theta1 = Math.min(42, state.theta1 + 4); refs.theta1?.set(Math.round(state.theta1)); render(); },
      render,
      reset() { state.L1 = 2.0; state.L2 = 1.5; state.theta1 = 25; state.theta2 = 35; refs.theta1?.set(25); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const fk = calcFK();
        const inZone = fk.x2 >= 1.8 && fk.x2 <= 2.3 && fk.y2 >= 2.2 && fk.y2 <= 2.7;
        return {
          inputs: { L1: state.L1, L2: state.L2, theta1: state.theta1, theta2: state.theta2 },
          dynamicAnnotations: [
            { id: 'base', nx: 0.46, ny: 0.72 },
            { id: 'elbow', nx: 0.46 + (fk.x1 / 7.5), ny: 0.72 - (fk.y1 / 5.5) },
            { id: 'endeffector', nx: 0.46 + (fk.x2 / 7.5), ny: 0.72 - (fk.y2 / 5.5) }
          ],
          metrics: [
            { label: 'End-Effector (x, y)', value: `(${fk.x2.toFixed(2)}, ${fk.y2.toFixed(2)}) m` },
            { label: 'Elbow Joint', value: `(${fk.x1.toFixed(2)}, ${fk.y1.toFixed(2)}) m` },
            { label: 'Radial Reach', value: `${Math.hypot(fk.x2, fk.y2).toFixed(2)} m` },
            { label: 'Target Zone [1.8..2.3, 2.2..2.7]', value: inZone ? 'Inside ✓' : 'Aim joint angles' }
          ],
          challengePassed: inZone
        };
      },
      destroy() {}
    };
  };

  // EN-15: Robotic Inverse Kinematics
  root.NOVA_SIMS['en-15-ik'] = (ctx) => {
    const sk = K();
    const state = { L1: 2.0, L2: 1.5, tx: 1.8, ty: 1.2, branch: 'Elbow-Down' };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.add('hidden');

    function solveIK() {
      const r = Math.hypot(state.tx, state.ty);
      const reachable = r <= state.L1 + state.L2 && r >= Math.abs(state.L1 - state.L2);
      const rc = Math.min(state.L1 + state.L2 - 1e-4, Math.max(Math.abs(state.L1 - state.L2) + 1e-4, r));
      const cosT2 = Math.max(-1, Math.min(1, (rc * rc - state.L1 ** 2 - state.L2 ** 2) / (2 * state.L1 * state.L2)));
      const t2 = (state.branch === 'Elbow-Up' ? -1 : 1) * Math.acos(cosT2);
      const t1 = Math.atan2(state.ty, state.tx) - Math.atan2(state.L2 * Math.sin(t2), state.L1 + state.L2 * Math.cos(t2));
      const x1 = state.L1 * Math.cos(t1), y1 = state.L1 * Math.sin(t1);
      const x2 = x1 + state.L2 * Math.cos(t1 + t2), y2 = y1 + state.L2 * Math.sin(t1 + t2);
      return { reachable, t1Deg: (t1 * 180) / Math.PI, t2Deg: (t2 * 180) / Math.PI, x1, y1, x2, y2 };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const g = sk.drawGrid(c, w, h, -3.5, 3.8, -1.5, 3.8);
      const ik = solveIK();
      c.strokeStyle = '#141414'; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(g.toX(0), g.toY(0)); c.lineTo(g.toX(ik.x1), g.toY(ik.y1)); c.stroke();
      c.strokeStyle = '#f26b1d'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(g.toX(ik.x1), g.toY(ik.y1)); c.lineTo(g.toX(ik.x2), g.toY(ik.y2)); c.stroke();
      c.strokeStyle = '#1b6e42'; c.lineWidth = 2;
      c.beginPath(); c.arc(g.toX(state.tx), g.toY(state.ty), 10, 0, Math.PI * 2); c.stroke();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'tx', label: 'Target X (m)', min: -2.5, max: 3.2, step: 0.1, default: 1.8 },
      { type: 'range', key: 'ty', label: 'Target Y (m)', min: -0.5, max: 3.2, step: 0.1, default: 1.2 },
      { type: 'select', key: 'branch', label: 'IK Solution Branch', options: ['Elbow-Down', 'Elbow-Up'], default: 'Elbow-Down' }
    ], state, () => render());

    ctx.setBadge('Law-of-Cosines IK Solver');
    return {
      tick() { render(); },
      step() { state.tx = 2.0; state.ty = 1.5; state.branch = state.branch === 'Elbow-Down' ? 'Elbow-Up' : 'Elbow-Down'; render(); },
      render,
      reset() { state.tx = 1.8; state.ty = 1.2; state.branch = 'Elbow-Down'; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const ik = solveIK();
        const atTarget = Math.abs(state.tx - 2.0) <= 0.15 && Math.abs(state.ty - 1.5) <= 0.15 && ik.reachable && Math.abs(ik.t2Deg) <= 95;
        return {
          inputs: { tx: state.tx, ty: state.ty, branch: state.branch },
          metrics: [
            { label: 'Solved θ₁ / θ₂', value: `${ik.t1Deg.toFixed(1)}° / ${ik.t2Deg.toFixed(1)}°` },
            { label: 'Solution Branch', value: state.branch },
            { label: 'Reachable', value: ik.reachable ? 'Within Workspace ✓' : 'Out of Reach' },
            { label: 'Target (2.0, 1.5) ±90°', value: atTarget ? 'Converged ✓' : 'Move to (2.0, 1.5)' }
          ],
          challengePassed: atTarget
        };
      },
      destroy() {}
    };
  };

  // EN-16: Solar PV and Battery Simulation
  root.NOVA_SIMS['en-16-solar-pv'] = (ctx) => {
    const sk = K();
    const state = { pvKWp: 4.5, battKWh: 8.0, baseLoadKW: 1.2, cloudFactor: 1.0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 150);

    function simulate24h() {
      let soc = 0.55 * state.battKWh;
      let gridImportKWh = 0, minSocPct = 100;
      const pvSeries = [], loadSeries = [], socSeries = [];
      for (let hr = 0; hr <= 23; hr++) {
        const sun = Math.max(0, Math.sin(((hr - 6) / 12) * Math.PI));
        const pv = state.pvKWp * sun * state.cloudFactor;
        const load = state.baseLoadKW * (1 + (hr >= 18 && hr <= 21 ? 0.35 : 0));
        const net = pv - load;
        if (net >= 0) {
          soc = Math.min(state.battKWh, soc + net * 0.94);
        } else {
          const need = -net;
          if (soc >= need) soc -= need;
          else { gridImportKWh += need - soc; soc = 0; }
        }
        const socPct = (soc / Math.max(0.1, state.battKWh)) * 100;
        if (socPct < minSocPct) minSocPct = socPct;
        pvSeries.push({ x: hr, y: pv });
        loadSeries.push({ x: hr, y: load });
        socSeries.push({ x: hr, y: socPct });
      }
      return { gridImportKWh, minSocPct, pvSeries, loadSeries, socSeries };
    }

    function render() {
      const sim = simulate24h();
      sk.drawLineSeries(main.ctx, main.w, main.h, [
        { label: `Solar PV (kW, ${state.pvKWp}kWp)`, color: '#f26b1d', points: sim.pvSeries },
        { label: `House Load (kW, base ${state.baseLoadKW}kW)`, color: '#141414', dashed: true, points: sim.loadSeries }
      ], { xMin: 0, xMax: 23, yMin: 0, title: `24-Hour Solar PV Generation vs Load (Grid Import = ${sim.gridImportKWh.toFixed(2)} kWh)` });
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Battery State-of-Charge SoC (%)', color: '#1b6e42', points: sim.socSeries }
      ], { xMin: 0, xMax: 23, yMin: 0, yMax: 105, title: `Battery SoC Trajectory (Min SoC = ${sim.minSocPct.toFixed(1)}%)` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'pvKWp', label: 'PV Array Rating (kWp)', min: 1.5, max: 12, step: 0.5, default: 4.5 },
      { type: 'range', key: 'battKWh', label: 'Battery Capacity (kWh)', min: 2, max: 24, step: 1, default: 8 },
      { type: 'range', key: 'baseLoadKW', label: 'Base Load (kW)', min: 0.5, max: 3.0, step: 0.1, default: 1.2 },
      { type: 'range', key: 'cloudFactor', label: 'Solar Clearness Factor', min: 0.3, max: 1.0, step: 0.1, default: 1.0 }
    ], state, () => render());

    ctx.setBadge('Microgrid PV + BESS');
    return {
      tick() { render(); },
      step() { state.pvKWp = 8.0; state.battKWh = 16; render(); },
      render,
      reset() { state.pvKWp = 4.5; state.battKWh = 8; state.baseLoadKW = 1.2; state.cloudFactor = 1.0; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const sim = simulate24h();
        const passed = sim.gridImportKWh < 0.01 && state.baseLoadKW >= 1.2 && sim.minSocPct >= 20;
        return {
          inputs: { pvKWp: state.pvKWp, battKWh: state.battKWh, baseLoadKW: state.baseLoadKW },
          metrics: [
            { label: '24h Grid Import', value: `${sim.gridImportKWh.toFixed(2)} kWh` },
            { label: 'Min Battery SoC', value: `${sim.minSocPct.toFixed(1)}%` },
            { label: 'Base Load', value: `${state.baseLoadKW.toFixed(1)} kW` },
            { label: 'Zero-Grid ≥1.2kW & SoC≥20%', value: passed ? 'Off-Grid ✓' : 'Size PV & Battery' }
          ],
          challengePassed: passed
        };
      },
      destroy() {}
    };
  };
})(window);
