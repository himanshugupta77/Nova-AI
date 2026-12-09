(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    const physics = require('./physics');
    const chemistry = require('./chemistry');
    const biology = require('./biology');
    const math = require('./math');
    const cs = require('./cs');
    const aiml = require('./aiml');
    const electronics = require('./electronics');
    const engineering = require('./engineering');
    module.exports = factory([physics, chemistry, biology, math, cs, aiml, electronics, engineering]);
  } else {
    const d = root.NOVA_DATA || {};
    root.NOVA_CATALOG = factory([
      d.physics || [],
      d.chemistry || [],
      d.biology || [],
      d.math || [],
      d.cs || [],
      d.aiml || [],
      d.electronics || [],
      d.engineering || []
    ]);
  }
})(typeof self !== 'undefined' ? self : this, function (groups) {
  const SUBJECTS = [
    { slug: 'physics', name: 'Physics', chip: 'Physics', color: '#f26b1d', description: 'Classical mechanics, waves, optics, electricity, and thermodynamics.' },
    { slug: 'chemistry', name: 'Chemistry', chip: 'Chemistry', color: '#1f4a3a', description: 'Atomic orbitals, stoichiometry, acids & bases, kinetics, and electrochemistry.' },
    { slug: 'biology', name: 'Biology', chip: 'Biology', color: '#2b7a4b', description: 'Cells, genetics, DNA transcription/translation, evolution, and neurophysiology.' },
    { slug: 'math', name: 'Mathematics', chip: 'Mathematics', color: '#1d4fd6', description: 'Functions, vectors, matrices, 3D geometry, calculus, probability, and complex planes.' },
    { slug: 'cs', name: 'Computer Science & DSA', chip: 'CS & DSA', color: '#141414', description: 'Sorting, search, trees, graph algorithms, OS scheduling, virtual memory, and SQL.' },
    { slug: 'aiml', name: 'AI & Machine Learning', chip: 'AI & ML', color: '#ec3d8c', description: 'Regression, clustering, trees, SVMs, neural backprop, CNNs, RNNs, and Transformers.' },
    { slug: 'electronics', name: 'Electronics', chip: 'Electronics', color: '#c9520f', description: 'Digital logic gates, flip-flops, diodes, BJTs, op-amps, RLC resonance, and ADCs.' },
    { slug: 'engineering', name: 'Engineering', chip: 'Engineering', color: '#5c4b99', description: 'Statics, trusses, beams, fluid flow, heat transfer, PID control, robotics, and solar PV.' }
  ];

  const ALL_BOOKS = [];
  let idx = 0;
  for (const list of groups) {
    for (const item of list) {
      ALL_BOOKS.push({ ...item, index: idx++ });
    }
  }

  return {
    SUBJECTS,
    ALL_BOOKS,
    getById(id) {
      return ALL_BOOKS.find(b => b.id === id || b.simId === id);
    }
  };
});
