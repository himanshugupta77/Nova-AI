(function (root) {
  root.NOVA_SIMS = root.NOVA_SIMS || {};
  const K = () => root.SimKit;

  // PHY-01: Projectile Motion (RK4 with Drag + Auto-Framed 3D Ballistics + Seekable Trajectory)
  root.NOVA_SIMS['phy-01-projectile'] = (ctx) => {
    const sk = K();
    const state = { v0: 26, angle: 42, g: 9.81, h0: 0, drag: false, t: 0, x: 0, y: 0, vx: 0, vy: 0, trail: [], landed: false, range: 0, maxH: 0, flightT: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 170);
    let three = null;
    let destroyed = false;
    let predCache = { key: '', val: null };

    function rk4StepObj(st, dt, kDrag, gVal) {
      const sp1 = Math.hypot(st.vx, st.vy);
      const ax1 = -kDrag * sp1 * st.vx, ay1 = -gVal - kDrag * sp1 * st.vy;

      const v2x = st.vx + 0.5 * dt * ax1, v2y = st.vy + 0.5 * dt * ay1;
      const sp2 = Math.hypot(v2x, v2y);
      const ax2 = -kDrag * sp2 * v2x, ay2 = -gVal - kDrag * sp2 * v2y;

      const v3x = st.vx + 0.5 * dt * ax2, v3y = st.vy + 0.5 * dt * ay2;
      const sp3 = Math.hypot(v3x, v3y);
      const ax3 = -kDrag * sp3 * v3x, ay3 = -gVal - kDrag * sp3 * v3y;

      const v4x = st.vx + dt * ax3, v4y = st.vy + dt * ay3;
      const sp4 = Math.hypot(v4x, v4y);
      const ax4 = -kDrag * sp4 * v4x, ay4 = -gVal - kDrag * sp4 * v4y;

      return {
        nx: st.x + (dt / 6) * (st.vx + 2 * v2x + 2 * v3x + v4x),
        ny: st.y + (dt / 6) * (st.vy + 2 * v2y + 2 * v3y + v4y),
        nvx: st.vx + (dt / 6) * (ax1 + 2 * ax2 + 2 * ax3 + ax4),
        nvy: st.vy + (dt / 6) * (ay1 + 2 * ay2 + 2 * ay3 + ay4)
      };
    }

    function computePredicted() {
      const key = `${state.v0}|${state.angle}|${state.h0}|${state.g}|${state.drag ? 1 : 0}`;
      if (predCache.key === key && predCache.val) return predCache.val;

      const rad = state.angle * Math.PI / 180;
      const vx0 = state.v0 * Math.cos(rad);
      const vy0 = state.v0 * Math.sin(rad);
      const Tvac = (vy0 + Math.sqrt(Math.max(0, vy0 * vy0 + 2 * state.g * state.h0))) / state.g;
      const Rvac = vx0 * Tvac;
      const Hvac = state.h0 + (vy0 * vy0) / (2 * state.g);
      const sampleCount = 65;

      if (!state.drag) {
        const points = [];
        for (let i = 0; i < sampleCount; i++) {
          const t = (Tvac * i) / (sampleCount - 1);
          const x = vx0 * t;
          const y = Math.max(0, state.h0 + vy0 * t - 0.5 * state.g * t * t);
          const vy = vy0 - state.g * t;
          points.push({ t, x, y, v: Math.hypot(vx0, vy) });
        }
        const val = { T: Tvac, R: Rvac, H: Hvac, apexX: vx0 * (vy0 / state.g), Tvac, Rvac, Hvac, points };
        predCache = { key, val };
        return val;
      }

      const k = 0.018;
      const subDt = Math.min(0.022, Math.max(0.008, Tvac / 180));
      let sim = { t: 0, x: 0, y: state.h0, vx: vx0, vy: vy0 };
      let maxH = state.h0, apexX = 0;
      const raw = [{ t: 0, x: 0, y: state.h0, v: state.v0 }];
      for (let step = 0; step < 4000; step++) {
        const res = rk4StepObj(sim, subDt, k, state.g);
        if (res.ny <= 0 && (sim.y > 0 || (sim.t > 0.001 && res.ny < sim.y))) {
          const frac = sim.y <= 0 ? 1 : Math.max(0, Math.min(1, sim.y / Math.max(1e-7, sim.y - res.ny)));
          const fx = sim.x + (res.nx - sim.x) * frac;
          const ft = sim.t + subDt * frac;
          const fvx = sim.vx + (res.nvx - sim.vx) * frac;
          const fvy = sim.vy + (res.nvy - sim.vy) * frac;
          raw.push({ t: ft, x: fx, y: 0, v: Math.hypot(fvx, fvy) });
          sim = { t: ft, x: fx, y: 0, vx: fvx, vy: fvy };
          break;
        }
        sim = { t: sim.t + subDt, x: res.nx, y: res.ny, vx: res.nvx, vy: res.nvy };
        if (sim.y > maxH) { maxH = sim.y; apexX = sim.x; }
        raw.push({ t: sim.t, x: sim.x, y: sim.y, v: Math.hypot(sim.vx, sim.vy) });
      }
      const points = [];
      for (let i = 0; i < sampleCount; i++) {
        const idx = Math.round((i / (sampleCount - 1)) * (raw.length - 1));
        points.push(raw[idx]);
      }
      const val = { T: sim.t, R: sim.x, H: maxH, apexX, Tvac, Rvac, Hvac, points };
      predCache = { key, val };
      return val;
    }

    function resetBall() {
      const rad = state.angle * Math.PI / 180;
      state.t = 0; state.x = 0; state.y = state.h0;
      state.vx = state.v0 * Math.cos(rad);
      state.vy = state.v0 * Math.sin(rad);
      state.trail = [{ t: 0, x: 0, y: state.h0, v: state.v0 }];
      state.landed = false; state.range = 0; state.maxH = state.h0; state.flightT = 0;
    }

    function stepPhysics(dt, pushTrail = true) {
      if (state.landed || dt <= 0) return;
      const clampedDt = Math.min(0.12, dt);
      const nSub = Math.max(1, Math.ceil(clampedDt / 0.012));
      const subDt = clampedDt / nSub;
      const k = state.drag ? 0.018 : 0;

      for (let i = 0; i < nSub; i++) {
        if (state.landed) break;
        const res = rk4StepObj(state, subDt, k, state.g);
        if (res.ny <= 0 && (state.y > 0 || (state.t > 0.001 && res.ny < state.y))) {
          const frac = state.y <= 0 ? 1 : Math.max(0, Math.min(1, state.y / Math.max(1e-7, state.y - res.ny)));
          state.x = state.x + (res.nx - state.x) * frac;
          state.y = 0;
          state.vx = state.vx + (res.nvx - state.vx) * frac;
          state.vy = state.vy + (res.nvy - state.vy) * frac;
          state.t += subDt * frac;
          state.landed = true;
          state.range = state.x;
          state.flightT = state.t;
          break;
        } else {
          state.x = res.nx; state.y = res.ny;
          state.vx = res.nvx; state.vy = res.nvy;
          state.t += subDt;
          if (state.y > state.maxH) state.maxH = state.y;
        }
      }
      if (pushTrail) {
        const last = state.trail[state.trail.length - 1];
        if (!last || state.landed || state.t - last.t >= 0.012) {
          state.trail.push({ t: state.t, x: state.x, y: state.y, v: Math.hypot(state.vx, state.vy) });
        }
      }
    }

    function getFraming(pred) {
      const R = Math.max(pred.R, state.range, state.x, 0);
      const H = Math.max(pred.H, state.maxH, state.y, state.h0, 0);
      const xSpan = Math.max(66, R * 1.12);
      const ySpan = Math.max(24, H * 1.24);
      const sc = Math.min(8.6 / xSpan, 3.85 / ySpan);
      const xLeft = -Math.min(4.2, Math.max(2.8, xSpan * sc * 0.5));
      return { sc, xLeft, floorY: -1.56, xSpan, ySpan };
    }

    function get2DTelemetryAnchor(pred, offsetY = 0) {
      const f = getFraming(pred);
      const w = main.w || 640, h = main.h || 420;
      const pad = { l: 48, r: 22, t: 22, b: 36 };
      const x = pad.l + (state.x / Math.max(1e-6, f.xSpan)) * (w - pad.l - pad.r);
      const y = pad.t + (1 - state.y / Math.max(1e-6, f.ySpan)) * (h - pad.t - pad.b);
      const side = x > w * 0.58 ? -1 : 1;
      return {
        nx: Math.max(0.08, Math.min(0.92, (x + side * 78) / w)),
        ny: Math.max(0.08, Math.min(0.92, (y + offsetY) / h)),
        side
      };
    }

    const to3D = (xm, ym, f) => [xm * f.sc + f.xLeft, ym * f.sc + f.floorY, 0];

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.56, size: 24, divisions: 36, accentHex: 0xA64B20, minorHex: 0x2F170B, opacity: 0.72 });

      // Launch pad & elevated platform mast (visible when h0 > 0)
      const launchPad = new THREE.Group();
      const padRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.016, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0xFF873D, emissive: 0xFF873D, emissiveIntensity: 0.65, roughness: 0.25 })
      );
      padRing.rotation.x = Math.PI / 2;
      const mastMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.026, 1, 10),
        new THREE.MeshStandardMaterial({ color: 0xA64B20, emissive: 0xFF873D, emissiveIntensity: 0.45, transparent: true, opacity: 0.78 })
      );
      mastMesh.position.y = 0.5;
      mastMesh.visible = false;
      launchPad.add(padRing, mastMesh);

      // Glowing target zone beacon resting directly on perspective grid
      const targetMesh = new THREE.Group();
      const targetRingMat = new THREE.MeshStandardMaterial({ color: 0x39FF88, emissive: 0x39FF88, emissiveIntensity: 0.85, roughness: 0.2 });
      const targetRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 12, 42), targetRingMat);
      targetRing.rotation.x = Math.PI / 2;
      const targetDisc = new THREE.Mesh(
        new THREE.CircleGeometry(0.32, 32),
        new THREE.MeshBasicMaterial({ color: 0x39FF88, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
      );
      targetDisc.rotation.x = Math.PI / 2;
      targetMesh.add(targetRing, targetDisc);
      targetMesh.userData.annotationId = 'target';

      // Small incandescent projectile sphere with soft Gaussian radial corona (zero hard shell edge)
      const ball = sk.createGlowOrb(THREE, {
        radius: 0.082,
        color: 0xFFF3DE,
        emissive: 0xFF8F38,
        emissiveIntensity: 1.9,
        roughness: 0.12,
        metalness: 0.06,
        softGlow: true,
        haloScale: 5.4,
        haloOpacity: 0.72,
        noOutlineHalo: true
      });
      ball.userData.annotationId = 'projectile';
      const ballLight = new THREE.PointLight(0xFF9138, 1.15, 3.4, 1.8);
      ball.add(ballLight);

      // Reliable dashed predicted trajectory guide using LineSegments (avoids ANGLE/WebGL LineDashedMaterial quirks)
      const predSegs = 48;
      const predGeo = new THREE.BufferGeometry();
      predGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(predSegs * 2 * 3), 3));
      const predLine = new THREE.LineSegments(
        predGeo,
        new THREE.LineBasicMaterial({ color: 0xFF934F, transparent: true, opacity: 0.65 })
      );
      predLine.frustumCulled = false;
      predLine.userData.noShadow = true;
      predLine.userData.annotationId = 'parabola';

      // Sleek luminous golden-orange active trajectory ribbon proportional to the compact orb
      const glowTrail = sk.createDynamicGlowTrail(THREE, 180, {
        colorStart: 0xD26020,
        colorEnd: 0xFFC272,
        width: 0.026,
        haloMult: 2.4,
        coreOpacity: 0.96,
        haloOpacity: 0.26
      });
      glowTrail.group.userData.annotationId = 'parabola';

      // Luminous resultant velocity & component arrows
      const velArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 1.15, 0x00E5FF, 0.24, 0.13);
      velArrow.userData.annotationId = 'velocity';
      velArrow.userData.noShadow = true;
      const vxArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 0.9, 0xFF873D, 0.18, 0.10);
      vxArrow.userData.noShadow = true;
      const vyArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 0.7, 0xFFB45E, 0.18, 0.10);
      vyArrow.userData.noShadow = true;

      scene.add(launchPad, targetMesh, ball, predLine, glowTrail.group, velArrow, vxArrow, vyArrow);
      return {
        launchPad, mastMesh, ball, targetMesh, targetRingMat, predLine, predGeo, predSegs,
        glowTrail, velArrow, vxArrow, vyArrow, THREE,
        scratch: {
          vDir: new THREE.Vector3(),
          vxDir: new THREE.Vector3(),
          vyDir: new THREE.Vector3(),
          velAnnPos: new THREE.Vector3(),
          paraAnnPos: new THREE.Vector3(),
          pts3D: []
        }
      };
    }, { yaw: 0.22, pitch: 0.20, radius: 9.2 }).then(res => {
      if (destroyed) { res?.dispose?.(); return; }
      if (res) {
        three = res;
        ctx.setBadge('3D Ballistics Lab');
        render();
      } else {
        ctx.setBadge('RK4 Trajectory Lab');
      }
    });

    function render2D(pred) {
      const { ctx: c, w, h } = main;
      const f = getFraming(pred);
      const g = sk.drawGrid(c, w, h, 0, f.xSpan, 0, f.ySpan);

      const tx = g.toX(60), ty = g.toY(0);
      c.save();
      c.fillStyle = 'rgba(57, 255, 136, 0.16)';
      c.fillRect(g.toX(58), ty - 8, g.toX(62) - g.toX(58), 8);
      c.strokeStyle = '#39FF88'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty - 22); c.stroke();
      c.fillStyle = '#39FF88'; c.font = '600 11px Inter'; c.textAlign = 'center';
      c.fillText('Target 60m', tx, ty - 26);

      if (state.h0 > 0.2) {
        const lx = g.toX(0), lTop = g.toY(state.h0);
        c.strokeStyle = 'rgba(255, 135, 61, 0.55)'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(lx, ty); c.lineTo(lx, lTop); c.stroke();
      }

      c.strokeStyle = 'rgba(255, 147, 79, 0.55)'; c.lineWidth = 1.6; c.setLineDash([6, 5]);
      c.beginPath();
      pred.points.forEach((pt, idx) => idx === 0 ? c.moveTo(g.toX(pt.x), g.toY(pt.y)) : c.lineTo(g.toX(pt.x), g.toY(pt.y)));
      c.stroke(); c.setLineDash([]);

      if (state.trail.length > 1) {
        c.strokeStyle = '#FF9A44'; c.lineWidth = 2.2; c.shadowColor = '#FF873D'; c.shadowBlur = 10;
        c.beginPath();
        state.trail.forEach((p, idx) => idx === 0 ? c.moveTo(g.toX(p.x), g.toY(p.y)) : c.lineTo(g.toX(p.x), g.toY(p.y)));
        c.stroke();
      }

      const bx = g.toX(state.x), by = g.toY(state.y);
      const arrowScale = Math.min(1.8, 36 / Math.max(12, state.v0));
      sk.drawArrow(c, bx, by, bx + state.vx * arrowScale, by - state.vy * arrowScale, '#00E5FF', 2);
      const glow = c.createRadialGradient(bx, by, 1, bx, by, 13);
      glow.addColorStop(0, 'rgba(255, 243, 222, 0.95)');
      glow.addColorStop(0.35, 'rgba(255, 160, 72, 0.45)');
      glow.addColorStop(1, 'rgba(255, 135, 61, 0)');
      c.fillStyle = glow;
      c.beginPath(); c.arc(bx, by, 13, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FFF2DA'; c.shadowColor = '#FF8F38'; c.shadowBlur = 14;
      c.beginPath(); c.arc(bx, by, 4.2, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    function render() {
      const pred = computePredicted();
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const f = getFraming(pred);
        const [bx, by, bz] = to3D(state.x, state.y, f);
        three.ball.position.set(bx, by, bz);

        three.launchPad.position.set(f.xLeft, f.floorY + 0.01, 0);
        const mastH = state.h0 * f.sc;
        three.mastMesh.visible = mastH > 0.03;
        if (three.mastMesh.visible) {
          three.mastMesh.scale.y = mastH;
          three.mastMesh.position.y = mastH * 0.5;
        }

        const [tx, ty, tz] = to3D(60, 0, f);
        three.targetMesh.position.set(tx, ty + 0.01, tz);
        const hitNow = state.landed && Math.abs(state.range - 60) <= 2.0 && state.h0 === 0 && Math.abs(state.g - 9.81) < 0.2;
        three.targetRingMat.emissiveIntensity = hitNow ? 1.55 : 0.85;

        const { vDir, vxDir, vyDir, velAnnPos, paraAnnPos, pts3D } = three.scratch;
        vDir.set(state.vx, state.vy, 0);
        const vLen = vDir.length();
        const vNormScale = 1.35 / Math.max(15, state.v0);
        three.velArrow.position.set(bx, by, bz);
        if (vLen > 0.2) {
          three.velArrow.visible = true;
          vDir.normalize();
          three.velArrow.setDirection(vDir);
          const arrowLen = Math.min(1.65, Math.max(0.28, vLen * vNormScale));
          three.velArrow.setLength(arrowLen, Math.min(0.22, arrowLen * 0.35), Math.min(0.11, arrowLen * 0.2));
        } else {
          three.velArrow.visible = false;
        }

        three.vxArrow.position.set(bx, by, bz);
        three.vxArrow.visible = Math.abs(state.vx) > 0.25;
        if (three.vxArrow.visible) {
          vxDir.set(Math.sign(state.vx), 0, 0);
          three.vxArrow.setDirection(vxDir);
          const axLen = Math.min(1.35, Math.max(0.22, Math.abs(state.vx) * vNormScale * 0.85));
          three.vxArrow.setLength(axLen, Math.min(0.16, axLen * 0.35), Math.min(0.09, axLen * 0.2));
        }

        three.vyArrow.position.set(bx, by, bz);
        three.vyArrow.visible = Math.abs(state.vy) > 0.3;
        if (three.vyArrow.visible) {
          vyDir.set(0, Math.sign(state.vy), 0);
          three.vyArrow.setDirection(vyDir);
          const ayLen = Math.min(1.35, Math.max(0.22, Math.abs(state.vy) * vNormScale * 0.85));
          three.vyArrow.setLength(ayLen, Math.min(0.16, ayLen * 0.35), Math.min(0.09, ayLen * 0.2));
        }

        // Dashed predicted curve via LineSegments (predSegs dashes along pred.points)
        const pArr = three.predGeo.attributes.position.array;
        const pts = pred.points;
        const nPts = pts.length;
        for (let i = 0; i < three.predSegs; i++) {
          const iA = Math.min(nPts - 1, Math.floor((i / three.predSegs) * (nPts - 1)));
          const iB = Math.min(nPts - 1, Math.floor(((i + 0.6) / three.predSegs) * (nPts - 1)));
          const a = pts[iA], b = pts[iB];
          const [ax3, ay3, az3] = to3D(a.x, a.y, f);
          const [bx3, by3, bz3] = to3D(b.x, b.y, f);
          const o = i * 6;
          pArr[o] = ax3; pArr[o + 1] = ay3; pArr[o + 2] = az3;
          pArr[o + 3] = bx3; pArr[o + 4] = by3; pArr[o + 5] = bz3;
        }
        three.predGeo.attributes.position.needsUpdate = true;

        // Dynamic glowing active orange trajectory ribbon
        pts3D.length = state.trail.length;
        for (let i = 0; i < state.trail.length; i++) {
          const p = state.trail[i];
          const [px, py, pz] = to3D(p.x, p.y, f);
          if (pts3D[i]) { pts3D[i].x = px; pts3D[i].y = py; pts3D[i].z = pz; }
          else pts3D[i] = { x: px, y: py, z: pz };
        }
        three.glowTrail.update(pts3D);

        three.registerAnnotationTarget('projectile', three.ball);
        three.registerAnnotationTarget('target', three.targetMesh);
        velAnnPos.set(bx + Math.max(0.25, state.vx * vNormScale * 0.5), by + state.vy * vNormScale * 0.5, 0);
        three.registerAnnotationTarget('velocity', velAnnPos);
        const [pax, pay] = to3D(pred.apexX, pred.H, f);
        paraAnnPos.set(pax, pay, 0);
        three.registerAnnotationTarget('parabola', paraAnnPos);

        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        render2D(pred);
      }

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'y (m)', color: '#FF873D', points: state.trail.map(p => ({ x: p.t, y: p.y })) },
        { label: 'v (m/s)', color: '#00E5FF', points: state.trail.map(p => ({ x: p.t, y: p.v })) }
      ], { xMin: 0, xMax: Math.max(2, pred.T * 1.06), title: 'Elevation y(t) & Speed |v(t)|' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'v0', label: 'Initial Speed v₀', min: 10, max: 45, step: 0.5, unit: 'm/s', default: 26 },
      { type: 'range', key: 'angle', label: 'Launch Angle θ', min: 10, max: 85, step: 1, unit: '°', default: 42 },
      { type: 'range', key: 'h0', label: 'Launch Height h₀', min: 0, max: 25, step: 1, unit: 'm', default: 0 },
      { type: 'range', key: 'g', label: 'Gravity g', min: 1.6, max: 20, step: 0.1, unit: 'm/s²', default: 9.81 },
      { type: 'toggle', key: 'drag', label: 'Quadratic Air Drag', default: false }
    ], state, () => { resetBall(); render(); });

    resetBall();
    ctx.setBadge('3D / RK4 Trajectory Lab');
    return {
      tick(dt) { stepPhysics(dt * 1.3); render(); },
      step(dt) { stepPhysics(dt); render(); },
      seek(frac) {
        const pred = computePredicted();
        const f = Math.max(0, Math.min(1, Number(frac) || 0));
        resetBall();
        const targetT = f * pred.T;
        if (targetT > 0) {
          const steps = Math.max(1, Math.min(180, Math.ceil(targetT / 0.03)));
          const dt = targetT / steps;
          for (let i = 0; i < steps; i++) stepPhysics(dt, true);
        }
        if (f >= 0.999 && !state.landed && state.y > 0) {
          stepPhysics(0.05, true);
        }
        render();
      },
      render,
      reset() { resetBall(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const pred = computePredicted();
        const f = getFraming(pred);
        const curRange = state.landed ? state.range : pred.R;
        const peakH = state.t > 0 && state.landed ? state.maxH : Math.max(state.maxH, pred.H);
        const hitTarget = state.landed && Math.abs(state.range - 60) <= 2.0 && state.h0 === 0 && Math.abs(state.g - 9.81) < 0.2;
        const [bx, by] = to3D(state.x, state.y, f);
        const [ax, ay] = to3D(pred.apexX, peakH, f);
        const [rx] = to3D(curRange, 0, f);
        const sideSign = state.vx >= 0 ? 1 : -1;
        const pos2D = get2DTelemetryAnchor(pred, -26);
        const vel2D = get2DTelemetryAnchor(pred, 0);
        return {
          inputs: { v0: state.v0, angle: state.angle, h0: state.h0, g: state.g, drag: state.drag },
          finished: state.landed,
          timeline: {
            progress: pred.T > 0 ? Math.min(1, state.t / pred.T) : 0,
            label: `t = ${state.t.toFixed(2)} / ${pred.T.toFixed(2)} s`
          },
          metrics: [
            { label: 'Position (x, y)', value: `${state.x.toFixed(1)}, ${state.y.toFixed(1)} m` },
            { label: 'Velocity (vx, vy)', value: `${state.vx.toFixed(1)}, ${state.vy.toFixed(1)} m/s` },
            { label: 'Peak Height', value: `${peakH.toFixed(2)} m` },
            { label: 'Range / Impact', value: `${curRange.toFixed(2)} m` }
          ],
          hudMetrics: [
            {
              id: 'position', label: 'Position · time',
              value: `${state.x.toFixed(1)} / ${state.y.toFixed(1)} m · ${state.t.toFixed(2)} s`,
              color: '#FFB45E', following: true,
              anchor3d: [bx + sideSign * 0.84, by + 0.35, 0], nx: pos2D.nx, ny: pos2D.ny
            },
            {
              id: 'vx', label: 'vx',
              value: `${state.vx.toFixed(1)} m/s`,
              color: '#00E5FF', following: true,
              anchor3d: [bx + sideSign * 0.84, by + 0.28, 0], nx: vel2D.nx, ny: Math.max(0.08, vel2D.ny - 0.045)
            },
            {
              id: 'vy', label: 'vy',
              value: `${state.vy.toFixed(1)} m/s`,
              color: '#B45CFF', following: true,
              anchor3d: [bx + sideSign * 0.84, by, 0], nx: vel2D.nx, ny: vel2D.ny
            },
            {
              id: 'vz', label: 'vz',
              value: '0.0 m/s',
              color: '#3685FF', following: true,
              anchor3d: [bx + sideSign * 0.84, by - 0.28, 0], nx: vel2D.nx, ny: Math.min(0.92, vel2D.ny + 0.045)
            },
            { id: 't', label: 't', value: `${state.t.toFixed(2)} s`, color: '#FF873D', visible: false },
            { id: 'maxh', label: 'Max H', value: `${peakH.toFixed(1)} m`, color: '#B45CFF', anchor3d: [ax, ay + 0.34, 0] },
            { id: 'range', label: 'Range', value: `${curRange.toFixed(1)} m`, color: '#39FF88', anchor3d: [rx, -1.26, 0] }
          ],
          challengePassed: hitTarget
        };
      },
      destroy() { destroyed = true; if (three) three.dispose(); }
    };
  };

  // PHY-02: Newton's Laws of Motion
  root.NOVA_SIMS['phy-02-newton'] = (ctx) => {
    const sk = K();
    const state = { mass: 12, force: 55, mu: 0.21, g: 9.81, x: 0, v: 0, a: 0, fk: 0, t: 0, hist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 170);

    function reset() { state.x = 0; state.v = 0; state.t = 0; state.hist = [{ t: 0, v: 0, a: 0 }]; computeStep(0); }
    function computeStep(dt) {
      const N = state.mass * state.g;
      const maxStatic = (state.mu + 0.05) * N;
      const kineticF = state.mu * N;
      if (Math.abs(state.v) < 0.02 && Math.abs(state.force) <= maxStatic) {
        state.fk = -state.force;
        state.a = 0;
        state.v = 0;
      } else {
        const dir = Math.abs(state.v) > 0.02 ? Math.sign(state.v) : Math.sign(state.force);
        state.fk = -dir * kineticF;
        state.a = (state.force + state.fk) / state.mass;
      }
      if (dt > 0) {
        state.v += state.a * dt;
        state.x = (state.x + state.v * dt) % 40;
        if (state.x < 0) state.x += 40;
        state.t += dt;
        state.hist.push({ t: state.t, v: state.v, a: state.a });
        if (state.hist.length > 180) state.hist.shift();
      }
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const floorY = h * 0.68;
      c.fillStyle = '#e6e0d2'; c.fillRect(0, floorY, w, h - floorY);
      c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, floorY); c.lineTo(w, floorY); c.stroke();

      // Floor ticks
      for (let m = 0; m <= 40; m += 4) {
        const px = (m / 40) * w;
        c.fillStyle = '#86827a'; c.font = '11px Inter';
        c.fillText(`${m}m`, px + 4, floorY + 18);
        c.beginPath(); c.moveTo(px, floorY); c.lineTo(px, floorY + 6); c.stroke();
      }

      const bx = 60 + ((state.x / 40) * (w - 140));
      const size = 46 + state.mass * 1.4;
      const by = floorY - size;
      c.fillStyle = '#f26b1d'; c.fillRect(bx - size / 2, by, size, size);
      c.strokeStyle = '#141414'; c.strokeRect(bx - size / 2, by, size, size);
      c.fillStyle = '#fff'; c.font = '600 13px Inter'; c.textAlign = 'center';
      c.fillText(`${state.mass} kg`, bx, by + size / 2 + 5);

      const cy = by + size / 2;
      // Applied Force arrow
      sk.drawArrow(c, bx, cy, bx + state.force * 1.4, cy, '#1d4fd6', 3);
      c.fillStyle = '#1d4fd6'; c.fillText(`F=${state.force}N`, bx + state.force * 0.7, cy - 12);
      // Friction arrow
      if (Math.abs(state.fk) > 0.5) {
        sk.drawArrow(c, bx, floorY - 8, bx + state.fk * 1.4, floorY - 8, '#c23612', 2.5);
        c.fillStyle = '#c23612'; c.fillText(`f=${state.fk.toFixed(1)}N`, bx + state.fk * 0.7, floorY - 18);
      }
      // Normal & Gravity
      sk.drawArrow(c, bx, cy, bx, cy - Math.min(90, state.mass * 4), '#1b6e42', 2);
      sk.drawArrow(c, bx, cy, bx, cy + Math.min(90, state.mass * 4), '#141414', 2);

      const tMax = Math.max(6, state.t);
      const tMin = Math.max(0, tMax - 12);
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'v (m/s)', color: '#1d4fd6', points: state.hist },
        { label: 'a (m/s²)', color: '#f26b1d', points: state.hist.map(p => ({ x: p.t, y: p.a })) }
      ], { xMin: tMin, xMax: tMax, title: 'Velocity v(t) & Acceleration a(t)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'mass', label: 'Crate Mass m', min: 2, max: 30, step: 1, unit: 'kg', default: 12 },
      { type: 'range', key: 'force', label: 'Applied Force F_app', min: -120, max: 120, step: 1, unit: 'N', default: 55 },
      { type: 'range', key: 'mu', label: 'Kinetic Friction μ_k', min: 0, max: 0.6, step: 0.01, unit: '', default: 0.21 }
    ], state, () => { computeStep(0); render(); });

    reset();
    ctx.setBadge('Free-Body Dynamics');
    return {
      tick(dt) { computeStep(dt); render(); },
      step(dt) { computeStep(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const fnet = state.force + state.fk;
        const ok = Math.abs(state.mass - 12) < 0.5 && Math.abs(state.a - 2.5) <= 0.15;
        return {
          inputs: { mass: state.mass, force: state.force, mu: state.mu },
          metrics: [
            { label: 'Net Force', value: `${fnet.toFixed(1)} N` },
            { label: 'Acceleration a', value: `${state.a.toFixed(2)} m/s²` },
            { label: 'Velocity v', value: `${state.v.toFixed(2)} m/s` },
            { label: 'Normal Force N', value: `${(state.mass * state.g).toFixed(1)} N` }
          ],
          challengePassed: ok
        };
      },
      destroy() {}
    };
  };

  // PHY-03: Inclined Plane and Friction
  root.NOVA_SIMS['phy-03-incline'] = (ctx) => {
    const sk = K();
    const state = { theta: 28, mass: 6, muS: 0.50, muK: 0.35, s: 0.8, v: 0, a: 0, sliding: false };
    const main = sk.setupCanvas(ctx.stageWrap);

    function reset() { state.s = 0.8; state.v = 0; step(0); }
    function step(dt) {
      const g = 9.81, rad = state.theta * Math.PI / 180;
      const fPar = state.mass * g * Math.sin(rad);
      const N = state.mass * g * Math.cos(rad);
      const slipCrit = Math.atan(state.muS) * 180 / Math.PI;
      if (state.theta <= slipCrit && state.v <= 0.01) {
        state.sliding = false; state.a = 0; state.v = 0;
      } else {
        state.sliding = true;
        state.a = Math.max(0, (fPar - state.muK * N) / state.mass);
        if (dt > 0) {
          state.v += state.a * dt;
          state.s += state.v * dt;
          if (state.s > 8.5) { state.s = 0.8; state.v = 0; }
        }
      }
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const rad = state.theta * Math.PI / 180;
      const bx0 = 80, by0 = h - 60;
      const rampLen = Math.min(w - 180, (h - 140) / Math.max(0.25, Math.sin(rad)));
      const tx = bx0 + rampLen * Math.cos(rad), ty = by0 - rampLen * Math.sin(rad);

      c.fillStyle = '#e6e0d2'; c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(bx0, by0); c.lineTo(tx, by0); c.lineTo(tx, ty); c.closePath();
      c.fill(); c.stroke();

      // Block position along ramp (top-right down toward bx0,by0)
      const distPx = ((state.s) / 9.0) * (rampLen - 60);
      const cx = tx - Math.cos(rad) * (40 + distPx) - Math.sin(rad) * 22;
      const cy = ty + Math.sin(rad) * (40 + distPx) - Math.cos(rad) * 22;
      c.save();
      c.translate(cx, cy);
      c.rotate(-rad);
      c.fillStyle = '#1d4fd6';
      c.fillRect(-24, -18, 48, 36);
      c.strokeStyle = '#141414'; c.strokeRect(-24, -18, 48, 36);
      c.restore();

      // Vectors: Gravity straight down, Normal perp out, Parallel downhill
      sk.drawArrow(c, cx, cy, cx, cy + 68, '#141414', 2.2);
      sk.drawArrow(c, cx, cy, cx - 55 * Math.sin(rad), cy - 55 * Math.cos(rad), '#1b6e42', 2.2);
      sk.drawArrow(c, cx, cy, cx - 50 * Math.cos(rad), cy + 50 * Math.sin(rad), '#f26b1d', 2.2);

      c.fillStyle = '#141414'; c.font = '600 13px Inter';
      c.fillText(`Angle θ = ${state.theta}°  |  Critical Repose = ${(Math.atan(state.muS) * 180 / Math.PI).toFixed(1)}°`, 24, 30);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'theta', label: 'Ramp Angle θ', min: 5, max: 65, step: 0.5, unit: '°', default: 28 },
      { type: 'range', key: 'muS', label: 'Static Friction μ_s', min: 0.1, max: 1.0, step: 0.02, unit: '', default: 0.50 },
      { type: 'range', key: 'muK', label: 'Kinetic Friction μ_k', min: 0.05, max: 0.8, step: 0.02, unit: '', default: 0.35 },
      { type: 'range', key: 'mass', label: 'Block Mass m', min: 1, max: 20, step: 1, unit: 'kg', default: 6 }
    ], state, () => { step(0); render(); });

    reset();
    ctx.setBadge('Inclined Plane Statics');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const g = 9.81, rad = state.theta * Math.PI / 180;
        const crit = Math.atan(state.muS) * 180 / Math.PI;
        const ok = Math.abs(state.muS - 0.5) < 0.03 && state.sliding && state.theta >= 26.6 && state.theta <= 28.5;
        return {
          inputs: { theta: state.theta, muS: state.muS, muK: state.muK, mass: state.mass },
          metrics: [
            { label: 'State', value: state.sliding ? 'Sliding ↓' : 'Static Hold' },
            { label: 'Slip Angle θ_c', value: `${crit.toFixed(1)}°` },
            { label: 'Normal Force N', value: `${(state.mass * g * Math.cos(rad)).toFixed(1)} N` },
            { label: 'Downhill Accel', value: `${state.a.toFixed(2)} m/s²` }
          ],
          challengePassed: ok
        };
      },
      destroy() {}
    };
  };

  // PHY-04: Simple Pendulum (Interactive 3D Swinging Pendulum Rig + Phase Portrait + 2D Fallback)
  root.NOVA_SIMS['phy-04-pendulum'] = (ctx) => {
    const sk = K();
    const state = { L: 1.2, g: 9.81, theta0: 18, mass: 2, damp: 0.02, theta: 0.31, omega: 0, t: 0, phasePts: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 170);
    let three = null;

    function reset() {
      state.theta = state.theta0 * Math.PI / 180;
      state.omega = 0; state.t = 0;
      state.phasePts = [{ x: state.theta0, y: 0 }];
    }

    function step(dt) {
      const sub = dt / 4;
      for (let i = 0; i < 4; i++) {
        const accel = -(state.g / state.L) * Math.sin(state.theta) - state.damp * state.omega;
        state.omega += accel * sub;
        state.theta += state.omega * sub;
      }
      state.t += dt;
      state.phasePts.push({ x: state.theta * 180 / Math.PI, y: state.omega });
      if (state.phasePts.length > 260) state.phasePts.shift();
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -2.05, size: 20, divisions: 28, accentHex: 0xA64B20, minorHex: 0x2F170B, opacity: 0.65 });
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.16), new THREE.MeshStandardMaterial({ color: 0xB45CFF, emissive: 0x45127a, emissiveIntensity: 0.45 }));
      bar.position.set(0, 2.5, 0);
      bar.userData.annotationId = 'pivot';
      const pivotGroup = new THREE.Group();
      pivotGroup.position.set(0, 2.45, 0);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 12), new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x006b82, emissiveIntensity: 0.5 }));
      rod.position.y = -0.5;
      rod.userData.annotationId = 'rod';
      const bob = sk.createGlowOrb(THREE, { radius: 0.22, color: 0xA7FFD0, emissive: 0x39FF88, emissiveIntensity: 0.9, haloScale: 2.0, haloOpacity: 0.24 });
      bob.userData.annotationId = 'bob';
      const arcTrail = sk.createDynamicGlowTrail(THREE, 60, { colorStart: 0x00E5FF, colorEnd: 0xFFB45E, width: 0.025, haloMult: 2.8, coreOpacity: 0.8, haloOpacity: 0.25 });
      pivotGroup.add(rod, bob);
      scene.add(bar, pivotGroup, arcTrail.group);
      return { bar, pivotGroup, rod, bob, arcTrail, THREE };
    }, { yaw: 0.24, pitch: 0.14, radius: 7.8 }).then(res => {
      if (res) { three = res; ctx.setBadge('3D Pendulum Rig'); }
      else ctx.setBadge('Nonlinear Pendulum');
    });

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const lenVis = 1.6 + state.L * 1.15;
        three.rod.scale.set(1, lenVis, 1);
        three.rod.position.y = -lenVis * 0.5;
        const bobScale = 0.78 + state.mass * 0.055;
        three.bob.scale.set(bobScale, bobScale, bobScale);
        three.bob.position.y = -lenVis;
        three.pivotGroup.rotation.z = state.theta;
        const maxRad = state.theta0 * Math.PI / 180;
        const arcPts = [];
        for (let i = 0; i < 42; i++) {
          const a = -maxRad + (i / 41) * (maxRad * 2);
          arcPts.push({ x: Math.sin(a) * lenVis, y: 2.45 - Math.cos(a) * lenVis, z: 0 });
        }
        three.arcTrail.update(arcPts);
        three.registerAnnotationTarget('pivot', three.bar);
        three.registerAnnotationTarget('rod', new three.THREE.Vector3(Math.sin(state.theta) * lenVis * 0.5, 2.45 - Math.cos(state.theta) * lenVis * 0.5, 0));
        three.registerAnnotationTarget('bob', three.bob);
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        const { ctx: c, w, h } = main;
        c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
        const px = w * 0.5, py = 46;
        const rodPx = Math.min(h - 90, 90 + state.L * 95);
        const bx = px + rodPx * Math.sin(state.theta);
        const by = py + rodPx * Math.cos(state.theta);

        c.strokeStyle = 'rgba(20,20,20,0.18)'; c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + rodPx + 20); c.stroke();
        c.setLineDash([]);

        c.strokeStyle = '#1d4fd6'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(px, py); c.lineTo(bx, by); c.stroke();
        c.fillStyle = '#141414'; c.beginPath(); c.arc(px, py, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1b6e42'; c.beginPath(); c.arc(bx, by, 12 + state.mass * 1.8, 0, Math.PI * 2); c.fill();
      }

      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Phase (θ°, ω)', color: '#1b6e42', points: state.phasePts }
      ], { xMin: -Math.max(25, state.theta0 * 1.2), xMax: Math.max(25, state.theta0 * 1.2), title: 'Phase Portrait: Angle θ vs Angular Velocity ω' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'L', label: 'Length L', min: 0.3, max: 3.0, step: 0.01, unit: 'm', default: 1.2 },
      { type: 'range', key: 'g', label: 'Gravity g', min: 1.6, max: 20, step: 0.01, unit: 'm/s²', default: 9.81 },
      { type: 'range', key: 'theta0', label: 'Release Angle θ₀', min: 5, max: 75, step: 1, unit: '°', default: 18 },
      { type: 'range', key: 'mass', label: 'Bob Mass m', min: 0.5, max: 10, step: 0.5, unit: 'kg', default: 2 },
      { type: 'range', key: 'damp', label: 'Damping', min: 0, max: 0.5, step: 0.01, unit: '', default: 0.02 }
    ], state, () => reset());

    reset();
    ctx.setBadge('3D Pendulum Rig');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const T0 = 2 * Math.PI * Math.sqrt(state.L / state.g);
        const rad0 = state.theta0 * Math.PI / 180;
        const T = T0 * (1 + (rad0 * rad0) / 16);
        const ok = Math.abs(state.g - 9.81) < 0.2 && Math.abs(T - 2.0) <= 0.03;
        return {
          inputs: { L: state.L, g: state.g, theta0: state.theta0, mass: state.mass },
          metrics: [
            { label: 'Period T', value: `${T.toFixed(3)} s` },
            { label: 'Frequency f', value: `${(1 / T).toFixed(3)} Hz` },
            { label: 'Angle θ', value: `${(state.theta * 180 / Math.PI).toFixed(1)}°` },
            { label: 'Omega ω', value: `${state.omega.toFixed(2)} rad/s` }
          ],
          challengePassed: ok
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // PHY-05: Simple Harmonic Motion
  root.NOVA_SIMS['phy-05-shm'] = (ctx) => {
    const sk = K();
    const state = { k: 50, mass: 2.5, c: 0.3, A: 0.8, x: 0.8, v: 0, t: 0, hist: [] };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 170);

    function reset() { state.x = state.A; state.v = 0; state.t = 0; state.hist = [{ t: 0, x: state.A, v: 0 }]; }
    function step(dt) {
      const sub = dt / 4;
      for (let i = 0; i < 4; i++) {
        const a = -(state.k / state.mass) * state.x - (state.c / state.mass) * state.v;
        state.v += a * sub;
        state.x += state.v * sub;
      }
      state.t += dt;
      state.hist.push({ t: state.t, x: state.x, v: state.v });
      if (state.hist.length > 220) state.hist.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const eqX = w * 0.52, cy = h * 0.52, wallX = 48, scale = 140;
      const bx = eqX + state.x * scale;

      // Wall & equilibrium line
      c.fillStyle = '#141414'; c.fillRect(wallX - 10, cy - 55, 10, 110);
      c.strokeStyle = 'rgba(20,20,20,0.22)'; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(eqX, cy - 70); c.lineTo(eqX, cy + 70); c.stroke();
      c.setLineDash([]);

      // Spring zig-zag
      c.strokeStyle = '#141414'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(wallX, cy);
      const coils = 14, sxLen = (bx - 26 - wallX);
      for (let i = 1; i < coils; i++) {
        c.lineTo(wallX + (sxLen * i) / coils, cy + (i % 2 === 0 ? -15 : 15));
      }
      c.lineTo(bx - 26, cy); c.stroke();

      // Mass block
      c.fillStyle = '#c9b8ee'; c.fillRect(bx - 26, cy - 26, 52, 52);
      c.strokeStyle = '#141414'; c.strokeRect(bx - 26, cy - 26, 52, 52);
      c.fillStyle = '#141414'; c.font = '600 12px Inter'; c.textAlign = 'center';
      c.fillText(`${state.mass}kg`, bx, cy + 4);

      const tMax = Math.max(5, state.t), tMin = Math.max(0, tMax - 10);
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'x (m)', color: '#1d4fd6', points: state.hist.map(p => ({ x: p.t, y: p.x })) },
        { label: 'v (m/s)', color: '#f26b1d', points: state.hist.map(p => ({ x: p.t, y: p.v * 0.25 })) }
      ], { xMin: tMin, xMax: tMax, title: 'Position x(t) & Scaled Velocity' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'k', label: 'Spring Stiffness k', min: 10, max: 160, step: 0.5, unit: 'N/m', default: 50 },
      { type: 'range', key: 'mass', label: 'Mass m', min: 0.5, max: 8, step: 0.1, unit: 'kg', default: 2.5 },
      { type: 'range', key: 'c', label: 'Damping c', min: 0, max: 35, step: 0.2, unit: 'N·s/m', default: 0.3 },
      { type: 'range', key: 'A', label: 'Initial Amplitude A', min: 0.2, max: 1.2, step: 0.05, unit: 'm', default: 0.8 }
    ], state, (k) => { if (k === 'A') reset(); render(); });

    reset();
    ctx.setBadge('Mass-Spring Oscillator');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const f = Math.sqrt(state.k / state.mass) / (2 * Math.PI);
        const zeta = state.c / (2 * Math.sqrt(state.k * state.mass));
        const E = 0.5 * state.k * state.x * state.x + 0.5 * state.mass * state.v * state.v;
        const ok = Math.abs(state.mass - 2.5) < 0.15 && Math.abs(f - 1.0) <= 0.04;
        return {
          inputs: { k: state.k, mass: state.mass, c: state.c, A: state.A },
          metrics: [
            { label: 'Natural Freq f₀', value: `${f.toFixed(3)} Hz` },
            { label: 'Damping Ratio ζ', value: `${zeta.toFixed(2)} ${zeta < 1 ? '(Under)' : '(Crit/Over)'}` },
            { label: 'Displacement x', value: `${state.x.toFixed(2)} m` },
            { label: 'Total Energy E', value: `${E.toFixed(2)} J` }
          ],
          challengePassed: ok
        };
      },
      destroy() {}
    };
  };

  // PHY-06: Elastic & Inelastic Collisions
  root.NOVA_SIMS['phy-06-collisions'] = (ctx) => {
    const sk = K();
    const state = { m1: 3, v1i: 4, m2: 3, v2i: 0, e: 1.0, x1: -2.8, x2: 0.6, v1: 4, v2: 0, collided: false };
    const main = sk.setupCanvas(ctx.stageWrap);

    function reset() { state.x1 = -2.8; state.x2 = 0.6; state.v1 = state.v1i; state.v2 = state.v2i; state.collided = false; }
    function step(dt) {
      state.x1 += state.v1 * dt;
      state.x2 += state.v2 * dt;
      if (state.x1 + 0.45 >= state.x2 - 0.45 && !state.collided) {
        const overlap = (state.x1 + 0.45) - (state.x2 - 0.45);
        state.x1 -= overlap * 0.5; state.x2 += overlap * 0.5;
        const u1 = state.v1, u2 = state.v2, m1 = state.m1, m2 = state.m2, e = state.e;
        state.v1 = (m1 * u1 + m2 * u2 + m2 * e * (u2 - u1)) / (m1 + m2);
        state.v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2);
        state.collided = true;
      }
      if (state.x1 < -5.5 || state.x2 > 5.5) reset();
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const trackY = h * 0.56, scale = (w - 80) / 11;
      const toPx = x => w * 0.5 + x * scale;

      c.strokeStyle = '#141414'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(28, trackY); c.lineTo(w - 28, trackY); c.stroke();

      const drawCart = (x, m, v, col) => {
        const px = toPx(x), sz = 36 + m * 2.5;
        c.fillStyle = col; c.fillRect(px - sz / 2, trackY - sz, sz, sz);
        c.strokeStyle = '#141414'; c.strokeRect(px - sz / 2, trackY - sz, sz, sz);
        c.fillStyle = '#fff'; c.font = '600 12px Inter'; c.textAlign = 'center';
        c.fillText(`${m}kg`, px, trackY - sz / 2 + 4);
        sk.drawArrow(c, px, trackY - sz - 14, px + v * 14, trackY - sz - 14, col, 2.5);
        c.fillStyle = '#141414'; c.fillText(`${v.toFixed(2)} m/s`, px, trackY - sz - 24);
      };
      drawCart(state.x1, state.m1, state.v1, '#f0491f');
      drawCart(state.x2, state.m2, state.v2, '#1d4fd6');
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'm1', label: 'Cart 1 Mass m₁', min: 1, max: 12, step: 0.5, unit: 'kg', default: 3 },
      { type: 'range', key: 'v1i', label: 'Cart 1 Speed v₁', min: 0.5, max: 7, step: 0.2, unit: 'm/s', default: 4 },
      { type: 'range', key: 'm2', label: 'Cart 2 Mass m₂', min: 1, max: 12, step: 0.5, unit: 'kg', default: 3 },
      { type: 'range', key: 'v2i', label: 'Cart 2 Speed v₂', min: -5, max: 3, step: 0.2, unit: 'm/s', default: 0 },
      { type: 'range', key: 'e', label: 'Restitution e', min: 0, max: 1, step: 0.05, unit: '', default: 1.0 }
    ], state, () => reset());

    reset();
    ctx.setBadge('1D Momentum Collisions');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const P = state.m1 * state.v1 + state.m2 * state.v2;
        const KE = 0.5 * state.m1 * state.v1 * state.v1 + 0.5 * state.m2 * state.v2 * state.v2;
        const KE0 = 0.5 * state.m1 * state.v1i * state.v1i + 0.5 * state.m2 * state.v2i * state.v2i;
        const ok = state.collided && state.v2i === 0 && state.e > 0.95 && Math.abs(state.v1) < 0.08;
        return {
          inputs: { m1: state.m1, v1i: state.v1i, m2: state.m2, v2i: state.v2i, e: state.e },
          metrics: [
            { label: 'Total Momentum P', value: `${P.toFixed(2)} kg·m/s` },
            { label: 'Total Kinetic E', value: `${KE.toFixed(1)} J (${KE0 ? Math.round((KE / KE0) * 100) : 100}%)` },
            { label: 'Post v₁ / v₂', value: `${state.v1.toFixed(2)} / ${state.v2.toFixed(2)}` },
            { label: 'Impact Status', value: state.collided ? 'Collided' : 'Approaching' }
          ],
          challengePassed: ok
        };
      },
      destroy() {}
    };
  };

  // PHY-07: Circular Motion (Interactive 3D Centripetal Orbit Rig + 2D Fallback)
  root.NOVA_SIMS['phy-07-circular'] = (ctx) => {
    const sk = K();
    const state = { r: 10, v: 9.9, m: 2, mu: 0.9, angle: 0, released: false, rx: 0, ry: 0, rvx: 0, rvy: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function reset() { state.angle = 0; state.released = false; state.rx = state.r; state.ry = 0; state.rvx = 0; state.rvy = state.v; }
    function step(dt) {
      if (!state.released) {
        const omega = state.v / state.r;
        state.angle += omega * dt * 1.6;
        state.rx = state.r * Math.cos(state.angle);
        state.ry = state.r * Math.sin(state.angle);
        state.rvx = -state.v * Math.sin(state.angle);
        state.rvy = state.v * Math.cos(state.angle);
      } else {
        state.rx += state.rvx * dt;
        state.ry += state.rvy * dt;
        if (Math.hypot(state.rx, state.ry) > 22) reset();
      }
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.45, size: 22, divisions: 30, accentHex: 0xA64B20, minorHex: 0x2F170B, opacity: 0.62 });
      const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.45, 16), new THREE.MeshStandardMaterial({ color: 0xB45CFF, emissive: 0x45127a, emissiveIntensity: 0.55 }));
      axis.userData.annotationId = 'center';
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.015, 10, 72), new THREE.MeshBasicMaterial({ color: 0xB45CFF, transparent: true, opacity: 0.65 }));
      ring.rotation.x = Math.PI / 2;
      const mass = sk.createGlowOrb(THREE, { radius: 0.2, color: 0xA8F5FF, emissive: 0x00E5FF, emissiveIntensity: 0.9, haloScale: 2.1, haloOpacity: 0.25 });
      mass.userData.annotationId = 'mass';
      const tether = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 10), new THREE.MeshStandardMaterial({ color: 0xE2E8F0, emissive: 0x3685FF, emissiveIntensity: 0.45 }));
      const fcArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(), 1.35, 0xFF4E42, 0.24, 0.13);
      fcArrow.userData.annotationId = 'centripetal';
      const vArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 1.35, 0x00E5FF, 0.24, 0.13);
      vArrow.userData.annotationId = 'tangent';
      scene.add(axis, ring, mass, tether, fcArrow, vArrow);
      return { axis, ring, mass, tether, fcArrow, vArrow, THREE };
    }, { yaw: 0.4, pitch: 0.72, radius: 9.2 }).then(res => {
      if (res) { three = res; ctx.setBadge('3D Circular Motion Rig'); }
      else ctx.setBadge('Centripetal Vectors');
    });

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const sc = 0.25;
        const px = state.rx * sc, pz = -state.ry * sc;
        three.ring.scale.set(state.r * sc, state.r * sc, 1);
        three.mass.position.set(px, 0, pz);
        three.tether.visible = !state.released;
        three.fcArrow.visible = !state.released;
        if (!state.released) {
          const p = new three.THREE.Vector3(px, 0, pz);
          const len = Math.max(0.05, p.length());
          three.tether.scale.set(1, len, 1);
          three.tether.position.copy(p.clone().multiplyScalar(0.5));
          three.tether.quaternion.setFromUnitVectors(new three.THREE.Vector3(0, 1, 0), p.clone().normalize());
          three.fcArrow.position.set(px, 0, pz);
          three.fcArrow.setDirection(new three.THREE.Vector3(-px, 0, -pz).normalize());
        }
        const vd = new three.THREE.Vector3(state.rvx, 0, -state.rvy);
        three.vArrow.position.set(px, 0, pz);
        if (vd.length() > 0.05) three.vArrow.setDirection(vd.normalize());
        three.registerAnnotationTarget('center', three.axis);
        three.registerAnnotationTarget('mass', three.mass);
        three.registerAnnotationTarget('centripetal', three.fcArrow);
        three.registerAnnotationTarget('tangent', three.vArrow);
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
        return;
      }

      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.5, pxPerM = Math.min(w, h) * 0.36 / 16;
      c.strokeStyle = 'rgba(20,20,20,0.18)'; c.setLineDash([5, 4]);
      c.beginPath(); c.arc(cx, cy, state.r * pxPerM, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);

      const bx = cx + state.rx * pxPerM, by = cy - state.ry * pxPerM;
      if (!state.released) {
        c.strokeStyle = '#141414'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(cx, cy); c.lineTo(bx, by); c.stroke();
        const dx = cx - bx, dy = cy - by, d = Math.hypot(dx, dy) || 1;
        sk.drawArrow(c, bx, by, bx + (dx / d) * 48, by + (dy / d) * 48, '#b42318', 2.5);
      }
      sk.drawArrow(c, bx, by, bx + state.rvx * 4.5, by - state.rvy * 4.5, '#f26b1d', 2.5);

      c.fillStyle = '#141414'; c.beginPath(); c.arc(cx, cy, 5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1d4fd6'; c.beginPath(); c.arc(bx, by, 10, 0, Math.PI * 2); c.fill();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'r', label: 'Radius r', min: 3, max: 15, step: 0.5, unit: 'm', default: 10 },
      { type: 'range', key: 'v', label: 'Speed v', min: 2, max: 20, step: 0.1, unit: 'm/s', default: 9.9 },
      { type: 'range', key: 'm', label: 'Mass m', min: 1, max: 10, step: 0.5, unit: 'kg', default: 2 },
      { type: 'button', label: 'Release Tether (Test Tangent)', onClick: () => { state.released = !state.released; } }
    ], state, () => render());

    reset();
    ctx.setBadge('3D Circular Motion Rig');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const ac = (state.v * state.v) / state.r;
        const Fc = state.m * ac;
        const ok = Math.abs(state.r - 10) < 0.6 && Math.abs(ac - 9.81) <= 0.4;
        return {
          inputs: { r: state.r, v: state.v, m: state.m },
          metrics: [
            { label: 'Centripetal a_c', value: `${ac.toFixed(2)} m/s²` },
            { label: 'Centripetal F_c', value: `${Fc.toFixed(1)} N` },
            { label: 'Angular ω', value: `${(state.v / state.r).toFixed(2)} rad/s` },
            { label: 'Tether', value: state.released ? 'Released (Tangent)' : 'Attached' }
          ],
          challengePassed: ok
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // PHY-08: Rotational Dynamics and Torque (3D + 2D Fallback)
  root.NOVA_SIMS['phy-08-torque'] = (ctx) => {
    const sk = K();
    const state = { shape: 'disk', M: 4, R: 1.0, F: 20, phi: 90, theta: 0, omega: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function getI() {
      const c = state.shape === 'hoop' ? 1 : (state.shape === 'sphere' ? 0.4 : 0.5);
      return c * state.M * state.R * state.R;
    }

    function step(dt) {
      const I = getI();
      const tau = state.R * state.F * Math.sin(state.phi * Math.PI / 180);
      state.omega += (tau / I) * dt;
      state.theta += state.omega * dt;
    }

    function render2D() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, rad = 50 + state.R * 65;
      c.save();
      c.translate(cx, cy);
      c.rotate(state.theta);
      if (state.shape === 'hoop') {
        c.strokeStyle = '#141414'; c.lineWidth = 14;
        c.beginPath(); c.arc(0, 0, rad, 0, Math.PI * 2); c.stroke();
      } else {
        c.fillStyle = state.shape === 'sphere' ? '#1d4fd6' : '#f26b1d';
        c.beginPath(); c.arc(0, 0, rad, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#141414'; c.lineWidth = 2; c.stroke();
      }
      c.strokeStyle = '#fff'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(rad, 0); c.stroke();
      c.restore();

      const fx = cx + rad, fy = cy;
      const radPhi = state.phi * Math.PI / 180;
      sk.drawArrow(c, fx, fy, fx - Math.cos(radPhi) * 60, fy + Math.sin(radPhi) * 60, '#1b6e42', 3);
      c.fillStyle = '#141414'; c.font = '600 12px Inter';
      c.fillText(`Shape: ${state.shape.toUpperCase()}  |  φ = ${state.phi}°`, 20, 26);
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -2.4, size: 20, divisions: 28, accentHex: 0xA64B20, minorHex: 0x2F170B, opacity: 0.6 });
      const group = new THREE.Group();
      const disk = new THREE.Mesh(
        new THREE.CylinderGeometry(2.0, 2.0, 0.24, 36),
        new THREE.MeshStandardMaterial({ color: 0xFF873D, emissive: 0x7A2F0C, emissiveIntensity: 0.42, roughness: 0.28, metalness: 0.35 })
      );
      disk.rotation.x = Math.PI / 2;
      disk.userData.annotationId = 'disk';
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 0.34), new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x00495e, emissiveIntensity: 0.45 }));
      spoke.position.x = 1.0;
      spoke.userData.annotationId = 'spoke';
      const forceArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(2.0, 0, 0), 1.35, 0x39FF88, 0.26, 0.15);
      forceArrow.userData.annotationId = 'forcevec';
      group.add(disk, spoke, forceArrow);
      scene.add(group);
      return { group, disk, spoke, forceArrow };
    }).then(res => {
      if (res) {
        three = res;
        three.registerAnnotationTarget('disk', res.disk);
        three.registerAnnotationTarget('spoke', res.spoke);
        three.registerAnnotationTarget('forcevec', res.forceArrow);
        ctx.setBadge('3D Torque Lab (Drag to Orbit)');
      } else ctx.setBadge('2D Fallback Torque Lab');
    });

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.group.rotation.z = -state.theta;
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        render2D();
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'select', key: 'shape', label: 'Body Shape', options: [{ value: 'disk', label: 'Solid Disk (½MR²)' }, { value: 'hoop', label: 'Thin Hoop (MR²)' }, { value: 'sphere', label: 'Solid Sphere (⅖MR²)' }], default: 'disk' },
      { type: 'range', key: 'M', label: 'Mass M', min: 1, max: 10, step: 0.5, unit: 'kg', default: 4 },
      { type: 'range', key: 'R', label: 'Radius R', min: 0.4, max: 1.5, step: 0.05, unit: 'm', default: 1.0 },
      { type: 'range', key: 'F', label: 'Rim Force F', min: 0, max: 50, step: 1, unit: 'N', default: 20 },
      { type: 'range', key: 'phi', label: 'Force Angle φ', min: 0, max: 180, step: 5, unit: '°', default: 90 }
    ], state, () => render());

    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { state.theta = 0; state.omega = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const I = getI();
        const tau = state.R * state.F * Math.sin(state.phi * Math.PI / 180);
        const L = I * state.omega;
        return {
          inputs: { shape: state.shape, M: state.M, R: state.R, F: state.F, phi: state.phi },
          metrics: [
            { label: 'Inertia I', value: `${I.toFixed(2)} kg·m²` },
            { label: 'Torque τ', value: `${tau.toFixed(2)} N·m` },
            { label: 'Angular ω', value: `${state.omega.toFixed(2)} rad/s` },
            { label: 'Angular Mom L', value: `${L.toFixed(2)} kg·m²/s` }
          ],
          challengePassed: state.shape === 'disk' && Math.abs(state.M - 4) < 0.5 && Math.abs(state.R - 1.0) < 0.1 && L >= 40
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // PHY-09: Gravitation and Orbital Mechanics (3D Three.js + 2D Fallback)
  root.NOVA_SIMS['phy-09-gravitation'] = (ctx) => {
    const sk = K();
    const state = { vRatio: 1.0, r0: 3.2, M: 1.0, x: 3.2, y: 0, vx: 0, vy: 0, trail: [], escaped: false, crashed: false };
    const main = sk.setupCanvas(ctx.stageWrap);
    let three = null;

    function reset() {
      const mu = 4.0 * state.M;
      const vc = Math.sqrt(mu / state.r0);
      state.x = state.r0; state.y = 0;
      state.vx = 0; state.vy = vc * state.vRatio;
      state.trail = [{ x: state.x, y: state.y }];
      state.escaped = false; state.crashed = false;
    }

    function step(dt) {
      if (state.crashed || state.escaped) return;
      const mu = 4.0 * state.M;
      const sub = dt / 4;
      for (let i = 0; i < 4; i++) {
        const r = Math.hypot(state.x, state.y);
        if (r < 0.45) { state.crashed = true; return; }
        if (r > 18) { state.escaped = true; return; }
        const ax = -mu * state.x / (r * r * r);
        const ay = -mu * state.y / (r * r * r);
        state.vx += ax * sub; state.vy += ay * sub;
        state.x += state.vx * sub; state.y += state.vy * sub;
      }
      state.trail.push({ x: state.x, y: state.y });
      if (state.trail.length > 360) state.trail.shift();
    }

    function render2D() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#121212'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.5, sc = 26;
      if (state.trail.length > 1) {
        c.strokeStyle = 'rgba(245,231,45,0.65)'; c.lineWidth = 2;
        c.beginPath();
        state.trail.forEach((p, i) => i === 0 ? c.moveTo(cx + p.x * sc, cy - p.y * sc) : c.lineTo(cx + p.x * sc, cy - p.y * sc));
        c.stroke();
      }
      c.fillStyle = '#f5e72d'; c.beginPath(); c.arc(cx, cy, 16, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#3ab0ff'; c.beginPath(); c.arc(cx + state.x * sc, cy - state.y * sc, 7, 0, Math.PI * 2); c.fill();
    }

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      sk.addPerspectiveGrid(THREE, scene, { y: -1.1, size: 26, divisions: 34, accentHex: 0x71401F, minorHex: 0x1E120A, opacity: 0.48 });
      const star = sk.createGlowOrb(THREE, { radius: 0.46, color: 0xFFF3C4, emissive: 0xFF873D, emissiveIntensity: 1.1, haloScale: 2.2, haloOpacity: 0.3 });
      star.userData.annotationId = 'star';
      const planet = sk.createGlowOrb(THREE, { radius: 0.17, color: 0xBDF8FF, emissive: 0x00E5FF, emissiveIntensity: 0.9, haloScale: 2.1, haloOpacity: 0.24 });
      planet.userData.annotationId = 'planet';
      const glowOrbit = sk.createDynamicGlowTrail(THREE, 360, { colorStart: 0xB45CFF, colorEnd: 0x00E5FF, width: 0.032, haloMult: 2.9, coreOpacity: 0.9, haloOpacity: 0.28 });
      glowOrbit.group.userData.annotationId = 'orbitpath';
      scene.add(star, planet, glowOrbit.group);
      return { star, planet, glowOrbit };
    }).then(res => {
      if (res) {
        three = res;
        three.orbit.targetPitch = 0.85; three.orbit.targetRadius = 11;
        three.registerAnnotationTarget('star', res.star);
        three.registerAnnotationTarget('planet', res.planet);
        three.registerAnnotationTarget('orbitpath', new THREE.Vector3(-2.5, 0, -1.8));
        ctx.setBadge('3D Kepler Orbit Lab');
      } else ctx.setBadge('2D Fallback Orbit Lab');
    });

    function render() {
      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        three.planet.position.set(state.x, 0, -state.y);
        three.glowOrbit.update(state.trail.map(p => ({ x: p.x, y: 0, z: -p.y })));
        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else render2D();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'vRatio', label: 'Launch Speed (v / v_c)', min: 0.4, max: 1.6, step: 0.02, unit: '×v_c', default: 1.0 },
      { type: 'range', key: 'r0', label: 'Initial Radius r₀', min: 1.8, max: 5.0, step: 0.2, unit: 'AU', default: 3.2 },
      { type: 'range', key: 'M', label: 'Star Mass M', min: 0.5, max: 2.5, step: 0.1, unit: 'M☉', default: 1.0 }
    ], state, () => reset());

    reset();
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const mu = 4.0 * state.M;
        const r = Math.hypot(state.x, state.y);
        const v2 = state.vx * state.vx + state.vy * state.vy;
        const eps = 0.5 * v2 - mu / Math.max(0.1, r);
        const hAng = state.x * state.vy - state.y * state.vx;
        const e = Math.sqrt(Math.max(0, 1 + (2 * eps * hAng * hAng) / (mu * mu)));
        const ok = !state.crashed && !state.escaped && eps < 0 && e >= 0.35 && e <= 0.65;
        return {
          inputs: { vRatio: state.vRatio, r0: state.r0, M: state.M },
          metrics: [
            { label: 'Eccentricity e', value: e.toFixed(3) },
            { label: 'Orbit Type', value: state.crashed ? 'Impacted' : (eps >= 0 ? 'Hyperbolic Escape' : (e < 0.05 ? 'Circular' : 'Elliptical')) },
            { label: 'Current Speed', value: `${Math.sqrt(v2).toFixed(2)} AU/t` },
            { label: 'Specific Energy ε', value: `${eps.toFixed(2)}` }
          ],
          challengePassed: ok
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // PHY-10: Buoyancy and Archimedes' Principle
  root.NOVA_SIMS['phy-10-buoyancy'] = (ctx) => {
    const sk = K();
    const state = { rhoObj: 750, rhoFluid: 1000, volL: 10, depthFrac: 0.75, y: 0, vy: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function step(dt) {
      const targetSub = Math.min(1, state.rhoObj / state.rhoFluid);
      const targetY = state.rhoObj > state.rhoFluid ? 1.0 : targetSub;
      state.y += (targetY - state.y) * Math.min(1, dt * 6);
      state.depthFrac = Math.min(1, Math.max(0, state.y));
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const tankX = w * 0.28, tankW = w * 0.44, tankTop = 60, tankBot = h - 36;
      const baseWaterY = tankTop + (tankBot - tankTop) * 0.38;
      const risePx = state.depthFrac * (state.volL * 1.1);
      const waterY = baseWaterY - risePx;

      c.fillStyle = 'rgba(29,79,214,0.22)';
      c.fillRect(tankX, waterY, tankW, tankBot - waterY);
      c.strokeStyle = '#141414'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(tankX, tankTop); c.lineTo(tankX, tankBot); c.lineTo(tankX + tankW, tankBot); c.lineTo(tankX + tankW, tankTop); c.stroke();

      const sz = 78;
      const blockTop = state.rhoObj > state.rhoFluid ? tankBot - sz - 2 : waterY - sz * (1 - state.depthFrac);
      const bx = w * 0.5 - sz / 2;
      c.fillStyle = '#f26b1d'; c.fillRect(bx, blockTop, sz, sz);
      c.strokeStyle = '#141414'; c.strokeRect(bx, blockTop, sz, sz);

      sk.drawArrow(c, w * 0.5 - 12, blockTop + sz / 2, w * 0.5 - 12, blockTop + sz / 2 - 48, '#1b6e42', 2.5);
      sk.drawArrow(c, w * 0.5 + 12, blockTop + sz / 2, w * 0.5 + 12, blockTop + sz / 2 + 48, '#c23612', 2.5);
      c.fillStyle = '#141414'; c.font = '600 13px Inter'; c.textAlign = 'center';
      c.fillText(`${Math.round(state.depthFrac * 100)}% Submerged`, w * 0.5, 36);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'rhoObj', label: 'Block Density ρ_obj', min: 200, max: 2700, step: 10, unit: 'kg/m³', default: 750 },
      { type: 'range', key: 'rhoFluid', label: 'Fluid Density ρ_f', min: 700, max: 1500, step: 10, unit: 'kg/m³', default: 1000 },
      { type: 'range', key: 'volL', label: 'Block Volume', min: 2, max: 25, step: 1, unit: 'L', default: 10 }
    ], state, () => render());

    ctx.setBadge('Archimedes Tank');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { state.y = 0; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const g = 9.81, V = state.volL * 0.001;
        const W = state.rhoObj * V * g;
        const subV = V * Math.min(1, state.rhoObj / state.rhoFluid);
        const Fb = state.rhoFluid * subV * g;
        const Wapp = Math.max(0, W - Fb);
        return {
          inputs: { rhoObj: state.rhoObj, rhoFluid: state.rhoFluid, volL: state.volL },
          metrics: [
            { label: 'Dry Weight W', value: `${W.toFixed(1)} N` },
            { label: 'Buoyant Force F_b', value: `${Fb.toFixed(1)} N` },
            { label: 'Apparent Weight', value: `${Wapp.toFixed(1)} N` },
            { label: 'Submerged', value: `${Math.min(100, Math.round((state.rhoObj / state.rhoFluid) * 100))}%` }
          ],
          challengePassed: Math.abs(state.rhoObj - state.rhoFluid) <= 15
        };
      },
      destroy() {}
    };
  };

  // PHY-11: Bernoulli's Principle
  root.NOVA_SIMS['phy-11-bernoulli'] = (ctx) => {
    const sk = K();
    const state = { d1: 10, d2: 5, v1: 2.0, rho: 1000, particles: Array.from({ length: 28 }, (_, i) => ({ x: (i / 28), lane: (i % 5 - 2) / 3 })) };
    const main = sk.setupCanvas(ctx.stageWrap);

    function calc() {
      const ratio = (state.d1 / state.d2) ** 2;
      const v2 = state.v1 * ratio;
      const dP = 0.5 * state.rho * (v2 * v2 - state.v1 * state.v1);
      return { v2, dP, Q: Math.PI * (state.d1 * 0.005) ** 2 * state.v1 * 1000 };
    }

    function step(dt) {
      const { v2 } = calc();
      state.particles.forEach(p => {
        const throatFactor = Math.exp(-Math.pow((p.x - 0.5) / 0.14, 2));
        const sp = state.v1 + (v2 - state.v1) * throatFactor;
        p.x = (p.x + sp * dt * 0.08) % 1;
      });
    }

    function render() {
      const { ctx: c, w, h } = main;
      const { v2, dP } = calc();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cy = h * 0.62, r1 = state.d1 * 5.2, r2 = state.d2 * 5.2;

      const radAt = u => r1 - (r1 - r2) * Math.exp(-Math.pow((u - 0.5) / 0.14, 2));

      // Pipe fill
      c.fillStyle = 'rgba(29,79,214,0.16)';
      c.beginPath();
      for (let i = 0; i <= 80; i++) { const u = i / 80; c.lineTo(30 + u * (w - 60), cy - radAt(u)); }
      for (let i = 80; i >= 0; i--) { const u = i / 80; c.lineTo(30 + u * (w - 60), cy + radAt(u)); }
      c.closePath(); c.fill();
      c.strokeStyle = '#141414'; c.lineWidth = 2; c.stroke();

      // Piezometer columns at inlet (u=0.18) and throat (u=0.5)
      const p1Col = 100;
      const p2Col = Math.max(12, 100 - (dP / 40000) * 70);
      [[0.18, p1Col, 'P₁'], [0.5, p2Col, 'P₂']].forEach(([u, col, lbl]) => {
        const px = 30 + u * (w - 60), pyTop = cy - radAt(u);
        c.strokeStyle = '#141414'; c.strokeRect(px - 8, pyTop - 110, 16, 110);
        c.fillStyle = '#1d4fd6'; c.fillRect(px - 7, pyTop - col, 14, col);
        c.fillStyle = '#141414'; c.font = '600 11px Inter'; c.textAlign = 'center';
        c.fillText(lbl, px, pyTop - 118);
      });

      // Streamline particles
      c.fillStyle = '#f26b1d';
      state.particles.forEach(p => {
        const px = 30 + p.x * (w - 60);
        const py = cy + p.lane * radAt(p.x) * 0.85;
        c.beginPath(); c.arc(px, py, 4, 0, Math.PI * 2); c.fill();
      });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'd1', label: 'Inlet Dia D₁', min: 6, max: 14, step: 0.5, unit: 'cm', default: 10 },
      { type: 'range', key: 'd2', label: 'Throat Dia D₂', min: 3, max: 10, step: 0.5, unit: 'cm', default: 5 },
      { type: 'range', key: 'v1', label: 'Inlet Speed v₁', min: 0.5, max: 5, step: 0.1, unit: 'm/s', default: 2.0 }
    ], state, () => render());

    ctx.setBadge('Venturi Streamline Lab');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { v2, dP, Q } = calc();
        return {
          inputs: { d1: state.d1, d2: state.d2, v1: state.v1 },
          metrics: [
            { label: 'Throat Speed v₂', value: `${v2.toFixed(2)} m/s` },
            { label: 'Pressure Drop ΔP', value: `${(dP / 1000).toFixed(2)} kPa` },
            { label: 'Flow Rate Q', value: `${Q.toFixed(2)} L/s` },
            { label: 'Area Ratio', value: `${((state.d1 / state.d2) ** 2).toFixed(2)}×` }
          ],
          challengePassed: Math.abs(state.v1 - 2.0) < 0.15 && Math.abs(v2 - 8.0) <= 0.4
        };
      },
      destroy() {}
    };
  };

  // PHY-12: Wave Interference and Superposition
  // PHY-12: Wave Interference (Real-Time 3D Surface Ripple Mesh + 3D Detector Wall + Screen Plot)
  root.NOVA_SIMS['phy-12-waves'] = (ctx) => {
    const sk = K();
    const state = { lambda: 34, sep: 110, phaseDeg: 0, t: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);
    ctx.graphWrap.classList.remove('hidden');
    const graph = sk.setupCanvas(ctx.graphWrap, 175);
    let three = null;

    sk.mountThreeScene(ctx.stageWrap, (THREE, scene) => {
      const segsX = 48, segsZ = 48;
      const geo = new THREE.PlaneGeometry(8.2, 5.4, segsX, segsZ);
      geo.rotateX(-Math.PI / 2);
      const count = geo.attributes.position.count;
      const colors = new Float32Array(count * 3);
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const surf = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.15, side: THREE.DoubleSide })
      );
      surf.userData.annotationId = 'wavefield';

      const srcMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x6b4700 });
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), srcMat);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), srcMat);
      s1.userData.annotationId = 'sources';
      s2.userData.annotationId = 'sources';

      const screenGrp = new THREE.Group();
      const bars = [];
      for (let i = 0; i < 24; i++) {
        const b = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.9, 0.21),
          new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0x3b1202 })
        );
        b.position.set(4.2, 0.45, -2.55 + (i / 23) * 5.1);
        b.userData.annotationId = 'screen';
        screenGrp.add(b);
        bars.push(b);
      }

      scene.add(surf, s1, s2, screenGrp);
      return { THREE, surf, geo, s1, s2, bars };
    }, { yaw: 0.62, pitch: 0.56, radius: 10.6 }).then(res => {
      if (res) {
        three = res;
        three.registerAnnotationTarget('sources', res.s1);
        three.registerAnnotationTarget('wavefield', new THREE.Vector3(0, 0.25, 0));
        three.registerAnnotationTarget('screen', new THREE.Vector3(4.2, 0.6, 0));
        ctx.setBadge('3D Wave Interference Surface');
      } else {
        ctx.setBadge('2D Ripple Interference');
      }
    });

    function render() {
      const kScale = (2 * Math.PI) / (state.lambda * 0.036);
      const dphi = (state.phaseDeg * Math.PI) / 180;
      const sepWorld = (state.sep / 200) * 1.9;

      if (three && root.NOVA_SIM_VIEW_MODE !== '2d') {
        const { geo, s1, s2, bars } = three;
        const pos = geo.attributes.position;
        const col = geo.attributes.color;
        const sx = -2.25;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          const r1 = Math.hypot(x - sx, z + sepWorld);
          const r2 = Math.hypot(x - sx, z - sepWorld);
          const amp = 0.5 * (Math.sin(kScale * r1 - state.t * 4.5) + Math.sin(kScale * r2 - state.t * 4.5 + dphi));
          pos.setY(i, amp * 0.55);
          // Vibrant crest (#38bdf8/#facc15) vs deep crimson valley (#450a18)
          const tCol = amp * 0.5 + 0.5;
          col.setXYZ(i, 0.12 + 0.78 * tCol * tCol, 0.16 + 0.56 * tCol, 0.28 + 0.72 * (1 - Math.abs(tCol - 0.5)));
        }
        pos.needsUpdate = true;
        col.needsUpdate = true;
        geo.computeVertexNormals();

        s1.position.set(sx, 0.45 + 0.25 * Math.sin(-state.t * 4.5), -sepWorld);
        s2.position.set(sx, 0.45 + 0.25 * Math.sin(-state.t * 4.5 + dphi), sepWorld);

        bars.forEach(b => {
          const z = b.position.z;
          const r1 = Math.hypot(4.1 - sx, z + sepWorld);
          const r2 = Math.hypot(4.1 - sx, z - sepWorld);
          const intensity = Math.pow(Math.cos(0.5 * (kScale * (r1 - r2) - dphi)), 2);
          b.scale.y = 0.15 + intensity * 1.35;
          b.material.emissive.setRGB(intensity * 0.85, intensity * 0.25, 0.04);
        });

        three.updateCamera();
        three.renderer.render(three.scene, three.camera);
      } else {
        const { ctx: c, w, h } = main;
        const img = c.createImageData(Math.floor(w / 2), Math.floor(h / 2));
        const rw = img.width, rh = img.height;
        const sx = rw * 0.25, sy1 = rh * 0.5 - state.sep * 0.25, sy2 = rh * 0.5 + state.sep * 0.25;
        const k = (2 * Math.PI) / (state.lambda * 0.5);
        const data = img.data;
        for (let y = 0; y < rh; y++) {
          for (let x = 0; x < rw; x++) {
            const r1 = Math.hypot(x - sx, y - sy1);
            const r2 = Math.hypot(x - sx, y - sy2);
            const amp = 0.5 * (Math.sin(k * r1 - state.t * 4) + Math.sin(k * r2 - state.t * 4 + dphi));
            const val = Math.round((amp * 0.5 + 0.5) * 255);
            const idx = (y * rw + x) * 4;
            data[idx] = val;
            data[idx + 1] = Math.round(val * 0.65 + 28);
            data[idx + 2] = 230 - Math.round(val * 0.45);
            data[idx + 3] = 255;
          }
        }
        const off = document.createElement('canvas');
        off.width = rw; off.height = rh;
        off.getContext('2d').putImageData(img, 0, 0);
        c.drawImage(off, 0, 0, w, h);
        c.fillStyle = '#facc15';
        c.beginPath(); c.arc(w * 0.25, h * 0.5 - state.sep * 0.5, 6, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(w * 0.25, h * 0.5 + state.sep * 0.5, 6, 0, Math.PI * 2); c.fill();
      }

      const screenPts = [];
      for (let i = 0; i <= 80; i++) {
        const yNorm = -1 + (2 * i) / 80;
        const z = yNorm * 2.55;
        const r1 = Math.hypot(4.1 + 2.25, z + sepWorld);
        const r2 = Math.hypot(4.1 + 2.25, z - sepWorld);
        const I = Math.pow(Math.cos(0.5 * (kScale * (r1 - r2) - dphi)), 2);
        screenPts.push({ x: yNorm, y: I });
      }
      sk.drawLineSeries(graph.ctx, graph.w, graph.h, [
        { label: 'Screen Intensity I(y)', color: '#fb923c', points: screenPts }
      ], { xMin: -1, xMax: 1, yMin: 0, yMax: 1.05, title: 'Detector Screen Intensity Profile (Center y = 0)' });
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'lambda', label: 'Wavelength λ', min: 18, max: 60, step: 1, unit: 'px', default: 34 },
      { type: 'range', key: 'sep', label: 'Source Separation d', min: 40, max: 200, step: 5, unit: 'px', default: 110 },
      { type: 'range', key: 'phaseDeg', label: 'Relative Phase Δφ', min: 0, max: 360, step: 5, unit: '°', default: 0 }
    ], state, () => render());

    render();
    ctx.setBadge('3D Wave Interference Surface');
    return {
      tick(dt) { state.t += dt; render(); },
      step(dt) { state.t += dt; render(); },
      render,
      reset() { state.t = 0; render(); },
      resize() { if (three) three.resize(); else main.resize(); graph.resize(); render(); },
      getSnapshot() {
        const centerI = Math.pow(Math.cos((state.phaseDeg * Math.PI) / 360), 2);
        return {
          inputs: { lambda: state.lambda, sep: state.sep, phaseDeg: state.phaseDeg },
          metrics: [
            { label: 'Center Intensity', value: `${(centerI * 100).toFixed(0)}%` },
            { label: 'Central Axis', value: centerI < 0.08 ? 'Destructive Node' : (centerI > 0.9 ? 'Constructive Peak' : 'Partial') },
            { label: 'Ratio d / λ', value: (state.sep / state.lambda).toFixed(2) },
            { label: 'Phase Offset', value: `${state.phaseDeg}°` }
          ],
          challengePassed: Math.abs(state.phaseDeg - 180) <= 8
        };
      },
      destroy() { if (three) three.dispose(); }
    };
  };

  // PHY-13: Sound Waves and Doppler Effect
  root.NOVA_SIMS['phy-13-doppler'] = (ctx) => {
    const sk = K();
    const state = { mach: 0.65, f0: 440, x: 0.3, rings: [], emitAcc: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function reset() { state.x = 0.25; state.rings = []; state.emitAcc = 0; }
    function step(dt) {
      const cSpeed = 0.24;
      state.x += state.mach * cSpeed * dt;
      if (state.x > 0.92) reset();
      state.emitAcc += dt;
      if (state.emitAcc >= 0.14) {
        state.emitAcc = 0;
        state.rings.push({ x: state.x, r: 0 });
      }
      state.rings.forEach(rg => { rg.r += cSpeed * dt; });
      if (state.rings.length > 30) state.rings.shift();
    }

    function render() {
      const { ctx: c, w, h } = main;
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const cy = h * 0.5;
      c.strokeStyle = 'rgba(29,79,214,0.45)'; c.lineWidth = 1.8;
      state.rings.forEach(rg => {
        c.beginPath(); c.arc(rg.x * w, cy, rg.r * w, 0, Math.PI * 2); c.stroke();
      });

      if (state.mach > 1.01) {
        const sinA = 1 / state.mach;
        const alpha = Math.asin(sinA);
        const sx = state.x * w;
        const len = w * 0.6;
        c.strokeStyle = '#f0491f'; c.lineWidth = 2.5; c.setLineDash([5, 4]);
        c.beginPath();
        c.moveTo(sx, cy); c.lineTo(sx - len * Math.cos(alpha), cy - len * Math.sin(alpha));
        c.moveTo(sx, cy); c.lineTo(sx - len * Math.cos(alpha), cy + len * Math.sin(alpha));
        c.stroke();
        c.setLineDash([]);
      }
      c.fillStyle = '#141414'; c.beginPath(); c.arc(state.x * w, cy, 9, 0, Math.PI * 2); c.fill();
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'mach', label: 'Emitter Speed (Mach)', min: 0, max: 2.5, step: 0.05, unit: 'M', default: 0.65 },
      { type: 'range', key: 'f0', label: 'Source Pitch f₀', min: 200, max: 900, step: 10, unit: 'Hz', default: 440 }
    ], state, () => render());

    reset();
    ctx.setBadge('Wavefront & Mach Cone');
    return {
      tick(dt) { step(dt); render(); },
      step(dt) { step(dt); render(); },
      render,
      reset() { reset(); render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const fAhead = state.mach < 0.99 ? state.f0 / (1 - state.mach) : Infinity;
        const fBehind = state.f0 / (1 + state.mach);
        const coneDeg = state.mach > 1 ? (Math.asin(1 / state.mach) * 180 / Math.PI) : null;
        return {
          inputs: { mach: state.mach, f0: state.f0 },
          metrics: [
            { label: 'Ahead f_obs', value: Number.isFinite(fAhead) ? `${fAhead.toFixed(0)} Hz` : 'Shock Wall' },
            { label: 'Behind f_obs', value: `${fBehind.toFixed(0)} Hz` },
            { label: 'Regime', value: state.mach < 0.98 ? 'Subsonic' : (state.mach <= 1.03 ? 'Sonic Mach 1' : 'Supersonic') },
            { label: 'Mach Cone α', value: coneDeg ? `${coneDeg.toFixed(1)}°` : 'N/A' }
          ],
          challengePassed: coneDeg !== null && Math.abs(coneDeg - 30) <= 2.0
        };
      },
      destroy() {}
    };
  };

  // PHY-14: Geometrical Optics
  root.NOVA_SIMS['phy-14-optics'] = (ctx) => {
    const sk = K();
    const state = { f: 12, d0: 28, h0: 6 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function calc() {
      const invDi = 1 / state.f - 1 / state.d0;
      const di = Math.abs(invDi) < 1e-4 ? 999 : 1 / invDi;
      const m = -di / state.d0;
      return { di, m, hi: m * state.h0 };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const { di, m, hi } = calc();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const lx = w * 0.5, cy = h * 0.52, sc = (w * 0.45) / 48;
      const toX = xCm => lx + xCm * sc;
      const toY = yCm => cy - yCm * sc;

      // Optical axis & lens
      c.strokeStyle = 'rgba(20,20,20,0.28)'; c.beginPath(); c.moveTo(20, cy); c.lineTo(w - 20, cy); c.stroke();
      c.fillStyle = 'rgba(29,79,214,0.16)'; c.strokeStyle = '#1d4fd6'; c.lineWidth = 2;
      c.beginPath();
      if (state.f > 0) {
        c.ellipse(lx, cy, 9, 110, 0, 0, Math.PI * 2);
      } else {
        c.moveTo(lx - 10, cy - 110); c.lineTo(lx + 10, cy - 110);
        c.quadraticCurveTo(lx + 2, cy, lx + 10, cy + 110); c.lineTo(lx - 10, cy + 110);
        c.quadraticCurveTo(lx - 2, cy, lx - 10, cy - 110);
      }
      c.fill(); c.stroke();

      // Focal markers
      [-state.f, state.f, -2 * state.f, 2 * state.f].forEach((fx, i) => {
        const px = toX(fx);
        c.fillStyle = '#141414'; c.beginPath(); c.arc(px, cy, 4, 0, Math.PI * 2); c.fill();
        c.font = '11px Inter'; c.textAlign = 'center';
        c.fillText(i < 2 ? 'F' : '2F', px, cy + 16);
      });

      // Object arrow
      const ox = toX(-state.d0), oy = toY(state.h0);
      sk.drawArrow(c, ox, cy, ox, oy, '#141414', 3);

      // Principal rays
      const ix = toX(di), iy = toY(hi);
      c.strokeStyle = '#f26b1d'; c.lineWidth = 1.8;
      // Ray 1: parallel -> through focus
      c.beginPath(); c.moveTo(ox, oy); c.lineTo(lx, oy);
      if (di > 0 && di < 120) c.lineTo(ix, iy);
      else { c.lineTo(w - 20, oy + ((oy - toY(0)) / (lx - toX(state.f))) * (w - 20 - lx)); }
      c.stroke();

      // Ray 2: straight through optical center
      c.strokeStyle = '#1b6e42';
      c.beginPath(); c.moveTo(ox, oy);
      if (di > 0 && di < 120) c.lineTo(ix, iy);
      else c.lineTo(lx + (lx - ox) * 2, cy + (cy - oy) * 2);
      c.stroke();

      // Virtual dashed backtraces if di < 0
      if (di < 0 && Math.abs(di) < 120) {
        c.save(); c.setLineDash([4, 4]); c.strokeStyle = '#86827a';
        c.beginPath(); c.moveTo(lx, oy); c.lineTo(ix, iy);
        c.moveTo(lx, cy); c.lineTo(ix, iy); c.stroke();
        c.restore();
      }

      if (Math.abs(di) < 120) {
        sk.drawArrow(c, ix, cy, ix, iy, di > 0 ? '#ec3d8c' : '#86827a', 3);
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'f', label: 'Focal Length f', min: -20, max: 20, step: 1, unit: 'cm', default: 12 },
      { type: 'range', key: 'd0', label: 'Object Dist d_o', min: 4, max: 42, step: 0.5, unit: 'cm', default: 28 },
      { type: 'range', key: 'h0', label: 'Object Height h_o', min: 2, max: 10, step: 0.5, unit: 'cm', default: 6 }
    ], state, () => { if (state.f === 0) state.f = 1; render(); });

    ctx.setBadge('Thin Lens Ray Bench');
    return {
      tick() { render(); },
      step() { render(); },
      render,
      reset() { state.f = 12; state.d0 = 28; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { di, m } = calc();
        return {
          inputs: { f: state.f, d0: state.d0, h0: state.h0 },
          metrics: [
            { label: 'Image Dist d_i', value: Math.abs(di) > 400 ? 'Infinity' : `${di.toFixed(1)} cm` },
            { label: 'Magnification m', value: `${m.toFixed(2)}×` },
            { label: 'Image Type', value: di > 0 ? 'Real & Inverted' : 'Virtual & Upright' },
            { label: 'Lens Power', value: `${(100 / state.f).toFixed(2)} D` }
          ],
          challengePassed: Math.abs(state.f - 12) <= 1 && Math.abs(m + 1.0) <= 0.05
        };
      },
      destroy() {}
    };
  };

  // PHY-15: Electricity and Kirchhoff's Laws
  root.NOVA_SIMS['phy-15-kirchhoff'] = (ctx) => {
    const sk = K();
    const state = { V1: 12, V2: 6, R1: 6, R2: 6, R3: 6, phase: 0 };
    const main = sk.setupCanvas(ctx.stageWrap);

    function solve() {
      const G = 1 / state.R1 + 1 / state.R2 + 1 / state.R3;
      const Va = (state.V1 / state.R1 + state.V2 / state.R2) / G;
      const I1 = (state.V1 - Va) / state.R1; // entering Va
      const I2 = (state.V2 - Va) / state.R2; // entering Va
      const I3 = Va / state.R3; // leaving downward
      return { Va, I1, I2, I3 };
    }

    function render() {
      const { ctx: c, w, h } = main;
      const { Va, I1, I2, I3 } = solve();
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      const lx = w * 0.18, mx = w * 0.5, rx = w * 0.82, ty = h * 0.24, by = h * 0.78;

      c.strokeStyle = '#141414'; c.lineWidth = 2.4;
      c.strokeRect(lx, ty, rx - lx, by - ty);
      c.beginPath(); c.moveTo(mx, ty); c.lineTo(mx, by); c.stroke();

      // Labels
      c.fillStyle = '#1d4fd6'; c.font = '600 13px Inter'; c.textAlign = 'center';
      c.fillText(`Node A: ${Va.toFixed(2)} V`, mx, ty - 14);
      c.fillStyle = '#141414';
      c.fillText(`V₁ = ${state.V1}V`, lx - 36, (ty + by) / 2);
      c.fillText(`V₂ = ${state.V2}V`, rx + 36, (ty + by) / 2);
      c.fillText(`R₁=${state.R1}Ω (I₁=${I1.toFixed(2)}A)`, (lx + mx) / 2, ty - 10);
      c.fillText(`R₂=${state.R2}Ω (I₂=${I2.toFixed(2)}A)`, (mx + rx) / 2, ty - 10);
      c.fillText(`R₃=${state.R3}Ω (I₃=${I3.toFixed(2)}A)`, mx + 64, (ty + by) / 2);

      // Moving current dots
      const dot = (x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
      for (let i = 0; i < 4; i++) {
        const u1 = ((state.phase * Math.sign(I1 || 1) + i * 0.25) % 1 + 1) % 1;
        dot(lx + u1 * (mx - lx), ty, '#f26b1d');
        const u2 = ((state.phase * Math.sign(I2 || 1) + i * 0.25) % 1 + 1) % 1;
        dot(rx - u2 * (rx - mx), ty, '#1d4fd6');
        const u3 = ((state.phase + i * 0.25) % 1 + 1) % 1;
        dot(mx, ty + u3 * (by - ty), '#1b6e42');
      }
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'V1', label: 'Left Battery V₁', min: 0, max: 24, step: 1, unit: 'V', default: 12 },
      { type: 'range', key: 'V2', label: 'Right Battery V₂', min: 0, max: 24, step: 1, unit: 'V', default: 6 },
      { type: 'range', key: 'R1', label: 'Resistor R₁', min: 2, max: 20, step: 1, unit: 'Ω', default: 6 },
      { type: 'range', key: 'R2', label: 'Resistor R₂', min: 2, max: 20, step: 1, unit: 'Ω', default: 6 },
      { type: 'range', key: 'R3', label: 'Center Load R₃', min: 2, max: 20, step: 1, unit: 'Ω', default: 6 }
    ], state, () => render());

    ctx.setBadge('Dual-Loop KVL/KCL');
    return {
      tick(dt) { state.phase += dt * 0.5; render(); },
      step(dt) { state.phase += dt * 0.5; render(); },
      render,
      reset() { state.V1 = 12; state.V2 = 6; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { Va, I1, I2, I3 } = solve();
        const pTotal = I1 * I1 * state.R1 + I2 * I2 * state.R2 + I3 * I3 * state.R3;
        return {
          inputs: { V1: state.V1, V2: state.V2, R1: state.R1, R2: state.R2, R3: state.R3 },
          metrics: [
            { label: 'Node Voltage V_A', value: `${Va.toFixed(2)} V` },
            { label: 'Center Current I₃', value: `${I3.toFixed(2)} A` },
            { label: 'KCL Balance I₁+I₂−I₃', value: `${(I1 + I2 - I3).toFixed(4)} A` },
            { label: 'Total Heat Power', value: `${pTotal.toFixed(1)} W` }
          ],
          challengePassed: Math.abs(state.R3 - 6) < 0.2 && Math.abs(Va - 6.0) <= 0.15
        };
      },
      destroy() {}
    };
  };

  // PHY-16: Thermodynamics and PV Diagrams
  root.NOVA_SIMS['phy-16-thermo'] = (ctx) => {
    const sk = K();
    const state = { Th: 600, Tc: 300, rV: 2.5, phase: 0, finished: false };
    const main = sk.setupCanvas(ctx.stageWrap);

    function calcCarnot() {
      const nR = 8.314;
      const eta = Math.max(0, 1 - state.Tc / state.Th);
      const Qh = nR * state.Th * Math.log(state.rV);
      const W = eta * Qh;
      const Qc = Qh - W;
      return { eta, Qh, Qc, W };
    }

    function cyclePoints() {
      const gamma = 5 / 3;
      const V1 = 1.0, V2 = state.rV;
      const V3 = V2 * Math.pow(state.Th / state.Tc, 1 / (gamma - 1));
      const V4 = V1 * Math.pow(state.Th / state.Tc, 1 / (gamma - 1));
      const pts = [];
      for (let i = 0; i <= 25; i++) { const V = V1 + (V2 - V1) * (i / 25); pts.push({ V, P: 8.314 * state.Th / V }); }
      const C2 = (8.314 * state.Th / V2) * Math.pow(V2, gamma);
      for (let i = 0; i <= 20; i++) { const V = V2 + (V3 - V2) * (i / 20); pts.push({ V, P: C2 / Math.pow(V, gamma) }); }
      for (let i = 0; i <= 25; i++) { const V = V3 + (V4 - V3) * (i / 25); pts.push({ V, P: 8.314 * state.Tc / V }); }
      const C4 = (8.314 * state.Tc / V4) * Math.pow(V4, gamma);
      for (let i = 0; i <= 20; i++) { const V = V4 + (V1 - V4) * (i / 20); pts.push({ V, P: C4 / Math.pow(V, gamma) }); }
      return pts;
    }

    function render() {
      const { ctx: c, w, h } = main;
      const pts = cyclePoints();
      const maxV = Math.max(...pts.map(p => p.V));
      const P1 = 8.314 * state.Th;
      const g = sk.drawGrid(c, w, h, 0, Math.max(8, maxV * 1.15), 0, P1 * 1.15);

      const progress = Math.max(0, Math.min(1, state.phase));
      const segmentPosition = Math.max(0, (pts.length - 1) * progress);
      const completeSegments = Math.floor(segmentPosition);
      const partialSegment = segmentPosition - completeSegments;
      const visiblePts = pts.slice(0, Math.min(pts.length, completeSegments + 1));
      if (progress > 0 && completeSegments < pts.length - 1 && partialSegment > 0) {
        const a = pts[completeSegments], b = pts[completeSegments + 1];
        visiblePts.push({ V: a.V + (b.V - a.V) * partialSegment, P: a.P + (b.P - a.P) * partialSegment });
      }

      if (visiblePts.length > 1) {
        c.save();
        const cycleGradient = c.createLinearGradient(g.pad.l, 0, g.pad.l + g.pw, 0);
        cycleGradient.addColorStop(0, '#FF873D');
        cycleGradient.addColorStop(1, '#FF3DAB');
        c.strokeStyle = cycleGradient;
        c.lineWidth = 2.8; c.shadowColor = '#FF873D'; c.shadowBlur = 12;
        c.beginPath();
        visiblePts.forEach((p, idx) => idx === 0
          ? c.moveTo(g.toX(p.V), g.toY(p.P))
          : c.lineTo(g.toX(p.V), g.toY(p.P)));
        if (progress >= 1) {
          c.save();
          c.closePath();
          c.fillStyle = 'rgba(255, 135, 61, 0.08)';
          c.fill();
          c.restore();
        }
        c.stroke();
        c.restore();
      }

      const pointPosition = Math.min(pts.length - 1, Math.floor(segmentPosition));
      const pointPart = segmentPosition - pointPosition;
      const a = pts[pointPosition], b = pts[Math.min(pts.length - 1, pointPosition + 1)];
      const cur = { V: a.V + (b.V - a.V) * pointPart, P: a.P + (b.P - a.P) * pointPart };
      c.save();
      c.fillStyle = '#FFF2DA'; c.shadowColor = '#FF873D'; c.shadowBlur = 15;
      c.beginPath(); c.arc(g.toX(cur.V), g.toY(cur.P), 5, 0, Math.PI * 2); c.fill();
      c.restore();
      c.fillStyle = '#F4F1EA'; c.font = '600 11px Inter'; c.textAlign = 'center';
      c.fillText('Volume V (m³)', g.pad.l + g.pw * 0.5, h - 5);
      c.save(); c.translate(14, g.pad.t + g.ph * 0.5); c.rotate(-Math.PI / 2);
      c.fillText('Pressure P (Pa)', 0, 0); c.restore();
      c.fillStyle = '#F4F1EA'; c.font = '600 12px Inter'; c.textAlign = 'left';
      c.fillText('Carnot P–V Cycle · the path encloses net engine work', g.pad.l + 8, g.pad.t + 16);
    }

    sk.buildControls(ctx.ctrlWrap, [
      { type: 'range', key: 'Th', label: 'Hot Temp T_H', min: 350, max: 1100, step: 10, unit: 'K', default: 600 },
      { type: 'range', key: 'Tc', label: 'Cold Temp T_C', min: 200, max: 500, step: 10, unit: 'K', default: 300 },
      { type: 'range', key: 'rV', label: 'Isothermal Ratio V₂/V₁', min: 1.4, max: 4.0, step: 0.1, unit: '×', default: 2.5 }
    ], state, () => {
      if (state.Tc >= state.Th) state.Tc = state.Th - 50;
      state.phase = 0; state.finished = false;
      render();
    });

    ctx.setBadge('Carnot P-V Lab');
    return {
      tick(dt) {
        if (state.finished) return;
        state.phase = Math.min(1, state.phase + dt * 0.2);
        state.finished = state.phase >= 1;
        render();
        if (state.finished) ctx.onRunState?.(false);
      },
      step(dt) {
        state.phase = Math.min(1, state.phase + dt * 0.2);
        state.finished = state.phase >= 1;
        render();
      },
      render,
      reset() { state.phase = 0; state.finished = false; render(); },
      resize() { main.resize(); render(); },
      getSnapshot() {
        const { eta, Qh, Qc, W } = calcCarnot();
        const pts = cyclePoints();
        const pointPosition = Math.min(pts.length - 1, Math.floor((pts.length - 1) * state.phase));
        const pointPart = (pts.length - 1) * state.phase - pointPosition;
        const a = pts[pointPosition], b = pts[Math.min(pts.length - 1, pointPosition + 1)];
        const current = { V: a.V + (b.V - a.V) * pointPart, P: a.P + (b.P - a.P) * pointPart };
        return {
          inputs: { Th: state.Th, Tc: state.Tc, rV: state.rV },
          finished: state.finished,
          timeline: { progress: state.phase, label: `Cycle ${(state.phase * 100).toFixed(0)}%` },
          metrics: [
            { label: 'Current Volume V', value: `${current.V.toFixed(2)} m³` },
            { label: 'Current Pressure P', value: `${current.P.toFixed(0)} Pa` },
            { label: 'Carnot Eff η', value: `${(eta * 100).toFixed(1)}%` },
            { label: 'Net Work W', value: `${(W / 1000).toFixed(2)} kJ` },
            { label: 'Heat Absorbed Q_H', value: `${(Qh / 1000).toFixed(2)} kJ` },
            { label: 'Heat Rejected Q_C', value: `${(Qc / 1000).toFixed(2)} kJ` }
          ],
          challengePassed: state.Tc >= 250 && eta >= 0.60
        };
      },
      destroy() {}
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
