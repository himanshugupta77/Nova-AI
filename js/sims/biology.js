(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // BIO-01: Cell Structure & Organelles (Interactive 3D Cutaway Cell + Clickable Organelles + 2D Fallback)
  root.NOVA_SIMS['bio-01-cell'] = (ctx) => {
    const sk = K();
    const ORG = {
      nucleus: { name: 'Nucleus', role: 'Houses DNA & transcribes mRNA blueprints.', col: '#5c4b99', hex: 0x5c4b99, x: 0, y: 0, r: 38 },
      membrane: { name: 'Cell Membrane', role: 'Phospholipid bilayer / plant wall regulating transport.', col: '#1d4fd6', hex: 0x1d4fd6, x: -165, y: 20, r: 22 },
      cytoplasm: { name: 'Cytoplasm', role: 'Cytosolic medium suspending organelles and glycolysis.', col: '#d97706', hex: 0xf5c542, x: 15, y: 65, r: 22 },
      mito: { name: 'Mitochondria', role: 'Generates ATP via cellular respiration across folded cristae.', col: '#f26b1d', hex: 0xf26b1d, x: 115, y: 45, r: 24 },
      ribosomes: { name: 'Ribosomes', role: 'Translates mRNA codons into functional polypeptide chains.', col: '#1b6e42', hex: 0x1b6e42, x: -75, y: -55, r: 18 },
      rer: { name: 'Endoplasmic Reticulum', role: 'Synthesizes & folds secretory and membrane proteins.', col: '#d92d7c', hex: 0xd92d7c, x: -65, y: 15, r: 24 },
      golgi: { name: 'Golgi Apparatus', role: 'Modifies, sorts, and packages proteins into vesicles.', col: '#b42318', hex: 0xb42318, x: 95, y: -52, r: 24 },
      chloro: { name: 'Chloroplast', role: 'Plant organelle capturing solar photons to fix CO₂ into glucose.', col: '#15803d', hex: 0x15803d, x: 105, y: -85, r: 24, plantOnly: true },
      vacuole: { name: 'Central Vacuole', role: 'Large plant fluid sac maintaining osmotic turgor pressure.', col: '#0e7490', hex: 0x0ea5e9, x: -30, y: 82, r: 30, plantOnly: true }
    };
    const state = { type: 'animal', activity: 1.0, selected: 'nucleus', inspected: new Set(['nucleus']), t: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let zones = [];
    let three = null;

    function selectOrganelle(id) {
      if (!ORG[id]) return;
      state.selected = id;
      state.inspected.add(id);
      if (three) three.highlightComponent(id);
      ctx.selectAnnotation?.(id);
      ctx.notifyChange?.();
    }

    main.canvas.addEventListener('pointerdown', (e) => {
      const r = main.canvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const hit = zones.find(z => Math.hypot(mx - z.px, my - z.py) <= z.r + 6);
      if (hit) { selectOrganelle(hit.id); render(); }
    });

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.75, size: 20, divisions: 26, accentHex: 0x71401F, minorHex: 0x261409, opacity: 0.46 });
      const group = new THREE.Group();
      scene.add(group);
      return { group, vesicles: [], THREE };
    }, { yaw: 0.42, pitch: 0.46, radius: 8.6 }).then(res => {
      if (res) {
        three = res;
        three.onPickAnnotation(id => {
          state.selected = id;
          state.inspected.add(id);
          ctx.selectAnnotation?.(id);
          ctx.notifyChange?.();
        });
        rebuild3D();
        ctx.setBadge('3D Cutaway Cell Model');
      } else {
        ctx.setBadge('Clickable Cell Lab');
      }
    });

    function rebuild3D() {
      if (!three) return;
      const { THREE, group } = three;
      while (group.children.length) {
        const ch = group.children.pop();
        if (ch.geometry) ch.geometry.dispose();
        if (ch.material) ch.material.dispose();
      }
      three.vesicles = [];
      const isPlant = state.type === 'plant';

      const memGeo = isPlant ? new THREE.BoxGeometry(5.6, 2.4, 3.8) : new THREE.SphereGeometry(2.8, 32, 24, 0, Math.PI * 2, Math.PI * 0.28, Math.PI * 0.72);
      const memMat = new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x004959, emissiveIntensity: 0.25, transparent: true, opacity: isPlant ? 0.22 : 0.28, side: THREE.DoubleSide });
      const memMesh = new THREE.Mesh(memGeo, memMat);
      memMesh.userData.annotationId = 'membrane';
      group.add(memMesh);
      three.registerAnnotationTarget('membrane', new THREE.Vector3(-2.5, 0.2, 0.4));

      const cytoMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(isPlant ? 2.4 : 2.55, isPlant ? 2.4 : 2.35, 0.45, 32),
        new THREE.MeshStandardMaterial({ color: 0x3685FF, emissive: 0x0b2659, emissiveIntensity: 0.22, transparent: true, opacity: 0.34 })
      );
      cytoMesh.position.y = -0.35;
      cytoMesh.userData.annotationId = 'cytoplasm';
      group.add(cytoMesh);
      three.registerAnnotationTarget('cytoplasm', new THREE.Vector3(0.2, -0.35, 1.55));

      const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.82, 24, 24), new THREE.MeshStandardMaterial({ color: 0xB45CFF, emissive: 0x3a1066, emissiveIntensity: 0.36, roughness: 0.3 }));
      nuc.position.set(isPlant ? -0.75 : 0, 0.15, 0);
      nuc.userData.annotationId = 'nucleus';
      nuc.add(new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), new THREE.MeshStandardMaterial({ color: 0xFF3DAB, emissive: 0x610a3b, emissiveIntensity: 0.4 })));
      group.add(nuc);
      three.registerAnnotationTarget('nucleus', nuc);

      for (let i = 0; i < 3; i++) {
        const erMesh = new THREE.Mesh(
          new THREE.TorusGeometry(1.08 + i * 0.22, 0.085, 12, 32, Math.PI * 0.9),
          new THREE.MeshStandardMaterial({ color: 0xFFE45C, emissive: 0x594500, emissiveIntensity: 0.28 })
        );
        erMesh.rotation.x = Math.PI / 2;
        erMesh.rotation.z = 1.6 + i * 0.15;
        erMesh.position.set(isPlant ? -0.75 : 0, 0.05 + i * 0.08, 0);
        erMesh.userData.annotationId = 'rer';
        group.add(erMesh);
      }
      three.registerAnnotationTarget('rer', new THREE.Vector3(isPlant ? -1.9 : -1.25, 0.18, 0.5));

      [[1.55, 0.12, 0.85, 0.4], [-1.35, 0.05, 1.1, -0.6]].forEach(([mx, my, mz, rot], idx) => {
        const mMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.46, 8, 16), new THREE.MeshStandardMaterial({ color: 0xFF8A24, emissive: 0x6b2800, emissiveIntensity: 0.38 }));
        mMesh.position.set(mx, my, mz);
        mMesh.rotation.z = Math.PI / 2;
        mMesh.rotation.y = rot;
        mMesh.userData.annotationId = 'mito';
        group.add(mMesh);
        if (idx === 0) three.registerAnnotationTarget('mito', mMesh);
      });

      [[-1.2, 0.35, -0.65], [-0.95, 0.32, -0.95], [-1.45, 0.25, -0.35], [0.4, 0.25, -1.25], [0.85, 0.22, 1.3]].forEach(([rx, ry, rz], idx) => {
        const rMesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshStandardMaterial({ color: 0x39FF88, emissive: 0x0b5928, emissiveIntensity: 0.52 }));
        rMesh.position.set(rx, ry, rz);
        rMesh.userData.annotationId = 'ribosomes';
        group.add(rMesh);
        if (idx === 0) three.registerAnnotationTarget('ribosomes', rMesh);
      });

      for (let i = 0; i < 4; i++) {
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.55 - i * 0.05, 0.55 - i * 0.05, 0.08, 20),
          new THREE.MeshStandardMaterial({ color: 0xFF3DAB, emissive: 0x5c0935, emissiveIntensity: 0.38 })
        );
        disc.position.set(1.25, 0.08 + i * 0.13, -0.95);
        disc.rotation.x = 0.25;
        disc.userData.annotationId = 'golgi';
        group.add(disc);
      }
      three.registerAnnotationTarget('golgi', new THREE.Vector3(1.25, 0.28, -0.95));

      for (let i = 0; i < 4; i++) {
        const ves = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), new THREE.MeshStandardMaterial({ color: 0xFFE45C, emissive: 0xFFE45C, emissiveIntensity: 0.7 }));
        group.add(ves);
        three.vesicles.push({ mesh: ves, phase: i * 0.25 });
      }

      if (isPlant) {
        const chl = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.5, 8, 16), new THREE.MeshStandardMaterial({ color: 0x39FF88, emissive: 0x0e5c2c, emissiveIntensity: 0.42 }));
        chl.position.set(1.65, 0.25, 0.9);
        chl.rotation.z = Math.PI / 2;
        chl.userData.annotationId = 'chloro';
        group.add(chl);
        three.registerAnnotationTarget('chloro', chl);

        const vac = new THREE.Mesh(new THREE.SphereGeometry(0.95, 22, 22), new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x003f4d, emissiveIntensity: 0.25, transparent: true, opacity: 0.48 }));
        vac.scale.set(1.25, 0.65, 1.0);
        vac.position.set(0.75, 0.02, 0.45);
        vac.userData.annotationId = 'vacuole';
        group.add(vac);
        three.registerAnnotationTarget('vacuole', vac);
      }
      three.highlightComponent(state.selected);
    }

    function render2D() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52;
      zones = [];

      if (state.type === 'plant') {
        c.fillStyle = 'rgba(29,79,214,0.12)'; c.strokeStyle = '#1d4fd6'; c.lineWidth = 8;
        c.beginPath(); c.roundRect(cx - 195, cy - 135, 390, 270, 26); c.fill(); c.stroke();
      } else {
        c.fillStyle = 'rgba(217,119,6,0.10)'; c.strokeStyle = '#1d4fd6'; c.lineWidth = 4;
        c.beginPath(); c.ellipse(cx, cy, 195, 132, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      }

      Object.entries(ORG).forEach(([id, o]) => {
        if (o.plantOnly && state.type !== 'plant') return;
        const px = cx + o.x, py = cy + o.y;
        zones.push({ id, px, py, r: o.r });
        c.fillStyle = o.col;
        c.globalAlpha = state.selected === id ? 1.0 : 0.82;
        c.beginPath(); c.arc(px, py, o.r, 0, Math.PI * 2); c.fill();
        c.globalAlpha = 1;
        c.strokeStyle = state.selected === id ? '#141414' : 'rgba(255,255,255,0.75)';
        c.lineWidth = state.selected === id ? 3.5 : 1.5; c.stroke();
      });

      for (let i = 0; i < 4; i++) {
        const u = (state.t * state.activity * 0.35 + i * 0.25) % 1;
        const vx = cx - 65 + u * 165, vy = cy + 15 - u * 67;
        c.fillStyle = '#f5e72d'; c.beginPath(); c.arc(vx, vy, 5, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 1; c.stroke();
      }
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.vesicles.forEach(v => {
          const u = (state.t * state.activity * 0.35 + v.phase) % 1;
          v.mesh.position.set(-1.0 + u * 2.25, 0.2 + Math.sin(u * Math.PI) * 0.45, 0.4 - u * 1.35);
        });
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        render2D();
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'type', label: 'Cell Kingdom', options: [{ value: 'animal', label: 'Animal Cell' }, { value: 'plant', label: 'Plant Cell' }], default: 'animal' },
      { type: 'range', key: 'activity', label: 'Metabolic Rate', min: 0.2, max: 2.0, step: 0.1, unit: '×', default: 1.0 }
    ], state, () => {
      if (state.type === 'animal' && ORG[state.selected]?.plantOnly) state.selected = 'nucleus';
      rebuild3D();
      render();
    });

    render();
    ctx.setBadge('3D / Clickable Cell Lab');
    return {
      tick(dt) { state.t += dt; render(); },
      step(dt) { state.t += dt; render(); },
      onSelectAnnotation(id) {
        if (ORG[id]) {
          state.selected = id;
          state.inspected.add(id);
          if (three) three.highlightComponent(id);
          render();
        }
      },
      render,
      reset() { state.inspected = new Set(['nucleus']); state.selected = 'nucleus'; state.t = 0; three?.highlightComponent('nucleus'); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const cur = ORG[state.selected] || ORG.nucleus;
        const maxOrg = state.type === 'plant' ? 9 : 7;
        return {
          inputs: { type: state.type, activity: state.activity, selected: state.selected },
          annotationContext: { activeType: state.type },
          metrics: [
            { label: 'Selected Organelle', value: cur.name },
            { label: 'ATP Synth Rate', value: `${Math.round(state.activity * 32)} ATP/gluc` },
            { label: 'Organelles Inspected', value: `${state.inspected.size} / ${maxOrg}` },
            { label: 'Kingdom Structures', value: state.type === 'plant' ? 'Cell Wall + Chloroplast' : 'Flexible Membrane' }
          ],
          challengePassed: state.type === 'plant' && state.inspected.size >= 4 && state.inspected.has('mito') && state.inspected.has('chloro') && state.activity >= 1.5
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-02: Diffusion and Osmosis
  root.NOVA_SIMS['bio-02-osmosis'] = (ctx) => {
    const sk = K();
    const state = { outConc: 300, inConc: 300, cellRadius: 72, t: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function step(dt) {
      const targetR = Math.max(40, Math.min(110, 72 + (state.inConc - state.outConc) * 0.14));
      state.cellRadius += (targetR - state.cellRadius) * Math.min(1, dt * 4);
      state.t += dt;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52;
      c.fillStyle = 'rgba(29,79,214,0.12)'; c.fillRect(40, 40, w - 80, h - 80);
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.strokeRect(40, 40, w - 80, h - 80);

      // Cell shape (swells or crenates)
      const col = state.outConc < state.inConc - 20 ? '#ec3d8c' : (state.outConc > state.inConc + 20 ? '#9c2b2e' : '#f0491f');
      c.fillStyle = col; c.globalAlpha = 0.72;
      c.beginPath(); c.arc(cx, cy, state.cellRadius, 0, Math.PI * 2); c.fill();
      c.globalAlpha = 1; c.strokeStyle = '#141414'; c.lineWidth = 2.5; c.stroke();

      // Net water arrows
      const flux = state.inConc - state.outConc;
      if (Math.abs(flux) > 15) {
        const inward = flux > 0;
        for (let a = 0; a < 4; a++) {
          const ang = a * Math.PI / 2 + 0.4;
          const r1 = inward ? state.cellRadius + 46 : state.cellRadius - 10;
          const r2 = inward ? state.cellRadius + 8 : state.cellRadius + 34;
          sk.drawArrow(c, cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2, '#1d4fd6', 2.4);
        }
      }
      c.fillStyle = '#fff'; c.font = '700 13px Inter'; c.textAlign = 'center';
      c.fillText(`${state.inConc} mOsm`, cx, cy + 4);
      c.fillStyle = '#141414';
      c.fillText(`External Bath: ${state.outConc} mOsm`, cx, 26);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'outConc', label: 'External Bath Osmolarity', min: 0, max: 600, step: 10, unit: 'mOsm', default: 300 },
      { type: 'range', key: 'inConc', label: 'Cell Internal Osmolarity', min: 150, max: 450, step: 10, unit: 'mOsm', default: 300 }
    ], state, () => render());

    ctx.setBadge('Tonicity & Osmosis');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { state.outConc = 300; state.inConc = 300; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const diff = state.inConc - state.outConc;
        const tonicity = Math.abs(diff) <= 10 ? 'Isotonic (Balanced)' : (diff > 0 ? 'Hypotonic (Swells)' : 'Hypertonic (Shrinks)');
        return {
          inputs: { outConc: state.outConc, inConc: state.inConc },
          metrics: [
            { label: 'Tonicity', value: tonicity },
            { label: 'Net Water Flux', value: Math.abs(diff) <= 10 ? '0 (Equal In/Out)' : (diff > 0 ? 'Inward +' : 'Outward −') },
            { label: 'Osmotic ΔΠ', value: `${(Math.abs(diff) * 2.48).toFixed(0)} kPa` },
            { label: 'Cell Volume %', value: `${Math.round((state.cellRadius / 72) ** 3 * 100)}%` }
          ],
          challengePassed: state.inConc === 300 && Math.abs(state.outConc - 300) <= 10
        };
      },
      destroy() {}
    };
  };

  // BIO-03: Mitosis and Cell Division
  // BIO-03: Mitosis and Cell Division (Interactive 3D Mitotic Spindle & Chromosomes + 2D Fallback)
  root.NOVA_SIMS['bio-03-mitosis'] = (ctx) => {
    const sk = K();
    const STAGES = ['Interphase (S/G2)', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase & Cytokinesis'];
    const state = { stageIdx: 0, pairs: 6, prog: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const dyn = new THREE.Group();
      scene.add(dyn);
      return { THREE, dyn };
    }, { yaw: 0.35, pitch: 0.25, radius: 9.0 }).then(res => {
      if (res) {
        three = res;
        rebuild3D();
        ctx.setBadge('3D Mitotic Cell Division');
      } else {
        ctx.setBadge('Mitotic Spindle Stage');
      }
    });

    let lastStateKey = '';
    function rebuild3D() {
      if (!three) return;
      const { THREE, dyn } = three;
      while (dyn.children.length) {
        const ch = dyn.children.pop();
        ch.traverse?.(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      }
      const idx = state.stageIdx;
      const splitX = idx === 4 ? 1.85 : 0;

      const memMat = new THREE.MeshStandardMaterial({
        color: 0xf472b6, emissive: 0x260815, transparent: true, opacity: 0.24, roughness: 0.25, depthWrite: false
      });
      if (idx === 4) {
        [-splitX, splitX].forEach(cx => {
          const cell = new THREE.Mesh(new THREE.SphereGeometry(1.65, 28, 28), memMat);
          cell.position.set(cx, 0, 0);
          cell.userData.annotationId = 'cleavage';
          dyn.add(cell);
        });
      } else {
        const cell = new THREE.Mesh(new THREE.SphereGeometry(2.35, 32, 32), memMat);
        cell.scale.set(idx === 3 ? 1.38 : 1.15, 0.92, 0.92);
        cell.userData.annotationId = 'cleavage';
        dyn.add(cell);
      }

      if (idx >= 1 && idx <= 3) {
        const poleMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x553b00, roughness: 0.3 });
        [-2.35, 2.35].forEach(px => {
          const pole = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), poleMat);
          pole.position.set(px, 0, 0);
          pole.userData.annotationId = 'spindle';
          dyn.add(pole);
        });
        three.registerAnnotationTarget('spindle', new THREE.Vector3(-2.35, 0.2, 0));
      } else {
        three.registerAnnotationTarget('spindle', new THREE.Vector3(-1.4, 0.9, 0));
      }

      const n = Number(state.pairs) || 6;
      const fiberMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, emissive: 0x1e293b, roughness: 0.5 });
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2;
        const yOff = (i - (n - 1) / 2) * 0.42;
        const zOff = Math.sin(ang) * 0.58;
        const col = i % 2 === 0 ? 0x38bdf8 : 0xfb923c;
        const chromMat = new THREE.MeshStandardMaterial({ color: col, emissive: i % 2 === 0 ? 0x072d44 : 0x3f1804, roughness: 0.32 });

        if (idx === 0) {
          const arc = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 10, 20, Math.PI * 1.4), chromMat);
          arc.position.set(Math.cos(ang) * 0.55, yOff * 0.6, zOff * 0.6);
          arc.rotation.set(i, i * 0.7, 0);
          arc.userData.annotationId = 'chromosomes';
          dyn.add(arc);
        } else if (idx === 1 || idx === 2) {
          const xPos = idx === 2 ? 0 : (Math.cos(ang) * 0.55);
          const grp = new THREE.Group();
          const armA = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 10), chromMat);
          armA.rotation.z = 0.42;
          const armB = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 10), chromMat);
          armB.rotation.z = -0.42;
          armA.userData.annotationId = 'chromosomes';
          armB.userData.annotationId = 'chromosomes';
          grp.add(armA, armB);
          grp.position.set(xPos, yOff, zOff * 0.6);
          if (idx === 1) grp.rotation.z = i * 0.4;
          dyn.add(grp);

          if (idx === 2) {
            [-2.35, 2.35].forEach(px => {
              const p1 = new THREE.Vector3(px, 0, 0);
              const p2 = new THREE.Vector3(0, yOff, zOff * 0.6);
              const dir = p2.clone().sub(p1);
              const fMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, dir.length(), 6), fiberMat);
              fMesh.position.copy(p1).addScaledVector(dir, 0.5);
              fMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
              fMesh.userData.annotationId = 'spindle';
              dyn.add(fMesh);
            });
          }
        } else {
          const dx = idx === 3 ? 1.15 : splitX;
          [-dx, dx].forEach((sideX, sIdx) => {
            const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.48, 10), chromMat);
            rod.position.set(sideX, yOff * 0.85, zOff * 0.48);
            rod.rotation.z = sIdx === 0 ? 0.25 : -0.25;
            rod.userData.annotationId = 'chromosomes';
            dyn.add(rod);
            if (idx === 3) {
              const p1 = new THREE.Vector3(sIdx === 0 ? -2.35 : 2.35, 0, 0);
              const p2 = rod.position.clone();
              const dir = p2.clone().sub(p1);
              const fMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, dir.length(), 6), fiberMat);
              fMesh.position.copy(p1).addScaledVector(dir, 0.5);
              fMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
              fMesh.userData.annotationId = 'spindle';
              dyn.add(fMesh);
            }
          });
        }
      }
      three.registerAnnotationTarget('chromosomes', new THREE.Vector3(0, 0.15, 0.2));
      three.registerAnnotationTarget('cleavage', new THREE.Vector3(0, -1.75, 0));
      three.enableMeshShadows?.(dyn);
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const k = `${state.stageIdx}|${state.pairs}`;
        if (k !== lastStateKey) {
          rebuild3D();
          lastStateKey = k;
          three.refreshHighlight?.();
        }
        three.dyn.rotation.y = Math.sin(state.prog * 0.7) * 0.08;
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
        return;
      }

      const { ctx: c, w, h } = main;
      c.fillStyle = '#0b0709'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, idx = state.stageIdx;
      const split = idx === 4 ? 75 : 0;

      c.fillStyle = 'rgba(244,114,182,0.14)'; c.strokeStyle = '#f472b6'; c.lineWidth = 2.5;
      if (idx === 4) {
        c.beginPath(); c.arc(cx - split, cy, 95, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(cx + split, cy, 95, 0, Math.PI * 2); c.fill(); c.stroke();
      } else {
        c.beginPath(); c.ellipse(cx, cy, 155 + (idx === 3 ? 25 : 0), 110, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      if (idx >= 1 && idx <= 3) {
        c.fillStyle = '#facc15';
        c.beginPath(); c.arc(cx - 125, cy, 6, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(cx + 125, cy, 6, 0, Math.PI * 2); c.fill();
      }
      for (let i = 0; i < state.pairs; i++) {
        const yOff = ((i - (state.pairs - 1) / 2) * 28);
        const col = i % 2 === 0 ? '#38bdf8' : '#fb923c';
        c.strokeStyle = col; c.lineWidth = 4;
        if (idx === 0) {
          c.beginPath(); c.arc(cx + (i - 2) * 12, cy + yOff * 0.5, 9, 0, Math.PI * 1.4); c.stroke();
        } else if (idx === 1) {
          c.beginPath(); c.moveTo(cx - 20 + i * 7, cy + yOff - 8); c.lineTo(cx - 12 + i * 7, cy + yOff + 8); c.stroke();
        } else if (idx === 2) {
          c.strokeStyle = 'rgba(248,242,240,0.22)'; c.lineWidth = 1;
          c.beginPath(); c.moveTo(cx - 125, cy); c.lineTo(cx, cy + yOff); c.lineTo(cx + 125, cy); c.stroke();
          c.strokeStyle = col; c.lineWidth = 4;
          c.beginPath(); c.moveTo(cx - 4, cy + yOff - 9); c.lineTo(cx + 4, cy + yOff + 9);
          c.moveTo(cx + 4, cy + yOff - 9); c.lineTo(cx - 4, cy + yOff + 9); c.stroke();
        } else {
          const dx = idx === 3 ? 65 : split;
          c.beginPath(); c.moveTo(cx - dx, cy + yOff - 8); c.lineTo(cx - dx, cy + yOff + 8);
          c.moveTo(cx + dx, cy + yOff - 8); c.lineTo(cx + dx, cy + yOff + 8); c.stroke();
        }
      }
      c.fillStyle = '#f7f1ee'; c.font = '700 15px Inter'; c.textAlign = 'center';
      c.fillText(STAGES[idx], cx, 32);
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'stageIdx', label: 'Mitosis Stage', min: 0, max: 4, step: 1, unit: '', default: 0 },
      { type: 'select', key: 'pairs', label: 'Chromosome Count (2n)', options: [{ value: 4, label: '2n = 4' }, { value: 6, label: '2n = 6' }], numeric: true, default: 6 }
    ], state, () => render());

    render();
    ctx.setBadge('3D Mitotic Cell Division');
    return {
      tick(dt) {
        state.prog += dt;
        if (state.prog > 2.2) { state.prog = 0; state.stageIdx = (state.stageIdx + 1) % 5; refs.stageIdx?.set(state.stageIdx); }
        render();
      },
      step() { state.stageIdx = (state.stageIdx + 1) % 5; refs.stageIdx?.set(state.stageIdx); render(); },
      seek(frac) { state.stageIdx = Math.min(4, Math.max(0, Math.floor(frac * 4.99))); refs.stageIdx?.set(state.stageIdx); render(); },
      render,
      reset() { state.stageIdx = 0; state.prog = 0; refs.stageIdx?.set(0); render(); },
      resize() { if (three) three.resize(); else main.resize(); render(); },
      getSnapshot() {
        const idx = state.stageIdx;
        const dna = idx <= 2 ? `${state.pairs * 2} Chromatids (4C)` : `${state.pairs} each pole (2C)`;
        return {
          inputs: { stageIdx: idx, stage: STAGES[idx], pairs: state.pairs },
          timeline: { progress: idx / 4, label: STAGES[idx] },
          metrics: [
            { label: 'Active Stage', value: STAGES[idx] },
            { label: 'Chromosomes', value: `2n = ${state.pairs}` },
            { label: 'DNA Content', value: dna },
            { label: 'Daughter Ploidy', value: idx === 4 ? `Two 2n=${state.pairs} cells` : 'Dividing' }
          ],
          challengePassed: idx === 2 && Number(state.pairs) === 6
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-04: Meiosis & Genetic Variation (Interactive 3D Crossing-Over & Gamete Reduction)
  root.NOVA_SIMS['bio-04-meiosis'] = (ctx) => {
    const sk = K();
    const STAGES = ['Prophase I (Synapsis)', 'Metaphase I', 'Anaphase I (2n→n)', 'Metaphase II', 'Telophase II (4 Gametes)'];
    const state = { stage: 0, crossover: true, timer: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const dyn = new THREE.Group();
      scene.add(dyn);
      return { THREE, dyn };
    }, { yaw: 0.25, pitch: 0.25, radius: 9.2 }).then(res => {
      if (res) { three = res; rebuild3D(); ctx.setBadge('3D Meiosis & Crossing Over'); }
      else ctx.setBadge('Meiotic Recombination');
    });

    let lastKey = '';
    function rebuild3D() {
      if (!three) return;
      const { THREE, dyn } = three;
      while (dyn.children.length) {
        const ch = dyn.children.pop();
        ch.traverse?.(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      }
      const s = state.stage;
      const blueMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x062942, roughness: 0.3 });
      const orangeMat = new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0x3d1404, roughness: 0.3 });
      const memMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x1d0936, transparent: true, opacity: 0.22, depthWrite: false });
      const poleMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x553b00 });

      function makeChromatid(x, y, matMain, matTip, aid) {
        const g = new THREE.Group();
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.72, 12), matMain);
        top.position.y = 0.22;
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.38, 12), matTip || matMain);
        tip.position.y = -0.32;
        top.userData.annotationId = aid;
        tip.userData.annotationId = aid;
        g.add(top, tip);
        g.position.set(x, y, 0);
        return g;
      }

      if (s < 4) {
        const count = s <= 2 ? 1 : 2;
        for (let cell = 0; cell < count; cell++) {
          const ox = count === 1 ? 0 : (cell === 0 ? -1.85 : 1.85);
          const env = new THREE.Mesh(new THREE.SphereGeometry(count === 1 ? 2.05 : 1.35, 28, 28), memMat);
          env.scale.set(s === 2 ? 1.35 : 1, 0.92, 0.92);
          env.position.set(ox, 0, 0);
          env.userData.annotationId = s <= 2 ? 'homologs' : 'spindle_meiosis';
          dyn.add(env);

          [-1.55, 1.55].forEach(px => {
            const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), poleMat);
            p.position.set(ox + px * (count === 1 ? 1.15 : 0.75), 0, 0);
            p.userData.annotationId = 'spindle_meiosis';
            dyn.add(p);
          });

          const sep = s === 2 ? 0.85 : (s === 3 ? 0 : 0.28);
          if (count === 1) {
            dyn.add(makeChromatid(ox - sep, 0.15, blueMat, state.crossover ? orangeMat : blueMat, 'homologs'));
            dyn.add(makeChromatid(ox + sep, 0.15, orangeMat, state.crossover ? blueMat : orangeMat, 'homologs'));
            if (state.crossover && s === 0) {
              const chiasma = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0x70103e }));
              chiasma.position.set(ox, -0.15, 0);
              chiasma.userData.annotationId = 'homologs';
              dyn.add(chiasma);
            }
          } else {
            const mA = cell === 0 ? blueMat : orangeMat;
            const mT = state.crossover ? (cell === 0 ? orangeMat : blueMat) : mA;
            dyn.add(makeChromatid(ox, 0.1, mA, mT, 'spindle_meiosis'));
          }
        }
        three.registerAnnotationTarget('gametes', new THREE.Vector3(0, -1.7, 0));
      } else {
        const xs = [-2.55, -0.85, 0.85, 2.55];
        xs.forEach((gx, i) => {
          const gCell = new THREE.Mesh(
            new THREE.SphereGeometry(0.75, 22, 22),
            new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x093118, transparent: true, opacity: 0.25, depthWrite: false })
          );
          gCell.position.set(gx, 0, 0);
          gCell.userData.annotationId = 'gametes';
          dyn.add(gCell);
          const mMain = i < 2 ? blueMat : orangeMat;
          const mTip = state.crossover && (i === 1 || i === 2) ? (i === 1 ? orangeMat : blueMat) : mMain;
          dyn.add(makeChromatid(gx, 0, mMain, mTip, 'gametes'));
        });
        three.registerAnnotationTarget('gametes', new THREE.Vector3(0.85, -0.4, 0));
      }
      three.registerAnnotationTarget('homologs', new THREE.Vector3(-0.35, 0.35, 0));
      three.registerAnnotationTarget('spindle_meiosis', new THREE.Vector3(1.5, 0.9, 0));
      three.enableMeshShadows?.(dyn);
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const k = `${state.stage}|${state.crossover}`;
        if (k !== lastKey) {
          rebuild3D();
          lastKey = k;
          three.refreshHighlight?.();
        }
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
        return;
      }
      const { ctx: c, w, h } = main;
      c.fillStyle = '#0b0709'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, s = state.stage;
      c.fillStyle = '#f7f1ee'; c.font = '700 15px Inter'; c.textAlign = 'center';
      c.fillText(`${STAGES[s]}  ${state.crossover ? '· Crossing Over ON' : '· No Crossing Over'}`, cx, 32);

      if (s < 4) {
        const count = s <= 2 ? 1 : 2;
        for (let cell = 0; cell < count; cell++) {
          const ox = count === 1 ? cx : cx + (cell === 0 ? -120 : 120);
          c.fillStyle = 'rgba(168,85,247,0.16)'; c.strokeStyle = '#a855f7'; c.lineWidth = 2;
          c.beginPath(); c.arc(ox, cy, count === 1 ? 115 : 85, 0, Math.PI * 2); c.fill(); c.stroke();
          const sep = s === 2 ? 42 : 12;
          c.lineWidth = 6; c.strokeStyle = '#38bdf8';
          c.beginPath(); c.moveTo(ox - sep, cy - 32); c.lineTo(ox - sep, cy + 32); c.stroke();
          if (state.crossover) {
            c.strokeStyle = '#fb923c'; c.beginPath(); c.moveTo(ox - sep, cy + 12); c.lineTo(ox - sep, cy + 32); c.stroke();
          }
          if (count === 1) {
            c.strokeStyle = '#fb923c';
            c.beginPath(); c.moveTo(ox + sep, cy - 32); c.lineTo(ox + sep, cy + 32); c.stroke();
            if (state.crossover) {
              c.strokeStyle = '#38bdf8'; c.beginPath(); c.moveTo(ox + sep, cy + 12); c.lineTo(ox + sep, cy + 32); c.stroke();
            }
          }
        }
      } else {
        const gx = [-165, -55, 55, 165];
        gx.forEach((dx, i) => {
          c.fillStyle = 'rgba(74,222,128,0.14)'; c.strokeStyle = '#4ade80'; c.lineWidth = 2;
          c.beginPath(); c.arc(cx + dx, cy, 42, 0, Math.PI * 2); c.fill(); c.stroke();
          c.lineWidth = 6; c.strokeStyle = i < 2 ? '#38bdf8' : '#fb923c';
          c.beginPath(); c.moveTo(cx + dx, cy - 22); c.lineTo(cx + dx, cy + 22); c.stroke();
          if (state.crossover && (i === 1 || i === 2)) {
            c.strokeStyle = i === 1 ? '#fb923c' : '#38bdf8';
            c.beginPath(); c.moveTo(cx + dx, cy + 6); c.lineTo(cx + dx, cy + 22); c.stroke();
          }
          c.fillStyle = '#f7f1ee'; c.font = '600 11px Inter';
          c.fillText(state.crossover && (i === 1 || i === 2) ? 'Recombinant' : 'Parental', cx + dx, cy + 60);
        });
      }
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'stage', label: 'Meiosis Stage', min: 0, max: 4, step: 1, unit: '', default: 0 },
      { type: 'toggle', key: 'crossover', label: 'Prophase I Crossing Over', default: true }
    ], state, () => render());

    render();
    ctx.setBadge('3D Meiosis & Crossing Over');
    return {
      tick(dt) { state.timer += dt; if (state.timer > 2.2) { state.timer = 0; state.stage = (state.stage + 1) % 5; refs.stage?.set(state.stage); } render(); },
      step() { state.stage = (state.stage + 1) % 5; refs.stage?.set(state.stage); render(); },
      seek(frac) { state.stage = Math.min(4, Math.max(0, Math.floor(frac * 4.99))); refs.stage?.set(state.stage); render(); },
      render,
      reset() { state.stage = 0; state.timer = 0; refs.stage?.set(0); render(); },
      resize() { if (three) three.resize(); else main.resize(); render(); },
      getSnapshot() {
        return {
          inputs: { stage: STAGES[state.stage], crossover: state.crossover },
          timeline: { progress: state.stage / 4, label: STAGES[state.stage] },
          metrics: [
            { label: 'Stage', value: STAGES[state.stage] },
            { label: 'Ploidy', value: state.stage >= 2 ? 'Haploid (n)' : 'Diploid (2n)' },
            { label: 'Unique Gametes', value: state.crossover ? '4 Distinct' : '2 Parental Types' },
            { label: 'Division', value: state.stage <= 2 ? 'Meiosis I' : 'Meiosis II' }
          ],
          challengePassed: state.stage === 4 && state.crossover
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-05: DNA Replication (Interactive 3D Helix Replication Fork + 2D Fallback)
  root.NOVA_SIMS['bio-05-dna-rep'] = (ctx) => {
    const sk = K();
    const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
    const COL = { A: '#39FF88', T: '#FF1744', G: '#00E5FF', C: '#FF8A24' };
    const HEX = { A: 0x39FF88, T: 0xFF1744, G: 0x00E5FF, C: 0xFF8A24 };
    const state = { template: 'AGTCATCG', progress: 0, rot: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const group = new THREE.Group();
      scene.add(group);
      return { group, THREE };
    }, { yaw: 0.35, pitch: 0.25, radius: 8.8 }).then(res => {
      if (res) { three = res; rebuild3D(); ctx.setBadge('3D DNA Replication Fork'); }
      else ctx.setBadge('Semi-Conservative Fork');
    });

    function rebuild3D() {
      if (!three) return;
      const { THREE, group } = three;
      while (group.children.length) {
        const ch = group.children.pop();
        if (ch.geometry) ch.geometry.dispose();
        if (ch.material) ch.material.dispose();
      }
      const seq = (state.template.toUpperCase().replace(/[^ATGC]/g, '') || 'AGTCATCG').slice(0, 10);
      const n = seq.length;
      const forkPos = state.progress * (n - 1);

      const heli = new THREE.Mesh(
        new THREE.ConeGeometry(0.45, 0.9, 16),
        new THREE.MeshStandardMaterial({ color: 0xFFE45C, emissive: 0x8a6400, emissiveIntensity: 0.55, roughness: 0.28 })
      );
      heli.rotation.z = -Math.PI / 2;
      heli.position.set(-2.6 + state.progress * 5.2, 0, 0);
      heli.userData.annotationId = 'helicase';
      group.add(heli);
      three.registerAnnotationTarget('helicase', heli);

      for (let i = 0; i < n; i++) {
        const x = -2.6 + (i / Math.max(1, n - 1)) * 5.2;
        const twist = Math.max(0, i - forkPos) * 0.55;
        const open = i < forkPos ? 1.15 : 0.65;
        const b1 = seq[i], b2 = PAIR[b1];
        const y1 = Math.cos(twist) * open, z1 = Math.sin(twist) * open;
        const y2 = -y1, z2 = -z1;

        const m1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshStandardMaterial({ color: HEX[b1], emissive: HEX[b1], emissiveIntensity: 0.38, roughness: 0.22 }));
        m1.position.set(x, y1, z1);
        m1.userData.annotationId = i < forkPos ? 'leading' : 'backbone';
        const m2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshStandardMaterial({ color: HEX[b2], emissive: HEX[b2], emissiveIntensity: 0.38, roughness: 0.22 }));
        m2.position.set(x, y2, z2);
        m2.userData.annotationId = i < forkPos ? 'lagging' : 'backbone';
        group.add(m1, m2);

        if (i === 0) {
          three.registerAnnotationTarget('leading', m1);
          three.registerAnnotationTarget('lagging', m2);
        }
        if (i === n - 1) three.registerAnnotationTarget('backbone', m1);

        const link = new THREE.Mesh(
          new THREE.CylinderGeometry(0.036, 0.036, m1.position.distanceTo(m2.position), 8),
          new THREE.MeshStandardMaterial({ color: i < forkPos ? 0x00E5FF : 0xB45CFF, emissive: 0x3b1266, emissiveIntensity: 0.42, transparent: i < forkPos, opacity: i < forkPos ? 0.28 : 0.92 })
        );
        link.position.copy(m1.position).lerp(m2.position, 0.5);
        const d = m2.position.clone().sub(m1.position).normalize();
        link.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
        group.add(link);

        if (i < forkPos) {
          const d1 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), new THREE.MeshStandardMaterial({ color: HEX[b2] }));
          d1.position.set(x, y1 * 0.45, z1 * 0.45);
          d1.userData.annotationId = 'leading';
          const d2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), new THREE.MeshStandardMaterial({ color: HEX[b1] }));
          d2.position.set(x, y2 * 0.45, z2 * 0.45);
          d2.userData.annotationId = 'lagging';
          group.add(d1, d2);
        }
      }
    }

    let lastDnaKey = '';
    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const curKey = `${state.template}|${state.progress.toFixed(3)}`;
        if (curKey !== lastDnaKey) {
          rebuild3D();
          lastDnaKey = curKey;
          three.refreshHighlight?.();
        }
        three.group.rotation.x = state.rot * 0.25;
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
        return;
      }

      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const seq = (state.template.toUpperCase().replace(/[^ATGC]/g, '') || 'AGTCATCG').slice(0, 10);
      const n = seq.length;
      const forkX = 70 + state.progress * (w - 140);
      const stepW = (w - 140) / n;

      c.fillStyle = 'rgba(245,231,45,0.45)';
      c.beginPath(); c.moveTo(forkX + 18, h * 0.5); c.lineTo(forkX - 18, h * 0.5 - 24); c.lineTo(forkX - 18, h * 0.5 + 24); c.closePath(); c.fill();

      for (let i = 0; i < n; i++) {
        const bx = 75 + i * stepW;
        const b1 = seq[i], b2 = PAIR[b1];
        const open = bx < forkX;
        const yTop = open ? h * 0.28 : h * 0.43;
        const yBot = open ? h * 0.72 : h * 0.57;

        c.fillStyle = COL[b1]; c.fillRect(bx - 12, yTop - 12, 24, 24);
        c.fillStyle = '#fff'; c.font = '700 12px Inter'; c.textAlign = 'center'; c.fillText(b1, bx, yTop + 4);

        c.fillStyle = COL[b2]; c.fillRect(bx - 12, yBot - 12, 24, 24);
        c.fillStyle = '#fff'; c.fillText(b2, bx, yBot + 4);

        if (open) {
          c.fillStyle = COL[b2]; c.fillRect(bx - 12, yTop + 28, 24, 22);
          c.fillStyle = '#fff'; c.fillText(b2, bx, yTop + 43);
          c.fillStyle = COL[b1]; c.fillRect(bx - 12, yBot - 50, 24, 22);
          c.fillStyle = '#fff'; c.fillText(b1, bx, yBot - 35);
        }
      }
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText('Leading Strand (5′→3′ continuous)', 68, h * 0.16);
      c.fillText('Lagging Strand (Okazaki fragments stitched by Ligase)', 68, h * 0.88);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'text', key: 'template', label: '3′→5′ DNA Template', default: 'AGTCATCG' },
      { type: 'range', key: 'progress', label: 'Helicase Fork Progress', min: 0, max: 1, step: 0.05, unit: '', default: 0 }
    ], state, () => render());

    render();
    ctx.setBadge('3D DNA Replication Fork');
    return {
      tick(dt) { state.progress = Math.min(1, state.progress + dt * 0.18); state.rot += dt * 0.4; render(); },
      step(dt) { state.progress = Math.min(1, state.progress + dt); render(); },
      seek(frac) { state.progress = Math.max(0, Math.min(1, frac)); render(); },
      render,
      reset() { state.progress = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const seq = (state.template.toUpperCase().replace(/[^ATGC]/g, '') || 'AGTCATCG').slice(0, 10);
        const comp = [...seq].map(ch => PAIR[ch]).join('');
        return {
          inputs: { template: seq, progress: state.progress },
          finished: state.progress >= 1,
          timeline: { progress: state.progress, label: `${Math.round(state.progress * 100)}% unwound` },
          metrics: [
            { label: 'Template (3′→5′)', value: seq },
            { label: 'Complement (5′→3′)', value: comp },
            { label: 'Unwound', value: `${Math.round(state.progress * 100)}%` },
            { label: 'Direction Rule', value: '5′ → 3′ Strict' }
          ],
          challengePassed: state.progress >= 0.98 && seq.startsWith('AGTC')
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-06: Transcription & RNA
  root.NOVA_SIMS['bio-06-transcription'] = (ctx) => {
    const sk = K();
    const PAIR_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
    const state = { progress: 0.3, spliced: false, altSplice: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    const EXONS = ['AUGGCU', 'CCUGAC', 'UAA'];

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const blocks = [
        { lbl: 'Exon 1', seq: EXONS[0], col: '#1d4fd6' },
        { lbl: 'Intron 1', seq: 'GU...AG', col: '#b9b7b2', intron: true },
        { lbl: 'Exon 2', seq: EXONS[1], col: '#1b6e42' },
        { lbl: 'Intron 2', seq: 'GU...AG', col: '#b9b7b2', intron: true },
        { lbl: 'Exon 3', seq: EXONS[2], col: '#f26b1d' }
      ];
      const bw = (w - 80) / blocks.length;
      blocks.forEach((b, i) => {
        const x = 40 + i * bw, y = 78;
        c.fillStyle = b.col; c.fillRect(x + 2, y, bw - 4, 42);
        c.fillStyle = '#fff'; c.font = '700 12px Inter'; c.textAlign = 'center';
        c.fillText(b.lbl, x + bw / 2, y + 25);
      });
      // RNA Polymerase cursor
      const px = 40 + state.progress * (w - 80);
      c.fillStyle = 'rgba(245,231,45,0.6)'; c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(px, 99, 28, 34, 0, 0, Math.PI * 2); c.fill(); c.stroke();

      // Mature mRNA below
      const kept = state.spliced
        ? (state.altSplice ? [blocks[0], blocks[4]] : [blocks[0], blocks[2], blocks[4]])
        : blocks.slice(0, Math.max(1, Math.ceil(state.progress * blocks.length)));

      let mx = 40;
      kept.forEach(b => {
        const w2 = b.intron ? 70 : 105;
        c.fillStyle = b.col; c.fillRect(mx, h * 0.62, w2 - 6, 40);
        c.fillStyle = '#fff'; c.font = '700 11.5px Inter'; c.textAlign = 'center';
        c.fillText(`${b.lbl}: ${b.seq}`, mx + (w2 - 6) / 2, h * 0.62 + 24);
        mx += w2;
      });
      c.fillStyle = '#141414'; c.font = '600 12.5px Inter'; c.textAlign = 'left';
      c.fillText(state.spliced ? 'Mature Exported mRNA (5′ Cap + Exons + Poly-A)' : 'Pre-mRNA Transcript (Unspliced)', 40, h * 0.56);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'progress', label: 'RNA Polymerase Advance', min: 0.1, max: 1.0, step: 0.05, unit: '', default: 0.3 },
      { type: 'toggle', key: 'spliced', label: 'Splice Out Introns', default: false },
      { type: 'toggle', key: 'altSplice', label: 'Alternative Splicing (Skip Exon 2)', default: false }
    ], state, () => render());

    render();
    ctx.setBadge('Transcription & Splicing');
    return {
      tick(dt) { state.progress = Math.min(1, state.progress + dt * 0.15); render(); },
      step(dt) { state.progress = Math.min(1, state.progress + dt); render(); },
      render,
      reset() { state.progress = 0.2; state.spliced = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const mature = state.altSplice ? `${EXONS[0]}-${EXONS[2]}` : EXONS.join('-');
        return {
          inputs: { progress: state.progress, spliced: state.spliced, altSplice: state.altSplice },
          metrics: [
            { label: 'Transcription', value: `${Math.round(state.progress * 100)}%` },
            { label: 'Spliceosome', value: state.spliced ? 'Introns Excised ✓' : 'Pre-mRNA' },
            { label: 'Mature Exons', value: state.spliced ? mature : 'Pending Splice' },
            { label: 'RNA Bases', value: 'A, U, G, C (Uracil)' }
          ],
          challengePassed: state.progress >= 0.98 && state.spliced
        };
      },
      destroy() {}
    };
  };

  // BIO-07: Translation & Protein Synthesis
  root.NOVA_SIMS['bio-07-translation'] = (ctx) => {
    const sk = K();
    const CODONS = {
      AUG: 'Met', UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu', AAA: 'Lys', AAG: 'Lys',
      GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly', GCU: 'Ala', GCC: 'Ala', UGU: 'Cys',
      UAA: 'STOP', UAG: 'STOP', UGA: 'STOP', CAU: 'His', CAC: 'His', GAU: 'Asp', GAG: 'Glu'
    };
    const state = { mrna: 'AUGAAAUUUUAA', stepIdx: 0, elapsed: 0, selected: null };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function decode() {
      const clean = (state.mrna.toUpperCase().replace(/[^AUGC]/g, '') || 'AUGAAAUUUUAA');
      const start = clean.indexOf('AUG');
      const codons = [], aas = [];
      if (start !== -1) {
        for (let i = start; i + 3 <= clean.length; i += 3) {
          const cod = clean.slice(i, i + 3);
          const aa = CODONS[cod] || 'Xaa';
          codons.push(cod);
          if (aa === 'STOP') break;
          aas.push(aa);
        }
      }
      return { clean, codons, aas };
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -2.1, size: 14, divisions: 22, accentHex: 0x245b53, minorHex: 0x12201d, opacity: 0.3 });
      const group = new THREE.Group(); scene.add(group);
      const mat = (color, emissive, opacity = 1) => new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.62, roughness: 0.34, metalness: 0.08, transparent: opacity < 1, opacity, side: THREE.DoubleSide });
      const large = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 28), mat(0xff873d, 0x67250d, 0.88));
      large.scale.set(1.62, 0.82, 1.06); large.position.set(0, 0.48, 0); large.userData.annotationId = 'largeSubunit'; group.add(large);
      const small = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat(0x00e5ff, 0x064555, 0.76));
      small.scale.set(1.28, 0.5, 0.92); small.position.set(0, -0.42, 0.04); small.userData.annotationId = 'smallSubunit'; group.add(small);
      const channel = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.055, 10, 60, Math.PI), new THREE.MeshStandardMaterial({ color: 0xffb45e, emissive: 0x72470e, emissiveIntensity: 0.7 }));
      channel.position.set(0, -0.1, 0.72); channel.rotation.z = Math.PI; channel.userData.annotationId = 'mrna'; group.add(channel);

      const baseColors = { A: 0xff873d, U: 0x00e5ff, G: 0x39ff88, C: 0xb45cff };
      const codonGroups = [];
      for (let i = 0; i < 7; i++) {
        const codon = new THREE.Group(); codon.position.set(-2.1 + i * 0.7, -0.12, 0.82); codon.userData.annotationId = 'mrna'; group.add(codon);
        for (let j = 0; j < 3; j++) {
          const base = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), new THREE.MeshStandardMaterial({ color: baseColors.A, emissive: baseColors.A, emissiveIntensity: 0.45 }));
          base.position.set((j - 1) * 0.2, 0, 0); base.userData.annotationId = 'mrna'; codon.add(base);
        }
        codonGroups.push(codon);
      }
      const strandPts = [new THREE.Vector3(-2.45, -0.12, 0.77), new THREE.Vector3(2.45, -0.12, 0.77)];
      const strand = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPts), 36, 0.035, 8, false), new THREE.MeshStandardMaterial({ color: 0x3685ff, emissive: 0x12428e, emissiveIntensity: 0.8 }));
      strand.userData.annotationId = 'mrna'; group.add(strand);

      const trna = new THREE.Group(); trna.userData.annotationId = 'trna'; group.add(trna);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.72, 12), mat(0xb45cff, 0x522780)); stem.position.y = 0.23; stem.userData.annotationId = 'trna'; trna.add(stem);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.48, 12), mat(0xb45cff, 0x522780)); arm.position.set(0.2, 0.56, 0); arm.rotation.z = Math.PI / 2; arm.userData.annotationId = 'trna'; trna.add(arm);
      const anticodon = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.12, 0.15), mat(0x3685ff, 0x123a8e)); anticodon.position.set(0, -0.18, 0); anticodon.userData.annotationId = 'trna'; trna.add(anticodon);
      const aa = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 1), mat(0x39ff88, 0x087a35)); aa.position.set(0.43, 0.62, 0); aa.userData.annotationId = 'aminoAcid'; trna.add(aa);

      const chain = [];
      for (let i = 0; i < 7; i++) {
        const bead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.19, 1), mat(i % 2 ? 0xff3dab : 0x39ff88, 0x321039));
        bead.userData.annotationId = 'polypeptide'; group.add(bead); chain.push(bead);
      }
      const chainBonds = [];
      for (let i = 0; i < 6; i++) {
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0xff3dab, emissive: 0x7c1c55, emissiveIntensity: 0.68 }));
        bond.userData.annotationId = 'polypeptide'; group.add(bond); chainBonds.push(bond);
      }
      const targets = { largeSubunit: large, smallSubunit: small, mrna: codonGroups[0], trna, aminoAcid: aa, polypeptide: chain[0] };
      return { THREE, group, large, small, codonGroups, trna, aa, chain, chainBonds, targets };
    }, { yaw: 0.5, pitch: 0.25, radius: 7.8 }).then(res => {
      if (!res) return;
      three = res;
      Object.entries(res.targets).forEach(([id, target]) => three.registerAnnotationTarget(id, target));
      ctx.setBadge('3D Ribosome · codon decoding and peptide elongation');
      syncThree();
    });

    function syncThree() {
      if (!three) return;
      const decoded = decode();
      state.stepIdx = Math.max(0, Math.min(state.stepIdx, Math.max(0, decoded.codons.length - 1)));
      const active = state.stepIdx;
      three.codonGroups.forEach((group, i) => {
        group.visible = i < decoded.codons.length;
        group.children.forEach((base, j) => {
          const letter = decoded.codons[i]?.[j] || 'A';
          const color = ({ A: 0xff873d, U: 0x00e5ff, G: 0x39ff88, C: 0xb45cff })[letter] || 0x9aa6b5;
          base.material.color.setHex(color); base.material.emissive.setHex(color);
          base.material.emissiveIntensity = i === active ? 1.3 : 0.35;
          base.scale.setScalar(i === active ? 1.15 : 1);
        });
      });
      const x = -2.1 + active * 0.7;
      three.trna.position.set(x, state.elapsed > 0 ? 0.12 : 0.38, 0.98);
      three.trna.visible = decoded.codons.length > 0;
      const translated = decoded.aas.slice(0, Math.min(decoded.aas.length, active + 1));
      three.chain.forEach((bead, i) => {
        bead.visible = i < translated.length;
        bead.position.set(0.65 + Math.sin(i * 0.9) * 0.2, 1.12 + i * 0.38, 0.4 + Math.cos(i * 0.85) * 0.2);
      });
      three.chainBonds.forEach((bond, i) => {
        bond.visible = i < translated.length - 1;
        const a = three.chain[i].position, b = three.chain[i + 1].position;
        const delta = b.clone().sub(a); bond.position.copy(a).addScaledVector(delta, 0.5);
        bond.quaternion.setFromUnitVectors(new three.THREE.Vector3(0, 1, 0), delta.normalize());
        bond.scale.y = Math.max(0.1, b.distanceTo(a) / 0.3);
      });
      three.large.material.emissiveIntensity = state.selected === 'largeSubunit' ? 1.15 : 0.62;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const { codons, aas } = decode();
      state.stepIdx = Math.max(0, Math.min(state.stepIdx, Math.max(0, codons.length - 1)));
      sk.clearNeonStage(c, w, h);
      const cx = w * 0.5, cy = h * 0.56;

      c.fillStyle = 'rgba(255, 135, 61, 0.13)'; c.strokeStyle = '#FF873D'; c.lineWidth = 2.5; c.shadowColor = '#FF873D'; c.shadowBlur = state.selected === 'largeSubunit' ? 24 : 13;
      c.beginPath(); c.ellipse(cx, cy - 18, 150, 70, 0, Math.PI, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = 'rgba(0, 229, 255, 0.13)'; c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.shadowBlur = state.selected === 'smallSubunit' ? 22 : 11;
      c.beginPath(); c.ellipse(cx, cy + 20, 125, 45, 0, 0, Math.PI); c.fill(); c.stroke();

      // mRNA ribbon
      codons.forEach((cd, i) => {
        const gap = Math.min(90, (w - 48) / Math.max(1, codons.length));
        const px = 24 + i * gap;
        c.fillStyle = i === state.stepIdx ? 'rgba(255, 180, 94, 0.38)' : 'rgba(54, 133, 255, 0.16)'; c.strokeStyle = i === state.stepIdx ? '#FFB45E' : '#3685FF'; c.shadowColor = c.strokeStyle; c.shadowBlur = i === state.stepIdx ? 16 : 8;
        c.beginPath(); c.roundRect(px, cy + 15, gap - 7, 30, 8); c.fill(); c.stroke();
        c.fillStyle = i === state.stepIdx ? '#FFE45C' : '#E8F7FF'; c.shadowColor = '#FFE45C'; c.shadowBlur = i === state.stepIdx ? 9 : 0;
        c.font = '700 13px monospace'; c.textAlign = 'center';
        c.fillText(cd, px + (gap - 7) / 2, cy + 35);
      });

      // Growing amino acid chain
      const translated = aas.slice(0, Math.min(aas.length, state.stepIdx + 1));
      translated.forEach((aa, i) => {
        const ax = cx - 90 + i * 50, ay = cy - 92 - Math.sin(i * 0.8) * 8;
        c.fillStyle = i % 2 ? '#FF3DAB' : '#39FF88'; c.shadowColor = c.fillStyle; c.shadowBlur = state.selected === 'polypeptide' ? 20 : 12;
        c.beginPath(); c.arc(ax, ay, 17, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#06110C'; c.font = '700 10px Inter'; c.textAlign = 'center'; c.fillText(aa, ax, ay + 4);
        if (i) { c.strokeStyle = '#FF3DAB'; c.lineWidth = 3; c.beginPath(); c.moveTo(ax - 33, ay + 8); c.lineTo(ax - 14, ay + 3); c.stroke(); }
      });
      c.fillStyle = '#E8F7FF'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText(state.stepIdx === 0 ? 'Initiation · AUG start codon' : 'Elongation · codon / anticodon match', 18, 24);
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        syncThree();
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'text', key: 'mrna', label: 'mRNA Sequence (5′→3′)', default: 'AUGAAAUUUUAA' },
      { type: 'range', key: 'stepIdx', label: 'Ribosome Codon Step', min: 0, max: 6, step: 1, unit: '', default: 1 }
    ], state, () => render());

    render();
    ctx.setBadge('Ribosome Codon Decoder');
    return {
      tick(dt) {
        const { codons } = decode();
        state.elapsed += dt;
        if (state.elapsed >= 0.9 && state.stepIdx < codons.length - 1) { state.stepIdx++; state.elapsed = 0; render(); }
      },
      step() { const { codons } = decode(); state.stepIdx = Math.max(0, Math.min(codons.length - 1, state.stepIdx + 1)); state.elapsed = 0; render(); },
      render,
      reset() { state.stepIdx = 0; state.elapsed = 0; render(); },
      resize() { if (three) three.resize(); else main.resize(); render(); },
      onSelectAnnotation(id) { state.selected = id || null; render(); },
      getSnapshot() {
        const { codons, aas } = decode();
        const translated = aas.slice(0, Math.min(aas.length, state.stepIdx + 1));
        const pep = translated.join('–');
        const currentCodon = codons[Math.min(state.stepIdx, Math.max(0, codons.length - 1))] || '—';
        return {
          inputs: { mrna: state.mrna, stepIdx: state.stepIdx },
          metrics: [
            { label: 'Current Codon', value: currentCodon },
            { label: 'Translation Stage', value: currentCodon.startsWith('AU') && state.stepIdx === 0 ? 'Initiation' : (CODONS[currentCodon] === 'STOP' ? 'Termination' : 'Elongation') },
            { label: 'Polypeptide', value: pep || '—' },
            { label: 'Chain Length', value: `${translated.length} amino acids` },
            { label: 'Progress', value: `${codons.length ? Math.round((state.stepIdx + 1) / codons.length * 100) : 0}%` },
            { label: 'Stop Signal', value: codons.some(c => CODONS[c] === 'STOP') ? 'Terminated ✓' : 'Open' }
          ],
          challengePassed: pep === 'Met–Lys–Phe'
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-08: Mendelian Genetics
  root.NOVA_SIMS['bio-08-mendel'] = (ctx) => {
    const sk = K();
    const state = { p1: 'Aa', p2: 'Aa', N: 100, counts: { AA: 25, Aa: 50, aa: 25 }, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function sampleBrood() {
      const a1 = state.p1.split(''), a2 = state.p2.split('');
      const cnt = { AA: 0, Aa: 0, aa: 0 };
      for (let i = 0; i < state.N; i++) {
        const g = [a1[Math.random() < 0.5 ? 0 : 1], a2[Math.random() < 0.5 ? 0 : 1]].sort().join('');
        cnt[g]++;
      }
      state.counts = cnt;
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const a1 = state.p1.split(''), a2 = state.p2.split('');
      const px = 55, py = 70, cs = 72;

      c.fillStyle = '#141414'; c.font = '700 15px Inter'; c.textAlign = 'center';
      a2.forEach((al, j) => c.fillText(al, px + cs * (j + 0.5), py - 12));
      a1.forEach((al, i) => c.fillText(al, px - 18, py + cs * (i + 0.5) + 5));

      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          const gen = [a1[i], a2[j]].sort().join('');
          c.fillStyle = gen === 'aa' ? '#e6e0d2' : '#c9b8ee';
          c.fillRect(px + j * cs, py + i * cs, cs - 4, cs - 4);
          c.strokeStyle = '#141414'; c.strokeRect(px + j * cs, py + i * cs, cs - 4, cs - 4);
          if ((i * 2 + j) === Math.floor(state.playTime * 3) % 4) {
            c.save(); c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF';
            c.shadowBlur = 12; c.lineWidth = 3; c.strokeRect(px + j * cs + 2, py + i * cs + 2, cs - 8, cs - 8); c.restore();
          }
          c.fillStyle = '#141414'; c.font = '700 18px Inter';
          c.fillText(gen, px + j * cs + cs / 2 - 2, py + i * cs + cs / 2 + 6);
        }
      }

      // Empirical Bar Chart on right
      const entries = Object.entries(state.counts);
      entries.forEach(([k, v], i) => {
        const bx = w * 0.54 + i * 74, bh = (v / state.N) * (h - 120);
        c.fillStyle = k === 'aa' ? '#86827a' : '#1f4a3a';
        c.fillRect(bx, h - 50 - bh, 46, bh);
        c.fillStyle = '#141414'; c.font = '600 12px Inter';
        c.fillText(`${v} (${Math.round(v / state.N * 100)}%)`, bx + 23, h - 58 - bh);
        c.fillText(k, bx + 23, h - 28);
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'p1', label: 'Parent 1 Genotype', options: ['AA', 'Aa', 'aa'], default: 'Aa' },
      { type: 'select', key: 'p2', label: 'Parent 2 Genotype', options: ['AA', 'Aa', 'aa'], default: 'Aa' },
      { type: 'range', key: 'N', label: 'Sample Offspring N', min: 16, max: 400, step: 16, unit: '', default: 100 },
      { type: 'button', label: 'Sample New Brood', onClick: () => sampleBrood() }
    ], state, () => { sampleBrood(); render(); });

    sampleBrood();
    render();
    ctx.setBadge('Punnett & Monte Carlo');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); }, render,
      reset() { state.p1 = 'Aa'; state.p2 = 'Aa'; state.playTime = 0; sampleBrood(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const dom = state.counts.AA + state.counts.Aa;
        const ok = (state.p1 === 'Aa' && state.p2 === 'aa') || (state.p1 === 'aa' && state.p2 === 'Aa');
        return {
          inputs: { p1: state.p1, p2: state.p2, N: state.N },
          metrics: [
            { label: 'Dominant (A_)', value: `${Math.round((dom / state.N) * 100)}%` },
            { label: 'Recessive (aa)', value: `${Math.round((state.counts.aa / state.N) * 100)}%` },
            { label: 'Sample Counts', value: `${state.counts.AA}:${state.counts.Aa}:${state.counts.aa}` },
            { label: 'Cross', value: `${state.p1} × ${state.p2}` }
          ],
          challengePassed: ok
        };
      },
      destroy() {}
    };
  };

  // BIO-09: Gene Expression and Mutations (Lac Operon + Mutation Impact)
  root.NOVA_SIMS['bio-09-mutations'] = (ctx) => {
    const sk = K();
    const state = { mut: 'none', glucose: false, lactose: true, playTime: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function getTranscript() {
      if (state.mut === 'none') return { dna: 'TAC TTT GGT ATT', aa: 'Met – Lys – Pro – STOP', note: 'Wild-type normal peptide' };
      if (state.mut === 'silent') return { dna: 'TAC TTC GGT ATT', aa: 'Met – Lys – Pro – STOP', note: 'Silent wobble: same Lys!' };
      if (state.mut === 'missense') return { dna: 'TAC TGT GGT ATT', aa: 'Met – Thr – Pro – STOP', note: 'Missense: Lys → Thr' };
      if (state.mut === 'nonsense') return { dna: 'TAC ATT GGT ATT', aa: 'Met – STOP (Truncated!)', note: 'Nonsense: early STOP!' };
      return { dna: 'TAC ATT TGG TAT T', aa: 'Met – STOP / Scrambled!', note: 'Frameshift (+1 nt insertion)!' };
    }

    function operonRate() {
      if (!state.lactose) return 2;
      if (state.glucose) return 18;
      return 98;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const tr = getTranscript(), rate = operonRate();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);

      c.fillStyle = '#141414'; c.font = '700 15px Inter'; c.textAlign = 'left';
      c.fillText(`DNA Coding Impact: ${tr.note}`, 32, 36);
      c.font = '600 14px monospace'; c.fillStyle = '#1d4fd6';
      const template = `Template: 3′-${tr.dna}-5′`;
      c.fillText(template, 32, 66);
      const codons = tr.dna.split(' ');
      const codonIndex = Math.floor(state.playTime * 2) % Math.max(1, codons.length);
      const prefixWidth = c.measureText('Template: 3′-').width;
      const spacerWidth = c.measureText(' ').width;
      const beforeWidth = codons.slice(0, codonIndex).reduce((sum, codon) => sum + c.measureText(codon).width + spacerWidth, 0);
      const activeWidth = c.measureText(codons[codonIndex] || '').width;
      c.save(); c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.shadowBlur = 10; c.lineWidth = 2;
      c.beginPath(); c.moveTo(32 + prefixWidth + beforeWidth, 71); c.lineTo(32 + prefixWidth + beforeWidth + activeWidth, 71); c.stroke(); c.restore();
      c.fillStyle = '#86827a'; c.font = '11px Inter';
      c.fillText(`Transcription focus · codon ${codonIndex + 1}/${codons.length}`, 32, 116);
      c.fillStyle = state.mut === 'nonsense' || state.mut === 'frameshift' ? '#f0491f' : '#1b6e42';
      c.fillText(`Peptide:  ${tr.aa}`, 32, 94);

      // Lac Operon schematic
      const oy = h * 0.56;
      c.fillStyle = '#141414'; c.font = '700 14px Inter';
      c.fillText(`E. coli Lac Operon Transcription: ${rate}%`, 32, oy - 28);
      c.fillStyle = '#e6e0d2'; c.fillRect(32, oy, w - 64, 34);
      // CAP, Operator, lacZ
      c.fillStyle = !state.glucose ? '#1b6e42' : '#86827a'; c.fillRect(42, oy + 4, 80, 26);
      c.fillStyle = state.lactose ? '#c9b8ee' : '#f0491f'; c.fillRect(130, oy + 4, 90, 26);
      c.fillStyle = '#1d4fd6'; c.fillRect(228, oy + 4, (w - 270) * (rate / 100), 26);
      c.fillStyle = '#fff'; c.font = '600 11px Inter'; c.textAlign = 'center';
      c.fillText(!state.glucose ? 'CAP ON' : 'CAP OFF', 82, oy + 21);
      c.fillText(state.lactose ? 'Repressor OFF' : 'BLOCKED', 175, oy + 21);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mut', label: 'Mutation Type', options: ['none', 'silent', 'missense', 'nonsense', 'frameshift'], default: 'none' },
      { type: 'toggle', key: 'lactose', label: 'Lactose Present (Inducer)', default: true },
      { type: 'toggle', key: 'glucose', label: 'Glucose Present (Represses cAMP)', default: false }
    ], state, () => render());

    render();
    ctx.setBadge('Mutation & Lac Operon');
    return {
      tick(dt = 0) { state.playTime += Math.max(0, dt); render(); },
      step() { state.playTime += 0.25; render(); }, render,
      reset() { state.mut = 'none'; state.lactose = true; state.glucose = false; state.playTime = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const rate = operonRate(), tr = getTranscript();
        return {
          inputs: { mut: state.mut, lactose: state.lactose, glucose: state.glucose },
          metrics: [
            { label: 'Operon Expression', value: `${rate}%` },
            { label: 'CAP Activator', value: state.glucose ? 'Low cAMP (Off)' : 'High cAMP (Active)' },
            { label: 'LacI Repressor', value: state.lactose ? 'Released ✓' : 'Bound (Blocked)' },
            { label: 'Protein Outcome', value: tr.aa }
          ],
          challengePassed: rate >= 90
        };
      },
      destroy() {}
    };
  };

  // BIO-10: Natural Selection & Evolution
  root.NOVA_SIMS['bio-10-evolution'] = (ctx) => {
    const sk = K();
    const state = { N: 300, p0: 0.5, mode: 'overdom', s: 0.25, gen: 0, p: 0.5, hist: [{ x: 0, y: 0.5 }] };
    const main = sk.setupCanvas(ctx.stageWrap);

    function reset() { state.gen = 0; state.p = state.p0; state.hist = [{ x: 0, y: state.p0 }]; }
    function stepGen() {
      const p = state.p, q = 1 - p;
      let wAA = 1, wAa = 1, waa = 1;
      if (state.mode === 'directional') { wAA = 1 + state.s; wAa = 1 + 0.5 * state.s; waa = 1; }
      else if (state.mode === 'overdom') { wAA = 0.75; wAa = 1.0; waa = 0.75; }
      const wBar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
      const pNextDet = (p * p * wAA + p * q * wAa) / (wBar || 1);
      // Binomial Wright-Fisher drift draw (2N alleles)
      let hits = 0; const alleles = state.N * 2;
      for (let i = 0; i < alleles; i++) if (Math.random() < pNextDet) hits++;
      state.p = hits / alleles;
      state.gen++;
      state.hist.push({ x: state.gen, y: state.p });
      if (state.hist.length > 200) state.hist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      sk.drawLineSeries(c, w, h, [
        { label: 'Allele p(t)', color: '#1f4a3a', points: state.hist },
        { label: 'Allele q(t)', color: '#f0491f', dashed: true, points: state.hist.map(pt => ({ x: pt.x, y: 1 - pt.y })) }
      ], { xMin: state.hist[0]?.x || 0, xMax: Math.max(50, state.gen + 5), yMin: 0, yMax: 1.05, title: `Allele Frequency Across Generations (N=${state.N}, Gen=${state.gen})` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'mode', label: 'Evolution Regime', options: [{ value: 'overdom', label: 'Heterozygote Advantage' }, { value: 'directional', label: 'Directional Selection' }, { value: 'neutral', label: 'Neutral Drift Only' }], default: 'overdom' },
      { type: 'range', key: 'N', label: 'Population Size N', min: 15, max: 600, step: 15, unit: '', default: 300 },
      { type: 'range', key: 's', label: 'Selection Strength s', min: 0, max: 0.5, step: 0.05, unit: '', default: 0.25 },
      { type: 'range', key: 'p0', label: 'Initial Freq p₀', min: 0.1, max: 0.9, step: 0.05, unit: '', default: 0.5 }
    ], state, () => { reset(); render(); });

    reset();
    ctx.setBadge('Wright-Fisher Evolution');
    return {
      tick(dt) { if (Math.random() < dt * 10) { stepGen(); render(); } },
      step() { stepGen(); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const p = state.p, q = 1 - p;
        return {
          inputs: { mode: state.mode, N: state.N, s: state.s, gen: state.gen },
          metrics: [
            { label: 'Generation', value: String(state.gen) },
            { label: 'Freq p (A)', value: p.toFixed(3) },
            { label: 'Freq q (a)', value: q.toFixed(3) },
            { label: 'Heterozygotes (2pq)', value: `${(2 * p * q * 100).toFixed(1)}%` }
          ],
          challengePassed: state.mode === 'overdom' && state.gen >= 40 && p >= 0.40 && p <= 0.60
        };
      },
      destroy() {}
    };
  };

  // BIO-11: Ecosystems & Food Webs (Lotka-Volterra)
  root.NOVA_SIMS['bio-11-ecosystems'] = (ctx) => {
    const sk = K();
    const state = { grassCap: 100, alpha: 0.9, beta: 0.025, prey: 45, pred: 18, t: 0, hist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);

    function reset() { state.prey = 45; state.pred = 18; state.t = 0; state.hist = [{ t: 0, g: 80, r: 45, f: 18 }]; }
    function step(dt) {
      const sub = dt * 1.4;
      const gFactor = state.grassCap / 100;
      const dPrey = state.alpha * gFactor * state.prey * (1 - state.prey / 140) - state.beta * state.prey * state.pred;
      const dPred = 0.015 * state.prey * state.pred - 0.45 * state.pred;
      state.prey = Math.max(0, state.prey + dPrey * sub);
      state.pred = Math.max(0, state.pred + dPred * sub);
      state.t += dt * 4;
      const grass = Math.max(5, state.grassCap - state.prey * 0.45);
      state.hist.push({ t: state.t, g: grass, r: state.prey, f: state.pred });
      if (state.hist.length > 220) state.hist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      const tMax = Math.max(40, state.t), tMin = Math.max(0, tMax - 100);
      sk.drawLineSeries(c, w, h, [
        { label: 'Plants', color: '#1b6e42', points: state.hist.map(p => ({ x: p.t, y: p.g })) },
        { label: 'Prey (Rabbits)', color: '#1d4fd6', points: state.hist.map(p => ({ x: p.t, y: p.r })) },
        { label: 'Predators (Foxes)', color: '#f0491f', points: state.hist.map(p => ({ x: p.t, y: p.f * 2 })) }
      ], { xMin: tMin, xMax: tMax, yMin: 0, yMax: 130, title: `Lotka-Volterra Food Web Cycles (Day ${Math.round(state.t)})` });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'grassCap', label: 'Producer Sunlight / Capacity', min: 40, max: 140, step: 5, unit: '', default: 100 },
      { type: 'range', key: 'alpha', label: 'Prey Birth Rate α', min: 0.4, max: 1.5, step: 0.05, unit: '', default: 0.9 },
      { type: 'range', key: 'beta', label: 'Predation Rate β', min: 0.008, max: 0.06, step: 0.002, unit: '', default: 0.025 },
      { type: 'button', label: 'Remove Apex Predators', onClick: () => { state.pred = 0; } }
    ], state, () => render());

    reset();
    ctx.setBadge('Trophic Lotka-Volterra');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const grass = Math.max(5, state.grassCap - state.prey * 0.45);
        return {
          inputs: { grassCap: state.grassCap, alpha: state.alpha, beta: state.beta },
          metrics: [
            { label: 'Plants (Producers)', value: `${grass.toFixed(0)}` },
            { label: 'Prey (Herbivores)', value: `${state.prey.toFixed(1)}` },
            { label: 'Predators (Apex)', value: `${state.pred.toFixed(1)}` },
            { label: 'Day Elapsed', value: `${Math.round(state.t)} d` }
          ],
          challengePassed: state.t >= 120 && grass > 20 && state.prey > 10 && state.pred > 5
        };
      },
      destroy() {}
    };
  };

  // BIO-12: Photosynthesis
  root.NOVA_SIMS['bio-12-photosynthesis'] = (ctx) => {
    const sk = K();
    const COLORS = { white: { eff: 0.95, col: '#f5e72d' }, blue: { eff: 1.0, col: '#1d4fd6' }, red: { eff: 0.96, col: '#f0491f' }, green: { eff: 0.14, col: '#1b6e42' } };
    const state = { light: 80, color: 'white', co2: 450, temp: 26, time: 0, selected: null };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -2.2, size: 14, divisions: 22, accentHex: 0x174c2b, minorHex: 0x102014, opacity: 0.3 });
      const group = new THREE.Group();
      scene.add(group);
      const mat = (color, emissive, opacity = 1) => new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.62, roughness: 0.34, metalness: 0.08, transparent: opacity < 1, opacity, side: THREE.DoubleSide });
      const outer = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat(0x194f31, 0x0a301c, 0.24));
      outer.scale.set(2.75, 1.62, 1.25); outer.userData.annotationId = 'outerMembrane'; group.add(outer);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(1, 44, 30), mat(0x1d8050, 0x0b4b2e, 0.16));
      inner.scale.set(2.5, 1.38, 1.04); inner.userData.annotationId = 'innerMembrane'; group.add(inner);
      const stroma = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), mat(0x123a27, 0x062719, 0.38));
      stroma.scale.set(2.38, 1.26, 0.93); stroma.userData.annotationId = 'stroma'; group.add(stroma);

      const granumMeshes = [];
      [-1.3, 0, 1.28].forEach((x, gi) => {
        const stack = new THREE.Group(); stack.position.set(x, -0.05 + (gi === 1 ? 0.1 : 0), 0.05); stack.userData.annotationId = 'grana';
        for (let d = 0; d < 5; d++) {
          const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - d * 0.012, 0.42 - d * 0.012, 0.13, 32), mat(0x36d982, 0x087d43, 0.94));
          disc.rotation.x = Math.PI / 2; disc.position.z = (d - 2) * 0.19; disc.userData.annotationId = 'grana'; stack.add(disc);
        }
        group.add(stack); granumMeshes.push(stack);
      });

      const molecule = (x, y, z, color, id, scale = 0.22) => {
        const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(scale, 1), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, roughness: 0.22 }));
        mesh.position.set(x, y, z); mesh.userData.annotationId = id; group.add(mesh); return mesh;
      };
      const psii = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 1), mat(0xffb45e, 0x9c3f08));
      psii.position.set(-1.35, 0.48, 0.42); psii.userData.annotationId = 'photosystemII'; group.add(psii);
      const psi = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 1), mat(0x00e5ff, 0x006a85));
      psi.position.set(0.95, 0.48, 0.42); psi.userData.annotationId = 'electronChain'; group.add(psi);
      const etcPoints = [new THREE.Vector3(-1.05, 0.45, 0.46), new THREE.Vector3(-0.58, 0.74, 0.48), new THREE.Vector3(-0.15, 0.34, 0.48), new THREE.Vector3(0.38, 0.72, 0.48), new THREE.Vector3(0.68, 0.48, 0.48)];
      const etc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(etcPoints), 42, 0.055, 9, false), new THREE.MeshStandardMaterial({ color: 0xff873d, emissive: 0xb34708, emissiveIntensity: 0.72 }));
      etc.userData.annotationId = 'electronChain'; group.add(etc);

      const atpBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.58, 20), mat(0xb45cff, 0x5b1d91));
      atpBase.position.set(0.35, -0.52, 0.55); atpBase.userData.annotationId = 'atpSynthase'; group.add(atpBase);
      const atpHead = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 16), mat(0x39ff88, 0x087a35));
      atpHead.position.set(0.35, -0.9, 0.55); atpHead.userData.annotationId = 'atpSynthase'; group.add(atpHead);

      const cycle = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.075, 14, 60), new THREE.MeshStandardMaterial({ color: 0x39ff88, emissive: 0x087a35, emissiveIntensity: 0.72 }));
      cycle.position.set(1.62, 0.12, 0.2); cycle.userData.annotationId = 'calvinCycle'; group.add(cycle);
      const carbon = molecule(2.22, -0.2, 0.25, 0x00e5ff, 'calvinCycle', 0.19);
      const photons = Array.from({ length: 4 }, (_, i) => molecule(-2.45 + i * 0.1, 1.9 + i * 0.18, 0.5, 0xffd45c, 'photosystemII', 0.105));
      const electrons = Array.from({ length: 5 }, (_, i) => molecule(-1.12 + i * 0.36, 0.5, 0.62, 0xff873d, 'electronChain', 0.09));
      const oxygen = Array.from({ length: 5 }, (_, i) => molecule(-1.72, 0.75 + i * 0.2, 0.34, 0x9ae8ff, 'photosystemII', 0.11));
      const protons = Array.from({ length: 4 }, (_, i) => molecule(0.12 + i * 0.16, -0.06, 0.58, 0xb45cff, 'atpSynthase', 0.08));
      const targets = { outerMembrane: outer, innerMembrane: inner, stroma, grana: granumMeshes[1], photosystemII: psii, electronChain: etc, atpSynthase: atpBase, calvinCycle: cycle };
      return { group, outer, inner, stroma, granumMeshes, psii, psi, cycle, carbon, photons, electrons, oxygen, protons, targets };
    }, { yaw: 0.55, pitch: 0.28, radius: 8.4 }).then(res => {
      if (!res) return;
      three = res;
      Object.entries(res.targets).forEach(([id, target]) => three.registerAnnotationTarget(id, target));
      ctx.setBadge('3D Chloroplast · Light Reactions + Calvin Cycle');
      syncThree();
    });

    function calcRate() {
      const cEff = COLORS[state.color].eff;
      const fLight = (state.light / 100) * cEff;
      const fCO2 = state.co2 / (state.co2 + 250);
      const fTemp = state.temp > 42 ? Math.max(0, 1 - (state.temp - 42) * 0.12) : Math.exp(-Math.pow((state.temp - 28) / 14, 2));
      const rate = Math.min(1, Math.min(fLight, fCO2 * 1.35) * fTemp);
      return { rate, oxygen: 6 * rate, atp: 18 * rate, nadph: 12 * rate };
    }

    function step(dt) {
      state.time += Math.max(0, dt);
    }

    function syncThree() {
      if (!three) return;
      const values = calcRate();
      const phase = state.time * (0.5 + values.rate);
      three.photons.forEach((p, i) => {
        const u = ((phase * 0.7 + i * 0.24) % 1);
        p.position.set(-2.45 + 1.04 * u, 1.9 - 1.12 * u + i * 0.025, 0.52);
        p.visible = state.light > 0;
      });
      three.electrons.forEach((p, i) => {
        const u = ((phase * 0.48 + i / three.electrons.length) % 1);
        p.position.set(-1.05 + u * 1.78, 0.56 + 0.2 * Math.sin(u * Math.PI * 4), 0.65);
        p.visible = values.rate > 0.02;
      });
      three.oxygen.forEach((p, i) => {
        const u = ((phase * 0.34 + i / three.oxygen.length) % 1);
        p.position.set(-1.7 + 0.16 * Math.sin(i), 0.68 + u * 1.2, 0.34);
        p.visible = values.rate > 0.08;
      });
      three.protons.forEach((p, i) => {
        const u = ((phase * 0.42 + i / three.protons.length) % 1);
        p.position.set(0.16 + i * 0.12, -0.12 + u * 0.53, 0.58);
        p.visible = values.rate > 0.03;
      });
      three.cycle.rotation.z = phase * 0.32;
      three.carbon.position.x = 2.18 + 0.16 * Math.sin(phase);
      three.psii.material.emissiveIntensity = 0.2 + state.light / 100;
      three.stroma.material.emissiveIntensity = 0.22 + values.rate * 0.45;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const out = calcRate(), r = out.rate;
      sk.clearNeonStage(c, w, h);
      const cx = w * 0.49, cy = h * 0.53, sx = Math.min(w / 7.4, h / 4.5);
      c.save(); c.translate(cx, cy); c.scale(sx, sx);
      c.fillStyle = 'rgba(20, 115, 65, 0.18)'; c.strokeStyle = '#39FF88'; c.lineWidth = 2.4;
      c.shadowColor = '#39FF88'; c.shadowBlur = 14; c.beginPath(); c.ellipse(0, 0, 2.55, 1.45, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#00E5FF'; c.shadowColor = '#00E5FF'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, 2.28, 1.22, 0, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(0, 229, 255, 0.08)'; c.beginPath(); c.ellipse(0, 0, 2.18, 1.13, 0, 0, Math.PI * 2); c.fill();
      [-1.25, 0, 1.25].forEach((x, gi) => {
        for (let d = 0; d < 5; d++) {
          c.fillStyle = gi === 1 ? '#39FF88' : '#2CCC75'; c.shadowColor = '#39FF88'; c.shadowBlur = 9;
          c.beginPath(); c.ellipse(x, -0.44 + d * 0.2, 0.38, 0.07, 0, 0, Math.PI * 2); c.fill();
        }
      });
      c.strokeStyle = '#FF873D'; c.shadowColor = '#FF873D'; c.shadowBlur = 9; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-1.18, 0.32); c.bezierCurveTo(-0.72, 0.72, -0.3, 0.25, 0.04, 0.56); c.bezierCurveTo(0.4, 0.86, 0.67, 0.3, 0.96, 0.38); c.stroke();
      [[-1.3, 0.33, '#FFB45E', 'PSII'], [0.95, 0.38, '#00E5FF', 'PSI']].forEach(([x, y, color, label]) => {
        c.fillStyle = color; c.shadowColor = color; c.shadowBlur = state.selected === (label === 'PSII' ? 'photosystemII' : 'electronChain') ? 24 : 13;
        c.beginPath(); c.roundRect(x - 0.2, y - 0.2, 0.4, 0.4, 0.08); c.fill();
        c.fillStyle = '#E8F7FF'; c.font = '700 0.16px Inter'; c.textAlign = 'center'; c.fillText(label, x, y + 0.37);
      });
      c.strokeStyle = '#B45CFF'; c.shadowColor = '#B45CFF'; c.shadowBlur = 10; c.lineWidth = 0.07;
      c.beginPath(); c.arc(1.55, 0.05, 0.56, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = 12;
      c.beginPath(); c.arc(0.28, -0.57, 0.18, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#D5F5E2'; c.font = '600 0.15px Inter'; c.fillText('ATP synthase', 0.28, -0.83);
      c.fillStyle = '#A8ECFF'; c.shadowColor = '#00E5FF'; c.shadowBlur = 8;
      for (let i = 0; i < 5; i++) { const u = (state.time * 0.22 + i * 0.2) % 1; c.beginPath(); c.arc(-1.56 + 0.12 * Math.sin(i), 0.5 + u * 0.9, 0.06, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = 9; c.beginPath(); c.arc(1.55, 0.05, 0.12, 0, Math.PI * 2); c.fill();
      c.restore();
      c.fillStyle = '#E8F7FF'; c.font = '600 13px Inter'; c.textAlign = 'left';
      c.fillText('Light reactions: H₂O → O₂ + electrons → ATP / NADPH', 18, 26);
      c.fillText('Stroma: CO₂ → Calvin cycle → carbohydrate', 18, h - 20);
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        syncThree();
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'color', label: 'Light Wavelength', options: [{ value: 'white', label: 'Full White Sunlight' }, { value: 'blue', label: 'Blue (450 nm)' }, { value: 'red', label: 'Red (660 nm)' }, { value: 'green', label: 'Green (550 nm)' }], default: 'white' },
      { type: 'range', key: 'light', label: 'Light Intensity', min: 0, max: 100, step: 5, unit: '%', default: 80 },
      { type: 'range', key: 'co2', label: 'CO₂ Concentration', min: 50, max: 1100, step: 25, unit: 'ppm', default: 450 },
      { type: 'range', key: 'temp', label: 'Temperature', min: 5, max: 50, step: 1, unit: '°C', default: 26 }
    ], state, () => render());

    ctx.setBadge('3D Chloroplast · topic-specific model');
    return {
      tick(dt) { step(dt); render(); },
      step(dt = 0.25) { step(dt); render(); },
      render,
      reset() { state.light = 80; state.color = 'white'; state.co2 = 450; state.temp = 26; state.time = 0; render(); },
      resize() { if (three) three.resize(); else main.resize(); render(); },
      onSelectAnnotation(id) { state.selected = id || null; render(); },
      getSnapshot() {
        const out = calcRate(), r = out.rate;
        return {
          inputs: { time: state.time, light: state.light, color: state.color, co2: state.co2, temp: state.temp },
          metrics: [
            { label: 'O₂ Output', value: `${out.oxygen.toFixed(2)} relative units` },
            { label: 'ATP Output', value: `${out.atp.toFixed(2)} relative units` },
            { label: 'NADPH Output', value: `${out.nadph.toFixed(2)} relative units` },
            { label: 'Photosynthetic Rate', value: `${Math.round(r * 100)}% of model maximum` },
            { label: 'Pigment Absorption', value: `${Math.round(COLORS[state.color].eff * 100)}%` },
            { label: 'CO₂ Input', value: `${state.co2} ppm` },
            { label: 'Calvin Enzymes', value: state.temp > 42 ? 'Reduced by heat' : 'Active' },
            { label: 'Current Time', value: `${state.time.toFixed(1)} s` }
          ],
          challengePassed: r >= 0.85
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-13: Cellular Respiration
  root.NOVA_SIMS['bio-13-respiration'] = (ctx) => {
    const sk = K();
    const state = { o2: 100, glucose: 1.0, phase: 0, hitAnaerobic: false, hitAerobic: false, selected: null };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -2.05, size: 14, divisions: 22, accentHex: 0x692a43, minorHex: 0x21111b, opacity: 0.3 });
      const group = new THREE.Group(); scene.add(group);
      const mat = (color, emissive, opacity = 1) => new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.58, roughness: 0.36, metalness: 0.08, transparent: opacity < 1, opacity, side: THREE.DoubleSide });
      const outer = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat(0xff873d, 0x681d24, 0.26));
      outer.scale.set(2.62, 1.48, 1.18); outer.userData.annotationId = 'outerMembrane'; group.add(outer);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(1, 44, 30), mat(0xff3dab, 0x6d163f, 0.17));
      inner.scale.set(2.34, 1.18, 0.95); inner.userData.annotationId = 'innerMembrane'; group.add(inner);
      const matrix = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 26), mat(0x123b67, 0x08264c, 0.38));
      matrix.scale.set(2.2, 1.03, 0.82); matrix.userData.annotationId = 'matrix'; group.add(matrix);

      const cristae = [];
      for (let i = 0; i < 6; i++) {
        const x = -1.65 + i * 0.62;
        const pts = [new THREE.Vector3(x, -0.62, 0.82), new THREE.Vector3(x - 0.12, -0.2, 0.9), new THREE.Vector3(x + 0.13, 0.22, 0.9), new THREE.Vector3(x, 0.63, 0.82)];
        const fold = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.07, 10, false), mat(0xffb45e, 0x713522));
        fold.userData.annotationId = 'innerMembrane'; group.add(fold); cristae.push(fold);
      }
      const cycle = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.075, 14, 60), mat(0x39ff88, 0x086d34));
      cycle.position.set(-0.45, -0.04, 0.72); cycle.userData.annotationId = 'citricCycle'; group.add(cycle);
      const complexes = [];
      [-1.3, -0.55, 0.25, 1.08].forEach((x, i) => {
        const c = new THREE.Mesh(new THREE.OctahedronGeometry(i === 3 ? 0.32 : 0.25, 1), mat(i === 3 ? 0x00e5ff : 0xff873d, i === 3 ? 0x00637a : 0x762506));
        c.position.set(x, 0.56 + (i % 2) * 0.12, 0.9); c.userData.annotationId = 'etc'; group.add(c); complexes.push(c);
      });
      const protonPath = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.45, 1.02, 0.92), new THREE.Vector3(-0.55, 1.22, 0.95), new THREE.Vector3(0.45, 1.08, 0.95), new THREE.Vector3(1.32, 1.18, 0.9)]), 48, 0.025, 8, false), new THREE.MeshStandardMaterial({ color: 0xb45cff, emissive: 0x672eb0, emissiveIntensity: 0.85 }));
      protonPath.userData.annotationId = 'protonGradient'; group.add(protonPath);
      const atpBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 0.5, 20), mat(0xb45cff, 0x642593));
      atpBase.position.set(1.28, -0.35, 0.98); atpBase.userData.annotationId = 'atpSynthase'; group.add(atpBase);
      const atpHead = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 16), mat(0x39ff88, 0x087a35));
      atpHead.position.set(1.28, -0.72, 0.98); atpHead.userData.annotationId = 'atpSynthase'; group.add(atpHead);

      const glycolysis = new THREE.Group(); glycolysis.position.set(-3.0, -0.4, 0.35); glycolysis.userData.annotationId = 'glycolysis'; group.add(glycolysis);
      const glucose = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 1), mat(0xffb45e, 0x70420d)); glucose.position.x = -0.4; glucose.userData.annotationId = 'glycolysis'; glycolysis.add(glucose);
      const pyruvate = new THREE.Mesh(new THREE.OctahedronGeometry(0.27, 1), mat(0x00e5ff, 0x005f7e)); pyruvate.position.x = 0.55; pyruvate.userData.annotationId = 'glycolysis'; glycolysis.add(pyruvate);
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.36, 12), mat(0x39ff88, 0x087a35));
      arrow.position.set(0.05, 0, 0.3); arrow.rotation.z = -Math.PI / 2; arrow.userData.annotationId = 'glycolysis'; glycolysis.add(arrow);
      const electrons = Array.from({ length: 6 }, (_, i) => {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffb45e, emissive: 0xff873d, emissiveIntensity: 1.1 }));
        p.userData.annotationId = 'etc'; group.add(p); return p;
      });
      const protons = Array.from({ length: 6 }, (_, i) => {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), new THREE.MeshStandardMaterial({ color: 0xb45cff, emissive: 0xb45cff, emissiveIntensity: 1.15 }));
        p.userData.annotationId = 'protonGradient'; group.add(p); return p;
      });
      const atp = Array.from({ length: 5 }, (_, i) => {
        const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 1), new THREE.MeshStandardMaterial({ color: 0x39ff88, emissive: 0x39ff88, emissiveIntensity: 1.0 }));
        p.userData.annotationId = 'atpSynthase'; group.add(p); return p;
      });
      const targets = { glycolysis, outerMembrane: outer, innerMembrane: cristae[2], matrix, citricCycle: cycle, etc: complexes[1], protonGradient: protonPath, atpSynthase: atpBase };
      return { group, outer, inner, matrix, cycle, complexes, electrons, protons, atp, targets };
    }, { yaw: 0.5, pitch: 0.25, radius: 8.7 }).then(res => {
      if (!res) return;
      three = res;
      Object.entries(res.targets).forEach(([id, target]) => three.registerAnnotationTarget(id, target));
      ctx.setBadge('3D Mitochondrion · Glycolysis → Oxidative Phosphorylation');
      syncThree();
    });

    function calcATP() {
      const aerobicFrac = Math.min(1, state.o2 / 40);
      const atpPerGluc = 2 + aerobicFrac * 30;
      if (state.o2 <= 5) state.hitAnaerobic = true;
      if (atpPerGluc >= 30) state.hitAerobic = true;
      return { atpPerGluc, totalATP: atpPerGluc * state.glucose, aerobic: state.o2 > 10, aerobicFrac };
    }

    function syncThree() {
      if (!three) return;
      const res = calcATP(), phase = state.phase * (0.4 + res.aerobicFrac);
      three.electrons.forEach((p, i) => {
        const u = ((phase * 0.24 + i / three.electrons.length) % 1);
        p.position.set(-1.3 + u * 2.4, 0.61 + 0.12 * Math.sin(u * Math.PI * 6), 1.02);
        p.visible = res.aerobicFrac > 0.02;
      });
      three.protons.forEach((p, i) => {
        const u = ((phase * 0.17 + i / three.protons.length) % 1);
        const crossing = u > 0.78;
        p.position.set(crossing ? 1.28 : -1.45 + ((u / 0.78) * 2.75), crossing ? 0.88 - ((u - 0.78) / 0.22) * 1.18 : 1.18 + 0.1 * Math.sin(i), 1.0);
        p.visible = res.aerobicFrac > 0.02;
      });
      three.atp.forEach((p, i) => {
        const u = ((phase * 0.12 + i / three.atp.length) % 1);
        p.position.set(1.28 + 0.65 * u, -0.78 + 0.2 * Math.sin(u * Math.PI), 1.0);
        p.visible = res.aerobicFrac > 0.02;
      });
      three.cycle.rotation.z = phase * 0.25;
      three.matrix.material.emissiveIntensity = 0.15 + res.aerobicFrac * 0.45;
      three.complexes.forEach((complex, i) => { complex.material.emissiveIntensity = 0.18 + res.aerobicFrac * (0.55 + i * 0.06); });
    }

    function render() {
      const { ctx: c, w, h } = main;
      const res = calcATP();
      sk.clearNeonStage(c, w, h);
      const cx = w * 0.6, cy = h * 0.52, sx = Math.min(w / 8.6, h / 4.7);
      c.save(); c.translate(cx, cy); c.scale(sx, sx);
      c.fillStyle = 'rgba(255, 61, 171, 0.10)'; c.strokeStyle = '#FF873D'; c.lineWidth = 2.3; c.shadowColor = '#FF873D'; c.shadowBlur = 13;
      c.beginPath(); c.ellipse(0, 0, 2.45, 1.34, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#FF3DAB'; c.shadowColor = '#FF3DAB'; c.lineWidth = 1.7; c.beginPath(); c.ellipse(0, 0, 2.2, 1.07, 0, 0, Math.PI * 2); c.stroke();
      for (let i = 0; i < 6; i++) {
        const x = -1.62 + i * 0.62; c.strokeStyle = '#FFB45E'; c.shadowColor = '#FFB45E'; c.shadowBlur = 9; c.lineWidth = 3;
        c.beginPath(); c.moveTo(x, -0.72); c.bezierCurveTo(x - 0.22, -0.25, x + 0.22, 0.25, x, 0.72); c.stroke();
      }
      c.strokeStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = 12; c.lineWidth = 3;
      c.beginPath(); c.arc(-0.45, 0, 0.52, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#FF873D'; c.shadowColor = '#FF873D'; c.shadowBlur = res.aerobic ? 15 : 3;
      [-1.3, -0.55, 0.25, 1.08].forEach((x, i) => { c.beginPath(); c.arc(x, 0.5 + (i % 2) * 0.12, 0.14, 0, Math.PI * 2); c.fill(); });
      c.strokeStyle = '#B45CFF'; c.lineWidth = 2; c.beginPath(); c.moveTo(-1.5, 0.98); c.lineTo(1.35, 0.98); c.stroke();
      for (let i = 0; i < 5; i++) { const u = (state.phase * 0.2 + i * 0.2) % 1; c.fillStyle = '#B45CFF'; c.shadowColor = '#B45CFF'; c.shadowBlur = 9; c.beginPath(); c.arc(-1.45 + u * 2.8, 0.98, 0.06, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = 12; c.beginPath(); c.arc(1.28, -0.55, 0.21, 0, Math.PI * 2); c.fill();
      c.restore();
      c.fillStyle = '#E8F7FF'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText('Cytosol', 20, 36); c.fillText('Glycolysis → pyruvate', 20, 58);
      c.fillText('Matrix: pyruvate processing + citric acid cycle', w * 0.34, h - 28);
      c.fillText(res.aerobic ? 'ETC → H⁺ gradient → ATP synthase' : 'Low O₂: ETC slows; fermentation sustains glycolysis', w * 0.34, 28);
      c.fillStyle = res.aerobic ? '#39FF88' : '#FFB45E'; c.shadowColor = c.fillStyle; c.shadowBlur = 12; c.font = '700 16px Inter';
      c.fillText(`${res.atpPerGluc.toFixed(1)} ATP / glucose`, w * 0.68, h * 0.73);
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        syncThree();
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'o2', label: 'Oxygen Availability O₂', min: 0, max: 100, step: 5, unit: '%', default: 100 },
      { type: 'range', key: 'glucose', label: 'Glucose Flux', min: 0.5, max: 3.0, step: 0.25, unit: '×', default: 1.0 }
    ], state, () => render());

    render();
    ctx.setBadge('3D Mitochondrion · respiration pathway');
    return {
      tick(dt) { state.phase += dt; render(); },
      step(dt = 0.25) { state.phase += dt; render(); },
      render,
      reset() { state.o2 = 100; state.glucose = 1.0; state.phase = 0; state.hitAnaerobic = false; state.hitAerobic = false; render(); },
      resize() { if (three) three.resize(); else main.resize(); render(); },
      onSelectAnnotation(id) { state.selected = id || null; render(); },
      getSnapshot() {
        const res = calcATP();
        return {
          inputs: { o2: state.o2, glucose: state.glucose },
          metrics: [
            { label: 'ATP Yield / Glucose', value: `${res.atpPerGluc.toFixed(1)} ATP` },
            { label: 'Total ATP Output', value: `${res.totalATP.toFixed(1)} relative units` },
            { label: 'Oxygen Availability', value: `${state.o2}%` },
            { label: 'Pathway Mode', value: res.aerobic ? 'Full Oxidative ETC' : 'Lactate Fermentation' },
            { label: 'Proton Gradient', value: `${Math.round(res.aerobicFrac * 100)}% of model maximum` },
            { label: 'Reaction Time', value: `${state.phase.toFixed(1)} s` }
          ],
          challengePassed: state.hitAnaerobic && state.hitAerobic && res.atpPerGluc >= 30
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-14: Enzyme Kinetics (Michaelis-Menten)
  root.NOVA_SIMS['bio-14-enzyme'] = (ctx) => {
    const sk = K();
    const state = { S: 15, inhibitor: 'none', temp: 37, time: 0, selected: null };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 190);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -2.1, size: 13, divisions: 20, accentHex: 0x164a60, minorHex: 0x102029, opacity: 0.28 });
      const group = new THREE.Group(); scene.add(group);
      const enzymeMat = new THREE.MeshStandardMaterial({ color: 0x3685ff, emissive: 0x123f8a, emissiveIntensity: 0.64, roughness: 0.28, metalness: 0.08 });
      // Two connected lobes leave a visible cleft for the active site.
      const lobeA = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 2), enzymeMat);
      lobeA.scale.set(1.15, 0.88, 0.72); lobeA.position.set(-0.65, 0.02, 0); lobeA.userData.annotationId = 'enzyme'; group.add(lobeA);
      const lobeB = new THREE.Mesh(new THREE.IcosahedronGeometry(1.08, 2), enzymeMat.clone());
      lobeB.scale.set(0.86, 1.02, 0.7); lobeB.position.set(0.48, 0.56, 0.02); lobeB.userData.annotationId = 'enzyme'; group.add(lobeB);
      const lobeC = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88, 2), enzymeMat.clone());
      lobeC.scale.set(0.95, 0.84, 0.68); lobeC.position.set(0.48, -0.48, 0); lobeC.userData.annotationId = 'enzyme'; group.add(lobeC);
      const pocket = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.08, 14, 48, Math.PI * 1.35), new THREE.MeshStandardMaterial({ color: 0xb45cff, emissive: 0x6a2da0, emissiveIntensity: 0.95 }));
      pocket.position.set(0.72, 0.04, 0.62); pocket.rotation.z = Math.PI * 0.8; pocket.userData.annotationId = 'activeSite'; group.add(pocket);
      const substrate = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 1), new THREE.MeshStandardMaterial({ color: 0xffb45e, emissive: 0x9b4b0a, emissiveIntensity: 0.95, roughness: 0.22 }));
      substrate.position.set(2.8, 0.1, 0.4); substrate.userData.annotationId = 'substrate'; group.add(substrate);
      const complexHalo = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.045, 10, 48), new THREE.MeshStandardMaterial({ color: 0xff873d, emissive: 0x9f3c08, emissiveIntensity: 0.8 }));
      complexHalo.position.set(0.78, 0.05, 0.67); complexHalo.userData.annotationId = 'complex'; group.add(complexHalo);
      const products = [0, 1].map((i) => {
        const p = new THREE.Mesh(new THREE.TetrahedronGeometry(0.23, 1), new THREE.MeshStandardMaterial({ color: i ? 0x39ff88 : 0xff3dab, emissive: i ? 0x0b783b : 0x87144e, emissiveIntensity: 0.9 }));
        p.userData.annotationId = 'product'; group.add(p); return p;
      });
      const inhibitor = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25, 1), new THREE.MeshStandardMaterial({ color: 0xff315a, emissive: 0xaa0d31, emissiveIntensity: 0.85 }));
      inhibitor.userData.annotationId = 'activeSite'; group.add(inhibitor);
      const targets = { enzyme: lobeA, activeSite: pocket, substrate, complex: complexHalo, product: products[0] };
      return { group, lobeA, lobeB, lobeC, pocket, substrate, complexHalo, products, inhibitor, targets };
    }, { yaw: 0.48, pitch: 0.22, radius: 7.8 }).then(res => {
      if (!res) { ctx.setBadge('2D Enzyme Binding + 2D Michaelis–Menten Graph'); return; }
      three = res;
      Object.entries(res.targets).forEach(([id, target]) => three.registerAnnotationTarget(id, target));
      ctx.setBadge('3D Enzyme Binding + Synchronized 2D Michaelis–Menten Graph');
      syncThree();
    });

    function rateAt(S, inh) {
      const tFactor = state.temp > 45 ? Math.max(0.05, 1 - (state.temp - 45) * 0.08) : 1;
      const Vmax = (inh === 'noncomp' ? 50 : 100) * tFactor;
      const Km = inh === 'comp' ? 30 : 10;
      return { v: (Vmax * S) / (Km + S), Vmax, Km };
    }

    function processPhase() {
      const cur = rateAt(state.S, state.inhibitor);
      const cycleSeconds = Math.max(2.8, 8.5 - cur.v / 18);
      return (state.time % cycleSeconds) / cycleSeconds;
    }

    function syncThree() {
      if (!three) return;
      const p = processPhase();
      const bound = p >= 0.24 && p < 0.7;
      const reacting = p >= 0.46 && p < 0.7;
      if (p < 0.24) {
        const u = p / 0.24; three.substrate.position.set(2.8 - 2.0 * u, 0.1 + 0.08 * Math.sin(u * Math.PI), 0.6);
      } else if (p < 0.46) {
        three.substrate.position.set(0.76, 0.08, 0.78);
      } else if (p < 0.7) {
        const u = (p - 0.46) / 0.24;
        three.substrate.scale.setScalar(Math.max(0.45, 1 - 0.45 * u));
        three.products[0].position.set(0.76 - 0.45 * u, 0.07 + 0.28 * u, 0.79);
        three.products[1].position.set(0.76 + 0.42 * u, 0.06 - 0.22 * u, 0.79);
      } else {
        const u = (p - 0.7) / 0.3;
        three.substrate.position.set(0.76 + 2.0 * u, 0.1, 0.6);
      }
      three.substrate.visible = p < 0.7;
      three.substrate.scale.setScalar(p >= 0.46 && p < 0.7 ? Math.max(0.45, 1 - 0.45 * ((p - 0.46) / 0.24)) : 1);
      three.products.forEach((product, i) => {
        product.visible = p >= 0.46;
        if (p < 0.46) product.position.set(2.7, -0.35 - i * 0.2, 0.5);
        if (p >= 0.7) product.position.set(0.76 + 0.8 + (p - 0.7) * 4 + i * 0.18, 0.12 + i * 0.28, 0.55);
      });
      three.complexHalo.visible = bound;
      three.inhibitor.visible = state.inhibitor !== 'none';
      three.inhibitor.position.set(state.inhibitor === 'comp' ? 0.76 : -0.1, state.inhibitor === 'comp' ? 0.1 : 0.98, 0.95);
      const glow = state.selected ? 1.08 : 0.62;
      [three.lobeA, three.lobeB, three.lobeC].forEach(lobe => { lobe.material.emissiveIntensity = glow; });
      three.pocket.material.emissiveIntensity = reacting ? 1.2 : 0.7;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const p = processPhase();
      sk.clearNeonStage(c, w, h);
      const cx = w * 0.5, cy = h * 0.53;
      c.fillStyle = 'rgba(54, 133, 255, 0.16)'; c.strokeStyle = '#3685FF'; c.lineWidth = 2.2; c.shadowColor = '#3685FF'; c.shadowBlur = state.selected === 'enzyme' ? 25 : 14;
      c.beginPath(); c.ellipse(cx - 40, cy, 142, 95, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(cx + 74, cy - 28, 112, 86, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(cx + 70, cy + 52, 94, 70, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#B45CFF'; c.lineWidth = 8; c.shadowColor = '#B45CFF'; c.shadowBlur = state.selected === 'activeSite' ? 24 : 13;
      c.beginPath(); c.arc(cx + 106, cy + 7, 38, -1.1, 1.45); c.stroke();
      const subX = p < 0.24 ? cx + 248 - (p / 0.24) * 145 : p < 0.7 ? cx + 104 : cx + 104 + (p - 0.7) * 440;
      if (p < 0.7) {
        c.fillStyle = '#FFB45E'; c.shadowColor = '#FFB45E'; c.shadowBlur = state.selected === 'substrate' ? 23 : 14;
        c.beginPath(); c.moveTo(subX, cy - 20); c.lineTo(subX + 20, cy); c.lineTo(subX, cy + 20); c.lineTo(subX - 20, cy); c.closePath(); c.fill();
      }
      if (p >= 0.46) {
        c.fillStyle = '#39FF88'; c.shadowColor = '#39FF88'; c.shadowBlur = state.selected === 'product' ? 23 : 13;
        c.beginPath(); c.arc(cx + 162 + Math.max(0, p - 0.7) * 300, cy - 17, 15, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#FF3DAB'; c.beginPath(); c.arc(cx + 179 + Math.max(0, p - 0.7) * 300, cy + 18, 13, 0, Math.PI * 2); c.fill();
      }
      if (state.inhibitor !== 'none') {
        c.fillStyle = '#FF315A'; c.shadowColor = '#FF315A'; c.shadowBlur = 14;
        c.beginPath(); c.arc(state.inhibitor === 'comp' ? cx + 105 : cx - 42, state.inhibitor === 'comp' ? cy : cy - 105, 12, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = '#E8F7FF'; c.font = '600 13px Inter'; c.textAlign = 'left';
      c.fillText(p < 0.24 ? '1 · Substrate approach' : p < 0.46 ? '2 · Enzyme–substrate binding' : p < 0.7 ? '3 · Catalysis' : '4 · Product release', 18, 24);

      const { ctx: gctx, w: gw, h: gh } = graph;
      sk.clearNeonStage(gctx, gw, gh);
      const grid = sk.drawGrid(gctx, gw, gh, 0, 140, 0, 110, { l: 48, r: 18, t: 22, b: 34 });
      const series = (inhibitor, color, width, dashed = false) => {
        gctx.save(); gctx.strokeStyle = color; gctx.shadowColor = color; gctx.shadowBlur = 11; gctx.lineWidth = width; gctx.setLineDash(dashed ? [5, 5] : []); gctx.beginPath();
        for (let s = 0; s <= 140; s += 2) { const x = grid.toX(s), y = grid.toY(rateAt(s, inhibitor).v); s === 0 ? gctx.moveTo(x, y) : gctx.lineTo(x, y); }
        gctx.stroke(); gctx.restore();
      };
      series('none', '#00E5FF', 2, true);
      series(state.inhibitor, '#FF873D', 3);
      const cur = rateAt(state.S, state.inhibitor), mx = grid.toX(state.S), my = grid.toY(cur.v);
      gctx.strokeStyle = '#B45CFF'; gctx.shadowColor = '#B45CFF'; gctx.shadowBlur = 6; gctx.lineWidth = 1; gctx.setLineDash([4, 4]);
      gctx.beginPath(); gctx.moveTo(grid.toX(0), grid.toY(cur.Vmax)); gctx.lineTo(grid.toX(140), grid.toY(cur.Vmax)); gctx.stroke();
      gctx.beginPath(); gctx.moveTo(grid.toX(cur.Km), grid.toY(0)); gctx.lineTo(grid.toX(cur.Km), grid.toY(cur.Vmax / 2)); gctx.stroke(); gctx.setLineDash([]);
      gctx.strokeStyle = '#B45CFF'; gctx.shadowColor = '#B45CFF'; gctx.shadowBlur = 8; gctx.setLineDash([3, 4]); gctx.beginPath(); gctx.moveTo(mx, grid.toY(0)); gctx.lineTo(mx, my); gctx.stroke(); gctx.setLineDash([]);
      gctx.fillStyle = '#FF3DAB'; gctx.shadowColor = '#FF3DAB'; gctx.shadowBlur = 18; gctx.beginPath(); gctx.arc(mx, my, 6.5, 0, Math.PI * 2); gctx.fill();
      gctx.fillStyle = '#E8F7FF'; gctx.font = '11px Inter'; gctx.textAlign = 'left'; gctx.fillText(`v₀=${cur.v.toFixed(1)} · [S]=${state.S} mM`, Math.min(gw - 160, mx + 10), Math.max(14, my - 8));
      gctx.fillStyle = '#B45CFF'; gctx.fillText(`Vmax ${cur.Vmax.toFixed(0)}`, grid.toX(3), Math.max(14, grid.toY(cur.Vmax) - 3));
      gctx.fillText(`Km ${cur.Km} mM`, Math.min(gw - 72, grid.toX(cur.Km) + 4), grid.toY(cur.Vmax / 2) - 3);
      gctx.fillStyle = '#A8ECFF'; gctx.textAlign = 'center'; gctx.fillText('Substrate [S] (mM)   ·   velocity v₀ (μM/s)', gw * 0.5, gh - 6);
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        syncThree();
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'S', label: 'Substrate [S]', min: 1, max: 140, step: 2, unit: 'mM', default: 15 },
      { type: 'select', key: 'inhibitor', label: 'Inhibition Mode', options: [{ value: 'none', label: 'Uninhibited Control' }, { value: 'comp', label: 'Competitive Inhibitor' }, { value: 'noncomp', label: 'Non-Competitive Inhibitor' }], default: 'none' },
      { type: 'range', key: 'temp', label: 'Temperature', min: 20, max: 60, step: 1, unit: '°C', default: 37 }
    ], state, () => render());

    render();
    ctx.setBadge('3D Enzyme Binding + 2D Kinetics Curve');
    return {
      tick(dt) { state.time += dt; render(); },
      step(dt = 0.8) { state.time += dt; render(); }, render,
      reset() { state.S = 15; state.inhibitor = 'none'; state.temp = 37; state.time = 0; render(); },
      resize() { if (three) three.resize(); else main.resize(); graph.resize(); render(); },
      onSelectAnnotation(id) { state.selected = id || null; render(); },
      getSnapshot() {
        const cur = rateAt(state.S, state.inhibitor);
        const p = processPhase();
        return {
          inputs: { S: state.S, inhibitor: state.inhibitor, temp: state.temp, time: state.time },
          metrics: [
            { label: 'Reaction Rate v₀', value: `${cur.v.toFixed(1)} μM/s` },
            { label: 'Apparent V_max', value: `${cur.Vmax.toFixed(1)} μM/s` },
            { label: 'Apparent K_m', value: `${cur.Km.toFixed(1)} mM` },
            { label: 'Substrate Concentration', value: `${state.S} mM` },
            { label: 'Binding Cycle', value: p < 0.24 ? 'Substrate approach' : p < 0.46 ? 'Bound complex' : p < 0.7 ? 'Catalysis' : 'Product release' },
            { label: 'Rate vs Control Vmax', value: `${(cur.v / Math.max(1, rateAt(state.S, 'none').Vmax) * 100).toFixed(1)}%` }
          ],
          challengePassed: state.inhibitor === 'comp' && cur.v >= 80
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-15: Human Heart and Blood Circulation
  // BIO-15: Heart & Cardiac Output (3D 4-Chamber Beating Heart + Great Vessels + Live ECG)
  root.NOVA_SIMS['bio-15-heart'] = (ctx) => {
    const sk = K();
    const state = { hr: 72, sv: 70, t: 0, ecg: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 175);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const heartGroup = new THREE.Group();
      scene.add(heartGroup);

      const blueMusc = new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x091d4a, roughness: 0.42 });
      const redMusc = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x450a0a, roughness: 0.38 });
      const valveMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x0b3a1b, roughness: 0.3 });
      const archMat = new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0x471a03, roughness: 0.35 });

      const rightAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.75, 22, 22), blueMusc);
      rightAtrium.position.set(-0.78, 0.72, 0.12);
      rightAtrium.scale.set(0.95, 1.05, 0.88);
      rightAtrium.userData.annotationId = 'ra';

      const rightVentricle = new THREE.Mesh(new THREE.SphereGeometry(0.96, 24, 24), blueMusc);
      rightVentricle.position.set(-0.62, -0.58, 0.22);
      rightVentricle.scale.set(0.88, 1.32, 0.85);
      rightVentricle.rotation.z = -0.22;
      rightVentricle.userData.annotationId = 'ra';

      const leftAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.74, 22, 22), redMusc);
      leftAtrium.position.set(0.78, 0.75, -0.05);
      leftAtrium.scale.set(0.95, 1.05, 0.88);
      leftAtrium.userData.annotationId = 'la';

      const leftVentricle = new THREE.Mesh(new THREE.SphereGeometry(1.12, 26, 26), redMusc);
      leftVentricle.position.set(0.55, -0.72, 0.08);
      leftVentricle.scale.set(0.92, 1.48, 0.92);
      leftVentricle.rotation.z = 0.26;
      leftVentricle.userData.annotationId = 'la';

      const valves = [];
      [[-0.68, 0.14], [0.68, 0.14]].forEach(([vx, vy]) => {
        const v = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.11, 20), valveMat);
        v.position.set(vx, vy, 0.1);
        v.userData.annotationId = 'valves';
        heartGroup.add(v);
        valves.push(v);
      });

      const aorta = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.23, 18, 36, Math.PI * 1.15), archMat);
      aorta.position.set(0.18, 1.45, -0.05);
      aorta.rotation.z = -0.15;
      aorta.userData.annotationId = 'aorta';

      const pulm = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 1.1, 16), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x092b40 }));
      pulm.position.set(-0.35, 1.38, 0.28);
      pulm.rotation.z = 0.42;
      pulm.userData.annotationId = 'aorta';

      heartGroup.add(rightAtrium, rightVentricle, leftAtrium, leftVentricle, aorta, pulm);
      return { THREE, heartGroup, rightAtrium, rightVentricle, leftAtrium, leftVentricle, valves, aorta };
    }, { yaw: 0.38, pitch: 0.18, radius: 7.8 }).then(res => {
      if (res) {
        three = res;
        three.registerAnnotationTarget('ra', res.rightVentricle);
        three.registerAnnotationTarget('la', res.leftVentricle);
        three.registerAnnotationTarget('valves', res.valves[1]);
        three.registerAnnotationTarget('aorta', res.aorta);
        ctx.setBadge('3D Beating Heart + ECG');
      } else {
        ctx.setBadge('4-Chamber Heart & ECG');
      }
    });

    function step(dt) {
      state.t += dt;
      const beatPeriod = 60 / state.hr;
      const ph = (state.t % beatPeriod) / beatPeriod;
      let mv = 0;
      mv += 0.18 * Math.exp(-Math.pow((ph - 0.16) / 0.035, 2));
      mv -= 0.14 * Math.exp(-Math.pow((ph - 0.34) / 0.014, 2));
      mv += 1.15 * Math.exp(-Math.pow((ph - 0.37) / 0.016, 2));
      mv -= 0.25 * Math.exp(-Math.pow((ph - 0.40) / 0.016, 2));
      mv += 0.30 * Math.exp(-Math.pow((ph - 0.64) / 0.055, 2));
      state.ecg.push({ x: state.t, y: mv });
      if (state.ecg.length > 220) state.ecg.shift();
    }

    function render() {
      const beatPeriod = 60 / state.hr;
      const ph = (state.t % beatPeriod) / beatPeriod;
      const systole = ph > 0.35 && ph < 0.62;
      const atrialKick = ph > 0.12 && ph < 0.25;

      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const ventScale = systole ? 0.87 : 1.04;
        const atrScale = atrialKick ? 0.88 : 1.03;
        three.rightVentricle.scale.set(0.88 * ventScale, 1.32 * ventScale, 0.85 * ventScale);
        three.leftVentricle.scale.set(0.92 * ventScale, 1.48 * ventScale, 0.92 * ventScale);
        three.rightAtrium.scale.set(0.95 * atrScale, 1.05 * atrScale, 0.88 * atrScale);
        three.leftAtrium.scale.set(0.95 * atrScale, 1.05 * atrScale, 0.88 * atrScale);
        const aortaScale = systole ? 1.07 : 0.98;
        three.aorta.scale.setScalar(aortaScale);
        three.valves.forEach(v => { v.scale.set(1, systole ? 0.55 : 1.3, 1); });
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        const { ctx: c, w, h } = main;
        c.fillStyle = '#0b0709'; c.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.52;
        const pulse = systole ? 0.92 : 1.04;
        c.save(); c.translate(cx, cy); c.scale(pulse, pulse);
        c.fillStyle = '#2563eb'; c.fillRect(-85, -75, 80, 62); c.fillRect(-85, -8, 80, 88);
        c.fillStyle = '#dc2626'; c.fillRect(5, -75, 80, 62); c.fillRect(5, -8, 80, 88);
        c.strokeStyle = '#f7f1ee'; c.lineWidth = 2; c.strokeRect(-85, -75, 170, 155);
        c.fillStyle = '#fff'; c.font = '700 13px Inter'; c.textAlign = 'center';
        c.fillText('RA', -45, -40); c.fillText('RV', -45, 42);
        c.fillText('LA', 45, -40); c.fillText('LV', 45, 42);
        c.restore();
        c.fillStyle = '#f7f1ee'; c.font = '600 13px Inter'; c.textAlign = 'center';
        c.fillText(systole ? 'Ventricular Systole (Ejection)' : 'Diastole (Ventricular Filling)', cx, 28);
      }

      const tMax = Math.max(3, state.t), tMin = Math.max(0, tMax - 4);
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'ECG (mV)', color: '#4ade80', points: state.ecg }
      ], { xMin: tMin, xMax: tMax, yMin: -0.5, yMax: 1.4, title: 'Live P–QRS–T Electrocardiogram' });
    }

    const refs = sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'hr', label: 'Heart Rate (HR)', min: 45, max: 180, step: 2, unit: 'bpm', default: 72 },
      { type: 'range', key: 'sv', label: 'Stroke Volume (SV)', min: 50, max: 120, step: 2, unit: 'mL', default: 70 }
    ], state, () => render());

    ctx.setBadge('3D Beating Heart + ECG');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { state.hr = 72; state.sv = 70; state.t = 0; state.ecg = []; refs.hr?.set(72); refs.sv?.set(70); render(); },
      resize() { if (three) three.resize(); else main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const co = (state.hr * state.sv) / 1000;
        return {
          inputs: { hr: state.hr, sv: state.sv },
          metrics: [
            { label: 'Cardiac Output CO', value: `${co.toFixed(2)} L/min` },
            { label: 'Heart Rate', value: `${state.hr} bpm` },
            { label: 'Stroke Volume', value: `${state.sv} mL/beat` },
            { label: 'Cycle Period', value: `${(60 / state.hr).toFixed(2)} s` }
          ],
          challengePassed: state.hr <= 150 && co >= 15.0
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // BIO-16: Neuron and Action Potential (Interactive 3D Myelinated Neuron + Membrane Potential Scope + 2D Fallback)
  root.NOVA_SIMS['bio-16-neuron'] = (ctx) => {
    const sk = K();
    const state = { stim: 1.5, myelin: true, vm: -70, firing: false, spikeTime: -1, peakHit: -70, t: 0, hist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 165);
    let three = null;

    function firePulse() {
      if (state.stim >= 1.0) { state.firing = true; state.spikeTime = 0; }
      else { state.vm = -70 + state.stim * 11; }
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.45, size: 20, divisions: 28, accentHex: 0x71401F, minorHex: 0x261409, opacity: 0.5 });
      const soma = new THREE.Mesh(new THREE.SphereGeometry(0.55, 22, 22), new THREE.MeshStandardMaterial({ color: 0xB45CFF, emissive: 0x45127a, emissiveIntensity: 0.48 }));
      soma.position.set(-2.9, 0, 0);
      soma.userData.annotationId = 'soma';
      const axon = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 5.8, 16), new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x005266, emissiveIntensity: 0.42 }));
      axon.rotation.z = Math.PI / 2;
      axon.position.set(0.2, 0, 0);
      axon.userData.annotationId = 'nodes';

      const sheaths = [];
      for (let i = 0; i < 4; i++) {
        const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.95, 18), new THREE.MeshStandardMaterial({ color: 0xFFB45E, emissive: 0x6e4700, emissiveIntensity: 0.42 }));
        sh.rotation.z = Math.PI / 2;
        sh.position.set(-1.5 + i * 1.25, 0, 0);
        sh.userData.annotationId = 'myelin';
        scene.add(sh);
        sheaths.push(sh);
      }

      const spikeOrb = sk.createGlowOrb(THREE, { radius: 0.22, color: 0xFFF1D8, emissive: 0xFF873D, emissiveIntensity: 1.05, haloScale: 2.35, haloOpacity: 0.32 });
      spikeOrb.userData.annotationId = 'spike';
      scene.add(soma, axon, spikeOrb);
      return { soma, axon, sheaths, spikeOrb, THREE };
    }, { yaw: 0.25, pitch: 0.22, radius: 8.6 }).then(res => {
      if (res) {
        three = res;
        three.registerAnnotationTarget('soma', res.soma);
        three.registerAnnotationTarget('myelin', res.sheaths[1]);
        three.registerAnnotationTarget('nodes', new THREE.Vector3(0.38, 0, 0));
        three.registerAnnotationTarget('spike', res.spikeOrb);
        ctx.setBadge('3D Myelinated Neuron');
      } else ctx.setBadge('Hodgkin–Huxley Axon');
    });

    function step(dt) {
      state.t += dt * 10;
      if (state.firing) {
        state.spikeTime += dt * 10;
        const st = state.spikeTime;
        if (st < 1.2) state.vm = -55 + (st / 1.2) * 90;
        else if (st < 2.6) state.vm = 35 - ((st - 1.2) / 1.4) * 115;
        else if (st < 4.5) state.vm = -80 + ((st - 2.6) / 1.9) * 10;
        else { state.vm = -70; state.firing = false; }
      } else {
        state.vm += (-70 - state.vm) * Math.min(1, dt * 6);
      }
      if (state.vm > state.peakHit) state.peakHit = state.vm;
      state.hist.push({ x: state.t, y: state.vm });
      if (state.hist.length > 220) state.hist.shift();
    }

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.sheaths.forEach(s => { s.visible = state.myelin; });
        three.spikeOrb.visible = state.firing;
        if (state.firing) {
          three.spikeOrb.position.set(-2.3 + (state.spikeTime / 4.5) * 5.2, 0, 0);
        } else {
          three.spikeOrb.position.set(-2.3, 0, 0);
        }
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        const { ctx: c, w, h } = main;
        c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
        const ay = h * 0.5;
        c.fillStyle = '#e6e0d2'; c.fillRect(60, ay - 12, w - 120, 24);
        if (state.myelin) {
          for (let i = 0; i < 4; i++) {
            c.fillStyle = '#f5c542'; c.fillRect(85 + i * ((w - 170) / 4), ay - 22, (w - 230) / 4, 44);
            c.strokeStyle = '#141414'; c.strokeRect(85 + i * ((w - 170) / 4), ay - 22, (w - 230) / 4, 44);
          }
        }
        if (state.firing) {
          const px = 60 + (state.spikeTime / 4.5) * (w - 120);
          c.fillStyle = '#b42318'; c.beginPath(); c.arc(px, ay, 13, 0, Math.PI * 2); c.fill();
        }
      }

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'V_m (mV)', color: '#1d4fd6', points: state.hist }
      ], { xMin: state.hist[0]?.x || 0, xMax: Math.max(18, state.t + 1), yMin: -90, yMax: 48, title: 'Membrane Potential Trace (−55 mV Threshold)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'stim', label: 'Stimulus Pulse (nA)', min: 0.2, max: 3.0, step: 0.1, unit: 'nA', default: 1.5 },
      { type: 'toggle', key: 'myelin', label: 'Myelinated Saltatory Axon', default: true },
      { type: 'button', label: '⚡ Fire Stimulus Pulse', onClick: () => firePulse() }
    ], state, () => render());

    render();
    ctx.setBadge('3D Myelinated Neuron');
    return {
      tick(dt) {
        if (!state.firing && state.t < 0.05 && state.stim >= 1.0) firePulse();
        step(dt);
        render();
      },
      step(dt) {
        if (!state.firing && state.stim >= 1.0 && state.spikeTime < 0) firePulse();
        step(dt);
        render();
      },
      render,
      reset() { state.vm = -70; state.firing = false; state.spikeTime = -1; state.peakHit = -70; state.t = 0; state.hist = []; render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        return {
          inputs: { stim: state.stim, myelin: state.myelin },
          metrics: [
            { label: 'Membrane V_m', value: `${state.vm.toFixed(1)} mV` },
            { label: 'Peak Reached', value: `${state.peakHit.toFixed(1)} mV` },
            { label: 'Conduction Speed', value: state.myelin ? '80 m/s (Saltatory)' : '2 m/s (Continuous)' },
            { label: 'Threshold Status', value: state.stim >= 1.0 ? 'Above −55 mV ✓' : 'Subthreshold' }
          ],
          challengePassed: state.myelin && state.peakHit >= 25
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
