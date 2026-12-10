(function (root) {
  const esc = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  let annotationSampleCanvas = null;

  // 2D simulations draw into a canvas, so use the live neon strokes to keep
  // generic educational callouts attached to visible model geometry instead
  // of their old, unrelated percentage-of-screen placeholders.
  function readCanvasComponentAnchors(wrap, width, height, now) {
    const canvases = [...(wrap?.querySelectorAll('canvas') || [])]
      .filter(canvas => canvas.clientWidth > 24 && canvas.clientHeight > 24 && canvas.width > 0 && canvas.height > 0);
    if (!canvases.length || typeof document === 'undefined') return [];
    const canvas = canvases.sort((a, b) => (b.clientWidth * b.clientHeight) - (a.clientWidth * a.clientHeight))[0];

    const cached = Workspace._annotationPixelCache;
    if (cached && cached.canvas === canvas && now - cached.time < 120) return cached.anchors;

    try {
      const sw = 128, sh = 96;
      if (!annotationSampleCanvas) annotationSampleCanvas = document.createElement('canvas');
      annotationSampleCanvas.width = sw;
      annotationSampleCanvas.height = sh;
      const sample = annotationSampleCanvas.getContext('2d', { willReadFrequently: true });
      sample.clearRect(0, 0, sw, sh);
      sample.drawImage(canvas, 0, 0, sw, sh);
      const pixels = sample.getImageData(0, 0, sw, sh).data;
      const mask = new Uint8Array(sw * sh);
      for (let i = 0; i < mask.length; i++) {
        const k = i * 4;
        const r = pixels[k], g = pixels[k + 1], b = pixels[k + 2];
        const hi = Math.max(r, g, b), lo = Math.min(r, g, b);
        // Neon scene strokes are saturated and bright; this leaves the dark
        // background, subdued grid, and most antialiased text out of the mask.
        if (hi > 76 && hi - lo > 28) mask[i] = 1;
      }

      const rect = canvas.getBoundingClientRect();
      const wrapRect = wrap.getBoundingClientRect();
      const ox = rect.left - wrapRect.left;
      const oy = rect.top - wrapRect.top;
      const sx = canvas.clientWidth / sw;
      const sy = canvas.clientHeight / sh;
      const anchors = [];

      // Keep several local anchor points even when adjoining arrows, blocks,
      // and glow strokes touch and become one connected canvas shape.
      const cell = 8;
      for (let y0 = 0; y0 < sh; y0 += cell) {
        for (let x0 = 0; x0 < sw; x0 += cell) {
          let count = 0, sumX = 0, sumY = 0;
          for (let y = y0; y < Math.min(sh, y0 + cell); y++) {
            for (let x = x0; x < Math.min(sw, x0 + cell); x++) {
              if (!mask[y * sw + x]) continue;
              count++; sumX += x; sumY += y;
            }
          }
          if (count < 2) continue;
          anchors.push({
            x: ox + (sumX / count + 0.5) * sx,
            y: oy + (sumY / count + 0.5) * sy,
            strength: count
          });
        }
      }

      // Very fragmented drawings can leave no connected clusters. In that
      // case, keep actual lit pixels as possible anchors rather than reverting
      // to blank-space label coordinates.
      if (!anchors.length) {
        for (let i = 0; i < mask.length; i++) {
          if (mask[i]) anchors.push({ x: ox + ((i % sw) + 0.5) * sx, y: oy + (((i / sw) | 0) + 0.5) * sy, strength: 1 });
        }
      }
      Workspace._annotationPixelCache = { canvas, time: now, anchors };
      return anchors;
    } catch (_) {
      Workspace._annotationPixelCache = { canvas, time: now, anchors: [] };
      return [];
    }
  }

  const Workspace = {
    book: null,
    level: 'Intermediate',
    activeTab: 'lab',
    simInstance: null,
    rafId: null,
    running: false,
    hasStarted: false,
    lastFinished: false,
    speed: 1,
    labelsVisible: false,
    hudVisible: true,
    _graphElapsed: 0,
    _graphDuration: 8,
    _graphProgress: 0,
    _simResizeObserver: null,
    selectedAnnotation: null,
    annotations: [],
    _annotationPixelCache: null,
    _threeChangeHandler: null,
    _threeCtrlBound: null,
    _universal3D: null,
    _draggingTimeline: false,
    inputs: {},
    results: { metrics: [], graph: null, challengePassed: false },
    quizAnswers: {},
    quizSubmitted: false,
    tutorMessages: [],
    lastQuizMistake: null,

    open(book) {
      if (!book) return;
      this.close(true);
      this.book = book;
      this.level = book.difficulty || 'Intermediate';
      this.activeTab = 'lab';
      this.running = false;
      this.hasStarted = false;
      this.lastFinished = false;
      this.speed = 1;
      this._graphElapsed = 0;
      this._graphProgress = 0;
      root.NOVA_GRAPH_PROGRESS = 0;
      this.visualizationMode = root.NOVA_3D_MODELS?.getPreferredMode?.(book) || (book.is3D ? '3d' : '2d');
      root.NOVA_SIM_VIEW_MODE = this.visualizationMode;
      this._threeFailed = false;
      this.labelsVisible = false;
      this.hudVisible = true;
      this.selectedAnnotation = null;
      this.annotations = [];
      this._chalRecorded = false;
      this.quizAnswers = {};
      this.quizSubmitted = false;
      this.lastQuizMistake = null;
      this.tutorMessages = [{
        role: 'ai',
        source: 'system',
        text: `Welcome to NOVA AI Tutor for ${book.title} (${book.subjectName}). Click a component in the 2D or 3D model, or turn Labels on to see all callouts. Then ask me about its role, formulas, live outputs, or quiz questions.`
      }];

      window.__novaOverlayOpen = true;
      document.body.classList.add('overlay-open');
      const el = document.getElementById('simWorkspace');
      el.innerHTML = this.renderShell();
      el.classList.add('open');

      this.bindEvents();
      this.mountSimulation();
      this.renderEduPane();
      this.renderGuidedPane();
      this.renderQuizPane();
      this.renderTutorMessages();

      if (root.NovaLibraryHooks?.onRecordProgress) {
        root.NovaLibraryHooks.onRecordProgress(book.id, { viewedIntro: true });
      }
    },

    close(silent) {
      if (this._sidePanelBody && this._sidePanelScrollHandler) {
        this._sidePanelBody.removeEventListener('scroll', this._sidePanelScrollHandler);
      }
      this._sidePanelBody = null;
      this._sidePanelScrollHandler = null;
      if (this._simResizeObserver) {
        this._simResizeObserver.disconnect();
        this._simResizeObserver = null;
      }
      if (this._resizeHandler) {
        window.removeEventListener('resize', this._resizeHandler);
        this._resizeHandler = null;
      }
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this._threeChangeHandler) {
        window.removeEventListener('nova:three-change', this._threeChangeHandler);
        this._threeChangeHandler = null;
      }
      if (this._universal3D && typeof this._universal3D.dispose === 'function') {
        try { this._universal3D.dispose(); } catch (_) {}
      }
      this._universal3D = null;
      this._threeCtrlBound = null;
      if (this.simInstance && typeof this.simInstance.destroy === 'function') {
        try { this.simInstance.destroy(); } catch (_) {}
      }
      this.simInstance = null;
      this.selectedAnnotation = null;
      if (!silent) {
        const el = document.getElementById('simWorkspace');
        el.classList.remove('open');
        el.innerHTML = '';
        window.__novaOverlayOpen = false;
        document.body.classList.remove('overlay-open');
      }
    },

    updateSidePanelViewport() {
      const panel = document.querySelector('#simWorkspace .sim-side-stack');
      if (!panel) return;
      if (window.innerWidth < 1024) {
        panel.style.height = '';
        panel.style.maxHeight = '';
        return;
      }
      const top = panel.getBoundingClientRect().top;
      const viewportSpace = Math.floor(window.innerHeight - Math.max(0, top) - 16);
      const stageHeight = document.querySelector('#simWorkspace .sim-stage-card')?.getBoundingClientRect().height || 0;
      const available = Math.max(260, viewportSpace, Math.floor(stageHeight));
      panel.style.height = `${available}px`;
      panel.style.maxHeight = `${available}px`;
    },

    renderShell() {
      const b = this.book;
      return `
        <header class="ws-header">
          <div class="ws-header-left">
            <button id="wsBackBtn" class="ws-back-btn" type="button">← Back to Library</button>
            <div class="ws-title-group">
              <div class="ws-kicker">${esc(b.subjectName)} · ${esc(b.code)} · ${esc(b.academicLevel)} · ${esc(b.simulationType)}</div>
              <h1 class="ws-title">${esc(b.title)}</h1>
            </div>
          </div>
          <div class="ws-header-right">
            <div id="wsThemeSwitch" class="theme-switch" role="group" aria-label="Color theme mode">
              <button class="theme-btn ${(root.NovaTheme?.get?.() || 'dark') === 'dark' ? 'active' : ''}" data-theme-choice="dark" type="button">Dark</button>
              <button class="theme-btn ${root.NovaTheme?.get?.() === 'light' ? 'active' : ''}" data-theme-choice="light" type="button">Light</button>
            </div>
            <select id="wsLevelSelect" class="ws-level-select" aria-label="Explanation depth">
              <option value="Beginner" ${this.level === 'Beginner' ? 'selected' : ''}>Level: Beginner</option>
              <option value="Intermediate" ${this.level === 'Intermediate' ? 'selected' : ''}>Level: Intermediate</option>
              <option value="Advanced" ${this.level === 'Advanced' ? 'selected' : ''}>Level: Advanced</option>
            </select>
            <button id="wsSaveShelfBtn" class="ws-btn-sm" type="button">${root.NovaLibrary?.getShelfIds().includes(b.id) ? 'Saved ✓' : '+ Save Book'}</button>
          </div>
        </header>

        <nav class="ws-tabs" role="tablist">
          <button class="ws-tab active" data-tab="lab" type="button">Simulation Lab</button>
          <button class="ws-tab" data-tab="learn" type="button">Concept &amp; Formulas</button>
          <button class="ws-tab" data-tab="guided" type="button">Guided Experiment &amp; Results</button>
          <button class="ws-tab" data-tab="tutor" type="button">NOVA AI Tutor</button>
          <button class="ws-tab" data-tab="quiz" type="button">Quiz &amp; Challenges (${b.quiz.length})</button>
        </nav>

        <div class="ws-body">
          <div id="wsPane-lab" class="ws-pane active">
            <div class="sim-lab-grid">
              <div class="sim-stage-card">
                <div id="simStageToolbar" class="sim-stage-toolbar">
                  <div class="sim-view-toggle" role="group" aria-label="Simulation view">
                    <button class="sim-tool-pill ${this.visualizationMode === '2d' ? 'active' : ''}" data-sim-view="2d" type="button" aria-pressed="${this.visualizationMode === '2d'}">2D</button>
                    <button class="sim-tool-pill ${this.visualizationMode === '3d' ? 'active' : ''}" data-sim-view="3d" type="button" aria-pressed="${this.visualizationMode === '3d'}">3D</button>
                  </div>
                  <div id="simCamGroup" class="sim-cam-group hidden" role="group" aria-label="3D Camera Views">
                    <button class="sim-tool-pill active" data-cam="iso" type="button">Iso</button>
                    <button class="sim-tool-pill" data-cam="front" type="button">Front</button>
                    <button class="sim-tool-pill" data-cam="back" type="button">Back</button>
                    <button class="sim-tool-pill" data-cam="left" type="button">Left</button>
                    <button class="sim-tool-pill" data-cam="right" type="button">Right</button>
                    <button class="sim-tool-pill" data-cam="top" type="button">Top</button>
                    <button class="sim-tool-pill" data-cam="reset" type="button">Reset</button>
                    <button class="sim-tool-pill sim-zoom-btn" data-cam-zoom="out" type="button" aria-label="Zoom out" title="Zoom out">−</button>
                    <button class="sim-tool-pill sim-zoom-btn" data-cam-zoom="in" type="button" aria-label="Zoom in" title="Zoom in">+</button>
                  </div>
                  <button id="simToggleLabelsBtn" class="sim-tool-pill standalone ${this.labelsVisible ? 'active' : ''}" type="button" aria-pressed="${this.labelsVisible}">Labels: ${this.labelsVisible ? 'On' : 'Off'}</button>
                  <button id="simToggleHudBtn" class="sim-tool-pill standalone active" type="button">Values: On</button>
                  <button id="simResetLabelsBtn" class="sim-tool-pill standalone" type="button">Reset Labels</button>
                  <button id="simShowAllCompsBtn" class="sim-tool-pill standalone" type="button">All Components</button>
                  <span class="sim-stage-hint">Drag rotate · Scroll zoom · Right-drag pan · Click a component to inspect it</span>
                </div>
                <div class="sim-stage-viewport">
                  <div class="sim-view-stack">
                    <div id="simCanvasWrap" class="sim-canvas-wrap sim-view-layer ${this.visualizationMode === '2d' ? 'active' : 'inactive'}"></div>
                    <div id="sim3DWrap" class="sim-canvas-wrap sim-three-wrap sim-view-layer ${this.visualizationMode === '3d' ? 'active' : 'inactive'}" aria-label="Interactive 3D topic model"></div>
                  </div>
                  <svg id="simLabelLines" class="sim-label-lines" aria-hidden="true"></svg>
                  <div id="simLabelsLayer" class="sim-labels-layer"></div>
                  <div id="simHudLayer" class="sim-hud-layer" aria-label="Live scientific indicators"></div>
                </div>
                <div id="simGraphWrap" class="sim-graph-wrap hidden"></div>
                <div id="simTimelineRow" class="sim-timeline-row hidden">
                  <span>Timeline</span>
                  <input id="simTimelineRange" type="range" min="0" max="1" step="0.005" value="0" aria-label="Simulation timeline scrubber" />
                  <span id="simTimelineLabel">0%</span>
                </div>
                <div class="sim-transport">
                  <div class="sim-btn-group">
                    <button id="simRunBtn" class="ws-btn-sm primary" type="button">Play</button>
                    <button id="simStepBtn" class="ws-btn-sm" type="button">Step</button>
                    <button id="simResetBtn" class="ws-btn-sm" type="button">Reset</button>
                    <select id="simSpeedSelect" class="sim-speed-select" aria-label="Playback speed">
                      <option value="0.25">0.25×</option>
                      <option value="0.5">0.5×</option>
                      <option value="1" selected>1×</option>
                      <option value="2">2×</option>
                      <option value="4">4×</option>
                    </select>
                  </div>
                  <div class="sim-btn-group">
                    <button id="simSaveResultBtn" class="ws-btn-sm" type="button">Save Experiment Result</button>
                  </div>
                </div>
              </div>

              <div class="sim-side-stack">
                <div id="simComponentPanel" class="ws-card sim-comp-panel" role="region" aria-label="Component Information Panel"></div>

                <div class="ws-card">
                  <div class="ws-card-title">
                    <span>Adjustable Variables</span>
                    <span id="simModeBadge" style="font-size:14px;color:var(--mute);font-weight:500;">${root.NOVA_SIM_SPECS?.[b.simId]?.mode === 'hybrid' ? 'Synchronized 3D + 2D' : root.NOVA_SIM_SPECS?.[b.simId]?.mode === '3d' ? 'Topic-specific 3D' : 'Topic-specific 2D'}</span>
                  </div>
                  <div id="simControls" class="sim-ctrl-list"></div>
                </div>

                <div class="ws-card">
                  <div class="ws-card-title"><span>Live Calculated Results</span></div>
                  <div id="simMetrics" class="sim-metrics-grid"></div>
                </div>

                <div id="simChallengeBox" class="challenge-box">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                    <div id="simChallengeStatus" class="challenge-status" style="margin-bottom:0;">Experiment Challenge</div>
                    <button id="simQuickTutorBtn" class="ws-btn-sm" type="button" style="min-height:30px;padding:4px 12px;font-size:14px;">Ask AI Tutor →</button>
                  </div>
                  <div style="font-weight:600;font-size:14px;margin-bottom:4px;color:var(--ink);">${esc(b.edu.challenge.title)}</div>
                  <div style="font-size:14px;line-height:1.5;color:var(--mute);">${esc(b.edu.challenge.description)}</div>
                  <div id="simChallengeHint" style="font-size:14px;margin-top:6px;color:var(--mute);">Hint: ${esc(b.edu.challenge.checkHint)}</div>
                </div>
              </div>
            </div>
          </div>

          <div id="wsPane-learn" class="ws-pane"></div>
          <div id="wsPane-guided" class="ws-pane"></div>
          <div id="wsPane-tutor" class="ws-pane">
            <div class="tutor-layout">
              <div class="tutor-main">
                <div class="ws-card">
                  <div class="ws-card-title">
                    <span>NOVA AI TUTOR — ${esc(b.title)} (${esc(b.subjectName)})</span>
                    <span style="font-size:14px;color:var(--mute);">Context-aware across live simulation &amp; formulas</span>
                  </div>
                  <div class="tutor-quick-prompts" id="tutorQuickPrompts">
                    <button class="ws-btn-sm" type="button" data-mode="simple">Explain simply</button>
                    <button class="ws-btn-sm" type="button" data-mode="formula">Break down formulas</button>
                    <button class="ws-btn-sm" type="button" data-mode="results">Explain live results</button>
                    <button class="ws-btn-sm" type="button" data-mode="sensitivity">Why do inputs change outputs?</button>
                    <button class="ws-btn-sm" type="button" data-mode="hint">Give challenge hint</button>
                    <button class="ws-btn-sm" type="button" data-mode="practice">New practice question</button>
                    <button class="ws-btn-sm" type="button" data-mode="example">Extra worked example</button>
                  </div>
                </div>
                <div id="tutorMessages" class="tutor-messages"></div>
                <form id="tutorForm" class="tutor-compose">
                  <input id="tutorInput" type="text" placeholder="Ask NOVA AI Tutor anything about ${esc(b.title)}, formulas, or your live run..." autocomplete="off" />
                  <button class="ws-btn-sm primary" type="submit" style="height:46px;padding:0 22px;">Ask Tutor</button>
                </form>
              </div>
              <aside id="tutorContextSidebar" class="tutor-sidebar" aria-label="Simulation Context for Tutor"></aside>
            </div>
          </div>
          <div id="wsPane-quiz" class="ws-pane"></div>
        </div>
      `;
    },

    bindEvents() {
      document.getElementById('wsBackBtn').addEventListener('click', () => this.close(false));
      document.getElementById('wsThemeSwitch')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-theme-choice]');
        if (btn) root.NovaTheme?.set(btn.dataset.themeChoice);
      });

      document.getElementById('wsLevelSelect').addEventListener('change', (e) => {
        this.level = e.target.value;
        this.renderEduPane();
      });

      document.getElementById('wsSaveShelfBtn').addEventListener('click', () => {
        if (!root.NovaLibrary) return;
        const ids = root.NovaLibrary.getShelfIds();
        const exists = ids.includes(this.book.id);
        const next = exists ? ids.filter(x => x !== this.book.id) : [...ids, this.book.id];
        root.NovaLibrary.setShelfIds(next);
        document.getElementById('wsSaveShelfBtn').textContent = exists ? '+ Save Book' : 'Saved ✓';
        root.NovaLibraryHooks?.onShelfToggle(this.book.id, !exists);
        root.NovaLibrary.showToast(exists ? 'Removed from learning shelf' : 'Saved to My Learning Shelf');
      });

      document.querySelectorAll('.ws-tab').forEach(tab => {
        tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
      });

      document.getElementById('simRunBtn').addEventListener('click', () => {
        if (this.running) {
          this.running = false;
        } else {
          if (this.lastFinished && this.simInstance?.reset) {
            this._graphElapsed = 0;
            this.setGraphProgress(0);
            this.simInstance.reset();
            this.lastFinished = false;
          }
          this.running = true;
          this.hasStarted = true;
        }
        this.syncRunButtonLabel();
        if (this.simInstance?.onToggleRun) this.simInstance.onToggleRun(this.running);
      });

      document.getElementById('simStepBtn').addEventListener('click', () => {
        this.running = false;
        if (this.lastFinished && this.simInstance?.reset) {
          this._graphElapsed = 0;
          this.setGraphProgress(0);
          this.simInstance.reset();
          this.lastFinished = false;
        }
        this.hasStarted = true;
        this.syncRunButtonLabel();
        if (this.simInstance?.step) {
          const stepDt = 0.05 * this.speed;
          this._graphElapsed += stepDt;
          this.setGraphProgress(this._graphElapsed / this._graphDuration);
          this.simInstance.step(stepDt);
          this.updateReadouts();
          this.updateAnnotations();
        }
      });

      document.getElementById('simResetBtn').addEventListener('click', () => {
        this.running = false;
        this.hasStarted = false;
        this.lastFinished = false;
        this._graphElapsed = 0;
        this.setGraphProgress(0);
        this.syncRunButtonLabel();
        if (this.simInstance?.reset) this.simInstance.reset();
        if (this._universal3D?.reset) this._universal3D.reset();
        this.updateReadouts();
        this.updateAnnotations();
      });

      document.getElementById('simSpeedSelect').addEventListener('change', (e) => {
        this.speed = parseFloat(e.target.value) || 1;
      });

      const tlRange = document.getElementById('simTimelineRange');
      tlRange.addEventListener('pointerdown', () => { this._draggingTimeline = true; });
      tlRange.addEventListener('pointerup', () => { this._draggingTimeline = false; });
      tlRange.addEventListener('input', (e) => {
        this.running = false;
        this.hasStarted = true;
        this.syncRunButtonLabel();
        const frac = Math.max(0, Math.min(1, parseFloat(e.target.value) || 0));
        tlRange.style.setProperty('--pct', `${(frac * 100).toFixed(2)}%`);
        if (this.simInstance?.seek) {
          this._graphElapsed = frac * this._graphDuration;
          this.setGraphProgress(frac);
          this.simInstance.seek(frac);
          this.updateReadouts();
          this.updateAnnotations();
        }
      });

      document.getElementById('simCamGroup').addEventListener('click', (e) => {
        const zoomBtn = e.target.closest('[data-cam-zoom]');
        if (zoomBtn) {
          const threeCtrl = document.getElementById('sim3DWrap')?.__novaThree;
          threeCtrl?.zoomBy?.(zoomBtn.dataset.camZoom === 'in' ? 0.82 : 1.22);
          return;
        }
        const btn = e.target.closest('[data-cam]');
        if (!btn) return;
        const wrap = document.getElementById('sim3DWrap');
        const threeCtrl = wrap?.__novaThree;
        if (threeCtrl?.setView) {
          const preset = btn.dataset.cam;
          threeCtrl.setView(preset);
          document.querySelectorAll('#simCamGroup [data-cam]').forEach(p => {
            p.classList.toggle('active', p.dataset.cam === (preset === 'reset' ? 'iso' : preset));
          });
        }
      });

      document.getElementById('simToggleLabelsBtn').addEventListener('click', (e) => {
        this.labelsVisible = !this.labelsVisible;
        e.target.classList.toggle('active', this.labelsVisible);
        e.target.textContent = this.labelsVisible ? 'Labels: On' : 'Labels: Off';
        e.target.setAttribute('aria-pressed', String(this.labelsVisible));
        if (!this.labelsVisible) this._lastAnnPositions = [];
        this.updateAnnotations(true);
      });

      document.getElementById('simToggleHudBtn')?.addEventListener('click', (e) => {
        this.hudVisible = !this.hudVisible;
        e.target.classList.toggle('active', this.hudVisible);
        e.target.textContent = this.hudVisible ? 'Values: On' : 'Values: Off';
        document.getElementById('simHudLayer')?.classList.toggle('hidden', !this.hudVisible);
        if (this.hudVisible) this.updateHudIndicators();
      });

      document.getElementById('simResetLabelsBtn').addEventListener('click', () => {
        this.labelsVisible = false;
        const tBtn = document.getElementById('simToggleLabelsBtn');
        if (tBtn) { tBtn.classList.remove('active'); tBtn.textContent = 'Labels: Off'; tBtn.setAttribute('aria-pressed', 'false'); }
        this.selectAnnotationById(null);
        this.updateAnnotations(true);
      });

      document.getElementById('simShowAllCompsBtn').addEventListener('click', () => {
        this.labelsVisible = true;
        const tBtn = document.getElementById('simToggleLabelsBtn');
        if (tBtn) { tBtn.classList.add('active'); tBtn.textContent = 'Labels: On'; tBtn.setAttribute('aria-pressed', 'true'); }
        this.selectAnnotationById(null);
        const panel = document.getElementById('simComponentPanel');
        panel?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
      });

      document.getElementById('simSaveResultBtn').addEventListener('click', () => this.saveExperimentResult());
      document.querySelectorAll('[data-sim-view]').forEach((button) => {
        button.addEventListener('click', () => this.setVisualizationMode(button.dataset.simView));
      });
      document.getElementById('simQuickTutorBtn')?.addEventListener('click', () => {
        this.switchTab('tutor');
        this.askTutor(`Explain the current live simulation results and variables in ${this.book.title}.`, 'results');
      });

      this._resizeHandler = () => {
        if (this.activeTab === 'lab' && this.simInstance) {
          this.simInstance.resize?.();
          this._universal3D?.resize?.();
          this.updateAnnotations(true);
        }
        this.updateSidePanelViewport();
      };
      window.addEventListener('resize', this._resizeHandler);
      this._sidePanelBody = document.querySelector('#simWorkspace .ws-body');
      this._sidePanelScrollHandler = () => this.updateSidePanelViewport();
      this._sidePanelBody?.addEventListener('scroll', this._sidePanelScrollHandler, { passive: true });
      this.updateSidePanelViewport();
      if (typeof ResizeObserver === 'function') {
        const stage = document.querySelector('#simWorkspace .sim-view-stack');
        const graph = document.getElementById('simGraphWrap');
        this._simResizeObserver = new ResizeObserver(() => {
          if (this.activeTab !== 'lab' || !this.simInstance) return;
          this.simInstance.resize?.();
          this._universal3D?.resize?.();
          this.updateAnnotations(true);
          this.updateSidePanelViewport();
        });
        if (stage) this._simResizeObserver.observe(stage);
        if (graph) this._simResizeObserver.observe(graph);
      }

      document.getElementById('tutorQuickPrompts').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-mode]');
        if (!btn) return;
        const label = btn.textContent.trim();
        this.askTutor(label, btn.dataset.mode);
      });

      document.getElementById('tutorForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('tutorInput');
        const q = inp.value.trim();
        if (!q) return;
        inp.value = '';
        this.askTutor(q, 'question');
      });
    },

    switchTab(tabId) {
      this.activeTab = tabId;
      if (tabId !== 'lab' && this.running) {
        this.running = false;
        this.syncRunButtonLabel();
      }
      document.querySelectorAll('.ws-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));
      document.querySelectorAll('.ws-pane').forEach(p => p.classList.toggle('active', p.id === `wsPane-${tabId}`));
      if (tabId === 'lab') {
        requestAnimationFrame(() => {
          if (this.simInstance?.resize) this.simInstance.resize();
          if (this._universal3D?.resize) this._universal3D.resize();
          this.updateAnnotations(true);
        });
      }
      if (tabId === 'learn') this.renderEduPane();
      if (tabId === 'guided') this.renderGuidedPane();
      if (tabId === 'tutor') this.renderTutorContext();
      if (tabId === 'quiz') this.renderQuizPane();
    },

    syncRunButtonLabel() {
      const b = document.getElementById('simRunBtn');
      if (!b) return;
      b.textContent = this.running ? 'Pause' : (this.hasStarted && !this.lastFinished ? 'Resume' : 'Play');
    },

    setGraphProgress(progress) {
      const value = Math.max(0, Math.min(1, Number(progress) || 0));
      this._graphProgress = value;
      root.NOVA_GRAPH_PROGRESS = value;
    },

    syncGraphProgress(snapshot) {
      const timelineProgress = snapshot?.timeline?.progress;
      if (Number.isFinite(timelineProgress)) {
        this.setGraphProgress(timelineProgress);
      } else {
        this.setGraphProgress(this._graphElapsed / this._graphDuration);
      }
    },

    getActiveStageWrap() {
      return document.getElementById(this.visualizationMode === '3d' ? 'sim3DWrap' : 'simCanvasWrap');
    },

    setVisualizationMode(mode) {
      if (mode !== '2d' && mode !== '3d') return;
      this.visualizationMode = mode;
      root.NOVA_SIM_VIEW_MODE = mode;
      document.querySelectorAll('[data-sim-view]').forEach((button) => {
        const active = button.dataset.simView === mode;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      const twoD = document.getElementById('simCanvasWrap');
      const threeD = document.getElementById('sim3DWrap');
      twoD?.classList.toggle('active', mode === '2d');
      twoD?.classList.toggle('inactive', mode !== '2d');
      threeD?.classList.toggle('active', mode === '3d');
      threeD?.classList.toggle('inactive', mode !== '3d');
      if (mode === '3d' && !threeD?.__novaThree && !threeD?.__novaThreePending && !this._threeFailed) {
        this._threeFailed = true;
        this.show3DUnavailable();
      }
      const camGroup = document.getElementById('simCamGroup');
      if (camGroup) camGroup.classList.toggle('hidden', mode !== '3d' || !threeD?.__novaThree);
      const active = this.getActiveStageWrap();
      active?.__novaThree?.resize?.();
      this.simInstance?.resize?.();
      this.simInstance?.render?.();
      if (mode === '3d') {
        this._universal3D?.resize?.();
        this._universal3D?.renderFrame?.();
      }
      this.updateAnnotations(true);
      this.updateHudIndicators();
    },

    show3DUnavailable() {
      const threeD = document.getElementById('sim3DWrap');
      if (!threeD || threeD.__novaThree || threeD.querySelector('.sim-view-unavailable')) return;
      this._threeFailed = true;
      const openedAsFile = window.location.protocol === 'file:';
      const hasWebGL2 = root.SimKit?.hasWebGL?.() === true;
      const message = openedAsFile
        ? `This page was opened as a local file, so Chrome cannot load NOVA's Three.js modules. Start the app with <code>npm start</code>, then open <a href="http://127.0.0.1:4173/">http://127.0.0.1:4173</a>.`
        : hasWebGL2
          ? 'WebGL 2 is available, but Three.js could not load. Check that the app is being served from NOVA’s local server and reload this chapter.'
          : 'This browser does not provide WebGL 2. Enable hardware acceleration or use a browser with WebGL 2 support to view this 3D simulation.';
      threeD.insertAdjacentHTML('beforeend', `<div class="sim-view-unavailable">${message}</div>`);
    },

    mountSimulation() {
      const stageWrap = document.getElementById('simCanvasWrap');
      const threeWrap = document.getElementById('sim3DWrap');
      stageWrap.__nova3dTarget = threeWrap;
      const graphWrap = document.getElementById('simGraphWrap');
      const ctrlWrap = document.getElementById('simControls');
      const badge = document.getElementById('simModeBadge');

      const registry = root.NOVA_SIMS || {};
      const engineFactory = registry[this.book.simId];
      if (!engineFactory) {
        stageWrap.innerHTML = `<div style="padding:32px;color:#86827a;">Simulation module not registered for ${esc(this.book.simId)}.</div>`;
        return;
      }

      const simCtx = {
        book: this.book,
        stageWrap,
        threeWrap,
        graphWrap,
        ctrlWrap,
        badge,
        setBadge: (txt) => { if (badge) badge.textContent = txt; },
        onRunState: (isRunning) => {
          this.running = isRunning;
          if (!isRunning && this.results?.finished) this.lastFinished = true;
          this.syncRunButtonLabel();
        },
        selectAnnotation: (id) => this.selectAnnotationById(id),
        notifyChange: () => {
          this.updateReadouts();
          this.updateAnnotations();
        }
      };

      this._threeChangeHandler = (ev) => {
        if (ev.detail?.container !== threeWrap) return;
        const ctrl = ev.detail.controller;
        const camGroup = document.getElementById('simCamGroup');
        if (camGroup) camGroup.classList.toggle('hidden', this.visualizationMode !== '3d' || !ctrl);
        if (!ctrl) this.show3DUnavailable();
        if (ctrl && this._threeCtrlBound !== ctrl) {
          this._threeCtrlBound = ctrl;
          ctrl.onPickAnnotation?.((id) => this.selectAnnotationById(id));
        }
        this.updateAnnotations(true);
        this.updateSidePanelViewport();
      };
      window.addEventListener('nova:three-change', this._threeChangeHandler);

      this.simInstance = engineFactory(simCtx);
      const models = root.NOVA_3D_MODELS;
      const hasNative3D = models?.THREE_D_IDS?.has(this.book.simId) || models?.HYBRID_IDS?.has(this.book.simId);
      if (!hasNative3D && models?.mountForSimulation) {
        models.mountForSimulation(threeWrap, this.book).then((ctrl) => {
          if (this.book?.simId !== simCtx.book.simId) { ctrl?.dispose?.(); return; }
          if (!ctrl) { this.show3DUnavailable(); return; }
          this._universal3D = ctrl;
          if (this.visualizationMode === '3d') ctrl.renderFrame?.();
          this.updateAnnotations(true);
        }).catch((err) => console.warn(`[NOVA] Could not mount 3D view for ${this.book.simId}`, err));
      }
      const camGroup = document.getElementById('simCamGroup');
      if (camGroup) camGroup.classList.toggle('hidden', this.visualizationMode !== '3d' || !threeWrap.__novaThree);

      this.updateReadouts();
      this.syncRunButtonLabel();
      this.updateAnnotations(true);
      this.renderComponentPanel();
      this.updateSidePanelViewport();

      // Click-to-select components directly inside 2D simulations (when 3D OrbitControls isn't mounted)
      let downXY = null;
      stageWrap.addEventListener('pointerdown', (ev) => {
        if (stageWrap.__novaThree || stageWrap.__novaThreePending) return;
        downXY = { x: ev.clientX, y: ev.clientY };
      });
      stageWrap.addEventListener('pointerup', (ev) => {
        if (stageWrap.__novaThree || stageWrap.__novaThreePending || !downXY) return;
        const moved = Math.hypot(ev.clientX - downXY.x, ev.clientY - downXY.y);
        downXY = null;
        if (moved > 8) return;
        const rect = stageWrap.getBoundingClientRect();
        const cx = ev.clientX - rect.left;
        const cy = ev.clientY - rect.top;
        let best = null, bestD = 46;
        for (const p of (this._lastAnnPositions || [])) {
          const d = Math.hypot(cx - p.ax, cy - p.ay);
          if (d < bestD) { bestD = d; best = p; }
        }
        this.selectAnnotationById(best?.item?.id || null);
      });

      if (root.NovaLibraryHooks?.onRecordProgress) {
        root.NovaLibraryHooks.onRecordProgress(this.book.id, { ranSimulation: true });
      }

      let last = performance.now();
      const loop = (now) => {
        if (!this.simInstance) return;
        try {
          const rawDt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
          const dt = rawDt * (this.speed || 1);
          last = now;
          if (this.activeTab === 'lab') {
            const beforeTick = this.simInstance.getSnapshot?.();
            if (this.running) {
              this._graphElapsed += dt;
              if (Number.isFinite(beforeTick?.timeline?.progress)) this.syncGraphProgress(beforeTick);
              else this.setGraphProgress(this._graphElapsed / this._graphDuration);
              if (this.simInstance.tick) this.simInstance.tick(dt);
              if (this._universal3D?.sync) this._universal3D.sync(this.simInstance.getSnapshot?.(), dt);
            } else {
              this.syncGraphProgress(beforeTick);
              if (this.simInstance.render) this.simInstance.render();
              if (this._universal3D?.sync) this._universal3D.sync(this.simInstance.getSnapshot?.(), 0);
            }
            if (this.visualizationMode === '3d') this._universal3D?.renderFrame?.();
            this.updateReadouts();
            this.updateAnnotations();
          }
        } catch (error) {
          console.error(`[NOVA] Simulation frame failed for ${this.book?.simId || 'unknown simulation'}`, error);
          this.running = false;
          this.syncRunButtonLabel?.();
        } finally {
          if (this.simInstance) this.rafId = requestAnimationFrame(loop);
        }
      };
      this.rafId = requestAnimationFrame(loop);
    },

    selectAnnotationById(id) {
      const found = (this.annotations || []).find(a => a.id === id) || null;
      this.selectedAnnotation = found;
      if (found) {
        this.simInstance?.onSelectAnnotation?.(found.id);
        this.getActiveStageWrap()?.__novaThree?.highlightComponent?.(found.id);
      } else {
        this.getActiveStageWrap()?.__novaThree?.highlightComponent?.(null);
      }
      this.renderComponentPanel();
      this.updateAnnotations();
    },

    renderComponentPanel() {
      const panel = document.getElementById('simComponentPanel');
      if (!panel) return;
      const list = this.annotations || [];
      const item = this.selectedAnnotation;

      const chipsHtml = list.map(a => `
        <button class="sim-comp-chip ${item?.id === a.id ? 'active' : ''}" data-comp-id="${esc(a.id)}" type="button">
          <span class="sim-label-dot" style="background:${esc(a.color)};width:8px;height:8px;"></span>
          <span>${esc(a.name)}</span>
        </button>
      `).join('');

      let bodyHtml = '';
      if (!item) {
        bodyHtml = `
          <div style="font-size:14px;color:var(--mute);line-height:1.5;">
            Select a component pill above or click a scientific object in the 2D/3D stage to inspect its overview, function, mechanism, and formula. Turn Labels on to show all callouts.
          </div>
        `;
      } else {
        const rels = Array.isArray(item.relatedConcepts) && item.relatedConcepts.length
          ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;">${item.relatedConcepts.map(r => `<span class="sim-comp-cat" style="background:rgba(255,135,61,0.14);color:var(--nova-accent-text);">${esc(r)}</span>`).join('')}</div>`
          : '';
        bodyHtml = `
          <div class="sim-comp-detail">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:14.5px;color:var(--ink);">
                <span class="sim-label-dot" style="background:${esc(item.color)};width:11px;height:11px;border-color:rgba(255,255,255,.45);"></span>
                <span>${esc(item.name)}</span>
              </div>
              <span class="sim-comp-cat">${esc(item.category || 'Component')}</span>
            </div>
            ${item.overview ? `<div><strong>Overview:</strong> ${esc(item.overview)}</div>` : ''}
            <div><strong>Function:</strong> ${esc(item.function)}</div>
            <div><strong>Importance:</strong> ${esc(item.importance)}</div>
            ${item.howItWorks ? `<div><strong>How It Works:</strong> ${esc(item.howItWorks)}</div>` : ''}
            ${item.formula ? `<div class="sim-comp-formula">${esc(item.formula)}</div>` : ''}
            ${item.variables ? `<div style="font-size:14px;color:var(--mute);"><strong>Parameters:</strong> ${esc(item.variables)}</div>` : ''}
            ${rels ? `<div><strong style="font-size:14px;color:var(--ink);">Related Concepts:</strong>${rels}</div>` : ''}
            <div style="display:flex;gap:8px;margin-top:4px;">
              <button id="askTutorComponentBtn" class="ws-btn-sm primary" type="button" style="flex:1;min-height:36px;padding:5px 14px;font-size:14px;">Ask NOVA AI Tutor about this →</button>
              <button id="simCompResetSelBtn" class="ws-btn-sm" type="button" style="min-height:36px;padding:5px 14px;font-size:14px;">Clear</button>
            </div>
          </div>
        `;
      }

      panel.innerHTML = `
        <div class="ws-card-title">
          <span>Component Information</span>
          <span style="font-size:14px;color:var(--nova-accent-text);font-weight:600;">${list.length} labeled</span>
        </div>
        ${list.length ? `<div class="sim-comp-chips">${chipsHtml}</div>` : ''}
        ${bodyHtml}
      `;

      panel.querySelectorAll('[data-comp-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.compId;
          this.selectAnnotationById(this.selectedAnnotation?.id === cid ? null : cid);
        });
      });
      panel.querySelector('#simCompResetSelBtn')?.addEventListener('click', () => this.selectAnnotationById(null));
      panel.querySelector('#askTutorComponentBtn')?.addEventListener('click', () => {
        if (!item) return;
        this.switchTab('tutor');
        this.askTutor(`Explain ${item.name} in ${this.book.title}: overview, how it works, importance, and how it responds in the current simulation run.`, 'annotation');
      });
    },

    updateAnnotations(forceRebuild = false) {
      const layer = document.getElementById('simLabelsLayer');
      const linesSvg = document.getElementById('simLabelLines');
      const wrap = this.getActiveStageWrap();
      if (!layer || !linesSvg || !wrap) return;

      const activeType = this.results?.annotationContext?.activeType;
      const baseList = root.NOVA_ANNOTATIONS?.getAnnotationsForBook(this.book, activeType) || [];
      const dynOverrides = this.results?.dynamicAnnotations || [];
      const dynMap = new Map(dynOverrides.map(d => [d.id, d]));
      const merged = baseList.map(a => {
        const ov = dynMap.get(a.id);
        return ov ? { ...a, nx: ov.nx ?? a.nx, ny: ov.ny ?? a.ny } : a;
      });

      const keySig = merged.map(a => a.id).join('|');
      const prevSig = this.annotations.map(a => a.id).join('|');
      this.annotations = merged;

      if (forceRebuild || keySig !== prevSig) {
        layer.innerHTML = '';
        merged.forEach(item => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sim-label-pin';
          btn.dataset.annId = item.id;
          btn.title = item.name;
          btn.setAttribute('aria-label', item.name);
          btn.setAttribute('aria-pressed', 'false');
          btn.innerHTML = `<span class="sim-label-dot" style="background:${esc(item.color)};"></span><span class="sim-label-name">${esc(item.name)}</span>`;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const toggleSame = this.selectedAnnotation?.id === item.id ? null : item.id;
            this.selectAnnotationById(toggleSame);
          });
          layer.appendChild(btn);
        });
        this.renderComponentPanel();
      }

      const w = wrap.clientWidth || 640;
      const h = wrap.clientHeight || 420;
      const threeCtrl = wrap.__novaThree;
      const canvasAnchors = threeCtrl ? [] : readCanvasComponentAnchors(wrap, w, h, performance.now());
      const usedCanvasAnchors = new Set();

      // Compute anchor (ax, ay) and offset pill center (bx, by)
      const positioned = [];
      merged.forEach(item => {
        let ax = item.nx * w;
        let ay = item.ny * h;
        let visible = true;
        if (threeCtrl?.projectToScreen) {
          const p3 = threeCtrl.projectToScreen(item.id, w, h);
          if (p3 && p3.x >= 0 && p3.x <= w && p3.y >= 0 && p3.y <= h) {
            ax = p3.x; ay = p3.y;
          } else visible = false;
        } else {
          if (!canvasAnchors.length) visible = false;
          else {
            const targetX = item.nx * w;
            const targetY = item.ny * h;
            let best = null, bestCost = Infinity;
            canvasAnchors.forEach((candidate, idx) => {
              const distance = Math.hypot(candidate.x - targetX, candidate.y - targetY);
              const reusePenalty = usedCanvasAnchors.has(idx) ? Math.max(18, Math.min(w, h) * 0.075) : 0;
              const cost = distance + reusePenalty;
              if (cost < bestCost) { best = { ...candidate, idx }; bestCost = cost; }
            });
            if (best) {
              ax = best.x; ay = best.y;
              usedCanvasAnchors.add(best.idx);
            } else visible = false;
          }
        }
        const pin = layer.querySelector(`[data-ann-id="${CSS?.escape ? CSS.escape(item.id) : item.id}"]`);
        if (pin) pin.style.display = visible && (this.labelsVisible || this.selectedAnnotation?.id === item.id) ? 'inline-flex' : 'none';
        if (!visible) return;
        ax = Math.max(14, Math.min(w - 14, ax));
        ay = Math.max(24, Math.min(h - 14, ay));

        positioned.push({ item, ax, ay, bx: ax, by: ay, visible });
      });

      if (this.labelsVisible && positioned.length > 0) {
        // Outside rails keep labels off the model and leave each projected anchor
        // and dotted leader attached to the actual component.
        const sizes = new Map();
        positioned.forEach(p => {
          const pin = layer.querySelector(`[data-ann-id="${CSS?.escape ? CSS.escape(p.item.id) : p.item.id}"]`);
          const maxWidth = Math.max(92, Math.min(168, w * 0.46 - 24));
          if (pin) pin.style.maxWidth = `${maxWidth}px`;
          sizes.set(p.item.id, { width: pin?.offsetWidth || maxWidth, height: Math.max(28, pin?.offsetHeight || 28) });
        });
        const rails = { left: [], right: [] };
        [...positioned].sort((a, b) => a.ax - b.ax || a.ay - b.ay).forEach(p => {
          // Keep each callout on the side nearest its real anchor. Balancing
          // the columns by label count used to send some nearby labels across
          // the entire diagram and made their dotted leaders hard to follow.
          rails[p.ax < w * 0.5 ? 'left' : 'right'].push(p);
        });

        for (const [side, entries] of Object.entries(rails)) {
          if (!entries.length) continue;
          entries.sort((a, b) => a.ay - b.ay || a.ax - b.ax);
          const colWidth = Math.max(...entries.map(p => sizes.get(p.item.id).width));
          const anchorX = entries.reduce((sum, p) => sum + p.ax, 0) / entries.length;
          const edge = colWidth * 0.5 + 10;
          const centerX = side === 'left'
            ? Math.max(edge, Math.min(w - edge, anchorX + edge))
            : Math.max(edge, Math.min(w - edge, anchorX - edge));
          let safeTop = Math.min(94, h * 0.28);
          let safeBottom = h - 18;
          const hudDock = document.getElementById('simHudLayer')?.querySelector('.sim-hud-dock');
          if (hudDock) {
            const dockRect = hudDock.getBoundingClientRect();
            const wrapRect = wrap.getBoundingClientRect();
            const dockLeft = dockRect.left - wrapRect.left;
            const dockRight = dockRect.right - wrapRect.left;
            const dockTop = dockRect.top - wrapRect.top;
            const dockBottom = dockRect.bottom - wrapRect.top;
            const railLeft = centerX - colWidth * 0.5;
            const railRight = centerX + colWidth * 0.5;
            if (railRight > dockLeft && railLeft < dockRight) {
              if (dockTop >= h * 0.5) safeBottom = Math.min(safeBottom, dockTop - 6);
              else safeTop = Math.max(safeTop, dockBottom + 6);
            }
          }
          safeBottom = Math.max(safeTop + 48, safeBottom);
          const available = safeBottom - safeTop;
          const contentHeight = entries.reduce((sum, p) => sum + sizes.get(p.item.id).height, 0);
          const gap = entries.length > 1 ? Math.max(0, Math.min(5, (available - contentHeight) / (entries.length - 1))) : 0;
          let cursor = safeTop + Math.max(0, (available - contentHeight - gap * (entries.length - 1)) * 0.5);
          entries.forEach((p, i) => {
            p.bx = centerX;
            const pinHeight = sizes.get(p.item.id).height;
            p.by = cursor + pinHeight * 0.5;
            cursor += pinHeight + gap;
          });
        }
      } else {
        // With labels off, retain every real hit anchor but reveal only the
        // selected component's compact callout close to the clicked object.
        positioned.forEach(p => {
          const side = p.ax < w * 0.5 ? 1 : -1;
          p.bx = Math.max(82, Math.min(w - 82, p.ax + side * 76));
          p.by = Math.max(48, Math.min(h - 24, p.ay - 18));
        });
      }

      this._lastAnnPositions = positioned;

      let svgMarkup = '';
      positioned.forEach(p => {
        const pin = layer.querySelector(`[data-ann-id="${CSS?.escape ? CSS.escape(p.item.id) : p.item.id}"]`);
        if (pin) {
          const isSel = this.selectedAnnotation?.id === p.item.id;
          const showPin = this.labelsVisible || isSel;
          pin.style.display = showPin ? 'inline-flex' : 'none';
          pin.style.left = `${p.bx.toFixed(1)}px`;
          pin.style.top = `${p.by.toFixed(1)}px`;
          pin.classList.toggle('selected', isSel);
          pin.setAttribute('aria-pressed', String(isSel));
        }
        const isSel = this.selectedAnnotation?.id === p.item.id;
        if (!this.labelsVisible && !isSel) return;
        svgMarkup += `<line x1="${p.ax.toFixed(1)}" y1="${p.ay.toFixed(1)}" x2="${p.bx.toFixed(1)}" y2="${p.by.toFixed(1)}" stroke="${esc(p.item.color)}" stroke-width="${isSel ? '2.4' : '1.6'}" stroke-opacity="${isSel ? '0.98' : '0.82'}" stroke-dasharray="3 4" style="filter:drop-shadow(0 0 4px ${esc(p.item.color)})" />`;
        if (isSel) {
          svgMarkup += `<circle cx="${p.ax.toFixed(1)}" cy="${p.ay.toFixed(1)}" r="19" fill="rgba(255,135,61,0.14)" stroke="#FFB45E" stroke-width="2" stroke-dasharray="4 3" style="filter:drop-shadow(0 0 8px #FF873D)" />`;
        }
        svgMarkup += `<circle cx="${p.ax.toFixed(1)}" cy="${p.ay.toFixed(1)}" r="${isSel ? '5.5' : '4'}" fill="${esc(p.item.color)}" stroke="#ffffff" stroke-width="1.3" style="filter:drop-shadow(0 0 6px ${esc(p.item.color)})" />`;
      });
      linesSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      linesSvg.innerHTML = svgMarkup;
      this.updateHudIndicators();
    },

    updateHudIndicators() {
      const hudLayer = document.getElementById('simHudLayer');
      const wrap = this.getActiveStageWrap();
      if (!hudLayer || !wrap || !this.hudVisible) return;

      const snap = this.results || {};
      const w = wrap.clientWidth || 640;
      const h = wrap.clientHeight || 420;
      const threeCtrl = wrap.__novaThree;
      const THREE = threeCtrl?.THREE;

      const pickColor = (label) => {
        const l = String(label || '').toLowerCase();
        if (/vx|vy|vel|speed|flow|current|freq|omega|rate|signal|flux/.test(l)) return '#00E5FF';
        if (/target|range|acc|pass|match|atp|eff|gain|stab|hit/.test(l)) return '#39FF88';
        if (/force|loss|err|stress|drag|fric|press|warn|temp/.test(l)) return '#FF4E42';
        if (/energy|peak|max|volt|power|heat|entropy|height/.test(l)) return '#FFB45E';
        return '#FF873D';
      };

      const explicit = Array.isArray(snap.hudMetrics) ? snap.hudMetrics : null;
      const pinned = [];
      const docked = [];

      if (explicit) {
        explicit.forEach((m, idx) => {
          if (m.visible === false) return;
          const item = {
            id: m.id || `h${idx}`,
            label: m.label,
            value: m.value,
            color: m.color || pickColor(m.label),
            following: Boolean(m.following)
          };
          let sx = null, sy = null;
          if (m.anchor3d && threeCtrl?.projectToScreen && THREE) {
            const vec = Array.isArray(m.anchor3d)
              ? new THREE.Vector3(m.anchor3d[0], m.anchor3d[1], m.anchor3d[2] || 0)
              : m.anchor3d;
            const p = threeCtrl.projectToScreen(vec, w, h);
            if (p) { sx = p.x; sy = p.y; }
          } else if (typeof m.nx === 'number' && typeof m.ny === 'number') {
            sx = m.nx * w;
            sy = m.ny * h;
          }
          if (sx != null && sy != null) {
            sx = Math.max(76, Math.min(w - 76, sx));
            sy = Math.max(58, Math.min(h - 46, sy));
            pinned.push({ ...item, x: sx, y: sy });
          } else {
            docked.push(item);
          }
        });
      } else {
        const rawMetrics = Array.isArray(snap.metrics) ? snap.metrics : [];
        rawMetrics.slice(0, 4).forEach((m, idx) => {
          docked.push({
            id: `m${idx}`,
            label: m.label,
            value: m.value,
            color: pickColor(m.label)
          });
        });
        if (snap.timeline?.label && docked.length < 5) {
          docked.push({
            id: 'tl',
            label: 'Progress',
            value: snap.timeline.label,
            color: '#FFB45E'
          });
        }
      }

      // Gently separate floating HUD pins from external component labels & each other
      const annBoxes = (this._lastAnnPositions || []).filter(a => this.labelsVisible || this.selectedAnnotation?.id === a.item.id);
      for (let i = 0; i < pinned.length; i++) {
        const p = pinned[i];
        annBoxes.forEach(a => {
          if (Math.abs(p.x - a.bx) < 110 && Math.abs(p.y - a.by) < 28) {
            p.y += p.y <= a.by ? -26 : 26;
          }
        });
        for (let j = 0; j < i; j++) {
          const q = pinned[j];
          if (Math.abs(p.x - q.x) < 118 && Math.abs(p.y - q.y) < 26) {
            p.y = q.y + 28;
          }
        }
        p.x = Math.max(72, Math.min(w - 72, p.x));
        p.y = Math.max(56, Math.min(h - 48, p.y));
      }

      const keySig = pinned.map(p => p.id).join(',') + '|' + docked.map(d => d.id).join(',');
      if (this._hudKeySig !== keySig) {
        this._hudKeySig = keySig;
        const pinsHtml = pinned.map(p => `
          <div class="sim-hud-pin ${p.following ? 'is-following' : ''}" data-hud-pin="${esc(p.id)}" style="--hud-col:${esc(p.color)};left:${p.x.toFixed(1)}px;top:${p.y.toFixed(1)}px;">
            <span class="sim-hud-dot"></span>
            <span class="sim-hud-k">${esc(p.label)}:</span>
            <span class="sim-hud-v">${esc(p.value)}</span>
          </div>
        `).join('');
        const dockHtml = docked.length ? `
          <div class="sim-hud-dock">
            ${docked.slice(0, 4).map(d => `
              <div class="sim-hud-chip" data-hud-dock="${esc(d.id)}" style="--hud-col:${esc(d.color)};">
                <span class="sim-hud-dot"></span>
                <span class="sim-hud-k">${esc(d.label)}:</span>
                <span class="sim-hud-v">${esc(d.value)}</span>
              </div>
            `).join('')}
          </div>
        ` : '';
        hudLayer.innerHTML = pinsHtml + dockHtml;
      } else {
        pinned.forEach(p => {
          const el = hudLayer.querySelector(`[data-hud-pin="${CSS?.escape ? CSS.escape(p.id) : p.id}"]`);
          if (el) {
            el.style.left = `${p.x.toFixed(1)}px`;
            el.style.top = `${p.y.toFixed(1)}px`;
            const vEl = el.querySelector('.sim-hud-v');
            if (vEl && vEl.textContent !== String(p.value)) vEl.textContent = String(p.value);
          }
        });
        docked.slice(0, 5).forEach(d => {
          const el = hudLayer.querySelector(`[data-hud-dock="${CSS?.escape ? CSS.escape(d.id) : d.id}"]`);
          if (el) {
            const vEl = el.querySelector('.sim-hud-v');
            if (vEl && vEl.textContent !== String(d.value)) vEl.textContent = String(d.value);
          }
        });
      }
    },

    updateReadouts() {
      if (!this.simInstance?.getSnapshot) return;
      const snap = this.simInstance.getSnapshot();
      this.inputs = snap.inputs || {};
      this.results = snap;
      this.syncGraphProgress(snap);
      if (snap.finished) {
        this.lastFinished = true;
        if (this.running) {
          this.running = false;
          this.syncRunButtonLabel();
        }
      } else {
        this.lastFinished = false;
      }

      const tlRow = document.getElementById('simTimelineRow');
      const tlRange = document.getElementById('simTimelineRange');
      const tlLabel = document.getElementById('simTimelineLabel');
      if (tlRow && tlRange && tlLabel) {
        const hasTimeline = Boolean(snap.timeline && typeof snap.timeline.progress === 'number');
        tlRow.classList.toggle('hidden', !hasTimeline);
        if (hasTimeline && !this._draggingTimeline) {
          const frac = Math.max(0, Math.min(1, snap.timeline.progress));
          tlRange.value = String(frac);
          tlRange.style.setProperty('--pct', `${(frac * 100).toFixed(2)}%`);
          tlLabel.textContent = snap.timeline.label || `${Math.round(snap.timeline.progress * 100)}%`;
        }
      }

      const metricsEl = document.getElementById('simMetrics');
      if (metricsEl && snap.metrics) {
        root.SimKit.renderMetrics(metricsEl, snap.metrics);
      }

      const chalBox = document.getElementById('simChallengeBox');
      const chalStatus = document.getElementById('simChallengeStatus');
      if (chalBox && chalStatus) {
        const passed = Boolean(snap.challengePassed);
        chalBox.classList.toggle('passed', passed);
        chalStatus.textContent = passed ? 'Challenge Completed ✓' : 'Experiment Challenge';
        if (passed && !this._chalRecorded) {
          this._chalRecorded = true;
          root.NovaLibraryHooks?.onRecordProgress(this.book.id, { challengeCompleted: true });
        }
      }
    },

    saveExperimentResult() {
      if (!this.book) return;
      const snap = this.simInstance?.getSnapshot ? this.simInstance.getSnapshot() : { inputs: this.inputs, metrics: [] };
      const entry = {
        id: 'exp-' + Date.now(),
        bookId: this.book.id,
        title: this.book.title,
        subjectName: this.book.subjectName,
        inputs: snap.inputs || {},
        metrics: snap.metrics || [],
        challengePassed: Boolean(snap.challengePassed),
        timestamp: new Date().toISOString()
      };
      root.NovaLibraryHooks?.onSaveExperiment(entry);
      const btn = document.getElementById('simSaveResultBtn');
      if (btn) {
        btn.classList.add('success');
        btn.textContent = 'Saved Experiment ✓';
        setTimeout(() => {
          btn.classList.remove('success');
          btn.textContent = 'Save Experiment Result';
        }, 1800);
      }
      root.NovaLibrary?.showToast('Experiment snapshot saved');
      this.renderGuidedPane();
    },

    renderEduPane() {
      const b = this.book;
      const e = b.edu;
      const lvlKey = this.level.toLowerCase();
      const lvlNote = e.levels?.[lvlKey] || e.levels?.intermediate || '';
      const anns = this.annotations?.length
        ? this.annotations
        : (root.NOVA_ANNOTATIONS?.getAnnotationsForBook(b) || []);
      const pane = document.getElementById('wsPane-learn');
      pane.innerHTML = `
        <div class="edu-grid">
          <div class="ws-card">
            <div class="ws-card-title"><span>Topic Introduction &amp; Concept (${esc(this.level)})</span></div>
            <p style="font-size:14px;line-height:1.65;margin-bottom:12px;color:var(--ink);">${esc(e.intro)}</p>
            <p style="font-size:14px;line-height:1.62;margin-bottom:14px;color:var(--mute);">${esc(e.concept)}</p>
            <div style="padding:12px 14px;border-radius:12px;background:rgba(255,135,61,.12);border:1px solid rgba(255,135,61,.26);color:var(--ink);font-size:14px;line-height:1.55;">
              <strong style="color:var(--nova-accent-text);">${esc(this.level)} Takeaway (${esc(b.academicLevel)}):</strong> ${esc(lvlNote)}
            </div>
          </div>

          <div class="ws-card">
            <div class="ws-card-title"><span>Formulas, Algorithms &amp; SI Units</span></div>
            <div class="edu-formula-box" style="margin-bottom:12px;">${esc(e.formula)}</div>
            <div style="font-size:14px;color:var(--mute);margin-bottom:12px;"><strong>Units:</strong> ${esc(e.units)}</div>
            <table class="edu-var-table">
              <thead><tr><th>Symbol</th><th>Parameter</th><th>Unit</th><th>Meaning</th></tr></thead>
              <tbody>
                ${e.variables.map(v => `<tr><td><code>${esc(v.symbol)}</code></td><td>${esc(v.name)}</td><td>${esc(v.unit)}</td><td>${esc(v.meaning)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>

          <div class="ws-card">
            <div class="ws-card-title"><span>Learning Objectives &amp; Key Definitions</span></div>
            <ul class="edu-list edu-objective-list" style="margin-bottom:14px;">
              ${e.objectives.map((o, index) => {
                const completed = root.NovaLibraryHooks?.getCompletedObjectives?.(b.id)?.includes(index);
                const earnsXp = root.NovaLibraryHooks?.hasStudentAccount?.();
                return `<li class="edu-objective-row"><span><small>OBJECTIVE ${index + 1}</small>${esc(o)}</span><button type="button" class="ws-btn-sm ${completed ? 'success' : ''}" data-complete-objective="${index}" ${completed ? 'disabled' : ''}>${completed ? 'Completed ✓' : earnsXp ? 'Complete · +25 XP' : 'Complete'}</button></li>`;
              }).join('')}
            </ul>
            <div style="display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line);padding-top:12px;">
              ${e.definitions.map(d => `<div style="font-size:14px;line-height:1.5;color:var(--mute);"><strong style="color:var(--ink);">${esc(d.term)}:</strong> ${esc(d.def)}</div>`).join('')}
            </div>
          </div>

          <div class="ws-card">
            <div class="ws-card-title"><span>Step-by-Step Worked Example</span></div>
            <p style="font-size:14px;font-weight:500;margin-bottom:12px;color:var(--ink);">${esc(e.workedExample.problem)}</p>
            <ol class="edu-list" style="margin-bottom:14px;">
              ${e.workedExample.steps.map(s => `<li>${esc(s)}</li>`).join('')}
            </ol>
            <div style="padding:10px 14px;border-radius:10px;background:#1b6e42;color:#fff;font-size:14px;font-weight:600;">
              Answer: ${esc(e.workedExample.answer)}
            </div>
          </div>

          <div class="ws-card">
            <div class="ws-card-title"><span>Real-World Applications</span></div>
            <ul class="edu-list">
              ${e.realWorld.map(r => `<li>${esc(r)}</li>`).join('')}
            </ul>
          </div>

          <div class="ws-card">
            <div class="ws-card-title"><span>Common Mistakes to Avoid</span></div>
            <ul class="edu-list">
              ${e.mistakes.map(m => `<li>${esc(m)}</li>`).join('')}
            </ul>
          </div>

          ${anns.length ? `
            <div class="ws-card edu-span-all">
              <div class="ws-card-title">
                <span>Key Model Components &amp; Relationships (${anns.length})</span>
                <button class="ws-btn-sm" type="button" onclick="window.NovaWorkspace.switchTab('lab')">Inspect in 3D/2D Lab →</button>
              </div>
              <div class="edu-arch-grid">
                ${anns.map(a => `
                  <div style="padding:12px 14px;border-radius:12px;background:var(--nova-subsurface);border:1px solid rgba(255,135,61,.2);border-left:3px solid ${esc(a.color)};display:flex;flex-direction:column;gap:5px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <strong style="font-size:14px;color:var(--ink);">${esc(a.name)}</strong>
                      <span class="sim-comp-cat">${esc(a.category || 'Part')}</span>
                    </div>
                    <div style="font-size:14px;color:var(--mute);line-height:1.48;">${esc(a.function)}</div>
                    ${a.formula ? `<div class="sim-comp-formula" style="margin-top:2px;">${esc(a.formula)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
      pane.querySelectorAll('[data-complete-objective]').forEach(button => {
        button.addEventListener('click', async () => {
          const objectiveIndex = Number(button.dataset.completeObjective);
          button.disabled = true;
          button.textContent = 'Saving…';
          try {
            const result = await root.NovaLibraryHooks?.completeObjective?.(b.id, objectiveIndex);
            if (result?.alreadyCompleted) root.NovaLibrary?.showToast('This objective is already complete.');
            else if (result?.localOnly) root.NovaLibrary?.showToast('Marked complete on this device. Sign in to sync your progress.');
            this.renderEduPane();
          } catch (error) {
            button.disabled = false;
            button.textContent = 'Complete';
            root.NovaLibrary?.showToast(error.message || 'Unable to save objective progress');
          }
        });
      });
    },

    renderGuidedPane() {
      const b = this.book;
      const g = b.edu.guidedExperiment;
      const savedExps = (root.NovaLibraryHooks?.getExperiments(b.id) || []);
      const pane = document.getElementById('wsPane-guided');
      pane.innerHTML = `
        <div class="guided-grid">
          <div class="ws-card guided-card">
            <div class="ws-card-title">
              <span>Guided Experiment Protocol</span>
              <span class="sim-comp-cat">${esc(b.subjectName)}</span>
            </div>
            <div class="guided-goal-box">
              <strong style="color:var(--nova-accent-text);">Experiment Goal:</strong> ${esc(g.goal)}
            </div>
            <ol class="guided-steps-list">
              ${g.steps.map((s, idx) => `
                <li class="guided-step-item">
                  <span class="guided-step-num">${idx + 1}</span>
                  <span>${esc(s)}</span>
                </li>
              `).join('')}
            </ol>
            <div style="padding:12px 15px;border-radius:12px;background:rgba(255,135,61,.1);border:1px solid rgba(255,135,61,.24);color:var(--ink);font-size:14px;line-height:1.55;">
              <strong style="color:var(--nova-accent-text);">What to Observe:</strong> ${esc(g.observe)}
            </div>
            <div style="padding:10px 14px;border-radius:10px;background:var(--nova-subsurface);border:1px solid rgba(255,135,61,.18);font-size:14px;color:var(--mute);">
              <strong style="color:var(--ink);">Target Challenge:</strong> ${esc(b.edu.challenge.description)}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;padding-top:6px;">
              <button class="ws-btn-sm primary" type="button" onclick="window.NovaWorkspace.switchTab('lab')">Open Simulation Lab →</button>
              <button class="ws-btn-sm" type="button" onclick="window.NovaWorkspace.switchTab('tutor');window.NovaWorkspace.askTutor('Explain how to complete the guided experiment and what I should observe.','hint');">Ask Tutor for Experiment Hint</button>
            </div>
          </div>

          <div class="ws-card guided-card">
            <div class="ws-card-title">
              <span>Saved Experiment Snapshots (${savedExps.length})</span>
              <button class="ws-btn-sm primary" type="button" onclick="window.NovaWorkspace.saveExperimentResult()">+ Capture Current Run</button>
            </div>
            ${!savedExps.length
              ? `<div class="guided-empty-state">
                  <div style="width:42px;height:42px;border-radius:50%;background:rgba(255,135,61,.16);border:1px solid rgba(255,135,61,.38);display:flex;align-items:center;justify-content:center;color:var(--nova-accent-text);font-weight:700;font-size:16px;">⚗</div>
                  <div style="font-weight:600;font-size:15px;color:var(--ink);">No experiment snapshots saved for ${esc(b.title)} yet</div>
                  <p style="font-size:14px;color:var(--mute);max-width:400px;line-height:1.5;">
                    Adjust variables in the Simulation Lab, run a trial, and click <strong>Save Experiment Result</strong> (or capture the baseline state now) to compare trials side-by-side.
                  </p>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:4px;">
                    <button class="ws-btn-sm primary" type="button" onclick="window.NovaWorkspace.saveExperimentResult()">Capture Current State</button>
                    <button class="ws-btn-sm" type="button" onclick="window.NovaWorkspace.switchTab('lab')">Go to Simulation Lab</button>
                  </div>
                </div>`
              : `<div class="snapshot-grid">
                  ${savedExps.map((ex, idx) => {
                    const inpList = Object.entries(ex.inputs || {}).slice(0, 5);
                    return `
                      <div class="snapshot-card">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                          <span style="font-size:14px;color:var(--mute);">#${savedExps.length - idx} · ${new Date(ex.timestamp).toLocaleString()}</span>
                          <span class="sim-comp-cat" style="background:${ex.challengePassed ? 'rgba(57,255,136,.18)' : 'rgba(255,135,61,.16)'};color:${ex.challengePassed ? 'var(--nova-pass)' : 'var(--nova-accent-text)'};">${ex.challengePassed ? 'Challenge Passed ✓' : 'Recorded'}</span>
                        </div>
                        ${inpList.length ? `<div style="display:flex;flex-wrap:wrap;gap:6px;font-size:14px;color:var(--mute);">${inpList.map(([k, v]) => `<span style="padding:2px 7px;border-radius:6px;background:rgba(255,135,61,.1);border:1px solid rgba(255,135,61,.18);">${esc(k)}: <b style="color:var(--ink);">${esc(String(v))}</b></span>`).join('')}</div>` : ''}
                        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
                          ${(ex.metrics || []).map(m => `<div style="padding:6px 8px;border-radius:8px;background:var(--nova-subsurface);font-size:14px;"><div style="color:var(--mute);font-size:14px;text-transform:uppercase;">${esc(m.label)}</div><div style="color:var(--nova-accent-text);font-weight:600;">${esc(m.value)}</div></div>`).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>`
            }
          </div>
        </div>
      `;
    },

    renderQuizPane() {
      const b = this.book;
      const pane = document.getElementById('wsPane-quiz');
      const questions = b.quiz || [];
      let score = 0;
      let answeredCount = 0;
      questions.forEach((q, idx) => {
        if (this.quizAnswers[idx] != null) answeredCount++;
        if (this.quizSubmitted && this.quizAnswers[idx] === q.correctIndex) score++;
      });
      const pctDone = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
      const chalPassed = Boolean(this.results?.challengePassed);

      pane.innerHTML = `
        <div class="quiz-layout">
          <div class="quiz-main">
            <div class="ws-card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
              <div>
                <div style="font-family:'Inter Tight',sans-serif;font-weight:600;font-size:17px;color:var(--ink);">Knowledge Check — ${esc(b.title)}</div>
                <div style="font-size:14px;color:var(--mute);">${questions.length} conceptual, formula, prediction &amp; scenario questions · ${answeredCount}/${questions.length} answered</div>
              </div>
              <div style="display:flex;gap:10px;align-items:center;">
                ${this.quizSubmitted ? `<span style="font-weight:700;font-size:15px;color:${score / Math.max(1, questions.length) >= 0.6 ? 'var(--nova-pass)' : 'var(--nova-accent-text)'};">Score: ${score} / ${questions.length} (${Math.round(score / questions.length * 100)}%)</span>` : ''}
                <button id="quizSubmitBtn" class="ws-btn-sm primary" type="button" ${!this.quizSubmitted && answeredCount < questions.length ? 'disabled title="Answer every question before submitting"' : ''}>${this.quizSubmitted ? 'Retake Quiz' : 'Check & Save Score'}</button>
              </div>
            </div>

            ${questions.map((q, qi) => {
              const chosen = this.quizAnswers[qi];
              const isCorrect = this.quizSubmitted && chosen === q.correctIndex;
              return `
                <div id="quizQ-${qi}" class="quiz-q-card">
                  <div class="quiz-q-type">Question ${qi + 1} · ${esc(q.type.replace('_', ' '))}</div>
                  <div class="quiz-q-prompt">${esc(q.prompt)}</div>
                  <div class="quiz-opts">
                    ${q.options.map((opt, oi) => {
                      let cls = 'quiz-opt';
                      if (chosen === oi) cls += ' selected';
                      if (this.quizSubmitted) {
                        if (oi === q.correctIndex) cls += ' correct';
                        else if (chosen === oi) cls += ' wrong';
                      }
                      return `<button type="button" class="${cls}" data-q="${qi}" data-o="${oi}" ${this.quizSubmitted ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${this.quizSubmitted ? `
                    <div class="quiz-feedback">
                      <div><strong>${isCorrect ? 'Correct ✓' : 'Not quite ✗'}</strong> — ${esc(q.explanation)}</div>
                      ${!isCorrect && chosen != null && q.wrongExplanations?.length ? `<div style="margin-top:4px;color:var(--mute);">Why option ${String.fromCharCode(65 + chosen)} wasn’t right: ${esc(q.wrongExplanations[Math.min(chosen, q.wrongExplanations.length - 1)] || 'Review formula/concept above.')}</div>` : ''}
                      ${!isCorrect ? `<button type="button" class="ws-btn-sm" style="margin-top:8px;" data-explain-q="${qi}">Ask NOVA AI Tutor to Explain This →</button>` : ''}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <aside class="quiz-sidebar" aria-label="Quiz progress and simulation challenge">
            <div class="ws-card">
              <div class="ws-card-title">
                <span>Quiz Progress</span>
                <span style="color:var(--nova-accent-text);font-size:14px;">${answeredCount} / ${questions.length} (${pctDone}%)</span>
              </div>
              <div style="height:8px;border-radius:999px;background:var(--nova-subsurface);border:1px solid rgba(255,135,61,.2);overflow:hidden;margin-bottom:14px;">
                <div style="width:${pctDone}%;height:100%;background:linear-gradient(90deg,var(--nova-accent-text),#FF873D);transition:width .2s ease;"></div>
              </div>
              <div class="quiz-nav-pills">
                ${questions.map((q, qi) => {
                  const chosen = this.quizAnswers[qi];
                  let cls = 'quiz-nav-pill';
                  if (this.quizSubmitted) cls += (chosen === q.correctIndex ? ' correct' : ' wrong');
                  else if (chosen != null) cls += ' answered';
                  return `<button type="button" class="${cls}" data-jump-q="${qi}">Q${qi + 1}</button>`;
                }).join('')}
              </div>
            </div>

            <div class="challenge-box ${chalPassed ? 'passed' : ''}">
              <div class="challenge-status">${chalPassed ? 'Challenge Completed ✓' : 'Interactive Lab Challenge'}</div>
              <div style="font-weight:600;font-size:14px;margin-bottom:5px;color:var(--ink);">${esc(b.edu.challenge.title)}</div>
              <div style="font-size:14px;line-height:1.5;color:var(--mute);margin-bottom:8px;">${esc(b.edu.challenge.description)}</div>
              <div style="font-size:14px;color:var(--nova-accent-text);margin-bottom:10px;">Hint: ${esc(b.edu.challenge.checkHint)}</div>
              <button class="ws-btn-sm primary" type="button" onclick="window.NovaWorkspace.switchTab('lab')">Test in Simulation Lab →</button>
            </div>

            <div class="ws-card">
              <div class="ws-card-title"><span>Quick Formula &amp; Hints</span></div>
              <div class="edu-formula-box" style="margin-bottom:8px;font-size:14px;">${esc(b.edu.formula)}</div>
              <div style="font-size:14px;color:var(--mute);">Difficulty: <strong style="color:var(--ink);">${esc(b.difficulty)}</strong> · Level: <strong style="color:var(--ink);">${esc(this.level)}</strong></div>
            </div>
          </aside>
        </div>
      `;

      pane.querySelectorAll('[data-jump-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(`quizQ-${btn.dataset.jumpQ}`);
          target?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
        });
      });

      pane.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = parseInt(btn.dataset.q, 10);
          const oi = parseInt(btn.dataset.o, 10);
          this.quizAnswers[qi] = oi;
          this.renderQuizPane();
        });
      });

      pane.querySelectorAll('[data-explain-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = parseInt(btn.dataset.explainQ, 10);
          const q = questions[qi];
          const chosenIdx = this.quizAnswers[qi];
          this.lastQuizMistake = {
            prompt: q.prompt,
            chosen: chosenIdx != null ? q.options[chosenIdx] : 'Unanswered',
            correct: q.options[q.correctIndex],
            explanation: q.explanation
          };
          this.switchTab('tutor');
          this.askTutor(`Why did I miss Question ${qi + 1}: "${q.prompt}"?`, 'quiz_explain');
        });
      });

      document.getElementById('quizSubmitBtn').addEventListener('click', async (event) => {
        if (this.quizSubmitted) {
          this.quizAnswers = {};
          this.quizSubmitted = false;
          this.renderQuizPane();
          return;
        }
        if (answeredCount < questions.length) return;
        const button = event.currentTarget;
        button.disabled = true;
        button.textContent = 'Checking…';
        let correctCount = 0;
        questions.forEach((q, idx) => { if (this.quizAnswers[idx] === q.correctIndex) correctCount++; });
        try {
          const result = await root.NovaLibraryHooks?.onSaveQuiz({
            bookId: b.id,
            title: b.title,
            subjectName: b.subjectName,
            score: correctCount,
            totalQuestions: questions.length,
            answers: questions.map((_q, idx) => this.quizAnswers[idx]),
            timestamp: new Date().toISOString()
          });
          this.lastQuizScore = result?.score ?? correctCount;
          this.quizSubmitted = true;
          this.renderQuizPane();
        } catch (error) {
          button.disabled = false;
          button.textContent = 'Check & Save Score';
          root.NovaLibrary?.showToast(error.message || 'Unable to save quiz result');
        }
      });
    },

    renderTutorContext() {
      const box = document.getElementById('tutorContextSidebar');
      if (!box || !this.book) return;
      const b = this.book;
      const snap = this.simInstance?.getSnapshot ? this.simInstance.getSnapshot() : { inputs: this.inputs, metrics: this.results?.metrics || [] };
      const metrics = snap.metrics || [];
      const inpPairs = Object.entries(snap.inputs || {}).filter(([k]) => k !== 'selected').slice(0, 6);
      const sel = this.selectedAnnotation;
      const anns = this.annotations || [];

      box.innerHTML = `
        <div class="ws-card">
          <div class="ws-card-title">
            <span>Live Simulation Telemetry</span>
            <button class="ws-btn-sm" type="button" onclick="window.NovaWorkspace.switchTab('lab')" style="min-height:30px;padding:4px 12px;font-size:14px;">Open Lab →</button>
          </div>
          ${inpPairs.length ? `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              ${inpPairs.map(([k, v]) => `<span style="padding:3px 8px;border-radius:7px;background:var(--nova-subsurface);border:1px solid rgba(255,135,61,.2);font-size:14px;color:var(--mute);">${esc(k)}: <strong style="color:var(--nova-accent-text);">${esc(String(v))}</strong></span>`).join('')}
            </div>
          ` : ''}
          <div class="sim-metrics-grid">
            ${(metrics.length ? metrics : [{ label: 'Status', value: 'Ready at t = 0' }]).map(m => `
              <div class="sim-metric">
                <div class="sim-metric-label">${esc(m.label)}</div>
                <div class="sim-metric-val" style="font-size:14px;">${esc(m.value)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ws-card">
          <div class="ws-card-title">
            <span>${sel ? `Focused Part: ${esc(sel.name)}` : 'Labeled Model Components'}</span>
            <span style="font-size:14px;color:var(--nova-accent-text);">Level: ${esc(this.level)}</span>
          </div>
          ${sel ? `
            <div style="font-size:14px;line-height:1.5;color:var(--mute);margin-bottom:10px;">
              <strong style="color:var(--ink);">Function:</strong> ${esc(sel.function)}
              ${sel.formula ? `<div class="sim-comp-formula" style="margin-top:6px;">${esc(sel.formula)}</div>` : ''}
            </div>
          ` : ''}
          ${anns.length ? `
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${anns.map(a => `
                <button type="button" class="sim-comp-chip ${sel?.id === a.id ? 'active' : ''}" data-tutor-comp="${esc(a.id)}">
                  <span class="sim-label-dot" style="background:${esc(a.color)};width:8px;height:8px;"></span>
                  <span>${esc(a.name)}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="ws-card">
          <div class="ws-card-title"><span>Core Formula &amp; Challenge</span></div>
          <div class="edu-formula-box" style="margin-bottom:8px;font-size:14px;">${esc(b.edu.formula)}</div>
          <div style="font-size:14px;color:var(--mute);line-height:1.5;"><strong style="color:var(--nova-accent-text);">Challenge:</strong> ${esc(b.edu.challenge.description)}</div>
        </div>
      `;

      box.querySelectorAll('[data-tutor-comp]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.selectAnnotationById(btn.dataset.tutorComp);
          this.renderTutorContext();
          const a = (this.annotations || []).find(x => x.id === btn.dataset.tutorComp);
          if (a) this.askTutor(`Explain ${a.name} in ${this.book.title}: function, formula, and role in this run.`, 'annotation');
        });
      });
    },

    renderTutorMessages() {
      this.renderTutorContext();
      const box = document.getElementById('tutorMessages');
      if (!box) return;
      box.innerHTML = this.tutorMessages.map(m => {
        if (m.role === 'user') {
          return `<div class="tutor-msg user">${esc(m.text)}</div>`;
        }
        const badge = m.source === 'gemini'
          ? '<div class="tutor-source-badge gemini">Gemini AI</div>'
          : (m.source === 'error'
            ? '<div class="tutor-source-badge">Gemini API Error</div>'
            : (m.source === 'fallback' ? '<div class="tutor-source-badge">Rule-Based Tutor Fallback</div>' : ''));
        const content = window.NovaTutorFormatting
          ? window.NovaTutorFormatting.render(m.text)
          : `<div class="tutor-rich-text">${esc(m.text).replace(/\r?\n/g, '<br>')}</div>`;
        return `<div class="tutor-msg ai">${badge}${content}</div>`;
      }).join('');
      box.scrollTop = box.scrollHeight;
    },

    async askTutor(question, mode) {
      const snap = this.simInstance?.getSnapshot ? this.simInstance.getSnapshot() : { inputs: this.inputs, metrics: [] };
      const history = this.tutorMessages
        .filter(m => m.source !== 'system')
        .slice(-6)
        .map(m => ({ role: m.role, text: m.text }));

      this.tutorMessages.push({ role: 'user', text: question });
      this.renderTutorMessages();

      const sel = this.selectedAnnotation;
      const payload = {
        bookId: this.book.id,
        simId: this.book.simId,
        subject: this.book.subjectName,
        topic: this.book.title,
        learningLevel: this.level,
        academicLevel: this.book.academicLevel,
        inputs: snap.inputs || {},
        results: snap.metrics || [],
        challengePassed: Boolean(snap.challengePassed),
        playback: {
          running: this.running,
          speed: this.speed,
          progress: snap.timeline?.progress ?? null,
          timeLabel: snap.timeline?.label ?? null
        },
        selectedAnnotation: sel ? {
          id: sel.id,
          name: sel.name,
          category: sel.category || '',
          color: sel.color,
          overview: sel.overview || '',
          function: sel.function,
          importance: sel.importance,
          howItWorks: sel.howItWorks || '',
          formula: sel.formula || '',
          variables: sel.variables || '',
          relatedConcepts: sel.relatedConcepts || []
        } : null,
        history,
        question,
        mode: mode || 'question',
        quizContext: this.lastQuizMistake || null
      };

      try {
        const res = await fetch('/api/tutor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(data?.error || `Tutor request failed (HTTP ${res.status}).`);
        }
        if (data?.source !== 'gemini' || typeof data.reply !== 'string' || !data.reply.trim()) {
          throw new Error('The tutor endpoint did not return a Gemini-generated answer.');
        }
        this.tutorMessages.push({
          role: 'ai',
          source: 'gemini',
          text: data.reply
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown Gemini request error.';
        this.tutorMessages.push({
          role: 'ai',
          source: 'error',
          text: message.startsWith('Gemini') ? message : `Gemini request failed: ${message}`
        });
      }
      this.renderTutorMessages();
    }
  };

  function buildClientFallbackTutor(book, ctx) {
    const e = book.edu;
    const metricsTxt = (ctx.results || []).map(m => `${m.label}: ${m.value}`).join(', ') || 'Run the simulation to inspect values';
    if (ctx.selectedAnnotation && (ctx.mode === 'annotation' || String(ctx.question || '').toLowerCase().includes(ctx.selectedAnnotation.name.toLowerCase()))) {
      const a = ctx.selectedAnnotation;
      return `[Fallback] ${a.name} (${book.title}):\nFunction: ${a.function}\nImportance: ${a.importance}${a.formula ? `\nFormula: ${a.formula}` : ''}\nLive state: ${metricsTxt}`;
    }
    if (ctx.mode === 'formula') {
      return `[Fallback] Key formula/algorithm for ${book.title}:\n${e.formula}\nUnits: ${e.units}`;
    }
    if (ctx.mode === 'results') {
      return `[Fallback] Current Simulation Metrics for ${book.title}: ${metricsTxt}.\n${e.concept}`;
    }
    if (ctx.mode === 'hint') {
      return `[Fallback] Challenge Hint: ${e.challenge.checkHint}`;
    }
    if (ctx.mode === 'quiz_explain' && ctx.quizContext) {
      return `[Fallback] Question: ${ctx.quizContext.prompt}\nYour choice: ${ctx.quizContext.chosen}\nCorrect answer: ${ctx.quizContext.correct}\nWhy: ${ctx.quizContext.explanation}`;
    }
    return `[Fallback — Server/Gemini unreachable] ${e.intro}\nFormula: ${e.formula}\nLive readout: ${metricsTxt}`;
  }

  root.NovaWorkspace = Workspace;
})(typeof window !== 'undefined' ? window : globalThis);
