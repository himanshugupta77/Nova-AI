(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  const SYMBOLS = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
  const NAMES = ['', 'Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon', 'Sodium', 'Magnesium', 'Aluminum', 'Silicon', 'Phosphorus', 'Sulfur', 'Chlorine', 'Argon'];

  // CHE-01: Atomic Structure & Electron Orbitals (3D + 2D)
  root.NOVA_SIMS['che-01-atomic'] = (ctx) => {
    const sk = K();
    const state = { Z: 6, N: 6, e: 6, t: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function shellCounts(e) {
      const s1 = Math.min(2, e);
      const s2 = Math.min(8, Math.max(0, e - 2));
      const s3 = Math.max(0, e - 10);
      return [s1, s2, s3];
    }

    function render2D() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52;
      const shells = shellCounts(state.e);
      shells.forEach((cnt, si) => {
        const r = 46 + si * 44;
        c.strokeStyle = 'rgba(20,20,20,0.22)'; c.lineWidth = 1.5;
        c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
        for (let k = 0; k < cnt; k++) {
          const ang = (k / Math.max(1, cnt)) * Math.PI * 2 + state.t * (1.4 - si * 0.35);
          c.fillStyle = '#1d4fd6';
          c.beginPath(); c.arc(cx + r * Math.cos(ang), cy + r * Math.sin(ang), 5.5, 0, Math.PI * 2); c.fill();
        }
      });
      // Nucleus cluster
      const totalNuc = state.Z + state.N;
      for (let i = 0; i < totalNuc; i++) {
        const a = i * 2.39996, rad = Math.sqrt(i) * 4.0;
        c.fillStyle = i < state.Z ? '#f0491f' : '#86827a';
        c.beginPath(); c.arc(cx + rad * Math.cos(a), cy + rad * Math.sin(a), 5, 0, Math.PI * 2); c.fill();
      }
      const chg = state.Z - state.e;
      c.fillStyle = '#141414'; c.font = '700 16px Inter'; c.textAlign = 'left';
      c.fillText(`${state.Z + state.N}${SYMBOLS[state.Z]}${chg === 0 ? '' : (Math.abs(chg) > 1 ? Math.abs(chg) : '') + (chg > 0 ? '+' : '−')}`, 22, 32);
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const group = new THREE.Group();
      scene.add(group);
      return { group, THREE };
    }).then(res => {
      if (res) { three = res; rebuildThree(); ctx.setBadge('3D Bohr/Orbital Atom'); }
      else ctx.setBadge('2D Fallback Atom');
    });

    function rebuildThree() {
      if (!three) return;
      const { THREE, group } = three;
      while (group.children.length) {
        const ch = group.children.pop();
        if (ch.geometry) ch.geometry.dispose();
      }
      const total = state.Z + state.N;
      const pMat = new THREE.MeshStandardMaterial({ color: 0xFF5C4D, emissive: 0x8F1E14, emissiveIntensity: 0.45, roughness: 0.22 });
      const nMat = new THREE.MeshStandardMaterial({ color: 0x3685FF, emissive: 0x103578, emissiveIntensity: 0.35, roughness: 0.25 });
      const nucGeo = new THREE.SphereGeometry(0.12, 14, 14);
      for (let i = 0; i < total; i++) {
        const phi = Math.acos(1 - 2 * (i + 0.5) / total), theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 0.22 * Math.cbrt(total);
        const m = new THREE.Mesh(nucGeo, i < state.Z ? pMat : nMat);
        m.position.set(r * Math.sin(phi) * Math.cos(theta) * 0.45, r * Math.cos(phi) * 0.45, r * Math.sin(phi) * Math.sin(theta) * 0.45);
        m.userData.annotationId = 'nucleus';
        group.add(m);
      }
      const shells = shellCounts(state.e);
      const outerIdx = Math.max(0, shells.findLastIndex(c => c > 0));
      shells.forEach((cnt, si) => {
        if (!cnt && si > 0) return;
        const r = 1.25 + si * 0.85;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.015, 10, 72), new THREE.MeshBasicMaterial({ color: 0xB45CFF, transparent: true, opacity: 0.65 }));
        ring.rotation.x = Math.PI / 2 + (si === 1 ? 0.35 : (si === 2 ? -0.35 : 0));
        ring.userData.shell = si;
        ring.userData.annotationId = si === outerIdx ? 'valence' : 'inner_shell';
        group.add(ring);
        for (let k = 0; k < cnt; k++) {
          const em = sk.createGlowOrb(THREE, { radius: 0.075, color: 0xBDF8FF, emissive: 0x00E5FF, emissiveIntensity: 1.0, haloScale: 2.1, haloOpacity: 0.26 });
          em.userData = { isElectron: true, shell: si, idx: k, cnt, r, annotationId: si === outerIdx ? 'valence' : 'inner_shell' };
          group.add(em);
          if (k === 0 && si === outerIdx) three.registerAnnotationTarget('valence', em);
          if (k === 0 && si === 0) three.registerAnnotationTarget('inner_shell', em);
        }
      });
      three.registerAnnotationTarget('nucleus', new THREE.Vector3(0, 0, 0));
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.group.children.forEach(ch => {
          if (ch.userData?.isElectron) {
            const { shell, idx, cnt, r } = ch.userData;
            const ang = (idx / Math.max(1, cnt)) * Math.PI * 2 + state.t * (1.8 - shell * 0.4);
            const tilt = shell === 1 ? 0.35 : (shell === 2 ? -0.35 : 0);
            const x = r * Math.cos(ang), z = r * Math.sin(ang);
            ch.position.set(x, z * Math.sin(tilt), z * Math.cos(tilt));
          }
        });
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else render2D();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'Z', label: 'Protons Z (Element)', min: 1, max: 18, step: 1, unit: '', default: 6 },
      { type: 'range', key: 'N', label: 'Neutrons N', min: 0, max: 22, step: 1, unit: '', default: 6 },
      { type: 'range', key: 'e', label: 'Electrons e⁻', min: 0, max: 18, step: 1, unit: '', default: 6 }
    ], state, () => { rebuildThree(); render(); });

    return {
      tick(dt) { state.t += dt; render(); },
      step(dt) { state.t += dt; render(); },
      render,
      reset() { state.Z = 6; state.N = 6; state.e = 6; rebuildThree(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const chg = state.Z - state.e;
        const shells = shellCounts(state.e);
        return {
          inputs: { Z: state.Z, N: state.N, e: state.e },
          metrics: [
            { label: 'Element', value: `${NAMES[state.Z]} (${SYMBOLS[state.Z]})` },
            { label: 'Mass Number A', value: `${state.Z + state.N} amu` },
            { label: 'Net Charge', value: chg === 0 ? '0 (Neutral)' : `${chg > 0 ? '+' : ''}${chg}` },
            { label: 'Shells (n=1,2,3)', value: shells.join(' · ') }
          ],
          challengePassed: state.Z === 9 && state.N === 10 && state.e === 10
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // CHE-02: Electron Configuration (Aufbau, Pauli, Hund)
  root.NOVA_SIMS['che-02-econfig'] = (ctx) => {
    const sk = K();
    const state = { Z: 7, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    const SUBSHELLS = [
      { name: '1s', boxes: 1 }, { name: '2s', boxes: 1 }, { name: '2p', boxes: 3 },
      { name: '3s', boxes: 1 }, { name: '3p', boxes: 3 }, { name: '4s', boxes: 1 }, { name: '3d', boxes: 5 }
    ];
    const ELEM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'];

    function fillOrbitals(Z) {
      const occ = SUBSHELLS.map(s => new Array(s.boxes).fill(0)); // 0 empty, 1 up, 2 up+down
      let rem = Z;
      const order = [0, 1, 2, 3, 4, 5, 6];
      // Exceptions Cr(24): 4s1 3d5, Cu(29): 4s1 3d10
      for (const si of order) {
        if (rem <= 0) break;
        const boxes = SUBSHELLS[si].boxes;
        let cap = boxes * 2;
        if (si === 5 && (Z === 24 || Z === 29)) cap = 1;
        const take = Math.min(rem, cap);
        rem -= take;
        for (let i = 0; i < take; i++) {
          if (i < boxes) occ[si][i] = 1;
          else occ[si][i - boxes] = 2;
        }
      }
      return occ;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const occ = fillOrbitals(state.Z);
      const activeSi = occ.findLastIndex((arr) => arr.some((v) => v > 0));
      let x = 28, y = 76;
      const boxS = 32;

      c.fillStyle = '#141414'; c.font = '700 16px Inter';
      c.fillText(`Z = ${state.Z} (${ELEM[state.Z] || 'Element'})  —  Aufbau & Hund Orbital Boxes`, 28, 36);

      SUBSHELLS.forEach((sub, si) => {
        const blockW = sub.boxes * (boxS + 4) + 18;
        if (x + blockW > w - 20) { x = 28; y += 84; }
        if (si === activeSi) {
          c.save(); c.strokeStyle = '#FF873D'; c.shadowColor = '#FF873D';
          c.shadowBlur = 8 + 7 * (0.5 + 0.5 * Math.sin(state.playTime * 4)); c.lineWidth = 2.5;
          c.strokeRect(x - 4, y - 18, blockW - 8, boxS + 26); c.restore();
        }
        c.fillStyle = '#86827a'; c.font = '600 12px Inter'; c.textAlign = 'left';
        c.fillText(sub.name, x, y - 8);
        for (let b = 0; b < sub.boxes; b++) {
          const bx = x + b * (boxS + 4);
          c.fillStyle = '#fff'; c.fillRect(bx, y, boxS, boxS);
          c.strokeStyle = '#141414'; c.lineWidth = 1.6; c.strokeRect(bx, y, boxS, boxS);
          const v = occ[si][b];
          if (v >= 1) {
            c.fillStyle = '#1d4fd6'; c.font = '700 18px Inter'; c.textAlign = 'center';
            c.fillText('↑', bx + (v === 2 ? 10 : boxS / 2), y + 23);
          }
          if (v === 2) {
            c.fillStyle = '#f0491f';
            c.fillText('↓', bx + 22, y + 23);
          }
        }
        x += blockW;
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'Z', label: 'Atomic Number Z', min: 1, max: 30, step: 1, unit: '', default: 7 }
    ], state, () => render());

    ctx.setBadge('Aufbau & Hund Orbitals');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.15; render(); },
      render,
      reset() { state.Z = 7; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const occ = fillOrbitals(state.Z);
        let unpaired = 0;
        const cfg = [];
        occ.forEach((arr, si) => {
          const cnt = arr.reduce((a, b) => a + b, 0);
          if (cnt > 0) cfg.push(`${SUBSHELLS[si].name}^${cnt}`);
          arr.forEach(v => { if (v === 1) unpaired++; });
        });
        return {
          inputs: { Z: state.Z },
          metrics: [
            { label: 'Element', value: `${ELEM[state.Z]} (Z=${state.Z})` },
            { label: 'Configuration', value: cfg.slice(-3).join(' ') },
            { label: 'Unpaired Spins', value: `${unpaired} (${unpaired > 0 ? 'Paramagnetic' : 'Diamagnetic'})` },
            { label: 'Spin Moment μ_s', value: `${Math.sqrt(unpaired * (unpaired + 2)).toFixed(2)} μ_B` }
          ],
          challengePassed: state.Z === 24 && unpaired === 6
        };
      },
      destroy() {}
    };
  };

  // CHE-03: Interactive Periodic Table
  root.NOVA_SIMS['che-03-periodic'] = (ctx) => {
    const sk = K();
    const state = { mode: 'en', selectedZ: 6, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    // Compact 18-column layout for key periods 1-7 main & transition + trends
    const ELEMENTS = [
      [1,'H',1,1,2.20,53,1312,'Nonmetal'],[2,'He',18,1,0,31,2372,'Noble Gas'],
      [3,'Li',1,2,0.98,167,520,'Alkali'],[4,'Be',2,2,1.57,112,900,'Alkaline'],[5,'B',13,2,2.04,87,801,'Metalloid'],[6,'C',14,2,2.55,67,1086,'Nonmetal'],[7,'N',15,2,3.04,56,1402,'Nonmetal'],[8,'O',16,2,3.44,48,1314,'Nonmetal'],[9,'F',17,2,3.98,42,1681,'Halogen'],[10,'Ne',18,2,0,38,2081,'Noble Gas'],
      [11,'Na',1,3,0.93,190,496,'Alkali'],[12,'Mg',2,3,1.31,145,738,'Alkaline'],[13,'Al',13,3,1.61,118,578,'Post-Trans'],[14,'Si',14,3,1.90,111,787,'Metalloid'],[15,'P',15,3,2.19,98,1012,'Nonmetal'],[16,'S',16,3,2.58,88,1000,'Nonmetal'],[17,'Cl',17,3,3.16,79,1251,'Halogen'],[18,'Ar',18,3,0,71,1521,'Noble Gas'],
      [19,'K',1,4,0.82,243,419,'Alkali'],[20,'Ca',2,4,1.00,194,590,'Alkaline'],[21,'Sc',3,4,1.36,184,633,'Transition'],[22,'Ti',4,4,1.54,176,659,'Transition'],[23,'V',5,4,1.63,171,651,'Transition'],[24,'Cr',6,4,1.66,166,653,'Transition'],[25,'Mn',7,4,1.55,161,717,'Transition'],[26,'Fe',8,4,1.83,156,762,'Transition'],[27,'Co',9,4,1.88,152,760,'Transition'],[28,'Ni',10,4,1.91,149,737,'Transition'],[29,'Cu',11,4,1.90,145,745,'Transition'],[30,'Zn',12,4,1.65,142,906,'Transition'],[31,'Ga',13,4,1.81,136,579,'Post-Trans'],[32,'Ge',14,4,2.01,125,762,'Metalloid'],[33,'As',15,4,2.18,114,947,'Metalloid'],[34,'Se',16,4,2.55,103,941,'Nonmetal'],[35,'Br',17,4,2.96,94,1140,'Halogen'],[36,'Kr',18,4,3.00,88,1351,'Noble Gas'],
      [37,'Rb',1,5,0.82,265,403,'Alkali'],[38,'Sr',2,5,0.95,219,549,'Alkaline'],[47,'Ag',11,5,1.93,165,731,'Transition'],[53,'I',17,5,2.66,115,1008,'Halogen'],[54,'Xe',18,5,2.60,108,1170,'Noble Gas'],
      [55,'Cs',1,6,0.79,298,376,'Alkali'],[79,'Au',11,6,2.54,174,890,'Transition'],[80,'Hg',12,6,2.00,171,1007,'Transition'],[82,'Pb',14,6,2.33,154,716,'Post-Trans'],[86,'Rn',18,6,2.20,120,1037,'Noble Gas']
    ];
    const FAM_COL = { Alkali: '#f0491f', Alkaline: '#f26b1d', Transition: '#c9b8ee', Metalloid: '#1b6e42', Nonmetal: '#1d4fd6', Halogen: '#ec3d8c', 'Noble Gas': '#86827a', 'Post-Trans': '#7d8c9d' };

    const rects = [];
    function tileColor(el) {
      if (state.mode === 'family') return FAM_COL[el[7]] || '#ccc';
      if (state.mode === 'en') {
        const t = el[4] / 4.0;
        return el[4] === 0 ? '#d8d2c3' : `rgb(${Math.round(40 + t * 200)}, ${Math.round(140 - t * 60)}, ${Math.round(220 - t * 140)})`;
      }
      if (state.mode === 'rad') {
        const t = Math.min(1, el[5] / 300);
        return `rgb(${Math.round(60 + t * 180)}, ${Math.round(180 - t * 90)}, 120)`;
      }
      const t = Math.min(1, el[6] / 2400);
      return `rgb(40, ${Math.round(80 + t * 130)}, ${Math.round(120 + t * 130)})`;
    }

    main.canvas.addEventListener('pointerdown', (e) => {
      const r = main.canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const hit = rects.find(bx => x >= bx.x && x <= bx.x + bx.w && y >= bx.y && y <= bx.y + bx.h);
      if (hit) { state.selectedZ = hit.z; render(); ctx.notifyChange(); }
    });

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      rects.length = 0;
      const pad = 16, cw = (w - pad * 2) / 18, ch = Math.min(46, (h - 70) / 6.2);
      const scanZ = ELEMENTS[Math.floor(state.playTime * 4) % ELEMENTS.length]?.[0];

      ELEMENTS.forEach(el => {
        const [z, sym, col, row] = el;
        const x = pad + (col - 1) * cw + 1.5;
        const y = 36 + (row - 1) * ch + 1.5;
        const bw = cw - 3, bh = ch - 3;
        rects.push({ x, y, w: bw, h: bh, z });
        c.fillStyle = tileColor(el);
        c.fillRect(x, y, bw, bh);
        const scanning = z === scanZ;
        c.save();
        c.strokeStyle = scanning ? '#00E5FF' : z === state.selectedZ ? '#141414' : 'rgba(20,20,20,0.22)';
        c.shadowColor = scanning ? '#00E5FF' : 'transparent'; c.shadowBlur = scanning ? 12 : 0;
        c.lineWidth = scanning ? 3 : z === state.selectedZ ? 2.5 : 1;
        c.strokeRect(x, y, bw, bh); c.restore();
        c.fillStyle = '#fff'; c.font = '700 11px Inter'; c.textAlign = 'center';
        c.fillText(sym, x + bw / 2, y + bh / 2 + 4);
      });
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(`Periodic trend scan · Z=${scanZ ?? '—'} · click a tile to pin an element`, pad, 22);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mode', label: 'Heatmap Trend', options: [{ value: 'en', label: 'Electronegativity' }, { value: 'rad', label: 'Atomic Radius' }, { value: 'ie', label: 'First Ionization Energy' }, { value: 'family', label: 'Element Family' }], default: 'en' }
    ], state, () => render());

    render();
    ctx.setBadge('Interactive Periodic Grid');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); },
      render,
      reset() { state.mode = 'en'; state.selectedZ = 6; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const el = ELEMENTS.find(x => x[0] === state.selectedZ) || ELEMENTS[0];
        return {
          inputs: { mode: state.mode, selectedZ: state.selectedZ },
          metrics: [
            { label: 'Element', value: `${el[1]} (Z=${el[0]}) · ${el[7]}` },
            { label: 'Electronegativity', value: el[4] ? el[4].toFixed(2) : 'Inert (N/A)' },
            { label: 'Atomic Radius', value: `${el[5]} pm` },
            { label: 'Ionization Energy', value: `${el[6]} kJ/mol` }
          ],
          challengePassed: state.mode === 'en' && state.selectedZ === 9
        };
      },
      destroy() {}
    };
  };

  // CHE-04: Lewis Structures and Molecular Geometry (VSEPR 3D + 2D)
  root.NOVA_SIMS['che-04-vsepr'] = (ctx) => {
    const sk = K();
    const state = { bonds: 4, lones: 0, rot: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function classify(b, l) {
      const sn = b + l;
      if (sn === 2) return { shape: 'Linear', angle: '180°', hyb: 'sp', polar: false, ex: 'CO₂ / BeCl₂' };
      if (sn === 3 && l === 0) return { shape: 'Trigonal Planar', angle: '120°', hyb: 'sp²', polar: false, ex: 'BF₃' };
      if (sn === 3 && l === 1) return { shape: 'Bent', angle: '117°', hyb: 'sp²', polar: true, ex: 'SO₂' };
      if (sn === 4 && l === 0) return { shape: 'Tetrahedral', angle: '109.5°', hyb: 'sp³', polar: false, ex: 'CH₄' };
      if (sn === 4 && l === 1) return { shape: 'Trigonal Pyramidal', angle: '107°', hyb: 'sp³', polar: true, ex: 'NH₃' };
      if (sn === 4 && l === 2) return { shape: 'Bent', angle: '104.5°', hyb: 'sp³', polar: true, ex: 'H₂O' };
      if (sn === 5 && l === 0) return { shape: 'Trigonal Bipyramidal', angle: '90° / 120°', hyb: 'sp³d', polar: false, ex: 'PCl₅' };
      if (sn === 5 && l === 1) return { shape: 'Seesaw', angle: '<90° / <120°', hyb: 'sp³d', polar: true, ex: 'SF₄' };
      if (sn === 6 && l === 0) return { shape: 'Octahedral', angle: '90°', hyb: 'sp³d²', polar: false, ex: 'SF₆' };
      return { shape: `AX${b}E${l}`, angle: '~90–109°', hyb: sn >= 5 ? 'sp³d' : 'sp³', polar: l > 0, ex: 'Custom' };
    }

    function getDirs(sn) {
      if (sn <= 2) return [[1, 0, 0], [-1, 0, 0]];
      if (sn === 3) return [[1, 0, 0], [-0.5, 0.866, 0], [-0.5, -0.866, 0]];
      if (sn === 4) return [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]];
      if (sn === 5) return [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]];
      return [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const group = new THREE.Group();
      scene.add(group);
      return { group, THREE };
    }).then(res => {
      if (res) { three = res; rebuild(); ctx.setBadge('3D VSEPR Lab'); }
      else ctx.setBadge('2D Fallback VSEPR');
    });

    function rebuild() {
      if (!three) return;
      const { THREE, group } = three;
      while (group.children.length) group.remove(group.children[0]);
      const sn = Math.min(6, Math.max(2, state.bonds + state.lones));
      const dirs = getDirs(sn);

      const central = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 24), new THREE.MeshStandardMaterial({ color: 0xFF3DAB, emissive: 0x7A0B45, emissiveIntensity: 0.5, roughness: 0.22 }));
      central.userData.annotationId = 'central';
      group.add(central);
      three.registerAnnotationTarget('central', central);
      for (let i = 0; i < sn; i++) {
        const d = new THREE.Vector3(...dirs[i]).normalize();
        const isLone = i >= state.bonds;
        const pos = d.clone().multiplyScalar(isLone ? 1.45 : 1.95);
        const sph = new THREE.Mesh(
          new THREE.SphereGeometry(isLone ? 0.24 : 0.26, 20, 20),
          new THREE.MeshStandardMaterial({
            color: isLone ? 0xFFB45E : 0x00E5FF,
            emissive: isLone ? 0x995200 : 0x006580,
            emissiveIntensity: isLone ? 0.6 : 0.5,
            transparent: isLone,
            opacity: isLone ? 0.72 : 1,
            roughness: 0.22
          })
        );
        sph.position.copy(pos);
        sph.userData.annotationId = isLone ? 'lones' : 'bonds';
        group.add(sph);
        three.registerAnnotationTarget(isLone ? 'lones' : 'bonds', sph);
        const stick = new THREE.Mesh(
          new THREE.CylinderGeometry(0.052, 0.052, pos.length(), 10),
          new THREE.MeshStandardMaterial({ color: 0xB45CFF, emissive: 0x45127a, emissiveIntensity: 0.4 })
        );
        stick.position.copy(pos.clone().multiplyScalar(0.5));
        stick.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
        stick.userData.annotationId = isLone ? 'lones' : 'bonds';
        group.add(stick);
      }
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.group.rotation.y = state.rot;
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        const { ctx: c, w, h } = main;
        c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, sn = Math.min(6, state.bonds + state.lones), dirs = getDirs(sn);
        dirs.forEach((d, i) => {
          const px = cx + d[0] * 100, py = cy - d[1] * 100;
          c.strokeStyle = '#141414'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
          c.fillStyle = i >= state.bonds ? '#f5e72d' : '#1d4fd6';
          c.beginPath(); c.arc(px, py, 16, 0, Math.PI * 2); c.fill();
        });
        c.fillStyle = '#141414'; c.beginPath(); c.arc(cx, cy, 24, 0, Math.PI * 2); c.fill();
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'bonds', label: 'Bonding Pairs', min: 2, max: 6, step: 1, unit: '', default: 4 },
      { type: 'range', key: 'lones', label: 'Lone Pairs', min: 0, max: 2, step: 1, unit: '', default: 0 }
    ], state, () => {
      if (state.bonds + state.lones > 6) state.lones = 6 - state.bonds;
      rebuild(); render();
    });

    return {
      tick(dt) { state.rot += dt * 0.45; render(); },
      step(dt) { state.rot += dt * 0.45; render(); },
      render,
      reset() { state.bonds = 4; state.lones = 0; rebuild(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const info = classify(state.bonds, state.lones);
        return {
          inputs: { bonds: state.bonds, lones: state.lones },
          metrics: [
            { label: 'Shape', value: info.shape },
            { label: 'Bond Angle', value: info.angle },
            { label: 'Hybridization', value: `${info.hyb} (${info.ex})` },
            { label: 'Polarity', value: info.polar ? 'Polar Dipole' : 'Nonpolar' }
          ],
          challengePassed: state.bonds === 2 && state.lones === 2
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // CHE-05: Ionic and Covalent Bonding
  root.NOVA_SIMS['che-05-bonding'] = (ctx) => {
    const sk = K();
    const EN = { H: 2.20, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Cl: 3.16, K: 0.82 };
    const state = { atomA: 'H', atomB: 'Cl', t: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const enA = EN[state.atomA], enB = EN[state.atomB];
      const dEN = Math.abs(enA - enB);
      const shift = (enB - enA) / 3.2; // -1 to +1 toward stronger puller
      const cx = w * 0.5, cy = h * 0.52, ax = cx - 95, bx = cx + 95;

      // Polarized electron cloud
      const cloudX = cx + shift * 85;
      const grad = c.createRadialGradient(cloudX, cy, 12, cloudX, cy, 125);
      grad.addColorStop(0, 'rgba(29,79,214,0.48)');
      grad.addColorStop(1, 'rgba(29,79,214,0.03)');
      c.fillStyle = grad;
      c.beginPath(); c.ellipse(cx + shift * 35, cy, 160, 74, 0, 0, Math.PI * 2); c.fill();

      // Nuclei
      const drawAtom = (x, sym, delta) => {
        c.fillStyle = '#141414'; c.beginPath(); c.arc(x, cy, 24, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff'; c.font = '700 15px Inter'; c.textAlign = 'center'; c.fillText(sym, x, cy + 5);
        c.fillStyle = '#f0491f'; c.font = '600 13px Inter'; c.fillText(delta, x, cy - 38);
      };
      const tagA = dEN > 1.7 ? (enA < enB ? '+1 Ion' : '−1 Ion') : (Math.abs(shift) < 0.08 ? 'δ0' : (enA < enB ? 'δ⁺' : 'δ⁻'));
      const tagB = dEN > 1.7 ? (enB < enA ? '+1 Ion' : '−1 Ion') : (Math.abs(shift) < 0.08 ? 'δ0' : (enB < enA ? 'δ⁺' : 'δ⁻'));
      drawAtom(ax, state.atomA, tagA);
      drawAtom(bx, state.atomB, tagB);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'atomA', label: 'Atom A', options: Object.keys(EN), default: 'H' },
      { type: 'select', key: 'atomB', label: 'Atom B', options: Object.keys(EN), default: 'Cl' }
    ], state, () => render());

    render();
    ctx.setBadge('Electronegativity & Polarity');
    return {
      tick(dt) { state.t += dt; render(); },
      step() { render(); },
      render,
      reset() { state.atomA = 'H'; state.atomB = 'Cl'; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const dEN = Math.abs(EN[state.atomA] - EN[state.atomB]);
        const ic = 100 * (1 - Math.exp(-0.25 * dEN * dEN));
        const kind = dEN < 0.4 ? 'Nonpolar Covalent' : (dEN <= 1.7 ? 'Polar Covalent' : 'Ionic Transfer');
        return {
          inputs: { atomA: state.atomA, atomB: state.atomB },
          metrics: [
            { label: 'ΔEN', value: dEN.toFixed(2) },
            { label: 'Bond Class', value: kind },
            { label: '% Ionic Character', value: `${ic.toFixed(1)}%` },
            { label: 'Pair EN', value: `${EN[state.atomA]} vs ${EN[state.atomB]}` }
          ],
          challengePassed: state.atomA !== state.atomB && dEN >= 0.8 && dEN <= 1.5
        };
      },
      destroy() {}
    };
  };

  // CHE-06: Chemical Equation Balancing
  root.NOVA_SIMS['che-06-balancing'] = (ctx) => {
    const sk = K();
    const RXNS = {
      propane: { label: 'C₃H₈ + O₂ → CO₂ + H₂O', r: [{ f: 'C₃H₈', a: { C: 3, H: 8 } }, { f: 'O₂', a: { O: 2 } }], p: [{ f: 'CO₂', a: { C: 1, O: 2 } }, { f: 'H₂O', a: { H: 2, O: 1 } }], ans: [1, 5, 3, 4] },
      rust: { label: 'Fe + O₂ → Fe₂O₃', r: [{ f: 'Fe', a: { Fe: 1 } }, { f: 'O₂', a: { O: 2 } }], p: [{ f: 'Fe₂O₃', a: { Fe: 2, O: 3 } }], ans: [4, 3, 2, 1] },
      haber: { label: 'N₂ + H₂ → NH₃', r: [{ f: 'N₂', a: { N: 2 } }, { f: 'H₂', a: { H: 2 } }], p: [{ f: 'NH₃', a: { N: 1, H: 3 } }], ans: [1, 3, 2, 1] }
    };
    const state = { rxn: 'propane', c1: 1, c2: 2, c3: 1, c4: 1, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function atomTotals() {
      const rx = RXNS[state.rxn];
      const left = {}, right = {};
      const rCoeffs = [state.c1, state.c2], pCoeffs = [state.c3, state.c4];
      rx.r.forEach((sp, i) => Object.entries(sp.a).forEach(([el, k]) => { left[el] = (left[el] || 0) + k * rCoeffs[i]; }));
      rx.p.forEach((sp, i) => Object.entries(sp.a).forEach(([el, k]) => { right[el] = (right[el] || 0) + k * pCoeffs[i]; }));
      const els = [...new Set([...Object.keys(left), ...Object.keys(right)])];
      const balanced = els.every(el => (left[el] || 0) === (right[el] || 0));
      return { left, right, els, balanced };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const rx = RXNS[state.rxn], { left, right, els, balanced } = atomTotals();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);

      const eqStr = `${state.c1} ${rx.r[0].f} + ${state.c2} ${rx.r[1].f}  →  ${state.c3} ${rx.p[0].f}` + (rx.p[1] ? ` + ${state.c4} ${rx.p[1].f}` : '');
      c.fillStyle = balanced ? '#1b6e42' : '#141414';
      c.font = '700 18px Inter'; c.textAlign = 'center';
      c.fillText(eqStr, w * 0.5, 52);

      // Visual atom balance bars
      els.forEach((el, idx) => {
        const y = 110 + idx * 78;
        const lv = left[el] || 0, rv = right[el] || 0;
        const eq = lv === rv;
        if (idx === Math.floor(state.playTime * 2) % Math.max(1, els.length)) {
          c.save(); c.strokeStyle = '#FF873D'; c.shadowColor = '#FF873D';
          c.shadowBlur = 10; c.lineWidth = 2; c.strokeRect(14, y - 22, w - 28, 54); c.restore();
        }
        c.fillStyle = '#141414'; c.font = '700 14px Inter'; c.textAlign = 'center';
        c.fillText(`${el} Atoms: Left ${lv} vs Right ${rv} ${eq ? '✓' : '✗'}`, w * 0.5, y);

        for (let i = 0; i < Math.min(lv, 14); i++) {
          c.fillStyle = eq ? '#1b6e42' : '#f0491f';
          c.beginPath(); c.arc(w * 0.44 - i * 18, y + 22, 7, 0, Math.PI * 2); c.fill();
        }
        for (let i = 0; i < Math.min(rv, 14); i++) {
          c.fillStyle = eq ? '#1b6e42' : '#1d4fd6';
          c.beginPath(); c.arc(w * 0.56 + i * 18, y + 22, 7, 0, Math.PI * 2); c.fill();
        }
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'rxn', label: 'Reaction', options: Object.entries(RXNS).map(([k, v]) => ({ value: k, label: v.label })), default: 'propane' },
      { type: 'range', key: 'c1', label: 'Coeff 1 (Reactant A)', min: 1, max: 8, step: 1, unit: '', default: 1 },
      { type: 'range', key: 'c2', label: 'Coeff 2 (Reactant B)', min: 1, max: 8, step: 1, unit: '', default: 2 },
      { type: 'range', key: 'c3', label: 'Coeff 3 (Product C)', min: 1, max: 8, step: 1, unit: '', default: 1 },
      { type: 'range', key: 'c4', label: 'Coeff 4 (Product D)', min: 1, max: 8, step: 1, unit: '', default: 1 }
    ], state, () => render());

    render();
    ctx.setBadge('Atom Conservation Scale');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); }, render,
      reset() { state.c1 = 1; state.c2 = 1; state.c3 = 1; state.c4 = 1; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { left, right, els, balanced } = atomTotals();
        return {
          inputs: { rxn: state.rxn, c1: state.c1, c2: state.c2, c3: state.c3, c4: state.c4 },
          metrics: [
            { label: 'Equation Status', value: balanced ? 'Balanced ✓' : 'Unbalanced ✗' },
            { label: 'Atom Balance', value: els.map(e => `${e}:${left[e]||0}=${right[e]||0}`).join(' ') }
          ],
          challengePassed: state.rxn === 'propane' && state.c1 === 1 && state.c2 === 5 && state.c3 === 3 && state.c4 === 4
        };
      },
      destroy() {}
    };
  };

  // CHE-07: Stoichiometry & Limiting Reagents
  root.NOVA_SIMS['che-07-stoich'] = (ctx) => {
    const sk = K();
    const state = { rxn: 'haber', nA: 3.0, nB: 6.0, progress: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function solve() {
      const cfg = state.rxn === 'haber'
        ? { A: 'N₂', B: 'H₂', P: 'NH₃', va: 1, vb: 3, vp: 2 }
        : { A: 'H₂', B: 'O₂', P: 'H₂O', va: 2, vb: 1, vp: 2 };
      const extA = state.nA / cfg.va, extB = state.nB / cfg.vb;
      const xi = Math.min(extA, extB) * state.progress;
      const limiting = Math.abs(extA - extB) < 0.02 ? 'Exact Stoichiometric' : (extA < extB ? cfg.A : cfg.B);
      return { cfg, xi, prod: xi * cfg.vp, remA: state.nA - xi * cfg.va, remB: state.nB - xi * cfg.vb, limiting };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const s = solve();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const bars = [
        { lbl: `${s.cfg.A} Input`, val: state.nA, col: '#1d4fd6' },
        { lbl: `${s.cfg.B} Input`, val: state.nB, col: '#f26b1d' },
        { lbl: `${s.cfg.P} Yield`, val: s.prod, col: '#1b6e42' },
        { lbl: `${s.cfg.A} Excess`, val: s.remA, col: '#86827a' },
        { lbl: `${s.cfg.B} Excess`, val: s.remB, col: '#86827a' }
      ];
      const maxV = Math.max(10, state.nA, state.nB, s.prod);
      const bw = 54, gap = (w - 80 - bars.length * bw) / (bars.length - 1);
      bars.forEach((b, i) => {
        const x = 40 + i * (bw + gap);
        const bh = (b.val / maxV) * (h - 120);
        c.fillStyle = b.col; c.fillRect(x, h - 55 - bh, bw, bh);
        c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'center';
        c.fillText(`${b.val.toFixed(1)}`, x + bw / 2, h - 62 - bh);
        c.fillText(b.lbl, x + bw / 2, h - 32);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'rxn', label: 'Reaction', options: [{ value: 'haber', label: 'N₂ + 3H₂ → 2NH₃' }, { value: 'water', label: '2H₂ + O₂ → 2H₂O' }], default: 'haber' },
      { type: 'range', key: 'nA', label: 'Reactant A (mol)', min: 0.5, max: 10, step: 0.5, unit: 'mol', default: 3.0 },
      { type: 'range', key: 'nB', label: 'Reactant B (mol)', min: 0.5, max: 12, step: 0.5, unit: 'mol', default: 6.0 }
    ], state, () => render());

    render();
    ctx.setBadge('Limiting Reagent Reactor');
    return {
      tick(dt = 0) {
        state.progress = Math.min(1, state.progress + Math.max(0, dt) * 0.25);
        render();
        if (state.progress >= 1) ctx.onRunState?.(false);
      },
      step() { state.progress = Math.min(1, state.progress + 0.12); render(); }, render,
      reset() { state.nA = 3; state.nB = 6; state.progress = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const s = solve();
        return {
          inputs: { rxn: state.rxn, nA: state.nA, nB: state.nB },
          timeline: { progress: state.progress, label: `${Math.round(state.progress * 100)}% reacted` },
          finished: state.progress >= 1,
          metrics: [
            { label: 'Limiting Reagent', value: s.limiting },
            { label: `Yield (${s.cfg.P})`, value: `${s.prod.toFixed(2)} mol` },
            { label: `Leftover ${s.cfg.A}`, value: `${s.remA.toFixed(2)} mol` },
            { label: `Leftover ${s.cfg.B}`, value: `${s.remB.toFixed(2)} mol` }
          ],
          challengePassed: state.rxn === 'haber' && Math.abs(s.prod - 6.0) < 0.05 && s.remA < 0.05 && s.remB < 0.05
        };
      },
      destroy() {}
    };
  };

  // CHE-08: Molarity & Solution Dilution
  root.NOVA_SIMS['che-08-molarity'] = (ctx) => {
    const sk = K();
    const state = { moles: 0.5, volL: 0.5, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const M = state.moles / state.volL;
      const alpha = Math.min(0.9, 0.12 + M * 0.28);
      const bx = w * 0.5 - 95, bw = 190, by = 60, bh = h - 105;
      const fillH = Math.min(bh - 14, (state.volL / 2.0) * (bh - 14));

      c.fillStyle = `rgba(29, 79, 214, ${alpha.toFixed(3)})`;
      c.fillRect(bx + 3, by + bh - fillH, bw - 6, fillH);
      c.strokeStyle = '#141414'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();
      c.fillStyle = '#141414'; c.font = '700 15px Inter'; c.textAlign = 'center';
      c.fillText(`${M.toFixed(2)} M (${state.moles.toFixed(2)} mol / ${state.volL.toFixed(2)} L)`, w * 0.5, 38);
      const particleCount = Math.min(24, Math.max(6, Math.round(state.moles * 20)));
      c.save(); c.fillStyle = '#FFB45E'; c.shadowColor = '#FF873D'; c.shadowBlur = 9;
      for (let i = 0; i < particleCount; i++) {
        const fx = (i * 0.61803398875 + state.playTime * 0.16) % 1;
        const fy = (i * 0.41421356237 + state.playTime * 0.11) % 1;
        const px = bx + 15 + fx * (bw - 30);
        const py = by + bh - 8 - fy * Math.max(8, fillH - 10);
        c.beginPath(); c.arc(px, py, 2.6, 0, Math.PI * 2); c.fill();
      }
      c.restore();
      c.fillStyle = '#86827a'; c.font = '11px Inter';
      c.fillText('Solute particles shown illustratively', w * 0.5, h - 12);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'moles', label: 'Solute CuSO₄ (mol)', min: 0.1, max: 2.0, step: 0.05, unit: 'mol', default: 0.5 },
      { type: 'range', key: 'volL', label: 'Total Volume V', min: 0.2, max: 2.0, step: 0.05, unit: 'L', default: 0.5 }
    ], state, () => render());

    render();
    ctx.setBadge('Molarity & Beer-Lambert');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.15; render(); }, render,
      reset() { state.moles = 0.5; state.volL = 0.5; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const M = state.moles / state.volL;
        const abs = Math.min(3.0, M * 0.65);
        return {
          inputs: { moles: state.moles, volL: state.volL },
          metrics: [
            { label: 'Molarity M', value: `${M.toFixed(3)} mol/L` },
            { label: 'Beer Absorbance A', value: abs.toFixed(3) },
            { label: 'Transmittance %T', value: `${(Math.pow(10, -abs) * 100).toFixed(1)}%` },
            { label: 'Solute Particles', value: `${(state.moles * 6.02).toFixed(2)}×10²³` }
          ],
          challengePassed: state.volL >= 0.80 && Math.abs(M - 0.50) <= 0.02
        };
      },
      destroy() {}
    };
  };

  // CHE-09: Acid-Base pH Simulator
  root.NOVA_SIMS['che-09-ph'] = (ctx) => {
    const sk = K();
    const state = { species: 'hcl', molarity: 0.1, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function calcPH() {
      const C = state.molarity, Kw = 1e-14;
      let hPlus = 1e-7;
      if (state.species === 'hcl') hPlus = 0.5 * (C + Math.sqrt(C * C + 4 * Kw));
      else if (state.species === 'acetic') {
        const Ka = 1.8e-5;
        hPlus = 0.5 * (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C));
      } else if (state.species === 'naoh') {
        const oh = 0.5 * (C + Math.sqrt(C * C + 4 * Kw));
        hPlus = Kw / oh;
      } else if (state.species === 'nh3') {
        const Kb = 1.8e-5;
        const oh = 0.5 * (-Kb + Math.sqrt(Kb * Kb + 4 * Kb * C));
        hPlus = Kw / oh;
      }
      const pH = Math.max(0, Math.min(14, -Math.log10(hPlus)));
      return { pH, pOH: 14 - pH, hPlus, ohMinus: Kw / hPlus };
    }

    function phColor(ph) {
      const hue = Math.round((ph / 14) * 260);
      return `hsl(${hue}, 78%, 52%)`;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const { pH } = calcPH();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);

      // Universal indicator spectrum bar
      for (let i = 0; i <= 14; i++) {
        const bx = 40 + (i / 15) * (w - 80);
        c.fillStyle = phColor(i);
        c.fillRect(bx, 34, (w - 80) / 15 - 2, 20);
      }
      const px = 40 + (pH / 14) * ((w - 80) * 14 / 15);
      c.fillStyle = '#141414';
      c.beginPath(); c.moveTo(px, 56); c.lineTo(px - 6, 68); c.lineTo(px + 6, 68); c.closePath(); c.fill();

      // Beaker
      const cx = w * 0.5, by = 100, bh = h - 135;
      c.fillStyle = phColor(pH);
      c.globalAlpha = 0.72;
      c.fillRect(cx - 85, by + 35, 170, bh - 35);
      c.globalAlpha = 1;
      c.strokeStyle = '#141414'; c.lineWidth = 2.5;
      c.strokeRect(cx - 85, by, 170, bh);
      c.fillStyle = '#141414'; c.font = '700 24px Inter'; c.textAlign = 'center';
      c.fillText(`pH ${pH.toFixed(2)}`, cx, by + bh * 0.55);
      // Qualitative ion animation helps learners relate the indicator colour to acid/base character.
      const hCount = Math.max(1, Math.round((14 - pH) / 14 * 12));
      const ohCount = Math.max(1, 12 - hCount);
      c.save(); c.shadowBlur = 9;
      for (const [count, color, phase] of [[hCount, '#FF873D', 0], [ohCount, '#00E5FF', 0.37]]) {
        c.fillStyle = color; c.shadowColor = color;
        for (let i = 0; i < count; i++) {
          const fx = (i * 0.61803398875 + state.playTime * 0.12 + phase) % 1;
          const fy = (i * 0.41421356237 + state.playTime * 0.09 + phase) % 1;
          c.beginPath(); c.arc(cx - 66 + fx * 132, by + 44 + fy * Math.max(8, bh - 54), 3, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore();
      c.fillStyle = '#fff'; c.font = '10px Inter';
      c.fillText('H⁺ orange · OH⁻ cyan · qualitative particle scale', cx, by + bh - 10);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'species', label: 'Solution', options: [{ value: 'hcl', label: 'Strong Acid (HCl)' }, { value: 'acetic', label: 'Weak Acid (Acetic)' }, { value: 'water', label: 'Pure Water' }, { value: 'nh3', label: 'Weak Base (NH₃)' }, { value: 'naoh', label: 'Strong Base (NaOH)' }], default: 'hcl' },
      { type: 'range', key: 'molarity', label: 'Molarity C', min: 0.0001, max: 1.0, step: 0.005, unit: 'M', default: 0.1 }
    ], state, () => render());

    render();
    ctx.setBadge('Logarithmic pH Lab');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.15; render(); }, render,
      reset() { state.species = 'hcl'; state.molarity = 0.1; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { pH, pOH, hPlus } = calcPH();
        return {
          inputs: { species: state.species, molarity: state.molarity },
          metrics: [
            { label: 'pH', value: pH.toFixed(2) },
            { label: 'pOH', value: pOH.toFixed(2) },
            { label: '[H⁺]', value: `${hPlus.toExponential(2)} M` },
            { label: 'Nature', value: pH < 6.8 ? 'Acidic' : (pH > 7.2 ? 'Alkaline' : 'Neutral') }
          ],
          challengePassed: pH >= 10.5 && pH <= 11.2
        };
      },
      destroy() {}
    };
  };

  // CHE-10: Acid-Base Titration
  root.NOVA_SIMS['che-10-titration'] = (ctx) => {
    const sk = K();
    const state = { acidType: 'hcl', Ma: 0.12, Va: 25, Mb: 0.10, Vb: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function phAt(Vb) {
      const na = state.Ma * state.Va * 0.001, nb = state.Mb * Vb * 0.001, Vt = (state.Va + Vb) * 0.001;
      if (state.acidType === 'hcl') {
        const diff = (na - nb) / Vt;
        if (diff > 1e-7) return Math.max(0, -Math.log10(diff));
        if (diff < -1e-7) return Math.min(14, 14 + Math.log10(-diff));
        return 7.0;
      }
      const Ka = 1.8e-5, pKa = 4.74;
      if (nb < na - 1e-7) {
        if (nb === 0) return -Math.log10(Math.sqrt(Ka * state.Ma));
        return pKa + Math.log10(nb / (na - nb));
      }
      const cb = na / Vt, Kb = 1e-14 / Ka;
      const ex = Math.max(0, (nb - na) / Vt);
      const oh = ex > 1e-5 ? ex : Math.sqrt(Kb * cb);
      return Math.min(14, 14 + Math.log10(oh));
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const g = sk.drawGrid(c, w * 0.72, h, 0, 50, 0, 14);
      const curPH = phAt(state.Vb);

      // Titration curve up to 50 mL
      c.strokeStyle = '#1d4fd6'; c.lineWidth = 2.5;
      c.beginPath();
      for (let v = 0; v <= 50; v += 0.5) {
        const px = g.toX(v), py = g.toY(phAt(v));
        if (v === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();

      c.fillStyle = '#ec3d8c';
      c.beginPath(); c.arc(g.toX(state.Vb), g.toY(curPH), 6, 0, Math.PI * 2); c.fill();

      // Flask on right side showing phenolphthalein indicator color
      const fx = w * 0.85, fy = h * 0.62;
      c.fillStyle = curPH >= 8.2 ? 'rgba(236,61,140,0.72)' : 'rgba(210,225,245,0.45)';
      c.fillRect(fx - 42, fy - 35, 84, 70);
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(fx - 42, fy - 35, 84, 70);
      c.fillStyle = '#141414'; c.font = '600 13px Inter'; c.textAlign = 'center';
      c.fillText(`pH ${curPH.toFixed(2)}`, fx, fy + 58);
      c.fillText(curPH >= 8.2 ? 'Pink Endpoint' : 'Colorless', fx, fy - 48);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'acidType', label: 'Flask Analyte (25 mL)', options: [{ value: 'hcl', label: 'Strong Acid (HCl)' }, { value: 'acetic', label: 'Weak Acid (Acetic)' }], default: 'hcl' },
      { type: 'range', key: 'Ma', label: 'Analyte Molarity', min: 0.06, max: 0.16, step: 0.01, unit: 'M', default: 0.12 },
      { type: 'range', key: 'Vb', label: 'Added NaOH (0.10 M)', min: 0, max: 50, step: 0.5, unit: 'mL', default: 0 }
    ], state, () => render());

    render();
    ctx.setBadge('Titration & Indicator');
    return {
      tick(dt = 0) {
        state.Vb = Math.min(50, state.Vb + Math.max(0, dt) * 8);
        render();
        if (state.Vb >= 50) ctx.onRunState?.(false);
      },
      step() { state.Vb = Math.min(50, state.Vb + 1); render(); }, render,
      reset() { state.Vb = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const Veq = (state.Ma * state.Va) / state.Mb;
        const pH = phAt(state.Vb);
        return {
          inputs: { acidType: state.acidType, Ma: state.Ma, Vb: state.Vb },
          timeline: { progress: state.Vb / 50, label: `NaOH added: ${state.Vb.toFixed(1)} mL` },
          finished: state.Vb >= 50,
          metrics: [
            { label: 'Added NaOH', value: `${state.Vb.toFixed(1)} mL` },
            { label: 'Flask pH', value: pH.toFixed(2) },
            { label: 'Equivalence V_eq', value: `${Veq.toFixed(1)} mL` },
            { label: 'Phenolphthalein', value: pH >= 8.2 ? 'Magenta' : 'Clear' }
          ],
          challengePassed: Math.abs(state.Ma - 0.12) < 0.005 && Math.abs(state.Vb - 30.0) <= 0.5
        };
      },
      destroy() {}
    };
  };

  // CHE-11: Gas Laws (Interactive 3D Kinetic Gas Piston Chamber + 2D Fallback)
  root.NOVA_SIMS['che-11-gas-laws'] = (ctx) => {
    const sk = K();
    const state = { n: 2.0, T: 300, V: 5.0, particles: Array.from({ length: 42 }, (_, i) => ({ x: ((i * 37) % 100) / 100, y: ((i * 53) % 100) / 100, z: ((i * 71) % 100) / 100, ax: Math.cos(i * 1.7), ay: Math.sin(i * 2.3), az: Math.cos(i * 3.1) })) };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.55, size: 20, divisions: 28, accentHex: 0xA64B20, minorHex: 0x2F170B, opacity: 0.58 });
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(6.0, 2.8, 2.8),
        new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x002d3b, transparent: true, opacity: 0.09, side: THREE.DoubleSide })
      );
      box.userData.annotationId = 'chamber';
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6.0, 2.8, 2.8)), new THREE.LineBasicMaterial({ color: 0x00E5FF, transparent: true, opacity: 0.72 }));
      const piston = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 2.75, 2.75),
        new THREE.MeshStandardMaterial({ color: 0xB45CFF, emissive: 0x45127a, emissiveIntensity: 0.45, roughness: 0.3 })
      );
      piston.userData.annotationId = 'piston';
      const spheres = state.particles.map((_, idx) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 12), new THREE.MeshStandardMaterial({ color: 0xFFB45E, emissive: 0xFF873D, emissiveIntensity: 0.72 }));
        if (idx === 0) s.userData.annotationId = 'molecules';
        scene.add(s);
        return s;
      });
      scene.add(box, wire, piston);
      return { box, piston, spheres, THREE };
    }, { yaw: 0.45, pitch: 0.35, radius: 9.0 }).then(res => {
      if (res) { three = res; ctx.setBadge('3D Kinetic Gas Chamber'); }
      else ctx.setBadge('Kinetic Gas Chamber');
    });

    function step(dt) {
      const spd = Math.sqrt(state.T / 300) * 0.55;
      state.particles.forEach(p => {
        p.x += p.ax * spd * dt;
        p.y += p.ay * spd * dt;
        p.z += p.az * spd * dt;
        if (p.x < 0.03 || p.x > 0.97) { p.ax *= -1; p.x = Math.max(0.03, Math.min(0.97, p.x)); }
        if (p.y < 0.03 || p.y > 0.97) { p.ay *= -1; p.y = Math.max(0.03, Math.min(0.97, p.y)); }
        if (p.z < 0.03 || p.z > 0.97) { p.az *= -1; p.z = Math.max(0.03, Math.min(0.97, p.z)); }
      });
    }

    function render() {
      const activeCount = Math.round(state.n * 14);
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const usableW = (state.V / 10) * 5.7;
        const leftX = -2.9;
        three.piston.position.set(leftX + usableW, 0, 0);
        const colHex = state.T > 420 ? 0xf0491f : (state.T < 240 ? 0x1d4fd6 : 0xf26b1d);
        three.spheres.forEach((sp, i) => {
          sp.visible = i < activeCount;
          if (sp.visible) {
            const p = state.particles[i];
            sp.position.set(leftX + 0.1 + p.x * (usableW - 0.25), (p.y - 0.5) * 2.4, (p.z - 0.5) * 2.4);
            sp.material.color.setHex(colHex);
          }
        });
        three.registerAnnotationTarget('piston', three.piston);
        three.registerAnnotationTarget('molecules', three.spheres[0]);
        three.registerAnnotationTarget('chamber', new THREE.Vector3(-2.6, 1.1, 0.8));
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
        return;
      }

      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const maxW = w - 100, curW = (state.V / 10) * maxW;
      const boxX = 50, boxY = 45, boxH = h - 80;

      c.fillStyle = 'rgba(20,20,20,0.04)';
      c.fillRect(boxX, boxY, curW, boxH);
      c.strokeStyle = '#141414'; c.lineWidth = 2.5;
      c.strokeRect(boxX, boxY, maxW, boxH);
      c.fillStyle = '#5c4b99';
      c.fillRect(boxX + curW, boxY, 12, boxH);

      c.fillStyle = state.T > 420 ? '#f0491f' : (state.T < 240 ? '#1d4fd6' : '#141414');
      for (let i = 0; i < Math.min(state.particles.length, activeCount); i++) {
        const p = state.particles[i];
        c.beginPath(); c.arc(boxX + p.x * curW, boxY + p.y * boxH, 4.5, 0, Math.PI * 2); c.fill();
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'V', label: 'Volume V', min: 1.5, max: 10.0, step: 0.25, unit: 'L', default: 5.0 },
      { type: 'range', key: 'T', label: 'Temperature T', min: 150, max: 600, step: 5, unit: 'K', default: 300 },
      { type: 'range', key: 'n', label: 'Gas Moles n', min: 0.5, max: 3.0, step: 0.25, unit: 'mol', default: 2.0 }
    ], state, () => render());

    render();
    ctx.setBadge('3D Kinetic Gas Chamber');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { state.V = 5.0; state.T = 300; state.n = 2.0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const R = 0.08206;
        const P = (state.n * R * state.T) / state.V;
        const vrms = Math.sqrt((3 * 8.314 * state.T) / 0.028);
        return {
          inputs: { V: state.V, T: state.T, n: state.n },
          metrics: [
            { label: 'Pressure P', value: `${P.toFixed(2)} atm` },
            { label: 'RMS Speed (N₂)', value: `${vrms.toFixed(0)} m/s` },
            { label: 'P·V Product', value: `${(P * state.V).toFixed(2)} L·atm` },
            { label: 'Kinetic E_avg', value: `${(1.5 * 8.314 * state.T / 1000).toFixed(2)} kJ/mol` }
          ],
          challengePassed: Math.abs(state.n - 2.0) < 0.1 && Math.abs(state.V - 5.0) < 0.15 && Math.abs(P - 10.0) <= 0.3
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // CHE-12: Calorimetry and Enthalpy
  root.NOVA_SIMS['che-12-calorimetry'] = (ctx) => {
    const sk = K();
    const SAMPLES = {
      cu: { name: 'Hot Copper (Cu)', c: 0.385, type: 'metal', T0: 95 },
      al: { name: 'Hot Aluminum (Al)', c: 0.897, type: 'metal', T0: 95 },
      nh4no3: { name: 'NH₄NO₃ Cold Salt', dH: 25700, mw: 80.04, type: 'salt' },
      cacl2: { name: 'CaCl₂ Hot Salt', dH: -81300, mw: 110.98, type: 'salt' }
    };
    const state = { sample: 'nh4no3', mSample: 16, mWater: 100, Twater: 22, t: 0, hist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);

    function targetTemp() {
      const s = SAMPLES[state.sample];
      if (s.type === 'metal') {
        return (state.mSample * s.c * s.T0 + state.mWater * 4.184 * state.Twater) / (state.mSample * s.c + state.mWater * 4.184);
      }
      const moles = state.mSample / s.mw;
      const qWater = -moles * s.dH;
      return state.Twater + qWater / ((state.mWater + state.mSample) * 4.184);
    }

    function reset() { state.t = 0; state.hist = [{ t: 0, T: state.Twater }]; }
    function step(dt) {
      state.t += dt;
      const Tf = targetTemp();
      const curT = Tf + (state.Twater - Tf) * Math.exp(-state.t * 0.8);
      state.hist.push({ t: state.t, T: curT });
      if (state.hist.length > 180) state.hist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      const Tf = targetTemp();
      const curT = state.hist.length ? state.hist[state.hist.length - 1].T : state.Twater;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);

      // Thermometer & Calorimeter cup
      c.fillStyle = curT < 15 ? 'rgba(29,79,214,0.22)' : (curT > 32 ? 'rgba(240,73,31,0.25)' : 'rgba(29,79,214,0.12)');
      c.fillRect(42, 70, 120, h - 110);
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(42, 50, 120, h - 90);
      c.fillStyle = '#141414'; c.font = '700 18px Inter'; c.textAlign = 'center';
      c.fillText(`${curT.toFixed(1)} °C`, 102, h * 0.55);

      const gCtx = { ctx: c };
      c.save();
      c.translate(190, 0);
      sk.drawLineSeries(c, w - 200, h, [
        { label: 'Bath T(t)', color: Tf < state.Twater ? '#1d4fd6' : '#f0491f', points: state.hist.map(p => ({ x: p.t, y: p.T })) }
      ], { xMin: 0, xMax: Math.max(8, state.t), yMin: Math.min(0, Tf - 5), yMax: Math.max(40, Tf + 8), title: `Calorimeter Temperature Curve (Eq: ${Tf.toFixed(1)} °C)` });
      c.restore();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'sample', label: 'Calorimeter Sample', options: Object.entries(SAMPLES).map(([k, v]) => ({ value: k, label: v.name })), default: 'nh4no3' },
      { type: 'range', key: 'mSample', label: 'Sample Mass', min: 5, max: 100, step: 1, unit: 'g', default: 16 },
      { type: 'range', key: 'mWater', label: 'Water Bath Mass', min: 50, max: 300, step: 10, unit: 'g', default: 100 }
    ], state, () => { reset(); render(); });

    reset();
    ctx.setBadge('Insulated Calorimeter');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const Tf = targetTemp();
        return {
          inputs: { sample: state.sample, mSample: state.mSample, mWater: state.mWater },
          metrics: [
            { label: 'Equilibrium T_f', value: `${Tf.toFixed(2)} °C` },
            { label: 'ΔT Bath', value: `${(Tf - state.Twater).toFixed(2)} °C` },
            { label: 'Thermal Sign', value: Tf < state.Twater ? 'Endothermic (ΔH>0)' : 'Exothermic' },
            { label: 'Heat q_water', value: `${((state.mWater * 4.184 * (Tf - state.Twater)) / 1000).toFixed(2)} kJ` }
          ],
          challengePassed: state.sample === 'nh4no3' && Math.abs(state.mWater - 100) < 5 && Tf <= 12.0
        };
      },
      destroy() {}
    };
  };

  // CHE-13: Chemical Reaction Kinetics
  root.NOVA_SIMS['che-13-kinetics'] = (ctx) => {
    const sk = K();
    const state = { T: 320, Ea: 52, catalyst: false, t: 0, hist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);

    function rateK() {
      const effEa = Math.max(15, state.Ea - (state.catalyst ? 18 : 0)) * 1000;
      return 3.5e5 * Math.exp(-effEa / (8.314 * state.T));
    }

    function reset() { state.t = 0; state.hist = [{ x: 0, y: 1.0 }]; }
    function step(dt) {
      state.t += dt;
      const k = rateK();
      state.hist.push({ x: state.t, y: Math.exp(-k * state.t) });
      if (state.hist.length > 180) state.hist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      const k = rateK(), effEa = Math.max(15, state.Ea - (state.catalyst ? 18 : 0));
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);

      // Left half: Reaction Energy Profile; Right half: [A](t) decay
      const lw = w * 0.46;
      c.strokeStyle = 'rgba(20,20,20,0.22)'; c.beginPath(); c.moveTo(28, h - 40); c.lineTo(lw, h - 40); c.stroke();
      const drawBarrier = (ea, col, dashed) => {
        c.save(); c.strokeStyle = col; c.lineWidth = 2.5;
        if (dashed) c.setLineDash([5, 4]);
        c.beginPath();
        c.moveTo(35, h * 0.58);
        c.bezierCurveTo(lw * 0.35, h * 0.58, lw * 0.45, Math.max(40, h * 0.58 - ea * 2.1), lw * 0.55, Math.max(40, h * 0.58 - ea * 2.1));
        c.bezierCurveTo(lw * 0.68, Math.max(40, h * 0.58 - ea * 2.1), lw * 0.72, h * 0.75, lw - 12, h * 0.75);
        c.stroke(); c.restore();
      };
      drawBarrier(state.Ea, '#86827a', state.catalyst);
      if (state.catalyst) drawBarrier(effEa, '#1b6e42', false);

      c.save(); c.translate(w * 0.48, 0);
      sk.drawLineSeries(c, w * 0.5, h, [
        { label: '[A](t)', color: '#1d4fd6', points: state.hist }
      ], { xMin: 0, xMax: Math.max(10, state.t), yMin: 0, yMax: 1.05, title: `1st-Order Decay (t_½ = ${(Math.LN2 / k).toFixed(2)} s)` });
      c.restore();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'T', label: 'Temperature T', min: 250, max: 520, step: 5, unit: 'K', default: 320 },
      { type: 'range', key: 'Ea', label: 'Uncatalyzed E_a', min: 35, max: 80, step: 1, unit: 'kJ/mol', default: 52 },
      { type: 'toggle', key: 'catalyst', label: 'Add Catalyst (−18 kJ/mol)', default: false }
    ], state, () => { reset(); render(); });

    reset();
    ctx.setBadge('Arrhenius Kinetics');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const k = rateK(), thalf = Math.LN2 / k;
        return {
          inputs: { T: state.T, Ea: state.Ea, catalyst: state.catalyst },
          metrics: [
            { label: 'Rate Constant k', value: `${k.toFixed(4)} s⁻¹` },
            { label: 'Half-Life t_½', value: `${thalf.toFixed(2)} s` },
            { label: 'Active Barrier', value: `${Math.max(15, state.Ea - (state.catalyst ? 18 : 0))} kJ/mol` },
            { label: '[A] Remaining', value: `${(Math.exp(-k * state.t) * 100).toFixed(1)}%` }
          ],
          challengePassed: state.T <= 330 && thalf < 8.0
        };
      },
      destroy() {}
    };
  };

  // CHE-14: Chemical Equilibrium (N₂O₄ ⇌ 2 NO₂)
  root.NOVA_SIMS['che-14-equilibrium'] = (ctx) => {
    const sk = K();
    const state = { T: 310, V: 1.5, fracNO2: 0.35 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function calcEq() {
      // K(T) grows rapidly with endothermic heat: N2O4 -> 2 NO2
      const Kc = 0.015 * Math.exp(6800 * (1 / 298 - 1 / state.T));
      // n_tot = 1 mol -> [N2O4] = (1-alpha)/V, [NO2] = 2*alpha/V => 4 a^2 / (V(1-a)) = Kc
      const b = Kc * state.V * 0.25;
      const alpha = (-b + Math.sqrt(b * b + 4 * b)) * 0.5;
      const fracNO2 = (2 * alpha) / (1 + alpha);
      return { Kc, alpha, fracNO2 };
    }

    function step(dt) {
      const { fracNO2 } = calcEq();
      state.fracNO2 += (fracNO2 - state.fracNO2) * Math.min(1, dt * 3);
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const bx = 60, by = 40, maxW = w - 120, curW = (state.V / 3.0) * maxW, bh = h - 80;
      c.fillStyle = `rgba(194, 72, 18, ${(0.08 + state.fracNO2 * 0.72).toFixed(2)})`;
      c.fillRect(bx, by, curW, bh);
      c.strokeStyle = '#141414'; c.lineWidth = 2.5;
      c.strokeRect(bx, by, maxW, bh);
      c.fillStyle = '#141414'; c.fillRect(bx + curW, by, 10, bh);

      c.fillStyle = '#141414'; c.font = '700 16px Inter'; c.textAlign = 'center';
      c.fillText(`N₂O₄ (Colorless) ⇌ 2 NO₂ (Brown)  —  ${(state.fracNO2 * 100).toFixed(1)}% NO₂`, bx + curW * 0.5, h * 0.5);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'T', label: 'Temperature T', min: 260, max: 430, step: 5, unit: 'K', default: 310 },
      { type: 'range', key: 'V', label: 'Container Volume V', min: 0.4, max: 3.0, step: 0.1, unit: 'L', default: 1.5 }
    ], state, () => render());

    ctx.setBadge('Le Chatelier Equilibrium');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { state.T = 310; state.V = 1.5; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { Kc, fracNO2 } = calcEq();
        return {
          inputs: { T: state.T, V: state.V },
          metrics: [
            { label: 'Equilibrium K_c', value: Kc.toFixed(3) },
            { label: 'NO₂ Mole Fraction', value: `${(fracNO2 * 100).toFixed(1)}%` },
            { label: 'N₂O₄ Fraction', value: `${((1 - fracNO2) * 100).toFixed(1)}%` },
            { label: 'Gas Color', value: fracNO2 > 0.6 ? 'Deep Amber' : (fracNO2 < 0.2 ? 'Nearly Clear' : 'Light Brown') }
          ],
          challengePassed: fracNO2 >= 0.75
        };
      },
      destroy() {}
    };
  };

  // CHE-15: Redox & Electrochemistry
  root.NOVA_SIMS['che-15-redox'] = (ctx) => {
    const sk = K();
    const CELLS = { Mg: -2.37, Zn: -0.76, Fe: -0.44, Cu: 0.34, Ag: 0.80 };
    const state = { left: 'Zn', right: 'Cu', cLeft: 1.0, cRight: 1.0, bridge: true, flow: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function solve() {
      const eL = CELLS[state.left], eR = CELLS[state.right];
      const rightIsCathode = eR >= eL;
      const e0 = Math.abs(eR - eL);
      const q = rightIsCathode ? state.cLeft / state.cRight : state.cRight / state.cLeft;
      const eCell = state.bridge ? Math.max(0, e0 - (0.0592 / 2) * Math.log10(q)) : 0;
      return { anode: rightIsCathode ? state.left : state.right, cathode: rightIsCathode ? state.right : state.left, e0, eCell, rightIsCathode };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const { anode, cathode, eCell, rightIsCathode } = solve();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);

      // Two beakers
      const b1x = w * 0.14, b2x = w * 0.62, bw = w * 0.24, by = h * 0.42, bh = h * 0.45;
      [b1x, b2x].forEach((bx, idx) => {
        c.fillStyle = idx === 0 && state.left === 'Cu' || idx === 1 && state.right === 'Cu' ? 'rgba(29,79,214,0.2)' : 'rgba(20,20,20,0.06)';
        c.fillRect(bx, by, bw, bh);
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(bx, by, bw, bh);
        // Electrode
        c.fillStyle = '#86827a'; c.fillRect(bx + bw * 0.42, by - 25, bw * 0.16, bh * 0.85);
        c.fillStyle = '#141414'; c.font = '700 13px Inter'; c.textAlign = 'center';
        c.fillText(idx === 0 ? state.left : state.right, bx + bw * 0.5, by + bh + 22);
      });

      // Salt bridge
      if (state.bridge) {
        c.strokeStyle = '#efe6d4'; c.lineWidth = 14;
        c.beginPath(); c.moveTo(b1x + bw * 0.78, by + 35); c.lineTo(b1x + bw * 0.78, by - 12);
        c.lineTo(b2x + bw * 0.22, by - 12); c.lineTo(b2x + bw * 0.22, by + 35); c.stroke();
        c.strokeStyle = '#141414'; c.lineWidth = 1.5; c.stroke();
      }

      // Wire & Voltmeter
      const wLx = b1x + bw * 0.5, wRx = b2x + bw * 0.5, wy = 56;
      c.strokeStyle = '#141414'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(wLx, by - 25); c.lineTo(wLx, wy); c.lineTo(wRx, wy); c.lineTo(wRx, by - 25); c.stroke();
      c.fillStyle = '#141414'; c.beginPath(); c.arc(w * 0.5, wy, 26, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f5e72d'; c.font = '700 13px Inter'; c.textAlign = 'center';
      c.fillText(`${eCell.toFixed(2)}V`, w * 0.5, wy + 5);

      if (state.bridge && eCell > 0.01) {
        for (let i = 0; i < 4; i++) {
          const u = (state.flow + i * 0.25) % 1;
          const px = rightIsCathode ? (wLx + u * (wRx - wLx)) : (wRx - u * (wRx - wLx));
          c.fillStyle = '#f26b1d'; c.beginPath(); c.arc(px, wy, 4.5, 0, Math.PI * 2); c.fill();
        }
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter';
      c.fillText(`Anode (Ox): ${anode}  →  Cathode (Red): ${cathode}`, w * 0.5, h - 18);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'left', label: 'Left Electrode', options: Object.keys(CELLS), default: 'Zn' },
      { type: 'select', key: 'right', label: 'Right Electrode', options: Object.keys(CELLS), default: 'Cu' },
      { type: 'range', key: 'cLeft', label: 'Left [Ion]', min: 0.05, max: 2.0, step: 0.05, unit: 'M', default: 1.0 },
      { type: 'range', key: 'cRight', label: 'Right [Ion]', min: 0.05, max: 2.0, step: 0.05, unit: 'M', default: 1.0 },
      { type: 'toggle', key: 'bridge', label: 'Salt Bridge Connected', default: true }
    ], state, () => render());

    ctx.setBadge('Galvanic Cell Lab');
    return {
      tick(dt) { state.flow += dt * 0.55; render(); },
      step(dt) { state.flow += dt * 0.55; render(); },
      render,
      reset() { state.left = 'Zn'; state.right = 'Cu'; state.bridge = true; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const s = solve();
        return {
          inputs: { left: state.left, right: state.right, cLeft: state.cLeft, cRight: state.cRight, bridge: state.bridge },
          metrics: [
            { label: 'Cell Voltage E_cell', value: `${s.eCell.toFixed(2)} V` },
            { label: 'Standard E°_cell', value: `${s.e0.toFixed(2)} V` },
            { label: 'Anode (Loses e⁻)', value: s.anode },
            { label: 'Cathode (Plates)', value: s.cathode }
          ],
          challengePassed: state.bridge && s.eCell >= 2.50
        };
      },
      destroy() {}
    };
  };

  // CHE-16: Organic Chemistry & Functional Groups (3D + 2D)
  root.NOVA_SIMS['che-16-organic'] = (ctx) => {
    const sk = K();
    const FAMILIES = {
      alkane: { name: 'Alkane (C–C)', group: 'Hydrocarbon (sp³)', bpBase: -42, hbond: 'No (London only)' },
      alkene: { name: 'Alkene (C=C)', group: 'Planar sp² Double Bond', bpBase: -47, hbond: 'No' },
      alcohol: { name: 'Alcohol (–OH)', group: 'Hydroxyl Polar Group', bpBase: 97, hbond: 'Strong O–H···O' },
      aldehyde: { name: 'Aldehyde (–CHO)', group: 'Terminal Carbonyl C=O', bpBase: 49, hbond: 'Acceptor only' },
      carboxylic: { name: 'Carboxylic Acid (–COOH)', group: 'Dimer H-Bonding Acid', bpBase: 141, hbond: 'Dual Strong Dimer' },
      amine: { name: 'Amine (–NH₂)', group: 'Basic Nitrogen Group', bpBase: 48, hbond: 'Moderate N–H' }
    };
    const state = { family: 'alcohol', chain: 3, rot: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function buildMoleculeData() {
      const atoms = [], bonds = [];
      for (let i = 0; i < state.chain; i++) {
        atoms.push({ x: (i - (state.chain - 1) * 0.5) * 1.15, y: (i % 2 === 0 ? -0.35 : 0.35), z: 0, el: 'C' });
        if (i > 0) bonds.push([i - 1, i, state.family === 'alkene' && i === state.chain - 1 ? 2 : 1]);
      }
      const last = state.chain - 1;
      const lx = atoms[last].x + 1.05, ly = atoms[last].y;
      if (state.family === 'alcohol') {
        atoms.push({ x: lx, y: ly + 0.5, z: 0.3, el: 'O' });
        atoms.push({ x: lx + 0.65, y: ly + 0.9, z: 0.3, el: 'H' });
        bonds.push([last, atoms.length - 2, 1], [atoms.length - 2, atoms.length - 1, 1]);
      } else if (state.family === 'aldehyde') {
        atoms.push({ x: lx, y: ly + 0.65, z: 0, el: 'O' });
        bonds.push([last, atoms.length - 1, 2]);
      } else if (state.family === 'carboxylic') {
        atoms.push({ x: lx, y: ly + 0.72, z: 0, el: 'O' });
        atoms.push({ x: lx, y: ly - 0.72, z: 0, el: 'O' });
        atoms.push({ x: lx + 0.65, y: ly - 1.05, z: 0, el: 'H' });
        bonds.push([last, atoms.length - 3, 2], [last, atoms.length - 2, 1], [atoms.length - 2, atoms.length - 1, 1]);
      } else if (state.family === 'amine') {
        atoms.push({ x: lx, y: ly + 0.5, z: 0, el: 'N' });
        bonds.push([last, atoms.length - 1, 1]);
      }
      return { atoms, bonds };
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const group = new THREE.Group();
      scene.add(group);
      return { group, THREE };
    }).then(res => {
      if (res) { three = res; rebuild(); ctx.setBadge('3D Functional Explorer'); }
      else ctx.setBadge('2D Fallback Organic');
    });

    function rebuild() {
      if (!three) return;
      const { THREE, group } = three;
      while (group.children.length) group.remove(group.children[0]);
      const { atoms, bonds } = buildMoleculeData();
      const COL = { C: 0xB45CFF, O: 0xFF4E42, N: 0x00E5FF, H: 0x39FF88 };
      const RAD = { C: 0.27, O: 0.25, N: 0.26, H: 0.17 };
      atoms.forEach((a, idx) => {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(RAD[a.el], 20, 20),
          new THREE.MeshStandardMaterial({ color: COL[a.el], emissive: COL[a.el], emissiveIntensity: 0.42, roughness: 0.22 })
        );
        m.position.set(a.x, a.y, a.z);
        const aid = a.el === 'C' ? 'backbone' : 'funcgroup';
        m.userData.annotationId = aid;
        group.add(m);
        if (idx === 0) three.registerAnnotationTarget('backbone', m);
        if (a.el !== 'C') three.registerAnnotationTarget('funcgroup', m);
      });
      bonds.forEach(([i, j], bi) => {
        const p1 = new THREE.Vector3(atoms[i].x, atoms[i].y, atoms[i].z);
        const p2 = new THREE.Vector3(atoms[j].x, atoms[j].y, atoms[j].z);
        const dir = p2.clone().sub(p1);
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, dir.length(), 10),
          new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x005266, emissiveIntensity: 0.45 })
        );
        cyl.position.copy(p1).addScaledVector(dir, 0.5);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        cyl.userData.annotationId = 'bonds';
        group.add(cyl);
        if (bi === 0) three.registerAnnotationTarget('bonds', cyl);
      });
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.group.rotation.y = state.rot;
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        const { ctx: c, w, h } = main;
        c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
        const { atoms, bonds } = buildMoleculeData();
        const cx = w * 0.5, cy = h * 0.5, sc = 56;
        bonds.forEach(([i, j, ord]) => {
          c.strokeStyle = '#141414'; c.lineWidth = ord === 2 ? 5 : 2.5;
          c.beginPath(); c.moveTo(cx + atoms[i].x * sc, cy - atoms[i].y * sc); c.lineTo(cx + atoms[j].x * sc, cy - atoms[j].y * sc); c.stroke();
        });
        atoms.forEach(a => {
          c.fillStyle = a.el === 'O' ? '#f0491f' : (a.el === 'N' ? '#1d4fd6' : '#141414');
          c.beginPath(); c.arc(cx + a.x * sc, cy - a.y * sc, a.el === 'H' ? 11 : 18, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fff'; c.font = '700 12px Inter'; c.textAlign = 'center'; c.fillText(a.el, cx + a.x * sc, cy - a.y * sc + 4);
        });
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'family', label: 'Functional Group', options: Object.entries(FAMILIES).map(([k, v]) => ({ value: k, label: v.name })), default: 'alcohol' },
      { type: 'range', key: 'chain', label: 'Carbon Chain Length', min: 2, max: 5, step: 1, unit: 'C', default: 3 }
    ], state, () => { rebuild(); render(); });

    return {
      tick(dt) { state.rot += dt * 0.45; render(); },
      step(dt) { state.rot += dt * 0.45; render(); },
      render,
      reset() { state.family = 'alcohol'; state.chain = 3; rebuild(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const f = FAMILIES[state.family];
        const bp = f.bpBase + (state.chain - 3) * 24;
        const PREFIX = ['', 'Meth', 'Eth', 'Prop', 'But', 'Pent'];
        return {
          inputs: { family: state.family, chain: state.chain },
          metrics: [
            { label: 'Functional Motif', value: f.group },
            { label: 'IUPAC Prefix', value: `${PREFIX[state.chain]} (${state.chain}C)` },
            { label: 'Est. Boiling Pt', value: `${bp} °C` },
            { label: 'H-Bonding', value: f.hbond }
          ],
          challengePassed: state.family === 'carboxylic' && state.chain === 3
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
