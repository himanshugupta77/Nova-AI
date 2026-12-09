(function (root) {
  const sims = root.NOVA_SIMS || {};
  const catalog = root.NOVA_CATALOG;
  const annotations = root.NOVA_ANNOTATIONS;
  const models = root.NOVA_3D_MODELS;

  const specs = {};
  if (catalog && Array.isArray(catalog.ALL_BOOKS)) {
    for (const book of catalog.ALL_BOOKS) {
      const factory = sims[book.simId];
      const source = typeof factory === 'function' ? factory.toString() : '';
      const mode = models?.getMode?.(book) || 'hybrid';
      const preferredMode = models?.getPreferredMode?.(book) || '2d';
      const labels = annotations?.getAnnotationsForBook?.(book) || [];
      // Keep the catalog, workspace controls, and renderer declaration aligned.
      // is3D is the chapter's opening view, not its available view set.
      book.is3D = preferredMode === '3d';
      book.visualizationModes = ['2d', '3d'];
      specs[book.simId] = Object.freeze({
        id: book.simId,
        title: book.title,
        subject: book.subjectName,
        concept: book.topicName || book.edu?.concept || book.title,
        mode,
        preferredMode,
        visualizationModes: ['2d', '3d'],
        sceneKey: `nova-topic-scene:${book.simId}`,
        rendererFactory: factory,
        renderer2D: `NOVA_SIMS[${JSON.stringify(book.simId)}]`,
        renderer3D: models?.THREE_D_IDS?.has(book.simId) || models?.HYBRID_IDS?.has(book.simId)
          ? `NOVA_SIMS[${JSON.stringify(book.simId)}] native Three.js view`
          : 'NOVA_3D_MODELS.mountForSimulation',
        rendererFactoryKey: `NOVA_SIMS[${JSON.stringify(book.simId)}]`,
        topicSpecific: typeof factory === 'function',
        scientificObjects: labels.map(item => ({ id: item.id, name: item.name, color: item.color })),
        componentRelationships: labels.map(item => ({ id: item.id, relatedConcepts: item.relatedConcepts || [] })),
        labels: labels.map(item => ({ id: item.id, name: item.name, color: item.color, anchor: { x: item.nx, y: item.ny } })),
        mathematicalModel: book.edu?.formula || '',
        educationalObjective: book.edu?.objectives?.[0] || book.edu?.concept || book.title,
        adjustableVariables: book.edu?.variables || [],
        playback: {
          startsPaused: true,
          initialTime: 0,
          hasTick: /\btick\s*\(/.test(source),
          hasStep: /\bstep\s*\(/.test(source),
          hasReset: /\breset\s*\(/.test(source),
          timeStateIsFactoryOwned: true
        },
        metricsSource: 'rendererFactory(ctx).getSnapshot().metrics',
        tutorContext: {
          topic: book.topicName || book.title,
          formula: book.edu?.formula || '',
          objective: book.edu?.objectives || [],
          variables: book.edu?.variables || []
        }
      });
    }
  }

  root.NOVA_SIMS_INDEX = {
    getEngine(simId) {
      return sims[simId] || null;
    },
    getSpec(simId) {
      return specs[simId] || null;
    },
    getAllSpecs() {
      return Object.values(specs);
    },
    getCoverageReport() {
      if (!catalog) return { total: 0, registered: 0, missing: [] };
      const missing = catalog.ALL_BOOKS
        .filter(b => typeof sims[b.simId] !== 'function')
        .map(b => b.simId);
      const missingSpecs = catalog.ALL_BOOKS
        .filter(b => !specs[b.simId] || !specs[b.simId].topicSpecific)
        .map(b => b.simId);
      const missingViews = catalog.ALL_BOOKS
        .filter(b => !specs[b.simId]?.visualizationModes?.includes('2d') || !specs[b.simId]?.visualizationModes?.includes('3d') || !models3dSupported(b))
        .map(b => b.simId);
      return {
        total: catalog.ALL_BOOKS.length,
        registered: catalog.ALL_BOOKS.length - missing.length,
        missing,
        specified: catalog.ALL_BOOKS.length - missingSpecs.length,
        missingSpecs,
        dualViewCount: catalog.ALL_BOOKS.length - missingViews.length,
        missingViews,
        uniqueSceneKeys: new Set(Object.values(specs).map(s => s.sceneKey)).size
      };
    }
  };
  root.NOVA_SIM_SPECS = specs;

  function models3dSupported(book) {
    return models?.is3DSupported?.(book) && Array.isArray(book.visualizationModes) && book.visualizationModes.includes('2d');
  }
})(window);
