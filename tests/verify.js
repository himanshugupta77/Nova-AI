const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const http = require('http');
const THREE = require('three');

const ROOT = path.join(__dirname, '..');

function createDomShim() {
  let drawCalls = 0;
  function makeClassList(initial = []) {
    const set = new Set(initial);
    return {
      add(...xs) { xs.forEach(x => set.add(x)); },
      remove(...xs) { xs.forEach(x => set.delete(x)); },
      toggle(x, force) {
        if (force === undefined) { if (set.has(x)) { set.delete(x); return false; } set.add(x); return true; }
        if (force) set.add(x); else set.delete(x);
        return !!force;
      },
      contains(x) { return set.has(x); },
      toString() { return [...set].join(' '); }
    };
  }

  function makeCanvasCtx() {
    const noop = () => { drawCalls++; };
    return {
      canvas: null,
      fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, font: '12px Inter',
      textAlign: 'left', textBaseline: 'alphabetic', lineCap: 'butt', lineJoin: 'miter',
      globalAlpha: 1, shadowBlur: 0, shadowColor: '',
      save: noop, restore: noop, scale: noop, translate: noop, rotate: noop,
      setTransform: noop, resetTransform: noop, transform: noop,
      clearRect: noop, fillRect: noop, strokeRect: noop, beginPath: noop, closePath: noop,
      moveTo: noop, lineTo: noop, bezierCurveTo: noop, quadraticCurveTo: noop,
      arc: noop, arcTo: noop, rect: noop, roundRect: noop, ellipse: noop, fill: noop, stroke: noop, clip: noop,
      setLineDash: noop, fillText: noop, strokeText: noop,
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w) * Math.max(1, h) * 4), width: w, height: h }),
      getImageData: (_x, _y, w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w) * Math.max(1, h) * 4), width: w, height: h }),
      putImageData: noop,
      drawImage: noop,
      measureText: (t) => ({ width: String(t || '').length * 7 }),
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop })
    };
  }

  function makeEl(tag = 'div') {
    const listeners = {};
    const children = [];
    const qCache = {};
    const el = {
      tagName: tag.toUpperCase(),
      type: '',
      children,
      classList: makeClassList(),
      className: '',
      style: {
        setProperty(k, v) { this[k] = v; },
        getPropertyValue(k) { return this[k] || ''; }
      },
      dataset: {},
      value: '1',
      checked: false,
      textContent: '',
      _innerHTML: '',
      clientWidth: 680,
      clientHeight: 360,
      width: 680,
      height: 360,
      set innerHTML(v) {
        this._innerHTML = String(v);
        if (!v) { children.length = 0; Object.keys(qCache).forEach(k => delete qCache[k]); }
        else {
          const valM = this._innerHTML.match(/value="([^"]*)"/);
          const firstOpt = this._innerHTML.match(/<option value="([^"]*)"/);
          if (this._innerHTML.includes('<input')) {
            const inp = qCache['input'] || (qCache['input'] = makeEl('input'));
            inp.value = valM ? valM[1] : '1';
            inp.checked = this._innerHTML.includes('checked');
          }
          if (this._innerHTML.includes('<select')) {
            const sel = qCache['select'] || (qCache['select'] = makeEl('select'));
            sel.value = firstOpt ? firstOpt[1] : '';
          }
        }
      },
      get innerHTML() { return this._innerHTML; },
      appendChild(child) { children.push(child); child.parentNode = el; return child; },
      remove() {},
      querySelector(sel) {
        if (!qCache[sel]) qCache[sel] = makeEl(sel.replace(/[^a-z]/gi, '') || 'div');
        return qCache[sel];
      },
      querySelectorAll() { return []; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatchEvent(evObj) {
        (listeners[evObj.type] || []).forEach(fn => fn(evObj));
      },
      _trigger(type) {
        (listeners[type] || []).forEach(fn => fn({ target: el, preventDefault() {} }));
      },
      _collectControls() {
        const list = [];
        for (const ch of children) {
          if (ch.tagName === 'BUTTON') list.push({ kind: 'button', el: ch });
          if (qCache['input']) list.push({ kind: 'input', el: qCache['input'] });
          if (qCache['select']) list.push({ kind: 'select', el: qCache['select'] });
          if (ch._collectControls) list.push(...ch._collectControls());
        }
        return list;
      },
      getContext(kind) {
        if (kind === '2d') { const c = makeCanvasCtx(); c.canvas = el; return c; }
        return null;
      },
      getBoundingClientRect() { return { width: 680, height: 360, left: 0, top: 0 }; }
    };
    return el;
  }

  const document = {
    createElement: (tag) => makeEl(tag),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    readyState: 'complete',
    addEventListener: () => {}
  };

  const sandbox = {
    console,
    Math, Number, String, Boolean, Array, Object, Map, Set, Date, JSON, RegExp, Error, Promise, Uint8ClampedArray, Float64Array, Float32Array, Int32Array,
    isNaN, isFinite, parseFloat, parseInt,
    setTimeout, clearTimeout,
    document,
    performance: { now: () => Date.now() },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    devicePixelRatio: 1,
    innerWidth: 1280,
    innerHeight: 800
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  makeEl.getDrawCallCount = () => drawCalls;
  return { sandbox, makeEl };
}

