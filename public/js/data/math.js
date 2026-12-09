(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.math = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'mat-01', simId: 'mat-01-transforms', code: 'MAT-01',
      title: 'Function Transformations',
      topicName: 'Scaling, Reflections & Shifts',
      shortDescription: 'Shift, stretch, and reflect parent curves (x², |x|, sin x, √x, eˣ) via y = a·f(b(x−h)) + k with live vertex tracking.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Interactive Graph Transform Lab', is3D: false, motif: 'calculus',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['function transformation', 'shift', 'reflection', 'stretch', 'domain', 'range', 'parent function'],
      edu: {
        intro: 'Every complex algebraic graph can be understood as a clean sequence of geometric translations, stretches, and reflections applied to a simple parent curve f(x).',
        objectives: [
          'Predict vertical shifts (+k), horizontal shifts (x − h), vertical scaling (a), and horizontal scaling (b).',
          'Explain why replacing x with (x − 3) shifts graphs RIGHT (+3) rather than left.',
          'Track how transformations alter domain, range, and key anchor points.'
        ],
        concept: 'Vertical parameters (a, k) sit outside f(·) and act directly as expected (+k moves up; −a flips vertically). Horizontal parameters (b, h) act inside f(·) on x and therefore behave inversely (x − h moves right; bx compresses horizontally by 1/b).',
        definitions: [
          { term: 'Vertical Shift (k)', def: 'Moves every point up/down by k without changing shape.' },
          { term: 'Horizontal Shift (h)', def: 'Moves graph right by h in f(x − h).' },
          { term: 'Reflection', def: 'a < 0 mirrors across x-axis; b < 0 mirrors across y-axis.' }
        ],
        formula: 'g(x) = a · f( b(x − h) ) + k   |   (x, y) ↦ ( x/b + h , a y + k )',
        variables: [
          { symbol: 'Parent', name: 'Base curve f(x)', unit: '5 curves', meaning: 'x², |x|, sin(x), √x, 2ˣ' },
          { symbol: 'a, b', name: 'Scale factors', unit: '-3 to 3', meaning: 'Vertical a, Horizontal b' },
          { symbol: 'h, k', name: 'Translations', unit: '-5 to 5', meaning: 'Horizontal h, Vertical k' }
        ],
        units: 'Cartesian coordinate units',
        workedExample: {
          problem: 'Describe g(x) = −2(x − 3)² + 5 relative to parent f(x) = x² and locate its vertex.',
          steps: [
            'h = +3 shifts right 3; a = −2 stretches vertically 2× and flips upside down.',
            'k = +5 shifts up 5.',
            'Origin (0, 0) transforms to vertex (3, 5) with downward range (−∞, 5].'
          ],
          answer: 'Inverted parabola stretched 2×, vertex at (3, 5)'
        },
        realWorld: ['2D/3D computer graphics affine view transformations', 'Audio gain, DC offset, and pitch speed scaling', 'Normalizing ML features via z = (x − μ)/σ'],
        mistakes: ['Shifting f(x − 4) left instead of right — ask "what x makes the inside equal zero?" (x = +4!).', 'Forgetting to factor out b before reading shift h in f(2x − 6) = f(2(x − 3)).'],
        levels: {
          beginner: 'Outside sliders (a, k) move up/down and stretch tall; inside sliders (b, h) move sideways and squeeze.',
          intermediate: 'Compare dashed parent curve against transformed solid curve point-by-point.',
          advanced: 'Inspect non-commutativity when applying horizontal shift before vs after scaling.'
        },
        guidedExperiment: {
          goal: 'Map parent vertex (0,0) of f(x) = |x| cleanly onto (3, −2) inverted.',
          steps: [
            'Choose Parent = |x| and set h = +3, k = −2.',
            'Flip a from +1 to −2 and confirm vertex stays anchored at (3, −2) opening downward.',
            'Adjust b = 2 to see steepened slope without moving the vertex.'
          ],
          observe: 'Horizontal shift h moves the symmetry axis directly to x = h.'
        },
        challenge: {
          title: 'Target Vertex Alignment',
          description: 'Transform parent f(x) = x² so its vertex sits at (−2, +4) opening downward (a < 0).',
          checkHint: 'Set h = −2, k = 4, and any negative vertical scale a < 0.',
          targetSummary: 'Place inverted parabola vertex at (−2, 4)'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'How does the graph of y = (x + 5)² − 2 compare to y = x²?', options: ['Right 5, Down 2', 'Left 5, Down 2', 'Left 5, Up 2', 'Right 5, Up 2'], correctIndex: 1, explanation: 'x + 5 = x − (−5) gives h = −5 (left 5); −2 shifts down 2.', wrongExplanations: ['x+5 equals 0 at x = −5, so left.', '−2 moves down.', 'Both directions reversed.'] },
        { type: 'formula', prompt: 'If parent point (4, 2) lies on y = f(x), where does it move on y = 3 f(2x) − 1?', options: ['(8, 5)', '(2, 5)', '(2, 6)', '(12, 5)'], correctIndex: 1, explanation: 'x′ = 4/2 = 2; y′ = 3(2) − 1 = 5 → (2, 5).', wrongExplanations: ['b=2 compresses x by half.', 'Forgot −1 vertical shift.', 'Wrong x scaling.'] },
        { type: 'conceptual', prompt: 'Reflecting any function y = f(x) across the y-axis transforms the formula into:', options: ['y = −f(x)', 'y = f(−x)', 'y = 1/f(x)', 'y = f(x) − 1'], correctIndex: 1, explanation: 'Negating input x flips left and right across x = 0.', wrongExplanations: ['−f(x) flips across the x-axis.', '1/f(x) is reciprocal.', 'Subtraction shifts down.'] },
        { type: 'multiple_choice', prompt: 'What is the horizontal shift of y = sin(2x − π)?', options: ['Right by π', 'Right by π/2', 'Left by π', 'Left by π/2'], correctIndex: 1, explanation: 'Factor 2 out: 2(x − π/2) → right by π/2.', wrongExplanations: ['Must factor out b = 2 first!', 'Sign is −, shifting right.', 'Incorrect sign and unfactored.'] },
        { type: 'scenario', prompt: 'An even function satisfies f(−x) = f(x). Reflecting an even graph across the y-axis:', options: ['Flips it upside down', 'Leaves the graph visually identical', 'Shifts it right 1', 'Destroys half the curve'], correctIndex: 1, explanation: 'Y-axis reflection symmetry leaves even functions like x² and cos x unchanged.', wrongExplanations: ['Even means mirror symmetric left-right.', 'Zero shift.', 'Symmetry preserves all points.'] }
      ]
    },
    {
      id: 'mat-02', simId: 'mat-02-quadratics', code: 'MAT-02',
      title: 'Linear and Quadratic Equations',
      topicName: 'Discriminant, Vertex Form & Roots',
      shortDescription: 'Tune quadratic coefficients a, b, c to watch roots merge at Δ = 0, turn complex when Δ < 0, and inspect slope-intercept intersections.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Parabola & Discriminant Lab', is3D: false, motif: 'trajectory',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#d62b20',
      keywords: ['quadratic', 'parabola', 'discriminant', 'vertex', 'roots', 'linear', 'intersection'],
      edu: {
        intro: 'Linear equations describe steady constant-slope change while quadratics model curved acceleration, area optimization, and parabolic symmetry governed by the discriminant b² − 4ac.',
        objectives: [
          'Connect standard form ax² + bx + c, vertex form a(x − h)² + k, and factored roots.',
          'Classify real vs repeated vs complex conjugate roots instantly via discriminant Δ = b² − 4ac.',
          'Solve coupled line-parabola intersections visually and algebraically.'
        ],
        concept: 'Changing c slides a parabola vertically without changing its shape, altering how many times it crosses the x-axis: twice if Δ > 0, kissing tangently once if Δ = 0, or lifting completely clear (complex roots) when Δ < 0.',
        definitions: [
          { term: 'Discriminant (Δ)', def: 'b² − 4ac under the quadratic square root predicting real root count.' },
          { term: 'Axis of Symmetry', def: 'Vertical mirror line x = −b / (2a) passing straight through the vertex.' },
          { term: 'Zero / Root', def: 'x-intercept where y = 0.' }
        ],
        formula: 'x = [ −b ± √(b² − 4ac) ] / (2a)   |   Vertex x_v = −b/(2a), y_v = f(x_v)',
        variables: [
          { symbol: 'a, b, c', name: 'Quadratic coeffs', unit: 'real', meaning: 'y = ax² + bx + c' },
          { symbol: 'm, n', name: 'Line overlay', unit: 'optional', meaning: 'Optional y = mx + n secant line' }
        ],
        units: 'Dimensionless coordinates',
        workedExample: {
          problem: 'Find vertex, discriminant, and roots of y = 2x² − 8x + 6.',
          steps: [
            'Vertex x_v = −(−8)/(2×2) = 2; y_v = 2(4) − 16 + 6 = −2 → (2, −2).',
            'Δ = (−8)² − 4(2)(6) = 64 − 48 = 16 > 0 (two real roots).',
            'x = (8 ± 4)/4 → x = 1 and x = 3.'
          ],
          answer: 'Vertex (2, −2), Roots x = 1, 3'
        },
        realWorld: ['Break-even profit curves vs linear cost lines in economics', 'Satellite parabolic dish antenna focus', 'Suspension bridge cable shapes under uniform deck loads'],
        mistakes: ['Forgetting to divide the ENTIRE numerator (−b ± √Δ) by 2a — not just the √Δ term!', 'Confusing a = 0 (degenerates into a straight line!) with a quadratic.'],
        levels: {
          beginner: 'Slide c up and down to watch the two x-axis dots slide together, touch at 1 dot, then vanish!',
          intermediate: 'Compare Vieta sum of roots (r₁+r₂ = −b/a) and product (r₁r₂ = c/a).',
          advanced: 'Inspect real-part axis (−b/2a) and imaginary offset ±√|Δ|/(2a) when Δ < 0.'
        },
        guidedExperiment: {
          goal: 'Sweep Δ through positive, zero tangent, and negative complex states.',
          steps: [
            'Set a = 1, b = −4, c = 0 → observe two real roots (0 and 4) with Δ = 16.',
            'Raise c to 4 → watch roots converge to a single tangent root at x = 2 (Δ = 0).',
            'Raise c to 7 → parabola lifts clear of x-axis into complex conjugate roots 2 ± i√3.'
          ],
          observe: 'The vertex x-coordinate stays locked at x = −b/(2a) = 2 while c varies!'
        },
        challenge: {
          title: 'Create a Double Tangent Root',
          description: 'With a = 1 and b = −6, choose c so the parabola touches the x-axis at exactly ONE double root (Δ = 0).',
          checkHint: 'Solve (−6)² − 4(1)c = 0 → c = 9.',
          targetSummary: 'Configure Δ = 0 double root for a=1, b=−6'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'How many real x-intercepts does y = 3x² − 6x + 5 have?', options: ['0 (complex roots)', '1 repeated', '2 distinct', '3'], correctIndex: 0, explanation: 'Δ = (−6)² − 4(3)(5) = 36 − 60 = −24 < 0 → zero real roots.', wrongExplanations: ['1 requires Δ = 0.', '2 requires Δ > 0.', 'Quadratics have degree 2, max 2 roots.'] },
        { type: 'multiple_choice', prompt: 'What is the vertex of y = x² + 6x + 11?', options: ['(3, 2)', '(−3, 2)', '(−3, 11)', '(6, 11)'], correctIndex: 1, explanation: 'x_v = −6/2 = −3; y_v = 9 − 18 + 11 = 2.', wrongExplanations: ['Sign of −b/(2a) is negative.', '11 is the y-intercept at x=0.', 'Must divide −b by 2a.'] },
        { type: 'prediction', prompt: 'If a parabola opens downward (a < 0) with vertex at (4, −1), how many real roots does it have?', options: ['2', '1', '0', 'Infinite'], correctIndex: 2, explanation: 'Maximum value is −1 (already below the x-axis), so it never reaches y = 0!', wrongExplanations: ['Opening down from y = −1 stays negative forever.', 'Never touches y = 0.', 'Only constant y=0 has infinite roots.'] },
        { type: 'conceptual', prompt: 'For ax² + bx + c = 0, Vieta’s formulas state that product of the two roots equals:', options: ['−b/a', 'c/a', '−c/a', 'b²−4ac'], correctIndex: 1, explanation: '(x − r₁)(x − r₂) = x² − (r₁+r₂)x + r₁r₂ = 0 → r₁r₂ = c/a.', wrongExplanations: ['−b/a is the SUM of roots.', 'Sign is positive c/a.', 'That is the discriminant.'] },
        { type: 'scenario', prompt: 'Company revenue is R(x) = −2x² + 40x. At what sales volume x does revenue peak?', options: ['x = 5', 'x = 10', 'x = 20', 'x = 40'], correctIndex: 1, explanation: 'Vertex at x = −40 / (2×(−2)) = 10.', wrongExplanations: ['5 is half of vertex.', '20 is a root (R=0).', '40 is slope at x=0.'] }
      ]
    },
    {
      id: 'mat-03', simId: 'mat-03-poly', code: 'MAT-03',
      title: 'Polynomial Graphs and Roots',
      topicName: 'Root Multiplicity & End Behavior',
      shortDescription: 'Place up to 4 adjustable roots with custom multiplicities (1, 2, 3) to observe crossings, bounces, inflection points, and end behavior.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Root Factor & Multiplicity Lab', is3D: false, motif: 'calculus',
      cover: '#c9b8ee', spine: '#a995d8', endpaper: '#141414',
      keywords: ['polynomial', 'roots', 'multiplicity', 'cubic', 'quartic', 'end behavior', 'turning point'],
      edu: {
        intro: 'Factored polynomials reveal every x-intercept directly, while each root’s multiplicity dictates whether the curve cuts straight across, bounces tangently, or flattens into an S-inflection.',
        objectives: [
          'Read degree and leading-coefficient sign to predict left/right ±∞ end behavior.',
          'Predict odd multiplicity (crosses x-axis) vs even multiplicity (tangent bounce).',
          'Apply Fundamental Theorem of Algebra: degree n has at most n real roots and n−1 turning points.'
        ],
        concept: 'Near a root r with multiplicity m, P(x) behaves locally like c(x − r)^m. That explains why m=1 crosses linearly, m=2 rebounds quadratically without changing sign, and m=3 flattens smoothly while crossing.',
        definitions: [
          { term: 'Multiplicity (m)', def: 'Exponent power on factor (x − r)^m.' },
          { term: 'End Behavior', def: 'Sign of y as x → ±∞ dictated solely by highest-degree term a_n x^n.' },
          { term: 'Local Extremum', def: 'Peak or valley turning point; degree n allows at most n − 1 extrema.' }
        ],
        formula: 'P(x) = a (x − r₁)^{m₁} (x − r₂)^{m₂} (x − r₃)^{m₃}   |   Degree = Σ m_i',
        variables: [
          { symbol: 'a', name: 'Leading coeff', unit: '±0.1 to ±2', meaning: 'Flips and scales curve' },
          { symbol: 'r₁, r₂, r₃', name: 'Real roots', unit: '-4 to 4', meaning: 'Draggable root positions' },
          { symbol: 'm₁, m₂, m₃', name: 'Multiplicities', unit: '1 / 2 / 3', meaning: 'Cross, Bounce, or Inflect' }
        ],
        units: 'Degree n, turning points',
        workedExample: {
          problem: 'Analyze P(x) = −(x + 2)² (x − 1)³.',
          steps: [
            'Total degree = 2 + 3 = 5 (odd) with negative leading coefficient a = −1.',
            'End behavior: +∞ as x → −∞; −∞ as x → +∞.',
            'At x = −2 (even m=2): tangent bounce; at x = +1 (odd m=3): flat S-crossing.'
          ],
          answer: 'Degree 5, bounces at −2, S-crosses at +1'
        },
        realWorld: ['Cubic & quintic Bezier splines for fonts and car bodywork', 'Taylor polynomial function approximation', 'Control systems characteristic root placement'],
        mistakes: ['Expecting a degree-4 polynomial to ALWAYS have 4 real x-intercepts — complex pairs or multiplicities can leave 0, 1, 2, 3, or 4 intercepts!', 'Neglecting leading negative sign when checking far-right behavior.'],
        levels: {
          beginner: 'Odd powers cross the axis; even powers kiss and bounce back.',
          intermediate: 'Collide two simple roots onto the same x value to watch a crossing turn into a smooth bounce.',
          advanced: 'Inspect turning point count ≤ degree − 1 and local derivative flatness near m=3.'
        },
        guidedExperiment: {
          goal: 'Observe root collision merging two crossings into one tangent bounce.',
          steps: [
            'Set r₁ = −2 (m=1), r₂ = 0 (m=1), r₃ = 2 (m=1) for a standard crossing cubic.',
            'Change m₂ from 1 to 2 (degree 4 quartic) and observe y=0 bounce at x=0.',
            'Flip leading a from +1 to −1 to invert both ends simultaneously.'
          ],
          observe: 'Parity of total degree determines whether left and right tails match (even) or oppose (odd).'
        },
        challenge: {
          title: 'Degree-4 W-Quartic With Single Bounce',
          description: 'Build a polynomial of degree 4 with positive leading coefficient that crosses at −2 and +2 and bounces tangently at x = 0.',
          checkHint: 'Set a > 0, r₁=−2 (m=1), r₂=0 (m=2), r₃=+2 (m=1).',
          targetSummary: 'Construct P(x) = a(x+2)x²(x−2), a > 0'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'Near x = 3, how does the graph of P(x) = (x + 1)(x − 3)² behave?', options: ['Cuts straight across the x-axis', 'Touches the x-axis at (3, 0) and bounces back without changing sign', 'Has a vertical asymptote', 'Crosses with S-inflection'], correctIndex: 1, explanation: 'Even multiplicity m=2 keeps (x−3)² ≥ 0 on both sides of x=3.', wrongExplanations: ['Crossing requires odd multiplicity.', 'Polynomials never have asymptotes.', 'S-inflection requires odd m ≥ 3.'] },
        { type: 'multiple_choice', prompt: 'What is the maximum number of local turning points (peaks + valleys) a degree-5 polynomial can have?', options: ['5', '4', '6', '3'], correctIndex: 1, explanation: 'Derivative P′(x) has degree 4, allowing at most 4 real extrema.', wrongExplanations: ['Degree n allows n−1 extrema.', 'Cannot exceed n−1.', '5th degree can reach 4 turns.'] },
        { type: 'conceptual', prompt: 'As x → +∞ and x → −∞, P(x) = −2x⁴ + 99x³ − 5 approaches:', options: ['+∞ on both sides', '−∞ on both sides', '−∞ left, +∞ right', '+∞ left, −∞ right'], correctIndex: 1, explanation: 'Even degree 4 with negative leading coefficient sends both tails downward.', wrongExplanations: ['−2 flips even power downward.', 'Opposite tails occur for ODD degree.', 'Even degree sends both tails together.'] },
        { type: 'formula', prompt: 'Which polynomial must have AT LEAST ONE real root regardless of its coefficients (real coeff)?', options: ['Degree 2', 'Degree 4', 'Degree 3 (or any odd degree)', 'Degree 6'], correctIndex: 2, explanation: 'Odd-degree polynomials span (−∞, +∞) continuously, guaranteeing at least one zero crossing by Intermediate Value Theorem.', wrongExplanations: ['x² + 1 has 0 real roots.', 'x⁴ + 1 has 0 real roots.', 'Even degrees can stay strictly positive.'] },
        { type: 'scenario', prompt: 'An engineer needs a smooth road polynomial passing through (−1,0), (0,0), and (1,0) with positive tails as x → ±∞. What minimum degree works?', options: ['Degree 2', 'Degree 3', 'Degree 4 (e.g. x²(x²−1))', 'Degree 1'], correctIndex: 2, explanation: '3 distinct roots require odd ≥ 3, but positive ends on BOTH sides require even degree → degree 4!', wrongExplanations: ['Degree 2 has max 2 roots.', 'Degree 3 has opposite ends.', 'Line has 1 root.'] }
      ]
    },
    {
      id: 'mat-04', simId: 'mat-04-unitcircle', code: 'MAT-04',
      title: 'Trigonometric Unit Circle',
      topicName: 'Radians, Sin/Cos/Tan & ASTC Quadrants',
      shortDescription: 'Sweep angle θ around the unit circle to measure exact (cos θ, sin θ) projections, tangent segments, and synchronized waves.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Interactive Unit Circle & Wave Lab', is3D: false, motif: 'circle',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['unit circle', 'trigonometry', 'sine', 'cosine', 'tangent', 'radian', 'quadrant'],
      edu: {
        intro: 'The unit circle unifies right-triangle trigonometry with circular rotation, defining cos θ and sin θ for every real angle across all four quadrants.',
        objectives: [
          'Convert between degrees and exact radian fractions of π.',
          'Read cos θ (horizontal x), sin θ (vertical y), and tan θ (vertical tangent intercept) geometrically.',
          'Verify Pythagorean identity cos²θ + sin²θ = 1 across every quadrant.'
        ],
        concept: 'A point moving at radius 1 traces coordinates (cos θ, sin θ). As θ circles past 90° into Quadrant II, x = cos θ flips negative while y = sin θ stays positive — effortlessly extending triangles into continuous periodic functions.',
        definitions: [
          { term: 'Radian', def: 'Angle subtending an arc length equal to the circle’s radius (2π rad = 360°).' },
          { term: 'Pythagorean Identity', def: 'cos²θ + sin²θ = 1 because every point sits radius 1 from origin.' },
          { term: 'Tangent (tan θ)', def: 'Slope sin θ / cos θ of the terminal ray (undefined at ±90°).' }
        ],
        formula: '(x, y) = (cos θ, sin θ)   |   cos²θ + sin²θ = 1   |   rad = deg × π / 180',
        variables: [
          { symbol: 'θ', name: 'Angle', unit: 'deg / rad', meaning: '0° to 360° (or continuous spin)' },
          { symbol: 'Preset', name: 'Special angles', unit: 'π/6, π/4, π/3', meaning: 'Snap cleanly to classic exact values' }
        ],
        units: 'Radians (rad), degrees (°)',
        workedExample: {
          problem: 'Find exact cos, sin, and tan for θ = 150° (5π/6 rad).',
          steps: [
            '150° lies in Quadrant II with reference angle 30° (π/6).',
            'Reference values: cos 30° = √3/2, sin 30° = 1/2.',
            'Apply Quadrant II signs (x < 0, y > 0): cos 150° = −√3/2, sin 150° = +1/2, tan 150° = −1/√3.'
          ],
          answer: 'cos = −√3/2, sin = 1/2, tan = −√3/3'
        },
        realWorld: ['AC alternating electrical grid phase angles', 'Robotic arm joint rotation transforms', 'Audio synthesis & Fourier frequency decomposition'],
        mistakes: ['Leaving a calculator in Degree mode when calculus/physics expects Radians!', 'Thinking sin θ is always opposite horizontal — on the standard circle from +x axis, sin θ is VERTICAL y and cos θ is HORIZONTAL x!'],
        levels: {
          beginner: 'Watch the height bar (sin) and width bar (cos) trade sizes as the dot spins around the circle.',
          intermediate: 'Watch why tan θ shoots toward ±∞ as the ray approaches 90° and 270°.',
          advanced: 'Trace synchronized side-by-side unit circle projection onto sin(θ) and cos(θ) wave curves.'
        },
        guidedExperiment: {
          goal: 'Verify exact special angles and tangent asymptotes.',
          steps: [
            'Snap θ to 45° (π/4) and confirm cos = sin ≈ 0.7071 (√2/2) and tan = 1.00.',
            'Sweep θ from 80° across 90° to 100° and watch tan θ flip from large positive to large negative.',
            'Check θ = 240° (Quadrant III) confirming both sin and cos negative while tan > 0.'
          ],
          observe: 'cos²θ + sin²θ stays locked at 1.0000 at every single angle.'
        },
        challenge: {
          title: 'Locate the Equal-Magnitude Quadrant II Angle',
          description: 'Place θ in Quadrant II (90° < θ < 180°) where |sin θ| = |cos θ| (giving tan θ = −1.00).',
          checkHint: 'Set θ = 135° (3π/4 rad).',
          targetSummary: 'Set θ = 135° (3π/4 rad, tan = −1)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Convert 120° to exact radians:', options: ['π/3', '2π/3', '3π/4', '5π/6'], correctIndex: 1, explanation: '120 × π / 180 = 2π/3.', wrongExplanations: ['π/3 is 60°.', '3π/4 is 135°.', '5π/6 is 150°.'] },
        { type: 'multiple_choice', prompt: 'In which quadrant are BOTH cos θ < 0 AND sin θ < 0?', options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], correctIndex: 2, explanation: 'Quadrant III lies left (x < 0) and below (y < 0).', wrongExplanations: ['Q1 has x>0, y>0.', 'Q2 has x<0, y>0.', 'Q4 has x>0, y<0.'] },
        { type: 'prediction', prompt: 'At which angle in [0, 2π) is tan θ undefined?', options: ['0 and π', 'π/2 and 3π/2', 'π/4 and 3π/4', 'Never undefined'], correctIndex: 1, explanation: 'tan θ = sin θ / cos θ divides by zero whenever cos θ = 0 (at 90° and 270°).', wrongExplanations: ['At 0 and π, tan = 0.', 'At π/4, tan = 1.', 'Division by 0 creates vertical asymptotes.'] },
        { type: 'conceptual', prompt: 'Why is cos(−θ) always equal to cos(θ)?', options: ['Cosine is an odd function', 'Reflecting across the x-axis leaves the horizontal x-coordinate unchanged', 'Because sin θ = 1', 'Only true for 0°'], correctIndex: 1, explanation: '(x, y) and (x, −y) share the exact same x = cos θ coordinate.', wrongExplanations: ['Sine is odd (sin(−θ) = −sin θ); cosine is even.', 'Symmetry holds regardless of sin θ.', 'Holds for all real θ.'] },
        { type: 'scenario', prompt: 'A Ferris wheel of radius 20 m starts passenger boarding at the right-most center (θ=0°). At θ = 210°, how far above/below the axle is the cabin?', options: ['+10 m above', '−10 m below', '−17.3 m below', '+17.3 m above'], correctIndex: 1, explanation: 'y = R sin 210° = 20 × (−0.5) = −10 m.', wrongExplanations: ['210° is below the horizontal midline.', '−17.3 m is horizontal x = 20 cos 210°.', 'Negative sign puts it below axle.'] }
      ]
    },
    {
      id: 'mat-05', simId: 'mat-05-waves', code: 'MAT-05',
      title: 'Sine and Cosine Wave Explorer',
      topicName: 'Amplitude, Period, Phase Shift & Harmonics',
      shortDescription: 'Sculpt A sin(Bx + C) + D alongside an overlay wave to explore phase interference, beats, and harmonic synthesis.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Dual Sinusoid & Harmonics Lab', is3D: false, motif: 'wave',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#ffe066',
      keywords: ['sine wave', 'cosine', 'amplitude', 'period', 'frequency', 'phase shift', 'beats'],
      edu: {
        intro: 'Sinusoids A sin(Bx − C) + D model every periodic rhythm in nature from musical pitches and heartbeats to radio carrier waves.',
        objectives: [
          'Extract Amplitude |A|, Period T = 2π/B, Phase Shift C/B, and Midline D from any sinusoidal graph.',
          'Observe beat frequency |f₁ − f₂| when summing two nearly equal waves.',
          'Approximate square waves using odd Fourier harmonics sin(x) + ⅓sin(3x) + ⅕sin(5x).'
        ],
        concept: 'Increasing angular frequency B packs more cycles into 2π (shrinking period T = 2π/B), while shifting phase C = π/2 turns a sine wave seamlessly into a cosine wave.',
        definitions: [
          { term: 'Amplitude (|A|)', def: 'Peak height above/below the midline D.' },
          { term: 'Period (T)', def: 'Horizontal span 2π/|B| of one complete cycle.' },
          { term: 'Phase Shift', def: 'Horizontal displacement sliding crests earlier or later.' }
        ],
        formula: 'y = A sin(B x + φ) + D   |   T = 2π / B   |   sin(x + π/2) = cos(x)',
        variables: [
          { symbol: 'A', name: 'Amplitude', unit: '0.2–2.5', meaning: 'Wave height' },
          { symbol: 'B', name: 'Frequency mult', unit: '0.5–4.0', meaning: 'Cycles per 2π' },
          { symbol: 'φ', name: 'Phase shift', unit: 'deg (°)', meaning: '0–360° offset' },
          { symbol: 'Overlay', name: '2nd wave mode', unit: 'Off / Beats / Square Fourier', meaning: 'Add second harmonic or beat wave' }
        ],
        units: 'rad, Hz, amplitude units',
        workedExample: {
          problem: 'Determine amplitude, period, and midline of y = −3 sin(4x) + 5.',
          steps: [
            'Amplitude = |−3| = 3 (negative sign flips initial direction).',
            'Period T = 2π / 4 = π/2.',
            'Midline y = 5 (oscillates between 5−3 = 2 and 5+3 = 8).'
          ],
          answer: 'Amp = 3, Period = π/2, Range [2, 8]'
        },
        realWorld: ['AC mains electricity (120V/230V at 50/60 Hz)', 'AM/FM radio modulation and audio equalizers', 'Ocean tide harmonic prediction'],
        mistakes: ['Saying Amplitude is −3 when A = −3 — amplitude is ALWAYS positive |A| = 3!', 'Reading Period directly as B instead of 2π/B.'],
        levels: {
          beginner: 'Stretch tall with A, squeeze fast with B, slide sideways with φ, lift up with D.',
          intermediate: 'Match a sine curve onto a dashed cosine target by sliding phase φ = 90°.',
          advanced: 'Switch Overlay to Beats or Fourier Odd Harmonics to see waveform shaping.'
        },
        guidedExperiment: {
          goal: 'Turn sine into cosine and create acoustic beat modulation.',
          steps: [
            'Set A = 1, B = 1, φ = 90° and verify y = sin(x + 90°) overlays cos(x) identically.',
            'Enable Beat Overlay (B₁ = 3.0, B₂ = 3.3) to observe the slow amplitude-modulation envelope.',
            'Switch to Fourier Square mode to watch added odd harmonics flatten the square wave.'
          ],
          observe: 'Slightly mismatched frequencies drift smoothly between in-phase reinforcement and 180° cancellation.'
        },
        challenge: {
          title: 'Construct a 0.5-Period Cosine Wave',
          description: 'Configure parameters so your curve matches y = 2 cos(2x) across [0, 2π].',
          checkHint: 'Set A = 2.0, B = 2.0, φ = 90° (since sin(2x + π/2) = cos(2x)), D = 0.',
          targetSummary: 'Match y = 2 cos(2x) using A=2, B=2, φ=90°, D=0'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the period T of y = 4 cos(6x − π) + 1?', options: ['6', 'π/3', '2π', 'π/6'], correctIndex: 1, explanation: 'T = 2π / B = 2π / 6 = π/3.', wrongExplanations: ['6 is angular frequency B.', '2π applies only if B=1.', 'π/6 divides π by 6 instead of 2π.'] },
        { type: 'multiple_choice', prompt: 'What are the minimum and maximum y-values of y = −2 sin(3x) + 7?', options: ['−2 and +2', '5 and 9', '0 and 7', '3 and 11'], correctIndex: 1, explanation: 'Oscillates ±2 around midline 7: [7−2, 7+2] = [5, 9].', wrongExplanations: ['Forgot vertical shift +7.', 'Misplaced midline.', 'Double-counted amplitude.'] },
        { type: 'conceptual', prompt: 'Shifting y = sin(x) by what amount produces y = cos(x)?', options: ['Left by π/2 (sin(x + π/2))', 'Left by π', 'Flip upside down', 'Multiply amplitude by 2'], correctIndex: 0, explanation: 'At x = 0, sin(0 + π/2) = 1 = cos(0).', wrongExplanations: ['sin(x + π) = −sin(x).', '−sin(x) still starts at 0.', 'Amplitude stays 1.'] },
        { type: 'prediction', prompt: 'A piano tuner plays a 440 Hz tuning fork alongside a string at 443 Hz. How many volume beats per second are heard?', options: ['883 Hz', '3 beats/s', '441.5 beats/s', '0'], correctIndex: 1, explanation: 'Beat frequency f_beat = |f₁ − f₂| = |443 − 440| = 3 Hz.', wrongExplanations: ['883 is the sum.', '441.5 is the carrier pitch heard.', 'Mismatched waves beat clearly.'] },
        { type: 'scenario', prompt: 'To build a square wave out of pure sine waves (Fourier series), which harmonics are added to fundamental sin(x)?', options: ['Only even multiples 2x, 4x, 6x', 'Odd harmonics with decaying amplitude: (1/3)sin(3x) + (1/5)sin(5x) + …', 'Only negative frequencies', 'Exponential functions'], correctIndex: 1, explanation: 'Square-wave odd symmetry retains strictly odd harmonics 1/n.', wrongExplanations: ['Even harmonics break half-wave odd symmetry.', 'Real waves sum positive odd harmonics.', 'Trigonometric basis.'] }
      ]
    },
    {
      id: 'mat-06', simId: 'mat-06-vectors', code: 'MAT-06',
      title: 'Vector Operations',
      topicName: 'Addition, Dot Product & Cross Projection',
      shortDescription: 'Manipulate 2D/3D vectors u and v to compute resultant sums, scalar dot products, projections, and parallelogram cross area.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: '2D/3D Vector Algebra Canvas', is3D: false, motif: 'truss',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['vector', 'dot product', 'cross product', 'projection', 'magnitude', 'unit vector', 'orthogonal'],
      edu: {
        intro: 'Vectors encode quantities possessing both magnitude and direction, providing the geometric algebra behind physics forces, 3D graphics lighting, and machine learning embeddings.',
        objectives: [
          'Perform tip-to-tail addition u + v and subtraction u − v graphically and component-wise.',
          'Compute dot product u · v = u_x v_x + u_y v_y = |u||v|cos θ and test orthogonality (u · v = 0).',
          'Compute scalar projection of u onto v and 2D signed parallelogram area u × v.'
        ],
        concept: 'The dot product measures how aligned two vectors are (maximum when parallel, zero at 90°, negative when opposing), while the 2D determinant u_x v_y − u_y v_x measures the signed area of the parallelogram they span.',
        definitions: [
          { term: 'Dot Product (u · v)', def: 'Scalar alignment measure u_x v_x + u_y v_y + u_z v_z.' },
          { term: 'Unit Vector (û)', def: 'Direction-only vector u / |u| of exact length 1.' },
          { term: 'Orthogonal', def: 'Perpendicular vectors whose dot product equals zero.' }
        ],
        formula: '|u| = √(u_x² + u_y²)   |   u · v = |u||v| cos θ   |   proj_v(u) = (u·v / |v|²) v',
        variables: [
          { symbol: 'u = (ux, uy)', name: 'Vector U', unit: '-6 to 6', meaning: 'Adjustable components' },
          { symbol: 'v = (vx, vy)', name: 'Vector V', unit: '-6 to 6', meaning: 'Adjustable components' }
        ],
        units: 'Dimensionless / Geometric units',
        workedExample: {
          problem: 'Given u = (3, 4) and v = (4, −3), find |u|, u + v, dot product u · v, and angle θ.',
          steps: [
            '|u| = √(3² + 4²) = 5; |v| = √(16 + 9) = 5.',
            'u + v = (7, 1).',
            'u · v = 3(4) + 4(−3) = 12 − 12 = 0 → θ = 90° (orthogonal!).'
          ],
          answer: '|u|=5, u+v=(7,1), u·v=0 (90°)'
        },
        realWorld: ['3D video-game shading (diffuse brightness = max(0, N · L))', 'Cosine similarity between AI text embeddings', 'Airplane ground velocity = airspeed + wind vector'],
        mistakes: ['Confusing dot product (outputs a SCALAR number) with cross product (outputs a perpendicular VECTOR / area).', 'Drawing u − v tip-to-tip backward — remember u − v points FROM tip of v TO tip of u!'],
        levels: {
          beginner: 'Watch tip-to-tail parallelogram addition and watch the projection shadow shrink to 0 at 90°.',
          intermediate: 'Rotate v until dot product flips negative (obtuse > 90°) and zero (90°).',
          advanced: 'Inspect 2D cross-product area |u_x v_y − u_y v_x| peaking at 90° and vanishing when collinear.'
        },
        guidedExperiment: {
          goal: 'Achieve exact orthogonality (u · v = 0) and inspect projection.',
          steps: [
            'Set u = (4, 2) and inspect tip-to-tail sum with v = (1, 3).',
            'Adjust v to (−2, 4) so u · v = 4(−2) + 2(4) = 0 and confirm θ = 90.0°.',
            'Check how projection shadow onto v disappears at 90° while cross area peaks.'
          ],
          observe: 'At 90°, dot product vanishes completely while spanned parallelogram area equals |u||v|.'
        },
        challenge: {
          title: 'Construct Orthogonal Vectors',
          description: 'With u = (3, 2) (or any nonzero u), adjust nonzero v so angle θ = 90.0° (± 1°) and u · v = 0.',
          checkHint: 'Swap components and negate one: for u=(3,2), choose v=(−2, 3) or (2, −3).',
          targetSummary: 'Make nonzero u and v orthogonal (u · v = 0)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the dot product of u = (2, −5) and v = (4, 3)?', options: ['23', '−7', '7', '(8, −15)'], correctIndex: 1, explanation: 'u · v = 2(4) + (−5)(3) = 8 − 15 = −7.', wrongExplanations: ['23 added signs wrongly.', '8 − 15 = −7.', 'Dot product is a scalar, never a vector!'] },
        { type: 'conceptual', prompt: 'If two nonzero vectors have u · v < 0, the angle between them is:', options: ['Acute (< 90°)', 'Exactly 90°', 'Obtuse (> 90°)', '0°'], correctIndex: 2, explanation: 'cos θ is negative strictly for angles between 90° and 180°.', wrongExplanations: ['Acute yields positive dot product.', '90° yields zero.', '0° yields +|u||v|.'] },
        { type: 'prediction', prompt: 'Which vector is strictly perpendicular to a = (5, −2)?', options: ['(5, 2)', '(2, 5)', '(−5, 2)', '(10, −4)'], correctIndex: 1, explanation: '5(2) + (−2)(5) = 10 − 10 = 0.', wrongExplanations: ['25 − 4 = 21 ≠ 0.', '−25 − 4 = −29 ≠ 0.', '(10,−4) is parallel (2a).'] },
        { type: 'multiple_choice', prompt: 'What is the area of the parallelogram spanned by u = (4, 0) and v = (2, 3)?', options: ['8', '12', '6', '14'], correctIndex: 1, explanation: '|u_x v_y − u_y v_x| = |4(3) − 0(2)| = 12.', wrongExplanations: ['8 is u·v.', '6 is triangle half-area.', '14 adds components.'] },
        { type: 'scenario', prompt: 'In 3D graphics, a surface normal N=(0,1,0) and light ray L=(0.6, 0.8, 0) give diffuse Lambertian brightness N · L =', options: ['0.6', '0.8', '1.0', '0'], correctIndex: 1, explanation: '0(0.6) + 1(0.8) + 0(0) = 0.8 (80% lit).', wrongExplanations: ['0.6 is horizontal component.', '1.0 only if L points straight along N.', '0 means grazing 90° angle.'] }
      ]
    },
    {
      id: 'mat-07', simId: 'mat-07-matrices', code: 'MAT-07',
      title: 'Matrices and Transformations',
      topicName: '2×2 Linear Maps, Determinants & Eigenvectors',
      shortDescription: 'Transform the unit grid and shape by editing a 2×2 matrix [[a,b],[c,d]], watching area scaling (det) and basis vectors î, ĵ.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Linear Space Matrix Lab', is3D: false, motif: 'matrix',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['matrix', 'linear transformation', 'determinant', 'eigenvalue', 'eigenvector', 'rotation', 'shear'],
      edu: {
        intro: 'A 2×2 matrix acts geometrically by warping the entire plane linearly: its first column records where unit vector î = (1,0) lands and its second column records where ĵ = (0,1) lands.',
        objectives: [
          'Read columns of [[a,b],[c,d]] directly as transformed basis vectors î′=(a,c) and ĵ′=(b,d).',
          'Interpret determinant ad − bc as the signed area scale factor (0 = collapse to line/point; negative = orientation flip).',
          'Visualize real eigenvectors that stay strictly along their original line during transformation.'
        ],
        concept: 'Grid lines stay straight, parallel, and evenly spaced under every matrix transform. Presets like Rotation, Shear, Scaling, and Reflection show immediately how determinant and eigenvalues classify the geometry.',
        definitions: [
          { term: 'Determinant (ad − bc)', def: 'Factor by which every shape’s area scales; zero means matrix is singular (non-invertible).' },
          { term: 'Shear', def: 'Slanting transformation [[1,k],[0,1]] preserving area (det = 1) while tilting rectangles into parallelograms.' },
          { term: 'Eigenvector', def: 'Special nonzero direction v satisfying A v = λ v (only stretched, never rotated off its span).' }
        ],
        formula: '[a  b; c  d] [x; y] = [ax + by; cx + dy]   |   det(A) = ad − bc',
        variables: [
          { symbol: 'a, b, c, d', name: 'Matrix entries', unit: '-3 to 3', meaning: 'Live editable 2×2 entries' },
          { symbol: 'Preset', name: 'Transform preset', unit: '6 presets', meaning: 'Identity, Rotate 45°, Shear, Scale, Reflect, Singular' }
        ],
        units: 'Area ratio (|det|)',
        workedExample: {
          problem: 'Find the determinant and image of unit square under Shear A = [[1, 2], [0, 1]].',
          steps: [
            'î lands at (1, 0); ĵ leans right to (2, 1).',
            'det(A) = 1(1) − 2(0) = 1 → area stays 1.00 even though the square skews sideways.'
          ],
          answer: 'det = 1, î′=(1,0), ĵ′=(2,1)'
        },
        realWorld: ['3D GPU shader vertex pipelines and CSS transform matrices', 'Robotics Jacobian velocity frames', 'Google PageRank dominant eigenvector'],
        mistakes: ['Assuming a zero determinant means the matrix itself is all zeros — [[1,2],[2,4]] has nonzero entries yet squashes 2D space onto a 1D line (det = 0)!', 'Thinking AB always equals BA — matrix multiplication order generally matters!'],
        levels: {
          beginner: 'Watch the green and red basis arrows drag the entire blue grid like rubber sheet geometry.',
          intermediate: 'Compare area-preserving Rotation & Shear (det = 1) against Singular collapse (det = 0).',
          advanced: 'Spot real eigenvectors shown on screen whenever discriminant (tr² − 4 det) ≥ 0.'
        },
        guidedExperiment: {
          goal: 'Observe determinant area scaling, orientation flip, and singular rank collapse.',
          steps: [
            'Apply Rotation 45° and note det = +1.00 (unit square rotates cleanly with identical area).',
            'Edit c, d so column 2 becomes double column 1 (e.g. [[2, 4], [1, 2]]): watch 2D grid crush onto a 1D line with det = 0!',
            'Apply Reflection [[−1, 0], [0, 1]] and see det = −1.00 flip orientation inside-out.'
          ],
          observe: 'A matrix is invertible if and only if det(A) ≠ 0, meaning no spatial dimension collapsed.'
        },
        challenge: {
          title: 'Construct an Area-2 Shear',
          description: 'Build a matrix with det(A) = 2.00 (± 0.1) that maps î=(1,0) to (2, 0) and tilts ĵ off the y-axis.',
          checkHint: 'Set a=2, c=0, d=1, and any nonzero b (e.g. b=1.5) → det = 2×1 − 0 = 2.',
          targetSummary: 'Build [[2, b], [0, 1]] with b ≠ 0 (det = 2)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the determinant of A = [[3, 2], [1, 4]]?', options: ['10', '14', '−10', '5'], correctIndex: 0, explanation: 'det = (3)(4) − (2)(1) = 12 − 2 = 10.', wrongExplanations: ['Forgot to subtract bc.', 'Sign reversed.', 'Added instead of multiplying diagonals.'] },
        { type: 'conceptual', prompt: 'Geometrically, what happens when a 2×2 matrix has determinant = 0?', options: ['It rotates space by 180°', 'It collapses the entire 2D plane onto a 1D line or single point (uninvertible)', 'It doubles every area', 'Grid curves become parabolas'], correctIndex: 1, explanation: 'Area scaling factor 0 squashes 2D area into 0-area lower dimension, losing information irreversibly.', wrongExplanations: ['180° rotation has det = +1.', 'Doubling area gives det = 2.', 'Linear maps always keep lines straight.'] },
        { type: 'prediction', prompt: 'Which matrix reflects every point across the x-axis ((x, y) ↦ (x, −y))?', options: ['[[−1,0],[0,1]]', '[[1,0],[0,−1]]', '[[0,1],[1,0]]', '[[0,−1],[1,0]]'], correctIndex: 1, explanation: 'î stays (1,0), ĵ flips to (0,−1).', wrongExplanations: ['Flips across y-axis.', 'Swaps x and y (y=x reflection).', '90° counter-clockwise rotation.'] },
        { type: 'multiple_choice', prompt: 'In a shear matrix [[1, 3], [0, 1]], what happens to the area of a circle of area 10?', options: ['Becomes 30', 'Stays 10 (ellipse with same area)', 'Shrinks to 0', 'Becomes 13'], correctIndex: 1, explanation: 'det = 1×1 − 3×0 = 1, so every shape keeps exact area.', wrongExplanations: ['Shear tilts without expanding height or base.', 'Non-singular.', 'Area multiplies by |det|, not adds.'] },
        { type: 'scenario', prompt: 'Why does a rotation matrix [[cos θ, −sin θ], [sin θ, cos θ]] (for 0 < θ < π) have NO real eigenvectors?', options: ['Determinant is zero', 'Every vector rotates away from its original line, so no real Av = λv direction stays fixed', 'Matrix is asymmetric', 'Cosine cancels'], correctIndex: 1, explanation: 'Eigenvectors stay parallel to themselves; pure rotation turns every vector by θ (complex eigenvalues e^{±iθ}).', wrongExplanations: ['det = cos²+sin² = 1.', 'Asymmetric matrices can still have real eigenvectors.', 'Geometry rotates every ray.'] }
      ]
    },
    {
      id: 'mat-08', simId: 'mat-08-3dgeo', code: 'MAT-08',
      title: '3D Analytic Geometry',
      topicName: 'Planes, Lines, Surfaces & Cross Normals',
      shortDescription: 'Orbit interactive Three.js 3D coordinate surfaces, intersecting planes, normal vectors, and 3D lines in space.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: '2D Isometric Analytic Geometry Lab', is3D: false, motif: 'orbit',
      cover: '#121212', spine: '#000000', endpaper: '#1d4fd6',
      keywords: ['3d geometry', 'plane', 'normal vector', 'cross product', 'paraboloid', 'saddle', 'intersection'],
      edu: {
        intro: '3D analytic geometry lifts algebra into three dimensions (x, y, z), connecting algebraic equations to spatial planes, skew lines, spheres, and curved saddle surfaces.',
        objectives: [
          'Relate plane equation ax + by + cz = d directly to its perpendicular normal vector n = (a, b, c).',
          'Visualize 3D lines r(t) = r₀ + t d and distance from points to planes.',
          'Explore quadric surfaces: Elliptic Paraboloid, Hyperbolic Saddle, Cone, and Sphere.'
        ],
        concept: 'Every plane is uniquely pinned down by one point and one perpendicular normal vector n: all points P in the plane satisfy n · (P − P₀) = 0. Meanwhile, z = x² + y² curves upward like a bowl while z = x² − y² curves upward in x and downward in y (saddle).',
        definitions: [
          { term: 'Normal Vector (n)', def: 'Vector (a, b, c) strictly perpendicular to plane ax + by + cz = d.' },
          { term: 'Skew Lines', def: 'Non-parallel 3D lines that never intersect because they sit in parallel non-coplanar planes.' },
          { term: 'Quadric Surface', def: '3D surface defined by a 2nd-degree equation in x, y, z.' }
        ],
        formula: 'Plane: a x + b y + c z = d   |   Dist = |ax₀+by₀+cz₀−d| / √(a²+b²+c²)   |   Normal = u × v',
        variables: [
          { symbol: 'Mode', name: '3D Object', unit: '4 modes', meaning: 'Plane + Normal, Two Planes, Paraboloid, Saddle' },
          { symbol: 'n = (a,b,c)', name: 'Plane tilt', unit: '-3 to 3', meaning: 'Adjust normal orientation' },
          { symbol: 'd', name: 'Offset', unit: '-3 to 3', meaning: 'Shift plane along normal' }
        ],
        units: '3D Euclidean coordinates (x, y, z)',
        workedExample: {
          problem: 'Find the distance from origin (0, 0, 0) to plane 2x − 2y + z = 9.',
          steps: [
            '|n| = √(2² + (−2)² + 1²) = √9 = 3.',
            'Distance = |0 − 0 + 0 − 9| / 3 = 9 / 3 = 3.0 units.'
          ],
          answer: '3.0 units along n = (2, −2, 1)'
        },
        realWorld: ['3D CAD solid modeling & collision ray-plane intersection in game engines', 'Crystal lattice Miller plane indexing', 'Optimization gradient descent over bowl vs saddle loss landscapes'],
        mistakes: ['Thinking two non-parallel lines in 3D MUST intersect — unlike 2D, 3D lines can be skew!', 'Confusing the normal vector (a, b, c) with a vector lying INSIDE the plane.'],
        levels: {
          beginner: 'Drag to orbit the 3D axes and tilt the plane’s normal arrow in real space.',
          intermediate: 'Switch to Two Planes mode to inspect their straight line of intersection along n₁ × n₂.',
          advanced: 'Inspect positive vs indefinite curvature on Paraboloid z=x²+y² vs Hyperbolic Saddle z=x²−y².'
        },
        guidedExperiment: {
          goal: 'Orient a 3D plane and inspect saddle curvature in Three.js.',
          steps: [
            'In Plane + Normal mode, adjust n = (1, 1, 2) and drag camera to confirm the arrow meets the plane at 90°.',
            'Switch to Intersecting Planes mode to inspect the intersection line direction n₁ × n₂.',
            'Switch to Hyperbolic Saddle (z = x² − y²) and rotate around the origin critical point.'
          ],
          observe: 'A saddle looks like a minimum along the x-axis yet a maximum along the y-axis.'
        },
        challenge: {
          title: 'Build a Steep Diagonal 3D Plane',
          description: 'Orient the 3D plane with normal vector n = (2, 2, 1) (distance norm 3) and offset d = 3 (1 unit from origin).',
          checkHint: 'Set a = 2, b = 2, c = 1, d = 3 in Plane mode.',
          targetSummary: 'Configure plane 2x + 2y + z = 3'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'What is a perpendicular normal vector to the plane 4x − y + 3z = 12?', options: ['(4, 1, 3)', '(4, −1, 3)', '(−4, 1, 12)', '(1/4, −1, 1/3)'], correctIndex: 1, explanation: 'Coefficients (a, b, c) read directly as the normal vector.', wrongExplanations: ['Missed the minus sign on y.', '12 is offset d, not a normal component.', 'Do not invert coefficients.'] },
        { type: 'formula', prompt: 'Distance from origin (0,0,0) to plane 3x + 4y + 0z = 10 is:', options: ['10', '5', '2', '25'], correctIndex: 2, explanation: '|−10| / √(3² + 4²) = 10 / 5 = 2.', wrongExplanations: ['Must divide by |n|.', '5 is |n|.', 'Never square |n|.'] },
        { type: 'conceptual', prompt: 'Two lines in 3D space neither intersect nor point in parallel directions. They are called:', options: ['Orthogonal planes', 'Skew lines', 'Tangent curves', 'Collinear'], correctIndex: 1, explanation: '3D space allows non-parallel non-intersecting skew lines.', wrongExplanations: ['Lines, not planes.', 'Straight lines are not tangent curves.', 'Collinear means identical line.'] },
        { type: 'prediction', prompt: 'What is the shape of the intersection of two non-parallel planes in 3D Euclidean space?', options: ['A single point', 'A straight line with direction n₁ × n₂', 'A circle', 'A parabola'], correctIndex: 1, explanation: 'The intersection line lies orthogonal to both normals, hence parallel to n₁ × n₂.', wrongExplanations: ['Two planes cannot meet at only 1 point.', 'Planes are flat, never curved circles.', 'Flat intersections form lines.'] },
        { type: 'scenario', prompt: 'Why are saddle points z = x² − y² tricky in 3D ML gradient optimization?', options: ['Gradient is infinite', 'Gradient is zero at (0,0), looking like a minimum in x while falling steeply along y', 'Saddles have no surface', 'Curvature is zero everywhere'], correctIndex: 1, explanation: 'Zero gradient traps naive first-order optimizers near saddles where one direction curves downward.', wrongExplanations: ['∇z = (2x, −2y) = (0,0) smoothly.', 'Well-defined surface.', 'Second derivatives +2 and −2 are nonzero.'] }
      ]
    },
    {
      id: 'mat-09', simId: 'mat-09-limits', code: 'MAT-09',
      title: 'Limits and Continuity',
      topicName: 'Left/Right Limits, Removable Holes & Jumps',
      shortDescription: 'Slide approach probes from x⁻ and x⁺ toward a target point to test removable holes, jump discontinuities, and asymptotes.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Epsilon-Delta & Limit Probe Lab', is3D: false, motif: 'calculus',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['limit', 'continuity', 'removable discontinuity', 'jump', 'asymptote', 'epsilon delta'],
      edu: {
        intro: 'A limit asks where f(x) is HEADING as x closes arbitrarily near c — completely independent of whether f(c) itself exists or equals that target!',
        objectives: [
          'Distinguish lim_{x→c⁻} f(x), lim_{x→c⁺} f(x), and function value f(c).',
          'Classify Removable (hole), Jump (left ≠ right), and Infinite discontinuities.',
          'Verify all three conditions for Continuity at c: f(c) defined, limit exists, and lim f(x) = f(c).'
        ],
        concept: 'Even when (x²−4)/(x−2) blows up as 0/0 right AT x=2, approaching from 1.999 and 2.001 glides seamlessly to 4.000. Continuity only holds when the bridge has no hole, jump, or vertical cliff.',
        definitions: [
          { term: 'Two-Sided Limit', def: 'Exists and equals L iff both left limit and right limit exist and equal L.' },
          { term: 'Removable Discontinuity', def: 'Limit L exists cleanly, yet f(c) is missing (hole) or misplaced.' },
          { term: 'Continuous at c', def: 'lim_{x→c} f(x) = f(c) (draw without lifting pencil).' }
        ],
        formula: 'lim_{x→c} f(x) = L  ⇔  lim_{x→c⁻} f(x) = lim_{x→c⁺} f(x) = L   |   sin(x)/x → 1 as x→0',
        variables: [
          { symbol: 'Case', name: 'Discontinuity type', unit: '4 functions', meaning: 'Removable Hole, Piecewise Jump, sin(x)/x, Asymptote 1/(x−1)' },
          { symbol: 'δ', name: 'Approach distance', unit: '0.001–1.5', meaning: 'Slide left & right probes inward' }
        ],
        units: 'Dimensionless real numbers',
        workedExample: {
          problem: 'Evaluate lim_{x→3} (x² − 9)/(x − 3) and describe x = 3.',
          steps: [
            'Direct substitution gives 0/0 indeterminate form.',
            'Factor numerator for x ≠ 3: (x − 3)(x + 3)/(x − 3) = x + 3.',
            'As x → 3, limit = 3 + 3 = 6 (removable hole at (3, 6)).'
          ],
          answer: 'Limit = 6 (removable discontinuity at x = 3)'
        },
        realWorld: ['Instantaneous velocity lim_{Δt→0} Δx/Δt resolving 0/0', 'Digital signal step responses and shockwave discontinuities', 'Computer floating-point sinc(x) = sin(x)/x safe limits near zero'],
        mistakes: ['Saying lim_{x→2} f(x) does not exist just because f(2) is undefined or shifted to a floating dot!', 'Forgetting to check BOTH left and right sides on absolute-value or piecewise functions like |x|/x.'],
        levels: {
          beginner: 'Two ants walking along the curve toward x = c from left and right agree on a limit if they meet at the same y-height.',
          intermediate: 'Shrink probe gap δ down to 0.001 watching left and right y-readouts either converge or diverge.',
          advanced: 'Inspect formal ε-δ neighborhood box guaranteeing |f(x)−L| < ε whenever 0 < |x−c| < δ.'
        },
        guidedExperiment: {
          goal: 'Inspect convergence at a hole vs divergence at a jump and asymptote.',
          steps: [
            'Choose Removable Hole (x²−4)/(x−2) and shrink δ toward 0.01 around x = 2: watch both probes converge to y = 4.',
            'Switch to Piecewise Jump (|x|/x) around x = 0: confirm left probe = −1 while right probe = +1 (limit DNE!).',
            'Switch to sin(x)/x around 0 to verify classic trigonometric limit = 1.'
          ],
          observe: 'A removable hole breaks continuity even though its two-sided limit exists cleanly!'
        },
        challenge: {
          title: 'Pinpoint the Removable Limit',
          description: 'On Removable Hole mode, bring both left and right approach probes within |Δx| ≤ 0.02 of x = 2 to measure L = 4.00.',
          checkHint: 'Select Removable Hole and drag probe gap δ ≤ 0.02.',
          targetSummary: 'Converge both probes within δ ≤ 0.02 on Removable Hole'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is lim_{x→0} (sin x)/x (x in radians)?', options: ['0', '1', '∞', 'Does not exist'], correctIndex: 1, explanation: 'Classic squeeze-theorem limit equals 1 in radians.', wrongExplanations: ['0/0 resolves to 1, not 0.', 'Ratio approaches 1.', 'Both left and right approach +1.'] },
        { type: 'conceptual', prompt: 'If lim_{x→5⁻} f(x) = 7, lim_{x→5⁺} f(x) = 7, and f(5) = 12, what is true at x = 5?', options: ['Limit does not exist', 'Limit is 7, and f has a removable discontinuity at x = 5', 'Function is continuous at 5', 'Vertical asymptote'], correctIndex: 1, explanation: 'Both sides agree on 7 (so limit = 7!), even though point f(5)=12 sits detached.', wrongExplanations: ['Left equals right, so limit exists.', 'Continuity fails since 7 ≠ 12.', 'Values stay finite.'] },
        { type: 'prediction', prompt: 'Evaluate lim_{x→0} |x|/x:', options: ['1', '−1', '0', 'Does not exist (left = −1, right = +1)'], correctIndex: 3, explanation: 'Left approaches −1 while right approaches +1; one-sided mismatch makes two-sided limit DNE.', wrongExplanations: ['Only valid from x > 0.', 'Only valid from x < 0.', 'Neither side approaches 0.'] },
        { type: 'multiple_choice', prompt: 'Which of the following is NOT required for f(x) to be continuous at x = a?', options: ['f(a) is defined', 'lim_{x→a} f(x) exists', 'f(a) = 0', 'lim_{x→a} f(x) = f(a)'], correctIndex: 2, explanation: 'Continuous functions can take any finite value f(a), not just zero!', wrongExplanations: ['Must be defined at a.', 'Two-sided limit must exist.', 'Limit must match value.'] },
        { type: 'scenario', prompt: 'A car odometer resets abruptly from 99,999 back to 0 at 100,000 miles. Mathematically at 100,000, the readout curve exhibits a:', options: ['Removable hole', 'Jump discontinuity', 'Vertical asymptote', 'Smooth tangent'], correctIndex: 1, explanation: 'Left limit approaches 100,000 while right limit jumps to 0.', wrongExplanations: ['Left and right limits disagree.', 'Never shoots to infinity.', 'Sharp drop breaks continuity.'] }
      ]
    },
    {
      id: 'mat-10', simId: 'mat-10-derivatives', code: 'MAT-10',
      title: 'Differentiation and Tangent Lines',
      topicName: 'Secant-to-Tangent Limit & Derivative Curve',
      shortDescription: 'Slide secant step Δx → 0 at any point x₀ to watch secant slope snap onto the exact tangent line while plotting f′(x) live.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Secant-to-Tangent Derivative Lab', is3D: false, motif: 'calculus',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['derivative', 'tangent line', 'secant slope', 'differentiation', 'rate of change', 'critical point'],
      edu: {
        intro: 'The derivative f′(x) measures exact instantaneous rate of change — geometrically the slope of the tangent line obtained as two points on a curve merge infinitely close.',
        objectives: [
          'Observe secant slope [f(x+h)−f(x)]/h converge onto tangent slope f′(x) as h → 0.',
          'Read where f′(x) > 0 (increasing), f′(x) < 0 (decreasing), and f′(x) = 0 (horizontal peaks/valleys).',
          'Apply Power Rule, Sine/Cosine, and Exponential differentiation formulas.'
        ],
        concept: 'Zooming smoothly into any differentiable curve makes it look straight. The slope of that local straight-line tangent equals f′(x₀), giving the best linear approximation L(x) = f(x₀) + f′(x₀)(x − x₀).',
        definitions: [
          { term: 'Secant Line', def: 'Line slicing two distinct curve points separated by horizontal step h.' },
          { term: 'Tangent Line', def: 'Limiting line touching smoothly at x₀ with instantaneous slope f′(x₀).' },
          { term: 'Stationary Point', def: 'Point where f′(x) = 0 (flat horizontal tangent).' }
        ],
        formula: 'f′(x) = lim_{h→0} [f(x+h) − f(x)] / h   |   d/dx(x^n) = n x^{n−1}',
        variables: [
          { symbol: 'f(x)', name: 'Curve', unit: '4 presets', meaning: '0.2x³ − x, sin(x), x², e^(0.5x)' },
          { symbol: 'x₀', name: 'Probe point', unit: '-3.5 to 3.5', meaning: 'Move tangent point along curve' },
          { symbol: 'h', name: 'Secant step', unit: '0.01–2.0', meaning: 'Shrink toward 0 to watch secant → tangent' }
        ],
        units: 'dy/dx (slope units)',
        workedExample: {
          problem: 'Find the tangent line equation to f(x) = x³ − 3x at x₀ = 2.',
          steps: [
            'f(2) = 8 − 6 = 2 (point (2, 2)).',
            'Derivative f′(x) = 3x² − 3 → f′(2) = 12 − 3 = 9.',
            'Tangent line: y − 2 = 9(x − 2) → y = 9x − 16.'
          ],
          answer: 'Slope = 9; Tangent: y = 9x − 16'
        },
        realWorld: ['Instantaneous speedometer reading vs trip average speed', 'Marginal cost and revenue derivatives in economics', 'Backpropagation gradient slopes in neural networks'],
        mistakes: ['Thinking f′(x) = 0 guarantees a local peak or valley — cubic x³ has f′(0) = 0 at a flat inflection saddle!', 'Confusing function height f(x) with slope f′(x) (a curve can be negative yet rising with positive slope!).'],
        levels: {
          beginner: 'Watch the secant bridge flatten onto the curve tangent as h shrinks toward zero.',
          intermediate: 'Trace the companion f′(x) curve crossing zero right underneath every peak and valley of f(x).',
          advanced: 'Measure secant approximation error |secant − f′(x₀)| scaling linearly O(h) vs centered O(h²).'
        },
        guidedExperiment: {
          goal: 'Verify zero derivative at local extrema and watch secant convergence.',
          steps: [
            'Choose f(x) = 0.25 x³ − x and set h = 1.8 at x₀ = 0; note large secant-vs-tangent discrepancy.',
            'Shrink h down to 0.02 and watch secant line align onto tangent line.',
            'Slide x₀ near ±1.155 to find horizontal tangent (f′ = 0) right at the hill and valley.'
          ],
          observe: 'The derivative graph f′(x) crosses the x-axis at the exact x-locations of f(x)’s peaks and valleys.'
        },
        challenge: {
          title: 'Locate a Horizontal Tangent',
          description: 'On f(x) = 0.25x³ − x, position probe x₀ right at a stationary point where |f′(x₀)| < 0.05.',
          checkHint: 'Solve f′(x) = 0.75x² − 1 = 0 → x ≈ ±1.15.',
          targetSummary: 'Locate stationary point |f′(x₀)| < 0.05 on 0.25x³ − x'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the derivative f′(x) of f(x) = 4x³ − 5x + 9?', options: ['12x² − 5 + 9', '12x² − 5', '4x² − 5', 'x⁴ − 2.5x²'], correctIndex: 1, explanation: 'Power rule gives 12x² − 5 + 0.', wrongExplanations: ['Derivative of constant 9 is 0.', 'Forgot to multiply by exponent 3.', 'Antiderivative instead of derivative.'] },
        { type: 'conceptual', prompt: 'At a smooth local maximum peak of f(x), what must be true about f′(x)?', options: ['f′(x) > 0', 'f′(x) = 0 (and changes sign from + to −)', 'f′(x) < 0', 'f′(x) = ∞'], correctIndex: 1, explanation: 'Slope rises (+) into the peak, levels horizontally (0), and falls (−) afterward.', wrongExplanations: ['Positive means still climbing.', 'Negative means already falling.', 'Smooth curves have finite slope.'] },
        { type: 'prediction', prompt: 'If a function is decreasing rapidly at x = 2, its derivative graph y = f′(x) at x = 2 lies:', options: ['Above the x-axis (positive)', 'Below the x-axis (negative)', 'Right on the x-axis', 'Vertical'], correctIndex: 1, explanation: 'Decreasing f(x) means negative slope f′(x) < 0.', wrongExplanations: ['Above x-axis means f is rising.', 'On axis means flat.', 'Slope value is negative real number.'] },
        { type: 'multiple_choice', prompt: 'Which expression defines the derivative of e^(2x)?', options: ['e^(2x)', '2 e^(2x)', '2x e^(2x−1)', 'e^x'], correctIndex: 1, explanation: 'Chain rule multiplies outer e^(2x) by inner derivative d/dx(2x) = 2.', wrongExplanations: ['Forgot chain-rule factor 2.', 'Do not use power rule on exponentials!', 'Argument stays 2x.'] },
        { type: 'scenario', prompt: 'Can a continuous curve like y = |x| fail to have a derivative at x = 0?', options: ['No, continuous implies differentiable', 'Yes — sharp corner has left slope −1 and right slope +1, so tangent is undefined', 'Only if y(0) ≠ 0', 'Derivative is 0'], correctIndex: 1, explanation: 'Differentiability requires smoothness (matching one-sided slopes), which corners lack.', wrongExplanations: ['Differentiable ⇒ continuous, NOT vice versa!', 'Sharp V corners lack unique tangent.', 'Left/right slopes disagree.'] }
      ]
    },
    {
      id: 'mat-11', simId: 'mat-11-optimization', code: 'MAT-11',
      title: 'Derivatives and Optimization',
      topicName: 'Maxima, Minima & Applied Box/Fence Design',
      shortDescription: 'Fold open-top boxes and fence plots while live optimization plots V(x) vs dV/dx to locate exact global maxima.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D/2D Calculus Optimization Lab', is3D: false, motif: 'calculus',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['optimization', 'maxima', 'minima', 'second derivative', 'critical point', 'area', 'volume'],
      edu: {
        intro: 'Applied calculus optimization transforms real engineering constraints — maximizing volume or profit, minimizing material cost or travel time — into exact critical-point equations f′(x) = 0.',
        objectives: [
          'Formulate an objective function in one variable using geometric constraint elimination.',
          'Solve f′(x) = 0 inside physical domain bounds and verify maxima via Second Derivative Test (f″ < 0).',
          'Check boundary endpoints alongside interior critical points.'
        ],
        concept: 'Cutting square corners x × x from an L × W sheet yields box volume V(x) = x(L−2x)(W−2x). Too small x makes a shallow tray; too large x leaves a tiny base — calculus pins down the exact sweet-spot cut height x*.',
        definitions: [
          { term: 'Objective Function', def: 'Quantity (Area, Volume, Cost) to maximize or minimize.' },
          { term: 'Constraint Equation', def: 'Fixed budget (perimeter, surface area) linking variables.' },
          { term: 'Second Derivative Test', def: 'f′(c)=0 and f″(c)<0 confirms local maximum; f″(c)>0 confirms minimum.' }
        ],
        formula: 'Box: V(x) = x(L − 2x)(W − 2x),  x ∈ [0, min(L,W)/2]   |   Fence: A(x) = x(P − 2x)',
        variables: [
          { symbol: 'Problem', name: 'Classic Scenario', unit: '3 models', meaning: 'Open Box Volume, River Fence Area, Soda Can Surface Min' },
          { symbol: 'x', name: 'Design Cut / Width', unit: 'cm / m', meaning: 'Interactive geometric slider' }
        ],
        units: 'cm³, m², cm²',
        workedExample: {
          problem: 'Fold an open-top box from a 12×12 cm square sheet by cutting x×x corners. Find x maximizing volume.',
          steps: [
            'V(x) = x(12 − 2x)² = 4x³ − 48x² + 144x for x ∈ (0, 6).',
            'dV/dx = 12x² − 96x + 144 = 12(x − 2)(x − 6) = 0.',
            'Since x = 6 gives zero base, optimal cut is x = 2 cm → V_max = 2 × 8 × 8 = 128 cm³.'
          ],
          answer: 'Cut x = 2.0 cm → V_max = 128 cm³'
        },
        realWorld: ['Beverage can height-to-radius ratio minimizing aluminum sheet (h = 2r)', 'Logistics delivery routing & airline fuel burn speed optimization', 'Optical Snell refraction minimizing light travel time (Fermat principle)'],
        mistakes: ['Accepting a root of f′(x) = 0 that lies outside the physical domain (like negative radius or cutting away the entire sheet!).', 'Forgetting to test whether a critical point is a maximum vs minimum (check f″).'],
        levels: {
          beginner: 'Drag the corner cut slider and watch the 3D box shape and Volume gauge peak right where slope hits zero.',
          intermediate: 'Compare Open Box, 3-Sided River Fence, and Cylinder Can Material minimization.',
          advanced: 'Inspect dV/dx zero-crossing and d²V/dx² concavity confirmation alongside domain endpoints.'
        },
        guidedExperiment: {
          goal: 'Locate exact maximum box volume and optimal soda-can proportion.',
          steps: [
            'In Open Box (12×12 cm) mode, sweep cut x from 0.5 to 5.5 cm watching live box and V(x) curve.',
            'Park x where dV/dx = 0 (x = 2.0 cm) and verify V = 128 cm³.',
            'Switch to Cylinder Can (Volume 355 mL) and verify surface area minimizes when height = diameter (h = 2r).'
          ],
          observe: 'At the global optimum, marginal gain dV/dx reaches exactly zero.'
        },
        challenge: {
          title: 'Maximize Riverfront Pasture Area',
          description: 'With 120 m of fencing along a straight river (3 sides: 2x + y = 120), set width x to maximize enclosed Area (≥ 1790 m²).',
          checkHint: 'A(x) = x(120 − 2x) peaks at x = 30 m, y = 60 m → 1800 m².',
          targetSummary: 'Reach pasture area ≥ 1790 m² with 120 m fence'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A farmer builds a rectangular pen against a barn wall using 100 m of fence for 3 sides (2x + y = 100). Maximum enclosed area is:', options: ['625 m²', '1250 m²', '2500 m²', '1000 m²'], correctIndex: 1, explanation: 'A(x) = 100x − 2x² → A′ = 100 − 4x = 0 → x = 25 m, y = 50 m → Area = 25×50 = 1250 m².', wrongExplanations: ['625 m² uses 4 sides (25×25).', '2500 m² exceeds 100 m perimeter.', 'Not optimal aspect 1:2.'] },
        { type: 'conceptual', prompt: 'If f′(c) = 0 and second derivative f″(c) < 0 at an interior point c, then x = c is guaranteed to be a:', options: ['Local minimum', 'Local maximum', 'Inflection point', 'Discontinuity'], correctIndex: 1, explanation: 'Negative concavity f″ < 0 curves downward like a hill peak.', wrongExplanations: ['f″ > 0 gives a local minimum.', 'f″ = 0 may be inflection.', 'Differentiable means continuous.'] },
        { type: 'prediction', prompt: 'For a closed cylindrical soup can of fixed volume V, what height-to-radius ratio h/r minimizes surface metal?', options: ['h/r = 1', 'h/r = 2 (height equals diameter)', 'h/r = π', 'h/r = 0.5'], correctIndex: 1, explanation: 'Minimizing S = 2πr² + 2V/r sets 4πr = 2V/r² = 2πrh → h = 2r.', wrongExplanations: ['1 makes can too squat.', 'π unrelated.', '0.5 wastes lid metal.'] },
        { type: 'multiple_choice', prompt: 'When maximizing a continuous function on a closed interval [a, b], where can the absolute maximum occur?', options: ['Only where f′(x)=0', 'At interior critical points (f′=0 or DNE) OR at endpoints a, b', 'Only at x = (a+b)/2', 'Only where f″(x) = 0'], correctIndex: 1, explanation: 'Extreme Value Theorem requires checking critical points AND boundary endpoints.', wrongExplanations: ['Monotonic curves peak at an endpoint.', 'Midpoint is arbitrary.', 'f″=0 marks inflections, not extrema.'] },
        { type: 'scenario', prompt: 'To minimize total travel time between road and sand (Snell’s optimization), a lifeguard runs faster on sand than swimming in water by:', options: ['Swimming perpendicular straight from start', 'Running farther along the sand to shorten the slower water segment', 'Taking a straight diagonal line', 'Running straight past and swimming back'], correctIndex: 1, explanation: 'Fermat/Snell minimum time trades slightly longer fast distance for shorter slow swim.', wrongExplanations: ['Not optimal unless v_sand = ∞.', 'Straight line ignores speed contrast.', 'Wastes both legs.'] }
      ]
    },
    {
      id: 'mat-12', simId: 'mat-12-integral', code: 'MAT-12',
      title: 'Integral Visualizer',
      topicName: 'Riemann Sums & Fundamental Theorem',
      shortDescription: 'Partition curves into n Left, Right, Midpoint, or Trapezoid slices to see finite sums converge onto the exact definite integral.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Riemann Sum & Area Lab', is3D: false, motif: 'calculus',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['integral', 'riemann sum', 'area under curve', 'trapezoidal', 'antiderivative', 'calculus'],
      edu: {
        intro: 'Definite integration measures continuous net signed accumulation — computed by slicing a region into infinitely thin rectangles whose sum approaches exact area.',
        objectives: [
          'Compare Left, Right, Midpoint, and Trapezoidal Riemann approximations for n rectangles.',
          'Observe signed area (positive above x-axis, negative below x-axis).',
          'Verify Fundamental Theorem of Calculus: ∫_a^b f(x) dx = F(b) − F(a).'
        ],
        concept: 'Coarse rectangles overshoot or undershoot curved slopes, yet Midpoint and Trapezoid cancel linear errors much faster — and as n grows large, every valid Riemann rule converges onto the exact antiderivative difference F(b) − F(a).',
        definitions: [
          { term: 'Riemann Sum', def: 'Finite approximation Σ f(x_i*) Δx using slice width Δx = (b − a)/n.' },
          { term: 'Net Signed Area', def: 'Area above x-axis minus area below x-axis.' },
          { term: 'Antiderivative (F)', def: 'Function satisfying F′(x) = f(x).' }
        ],
        formula: '∫_a^b f(x) dx = lim_{n→∞} Σ_{i=1}^n f(x_i*) Δx = F(b) − F(a)',
        variables: [
          { symbol: 'f(x)', name: 'Integrand', unit: '4 curves', meaning: '0.25x², sin(x), 4−x², e^(−0.3x²)' },
          { symbol: 'n', name: 'Slices', unit: '2–80', meaning: 'Partition count' },
          { symbol: 'Method', name: 'Rule', unit: 'Left / Right / Mid / Trap', meaning: 'Sampling rule' },
          { symbol: '[a, b]', name: 'Bounds', unit: 'sliders', meaning: 'Integration interval' }
        ],
        units: 'Square units / accumulated quantity',
        workedExample: {
          problem: 'Compare exact ∫₀² x² dx against a 4-slice Left Riemann sum.',
          steps: [
            'Exact: [x³/3]₀² = 8/3 − 0 = 2.667.',
            '4 Left slices on [0, 2] have Δx = 0.5 at x = 0, 0.5, 1.0, 1.5.',
            'L₄ = 0.5(0 + 0.25 + 1.00 + 2.25) = 1.750 (underestimate because x² increases).'
          ],
          answer: 'L₄ = 1.750 vs Exact = 2.667'
        },
        realWorld: ['Integrating velocity v(t) into exact vehicle displacement', 'Calculating work ∫ F(x) dx along variable springs', 'Probability density area under Gaussian bell curves'],
        mistakes: ['Thinking Left Riemann always underestimates — on a DECREASING curve, Left OVERESTIMATES!', 'Thinking ∫₀^{2π} sin(x) dx gives positive total paint area — positive and negative lobes cancel to exact 0!'],
        levels: {
          beginner: 'Slide n up to watch jagged staircase bars smooth cleanly into the true shaded area.',
          intermediate: 'Compare Left vs Midpoint vs Trapezoid error at the same n = 8.',
          advanced: 'Inspect O(1/n) convergence of Left/Right against O(1/n²) quadratic convergence of Midpoint & Trapezoid.'
        },
        guidedExperiment: {
          goal: 'Compare Left vs Midpoint convergence accuracy on f(x) = 0.25 x².',
          steps: [
            'Set f(x) = 0.25x² over [0, 4], n = 6, Method = Left and compare error vs exact.',
            'Keep n = 6 and switch Method to Midpoint — observe error plummet immediately.',
            'Raise n to 60 and watch error vanish below 0.1%.'
          ],
          observe: 'Midpoint cancels linear tilt error inside every rectangle, beating Left/Right by an order of magnitude.'
        },
        challenge: {
          title: 'Sub-1% Midpoint Quadrature',
          description: 'Integrate f(x) = 4 − x² on [−2, 2] using Midpoint rule with minimal slices achieving error < 1% of exact area (10.667).',
          checkHint: 'Midpoint achieves < 1% error cleanly around n ≥ 8–10.',
          targetSummary: 'Reach < 1% integral error on 4 − x² over [−2, 2]'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Evaluate the exact definite integral ∫₁³ (2x + 1) dx:', options: ['6', '8', '10', '12'], correctIndex: 2, explanation: 'Antiderivative x² + x evaluated at 3 and 1: (9+3) − (1+1) = 12 − 2 = 10.', wrongExplanations: ['Forgot +x.', 'Checked wrong bounds.', 'Forgot to subtract F(1).'] },
        { type: 'prediction', prompt: 'For a strictly decreasing positive curve f(x), a Left Riemann sum ALWAYS produces:', options: ['An underestimate', 'An overestimate', 'Exact value', 'Zero'], correctIndex: 1, explanation: 'Each rectangle takes the taller left endpoint across the entire subinterval.', wrongExplanations: ['Underestimate occurs for increasing curves.', 'Only linear curves are exact with Trapezoid/Midpoint.', 'Positive curve stays positive.'] },
        { type: 'conceptual', prompt: 'What is the value of ∫₀^{2π} cos(x) dx?', options: ['4', '2', '0', '2π'], correctIndex: 2, explanation: 'Positive crest areas on [0, π/2] & [3π/2, 2π] cancel the negative trough on [π/2, 3π/2] to exact 0.', wrongExplanations: ['4 is total unsigned |cos x| area.', 'Only half-period gives 2 or 0.', 'cos(x) is not constant 1.'] },
        { type: 'multiple_choice', prompt: 'Which numerical integration rule cuts error roughly by 4× (O(1/n²)) whenever you double n?', options: ['Left Riemann', 'Right Riemann', 'Midpoint / Trapezoidal Rule', 'Random sampling'], correctIndex: 2, explanation: 'Midpoint & Trapezoidal match linear slopes cleanly, leaving quadratic O(h²) error.', wrongExplanations: ['Left is O(1/n) (only 2× per doubling).', 'Right is O(1/n).', 'Monte Carlo is O(1/√n).'] },
        { type: 'scenario', prompt: 'A rocket’s upward velocity is v(t). What physical quantity does ∫₀^{10} v(t) dt represent?', options: ['Acceleration at t=10', 'Net change in rocket altitude over the first 10 seconds', 'Fuel mass burned', 'Average jerk'], correctIndex: 1, explanation: 'Integrating rate of change of position yields total net displacement.', wrongExplanations: ['Derivative gives acceleration.', 'Displacement, not mass.', 'Jerk is d²v/dt².'] }
      ]
    },
    {
      id: 'mat-13', simId: 'mat-13-diffeq', code: 'MAT-13',
      title: 'Differential Equations',
      topicName: 'Slope Fields, Logistic Growth & Phase Flows',
      shortDescription: 'Render interactive direction slope fields dy/dx = f(x, y) and click anywhere to trace Euler/RK4 integral solution curves.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 7, learningLevel: 4.9,
      simulationType: 'Slope Field & ODE Solver Lab', is3D: false, motif: 'wave',
      cover: '#121212', spine: '#000000', endpaper: '#f26b1d',
      keywords: ['differential equation', 'ode', 'slope field', 'logistic growth', 'equilibrium', 'runge kutta'],
      edu: {
        intro: 'Differential equations describe laws of change where a quantity’s growth rate depends on its own current value — driving population ecology, cooling, circuits, and epidemiology.',
        objectives: [
          'Read direction slope fields dy/dx = f(x, y) geometrically without solving formulas first.',
          'Trace unique solution trajectories passing through initial conditions (x₀, y₀).',
          'Identify stable vs unstable equilibrium solutions where dy/dx = 0.'
        ],
        concept: 'Every tick mark at (x, y) displays the exact tangent slope f(x, y). Dropping a particle anywhere follows the arrows smoothly via Runge-Kutta integration, revealing carrying-capacity attractors in Logistic growth or circular orbits in harmonic ODEs.',
        definitions: [
          { term: 'Slope Field', def: 'Grid of tangent line segments showing dy/dx across the entire (x, y) plane.' },
          { term: 'Initial Value Problem', def: 'ODE plus point y(x₀) = y₀ picking out ONE unique trajectory curve.' },
          { term: 'Logistic Carrying Capacity (K)', def: 'Stable equilibrium level where growth dy/dt = r y(1 − y/K) levels off.' }
        ],
        formula: 'dy/dx = f(x, y)   |   Logistic: dy/dt = r y (1 − y/K)   |   Cooling: dT/dt = −k(T − T_env)',
        variables: [
          { symbol: 'ODE', name: 'Differential Eq', unit: '4 models', meaning: 'Exponential, Logistic, Cooling, Autonomous x−y' },
          { symbol: 'y₀', name: 'Initial value', unit: 'click/slider', meaning: 'Pick starting height (or click canvas!)' },
          { symbol: 'r', name: 'Rate constant', unit: '-1.5 to 2.0', meaning: 'Growth/decay parameter' }
        ],
        units: 'dy/dt rate units',
        workedExample: {
          problem: 'In logistic equation dy/dt = 0.5 y (1 − y/100), identify equilibrium heights and inflection point.',
          steps: [
            'Equilibria occur where dy/dt = 0 → y = 0 (unstable) and y = 100 (stable carrying capacity).',
            'Maximum growth rate occurs at exact half capacity y = K/2 = 50: dy/dt = 0.5(50)(0.5) = 12.5/time.'
          ],
          answer: 'Stable at y=100; fastest growth at y=50'
        },
        realWorld: ['SIR infectious disease outbreak curves', 'Newton cooling forensics & thermal circuit modeling', 'Carbon-14 radioactive decay dating'],
        mistakes: ['Thinking dy/dt = ky grows linearly — exponential solutions multiply continuously by e^{kt}!', 'Crossing solution curves — uniqueness theorem guarantees smooth ODE trajectories NEVER cross!'],
        levels: {
          beginner: 'Click anywhere on the arrow map to drop a boat and watch the current carry it along its unique curve.',
          intermediate: 'Compare unlimited exponential blow-up against S-curve logistic carrying capacity saturation.',
          advanced: 'Inspect stability: arrows pointing toward y=K form stable attractors; arrows pointing away form unstable equilibria.'
        },
        guidedExperiment: {
          goal: 'Map carrying capacity and test initial conditions above and below K.',
          steps: [
            'Select Logistic ODE dy/dt = r·y(1 − y/K) with K = 4, r = 1.2.',
            'Click below K (y₀ = 0.4) to trace classic S-curve growth flattening smoothly at y = 4.',
            'Click above K (y₀ = 5.8) to watch overpopulated curve decay downward onto the exact same equilibrium y = 4.'
          ],
          observe: 'Both under- and over-populated starts asymptotically converge onto the stable horizontal equilibrium y = K.'
        },
        challenge: {
          title: 'Pinpoint Inflection Peak Growth',
          description: 'In Logistic ODE mode (K = 4.0), launch from y₀ = 0.5 and verify fastest slope dy/dt occurs as y crosses K/2 = 2.0.',
          checkHint: 'Run Logistic mode from y₀ = 0.5 and read peak slope right at y = 2.0.',
          targetSummary: 'Trace Logistic S-curve from y₀ = 0.5 confirming peak rate at y = 2.0'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'In logistic growth dP/dt = r P(1 − P/K), at what population P is growth rate fastest?', options: ['P = 0', 'P = K/2', 'P = K', 'P = 2K'], correctIndex: 1, explanation: 'P(1 − P/K) is a downward parabola peaking cleanly at P = K/2.', wrongExplanations: ['At P=0 growth is 0.', 'At P=K growth slows to 0.', 'Above K population declines (dP/dt < 0).'] },
        { type: 'conceptual', prompt: 'For an autonomous ODE dy/dt = f(y) (independent of t), slope ticks along any horizontal line y = const are:', options: ['Vertical', 'All identical in slope', 'Zero', 'Random'], correctIndex: 1, explanation: 'Because t does not appear on the right-hand side, slope depends ONLY on height y.', wrongExplanations: ['Vertical only if undefined.', 'Not zero unless f(y)=0.', 'Strictly deterministic.'] },
        { type: 'prediction', prompt: 'A cup of coffee at 90 °C cools in a 20 °C room via dT/dt = −0.1(T − 20). What is its initial cooling rate?', options: ['−9 °C/min', '−7 °C/min', '−2 °C/min', '+7 °C/min'], correctIndex: 1, explanation: '−0.1 × (90 − 20) = −7.0 °C/min.', wrongExplanations: ['Forgot to subtract room temperature 20 °C.', 'Used 20 instead of ΔT.', 'Hot coffee cools (negative dT/dt).'] },
        { type: 'formula', prompt: 'What is the equilibrium state for dy/dx = 3y − 12, and is it stable or unstable?', options: ['y = 4, Unstable (arrows diverge)', 'y = 4, Stable', 'y = 12, Stable', 'y = 0, Stable'], correctIndex: 0, explanation: '3y−12=0 gives y=4. Above 4, dy/dx > 0 (rises away); below 4, dy/dx < 0 (falls away) → unstable!', wrongExplanations: ['Positive feedback pushes away from y=4.', '3×12−12 = 24 ≠ 0.', 'At y=0, dy/dx = −12.'] },
        { type: 'scenario', prompt: 'Why can two distinct smooth solutions to dy/dx = x + y NEVER cross paths at the same point (x₀, y₀)?', options: ['Curves are parallel lines', 'Picard-Lindelöf uniqueness assigns a single unique tangent slope and trajectory through (x₀, y₀)', 'Euler steps forbid it', 'x + y is always positive'], correctIndex: 1, explanation: 'Continuous Lipschitz slope fields produce unique trajectories per point.', wrongExplanations: ['Curves bend smoothly.', 'True for exact analytical curves.', 'x+y changes sign.'] }
      ]
    },
    {
      id: 'mat-14', simId: 'mat-14-probability', code: 'MAT-14',
      title: 'Probability Simulator',
      topicName: 'Monte Carlo Trials, Binomial & Bayes Rule',
      shortDescription: 'Run thousands of coin, dice, and Monte Carlo π-dart experiments watching empirical frequencies converge to exact odds.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Monte Carlo & Law of Large Numbers Lab', is3D: false, motif: 'bars',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['probability', 'monte carlo', 'law of large numbers', 'binomial', 'dice', 'bayes'],
      edu: {
        intro: 'Probability quantifies uncertainty cleanly, while the Law of Large Numbers guarantees that running enough independent random trials drives observed sample frequencies onto exact theoretical odds.',
        objectives: [
          'Observe Law of Large Numbers convergence across 10 → 10,000 simulated flips/rolls.',
          'Contrast uniform single-die probabilities against peaked bell-shaped 2-dice sum histograms (peak at 7).',
          'Estimate π geometrically via random Monte Carlo unit-circle darts (4 × hits / total).'
        ],
        concept: 'Small streaks happen constantly in 10 coin flips, yet over 5,000 flips relative error shrinks proportionally to 1/√N. Rolling two dice peaks sharply at 7 because six different pairs (1+6, 2+5, …) produce 7 while only one makes 2 or 12.',
        definitions: [
          { term: 'Law of Large Numbers', def: 'Empirical average converges to expected value as trial count N → ∞.' },
          { term: 'Independence', def: 'Past outcomes never alter probabilities of future fair rolls or flips.' },
          { term: 'Monte Carlo Method', def: 'Using repeated random sampling to approximate deterministic integrals or π.' }
        ],
        formula: 'P(2 dice sum = 7) = 6/36 = 1/6   |   π ≈ 4 × (N_circle / N_total)   |   Binomial: C(n,k) p^k (1−p)^{n−k}',
        variables: [
          { symbol: 'Experiment', name: 'Random Lab', unit: '3 modes', meaning: 'Coin LLN Convergence, 2-Dice Sum Histogram, Monte Carlo π Darts' },
          { symbol: 'Batch Size', name: 'Trials/step', unit: '1–500', meaning: 'Sample speed' }
        ],
        units: 'Probability [0, 1], %',
        workedExample: {
          problem: 'If you throw 1,000 uniform darts into a 2×2 square inscribing a radius-1 circle, 784 land inside the circle. Estimate π.',
          steps: [
            'Circle/Square area ratio = πr² / (2r)² = π / 4.',
            'π ≈ 4 × (784 / 1000) = 3.136 (within 0.2% of 3.1416!).'
          ],
          answer: 'π_est ≈ 3.136'
        },
        realWorld: ['Financial risk Value-at-Risk & stock option Monte Carlo pricing', 'Weather hurricane cone ensemble forecasting', 'A/B testing statistical sample sizing'],
        mistakes: ['Gambler’s Fallacy: thinking 5 Heads in a row makes Tails "overdue" on a fair coin — next flip stays strictly 50/50!', 'Confusing rolling two dice (peaked triangular 2..12) with uniform 1..12.'],
        levels: {
          beginner: 'Watch wild early coin fluctuations settle dead-flat onto 50% after hundreds of flips.',
          intermediate: 'Compare 2-dice empirical bars climbing into the exact 1-2-3-4-5-6-5-4-3-2-1 triangle.',
          advanced: 'Measure Monte Carlo π convergence error scaling as O(1/√N).'
        },
        guidedExperiment: {
          goal: 'Verify Monte Carlo π estimation and 2-dice triangular distribution.',
          steps: [
            'Select Monte Carlo π Darts and fire 2,500+ darts watching π converge near 3.14.',
            'Switch to 2-Dice Sum Histogram and fire 1,000+ rolls confirming peak at Sum = 7 (16.7%).',
            'Switch to Coin LLN and compare 20 flips vs 2,000 flips.'
          ],
          observe: 'Relative proportion stabilizes smoothly even though absolute difference |Heads − Tails| can actually wander like √N!'
        },
        challenge: {
          title: 'Monte Carlo π Within 1%',
          description: 'Run Monte Carlo π Dart simulation past N ≥ 1,000 trials achieving |π_est − π| < 0.035.',
          checkHint: 'Throw batches until N ≥ 1000 and watch estimate stabilize near 3.14.',
          targetSummary: 'Estimate π within ±0.035 over N ≥ 1000 darts'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'When rolling two fair 6-sided dice, which sum has the highest probability?', options: ['6', '7', '8', '12'], correctIndex: 1, explanation: 'Six combinations yield 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) → 6/36 = 1/6.', wrongExplanations: ['6 has 5 ways.', '8 has 5 ways.', '12 has only 1 way (1/36).'] },
        { type: 'conceptual', prompt: 'A fair coin lands Heads 8 times in a row. What is the probability the 9th flip lands Tails?', options: ['99%', '50%', '1/512', '8/9'], correctIndex: 1, explanation: 'Independent coin flips carry zero memory of past streaks.', wrongExplanations: ['Coins do not compensate for streaks.', '1/512 was the probability BEFORE flipping 9 times.', 'Still 0.5.'] },
        { type: 'formula', prompt: 'A quarter-circle of radius 1 sits inside a 1×1 unit square. Exact probability a uniform random dart lands inside the quarter-circle is:', options: ['1/4', 'π/4 ≈ 0.7854', 'π/2', '1/π'], correctIndex: 1, explanation: 'Area(quarter circle)/Area(square) = (π·1²/4)/1 = π/4.', wrongExplanations: ['Circle curves out to ~78.5%.', 'Exceeds 1!', 'Check area ratio.'] },
        { type: 'prediction', prompt: 'To cut Monte Carlo estimation standard error in HALF (2× better accuracy), how many times more random samples N must you simulate?', options: ['2×', '4×', '8×', '√2×'], correctIndex: 1, explanation: 'Error scales as 1/√N, so halving error requires √4 = 4× more samples.', wrongExplanations: ['2× cuts error only by √2.', '8× cuts by 2√2.', 'Too small.'] },
        { type: 'scenario', prompt: 'A medical test has 99% accuracy on a rare disease affecting 1 in 1,000 people. Most positive test results are actually false positives because:', options: ['The test is broken', 'Low base rate (999 healthy × 1% false alarms ≈ 10 false vs 1 true positive)', 'Bayes theorem reverses subtraction', '99% equals 1%'], correctIndex: 1, explanation: 'Base-rate neglect! Out of 1000 people: ~1 sick tests positive, ~10 healthy also trigger 1% false positives.', wrongExplanations: ['99% sensitivity/specificity still creates ~10 false alarms in 1000 healthy.', 'Bayes combines prior with likelihood accurately.', 'Arithmetic checks out cleanly.'] }
      ]
    },
    {
      id: 'mat-15', simId: 'mat-15-stats', code: 'MAT-15',
      title: 'Statistics and Distributions',
      topicName: 'Normal Curve, Z-Scores & Central Limit Theorem',
      shortDescription: 'Sculpt mean μ and σ of Normal curves alongside live Central Limit Theorem sampling from skewed/uniform populations.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Normal Curve & CLT Lab', is3D: false, motif: 'bars',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1f4a3a',
      keywords: ['statistics', 'normal distribution', 'gaussian', 'standard deviation', 'z-score', 'central limit theorem'],
      edu: {
        intro: 'Statistics summarizes noisy measurements cleanly, powered by the Gaussian Bell Curve and the astonishing Central Limit Theorem showing sample means turn Normal regardless of source shape.',
        objectives: [
          'Apply the Empirical 68–95–99.7 Rule across ±1σ, ±2σ, and ±3σ intervals.',
          'Standardize values into z-scores z = (x − μ)/σ to compute tail probabilities.',
          'Demonstrate the Central Limit Theorem (sample mean spread shrinks as σ/√n while becoming Normal).'
        ],
        concept: 'Raising standard deviation σ flattens and widens the Gaussian bell while keeping total area strictly 1.00. Even when drawing samples from flat Uniform or skewed Exponential populations, averaging n ≥ 25 draws produces a crisp Gaussian histogram!',
        definitions: [
          { term: 'Standard Deviation (σ)', def: 'Typical spread around mean μ; ~68.27% of data falls inside μ ± 1σ.' },
          { term: 'Z-Score', def: 'Signed number of standard deviations (x − μ)/σ away from mean.' },
          { term: 'Central Limit Theorem', def: 'Distribution of sample means approaches N(μ, σ²/n) as sample size n grows.' }
        ],
        formula: 'f(x) = [1/(σ√(2π))] exp(−½((x−μ)/σ)²)   |   z = (x−μ)/σ   |   SE = σ / √n',
        variables: [
          { symbol: 'Mode', name: 'Lab View', unit: 'Normal / CLT', meaning: 'Z-Score shaded Normal vs CLT Sampling' },
          { symbol: 'μ, σ', name: 'Mean & Spread', unit: 'sliders', meaning: 'Bell position & width' },
          { symbol: 'n', name: 'Sample size', unit: '1–40', meaning: 'CLT group average size' }
        ],
        units: 'σ units, z-score, area [0, 1]',
        workedExample: {
          problem: 'SAT scores follow N(μ = 1060, σ = 200). Find the z-score and approximate percentile of a 1460 score.',
          steps: [
            'z = (1460 − 1060) / 200 = +2.00.',
            'By 68–95–99.7 rule, 95% lies inside ±2σ, leaving 2.5% above +2σ → ~97.7th percentile.'
          ],
          answer: 'z = +2.00 (~97.7th percentile)'
        },
        realWorld: ['Six-Sigma factory defect quality tolerance', 'Election polling margin of error ±2/√n', 'A/B conversion confidence intervals'],
        mistakes: ['Confusing population spread σ with Standard Error of the Mean σ/√n!', 'Using 68–95–99.7 on heavily skewed data (income) without checking normality or averaging samples.'],
        levels: {
          beginner: 'Watch 68%, 95%, and 99.7% shaded bands expand and contract with σ.',
          intermediate: 'Shade arbitrary z-intervals and read exact cumulative Gaussian probability.',
          advanced: 'Switch to CLT mode with skewed/uniform source and raise n from 1 to 30 watching the histogram morph into a tight bell.'
        },
        guidedExperiment: {
          goal: 'Verify 68–95–99.7% empirical rule and Central Limit Theorem bell emergence.',
          steps: [
            'In Normal mode (μ=0, σ=1), shade [−1, +1] (~68.3%) then [−2, +2] (~95.4%).',
            'Switch to CLT Sampling mode with Uniform flat source and sample size n = 1 (flat bars).',
            'Raise sample size n to 16 and draw 500 sample means to watch a crisp tight bell emerge.'
          ],
          observe: 'Standard error shrinks by 1/√16 = 4× while skewed shapes turn symmetric Normal.'
        },
        challenge: {
          title: 'Observe 4× CLT Error Narrowing',
          description: 'In CLT mode drawing from Uniform or Skewed data, set sample size n ≥ 16 and accumulate ≥ 300 sample means.',
          checkHint: 'Select CLT mode, set n = 16+, and click Sample Batch until ≥ 300 means plotted.',
          targetSummary: 'Plot ≥ 300 CLT sample means with n ≥ 16'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Exam scores follow Normal(μ=72, σ=8). Roughly what percent of students score between 56 and 88?', options: ['68%', '95%', '99.7%', '50%'], correctIndex: 1, explanation: '56 to 88 spans 72 ± 2(8) = μ ± 2σ → ~95%.', wrongExplanations: ['68% is ±1σ (64–80).', '99.7% is ±3σ (48–96).', 'Symmetric half is 50%.'] },
        { type: 'conceptual', prompt: 'If you raise Normal standard deviation σ from 1 to 3 while keeping total area = 1, the peak height of the bell curve:', options: ['Triples', 'Drops to 1/3 as tall while spreading 3× wider', 'Stays unchanged', 'Shifts right by 3'], correctIndex: 1, explanation: 'Total probability area stays 1.00, so widening 3× lowers height by 3×.', wrongExplanations: ['Area would exceed 1.', 'Height is 1/(σ√2π).', 'Peak stays centered at μ.'] },
        { type: 'prediction', prompt: 'You draw random batches of n = 25 numbers from a flat Uniform[0, 1] distribution (σ ≈ 0.289) and record each batch’s mean. Those means form:', options: ['Another flat uniform box', 'An approximate Normal bell centered at 0.5 with spread ~0.289/5 ≈ 0.058', 'A U-shape', 'Exact constant 0.5'], correctIndex: 1, explanation: 'Central Limit Theorem yields Normal(μ, σ/√n).', wrongExplanations: ['Only n=1 stays uniform.', 'Averages cluster tightly around center.', 'Small variance remains.'] },
        { type: 'multiple_choice', prompt: 'A measurement has z-score = −1.5. What does this signify?', options: ['Value is impossible', 'Value lies 1.5 standard deviations BELOW the mean', 'Value equals −1.5', 'Probability is negative'], correctIndex: 1, explanation: 'Negative z sits below μ in units of σ.', wrongExplanations: ['±1.5σ is completely normal (~6.7% tail).', 'z depends on μ and σ.', 'Probabilities stay ≥ 0.'] },
        { type: 'scenario', prompt: 'To cut a political poll’s margin of error (±3% to ±1.5%) in half, how many voters must be surveyed?', options: ['2× as many', '4× as many', 'Half as many', '10× as many'], correctIndex: 1, explanation: 'Standard error scales as 1/√n, requiring 4× sample size.', wrongExplanations: ['2× only cuts error by √2.', 'Smaller samples increase error.', 'Overkill.'] }
      ]
    },
    {
      id: 'mat-16', simId: 'mat-16-complex', code: 'MAT-16',
      title: 'Complex Numbers and Argand Plane',
      topicName: 'Polar Magnitude-Phase, Euler Formula & Fractals',
      shortDescription: 'Plot and multiply complex numbers z₁·z₂ on the Argand plane observing angle addition, De Moivre powers, and conjugate symmetry.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Argand Plane & Euler Polar Lab', is3D: false, motif: 'circle',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#ffe066',
      keywords: ['complex numbers', 'argand plane', 'euler formula', 'polar', 'de moivre', 'imaginary', 'phasor'],
      edu: {
        intro: 'Complex numbers z = a + bi bridge algebra and 2D geometry: adding them acts like vectors, while multiplying them rotates angles and scales lengths cleanly via Euler’s formula.',
        objectives: [
          'Convert seamlessly between Cartesian (a + bi) and Polar (r e^{iθ}) coordinates.',
          'Visualize complex multiplication z₁ · z₂ as scaling radii (r₁r₂) and adding angles (θ₁ + θ₂).',
          'Compute integer powers z^n via De Moivre’s Theorem r^n (cos nθ + i sin nθ).'
        ],
        concept: 'Multiplying by i rotates any point 90° counterclockwise (so i² = −1 rotates 180°!). Euler’s identity e^{iθ} = cos θ + i sin θ turns trigonometry and AC circuit waves into effortless complex arithmetic.',
        definitions: [
          { term: 'Modulus (|z|)', def: 'Distance √(a² + b²) from origin in the Argand plane.' },
          { term: 'Argument (θ)', def: 'Angle atan2(b, a) counterclockwise from the positive real axis.' },
          { term: 'Complex Conjugate (z̄)', def: 'Mirror reflection a − bi across the real axis (z·z̄ = |z|²).' }
        ],
        formula: 'z = a + bi = r e^{iθ}   |   z₁ z₂ = r₁ r₂ e^{i(θ₁+θ₂)}   |   e^{iπ} + 1 = 0',
        variables: [
          { symbol: 'z₁ = (a₁, b₁)', name: 'Complex z₁', unit: '-4 to 4', meaning: 'First Argand vector' },
          { symbol: 'z₂ = (a₂, b₂)', name: 'Complex z₂', unit: '-4 to 4', meaning: 'Second multiplier / exponent mode' },
          { symbol: 'Op', name: 'Operation', unit: 'z₁·z₂ / z₁+z₂ / z₁^n', meaning: 'Multiply, Add, or De Moivre Power spiral' }
        ],
        units: 'Real & Imaginary axes, radians/deg',
        workedExample: {
          problem: 'Multiply z₁ = 1 + i and z₂ = √3 + i geometrically and algebraically.',
          steps: [
            'Polar: z₁ has r₁ = √2, θ₁ = 45°; z₂ has r₂ = 2, θ₂ = 30°.',
            'Product: r = 2√2, θ = 45° + 30° = 75°.',
            'Algebra check: (1+i)(√3+i) = (√3−1) + (√3+1)i ≈ 0.732 + 2.732i.'
          ],
          answer: 'r = 2√2 at 75° (0.732 + 2.732i)'
        },
        realWorld: ['AC electrical phasor impedance Z = R + jωL − j/(ωC)', 'Quantum mechanics Schrödinger wavefunction phase interference', 'Signal processing Fast Fourier Transform (FFT)'],
        mistakes: ['Adding rectangular parts like (a₁+b₁i)(a₂+b₂i) = a₁a₂ + b₁b₂i — remember FOIL creates i² = −1 so Real part is (a₁a₂ − b₁b₂)!', 'Thinking imaginary numbers are "fake" — they encode 2D rotations and oscillations directly!'],
        levels: {
          beginner: 'Multiplying by i simply rotates an arrow 90° counterclockwise!',
          intermediate: 'Observe z₁ · z₂ add angles visually while multiplying lengths.',
          advanced: 'Switch Op = Power z₁^n to trace logarithmic spirals (|z|>1 outward, |z|<1 inward, |z|=1 roots of unity).'
        },
        guidedExperiment: {
          goal: 'Verify angle-addition multiplication and roots-of-unity circle spiral.',
          steps: [
            'Set Op = Multiply (z₁·z₂), z₁ = (1, 1) (45°, r=1.41) and z₂ = (0, 1) (= i, 90°).',
            'Observe product jump cleanly 90° counterclockwise to (−1, 1) at 135°!',
            'Switch Op = Power z₁^n with |z₁| = 1 at 45° and watch n=1..8 trace a regular octagon on the unit circle.'
          ],
          observe: 'Unit-modulus powers orbit endlessly around the circle, while |z| < 1 spirals into zero.'
        },
        challenge: {
          title: 'Construct an 8th Root of Unity Orbit',
          description: 'In Power (z₁^n) mode, set z₁ on the unit circle (r = 1.0 ± 0.05) at 45° so z₁⁸ lands back on (+1, 0).',
          checkHint: 'Choose z₁ ≈ (0.71, 0.71) with power n = 8.',
          targetSummary: 'Align z₁ ≈ (0.71, 0.71) in Power mode n = 8'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Multiply (2 + 3i)(4 − i):', options: ['8 − 3i', '11 + 10i', '5 + 10i', '8 + 10i'], correctIndex: 1, explanation: '8 − 2i + 12i − 3i² = 8 + 10i + 3 = 11 + 10i.', wrongExplanations: ['Forgot cross terms and i² = −1.', 'Subtracting 3 instead of adding (+3).', 'Forgot −3i² = +3.'] },
        { type: 'conceptual', prompt: 'Geometrically in the Argand plane, multiplying any complex number z by i rotates z by:', options: ['45°', '90° counterclockwise', '90° clockwise', '180°'], correctIndex: 1, explanation: 'i = e^{iπ/2} adds +90° to the argument without changing modulus (|i|=1).', wrongExplanations: ['45° is (1+i)/√2.', '−i rotates 90° clockwise.', '−1 (i²) rotates 180°.'] },
        { type: 'prediction', prompt: 'If |z| = 0.8 and arg(z) = 30°, what happens to z^n as n grows large?', options: ['Spirals outward to infinity', 'Spirals smoothly inward toward 0', 'Stays on radius 0.8', 'Alternates ±1'], correctIndex: 1, explanation: 'Modulus scales as 0.8^n → 0 while angles increment by +30° each step.', wrongExplanations: ['Outward requires |z| > 1.', 'Radius shrinks by 0.8 each step.', 'Angle advances 30° per power.'] },
        { type: 'multiple_choice', prompt: 'What is the modulus |3 − 4i|?', options: ['1', '5', '7', '25'], correctIndex: 1, explanation: '√(3² + (−4)²) = √(9 + 16) = 5.', wrongExplanations: ['Subtraction fails.', 'Never add |a|+|b| directly.', '25 is |z|² = z·z̄.'] },
        { type: 'scenario', prompt: 'By De Moivre’s Theorem, what is (cos 60° + i sin 60°)³?', options: ['1', '−1', 'i', '−i'], correctIndex: 1, explanation: '3 × 60° = 180° → cos 180° + i sin 180° = −1.', wrongExplanations: ['+1 occurs at power 6 (360°).', 'i is at 90°.', '−i is at 270°.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'math',
    subjectName: 'Mathematics',
    category: 'Mathematics',
    author: `Mathematics · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 48 + i
  }));
});
