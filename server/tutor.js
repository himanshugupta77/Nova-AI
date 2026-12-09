const catalog = require('../js/data/index.js');

function buildFallbackReply({ book, level, mode, question, liveInputs, liveMetrics, quizContext, selectedAnnotation, playback }) {
  const edu = book.edu || {};
  const metricsLine = Array.isArray(liveMetrics) && liveMetrics.length
    ? liveMetrics.map(m => `${m.label}: ${m.value}`).join(' | ')
    : 'No live readings captured yet.';
  const inputsLine = liveInputs && Object.keys(liveInputs).length
    ? Object.entries(liveInputs).map(([k, v]) => `${k}=${v}`).join(', ')
    : 'default configuration';
  const playbackNote = playback?.timeLabel ? ` (Timeline position: ${playback.timeLabel})` : '';
  const qLower = String(question || '').toLowerCase();

  if (selectedAnnotation && (mode === 'annotation' || qLower.includes(selectedAnnotation.name.toLowerCase()) || qLower.includes('important') || qLower.includes('this') || qLower.includes('does'))) {
    return [
      `${selectedAnnotation.name}${selectedAnnotation.category ? ` [${selectedAnnotation.category}]` : ''} in ${book.title} (${book.subjectName}):`,
      selectedAnnotation.overview ? `• Overview: ${selectedAnnotation.overview}` : '',
      `• Function: ${selectedAnnotation.function}`,
      `• Why It Matters: ${selectedAnnotation.importance}`,
      selectedAnnotation.howItWorks ? `• How It Works: ${selectedAnnotation.howItWorks}` : '',
      selectedAnnotation.formula ? `• Formula / Law: ${selectedAnnotation.formula}` : `• Governing Topic Formula: ${edu.formula}`,
      selectedAnnotation.variables ? `• Related Variables: ${selectedAnnotation.variables}` : '',
      Array.isArray(selectedAnnotation.relatedConcepts) && selectedAnnotation.relatedConcepts.length ? `• Related Concepts: ${selectedAnnotation.relatedConcepts.join(', ')}` : '',
      `• Live Simulation State${playbackNote}: ${metricsLine} (Inputs: ${inputsLine})`
    ].filter(Boolean).join('\n');
  }

  if (mode === 'quiz_explain' && quizContext) {
    return `Quiz Question Review (${book.title}):\nQuestion: ${quizContext.prompt}\nYour Answer: ${quizContext.chosen}\nCorrect Answer: ${quizContext.correct}\n\nExplanation: ${quizContext.explanation}\n\n${edu.concept}`;
  }

  if (mode === 'formula') {
    const vars = (edu.variables || []).map(v => `- ${v.symbol} (${v.name}, ${v.unit}): ${v.meaning}`).join('\n');
    return `Core relationship for ${book.title}:\n${edu.formula}\n\nVariable breakdown:\n${vars}\n\n(${level} focus: ${edu.levels?.[level] || edu.concept})`;
  }

  if (mode === 'results') {
    return `Live Simulation Telemetry (${book.title})${playbackNote}:\nInputs: ${inputsLine}\nMeasured Outputs: ${metricsLine}\n\nPhysical/Theoretical interpretation: ${edu.concept}`;
  }

  if (mode === 'sensitivity') {
    return `How parameters govern ${book.title}:\nPrimary variables: ${(edu.variables || []).map(v => `${v.symbol} (${v.name})`).join(', ')}.\n\nIn "${edu.formula}", scaling primary numerator parameters (e.g. Amplitude, Force, Gain, Learning Rate) increases peak magnitude/rate, while period/wavelength/damping terms shift spacing or stabilize oscillation. Current state${playbackNote}: ${metricsLine}`;
  }

  if (mode === 'hint') {
    const ch = edu.challenge || {};
    return `Challenge Target — ${ch.title || book.title}:\nGoal: ${ch.description || ch.targetSummary}\nHint: ${ch.checkHint || 'Adjust one primary control at a time and watch the live metrics.'}\n\nYour current outputs: ${metricsLine}`;
  }

  if (mode === 'example') {
    const ex = edu.workedExample || {};
    return `Worked Numerical Example for ${book.title}:\nProblem: ${ex.problem}\n\nSteps:\n${(ex.steps || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nFinal Answer: ${ex.answer}`;
  }

  if (mode === 'practice') {
    const q = (book.quiz && book.quiz[0]) || null;
    if (q) {
      return `Quick Practice Check on ${book.title}:\n${q.prompt}\nOptions:\n${q.options.map((o, i) => `  ${i + 1}) ${o}`).join('\n')}\n\nTest your answer by running an experiment or checking the Quiz tab!`;
    }
  }

  const mistakeNote = (edu.mistakes || []).length ? `\n\nCommon pitfall to watch for: ${edu.mistakes[0]}` : '';
  const levelText = edu.levels?.[level] || edu.concept;

  // Special mathematical query grounding (e.g., sine/wave start at zero, amplitude effect)
  if ((book.simId === 'mat-05-waves' || book.simId === 'mat-04-unitcircle') && (qLower.includes('zero') || qLower.includes('amplitude'))) {
    const A = liveInputs?.A ?? 1.5;
    const phi = liveInputs?.phiDeg ?? 0;
    const D = liveInputs?.D ?? 0;
    if (qLower.includes('amplitude')) {
      return `Amplitude Impact on ${book.title}:\nAmplitude |A| (currently ${A}) scales vertical displacement symmetrically around midline D=${D} without changing period T = 2π/B or x-intercepts. Doubling A doubles peak crest height to ${(D + A).toFixed(2)} and trough depth to ${(D - A).toFixed(2)}.\nLive telemetry${playbackNote}: ${metricsLine}`;
    }
    return `Why Sine Starts at 0 (for φ=${phi}°, D=${D}):\nOn the unit circle at angle θ = 0, point P sits at (cos 0, sin 0) = (1, 0), so vertical height sin(0) = 0 while horizontal cos(0) = 1. When phase shift φ=0° and midline D=0, y = A·sin(B·0 + 0) + 0 = 0 at x = 0.\nLive telemetry${playbackNote}: ${metricsLine}`;
  }

  if (qLower.includes('why') || qLower.includes('how') || qLower.includes('explain')) {
    return `${book.title} (${level} explanation):\n${edu.intro}\n\nMechanism: ${levelText}\nGoverning model: ${edu.formula}\n\nObserved in your current run (${inputsLine})${playbackNote}: ${metricsLine}${mistakeNote}`;
  }

  return `${book.title} — Study Guide:\n${levelText}\n\nKey equation/algorithm: ${edu.formula}\nLive run status${playbackNote}: ${metricsLine}\nTip for your next step: ${(edu.guidedExperiment?.steps || [])[0] || edu.challenge?.checkHint}${mistakeNote}`;
}