async function testCatalogAndAll128Sims() {
  console.log('1) Validating 128-book catalog, educational content, 640+ quizzes, covers, and backup...');
  assert(fs.existsSync(path.join(ROOT, 'backup', 'index.html.orig')), 'Original backup missing');
  const origBytes = fs.statSync(path.join(ROOT, 'backup', 'index.html.orig')).size;
  assert(origBytes > 50000, 'Backup index.html.orig looks unexpectedly small');

  const { sandbox, makeEl } = createDomShim();
  const ctx = vm.createContext(sandbox);

  const loadFiles = [
    'js/covers.js',
    'js/data/physics.js', 'js/data/chemistry.js', 'js/data/biology.js', 'js/data/math.js',
    'js/data/cs.js', 'js/data/aiml.js', 'js/data/electronics.js', 'js/data/engineering.js',
    'js/data/index.js',
    'js/sims/sim-kit.js',
    'js/sims/annotations.js',
    'js/sims/models3d.js',
    'js/sims/physics.js', 'js/sims/chemistry.js', 'js/sims/biology.js', 'js/sims/math.js',
    'js/sims/cs.js', 'js/sims/aiml.js', 'js/sims/electronics.js', 'js/sims/engineering.js',
    'js/sims/index.js'
  ];

  for (const rel of loadFiles) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }

  const catalog = ctx.NOVA_CATALOG;
  assert(catalog && catalog.SUBJECTS.length === 8, 'Expected 8 subjects');
  assert.strictEqual(catalog.ALL_BOOKS.length, 128, 'Expected exact 128 simulation books');

  const ids = new Set(), simIds = new Set(), titles = new Set();
  const bySubj = {};
  for (const b of catalog.ALL_BOOKS) {
    assert(b.id && b.simId && b.title, `Missing core field on ${JSON.stringify(b)}`);
    assert(!ids.has(b.id), `Duplicate id: ${b.id}`);
    assert(!simIds.has(b.simId), `Duplicate simId: ${b.simId}`);
    assert(!titles.has(b.title), `Duplicate title: ${b.title}`);
    ids.add(b.id); simIds.add(b.simId); titles.add(b.title);
    bySubj[b.subjectName] = (bySubj[b.subjectName] || 0) + 1;

    assert(b.edu && b.edu.intro && b.edu.concept && b.edu.formula, `Missing edu sections on ${b.id}`);
    assert(Array.isArray(b.edu.objectives) && b.edu.objectives.length >= 2, `Missing objectives on ${b.id}`);
    assert(b.edu.levels && b.edu.levels.beginner && b.edu.levels.intermediate && b.edu.levels.advanced, `Missing levels on ${b.id}`);
    assert(b.edu.challenge && b.edu.challenge.description, `Missing challenge on ${b.id}`);
    assert(Array.isArray(b.quiz) && b.quiz.length >= 5, `Expected ≥5 quiz items on ${b.id}`);
    for (const q of b.quiz) {
      assert(q.prompt && Array.isArray(q.options) && q.options.length === 4, `Malformed quiz options on ${b.id}`);
      assert(q.correctIndex >= 0 && q.correctIndex < 4, `Invalid correctIndex on ${b.id}`);
      assert(q.explanation, `Missing quiz explanation on ${b.id}`);
    }

    const svg = ctx.NovaCovers.buildCoverSvg(b);
    assert(svg.includes('<svg') && svg.includes('</svg>'), `Invalid SVG cover for ${b.id}`);
  }
  Object.entries(bySubj).forEach(([subj, count]) => assert.strictEqual(count, 16, `Expected 16 books for ${subj}, got ${count}`));

  const report = ctx.NOVA_SIMS_INDEX.getCoverageReport();
  assert.strictEqual(report.total, 128, 'Coverage report total != 128');
  assert.strictEqual(report.registered, 128, `Missing sims: ${report.missing.join(', ')}`);
  assert.strictEqual(report.specified, 128, `Missing topic specifications: ${report.missingSpecs.join(', ')}`);
  assert.strictEqual(report.dualViewCount, 128, `Missing 2D/3D views: ${report.missingViews.join(', ')}`);
  assert.strictEqual(report.uniqueSceneKeys, 128, 'Every simulation must own a distinct scene key');

  console.log('2) Validating topic-specific colour-coded annotations across all 128 modules...');
  assert(ctx.NOVA_ANNOTATIONS && typeof ctx.NOVA_ANNOTATIONS.getAnnotationsForBook === 'function', 'NOVA_ANNOTATIONS missing');
  assert(ctx.NOVA_3D_MODELS && typeof ctx.NOVA_3D_MODELS.pickArchetype === 'function' && typeof ctx.NOVA_3D_MODELS.is3DSupported === 'function', 'NOVA_3D_MODELS missing');
  for (const b of catalog.ALL_BOOKS) {
    const anns = ctx.NOVA_ANNOTATIONS.getAnnotationsForBook(b);
    assert(Array.isArray(anns) && anns.length >= 3, `Expected >=3 annotations on ${b.simId}`);
    for (const a of anns) {
      assert(a.id && a.name && a.color && a.category && a.overview && a.function && a.importance && a.howItWorks, `Incomplete rich panel fields on ${b.simId}/${a.id}`);
      assert(Array.isArray(a.relatedConcepts) && a.relatedConcepts.length >= 1, `Missing relatedConcepts on ${b.simId}/${a.id}`);
      assert(typeof a.nx === 'number' && typeof a.ny === 'number', `Missing anchor coordinates on ${b.simId}/${a.id}`);
    }
    const arch = ctx.NOVA_3D_MODELS.pickArchetype(b.simId, b.subject);
    assert(arch, `Missing archetype for ${b.simId}`);
    const spec = ctx.NOVA_SIMS_INDEX.getSpec(b.simId);
    const mode = ctx.NOVA_3D_MODELS.getMode(b);
    assert(spec && spec.topicSpecific, `Missing topic-specific renderer specification on ${b.simId}`);
    assert.strictEqual(spec.rendererFactory, ctx.NOVA_SIMS[b.simId], `${b.simId} spec must bind its own factory`);
    assert.deepStrictEqual(Array.from(b.visualizationModes || []), ['2d', '3d'], `${b.simId} must expose both visualization modes`);
    assert.strictEqual(spec.mode, 'hybrid', `${b.simId} must register both 2D and 3D views`);
    assert.strictEqual(b.is3D, ctx.NOVA_3D_MODELS.getPreferredMode(b) === '3d', `${b.simId} preferred view mismatch`);
    assert.strictEqual(ctx.NOVA_3D_MODELS.is3DSupported(b), true, `${b.simId} must have a 3D renderer`);
    assert.strictEqual(arch, 'hybrid_3d_2d', `${b.simId} dual-view mapping mismatch`);
  }
  for (const simId of ['bio-07-translation', 'bio-12-photosynthesis', 'bio-13-respiration']) {
    assert.strictEqual(ctx.NOVA_3D_MODELS.getMode(simId), 'hybrid', `${simId} must retain both view modes`);
    assert.strictEqual(ctx.NOVA_3D_MODELS.getPreferredMode(simId), '3d', `${simId} should open on its native 3D view`);
  }
  assert.strictEqual(ctx.NOVA_3D_MODELS.getMode('bio-14-enzyme'), 'hybrid', 'Enzyme kinetics needs a synchronized 3D/2D view');
  const plantAnns = ctx.NOVA_ANNOTATIONS.getAnnotationsForBook(catalog.getById('bio-01'), 'plant');
  assert(plantAnns.some(a => a.id === 'chloro') && plantAnns.some(a => a.id === 'mito'), 'Cell annotations missing plant chloroplasts/mitochondria');

  console.log('   Mounting every generic 3D companion and exercising live sync/render...');
  {
    const kit = ctx.SimKit;
    const realMountThreeScene = kit.mountThreeScene;
    kit.mountThreeScene = async (_stage, setupScene) => {
      const scene = new THREE.Scene();
      const model = setupScene(THREE, scene);
      return {
        scene,
        camera: new THREE.PerspectiveCamera(44, 1, 0.1, 260),
        renderer: { render() {} },
        updateCamera() {},
        registerAnnotationTarget() {}
      };
    };
    let mountedCount = 0;
    try {
      for (const b of catalog.ALL_BOOKS) {
        const ctrl = await ctx.NOVA_3D_MODELS.mountForSimulation(makeEl('div'), b);
        if (!ctrl) continue; // These chapters own a separately authored native Three.js scene.
        assert(ctrl.scene && ctrl.scene.children.length > 0, `3D scene is empty on ${b.simId}`);
        const sampleSim = ctx.NOVA_SIMS[b.simId]({
          book: b, stageWrap: makeEl('div'), graphWrap: makeEl('div'), ctrlWrap: makeEl('div'), badge: makeEl('div'),
          setBadge() {}, onRunState() {}, selectAnnotation() {}, notifyChange() {}
        });
        const snap = sampleSim.getSnapshot();
        sampleSim.destroy?.();
        ctrl.sync(snap, 0.05);
        for (let frame = 1; frame < 30; frame++) ctrl.sync(snap, 0.05);
        ctrl.renderFrame();
        assert(Number.isFinite(ctrl.modelProgress), `3D playback progress invalid on ${b.simId}`);
        assert(ctrl.playbackTargets?.length > 0, `3D chapter has no playback-linked component on ${b.simId}`);
        const playedScales = ctrl.playbackTargets.map(({ target }) => target.scale.x);
        assert(playedScales.some((scale, i) => Math.abs(scale - ctrl.playbackTargets[i].baseScale.x) > 1e-4), `3D playback did not animate a component on ${b.simId}`);
        ctrl.sync(snap, 0); // A paused frame must not keep changing the scene.
        const pausedScales = ctrl.playbackTargets.map(({ target }) => target.scale.x);
        assert.deepStrictEqual(pausedScales, playedScales, `3D playback moved while paused on ${b.simId}`);
        mountedCount++;
      }
    } finally {
      kit.mountThreeScene = realMountThreeScene;
    }
    assert(mountedCount >= 100, `Expected generic 3D companions for at least 100 chapters, got ${mountedCount}`);
    console.log(`   Generic 3D companion sync/render passed for ${mountedCount} chapters.`);
  }

  console.log('   Checking 3D camera zoom and view-angle controls...');
  {
    const kit = ctx.SimKit;
    const previous = {
      THREE: ctx.THREE,
      THREE_OrbitControls: ctx.THREE_OrbitControls,
      THREE_Bloom: ctx.THREE_Bloom,
      createElement: ctx.document.createElement,
      addEventListener: ctx.addEventListener,
      removeEventListener: ctx.removeEventListener
    };
    const testThree = Object.create(THREE);
    Object.defineProperty(testThree, 'WebGLRenderer', { configurable: true, writable: true, value: class {
      constructor() {
        this.domElement = makeEl('canvas');
        this.domElement.removeEventListener = () => {};
        this.shadowMap = {};
      }
      setPixelRatio() {}
      setSize() {}
      render() {}
      dispose() {}
      forceContextLoss() {}
    }});
    class MockOrbitControls {
      constructor(camera) {
        this.camera = camera;
        this.target = new testThree.Vector3();
        this.enableRotate = false;
        this.enableZoom = false;
      }
      addEventListener() {}
      update() { this.camera.lookAt(this.target); }
      dispose() {}
    }
    ctx.THREE = testThree;
    ctx.THREE_OrbitControls = MockOrbitControls;
    ctx.THREE_Bloom = {};
    ctx.addEventListener = () => {};
    ctx.removeEventListener = () => {};
    ctx.document.createElement = (tag) => {
      const el = makeEl(tag);
      if (tag === 'canvas') {
        const get2dContext = el.getContext.bind(el);
        el.getContext = (kind) => kind === 'webgl2' ? {} : get2dContext(kind);
      }
      return el;
    };
    try {
      const ctrl = await kit.mountThreeScene(makeEl('div'), (_three, scene) => {
        scene.add(new testThree.Mesh(new testThree.SphereGeometry(0.5), new testThree.MeshStandardMaterial()));
        return {};
      }, { radius: 6 });
      assert(ctrl, 'Expected 3D camera controller to mount');
      assert.strictEqual(ctrl.controls.enableRotate, true, '3D rotation must be enabled');
      assert.strictEqual(ctrl.controls.enableZoom, true, '3D zoom must be enabled');
      const initialDistance = ctrl.camera.position.distanceTo(ctrl.controls.target);
      ctrl.zoomBy(0.82);
      const zoomedDistance = ctrl.camera.position.distanceTo(ctrl.controls.target);
      assert(zoomedDistance < initialDistance, 'Zoom-in control must reduce camera distance');
      const beforeTopView = ctrl.camera.position.clone();
      ctrl.setView('top');
      ctrl.updateCamera();
      assert(ctrl.camera.position.distanceTo(beforeTopView) > 0.1, 'Camera angle preset must change the camera position');
      ctrl.dispose();
      console.log('   3D zoom and camera-angle controls passed.');
    } finally {
      ctx.THREE = previous.THREE;
      ctx.THREE_OrbitControls = previous.THREE_OrbitControls;
      ctx.THREE_Bloom = previous.THREE_Bloom;
      ctx.document.createElement = previous.createElement;
      if (previous.addEventListener === undefined) delete ctx.addEventListener;
      else ctx.addEventListener = previous.addEventListener;
      if (previous.removeEventListener === undefined) delete ctx.removeEventListener;
      else ctx.removeEventListener = previous.removeEventListener;
    }
  }

  console.log('3) Instantiating, stepping, rendering, checking snapshots, and disposing all 128 simulation modules...');
  const verifiedSimIds = [];
  const stalledPlaybackIds = [];
  const noRenderPlaybackIds = [];
  for (const b of catalog.ALL_BOOKS) {
    const factory = ctx.NOVA_SIMS[b.simId];
    assert(typeof factory === 'function', `No engine factory for ${b.simId}`);
    const stageWrap = makeEl('div');
    const graphWrap = makeEl('div');
    const ctrlWrap = makeEl('div');
    const badge = makeEl('div');
    const simCtx = {
      book: b,
      stageWrap,
      graphWrap,
      ctrlWrap,
      badge,
      setBadge(txt) { badge.textContent = txt; },
      onRunState() {},
      selectAnnotation() {},
      notifyChange() {}
    };
    const eng = factory(simCtx);
    assert(eng && typeof eng.step === 'function' && typeof eng.tick === 'function' && typeof eng.getSnapshot === 'function', `Incomplete engine API on ${b.simId}`);

    const playStart = JSON.stringify(eng.getSnapshot());
    const drawStart = makeEl.getDrawCallCount();
    // Let slower staged processes (for example translation initiation) reach their first visible update.
    for (let frame = 0; frame < 24; frame++) eng.tick(0.05);
    const playEnd = JSON.stringify(eng.getSnapshot());
    if (playEnd === playStart) stalledPlaybackIds.push(b.simId);
    if (makeEl.getDrawCallCount() === drawStart) noRenderPlaybackIds.push(b.simId);
    eng.step(0.05);
    eng.step(0.05);
    eng.resize();
    eng.render();

    const snap = eng.getSnapshot();
    assert(snap && Array.isArray(snap.metrics) && snap.metrics.length >= 2, `Missing snapshot metrics on ${b.simId}`);
    assert(typeof snap.challengePassed === 'boolean', `challengePassed must be boolean on ${b.simId}`);
    for (const m of snap.metrics) {
      const valStr = String(m.value);
      assert(!valStr.includes('NaN') && !valStr.includes('undefined'), `Invalid metric readout "${m.label}: ${valStr}" in ${b.simId}`);
    }

    // Exercise all interactive controls built in ctrlWrap (inputs, selects, toggles, buttons)
    const ctrls = ctrlWrap._collectControls();
    for (const c of ctrls) {
      if (c.kind === 'button') {
        assert(c.el.textContent && c.el.textContent.trim().length > 0, `Blank button label in ${b.simId}`);
        c.el._trigger('click');
      } else if (c.kind === 'input') {
        c.el.checked = !c.el.checked;
        c.el._trigger('input');
        c.el._trigger('change');
      } else if (c.kind === 'select') {
        c.el._trigger('change');
      }
    }

    // Exercise reset and destroy
    eng.reset();
    const snapAfterReset = eng.getSnapshot();
    assert(snapAfterReset && snapAfterReset.metrics.length >= 2, `Snapshot failed after reset on ${b.simId}`);
    eng.destroy();
    verifiedSimIds.push(b.simId);
  }
  console.log(`   Verified all ${verifiedSimIds.length}/128 simulation engines cleanly!`);
  console.log(`   Simulation snapshot changed during playback in ${verifiedSimIds.length - stalledPlaybackIds.length}/128 engines (some simulations render motion without changing summary metrics).`);
  console.log(`   No visible canvas draw during playback in ${noRenderPlaybackIds.length}/128 engines: ${noRenderPlaybackIds.join(', ') || 'none'}`);
  assert.strictEqual(noRenderPlaybackIds.length, 0, `Play must visibly update every simulation: ${noRenderPlaybackIds.join(', ')}`);

  console.log('4) Testing progressive wave playback (MAT-04/MAT-05) & organelle picking (BIO-01)...');
  {
    const mkCtx = (b) => ({ book: b, stageWrap: makeEl('div'), graphWrap: makeEl('div'), ctrlWrap: makeEl('div'), badge: makeEl('div'), setBadge() {}, onRunState() {}, selectAnnotation() {}, notifyChange() {} });
    // MAT-05 progressive wave
    const waveEng = ctx.NOVA_SIMS['mat-05-waves'](mkCtx(catalog.getById('mat-05')));
    assert.strictEqual(waveEng.getSnapshot().timeline.progress, 0, 'MAT-05 must start at x=0 empty wave');
    waveEng.step(0.05);
    assert(waveEng.getSnapshot().timeline.progress > 0, 'MAT-05 step must advance playhead');
    waveEng.seek(1.0);
    assert.strictEqual(waveEng.getSnapshot().finished, true, 'MAT-05 at x=2pi must mark finished=true');
    waveEng.reset();
    assert.strictEqual(waveEng.getSnapshot().timeline.progress, 0, 'MAT-05 reset must return to x=0');
    waveEng.destroy();

    // MAT-04 3D/2D unit circle progression & synchronized waves
    const ucEng = ctx.NOVA_SIMS['mat-04-unitcircle'](mkCtx(catalog.getById('mat-04')));
    assert.strictEqual(ucEng.getSnapshot().timeline.progress, 0, 'MAT-04 must begin at 0 degrees');
    ucEng.seek(0.375); // 135 deg
    assert.strictEqual(ucEng.getSnapshot().challengePassed, true, 'MAT-04 at 135 deg must satisfy challenge');
    ucEng.reset();
    assert.strictEqual(ucEng.getSnapshot().timeline.progress, 0, 'MAT-04 reset must return to 0 deg');
    ucEng.destroy();

    // PHY-01 paused t=0 initial state, seek scrubbing, RK4 drag prediction, auto-framing & HUD metrics
    const projCtrlWrap = makeEl('div');
    const projEng = ctx.NOVA_SIMS['phy-01-projectile']({
      book: catalog.getById('phy-01'),
      stageWrap: makeEl('div'),
      graphWrap: makeEl('div'),
      ctrlWrap: projCtrlWrap,
      badge: makeEl('div'),
      setBadge() {}, onRunState() {}, selectAnnotation() {}, notifyChange() {}
    });
    const pSnap0 = projEng.getSnapshot();
    assert(Array.isArray(pSnap0.hudMetrics) && pSnap0.hudMetrics.length >= 5, 'PHY-01 missing hudMetrics');
    assert.strictEqual(pSnap0.timeline?.progress, 0, 'PHY-01 must start paused at timeline progress 0');
    const t0 = pSnap0.hudMetrics.find(h => h.id === 't')?.value;
    const vy0 = parseFloat(pSnap0.hudMetrics.find(h => h.id === 'vy')?.value);
    const idealPeak0 = parseFloat(pSnap0.hudMetrics.find(h => h.id === 'maxh')?.value);
    const idealRange0 = parseFloat(pSnap0.hudMetrics.find(h => h.id === 'range')?.value);
    assert.strictEqual(t0, '0.00 s', 'PHY-01 must start paused at t = 0.00 s');
    projEng.step(0.2);
    const pSnap1 = projEng.getSnapshot();
    const t1 = pSnap1.hudMetrics.find(h => h.id === 't')?.value;
    const vy1 = parseFloat(pSnap1.hudMetrics.find(h => h.id === 'vy')?.value);
    assert.notStrictEqual(t1, '0.00 s', 'PHY-01 time HUD must advance on step');
    assert(vy1 < vy0, 'PHY-01 Vy HUD must decrease under gravity on step');

    projEng.seek(0.5);
    const pSnapMid = projEng.getSnapshot();
    assert(pSnapMid.timeline.progress > 0.4 && pSnapMid.timeline.progress < 0.6, 'PHY-01 seek(0.5) must move playhead to mid-flight');
    projEng.seek(1.0);
    const pSnapEnd = projEng.getSnapshot();
    assert.strictEqual(pSnapEnd.finished, true, 'PHY-01 seek(1.0) must land projectile cleanly');

    assert.strictEqual(projCtrlWrap.children.length, 5, 'PHY-01 expected 4 range sliders + 1 drag toggle rows');
    const dragToggleEl = projCtrlWrap.children[4].querySelector('input');
    dragToggleEl.checked = true;
    dragToggleEl._trigger('change');
    const pSnapDrag = projEng.getSnapshot();
    assert.strictEqual(pSnapDrag.inputs.drag, true, 'PHY-01 toggle must enable air drag');
    const dragPeak = parseFloat(pSnapDrag.hudMetrics.find(h => h.id === 'maxh')?.value);
    const dragRange = parseFloat(pSnapDrag.hudMetrics.find(h => h.id === 'range')?.value);
    assert(dragPeak < idealPeak0 && dragRange < idealRange0, `PHY-01 drag prediction must reduce peak & range (${dragPeak}/${dragRange} vs ${idealPeak0}/${idealRange0})`);

    // Extreme high speed (v0=45) + Moon gravity (g=1.6) must stay cleanly bounded inside 3D framing
    const v0Input = projCtrlWrap.children[0].querySelector('input');
    const gInput = projCtrlWrap.children[3].querySelector('input');
    v0Input.value = '45'; v0Input._trigger('input');
    gInput.value = '1.6'; gInput._trigger('input');
    projEng.seek(0.5);
    const pSnapExtreme = projEng.getSnapshot();
    for (const hm of pSnapExtreme.hudMetrics) {
      if (Array.isArray(hm.anchor3d)) {
        assert(Number.isFinite(hm.anchor3d[0]) && Math.abs(hm.anchor3d[0]) <= 5.5, `PHY-01 anchor3d X escaped viewport: ${hm.anchor3d[0]}`);
        assert(Number.isFinite(hm.anchor3d[1]) && Math.abs(hm.anchor3d[1]) <= 4.0, `PHY-01 anchor3d Y escaped viewport: ${hm.anchor3d[1]}`);
      }
    }

    projEng.reset();
    assert.strictEqual(projEng.getSnapshot().hudMetrics.find(h => h.id === 't')?.value, '0.00 s');
    projEng.destroy();

    // Shared 2D graph helper must keep computed curves empty at t=0 and reveal
    // actual supplied samples progressively as scientific playback advances.
    function graphStrokeCounts(progress) {
      let pathPoints = 0;
      const strokes = [];
      const gradient = () => ({ addColorStop() {} });
      const graphCtx = {
        fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: 'left',
        globalAlpha: 1, shadowBlur: 0, shadowColor: '',
        save() {}, restore() {}, fillRect() {}, strokeRect() {}, fillText() {},
        setLineDash() {}, arc() {}, fill() {},
        createLinearGradient: gradient, createRadialGradient: gradient,
        beginPath() { pathPoints = 0; }, moveTo() { pathPoints++; }, lineTo() { pathPoints++; },
        stroke() { strokes.push(pathPoints); }
      };
      ctx.NOVA_GRAPH_PROGRESS = progress;
      ctx.SimKit.drawLineSeries(graphCtx, 500, 200, [{ label: 'model output', color: '#FF873D', points: Array.from({ length: 21 }, (_, i) => ({ x: i, y: Math.sin(i / 3) })) }], { xMin: 0, xMax: 20, yMin: -1, yMax: 1 });
      return Math.max(0, ...strokes);
    }
    const graphAtStart = graphStrokeCounts(0);
    const graphAtQuarter = graphStrokeCounts(0.25);
    const graphAtEnd = graphStrokeCounts(1);
    assert(graphAtQuarter > graphAtStart && graphAtEnd > graphAtQuarter, 'shared line graphs must construct progressively from the initial axes');

    // PHY-16 P–V cycle starts at its physical (non-origin) state, then traces
    // the cycle and stops at completion instead of looping over a full curve.
    const thermoEng = ctx.NOVA_SIMS['phy-16-thermo'](mkCtx(catalog.getById('phy-16')));
    const thermoStart = thermoEng.getSnapshot();
    assert.strictEqual(thermoStart.timeline.progress, 0, 'PHY-16 P–V curve must start empty at progress zero');
    assert.strictEqual(thermoStart.metrics.find(m => m.label === 'Current Volume V')?.value, '1.00 m³', 'PHY-16 must retain the real initial volume');
    const initialPressure = parseFloat(thermoStart.metrics.find(m => m.label === 'Current Pressure P')?.value);
    assert(initialPressure > 0, 'PHY-16 must retain the real initial pressure instead of forcing the marker to the origin');
    thermoEng.step(1);
    assert(thermoEng.getSnapshot().timeline.progress > 0, 'PHY-16 step must advance the traced P–V path');
    thermoEng.step(10);
    assert.strictEqual(thermoEng.getSnapshot().timeline.progress, 1, 'PHY-16 must stop at the complete cycle');
    assert.strictEqual(thermoEng.getSnapshot().finished, true, 'PHY-16 must report the completed cycle');
    thermoEng.reset();
    assert.strictEqual(thermoEng.getSnapshot().timeline.progress, 0, 'PHY-16 reset must clear the traced cycle');
    thermoEng.destroy();

    assert.strictEqual(typeof ctx.SimKit.addPerspectiveGrid, 'function', 'SimKit.addPerspectiveGrid required');
    assert.strictEqual(typeof ctx.SimKit.createGlowOrb, 'function', 'SimKit.createGlowOrb required');
    assert.strictEqual(typeof ctx.SimKit.createDynamicGlowTrail, 'function', 'SimKit.createDynamicGlowTrail required');

    // BIO-01 organelle click selection
    const cellEng = ctx.NOVA_SIMS['bio-01-cell'](mkCtx(catalog.getById('bio-01')));
    cellEng.onSelectAnnotation('mito');
    assert.strictEqual(cellEng.getSnapshot().inputs.selected, 'mito', 'BIO-01 annotation pick must select Mitochondria');
    cellEng.destroy();

    // Strict zero-autoplay & progressive progression verification
    for (const progId of ['mat-02', 'mat-03', 'mat-12', 'mat-13', 'bio-05']) {
      const b = catalog.getById(progId);
      const eng = ctx.NOVA_SIMS[b.simId](mkCtx(b));
      assert.strictEqual(eng.getSnapshot().timeline.progress, 0, `${b.simId} must start paused at progress=0`);
      eng.step(0.05);
      assert(eng.getSnapshot().timeline.progress > 0, `${b.simId} step must advance from 0`);
      eng.reset();
      assert.strictEqual(eng.getSnapshot().timeline.progress, 0, `${b.simId} reset must return to progress=0`);
      eng.destroy();
    }

    // BIO-16 neuron must start paused at resting -70 mV (zero autoplay spike on load)
    const neuEng = ctx.NOVA_SIMS['bio-16-neuron'](mkCtx(catalog.getById('bio-16')));
    assert.strictEqual(neuEng.getSnapshot().metrics[0].value, '-70.0 mV', 'BIO-16 must start paused at -70.0 mV');
    neuEng.tick(0.08);
    assert(neuEng.getSnapshot().metrics[0].value !== '-70.0 mV', 'BIO-16 Play/tick must fire stimulus pulse');
    neuEng.reset();
    assert.strictEqual(neuEng.getSnapshot().metrics[0].value, '-70.0 mV', 'BIO-16 reset must return to -70.0 mV');
    neuEng.destroy();

    // Upgraded mitosis/meiosis timeline seek & heart/waves verification
    const mitoEng = ctx.NOVA_SIMS['bio-03-mitosis'](mkCtx(catalog.getById('bio-03')));
    mitoEng.seek(0.55);
    assert.strictEqual(mitoEng.getSnapshot().challengePassed, true, 'BIO-03 seek to Metaphase must satisfy challenge');
    mitoEng.destroy();
  }
  return verifiedSimIds;
}

