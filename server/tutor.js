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

function tutorError(message, status, code, details = {}) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  Object.assign(error, details);
  return error;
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
    throw tutorError(`Unknown simulation book: ${bookId}`, 400, 'UNKNOWN_SIMULATION_BOOK');
  }

  const apiKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim();
  if (!apiKey) {
    throw tutorError('Gemini is not configured for this deployment. Set GEMINI_API_KEY in the Production environment.', 503, 'GEMINI_NOT_CONFIGURED');
  }

  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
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

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  let resp;
  try {
    resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 600 }
      })
    });
  } catch (cause) {
    const networkType = cause?.name || 'NetworkError';
    console.error('[Gemini] Request could not reach the provider.', { model, networkType });
    throw tutorError('Could not reach the Gemini API. Check connectivity and try again.', 502, 'GEMINI_NETWORK_ERROR');
  }

  let json;
  try {
    json = await resp.json();
  } catch {
    console.error('[Gemini] Provider returned an unreadable response.', { model, httpStatus: resp.status });
    throw tutorError(`Gemini returned an unreadable response (HTTP ${resp.status}).`, 502, 'GEMINI_INVALID_RESPONSE');
  }

  if (!resp.ok) {
    const providerError = json?.error || {};
    const providerStatus = String(providerError.status || '');
    const providerMessage = String(providerError.message || resp.statusText || 'Request rejected')
      .replaceAll(apiKey, '[redacted]')
      .slice(0, 500);
    console.error('[Gemini] generateContent rejected.', {
      model,
      httpStatus: resp.status,
      providerStatus,
      providerCode: providerError.code || null,
      message: providerMessage
    });
    const statusText = providerStatus ? ` (${providerStatus})` : '';
    throw tutorError(`Gemini API rejected the request (HTTP ${resp.status}${statusText}): ${providerMessage}`, 502, 'GEMINI_API_ERROR', { providerStatus: resp.status });
  }

  const candidate = json?.candidates?.[0];
  const text = candidate?.content?.parts?.find(part => typeof part.text === 'string')?.text;
  if (!text) {
    const reason = String(json?.promptFeedback?.blockReason || candidate?.finishReason || 'no text candidate');
    console.error('[Gemini] Provider returned no text candidate.', { model, reason });
    throw tutorError(`Gemini returned no text answer (${reason}).`, 502, 'GEMINI_EMPTY_RESPONSE');
  }

  return { reply: text, source: 'gemini', model };
}

module.exports = { askTutor };