async function askTutor(body = {}) {
  const bookId = body.bookId || body.simId;
  const level = String(body.learningLevel || body.level || 'intermediate').toLowerCase();
  const mode = body.mode || 'question';
  const question = body.question || '';
  const liveInputs = body.liveInputs || body.inputs || {};
  const liveMetrics = body.liveMetrics || body.results || [];
  const history = body.history || [];
  const quizContext = body.quizContext || null;
  const selectedAnnotation = body.selectedAnnotation || null;
  const playback = body.playback || null;
  const book = catalog.getById(bookId);
  if (!book) {
    throw new Error(`Unknown simulation book: ${bookId}`);
  }

  const apiKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim();
  if (!apiKey) {
    return {
      reply: buildFallbackReply({ book, level, mode, question, liveInputs, liveMetrics, quizContext, selectedAnnotation, playback }),
      source: 'fallback',
      model: 'nova-rule-tutor'
    };
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const edu = book.edu || {};
  const systemPrompt = [
    `You are NOVA AI Tutor inside the interactive academic simulation "${book.title}" (${book.subjectName} — ${book.topicName}).`,
    `Student level: ${level} (${book.academicLevel}). Answer concisely, step-by-step, and ground explanations directly in live simulation data without fabricating values.`,
    `Topic Concept: ${edu.concept}`,
    `Formulas/Algorithm: ${edu.formula}`,
    `Challenge Goal: ${edu.challenge?.description || ''}`,
    `Live Simulation Inputs: ${JSON.stringify(liveInputs)}`,
    `Live Computed Metrics: ${JSON.stringify(liveMetrics)}`,
    playback ? `Playback State: ${JSON.stringify(playback)}` : '',
    selectedAnnotation ? `Currently Selected Interactive Component Label: ${JSON.stringify(selectedAnnotation)}` : '',
    quizContext ? `Quiz Question Context: ${JSON.stringify(quizContext)}` : '',
    `Mode requested: ${mode}.`
  ].filter(Boolean).join('\n');

  const contents = [];
  (history || []).slice(-6).forEach(msg => {
    contents.push({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(msg.text || '') }]
    });
  });
  contents.push({
    role: 'user',
    parts: [{ text: question || `Please address mode "${mode}" for the live simulation state above.` }]
  });

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 600 }
      })
    });
    if (!resp.ok) {
      throw new Error(`Gemini HTTP ${resp.status}`);
    }
    const json = await resp.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty Gemini candidate');
    return { reply: text, source: 'gemini', model };
  } catch {
    return {
      reply: buildFallbackReply({ book, level, mode, question, liveInputs, liveMetrics, quizContext, selectedAnnotation, playback }),
      source: 'fallback',
      model: 'nova-rule-tutor'
    };
  }
}

module.exports = { askTutor };