async function reqJson(baseUrl, method, reqPath, body, cookie) {
  const url = new URL(reqPath, baseUrl);
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(url, {
      method,
      headers: {
        ...(payload ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) } : {}),
        ...(cookie ? { Cookie: cookie } : {})
      }
    }, res => {
      let raw = '';
      res.on('data', chunk => { raw += chunk; });
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch {}
        resolve({ status: res.statusCode, headers: res.headers, raw, json });
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function testFullStackServer() {
  console.log('5) Testing Express backend APIs, Auth, SQLite Persistence, Quiz Grading, Tutor & Teacher Lab...');
  const tempDbPath = path.join(ROOT, 'data', 'verify_test.db');
  const prevSqlPath = process.env.SQLITE_PATH;
  [tempDbPath, `${tempDbPath}-wal`, `${tempDbPath}-shm`].forEach(p => { if (fs.existsSync(p)) fs.unlinkSync(p); });
  process.env.SQLITE_PATH = tempDbPath;

  const { createApp } = require(path.join(ROOT, 'server.js'));
  const app = createApp();
  const server = await new Promise(resolve => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  try {
    // Health & allowlisted static security checks
    const health = await reqJson(baseUrl, 'GET', '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.json.booksCount, 128);
    assert.strictEqual(health.json.subjectsCount, 8);

    const home = await reqJson(baseUrl, 'GET', '/');
    assert.strictEqual(home.status, 200);
    assert(home.raw.includes('NOVA AI'), 'Homepage missing NOVA AI');

    const threeVendor = await reqJson(baseUrl, 'GET', '/vendor/three/three.module.js');
    assert.strictEqual(threeVendor.status, 200, 'Expected Three.js vendor module to be served');

    const orbitVendor = await reqJson(baseUrl, 'GET', '/vendor/three-addons/controls/OrbitControls.js');
    assert.strictEqual(orbitVendor.status, 200, 'Expected OrbitControls addon module to be served');

    const bloomVendor = await reqJson(baseUrl, 'GET', '/vendor/three-addons/postprocessing/UnrealBloomPass.js');
    assert.strictEqual(bloomVendor.status, 200, 'Expected UnrealBloomPass postprocessing module to be served');

    for (const forbiddenPath of ['/server.js', '/package.json', '/prisma/schema.prisma', '/data/nova.db', '/server/db.js']) {
      const r = await reqJson(baseUrl, 'GET', forbiddenPath);
      assert.strictEqual(r.status, 404, `Sensitive path ${forbiddenPath} must not be publicly served!`);
    }

    // Subjects & Filtered Catalog API
    const subjs = await reqJson(baseUrl, 'GET', '/api/subjects');
    assert.strictEqual(subjs.json.subjects.length, 8);

    const phyBooks = await reqJson(baseUrl, 'GET', '/api/books?subject=Physics&limit=20');
    assert.strictEqual(phyBooks.json.total, 16);
    assert.strictEqual(phyBooks.json.books.length, 16);

    const bookDetail = await reqJson(baseUrl, 'GET', '/api/books/phy-01');
    assert.strictEqual(bookDetail.status, 200);
    assert(bookDetail.json.book.quiz.length >= 5);

    // Student Auth
    const stuEmail = `student_${Date.now()}@nova.edu`;
    const regStu = await reqJson(baseUrl, 'POST', '/api/auth/register', {
      name: 'Riya Verma', email: stuEmail, password: 'Password123', role: 'STUDENT'
    });
    assert.strictEqual(regStu.status, 201);
    const stuCookie = regStu.headers['set-cookie'][0].split(';')[0];

    // Verify duplicate registration & bad login rejected cleanly
    const dupReg = await reqJson(baseUrl, 'POST', '/api/auth/register', { name: 'Dup', email: stuEmail, password: 'Password123' });
    assert.strictEqual(dupReg.status, 409);
    const badLogin = await reqJson(baseUrl, 'POST', '/api/auth/login', { email: stuEmail, password: 'wrong' });
    assert.strictEqual(badLogin.status, 401);

    // Role isolation: student cannot create teacher assignment
    const forbidTeacher = await reqJson(baseUrl, 'POST', '/api/teacher/assignments', {
      bookId: 'phy-01', title: 'Illegal', instructions: 'Not allowed'
    }, stuCookie);
    assert.strictEqual(forbidTeacher.status, 403);

    // Student saves shelf book, records progress, saves experiment, takes quiz
    const saveShelf = await reqJson(baseUrl, 'POST', '/api/shelf', { bookId: 'phy-01' }, stuCookie);
    assert.strictEqual(saveShelf.status, 200);

    const prog = await reqJson(baseUrl, 'POST', '/api/progress', {
      bookId: 'phy-01', viewedIntro: true, ranSimulation: true, challengeCompleted: true
    }, stuCookie);
    assert.strictEqual(prog.status, 200);
    assert.strictEqual(prog.json.completionPct, 80);
    const afterPassiveProgress = await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie);
    assert.strictEqual(afterPassiveProgress.json.dashboard.profile.xpTotal, 0, 'Opening/running a book and legacy progress flags must not award XP');
    assert.strictEqual(afterPassiveProgress.json.dashboard.profile.currentStreak, 0, 'Passive progress must not start a learning streak');
    assert.strictEqual(afterPassiveProgress.json.dashboard.dailyGoal.progress, 0, 'Passive progress must not count toward the daily learning goal');

    const exp = await reqJson(baseUrl, 'POST', '/api/experiments', {
      bookId: 'phy-01', inputs: { v0: 25, angle: 40 }, metrics: [{ label: 'Range', value: '60.4m' }], challengePassed: true
    }, stuCookie);
    assert.strictEqual(exp.status, 201);
    assert(exp.json.rewards.some(reward => reward.xp === 30), 'First saved experiment should award its one-time reward');
    const xpAfterExperiment = (await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie)).json.dashboard.profile.xpTotal;
    const expAgain = await reqJson(baseUrl, 'POST', '/api/experiments', {
      bookId: 'phy-01', inputs: { v0: 30, angle: 45 }, metrics: [{ label: 'Range', value: '91.7m' }], challengePassed: true
    }, stuCookie);
    assert.strictEqual(expAgain.status, 201);
    assert.strictEqual((await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie)).json.dashboard.profile.xpTotal, xpAfterExperiment,
      'Repeated experiment snapshots must not farm first-experiment XP');

    // Compute perfect answers against bookDetail to verify server-side grading
    const correctAns = bookDetail.json.book.quiz.map(q => q.correctIndex);
    const incompleteQuiz = await reqJson(baseUrl, 'POST', '/api/quizzes/attempt', {
      bookId: 'phy-01', answers: correctAns.slice(0, -1)
    }, stuCookie);
    assert.strictEqual(incompleteQuiz.status, 400, 'Incomplete quizzes must be rejected before XP is awarded');
    const quizSub = await reqJson(baseUrl, 'POST', '/api/quizzes/attempt', {
      bookId: 'phy-01', answers: correctAns, score: 0
    }, stuCookie);
    assert.strictEqual(quizSub.status, 201);
    assert.strictEqual(quizSub.json.score, correctAns.length);
    assert.strictEqual(quizSub.json.passed, true);

    const phyBook = bookDetail.json.book;
    const firstObjective = await reqJson(baseUrl, 'POST', '/api/objectives/complete', {
      bookId: 'phy-01', objectiveIndex: 0
    }, stuCookie);
    assert.strictEqual(firstObjective.status, 200);
    assert(firstObjective.json.rewards.some(reward => reward.xp === 25), 'A learning objective should award XP');
    assert(firstObjective.json.rewards.some(reward => reward.reason === 'Daily learning goal completed'), 'Third unique activity should complete the daily goal');
    const xpAfterFirstObjective = (await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie)).json.dashboard.profile.xpTotal;
    const duplicateObjective = await reqJson(baseUrl, 'POST', '/api/objectives/complete', {
      bookId: 'phy-01', objectiveIndex: 0
    }, stuCookie);
    assert.strictEqual(duplicateObjective.json.alreadyCompleted, true);
    assert.strictEqual((await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie)).json.dashboard.profile.xpTotal, xpAfterFirstObjective,
      'Duplicate objective requests must not award XP twice');
    for (let index = 1; index < phyBook.edu.objectives.length; index++) {
      const completion = await reqJson(baseUrl, 'POST', '/api/objectives/complete', { bookId: 'phy-01', objectiveIndex: index }, stuCookie);
      assert.strictEqual(completion.status, 200);
    }
    const objectiveDashboard = await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie);
    assert.strictEqual(objectiveDashboard.json.dashboard.stats.booksCompleted, 1);
    assert(objectiveDashboard.json.dashboard.achievements.some(item => item.code === 'first-chapter' && item.unlocked), 'Objective achievement should unlock from objective completion');
    assert(objectiveDashboard.json.dashboard.profile.currentStreak >= 1);
    assert.strictEqual(objectiveDashboard.json.dashboard.dailyGoal.completed, true);

    const privateLeaderboard = await reqJson(baseUrl, 'GET', '/api/leaderboard?period=weekly', null, stuCookie);
    assert.strictEqual(privateLeaderboard.json.currentEntry, null, 'Leaderboard profile should stay hidden until opt-in');
    assert.strictEqual(privateLeaderboard.json.entries.length, 0, 'No synthetic public leaderboard rows should be returned');
    const preferences = await reqJson(baseUrl, 'POST', '/api/gamification/preferences', {
      publicName: 'Riya V.', avatar: '🧠', timezone: 'Asia/Kolkata', leaderboardOptIn: true, notificationsEnabled: true
    }, stuCookie);
    assert.strictEqual(preferences.status, 200);
    const publicLeaderboard = await reqJson(baseUrl, 'GET', '/api/leaderboard?period=weekly&search=Riya', null, stuCookie);
    assert.strictEqual(publicLeaderboard.json.entries.length, 1, 'Leaderboard search should return the opted-in student');
    assert.strictEqual(publicLeaderboard.json.entries[0].displayName, 'Riya V.');
    assert(!Object.prototype.hasOwnProperty.call(publicLeaderboard.json.entries[0], 'email'), 'Leaderboard must not expose email addresses');
    const subjectLeaderboard = await reqJson(baseUrl, 'GET', '/api/leaderboard?period=subject&subject=Physics', null, stuCookie);
    assert.strictEqual(subjectLeaderboard.json.entries.length, 1, 'Subject leaderboard should use actual Physics XP');

    const dash = await reqJson(baseUrl, 'GET', '/api/dashboard', null, stuCookie);
    assert(dash.json.shelfBookIds.includes('phy-01'));
    assert(dash.json.experiments.length === 2, 'All saved experiment snapshots should remain in the notebook');
    assert(dash.json.quizzes[0].score === correctAns.length);
    assert(dash.json.progress[0].completionPct === 100);
    assert(dash.json.gamification.achievements.some(a => a.code === 'first-chapter' && a.unlocked), 'Expected objective achievement in student dashboard');

    // NOVA AI Tutor (fallback without GEMINI_API_KEY) + level normalization + label/playback context
    const tutor = await reqJson(baseUrl, 'POST', '/api/tutor', {
      bookId: 'phy-01', mode: 'formula', learningLevel: 'Beginner',
      inputs: { v0: 25, angle: 40 }, results: [{ label: 'Range', value: '60.4m' }]
    });
    assert.strictEqual(tutor.status, 200);
    assert(tutor.json.reply && tutor.json.reply.includes('Projectile Motion'));
    assert(tutor.json.reply.includes('two separate timers'), 'Expected beginner level tier text in Tutor reply');
    assert(['fallback', 'gemini'].includes(tutor.json.source));

    const mitoTutor = await reqJson(baseUrl, 'POST', '/api/tutor', {
      bookId: 'bio-01', mode: 'annotation', learningLevel: 'Intermediate',
      question: 'Why is mitochondria important?',
      selectedAnnotation: {
        name: 'Mitochondria',
        category: 'Cellular Bioenergetics',
        overview: 'Bean-shaped double-membrane organelle with inner cristae.',
        function: 'Produces ATP through cellular respiration.',
        importance: 'Powers active transport and biosynthesis.',
        howItWorks: 'H+ flow through ATP synthase phosphorylates ADP into ATP.',
        relatedConcepts: ['Krebs Cycle', 'ATP Synthase']
      },
      inputs: { type: 'animal', activity: 1.0 },
      results: [{ label: 'Selected Organelle', value: 'Mitochondria' }]
    });
    assert.strictEqual(mitoTutor.status, 200);
    assert(mitoTutor.json.reply.includes('Mitochondria') && mitoTutor.json.reply.includes('ATP') && mitoTutor.json.reply.includes('How It Works'));

    const sineTutor = await reqJson(baseUrl, 'POST', '/api/tutor', {
      bookId: 'mat-05', mode: 'question', learningLevel: 'Beginner',
      question: 'Why does the sine graph start from zero?',
      playback: { running: false, speed: 1, progress: 0, timeLabel: 'x = 0.00 rad' },
      inputs: { A: 1.5, B: 1.0, phiDeg: 0, D: 0 },
      results: [{ label: 'Playhead x', value: '0.00 rad' }]
    });
    assert.strictEqual(sineTutor.status, 200);
    assert(sineTutor.json.reply.includes('sin(0) = 0'));

    // Teacher workflow end-to-end
    const tEmail = `prof_${Date.now()}@nova.edu`;
    const regT = await reqJson(baseUrl, 'POST', '/api/auth/register', {
      name: 'Prof. Mehta', email: tEmail, password: 'TeacherPass99', role: 'TEACHER'
    });
    assert.strictEqual(regT.status, 201);
    const tCookie = regT.headers['set-cookie'][0].split(';')[0];

    const createdAssign = await reqJson(baseUrl, 'POST', '/api/teacher/assignments', {
      bookId: 'cs-01', title: 'Sorting Bench Lab', instructions: 'Compare Merge vs Bubble on reversed N=40 array.'
    }, tCookie);
    assert.strictEqual(createdAssign.status, 201);
    const joinCode = createdAssign.json.assignment.joinCode;
    const assignId = createdAssign.json.assignment.id;

    // Student joins & submits
    const joinRes = await reqJson(baseUrl, 'POST', '/api/student/assignments/join', { joinCode }, stuCookie);
    assert.strictEqual(joinRes.status, 200);
    const classLeaderboard = await reqJson(baseUrl, 'GET', `/api/leaderboard?period=class&assignmentId=${encodeURIComponent(assignId)}`, null, stuCookie);
    assert.strictEqual(classLeaderboard.status, 200);
    assert.strictEqual(classLeaderboard.json.entries.length, 1, 'Class ranking should use actual assignment membership');
    const subRes = await reqJson(baseUrl, 'POST', `/api/student/assignments/${assignId}/submit`, {
      notes: 'Merge sort used 180 comparisons vs 780 for Bubble sort.', quizScore: '5/5', experimentId: exp.json.id
    }, stuCookie);
    assert.strictEqual(subRes.status, 200);

    // Teacher views submissions & grades
    const tList = await reqJson(baseUrl, 'GET', '/api/teacher/assignments', null, tCookie);
    const subId = tList.json.assignments[0].submissions[0].id;
    const gradeRes = await reqJson(baseUrl, 'POST', `/api/teacher/submissions/${subId}/feedback`, {
      grade: 'A+', feedback: 'Excellent quantitative comparison of O(N log N) vs O(N^2).'
    }, tCookie);
    assert.strictEqual(gradeRes.status, 200);

    const stuAssigns = await reqJson(baseUrl, 'GET', '/api/student/assignments', null, stuCookie);
    assert.strictEqual(stuAssigns.json.assignments[0].grade, 'A+');
    assert.strictEqual(stuAssigns.json.assignments[0].status, 'GRADED');

    const readNotifications = await reqJson(baseUrl, 'POST', '/api/gamification/notifications/read', {}, stuCookie);
    assert.strictEqual(readNotifications.status, 200);
    const clearedDash = await reqJson(baseUrl, 'GET', '/api/gamification/dashboard', null, stuCookie);
    assert.strictEqual(clearedDash.json.dashboard.notificationCount, 0, 'Student should be able to mark reward notifications read');

    console.log('   Express APIs, auth/RBAC, server-validated XP, streaks, achievement, privacy and leaderboards, Tutor & Teacher workflows passed!');
  } finally {
    await new Promise(resolve => server.close(resolve));
    if (prevSqlPath === undefined) delete process.env.SQLITE_PATH;
    else process.env.SQLITE_PATH = prevSqlPath;
    // Note: DatabaseSync keeps file handle until GC or process exit, clean up best-effort
    setTimeout(() => {
      [tempDbPath, `${tempDbPath}-wal`, `${tempDbPath}-shm`].forEach(p => {
        try { if (fs.existsSync(p)) fs.unlinkSync(p); } catch {}
      });
    }, 50);
  }
}

function testLandingAndHeroDesign() {
  console.log('\n[3/3] Verifying locked Hero, landing sections, orange sliders & index.html script...');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'css', 'workspace.css'), 'utf8');
  const requiredHeroTokens = [
    'id="novaHeroViewport"',
    'id="hero"',
    'class="headline"',
    'id="miniBook"',
    'id="stage"',
    'id="shadows"',
    'id="novaLandingSections"',
    'id="nlProblemSection"',
    'id="nlCapabilitiesSection"',
    'id="nlDisciplinesSection"',
    'id="nlWorkflowSection"',
    'id="nlClosingSection"'
  ];
  requiredHeroTokens.forEach(tok => assert(html.includes(tok), `Missing token in index.html: ${tok}`));

  const subjectCardsCount = (html.match(/data-nl-subject="/g) || []).length;
  assert.strictEqual(subjectCardsCount, 8, `Expected 8 discipline cards in Section 03, found ${subjectCardsCount}`);
  assert(css.includes('::-webkit-slider-runnable-track') && css.includes('::-webkit-slider-thumb'), 'Missing custom orange neon slider CSS');
  assert(css.includes('.nova-landing') && css.includes('body.nova-scrolled'), 'Missing landing section or scrolled topbar contrast CSS');
  assert(css.includes('.sim-hud-pin') && css.includes('.sim-hud-dock') && css.includes('background: #050505'), 'Missing pure black #050505 sim backdrop or live HUD CSS');
  assert(css.includes('--nova-burnt-orange: #A64B20') && css.includes('minmax(0, 3fr) minmax(0, 2fr)'), 'Missing global burnt-orange token or exact 60/40 Simulation Lab layout');
  assert(css.includes('.tutor-layout') && css.includes('.guided-grid') && css.includes('.quiz-layout') && css.includes('.nova-container'), 'Missing responsive full-width workspace layout classes');
  assert(!html.includes('background: var(--paper)') || html.includes('--paper: #090909'), 'Expected dark black/brown/burnt-orange hero theme tokens');
  const wsJs = fs.readFileSync(path.join(ROOT, 'js', 'workspace.js'), 'utf8');
  assert(wsJs.includes('id="simHudLayer"') && wsJs.includes('updateHudIndicators'), 'Missing live numerical HUD rendering in workspace.js');
  assert(wsJs.includes('tutorContextSidebar') && wsJs.includes('guided-steps-list') && wsJs.includes('quiz-sidebar'), 'Missing full-width workspace tab markup in workspace.js');
  assert(html.includes('id="themeSwitch"') && html.includes('data-theme-choice="dark"') && html.includes('data-theme-choice="light"') && html.includes('window.NovaTheme'), 'Missing Dark/Light theme switcher in index.html');
  assert(wsJs.includes('id="wsThemeSwitch"'), 'Missing Dark/Light theme switcher in workspace header');
  assert(css.includes('.theme-switch') && css.includes('body.nova-light') && css.includes('body.nova-light .sim-canvas-wrap') && css.includes('background: #050505'), 'Missing Light mode overrides or black #050505 sim canvas preservation');

  // Parse inline <script> inside index.html via vm.Script to catch any syntax error
  const scriptMatches = [...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(m => m[1])
    .filter(s => s && s.includes('window.NovaLibrary'));
  assert(scriptMatches.length === 1, 'Expected inline library script block inside index.html');
  new vm.Script(scriptMatches[0], { filename: 'index.html-inline.js' });
  console.log('   Locked Hero viewport, 5 landing sections (8 disciplines), neon orange slider styles & inline script syntax passed!');
}

async function main() {
  await testCatalogAndAll128Sims();
  await testFullStackServer();
  testLandingAndHeroDesign();
  console.log('\nALL VERIFICATION CHECKS PASSED (128/128 simulation modules + full-stack backend + landing overhaul).');
}

main().catch(err => {
  console.error('\nVERIFICATION FAILED:', err);
  process.exit(1);
});
