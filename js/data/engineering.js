(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.engineering = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'en-01', simId: 'en-01-statics', code: 'EN-01',
      title: 'Engineering Statics',
      topicName: '2D Rigid Body Equilibrium (ΣFx=0, ΣFy=0, ΣM=0)',
      shortDescription: 'Position multiple forces and weights on a beam/pivot solving live support reactions R_A, R_B and verifying moment equilibrium ΣM = 0.',
      academicLevel: 'Engineering', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Static Equilibrium & Moment Balance Lab', is3D: false, motif: 'truss',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#d62b20',
      keywords: ['statics', 'equilibrium', 'torque', 'moment', 'support reaction', 'free body diagram'],
      edu: {
        intro: 'Engineering statics analyzes stationary bridges, cranes, and buildings by enforcing zero net force and zero net turning moment across every rigid member.',
        objectives: [
          'Enforce the three 2D rigid-body equilibrium equations: ΣFx = 0, ΣFy = 0, and ΣM_A = 0.',
          'Compute pin and roller support reactions R_A, R_B under asymmetric point loads and overhangs.',
          'Inspect moment arm signs (counterclockwise + vs clockwise −) about any chosen pivot.'
        ],
        concept: 'Taking moments directly about Support A eliminates unknown R_A from the equation immediately, yielding Support B reaction in one line — and summing vertical forces yields R_A cleanly!',
        definitions: [
          { term: 'Moment (M = F · d)', def: 'Turning tendency equal to force magnitude times perpendicular lever arm.' },
          { term: 'Pin vs Roller Support', def: 'Pin resists both horizontal & vertical forces (R_Ax, R_Ay); Roller resists strictly normal (R_By).' },
          { term: 'Static Determinacy', def: 'Structures whose unknown support reactions equal available equilibrium equations.' }
        ],
        formula: 'Σ F_x = 0   |   Σ F_y = 0   |   Σ M_A = R_B·L − Σ(F_i·x_i) = 0',
        variables: [
          { symbol: 'F₁, F₂', name: 'Applied Loads', unit: 'kN', meaning: 'Downward point loads' },
          { symbol: 'x₁, x₂', name: 'Load Positions', unit: '0–10 m', meaning: 'Slide loads along 10 m span' }
        ],
        units: 'Kilonewtons (kN), kN·m, meters (m)',
        workedExample: {
          problem: 'A 10 m simply supported beam carries F₁ = 40 kN at x = 2.5 m from Left Pin A. Find R_A and R_B.',
          steps: [
            'Σ M_A = 0: R_B(10) − 40(2.5) = 0 → R_B = 100 / 10 = 10.0 kN.',
            'Σ F_y = 0: R_A + 10.0 − 40 = 0 → R_A = 30.0 kN (closer support carries 75%!).'
          ],
          answer: 'R_A = 30.0 kN, R_B = 10.0 kN'
        },
        realWorld: ['Bridge abutment & tower crane counterweight balancing', 'Building floor slab column reaction load paths', 'Vehicle axle weight distribution across bridge decks'],
        mistakes: ['Forgetting that pushing straight through the pivot (d = 0) contributes ZERO moment.', 'Assuming symmetric 50/50 split when a load sits off-center!'],
        levels: {
          beginner: 'Slide heavy weights along the beam watching the left and right scale supports trade weight.',
          intermediate: 'Test placing loads right over Support A (100% on A) vs center (50/50) vs overhanging cantilever.',
          advanced: 'Inspect oblique load horizontal pin thrust R_Ax and moment equilibrium verification ΣM = 0.00.'
        },
        guidedExperiment: {
          goal: 'Verify inverse lever-arm reaction sharing and zero net moment.',
          steps: [
            'Place single load F₁ = 40 kN at x₁ = 2.5 m (quarter span) and verify R_A = 30 kN, R_B = 10 kN.',
            'Slide x₁ to 5.0 m (midspan) confirming equal 20 kN / 20 kN split.',
            'Add second balancing load F₂ to inspect linear superposition of reactions.'
          ],
          observe: 'Supports carry load inversely proportional to distance from the applied weight!'
        },
        challenge: {
          title: 'Load-Share 3:1 Support Calibration',
          description: 'Position loads on the 10 m beam so Left Reaction R_A is strictly 3× larger than Right Reaction R_B (R_A / R_B = 3.0 ± 0.15) with total load ≥ 20 kN.',
          checkHint: 'Set one load at x = 2.5 m (quarter span) with F₂ = 0.',
          targetSummary: 'Configure beam loads achieving R_A / R_B ≈ 3.0'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A 12 m uniform weightless plank rests on supports at x=0 (A) and x=12 m (B). A 60 kN load sits at x = 4 m. Reaction R_B equals:', options: ['40 kN', '20 kN', '30 kN', '60 kN'], correctIndex: 1, explanation: 'ΣM_A = 0 → R_B(12) = 60(4) → R_B = 240/12 = 20 kN (and R_A = 40 kN).', wrongExplanations: ['40 kN is R_A (the closer support).', '30 kN would be midspan.', '60 kN is total load.'] },
        { type: 'conceptual', prompt: 'When writing ΣM = 0 to solve an unknown reaction on a statically determinate beam, why do engineers usually sum moments right AT support pin A?', options: ['Moments vanish everywhere', 'Forces passing directly through pivot A have lever arm d = 0, eliminating unknown R_Ax and R_Ay immediately!', 'Support B disappears', 'Gravity doubles'], correctIndex: 1, explanation: 'Picking a pivot through unknown forces decouples equations cleanly into single-variable algebra.', wrongExplanations: ['Only moments of forces AT A vanish.', 'B stays at lever arm L.', 'Unchanged.'] },
        { type: 'multiple_choice', prompt: 'How many independent scalar equilibrium equations govern a general 2D coplanar rigid body?', options: ['2', '3 (ΣFx=0, ΣFy=0, ΣM=0)', '4', '6'], correctIndex: 1, explanation: 'Two translational force axes plus one in-plane rotation moment axis (3D has 6!).', wrongExplanations: ['Needs rotation equation too.', '4 creates indeterminacy unless extra constraints exist.', '6 is 3D space.'] },
        { type: 'prediction', prompt: 'A 100 kg uniform beam itself (mass distributed evenly) rests on two end supports. How does self-weight enter static equations?', options: ['Ignored always', 'Acts equivalently as a single concentrated downward force W = mg right at the beam’s geometric center of mass', 'Acts only at left pin', 'Doubles reactions'], correctIndex: 1, explanation: 'Uniform distributed gravity sums cleanly at centroid L/2 for external reaction calculation.', wrongExplanations: ['Real beams carry self-weight.', 'Acts symmetrically at center.', 'Splits half per support.'] },
        { type: 'scenario', prompt: 'A tower crane lifts 5 tons at 30 m radius on its front jib while carrying a 15-ton concrete counterweight at 10 m behind the mast. Net moment about the mast is:', options: ['Balanced (0 ton·m)!', '150 ton·m forward', '50 ton·m backward', '450 ton·m'], correctIndex: 0, explanation: '5 × 30 = 150 ton·m forward matches 15 × 10 = 150 ton·m backward → zero net overturning torque!', wrongExplanations: ['Counterweight cancels jib moment cleanly.', 'Moments balance identically.', 'Miscalculated.'] }
      ]
    },
    {
      id: 'en-02', simId: 'en-02-truss', code: 'EN-02',
      title: 'Truss Analysis',
      topicName: 'Method of Joints, Tension & Compression Members',
      shortDescription: 'Apply movable loads to Warren & Pratt bridge trusses solved live by Method of Joints showing color-coded Tension (blue) and Compression (red) forces in kN.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Method-of-Joints Bridge Truss Lab', is3D: false, motif: 'truss',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['truss', 'method of joints', 'tension', 'compression', 'bridge', 'zero force member'],
      edu: {
        intro: 'Trusses build remarkably light, rigid bridges and roof spans out of pinned triangles so every straight bar carries strictly pure axial Tension or Compression — zero bending!',
        objectives: [
          'Distinguish Tension (pulling bar apart, blue +) from Compression (pushing/buckling bar, red −) across top chords, bottom chords, and diagonals.',
          'Solve internal axial member forces via Method of Joints (ΣFx=0, ΣFy=0 at each pin).',
          'Spot Zero-Force Members and understand why top chords compress while bottom chords stretch under gravity loads.'
        ],
        concept: 'Under downward deck loads on a simply supported bridge truss, the top chord squeezes tightly in Compression (prone to buckling!) while the bottom chord pulls tight in Tension, and diagonals shear loads cleanly to the abutments.',
        definitions: [
          { term: 'Two-Force Member', def: 'Pinned straight bar loaded only at its ends carrying purely axial tension or compression.' },
          { term: 'Tension (+)', def: 'Outward pulling axial force stretching the member.' },
          { term: 'Compression (−)', def: 'Inward pushing axial force squeezing the member (must guard against Euler buckling!).' }
        ],
        formula: 'At every Joint j: Σ F_x = 0, Σ F_y = 0   |   Determinate 2D Truss: m + r = 2j',
        variables: [
          { symbol: 'Load P', name: 'Deck Load', unit: '10–100 kN', meaning: 'Vertical load magnitude' },
          { symbol: 'Node', name: 'Load Position', unit: 'Bottom Joint 1/2/3', meaning: 'Move truck load across bridge span' }
        ],
        units: 'Axial kN (+ Tension, − Compression)',
        workedExample: {
          problem: 'At a symmetric 60° equilateral triangular truss peak carrying 100 kN downward at the top peak (wait: 50 kN reaction at pin A), find force in the 60° diagonal leg at pin A.',
          steps: [
            'Reaction at Pin A: R_Ay = +50 kN upward.',
            'Vertical equilibrium at Pin A: R_Ay + F_diag sin(60°) = 0 → F_diag = −50 / 0.866 = −57.7 kN (Compression!).',
            'Horizontal bottom chord: F_bot + F_diag cos(60°) = 0 → F_bot = +28.9 kN (Tension!).'
          ],
          answer: 'Diagonal = −57.7 kN (Compression), Bottom = +28.9 kN (Tension)'
        },
        realWorld: ['Steel railroad Warren & Pratt truss bridges (Forth / Eiffel-era lattice engineering)', 'Roof timber trusses, stadium space-frames & transmission towers', 'Bicycle diamond frame triangles'],
        mistakes: ['Assuming bottom bridge chord compresses — gravity bends the truss downward like a smile, stretching the BOTTOM chord in Tension and squeezing the TOP chord in Compression!', 'Forgetting non-loaded T-junction bars: if two collinear bars meet one perpendicular unloaded bar at a joint, that third bar is a Zero-Force Member!'],
        levels: {
          beginner: 'Watch top bars glow red (squeezed) and bottom bars glow blue (stretched) as you roll a truck load across the bridge!',
          intermediate: 'Move the deck load from Left Joint to Center to Right watching diagonal shear forces flip tension↔compression!',
          advanced: 'Verify exact determinacy relation m + 3 = 2j and inspect Zero-Force Members.'
        },
        guidedExperiment: {
          goal: 'Observe shear diagonal inversion as a moving load crosses a Warren truss.',
          steps: [
            'Place Load P = 60 kN at Center Bottom Joint observing symmetric top compression and bottom tension.',
            'Shift Load onto Left Bottom Joint and watch left-abutment diagonal jump in force while mid-right diagonals lighten or flip sign!',
            'Inspect unloaded bottom joints spotting Zero-Force vs active diagonals.'
          ],
          observe: 'Top chords always carry high compression while bottom chords carry tension; middle diagonals swap sign as loads cross center.'
        },
        challenge: {
          title: 'Locate Peak Member Stress Under Moving Load',
          description: 'Identify maximum axial bar force |F_max| ≥ 60 kN by positioning load P ≥ 60 kN on the Warren bridge span.',
          checkHint: 'Apply P ≥ 60 kN at Center Joint to drive high chord & diagonal forces.',
          targetSummary: 'Simulate bridge load producing max member force |F| ≥ 60 kN'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'On a standard simply supported bridge truss carrying heavy downward traffic on the bottom deck, which chord experiences COMPRESSION?', options: ['Bottom chord', 'Top chord (squeezed inward)', 'Neither', 'Only vertical hangers'], correctIndex: 1, explanation: 'Downward sag squeezes top members together while stretching bottom chord members in tension.', wrongExplanations: ['Bottom stretches in tension.', 'Both chords carry huge opposing axial couples.', 'Chords resist primary bending moment.'] },
        { type: 'formula', prompt: 'What is the classical static determinacy equation linking members m, support reactions r (=3), and joints j in a 2D pinned truss?', options: ['m + r = j', 'm + r = 2 j', 'm = 3 j', 'm + j = 2 r'], correctIndex: 1, explanation: 'Each joint supplies 2 equilibrium equations (ΣFx=0, ΣFy=0), so 2j equations solve m bar forces + r reactions.', wrongExplanations: ['Each 2D pin gives TWO equations.', '3j holds in 3D space trusses!', 'Equation balance inverted.'] },
        { type: 'prediction', prompt: 'At an unloaded joint, two bars meet along a straight 180° line and a third unloaded bar joins at 75°. What is the force in that third bar?', options: ['Equal to the straight bars', 'Zero (a Zero-Force Member!)', 'Infinite', 'Half of total weight'], correctIndex: 1, explanation: 'ΣF_perp = F₃ sin(75°) = 0 forces F₃ = 0 identically!', wrongExplanations: ['Cannot balance nonzero perpendicular component without external load.', 'Strictly 0.', 'Must vanish.'] },
        { type: 'multiple_choice', prompt: 'Why are trusses built strictly from TRIANGLES rather than rectangles?', options: ['Triangles look modern', 'A pinned triangle is the only polygon that is inherently rigid against deformation without moment joints', 'Rectangles are heavier', 'Triangles need more bolts'], correctIndex: 1, explanation: 'By SSS congruence, fixed bar lengths lock angles uniquely; pinned squares collapse into parallelograms!', wrongExplanations: ['Structural geometry kinematics.', '4-bar linkage collapses unless triangulated.', 'Triangulation reduces joint bending.'] },
        { type: 'scenario', prompt: 'Why do truss bridge engineers reinforce TOP compression chords with thicker box cross-sections than thin Tension bottom rods?', options: ['Paint sticks better', 'Slender compressed bars risk sudden catastrophic Euler Buckling long before material tensile yield!', 'Tension breaks more easily in steel', 'Top bars get rained on'], correctIndex: 1, explanation: 'Buckling instability (P_cr = π²EI/L²) governs compression members while thin cables/rods handle huge tension.', wrongExplanations: ['Buckling stability dictates thicker radius of gyration I.', 'Steel is equally strong in tension and compression yield, only buckling limits compression.', 'Pure mechanics.'] }
      ]
    },
    {
      id: 'en-03', simId: 'en-03-beam', code: 'EN-03',
      title: 'Beam Loading and Bending Moments',
      topicName: 'Shear Force (V) & Bending Moment (M) Diagrams',
      shortDescription: 'Apply point and uniform distributed loads on Simply Supported or Cantilever beams plotting exact live Shear V(x) and Bending Moment M(x) diagrams.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Shear V(x) & Moment M(x) Diagram Lab', is3D: false, motif: 'calculus',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['bending moment', 'shear force', 'sfd', 'bmd', 'cantilever', 'beam', 'deflection'],
      edu: {
        intro: 'Structural beam design plots Shear Force V(x) and Bending Moment M(x) along the beam span so engineers locate exact peak internal stress where steel I-beams or rebar must be thickest.',
        objectives: [
          'Verify calculus coupling: dV/dx = −w(x) and dM/dx = V(x) (peak Moment ALWAYS sits where Shear crosses zero!).',
          'Contrast Simply Supported center bending (M_max = P L / 4 or w L² / 8) against Cantilever wall root bending (M_max = −P L).',
          'Inspect beam deflection curvature governed by M(x) / (EI).'
        ],
        concept: 'A vertical point load jumps the Shear diagram instantly by −P while creating a sharp kink in Bending Moment; a uniform distributed load w tilts Shear linearly and bends Moment smoothly into a parabola peaking right where V(x) = 0!',
        definitions: [
          { term: 'Shear Force V(x)', def: 'Internal vertical slicing force equal to integral of distributed loads.' },
          { term: 'Bending Moment M(x)', def: 'Internal twisting couple equal to area under Shear curve; causes tensile/compressive fiber stress σ = My/I.' },
          { term: 'Point of Peak Moment', def: 'Cross-section where V(x) crosses 0 (where dM/dx = 0!).' }
        ],
        formula: 'dV/dx = −w(x)   |   dM/dx = V(x)   |   Center Point Load: M_max = PL/4   |   UDL: M_max = wL²/8',
        variables: [
          { symbol: 'Beam', name: 'Support Type', unit: 'Simply Supported / Cantilever', meaning: 'Compare bridge span vs diving board' },
          { symbol: 'P', name: 'Point Load', unit: '0–80 kN', meaning: 'Concentrated load magnitude' },
          { symbol: 'a', name: 'Load Position', unit: '1–9 m', meaning: 'Position along 10 m beam' },
          { symbol: 'w', name: 'Uniform Load UDL', unit: '0–15 kN/m', meaning: 'Uniform deck weight' }
        ],
        units: 'kN (Shear V), kN·m (Moment M)',
        workedExample: {
          problem: 'A 10 m simply supported beam carries ONLY a uniform distributed load w = 8 kN/m. Find support reactions, V_max, and M_max.',
          steps: [
            'Total load = 8 × 10 = 80 kN → symmetric reactions R_A = R_B = 40 kN.',
            'Shear drops linearly from +40 kN at left to −40 kN at right, crossing V = 0 right at x = 5 m!',
            'M_max = w L² / 8 = 8 × 100 / 8 = 100 kN·m at midspan (equal to triangle area ½ × 5 × 40 = 100!).'
          ],
          answer: 'V_max = 40 kN; M_max = 100 kN·m at x = 5 m'
        },
        realWorld: ['Skyscraper floor I-beams and steel bridge girders', 'Reinforced concrete rebar placement (bottom under midspan tension, top over cantilever wall!)', 'Aircraft wing spar bending under aerodynamic lift'],
        mistakes: ['Putting steel rebar on the bottom of a Cantilever balcony — cantilevers curve downward (sad face!), putting tension on the TOP surface right at the wall!', 'Thinking maximum moment occurs at supports on a simply supported beam — supports sit at M = 0 while peak M occurs inside where V(x) crosses zero!'],
        levels: {
          beginner: 'Watch the beam bend gently while Shear (top graph) and Bending Moment (bottom graph) update live.',
          intermediate: 'Verify Bending Moment peaks precisely below the zero-crossing of the Shear Force diagram.',
          advanced: 'Compare Cantilever negative root moment (−PL − wL²/2) against Simply Supported positive center moment.'
        },
        guidedExperiment: {
          goal: 'Verify V(x)=0 ↔ M_max alignment and compare Simply Supported vs Cantilever.',
          steps: [
            'In Simply Supported mode, apply P = 40 kN at x = 5 m (w = 0) and verify triangular BMD peaking at PL/4 = 100 kN·m.',
            'Switch P = 0 and set UDL w = 8 kN/m: observe linear sloped SFD and parabolic BMD peaking at wL²/8 = 100 kN·m.',
            'Switch to Cantilever mode and note peak negative hogging moment sits strictly at the fixed left wall (x = 0)!'
          ],
          observe: 'Bending moment diagram area equals the exact integral of the shear diagram!'
        },
        challenge: {
          title: 'Locate Zero-Shear Peak Moment ≥ 120 kN·m',
          description: 'Configure loads on the 10 m Simply Supported beam producing peak Bending Moment M_max ≥ 120 kN·m while keeping point load P ≤ 40 kN.',
          checkHint: 'Combine P = 40 kN near midspan (100 kN·m) with UDL w ≥ 4 kN/m (+50 kN·m) = 150 kN·m!',
          targetSummary: 'Reach M_max ≥ 120 kN·m on Simply Supported beam (P ≤ 40 kN)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An 8 m simply supported beam carries uniform load w = 6 kN/m across its full span. Maximum Bending Moment M_max is:', options: ['48 kN·m', '96 kN·m', '24 kN·m', '384 kN·m'], correctIndex: 0, explanation: 'M_max = w L² / 8 = 6 × 64 / 8 = 48 kN·m.', wrongExplanations: ['96 divides by 4 instead of 8.', '24 is V_max = wL/2 = 24 kN.', 'Forgot /8.'] },
        { type: 'conceptual', prompt: 'What is ALWAYS true on the Bending Moment diagram M(x) right at the x-location where Shear Force V(x) crosses zero?', options: ['M(x) is zero', 'M(x) has zero slope (dM/dx = V = 0), marking a local maximum or minimum peak!', 'Beam breaks', 'Shear jumps'], correctIndex: 1, explanation: 'Fundamental calculus relation dM/dx = V(x) puts critical peaks strictly at V = 0.', wrongExplanations: ['M(x) peaks where V=0, rarely vanishes there!', 'Valid elastic state.', 'Jumps happen at point loads.'] },
        { type: 'prediction', prompt: 'A diver stands at the tip (x = 4 m) of a fixed Cantilever diving board weighing negligible mass. Where is Bending Moment greatest in magnitude?', options: ['At the tip (x = 4 m)', 'Midway (x = 2 m)', 'Right at the fixed wall clamp (x = 0 m)', 'Zero everywhere'], correctIndex: 2, explanation: 'M_max = −P·L at the clamped root; tip has M = 0.', wrongExplanations: ['Free tip always has M = 0.', 'Half of wall moment.', 'Cantilever bends heavily at base.'] },
        { type: 'multiple_choice', prompt: 'Why must concrete balcony slabs projecting outward as cantilevers place primary steel rebar near the TOP surface instead of bottom?', options: ['Rain rusts bottom bars', 'Hogging downward deflection puts the TOP fibers in TENSION (and concrete is weak in tension!)', 'Rebar floats up', 'Bottom is zero stress'], correctIndex: 1, explanation: 'Concrete resists compression well but cracks under tension, so steel sits on the tensile side (top of cantilevers!).', wrongExplanations: ['Pure tensile stress mechanics.', 'Manually positioned in formwork.', 'Bottom fibers compress heavily.'] },
        { type: 'scenario', prompt: 'Why are steel bridge beams shaped like an "I" rather than a solid square bar of equal weight?', options: ['Easier to paint', 'Packing flange metal far from the neutral axis maximizes Second Moment of Area I, cutting bending stress σ = M y / I drastically', 'Cheaper bolts', 'Better wind drag'], correctIndex: 1, explanation: 'Outer top & bottom fibers carry almost all bending stress while center neutral axis carries zero bending stress!', wrongExplanations: ['Optimal structural stiffness-to-weight geometry.', 'Independent of bolts.', 'Structural efficiency.'] }
      ]
    },
    {
      id: 'en-04', simId: 'en-04-stress', code: 'EN-04',
      title: 'Stress-Strain Curves',
      topicName: 'Young’s Modulus, Yield Strength, Ductility & Fracture',
      shortDescription: 'Stretch Steel, Aluminum, Copper, Cast Iron, and Polymer tensile specimens watching live necking, Hooke’s elastic slope E, yield, and fracture.',
      academicLevel: 'Engineering', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Universal Tensile Tester Lab', is3D: false, motif: 'calculus',
      cover: '#b9b7b2', spine: '#8f8d88', endpaper: '#f0491f',
      keywords: ['stress strain', 'youngs modulus', 'hooke law', 'yield strength', 'ductile', 'brittle', 'necking'],
      edu: {
        intro: 'Pulling a standardized dog-bone bar inside a tensile machine generates the material’s Stress-Strain fingerprint — revealing stiffness (E), permanent Yield threshold, Ultimate strength, and ductile vs brittle fracture.',
        objectives: [
          'Distinguish Engineering Stress σ = F/A₀ and Strain ε = ΔL/L₀ from raw force and length.',
          'Extract Young’s Modulus E = σ / ε from the initial linear elastic slope.',
          'Contrast Ductile necking (Mild Steel, Copper) against Brittle sudden snap (Cast Iron / Ceramic) and Toughness area under the curve.'
        ],
        concept: 'Below the Yield Strength σ_y, stretched atomic bonds spring cleanly back to original length upon unloading (Elastic). Beyond Yield, crystal planes slip permanently (Plastic strain-hardening) until Ultimate Tensile Strength necking snaps the bar.',
        definitions: [
          { term: 'Young’s Modulus (E)', def: 'Elastic stiffness slope σ / ε in Gigapascals (GPa): Steel ~200, Al ~70.' },
          { term: 'Yield Strength (σ_y)', def: 'Stress threshold where permanent plastic deformation begins.' },
          { term: 'Toughness', def: 'Total energy per unit volume ∫ σ dε absorbed all the way to fracture.' }
        ],
        formula: 'σ = F / A₀   |   ε = ΔL / L₀   |   Hooke: σ = E ε  (for ε ≤ ε_y)',
        variables: [
          { symbol: 'Material', name: 'Specimen', unit: '4 materials', meaning: 'Mild Steel, Aluminum 6061, Cast Iron (Brittle), Nylon Polymer' },
          { symbol: 'Strain ε', name: 'Pull Test', unit: '0–25%', meaning: 'Run automated tensile pull or scrub strain manually' }
        ],
        units: 'MPa / GPa (Stress), mm/mm or % (Strain)',
        workedExample: {
          problem: 'A 2.0 m Steel rod (E = 200 GPa, cross-section A = 100 mm² = 10⁻⁴ m²) carries 40 kN tension. Find stress σ and elongation ΔL.',
          steps: [
            'σ = 40,000 / 10⁻⁴ = 400 MPa (if σ_y = 250 MPa mild steel, this exceeds yield — let’s use 20 kN → σ = 200 MPa elastic!).',
            'With σ = 200 MPa: ε = σ / E = 200×10⁶ / 200×10⁹ = 0.001 (0.1%).',
            'ΔL = ε · L₀ = 0.001 × 2.0 m = 2.0 mm elastic stretch.'
          ],
          answer: 'At 20 kN: σ = 200 MPa, ΔL = 2.0 mm'
        },
        realWorld: ['Aerospace Aluminum-Titanium yield safety factors (usually 1.5–2.0)', 'Bridge seismic ductile steel absorbing earthquake energy without brittle collapse', 'Carbon-fiber composite high stiffness at low density'],
        mistakes: ['Confusing STIFFNESS (high E slope, e.g. stiff glass) with TOUGHNESS (huge total area under curve before breaking, e.g. ductile steel)!', 'Designing parts up to Ultimate Tensile Strength UTS instead of Yield Strength — parts permanently bend and ruin tolerances at Yield long before UTS!'],
        levels: {
          beginner: 'Watch the metal bar stretch, thin out at the waist (necking), and snap while plotting its signature curve!',
          intermediate: 'Compare steep short Brittle Cast Iron against wide energy-absorbing Ductile Mild Steel.',
          advanced: 'Inspect Elastic Unloading rebound parallel to slope E vs permanent plastic offset.'
        },
        guidedExperiment: {
          goal: 'Compare ductile steel toughness vs brittle cast iron fracture.',
          steps: [
            'Test Mild Steel watching linear Elastic climb (E=200 GPa), Yield plateau (~250 MPa), Strain Hardening to UTS (~420 MPa), Necking, and Fracture (~22% strain).',
            'Switch to Cast Iron (Brittle) and notice equal/high strength yet sudden catastrophic snap under 2% strain with tiny toughness area!',
            'Switch to Aluminum 6061 noticing ~1/3 slope stiffness (70 GPa) vs Steel.'
          ],
          observe: 'Ductility gives visible stretching warning before failure and absorbs vastly more impact energy.'
        },
        challenge: {
          title: 'Compare Elastic Slope vs Fracture Toughness',
          description: 'Run full tensile tests through fracture on Mild Steel (observing >15% ductile elongation) AND Cast Iron (<3% brittle snap).',
          checkHint: 'Pull Mild Steel to fracture, note strain %, then switch to Cast Iron and pull to fracture.',
          targetSummary: 'Complete both Steel (>15%) and Cast Iron (<3%) pull tests'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A rod stretches ΔL = 1.5 mm from L₀ = 1.5 m under σ = 210 MPa elastic tension. What is Young’s Modulus E?', options: ['70 GPa', '140 GPa', '210 GPa', '420 GPa'], correctIndex: 2, explanation: 'ε = 0.0015 / 1.5 = 0.001 → E = 210 MPa / 0.001 = 210,000 MPa = 210 GPa.', wrongExplanations: ['Check strain ratio 1.5 mm / 1500 mm = 0.001.', 'Division error.', 'Doubled wrongly.'] },
        { type: 'conceptual', prompt: 'On a Stress-Strain curve, what physical property equals the TOTAL area underneath the curve from zero to fracture?', options: ['Stiffness (E)', 'Yield Strength', 'Modulus of Toughness (energy absorbed before fracture)', 'Poisson ratio'], correctIndex: 2, explanation: '∫ (F/A)(dx/L) = Work / Volume = energy per cubic meter absorbed up to rupture.', wrongExplanations: ['Stiffness is just initial linear slope.', 'Yield is threshold stress height.', 'Poisson is transverse contraction ratio.'] },
        { type: 'prediction', prompt: 'Why do structural engineers design buildings using Yield Strength rather than Ultimate Tensile Strength (UTS)?', options: ['UTS is hard to measure', 'Exceeding Yield causes permanent plastic warping and structural collapse risk long before UTS rupture', 'UTS is always lower than Yield', 'Steel weakens in compression'], correctIndex: 1, explanation: 'Safe reusable structures must remain inside the linear recoverable elastic zone.', wrongExplanations: ['UTS is easy to measure.', 'UTS is always ≥ Yield.', 'Steel handles compression well until buckling.'] },
        { type: 'multiple_choice', prompt: 'What geometric phenomenon explains why Engineering Stress drops slightly between Ultimate Tensile Strength (UTS) and Fracture in ductile metals?', options: ['Metal gains mass', 'Localized "Necking" shrinks true cross-section A rapidly while engineering σ still divides by original A₀', 'Temperature drops to 0 K', 'Machine slows down'], correctIndex: 1, explanation: 'True stress F/A_actual actually keeps rising until snap, while F/A₀ drops as neck area shrinks!', wrongExplanations: ['Mass conserved.', 'Plastic work heats the neck!', 'Geometric cross-section reduction.'] },
        { type: 'scenario', prompt: 'Compare Glass (high strength, tiny strain at break) vs Mild Steel (moderate yield, 22% strain). Why is Glass unsuitable for car bumpers?', options: ['Too stretchy', 'Brittle fracture absorbs almost zero impact energy (low toughness) and shatters without warning', 'Young’s modulus is zero', 'Melts in sun'], correctIndex: 1, explanation: 'Toughness needs both strength AND ductility.', wrongExplanations: ['Glass barely stretches (<0.2%).', 'Glass E ≈ 70 GPa (stiff!).', 'High melting point.'] }
      ]
    },
    {
      id: 'en-05', simId: 'en-05-torsion', code: 'EN-05',
      title: 'Torsion in Circular Shafts',
      topicName: 'Shear Stress τ = Tr/J & Twist Angle φ = TL/(GJ)',
      shortDescription: 'Twist solid vs hollow circular driveshafts under torque T observing radial shear stress gradient, angle of twist φ, and weight efficiency.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D/2D Shaft Torsion & Twist Lab', is3D: true, motif: 'circle',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['torsion', 'shear stress', 'polar moment', 'twist angle', 'hollow shaft', 'driveshaft'],
      edu: {
        intro: 'Transmitting engine power along rotating driveshafts twists circular cross-sections linearly, concentrating maximum shear stress at the outer skin while leaving the center core idle.',
        objectives: [
          'Calculate Polar Moment of Inertia J = π(R_o⁴ − R_i⁴)/2 for solid and hollow shafts.',
          'Evaluate max outer shear stress τ_max = T·R_o / J and angle of twist φ = T·L / (G·J).',
          'Prove why hollow tubular driveshafts beat solid bars in stiffness-to-weight ratio.'
        ],
        concept: 'Shear strain rises linearly from 0 at the shaft centerline to peak at radius R_o. Removing the idle inner 50% core cuts shaft weight by 25% while sacrificing only 6.25% (0.5⁴!) of torsional stiffness!',
        definitions: [
          { term: 'Polar Moment of Inertia (J)', def: 'Geometric torsion resistance (π/32)D⁴ solid or (π/32)(D_o⁴ − D_i⁴) hollow.' },
          { term: 'Shear Modulus (G)', def: 'Material shear stiffness (~79 GPa for steel, ~26 GPa for aluminum).' },
          { term: 'Angle of Twist (φ)', def: 'Total angular rotation T·L / (G·J) in radians between shaft ends.' }
        ],
        formula: 'J = (π/2)(R_o⁴ − R_i⁴)   |   τ_max = T R_o / J   |   φ = (T L) / (G J)',
        variables: [
          { symbol: 'T', name: 'Applied Torque', unit: '100–2000 N·m', meaning: 'Twisting couple' },
          { symbol: 'D_o', name: 'Outer Diameter', unit: '30–80 mm', meaning: 'Shaft outer diameter' },
          { symbol: 'Hollow %', name: 'Inner Bore Ratio', unit: '0–0.8 D_o', meaning: '0 = solid rod; >0 = hollow tube!' }
        ],
        units: 'MPa (τ_max), Degrees (Twist φ), kg/m (Mass/length)',
        workedExample: {
          problem: 'Compare Polar Moment J and weight if you bore out a 50%-diameter hole inside a solid shaft of radius R.',
          steps: [
            'Solid J_solid = (π/2) R⁴; Mass ∝ R².',
            'Hollow (R_i = 0.5 R): J_hollow = (π/2)(R⁴ − (0.5R)⁴) = 0.9375 J_solid (retains 93.75% stiffness!).',
            'Cross-section area: R² − 0.25 R² = 0.75 R² (25% lighter!).'
          ],
          answer: 'Hollow 50% bore cuts weight 25% while keeping 93.75% strength!'
        },
        realWorld: ['Automobile rear-wheel-drive hollow steel/carbon driveshafts', 'Aircraft turbofan titanium turbine shafts', 'Torque wrenches & industrial drill bits'],
        mistakes: ['Using Bending Moment of Inertia I = πR⁴/4 instead of Polar Moment J = πR⁴/2 (off by factor of 2!).', 'Forgetting φ = TL/(GJ) outputs RADIANS — must multiply by 180/π for degrees!'],
        levels: {
          beginner: 'Watch grid lines painted on a 3D spinning shaft twist into helices and compare hollow vs solid weight!',
          intermediate: 'Bore out a 50% inner hole watching Mass drop 25% while Angle of Twist barely nudges 6%!',
          advanced: 'Inspect radial shear distribution τ(r) = T·r / J peaking at outer fiber r = R_o.'
        },
        guidedExperiment: {
          goal: 'Verify 4th-power hollow shaft weight efficiency.',
          steps: [
            'Set Torque = 800 N·m, D_o = 50 mm, Hollow Bore = 0% (Solid) and record τ_max, Twist φ, and Mass.',
            'Raise Hollow Bore ratio to 0.60 (60% hole) removing 36% of the metal mass!',
            'Verify τ_max and Twist φ rise only ~15% (1/(1 − 0.6⁴)) despite losing 36% weight!'
          ],
          observe: 'Because J scales with D⁴, outer material dominates torsional strength completely.'
        },
        challenge: {
          title: 'Lightweight High-Stiffness Hollow Shaft',
          description: 'Design a hollow shaft (Bore ≥ 50% of D_o) carrying T = 1000 N·m while keeping max shear stress τ_max ≤ 45 MPa and Twist ≤ 2.0°.',
          checkHint: 'Increase Outer Diameter D_o slightly (e.g. 60–65 mm) with Hollow Bore = 0.50–0.60.',
          targetSummary: 'Carry 1000 N·m at τ ≤ 45 MPa, φ ≤ 2° with Bore ≥ 50%'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'If you DOUBLE the outer diameter D of a solid circular steel shaft, its torsional stiffness (Polar Moment J) increases by:', options: ['2×', '4×', '8×', '16×'], correctIndex: 3, explanation: 'J = (π/32) D⁴ → 2⁴ = 16× stiffer!', wrongExplanations: ['Diameter scales to the 4th power.', '4× is area.', '8× is D³ (stress denominator J/r).'] },
        { type: 'conceptual', prompt: 'Why are high-performance racecar driveshafts almost always built as HOLLOW tubes instead of solid metal bars?', options: ['Cheaper to melt', 'Center core experiences nearly zero shear stress (τ = Tr/J), so removing inner metal slashes weight & inertia while preserving ~90%+ stiffness', 'Air cools inside', 'Solid bars cannot spin'], correctIndex: 1, explanation: 'Mass concentrates near outer radius maximizing J per kilogram.', wrongExplanations: ['Pure structural J/mass efficiency.', 'Secondary.', 'Both spin identically.'] },
        { type: 'prediction', prompt: 'Where in a twisted circular driveshaft is shear stress τ = 0?', options: ['Along the outer skin (r = R)', 'Strictly along the central axis (r = 0)', 'Mid-radius', 'Uniform everywhere'], correctIndex: 1, explanation: 'τ(r) = T·r / J vanishes linearly at r = 0.', wrongExplanations: ['Outer skin suffers MAXIMUM stress.', 'Linear gradient reaches 0 only at center.', 'Varies linearly from 0 to τ_max.'] },
        { type: 'multiple_choice', prompt: 'For a hollow circular shaft of outer radius R_o and inner hole radius R_i, Polar Moment of Inertia J equals:', options: ['(π/2)(R_o − R_i)⁴', '(π/2)(R_o⁴ − R_i⁴)', '(π/4)(R_o⁴ − R_i⁴)', 'π(R_o² − R_i²)'], correctIndex: 1, explanation: 'Superposition subtracts solid inner disk J_i from solid outer J_o: (π/2)R_o⁴ − (π/2)R_i⁴.', wrongExplanations: ['Never subtract radii before raising to 4th power!', 'π/4 is bending I_x.', 'That is cross-sectional area A.'] },
        { type: 'scenario', prompt: 'Why does twisting a piece of chalk break cleanly at a 45° spiral helix rather than flat across 90°?', options: ['Chalk is glued diagonally', 'Pure torsion creates maximum principal TENSILE stress at 45°, and brittle chalk snaps along tensile planes', 'Friction melts it', 'Gravity tilts it'], correctIndex: 1, explanation: 'Mohr’s circle maps pure shear τ onto ±45° principal tension/compression — classic signature of brittle torsion failure!', wrongExplanations: ['Universal stress tensor physics.', 'Not thermal.', 'Independent of gravity.'] }
      ]
    },
    {
      id: 'en-06', simId: 'en-06-fluid-pressure', code: 'EN-06',
      title: 'Fluid Pressure and Continuity',
      topicName: 'Hydrostatic Depth, Pascal Hydraulics & Mass Continuity',
      shortDescription: 'Inspect Pascal hydraulic piston force multiplication F₂ = F₁(A₂/A₁) alongside hydrostatic dam pressure wedges and nozzle continuity.',
      academicLevel: 'Engineering', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Hydraulic Press & Hydrostatics Lab', is3D: false, motif: 'flask',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['pascal law', 'hydraulic press', 'hydrostatic pressure', 'dam', 'continuity', 'force multiplication'],
      edu: {
        intro: 'Static fluids transmit applied pressure equally in every direction (Pascal’s Principle), enabling tiny hydraulic pumps to hoist multi-ton excavators while hydrostatic depth P = ρgh designs water dams.',
        objectives: [
          'Calculate force multiplication F₂ = F₁(D₂/D₁)² and work-conserving stroke tradeoff d₂ = d₁(A₁/A₂).',
          'Compute hydrostatic gauge pressure P = ρ g h and triangular dam wall load F = ½ ρ g H² W.',
          'Apply steady continuity mass conservation ρ₁ A₁ v₁ = ρ₂ A₂ v₂.'
        ],
        concept: 'Pascal’s hydraulic lift multiplies force by the area ratio (D₂/D₁)², yet never creates free energy: lifting a 10× heavier car requires pushing the small input piston 10× farther down so Work W = F₁d₁ = F₂d₂ stays strictly conserved!',
        definitions: [
          { term: 'Pascal’s Principle', def: 'External pressure ΔP added to an enclosed incompressible fluid transmits undiminished throughout.' },
          { term: 'Mechanical Advantage', def: 'Force gain A_out / A_in = (D_out / D_in)².' },
          { term: 'Hydrostatic Pressure', def: 'Weight column pressure P = P_atm + ρ g h scaling linearly with vertical depth h.' }
        ],
        formula: 'F₁/A₁ = F₂/A₂   |   F₁ d₁ = F₂ d₂   |   P(h) = P_atm + ρ g h',
        variables: [
          { symbol: 'D₁ / D₂', name: 'Piston Diameters', unit: 'cm', meaning: 'Small pump vs large lift ram' },
          { symbol: 'F₁', name: 'Input Force', unit: 'N', meaning: 'Push on small piston' },
          { symbol: 'Fluid Depth', name: 'Gauge Depth h', unit: 'm', meaning: 'Read hydrostatic column pressure' }
        ],
        units: 'kPa, bar, N, cm, m',
        workedExample: {
          problem: 'A hydraulic car jack has input diameter D₁ = 2 cm and lift ram D₂ = 20 cm. Push F₁ = 150 N down 50 cm. Find car lift F₂ and lift height d₂.',
          steps: [
            'Area ratio = (D₂ / D₁)² = (20 / 2)² = 100.',
            'Output force F₂ = 150 × 100 = 15,000 N (~1.5 metric tons!).',
            'Lift travel d₂ = 50 cm / 100 = 0.50 cm (work = 75 J each side!).'
          ],
          answer: 'F₂ = 15,000 N lifted 0.50 cm'
        },
        realWorld: ['Automotive brake pedal calipers and garage car lifts', 'Excavator hydraulic booms & aircraft flight-control actuators', 'Hoover Dam widening trapezoidal concrete wall thickness toward the bottom'],
        mistakes: ['Thinking hydraulic presses violate conservation of energy — force multiplies by 100×, distance divides by 100×!', 'Thinking wide lakes exert higher hydrostatic pressure at 10 m depth than narrow pipes at 10 m depth — pressure depends ONLY on vertical depth h and density ρ, never total lake width!'],
        levels: {
          beginner: 'Push the narrow syringe down far to watch the giant heavy car piston rise slowly with huge force!',
          intermediate: 'Compare input vs output work (F₁d₁ = F₂d₂) verifying energy conservation visually.',
          advanced: 'Inspect triangular pressure profile across depth h and pipe continuity velocity jump.'
        },
        guidedExperiment: {
          goal: 'Verify quadratic diameter force scaling and work conservation.',
          steps: [
            'Set D₁ = 2 cm, D₂ = 6 cm, F₁ = 100 N → inspect 9× force gain (900 N) and 1/9 stroke travel.',
            'Increase D₂ to 12 cm (2× wider) and confirm lift force jumps 4× to 3,600 N!',
            'Check Hydrostatic Pressure Gauge as fluid column height varies.'
          ],
          observe: 'Work input equals work output identically even at 36:1 force amplification.'
        },
        challenge: {
          title: 'Hoist a 10,000 N Vehicle With ≤ 250 N Push',
          description: 'Configure piston diameters D₁ and D₂ so an input push F₁ ≤ 250 N generates output lift force F₂ ≥ 10,000 N.',
          checkHint: 'Need Area ratio (D₂/D₁)² ≥ 40 → e.g. D₁ = 2 cm, D₂ ≥ 13 cm.',
          targetSummary: 'Lift ≥ 10,000 N using input F₁ ≤ 250 N'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'In a hydraulic lift with D₁ = 3 cm and D₂ = 15 cm, pushing input F₁ = 80 N lifts how much weight F₂?', options: ['400 N', '2,000 N', '1,200 N', '16 N'], correctIndex: 1, explanation: 'Area ratio = (15/3)² = 25 → F₂ = 80 × 25 = 2,000 N.', wrongExplanations: ['400 N forgot squaring diameter ratio!', 'Miscomputed.', 'Divided instead of multiplying.'] },
        { type: 'conceptual', prompt: 'A 10-ton car rises only 2 cm while you pump the narrow hydraulic lever down 100 cm. Why?', options: ['Fluid leaks out', 'Conservation of Energy (F₁ d₁ = F₂ d₂) + incompressible fluid volume displacement (A₁ d₁ = A₂ d₂)', 'Air compresses', 'Gravity weakens'], correctIndex: 1, explanation: 'Displaced volume A₁d₁ = A₂d₂ dictates shorter lift height exactly matching W_in = W_out.', wrongExplanations: ['Sealed hydraulic lines do not leak.', 'Hydraulic oil is virtually incompressible.', 'Constant g.'] },
        { type: 'prediction', prompt: 'A thin 10-meter vertical soda straw and a 10-meter-deep swimming pool are both filled with water. Compare gauge pressure right at 10 m depth:', options: ['Pool bottom has 1000× higher pressure', 'Identical (~98.1 kPa gauge) — hydrostatic pressure P = ρgh depends strictly on vertical depth h, not width', 'Straw has higher pressure', 'Zero in straw'], correctIndex: 1, explanation: 'Hydrostatic paradox: vertical head h alone sets fluid pressure.', wrongExplanations: ['Width plays zero role in P = ρgh.', 'Equal depth = equal pressure.', 'Nonzero column pressure.'] },
        { type: 'multiple_choice', prompt: 'Why are hydroelectric concrete dams built dramatically thicker at the bottom base than at the top crest?', options: ['Easier to climb', 'Hydrostatic pressure ρgh increases linearly from 0 at surface to peak at base', 'Fish bite the bottom', 'Concrete floats'], correctIndex: 1, explanation: 'Deep base water exerts enormous horizontal thrust and overturning moment.', wrongExplanations: ['Structural hydrostatic load gradient.', 'Mechanics.', 'Dense concrete sinks.'] },
        { type: 'scenario', prompt: 'Air bubbles trapped inside hydraulic car brake lines make the pedal feel dangerously spongy and fail to lock calipers because:', options: ['Air cools fluid', 'Unlike incompressible brake fluid, trapped gas compresses easily instead of transmitting Pascal ΔP smoothly', 'Air turns fluid acidic', 'Lines expand'], correctIndex: 1, explanation: 'Pedal travel compresses air pockets rather than pushing brake pads onto rotors.', wrongExplanations: ['Compressibility ruins Pascal transmission.', 'Not acidity.', 'Braided lines stay stiff.'] }
      ]
    },
    {
      id: 'en-07', simId: 'en-07-pipe-flow', code: 'EN-07',
      title: 'Pipe Flow and Head Loss',
      topicName: 'Reynolds Laminar/Turbulent Transition & Darcy-Weisbach',
      shortDescription: 'Vary pipe velocity, diameter, length, roughness, and viscosity watching Reynolds transition (Laminar → Turbulent) and Moody head loss h_f.',
      academicLevel: 'Engineering', difficulty: 'Advanced', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Reynolds & Darcy-Weisbach Pipe Lab', is3D: false, motif: 'wave',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['reynolds number', 'head loss', 'darcy weisbach', 'laminar', 'turbulent', 'moody', 'pipe flow'],
      edu: {
        intro: 'Real piping suffers viscous friction that converts mechanical pumping head into heat — shifting sharply between smooth parabolic Laminar streams (Re < 2300) and swirling Turbulent eddies (Re > 4000).',
        objectives: [
          'Compute Reynolds Number Re = ρ v D / μ to classify Laminar (<2300), Transitional, and Turbulent (>4000) regimes.',
          'Observe parabolic Laminar velocity profile vs flat blunted Turbulent profile with chaotic eddies.',
          'Calculate frictional head loss h_f = f (L/D) (v² / 2g) via Darcy-Weisbach.'
        ],
        concept: 'Doubling flow speed in laminar flow only doubles pressure drop (h_f ∝ v), whereas in turbulent flow head loss explodes nearly quadratically (h_f ∝ v²) and shrinks sharply as 1/D⁵ for fixed flow Q — explaining why wider pipes save massive pumping power!',
        definitions: [
          { term: 'Reynolds Number (Re)', def: 'Dimensionless ratio ρvD/μ of inertial forces to viscous damping forces.' },
          { term: 'Darcy-Weisbach Head Loss', def: 'Frictional pressure drop expressed in fluid column meters h_f = f (L/D)(v²/2g).' },
          { term: 'Friction Factor (f)', def: '64/Re in smooth laminar pipes; Moody/Colebrook function of Re and roughness ε/D in turbulent flow.' }
        ],
        formula: 'Re = ρ v D / μ   |   Laminar: f = 64/Re   |   h_f = f (L / D) (v² / 2g)',
        variables: [
          { symbol: 'v', name: 'Mean Velocity', unit: '0.05–5.0 m/s', meaning: 'Flow speed' },
          { symbol: 'D', name: 'Pipe Diameter', unit: '2–20 cm', meaning: 'Internal bore' },
          { symbol: 'Fluid', name: 'Viscosity μ', unit: 'Water / Oil / Air', meaning: 'Compare low-μ water vs thick oil' },
          { symbol: 'Rough ε', name: 'Wall Roughness', unit: 'Smooth–Cast Iron', meaning: 'Affects turbulent f only!' }
        ],
        units: 'Re (dimensionless), Head Loss h_f (m), ΔP (kPa)',
        workedExample: {
          problem: 'Water (ρ=1000, μ=0.001 Pa·s) flows at v = 1.5 m/s through a 100 m long, D = 0.05 m smooth pipe (f ≈ 0.019). Find Re and h_f.',
          steps: [
            'Re = 1000 × 1.5 × 0.05 / 0.001 = 75,000 (> 4,000 → Turbulent!).',
            'h_f = 0.019 × (100 / 0.05) × (1.5² / 19.62) = 0.019 × 2000 × 0.1147 = 4.36 m head loss (~42.8 kPa).'
          ],
          answer: 'Re = 75,000 (Turbulent), h_f = 4.36 m'
        },
        realWorld: ['Municipal water mains & transcontinental oil pipelines', 'Human arterial blood flow turbulence murmurs (stenosis)', 'HVAC duct & cooling manifold sizing'],
        mistakes: ['Thinking pipe wall roughness matters in Laminar flow — below Re = 2300, a smooth viscous boundary blankets bumps completely so f = 64/Re ignores ε/D!', 'Forgetting head loss scales as 1/D⁵ for constant flow rate Q!'],
        levels: {
          beginner: 'Watch calm straight streamlines break suddenly into tumbling eddies once Reynolds passes 2,300–4,000!',
          intermediate: 'Compare smooth Parabolic laminar profile against chaotic Turbulent core profile.',
          advanced: 'Test switching wall Roughness in Laminar (zero effect!) vs Turbulent (sharp ΔP penalty).'
        },
        guidedExperiment: {
          goal: 'Cross Laminar-to-Turbulent threshold and test roughness sensitivity.',
          steps: [
            'Select Oil (high viscosity) at D = 4 cm, v = 0.8 m/s confirming Laminar Re < 2000 and smooth layered flow.',
            'Switch Fluid to Water keeping same D & v — watch Re surge > 30,000 into swirling Turbulent eddies!',
            'Toggle Rough Pipe in Turbulent mode vs Laminar mode to verify roughness only penalizes Turbulent flow.'
          ],
          observe: 'Low viscosity water transitions to turbulence at tiny speeds while thick oil stays laminar much longer.'
        },
        challenge: {
          title: 'Achieve High-Flow Laminar Streamlining',
          description: 'Maintain strictly Laminar flow (Re ≤ 2,000) while achieving velocity v ≥ 0.60 m/s inside D = 4 cm pipe.',
          checkHint: 'Switch Fluid to viscous Oil (higher μ) rather than Water.',
          targetSummary: 'Maintain Laminar Re ≤ 2000 at v ≥ 0.60 m/s in 4 cm pipe'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Water (ρ=1000, μ=0.001) flows at v = 0.02 m/s inside a 0.05 m pipe. Reynolds number Re is:', options: ['100', '1,000 (Laminar)', '10,000 (Turbulent)', '100,000'], correctIndex: 1, explanation: 'Re = 1000 × 0.02 × 0.05 / 0.001 = 1,000 (< 2,300 → Laminar).', wrongExplanations: ['Check decimal zeros.', '1,000 < 2,300 Laminar.', 'Too high.'] },
        { type: 'conceptual', prompt: 'Inside a strictly LAMINAR pipe flow (Re = 800), swapping an ultra-smooth glass pipe for rusty rough iron of exact same diameter changes Darcy friction factor f = 64/Re by:', options: ['Doubles f', 'Zero change (laminar friction factor depends only on 64/Re, independent of wall roughness!)', 'Halves f', 'Makes flow supersonic'], correctIndex: 1, explanation: 'Thick laminar viscous layers blanket surface bumps smoothly.', wrongExplanations: ['Roughness only penetrates the thin viscous sublayer in TURBULENT flow.', 'Independent of ε/D.', 'Incompressible low-speed liquid.'] },
        { type: 'prediction', prompt: 'In steady fully-developed Laminar pipe flow, the ratio of centerline peak velocity v_max to average cross-sectional velocity v_avg is:', options: ['1.0 (flat)', '2.0 (exact paraboloid!)', '1.2', '4.0'], correctIndex: 1, explanation: 'Hagen-Poiseuille parabolic profile peaks at exact 2 × v_avg at pipe center.', wrongExplanations: ['1.0 is frictionless plug.', 'Turbulent profile is flatter (~1.2).', 'Factor is 2.'] },
        { type: 'multiple_choice', prompt: 'To pump a FIXED flow rate Q (m³/s) through a pipe at minimum friction loss h_f, doubling pipe diameter D changes turbulent head loss roughly by:', options: ['1/2', '1/4', '1/32 (scales ~ 1 / D⁵!)', '2×'], correctIndex: 2, explanation: 'v = Q/(πD²/4) ∝ 1/D², so v²/D ∝ 1/D⁵ → 2⁵ = 32× savings!', wrongExplanations: ['Velocity drops 4× too.', 'Forgot D² velocity drop squared.', 'Wider pipe dramatically lowers loss.'] },
        { type: 'scenario', prompt: 'Why can hardened plaque narrowing an artery by 50% in radius cause sudden noisy heart/carotid murmurs heard by a stethoscope?', options: ['Blood turns blue', 'Continuity boosts velocity 4× while narrowing D, pushing local Re past turbulence threshold', 'Bones vibrate', 'Viscosity triples'], correctIndex: 1, explanation: 'Local turbulent eddies radiate audible pressure vibrations (bruits).', wrongExplanations: ['Pure fluid turbulence.', 'High-speed post-stenotic eddies.', 'Unchanged.'] }
      ]
    },
    {
      id: 'en-08', simId: 'en-08-conduction', code: 'EN-08',
      title: 'Heat Conduction',
      topicName: 'Fourier Law, Composite Walls & 1D Transient Heat PDE',
      shortDescription: 'Heat composite Copper/Steel/Brick/Foam walls solving steady Fourier flux q″ and transient 1D finite-difference temperature profiles T(x, t).',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Composite Wall & Heat Equation Lab', is3D: false, motif: 'bars',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['heat conduction', 'fourier law', 'thermal resistance', 'composite wall', 'thermal conductivity', 'insulation'],
      edu: {
        intro: 'Heat flows spontaneously from hot to cold by microscopic lattice & electron collisions obeying Fourier’s Law — governed across multi-layer walls by series Thermal Resistance R_th = L / (k A).',
        objectives: [
          'Calculate steady heat flux q″ = ΔT / Σ(L_i / k_i) across multi-material composite walls.',
          'Observe steep temperature drops across insulating layers (low k) vs flat temperature lines across conductive metals (high k).',
          'Step the 1D Transient Heat Equation ∂T/∂t = α ∂²T/∂x² toward steady state.'
        ],
        concept: 'Thermal resistance mirrors Ohm’s Law: temperature difference ΔT acts like Voltage, heat rate Q̇ acts like Current, and L/(kA) acts like Electrical Resistance! Adding a 2 cm foam layer cuts wall heat loss far more than 20 cm of steel.',
        definitions: [
          { term: 'Thermal Conductivity (k)', def: 'Material heat-transfer rate in W/(m·K): Copper ~390, Brick ~0.7, Foam ~0.035.' },
          { term: 'Thermal Resistance (R_th)', def: 'Wall thickness divided by conductivity: L / (k A).' },
          { term: 'Thermal Diffusivity (α)', def: 'k / (ρ c_p) controlling how fast transient temperature waves spread.' }
        ],
        formula: 'q″ = −k (dT/dx)   |   Q̇ = ΔT / Σ R_th   |   ∂T/∂t = α ∂²T/∂x²',
        variables: [
          { symbol: 'Layer 1 / 2', name: 'Wall Materials', unit: 'Copper / Brick / Steel / Foam', meaning: 'Compare two-layer composite thermal profile' },
          { symbol: 'T_hot, T_cold', name: 'Boundary Temps', unit: '°C', meaning: 'Left hot wall & right cold wall' }
        ],
        units: 'W/m² (Heat Flux q″), W/(m·K) (k), °C',
        workedExample: {
          problem: 'A furnace wall combines 10 cm Brick (k=0.8 W/mK) and 5 cm Foam (k=0.04 W/mK) between 220 °C and 20 °C. Find heat flux q″ and interface temperature.',
          steps: [
            'R″_brick = 0.10 / 0.8 = 0.125; R″_foam = 0.05 / 0.04 = 1.250 → Total R″ = 1.375 m²K/W.',
            'q″ = (220 − 20) / 1.375 = 145.5 W/m².',
            'Drop across Brick = 145.5 × 0.125 = 18.2 °C → Interface sits hot at 201.8 °C!'
          ],
          answer: 'q″ = 145.5 W/m², Interface = 201.8 °C'
        },
        realWorld: ['Double-pane argon windows & house fiberglass R-value insulation', 'CPU copper heat spreaders & thermal paste gap elimination', 'Spacecraft ceramic reentry tiles'],
        mistakes: ['Averaging k₁ and k₂ linearly for series walls — series walls add THERMAL RESISTANCES R = L/k, not conductivities!', 'Thinking a thin air/paste gap doesn’t matter under a heatsink — air (k=0.026) has 15,000× higher resistance than copper!'],
        levels: {
          beginner: 'Watch heat glow spread across two joined slabs and see which material hogs the temperature drop!',
          intermediate: 'Pair Copper + Foam to see Copper stay nearly flat temperature while Foam drops 99% of ΔT.',
          advanced: 'Switch to Transient Heat Wave mode stepping ∂T/∂t = α ∂²T/∂x² until steady linear segments lock.'
        },
        guidedExperiment: {
          goal: 'Compare temperature gradients in high-k Copper vs low-k Foam insulation.',
          steps: [
            'Set Layer 1 = Copper, Layer 2 = Foam with T_hot = 100 °C, T_cold = 20 °C.',
            'Inspect steady temperature curve: nearly flat across Copper (~100 °C → 99.9 °C!), then plunging steeply across Foam!',
            'Swap both to Copper + Copper noting massive heat flux surge.'
          ],
          observe: 'Same steady heat flux q″ flows through both layers in series, so low-k insulators require huge steep dT/dx!'
        },
        challenge: {
          title: 'Insulate Composite Wall Below 100 W/m²',
          description: 'With T_hot = 120 °C and T_cold = 20 °C (ΔT = 100 °C), configure composite layers keeping steady heat flux q″ ≤ 100 W/m².',
          checkHint: 'Include a Foam / Fiberglass insulation layer (R_total ≥ 1.0 m²K/W).',
          targetSummary: 'Keep heat flux q″ ≤ 100 W/m² across ΔT = 100 °C'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A wall of area 2 m², thickness 0.20 m, conductivity k = 1.0 W/(m·K) separates 50 °C from 10 °C. Steady heat transfer rate Q̇ is:', options: ['40 W', '200 W', '400 W', '800 W'], correctIndex: 2, explanation: 'Q̇ = k A ΔT / L = 1.0 × 2 × 40 / 0.20 = 400 W.', wrongExplanations: ['Forgot A=2 or /0.2.', 'Missed A=2.', 'Multiplied wrongly.'] },
        { type: 'conceptual', prompt: 'In a composite wall made of Steel (k = 50) followed by Foam (k = 0.05) of equal thickness, where does >99% of the temperature drop occur?', options: ['Across the Steel', 'Across the Foam insulator (since ΔT_i = q″ · R_i and R_foam is 1000× larger!)', 'Split 50/50', 'Zero drop anywhere'], correctIndex: 1, explanation: 'Equal steady flux q″ across series resistances concentrates ΔT across the highest thermal resistance.', wrongExplanations: ['Steel stays nearly isothermal.', 'Resistances differ 1000×.', 'ΔT spans full wall.'] },
        { type: 'prediction', prompt: 'Why does dry thermal paste between a CPU and Copper heatsink lower chip temperature by 20+ °C despite paste having k ≈ 8 (far lower than Copper k ≈ 400)?', options: ['Paste freezes CPU', 'It displaces microscopic trapped air pockets (k = 0.026 — 300× worse than paste!)', 'Paste generates cold', 'Doubles fan RPM'], correctIndex: 1, explanation: 'Eliminating air gaps slashes interface contact resistance dramatically.', wrongExplanations: ['Purely thermal contact resistance.', 'Passive conduction.', 'Mechanical only.'] },
        { type: 'multiple_choice', prompt: 'In steady-state 1D conduction through a uniform slab with NO internal heat generation and constant k, the temperature profile T(x) is ALWAYS:', options: ['Exponential', 'A straight line', 'Parabolic', 'Sinusoidal'], correctIndex: 1, explanation: 'd²T/dx² = 0 integrates directly to linear T(x) = ax + b.', wrongExplanations: ['Exponential occurs in fins/transient cooling.', 'Parabolic occurs with uniform internal heat generation.', 'Transient waves.'] },
        { type: 'scenario', prompt: 'Why do ceramic tiles on the Space Shuttle bottom feel cool enough to hold by their corners seconds after pulling them glowing red-hot from a 1200 °C kiln?', options: ['Extremely low thermal conductivity k AND low thermal diffusivity α slow heat conduction into fingers', 'Tiles store zero heat', 'Air cancels 1200 °C', 'Specific heat is infinite'], correctIndex: 0, explanation: 'Low thermal effusivity √(kρc) transfers thermal energy so slowly into skin that surfaces cool harmlessly on contact.', wrongExplanations: ['Edges still cool fast while center stays glowing!', 'Purely low conductivity/effusivity.', 'Finite specific heat.'] }
      ]
    },
    {
      id: 'en-09', simId: 'en-09-heat-exchanger', code: 'EN-09',
      title: 'Convection and Heat Exchangers',
      topicName: 'Parallel vs Counter-Flow LMTD & Effectiveness',
      shortDescription: 'Compare Parallel-Flow vs Counter-Flow double-pipe heat exchangers plotting T_hot(x) and T_cold(x) profiles, LMTD, and heat duty Q̇.',
      academicLevel: 'Engineering', difficulty: 'Advanced', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Counter vs Parallel Heat Exchanger Lab', is3D: false, motif: 'wave',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['heat exchanger', 'convection', 'lmtd', 'counter flow', 'parallel flow', 'ntu', 'effectiveness'],
      edu: {
        intro: 'Heat exchangers transfer thermal energy continuously between two moving fluids across a dividing wall — where reversing one stream into Counter-Flow breaks the temperature-crossover barrier of Parallel Flow.',
        objectives: [
          'Contrast Parallel Flow (both fluids exit bounded below a shared equilibrium) against Counter-Flow (cold outlet can exit HOTTER than hot outlet!).',
          'Calculate Log Mean Temperature Difference (LMTD) and Heat Duty Q̇ = U A ΔT_lm.',
          'Observe NTU effectiveness saturation as heat-transfer area U·A increases.'
        ],
        concept: 'In Parallel Flow, hot and cold enter side-by-side creating a steep thermal spike followed by sluggish tail exchange because T_c,out can NEVER exceed T_h,out. Counter-Flow maintains a steady uniform driving gap ΔT along the entire pipe, transferring far more heat for the exact same metal area!',
        definitions: [
          { term: 'Counter-Flow', def: 'Hot and cold streams enter from opposite ends, allowing T_cold,out > T_hot,out.' },
          { term: 'LMTD (ΔT_lm)', def: 'Log-mean temperature gap (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂) driving overall heat transfer.' },
          { term: 'Effectiveness (ε)', def: 'Actual heat transferred Q̇ divided by thermodynamic maximum Q̇_max = C_min(T_h,in − T_c,in).' }
        ],
        formula: 'Q̇ = U A ΔT_lm = C_h(T_h,in − T_h,out) = C_c(T_c,out − T_c,in)   |   ε = Q̇ / Q̇_max',
        variables: [
          { symbol: 'Flow Config', name: 'Arrangement', unit: 'Counter / Parallel', meaning: 'Flip cold stream direction' },
          { symbol: 'U·A', name: 'Conductance', unit: '200–3000 W/K', meaning: 'Area × overall heat transfer U' },
          { symbol: 'ṁ_c / ṁ_h', name: 'Flow Rates', unit: 'kg/s', meaning: 'Cold and hot mass flow rates' }
        ],
        units: 'kW (Heat Duty Q̇), °C (Outlet Temps), Effectiveness %',
        workedExample: {
          problem: 'Hot water enters at 90 °C and exits at 50 °C; Cold water enters at 20 °C and exits at 60 °C in Counter-Flow. Find ΔT_lm.',
          steps: [
            'Left end ΔT₁ = 90 − 60 = 30 °C; Right end ΔT₂ = 50 − 20 = 30 °C.',
            'Because ΔT₁ = ΔT₂ = 30 °C everywhere (balanced Counter-Flow!), ΔT_lm = 30.0 °C cleanly — notice T_cold,out (60 °C) surpassed T_hot,out (50 °C)!'
          ],
          answer: 'ΔT_lm = 30.0 °C (temperature cross impossible in Parallel Flow!)'
        },
        realWorld: ['Car radiators & power-plant steam condensers', 'Refrigerator evaporators & industrial pasteurizers', 'Biological counter-current heat conservation in Arctic whale/bird legs'],
        mistakes: ['Using simple arithmetic mean (ΔT₁ + ΔT₂)/2 instead of LMTD when ΔT₁ and ΔT₂ differ widely — arithmetic mean overpredicts Q̇!', 'Thinking cold fluid can exceed hot outlet in Parallel Flow — physically impossible without violating 2nd Law!'],
        levels: {
          beginner: 'Flip Cold Flow backward (Counter-Flow) and watch the cold water exit HOTTER than the cooled hot stream!',
          intermediate: 'Compare Parallel vs Counter temperature profiles at identical U·A and inlet flow rates.',
          advanced: 'Inspect asymptotic ε → 1 − exp(−2 NTU)/2 cap on Parallel vs ε → NTU/(1+NTU) up to 100% on Counter.'
        },
        guidedExperiment: {
          goal: 'Achieve cold-outlet > hot-outlet temperature crossover impossible in Parallel Flow.',
          steps: [
            'Set Parallel Flow with balanced flows (ṁ_h = ṁ_c), T_h,in = 90 °C, T_c,in = 20 °C, high U·A = 2400 W/K; note T_c,out stalls near ~54 °C (< T_h,out!).',
            'Switch Flow Config to Counter-Flow keeping identical U·A and flows.',
            'Observe T_c,out climb past ~70 °C while T_h,out cools down near ~40 °C!'
          ],
          observe: 'Reversing pipe connections lifts heat exchanger effectiveness dramatically at zero added metal!'
        },
        challenge: {
          title: 'Beat Parallel Flow Effectiveness Ceiling (> 70%)',
          description: 'Configure a balanced Heat Exchanger achieving Thermal Effectiveness ε ≥ 70% (impossible in equal-capacity Parallel Flow!).',
          checkHint: 'Switch to Counter-Flow and raise U·A ≥ 1600 W/K.',
          targetSummary: 'Reach Effectiveness ε ≥ 70% via Counter-Flow'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'In which heat exchanger configuration can the exiting cold stream reach a HIGHER temperature than the exiting hot stream (T_c,out > T_h,out)?', options: ['Parallel Flow only', 'Counter-Flow', 'Neither (violates 2nd Law)', 'Both equally'], correctIndex: 1, explanation: 'Cold exit meets hot inlet (highest T), while hot exit meets cold inlet (lowest T), staying thermally legal everywhere!', wrongExplanations: ['Parallel ends meet at same side, capping T_c,out ≤ T_h,out.', 'Does NOT violate 2nd law because local T_hot(x) ≥ T_cold(x) at every slice x!', 'Only counter-flow achieves crossover.'] },
        { type: 'prediction', prompt: 'For equal inlet flow capacities (C_h = C_c), what is the absolute theoretical maximum effectiveness ε of an infinitely long Parallel-Flow exchanger?', options: ['100%', '75%', '50%', '25%'], correctIndex: 2, explanation: 'Both streams asymptotically approach the average temperature (T_h,in + T_c,in)/2, capping ε at 50%!', wrongExplanations: ['Counter-flow approaches 100%; parallel stops at 50%.', 'Stalls at 50%.', 'Too low.'] },
        { type: 'formula', prompt: 'Hot stream enters 80 °C exits 50 °C (ΔT₁ at one end = 40 °C, ΔT₂ at other = 10 °C). Compute exact Log Mean Temperature Difference ΔT_lm:', options: ['25.0 °C', '21.6 °C', '30.0 °C', '15.0 °C'], correctIndex: 1, explanation: '(40 − 10) / ln(40 / 10) = 30 / ln(4) = 30 / 1.3863 = 21.64 °C.', wrongExplanations: ['25.0 °C is arithmetic mean (always overestimates!).', 'Miscomputed.', 'Too low.'] },
        { type: 'multiple_choice', prompt: 'Why does boiling off scale/fouling inside industrial heat exchanger pipes sharply reduce Q̇?', options: ['Increases velocity', 'Low-conductivity mineral scale layer drastically drops Overall Heat Transfer Coefficient U', 'Reverses flow', 'Heats inlet'], correctIndex: 1, explanation: 'Adding fouling thermal resistance R_f lowers U = 1 / (1/h₁ + R_wall + R_f + 1/h₂).', wrongExplanations: ['Reduces effective U.', 'Flow continues.', 'Cuts performance.'] },
        { type: 'scenario', prompt: 'Arctic penguins and whales keep warm body cores while standing on ice or swimming in freezing oceans via counter-current blood heat exchangers in flippers/legs because:', options: ['Warm outgoing arteries run alongside cold returning veins, pre-warming venous blood back toward core before chilling the torso', 'Veins carry hot oil', 'Parallel flow cools hearts', 'Blood stops flowing'], correctIndex: 0, explanation: 'Nature evolved counter-flow heat exchangers conserving >90% of extremity thermal energy!', wrongExplanations: ['Classic biological counter-current design.', 'Counter-flow preserves warmth cleanly.', 'Continuous circulation.'] }
      ]
    },
    {
      id: 'en-10', simId: 'en-10-refrigeration', code: 'EN-10',
      title: 'Refrigeration Cycle',
      topicName: 'Vapor-Compression T-s / P-h Loop & COP',
      shortDescription: 'Run a 4-stage Vapor-Compression chiller (Evaporator → Compressor → Condenser → Expansion Valve) tracking superheat, pressures, and COP.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Vapor-Compression & P-h Cycle Lab', is3D: false, motif: 'flask',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['refrigeration', 'vapor compression', 'cop', 'compressor', 'evaporator', 'condenser', 'heat pump'],
      edu: {
        intro: 'Refrigerators and heat pumps defy natural downhill heat flow by spending compressor work W_in to boil cold low-pressure refrigerant inside the freezer and condense it hot outside.',
        objectives: [
          'Trace all 4 components: Evaporator (1→2 boils cold), Compressor (2→3 boosts P & T), Condenser (3→4 dumps heat), Expansion Valve (4→1 flashes cold).',
          'Calculate Coefficient of Performance COP_R = Q_L / W_in (often > 3.0 — moving 3+ Joules of heat per Joule of electricity!).',
          'Observe why lowering freezer temperature or raising outdoor ambient heat lowers COP and raises compressor load.'
        ],
        concept: 'Because raising pressure raises a liquid’s boiling point dramatically, compressing cold vapor makes it hotter than the warm kitchen air so heat pours freely outward at the condenser — then throttling through the expansion valve plunges pressure and boiling point right back down below freezing!',
        definitions: [
          { term: 'Coefficient of Performance (COP)', def: 'Cooling benefit Q_L divided by compressor work W_in; Carnot ceiling T_L / (T_H − T_L).' },
          { term: 'Evaporator', def: 'Low-pressure cold coil absorbing Q_L as liquid refrigerant boils.' },
          { term: 'Expansion Valve', def: 'Isenthalpic throttling bottleneck dropping pressure and flashing part liquid cold.' }
        ],
        formula: 'Q_H = Q_L + W_in   |   COP_ref = Q_L / W_in   |   COP_Carnot = T_L / (T_H − T_L)',
        variables: [
          { symbol: 'T_evap', name: 'Evaporator T', unit: '-25 to +10 °C', meaning: 'Cold box boiling temperature' },
          { symbol: 'T_cond', name: 'Condenser T', unit: '25 to 60 °C', meaning: 'Warm outdoor rejection temperature' },
          { symbol: 'η_comp', name: 'Compressor Eff', unit: '0.6–0.95', meaning: 'Isentropic efficiency' }
        ],
        units: 'kW (Cooling Q_L, Work W_in, Heat Rejected Q_H), COP, bar',
        workedExample: {
          problem: 'An air conditioner removes Q_L = 12.0 kW from a house while the compressor consumes W_in = 3.0 kW. Find heat dumped outdoors Q_H and COP.',
          steps: [
            'Energy balance: Q_H = Q_L + W_in = 12.0 + 3.0 = 15.0 kW dumped outdoors.',
            'COP_cooling = Q_L / W_in = 12.0 / 3.0 = 4.0 (400% apparent efficiency — heat moving, not creating energy!).'
          ],
          answer: 'Q_H = 15.0 kW, COP = 4.0'
        },
        realWorld: ['Home HVAC air conditioners & winter building Heat Pumps (COP 3–5 vs 1.0 electric heaters!)', 'Vaccine cold-chain transport & supermarket chillers', 'Liquid-cooling server center chillers'],
        mistakes: ['Saying leaving a kitchen fridge door open cools the room — Q_H = Q_L + W_in ALWAYS dumps MORE heat out the back coils than absorbed inside, heating the room up!', 'Thinking COP ≤ 1 like engine efficiency — heat pumps move pre-existing heat, routinely achieving COP = 3 to 5!'],
        levels: {
          beginner: 'Watch refrigerant change between icy blue low-pressure liquid/vapor and fiery orange high-pressure gas around the 4-stage loop.',
          intermediate: 'Raise Outdoor Condenser temp on a heatwave day and inspect COP dropping while Compressor Work climbs.',
          advanced: 'Compare real cycle COP against thermodynamic Carnot ceiling T_L/(T_H − T_L) in Kelvin.'
        },
        guidedExperiment: {
          goal: 'Compare mild-weather vs extreme-heatwave chiller COP.',
          steps: [
            'Set Evaporator = 0 °C (273 K), Condenser = 35 °C (308 K), η = 0.80 and record COP (≈ 4.5+).',
            'Simulate heatwave by raising Condenser to 55 °C (328 K) — watch Pressure Ratio jump and COP fall sharply.',
            'Verify First Law balance Q_H = Q_L + W_in holds exactly across all settings.'
          ],
          observe: 'Narrowing the temperature lift (T_cond − T_evap) boosts COP dramatically!'
        },
        challenge: {
          title: 'High-Efficiency Chiller Operation (COP ≥ 4.0)',
          description: 'Configure chiller operating temperatures (with T_evap ≤ 2 °C and T_cond ≥ 30 °C) maintaining COP ≥ 4.0.',
          checkHint: 'Keep temperature lift (T_cond − T_evap) tight (e.g., T_evap = 2 °C, T_cond = 32 °C) with good η_comp ≥ 0.80.',
          targetSummary: 'Achieve chiller COP ≥ 4.0 with T_evap ≤ 2°C, T_cond ≥ 30°C'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'If you leave a running refrigerator door wide open inside a perfectly sealed insulated kitchen, the room temperature over time will:', options: ['Cool down steadily', 'Warm UP steadily (because Q_H = Q_L + W_in dumps compressor electrical work into the room)', 'Stay exact', 'Drop below freezing'], correctIndex: 1, explanation: 'Electrical wall power W_in enters the sealed room continuously and turns into net heat!', wrongExplanations: ['Internal cooling cancels against back condenser heat.', 'Net power W_in warms the room.', 'Opposite occurs.'] },
        { type: 'formula', prompt: 'A heat pump delivers Q_H = 10 kW indoors while consuming W_in = 2.5 kW electricity. How much heat Q_L did it pull from the cold outdoors, and what is COP_heating?', options: ['7.5 kW, COP = 4.0', '12.5 kW, COP = 3.0', '7.5 kW, COP = 3.0', '10 kW, COP = 2.5'], correctIndex: 0, explanation: 'Q_L = Q_H − W_in = 7.5 kW; COP_heating = Q_H / W_in = 10 / 2.5 = 4.0.', wrongExplanations: ['Q_H is sum, not Q_L.', 'COP_heating uses Q_H = 10, giving 4.0 (3.0 is cooling COP).', 'Miscomputed.'] },
        { type: 'conceptual', prompt: 'What happens inside the Expansion Valve (Throttling device) between the Condenser and Evaporator?', options: ['Adds compressor work', 'Sudden pressure drop across tiny orifice flashes high-P warm liquid into freezing cold low-P mist at constant enthalpy', 'Boils all liquid to superheated plasma', 'Dumps heat to air'], correctIndex: 1, explanation: 'Isenthalpic Joule-Thomson expansion resets refrigerant to low boiling temperature.', wrongExplanations: ['Passive valve does zero shaft work.', 'Produces cold two-phase wet vapor.', 'Insulated throttle drops T by pressure drop.'] },
        { type: 'multiple_choice', prompt: 'Which of the 4 refrigeration components directly raises BOTH refrigerant pressure AND temperature using electrical shaft work?', options: ['Evaporator', 'Compressor', 'Condenser', 'Expansion Valve'], correctIndex: 1, explanation: 'The compressor pumps vapor from low-P evaporator up to high-P condenser saturation temperature.', wrongExplanations: ['Evaporator absorbs heat at low pressure.', 'Condenser rejects heat at constant high pressure.', 'Valve drops pressure & temp.'] },
        { type: 'scenario', prompt: 'Why do electric Heat Pumps run much more efficiently in 5 °C mild winter than −25 °C extreme polar cold?', options: ['Wind blows faster', 'Smaller temperature lift (T_H − T_L) yields vastly higher Carnot COP = T_H / (T_H − T_L) and denser outdoor suction vapor', 'Copper shrinks', 'Refrigerant freezes solid at −5 °C'], correctIndex: 1, explanation: 'Halving temperature lift nearly doubles COP while keeping compressor density high.', wrongExplanations: ['Thermodynamic ΔT governs COP.', 'Negligible.', 'R-410A / R-32 boil near −51 °C.'] }
      ]
    },
    {
      id: 'en-11', simId: 'en-11-pid', code: 'EN-11',
      title: 'PID Control System',
      topicName: 'Proportional, Integral & Derivative Closed-Loop Feedback',
      shortDescription: 'Tune Kp, Ki, and Kd gains on a 2nd-order plant tracking live step targets and disturbance kicks while measuring overshoot, settling time, and steady-state error.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Closed-Loop PID Response Lab', is3D: false, motif: 'wave',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['pid controller', 'feedback control', 'overshoot', 'steady state error', 'settling time', 'damping'],
      edu: {
        intro: 'Proportional-Integral-Derivative (PID) control keeps drones hovering, cruise controls steady, and 3D printer nozzles dead-on temperature by blending present error, past accumulated drift, and predicted future slope.',
        objectives: [
          'Observe Proportional (Kp) speeding response while leaving offset error or ringing overshoot.',
          'Add Integral (Ki) to eliminate steady-state offset error against constant gravity/load disturbances.',
          'Add Derivative (Kd) acting as virtual damping brakes to kill overshoot and ringing.'
        ],
        concept: 'Pure P control stops short whenever constant load balances spring-like Kp·e; Integral sums lingering error over time until offset hits exact 0.00; Derivative looks at error velocity de/dt, easing off the throttle right before slamming past the setpoint!',
        definitions: [
          { term: 'Proportional (Kp · e)', def: 'Immediate push proportional to current error e(t) = Setpoint − Output.' },
          { term: 'Integral (Ki ∫ e dt)', def: 'Eliminates persistent steady-state offset by accumulating past error.' },
          { term: 'Derivative (Kd de/dt)', def: 'Anticipatory damping resisting sudden overshoots and oscillation.' }
        ],
        formula: 'u(t) = K_p e(t) + K_i ∫ e(τ) dτ + K_d (de/dt)   |   e(t) = r(t) − y(t)',
        variables: [
          { symbol: 'Kp', name: 'Proportional', unit: '0–15', meaning: 'Spring stiffness toward target' },
          { symbol: 'Ki', name: 'Integral', unit: '0–8', meaning: 'Clears steady offset bias' },
          { symbol: 'Kd', name: 'Derivative', unit: '0–6', meaning: 'Damps overshoot brakes' },
          { symbol: 'Disturbance', name: 'Load Step', unit: 'button/toggle', meaning: 'Apply constant gravity/wind load' }
        ],
        units: 'Overshoot %, Settling Time (s), Steady-State Error',
        workedExample: {
          problem: 'A drone holding 10 m altitude under pure P control (Kp = 4) hovers steadily at 9.2 m instead of 10.0 m. Why, and how does Ki fix it?',
          steps: [
            'Holding against gravity needs e.g. u = 3.2 N lift → with pure P: Kp·e = 4(0.8) = 3.2 N locks steady error at 0.8 m!',
            'Adding Ki > 0 integrates that 0.8 m gap upward until the I-term supplies all 3.2 N lift while e(t) settles cleanly to 0.00 m!'
          ],
          answer: 'Integral term supplies constant gravity offset so error drops to 0.00'
        },
        realWorld: ['Quadcopter flight stabilization & self-balancing robots', 'Automotive cruise control climbing/descending hills', 'Industrial bioreactor temperature & chemical pH regulation'],
        mistakes: ['Cranking Ki huge on slow plants — "Integral Windup" causes massive sluggish overshoot swings!', 'Using raw noisy sensor values inside Kd without filtering — taking de/dt of spiky noise amplifies jitter violently!'],
        levels: {
          beginner: 'Watch the robot arm/car race to the dashed target line: P pushes, I fixes permanent droop, D stops bouncy overshoot!',
          intermediate: 'Test P-only against a constant load disturbance (stuck offset!), then turn Ki ON to erase offset cleanly.',
          advanced: 'Tune (Kp, Ki, Kd) jointly for fast < 2.0 s settling with < 5% overshoot and < 1% steady error.'
        },
        guidedExperiment: {
          goal: 'Isolate P, I, and D effects under constant disturbance load.',
          steps: [
            'Turn Disturbance Load = On with Kp = 6, Ki = 0, Kd = 0 — note fast rise yet permanent steady-state droop + bouncy overshoot.',
            'Raise Kd = 2.2 (PD control) and watch oscillatory overshoot vanish smoothly (while droop remains!).',
            'Add Ki = 2.5 and watch the curve climb seamlessly right onto the exact Setpoint (0.00 steady error!).'
          ],
          observe: 'P sets speed, D adds brakes against ringing, and I erases persistent offset!'
        },
        challenge: {
          title: 'Precision Zero-Offset Low-Overshoot Tune',
          description: 'With Disturbance Load = On, tune Kp, Ki, Kd so Overshoot ≤ 8% AND final Steady-State Error ≤ 1.5% within 4 seconds.',
          checkHint: 'Balance crisp Kp (around 5–8), modest Ki (around 2–4), and strong damping Kd (around 2.5–4.5).',
          targetSummary: 'Achieve Overshoot ≤ 8% and Steady Error ≤ 1.5% under load'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Which PID term specifically eliminates permanent steady-state offset error when holding against a constant gravity or hill load?', options: ['Proportional (Kp)', 'Integral (Ki)', 'Derivative (Kd)', 'Setpoint'], correctIndex: 1, explanation: 'Even tiny persistent error grows ∫ e dt continuously until steady output balances the constant load at zero error.', wrongExplanations: ['P control requires nonzero error to produce nonzero lift.', 'D vanishes whenever error stops changing.', 'Setpoint is target.'] },
        { type: 'prediction', prompt: 'Adding excessive Proportional gain Kp with zero Derivative Kd on a lightly damped mechanical arm causes:', options: ['Zero error instantly', 'Large oscillatory overshoot and ringing around the target (or instability)', 'Sluggish crawl', 'Permanent zero output'], correctIndex: 1, explanation: 'High Kp accelerates hard into the target with nowhere to brake, overshooting repeatedly.', wrongExplanations: ['Overshoots sharply.', 'High Kp rises rapidly.', 'Output drives strongly.'] },
        { type: 'multiple_choice', prompt: 'What physical analogy best describes the Derivative term Kd · (de/dt)?', options: ['A spring pulling toward target', 'A shock-absorber damper braking rapid motion right before hitting setpoint', 'A battery storing past error', 'A random perturbation'], correctIndex: 1, explanation: 'Viscous damping resists velocity de/dt = −dy/dt near target, curbing overshoot.', wrongExplanations: ['Spring is Kp.', 'Accumulator is Ki.', 'Deterministic braking.'] },
        { type: 'scenario', prompt: 'Why must real controllers clamp Integral accumulation ("Anti-Windup") when an actuator motor saturates at 100% power?', options: ['Saves battery', 'If setpoint is temporarily unreachable, un-clamped ∫ e dt winds up huge and causes giant delayed overshoot long after crossing target', 'Protects clock', 'Prevents Ki=0'], correctIndex: 1, explanation: 'Preventing integral buildup during actuator saturation stops massive post-saturation overshoot.', wrongExplanations: ['Pure control stability guard.', 'Clock unaffected.', 'Fixes runaway windup.'] },
        { type: 'formula', prompt: 'If measured temperature equals setpoint (e = 0) and is completely steady (de/dt = 0) while holding 45% heater power, which PID term is currently supplying that 45% power?', options: ['Proportional term', 'Integral term', 'Derivative term', 'All equal 0'], correctIndex: 1, explanation: 'At e = 0 and de/dt = 0, both P and D terms equal zero, so stored Integral memory sustains output!', wrongExplanations: ['P = Kp·0 = 0.', 'D = Kd·0 = 0.', 'Integral holds nonzero accumulated bias.'] }
      ]
    },
    {
      id: 'en-12', simId: 'en-12-aliasing', code: 'EN-12',
      title: 'Signal Sampling and Aliasing',
      topicName: 'Nyquist-Shannon Theorem & Stroboscopic Folding',
      shortDescription: 'Sample a continuous analog tone across sub-Nyquist to oversampled frequencies watching ghost alias sine waves emerge and spectrum folds.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Nyquist Sampling & Aliasing Scope Lab', is3D: false, motif: 'wave',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#ffe066',
      keywords: ['nyquist', 'aliasing', 'sampling', 'shannon', 'dsp', 'wagon wheel', 'anti aliasing'],
      edu: {
        intro: 'The Nyquist-Shannon Sampling Theorem guarantees exact signal reconstruction ONLY when sampling frequency f_s strictly exceeds twice the highest signal frequency (f_s > 2 f_max) — otherwise high tones masquerade as low-frequency Alias ghosts!',
        objectives: [
          'Verify the Nyquist condition f_s > 2 f_max cleanly separating original vs reconstructed waveforms.',
          'Calculate exact phantom alias frequency f_alias = |f_signal − k · f_s| inside [0, f_s/2].',
          'Explain why analog low-pass Anti-Aliasing filters MUST run BEFORE the ADC sampler, never after!'
        ],
        concept: 'Just like car wheels spinning backward in 24 fps movies ("Wagon-Wheel Effect"), taking snapshots too slowly connects consecutive peaks into a deceptive slower ghost wave — and once samples collide, NO digital filter can ever distinguish a real 200 Hz wave from an aliased 800 Hz wave at f_s = 1000 Hz!',
        definitions: [
          { term: 'Nyquist Rate', def: 'Minimum lossless sampling frequency 2 · f_max.' },
          { term: 'Nyquist Limit (f_s / 2)', def: 'Highest uniquely representable frequency before spectral folding occurs.' },
          { term: 'Aliasing', def: 'Irreversible masquerading of f > f_s/2 as a lower frequency |f − k f_s|.' }
        ],
        formula: 'f_s > 2 f_max   |   f_alias = min_k |f_in − k · f_s| ≤ f_s / 2',
        variables: [
          { symbol: 'f_in', name: 'Signal Freq', unit: '1–20 Hz', meaning: 'True continuous analog frequency' },
          { symbol: 'f_s', name: 'Sample Rate', unit: '4–50 Hz', meaning: 'Sampling dots per second' }
        ],
        units: 'Hz, Nyquist Ratio (f_s / f_in)',
        workedExample: {
          problem: 'A 900 Hz audio frequency slips unfiltered into an ADC sampling at f_s = 1,000 Hz. What phantom frequency appears in the digital file?',
          steps: [
            'Nyquist limit f_s/2 = 500 Hz (900 Hz violates Nyquist!).',
            'Nearest integer multiple k=1: f_alias = |900 − 1×1000| = 100 Hz!'
          ],
          answer: '100 Hz phantom alias tone!'
        },
        realWorld: ['44.1 kHz CD audio covering human 20 kHz hearing limit (> 2×20 kHz)', 'Camera moiré stripes on striped shirts & movie helicopter blades hovering still', 'RF software-defined radio (SDR) anti-aliasing front ends'],
        mistakes: ['Trying to remove aliasing with a digital low-pass filter AFTER ADC sampling — once sampled at 1000 Hz, a 900 Hz input is mathematically indistinguishable from a true 100 Hz wave!', 'Sampling at EXACTLY f_s = 2 f_in — if sample clock hits zero-crossings of sin(2πft), EVERY sample reads 0.00! Must stay STRICTLY > 2 f_max!'],
        levels: {
          beginner: 'Watch sample dots connect into a false slow purple ghost wave whenever sampling drops below twice the signal speed!',
          intermediate: 'Check special exact f_s = 1.0× f_in ("frozen DC flatline") and f_s = 1.1× f_in ("backward slow wagon wheel").',
          advanced: 'Inspect mirrored frequency-domain folding across f_s/2 on the live spectrum bar.'
        },
        guidedExperiment: {
          goal: 'Create a ghost alias wave, hit zero-crossing collapse, and restore true signal above Nyquist.',
          steps: [
            'Set f_in = 10 Hz and f_s = 28 Hz (> 20 Hz Nyquist) verifying reconstructed wave tracks original closely.',
            'Drop Sample Rate f_s to 11 Hz (sub-Nyquist!): watch sample dots connect into a deceptive 1 Hz ghost wave!',
            'Try exact f_s = 10 Hz watching all dots freeze at constant DC height.'
          ],
          observe: 'f_alias = |10 − 11| = 1 Hz matches the visual slow purple alias curve identically!'
        },
        challenge: {
          title: 'Induce Exact 2 Hz Alias Ghost then Eliminate',
          description: 'Sample an f_in = 10 Hz signal at f_s = 12 Hz (creating f_alias = 2 Hz), then raise f_s > 24 Hz to recover clean signal.',
          checkHint: 'First test f_in = 10, f_s = 12 to inspect the 2 Hz alias, then boost f_s ≥ 25 Hz.',
          targetSummary: 'Observe 2 Hz alias at f_s=12, then eliminate via f_s ≥ 25 Hz'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An ADC samples at f_s = 800 Hz. If an unfiltered 650 Hz signal enters the ADC, at what phantom alias frequency does it appear?', options: ['650 Hz', '150 Hz', '400 Hz', '325 Hz'], correctIndex: 1, explanation: '|650 − 800| = 150 Hz (≤ Nyquist 400 Hz).', wrongExplanations: ['Exceeds 400 Hz limit.', '400 Hz is Nyquist boundary.', 'Miscomputed.'] },
        { type: 'conceptual', prompt: 'Why MUST an anti-aliasing low-pass filter sit in ANALOG hardware BEFORE the ADC rather than inside DSP software AFTER sampling?', options: ['Analog filters are smaller', 'Once sub-Nyquist sampling merges 900 Hz onto 100 Hz samples, they are permanently indistinguishable and cannot be separated afterward', 'Software lacks subtraction', 'Saves CPU power only'], correctIndex: 1, explanation: 'Aliased samples become exact clones of lower frequencies; information is permanently confounded.', wrongExplanations: ['Irreversibility after sampling is fundamental.', 'Digital DSP easily filters, just too late once aliased.', 'Physical information limit.'] },
        { type: 'prediction', prompt: 'What happens if you sample a pure sine wave sin(2π·100·t) at EXACTLY f_s = 100 Hz (1 sample per cycle)?', options: ['Reconstructs 100 Hz cleanly', 'Every sample hits the exact same phase height, collapsing the wave into a flat constant DC line!', 'Doubles to 200 Hz', 'Inverts phase'], correctIndex: 1, explanation: '|100 − 100| = 0 Hz (DC flatline)!', wrongExplanations: ['Needs > 200 Hz.', 'Collapses to 0 Hz constant.', 'Zero frequency.'] },
        { type: 'multiple_choice', prompt: 'Why were Audio CDs standardized at 44,100 Hz rather than exactly 40,000 Hz for 20 kHz human hearing?', options: ['CD lasers run at 44 kHz', 'Real analog anti-aliasing filters need a gentle ~2 kHz roll-off transition band above 20 kHz before reaching Nyquist 22.05 kHz', 'Random number', 'Stereo doubles 22.05'], correctIndex: 1, explanation: 'Infinite brick-wall analog filters don’t exist, so 44.1 kHz provides a practical filter transition margin.', wrongExplanations: ['Filter transition band engineering.', 'Carefully chosen (also video line compatibility).', '44.1 kHz applies per channel.'] },
        { type: 'scenario', prompt: 'In cinema, a 5-spoke car wheel turns forward at 5.2 revolutions/sec while filmed at 24 fps. Why can the wheel appear to spin slowly BACKWARD?', options: ['Camera shutter slows car', 'Each frame catches the next spoke slightly short of alignment, aliasing motion backward', 'Film speed doubles', 'Optical illusion in tires'], correctIndex: 1, explanation: 'Temporal stroboscopic sampling aliases angular velocity just like electrical sampling!', wrongExplanations: ['Classic temporal Wagon-Wheel aliasing.', '24 fps fixed.', 'Pure sampling geometry.'] }
      ]
    },
    {
      id: 'en-13', simId: 'en-13-modulation', code: 'EN-13',
      title: 'Digital Communication and Modulation',
      topicName: 'ASK, FSK, BPSK & QAM Constellation Diagrams',
      shortDescription: 'Transmit binary bitstreams via ASK, FSK, BPSK, and QPSK watching real-time RF carrier waveforms, AWGN channel noise, and IQ constellation plots.',
      academicLevel: 'Engineering', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'RF Modulation & IQ Constellation Lab', is3D: false, motif: 'wave',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['modulation', 'ask', 'fsk', 'psk', 'bpsk', 'qpsk', 'constellation', 'snr', 'shannon'],
      edu: {
        intro: 'Wireless communication encodes digital 0s and 1s onto high-frequency radio carriers by modulating Amplitude (ASK), Frequency (FSK), or Phase (PSK/QAM) — trading spectral throughput against channel noise resilience.',
        objectives: [
          'Distinguish Amplitude Shift Keying (ASK), Frequency Shift Keying (FSK), Binary Phase Shift Keying (BPSK), and Quadrature PSK (QPSK).',
          'Read an In-Phase / Quadrature (I-Q) Constellation diagram showing symbol separation and Gaussian SNR noise clouds.',
          'Relate bit rate R_b = R_symbol · log₂(M) to constellation size M (BPSK 1 bit/sym vs QPSK 2 bits/sym vs 64-QAM 6 bits/sym).'
        ],
        concept: 'BPSK flips carrier phase 0° vs 180° maximizing Euclidean distance between opposing constellation points for rugged deep-space communication. Packing 4 phase angles (QPSK: 2 bits/symbol) doubles throughput cleanly, while adding noise (lowering SNR) blurs constellation clouds toward decision boundaries!',
        definitions: [
          { term: 'BPSK', def: 'Binary Phase Shift Keying: +1 (0°) for bit 1, −1 (180°) for bit 0 (1 bit/symbol).' },
          { term: 'QPSK', def: 'Quadrature PSK encoding 2 bits per symbol across 4 orthogonal 90°-spaced I/Q phases.' },
          { term: 'I/Q Constellation', def: '2D scatter plot of received In-Phase (cos) vs Quadrature (sin) symbol coordinates.' }
        ],
        formula: 'Bit Rate = Symbol Rate × log₂(M)   |   Shannon Capacity: C = B log₂(1 + SNR)',
        variables: [
          { symbol: 'Scheme', name: 'Modulation', unit: 'ASK / FSK / BPSK / QPSK', meaning: 'Switch carrier modulation scheme' },
          { symbol: 'Bits', name: 'Bitstream', unit: '8-bit editable', meaning: 'e.g. 10110010 binary payload' },
          { symbol: 'SNR', name: 'Channel SNR', unit: '2–25 dB', meaning: 'Add Gaussian noise onto IQ constellation' }
        ],
        units: 'dB (SNR), Bits/Symbol, BER (Bit Error Rate %)',
        workedExample: {
          problem: 'A Wi-Fi link runs at 20 Million symbols/sec (20 MBaud). Compare raw bit rate under BPSK vs QPSK vs 64-QAM.',
          steps: [
            'BPSK (M=2, 1 bit/sym): 20 Mbps.',
            'QPSK (M=4, 2 bits/sym): 40 Mbps.',
            '64-QAM (M=64, log₂ 64 = 6 bits/sym): 120 Mbps (requires far cleaner high SNR!).'
          ],
          answer: '20 Mbps → 40 Mbps → 120 Mbps'
        },
        realWorld: ['Wi-Fi 6/7 adaptive QAM-1024 fallback to BPSK when walking far from router', '5G cellular OFDM subcarriers & GPS/Voyager BPSK space telemetry', 'Bluetooth GFSK short-range radio'],
        mistakes: ['Thinking Baud rate (symbols/sec) always equals Bit rate (bps) — QPSK sends 2 bits per baud, 256-QAM sends 8 bits per baud!', 'Trying to force 256-QAM over a noisy low-SNR link — dense constellation dots overlap inside noise clouds causing massive bit errors!'],
        levels: {
          beginner: 'Watch 1s and 0s reshape carrier height (ASK), wiggle speed (FSK), or phase flips (BPSK/QPSK)!',
          intermediate: 'Drop SNR from 22 dB down to 5 dB watching crisp IQ dots blur across decision borders.',
          advanced: 'Compare BPSK vs QPSK Bit Error Rate (BER) under identical noisy channel conditions.'
        },
        guidedExperiment: {
          goal: 'Compare carrier encoding schemes and observe noise-driven BER degradation.',
          steps: [
            'Toggle ASK → FSK → BPSK on "10110010" observing Amplitude drops vs Frequency jumps vs 180° Phase reversals.',
            'Switch to QPSK (2 bits/symbol) at SNR = 20 dB inspecting 4 crisp quadrants on the IQ constellation.',
            'Lower Channel SNR toward 4 dB and watch QPSK constellation dots cross quadrant boundaries causing bit errors!'
          ],
          observe: 'Higher-order M-ary constellations pack more bits per Hz yet tolerate far less channel noise.'
        },
        challenge: {
          title: 'Transmit Clean QPSK Link (< 1% BER)',
          description: 'Deliver 2 bits/symbol QPSK transmission keeping Bit Error Rate below 1% under at least moderate noise.',
          checkHint: 'Select QPSK and maintain SNR ≥ 14 dB so constellation clouds stay well inside their quadrants.',
          targetSummary: 'Run QPSK achieving < 1% BER at ≥ 14 dB SNR'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A radio channel transmits 5 Million symbols per second using 16-QAM (M = 16 distinct constellation points). What is the raw bit rate?', options: ['5 Mbps', '10 Mbps', '20 Mbps', '80 Mbps'], correctIndex: 2, explanation: 'log₂(16) = 4 bits per symbol → 5 × 4 = 20 Mbps.', wrongExplanations: ['5 Mbps is BPSK.', '10 Mbps is QPSK.', '80 multiplies by 16 instead of log₂(16).'] },
        { type: 'conceptual', prompt: 'Why does NASA’s Voyager spacecraft billions of miles away use simple BPSK rather than high-speed 256-QAM?', options: ['BPSK ignores light speed', 'BPSK places just 2 opposite points maximally far apart (+1, −1), surviving ultra-weak noisy SNR without symbol errors', '256-QAM only works in air', 'BPSK uses zero power'], correctIndex: 1, explanation: 'Maximizing constellation spacing minimizes bit errors at tiny signal-to-noise ratios.', wrongExplanations: ['All RF travels at c.', 'Modulation works identically in vacuum.', 'Still uses transmitter power.'] },
        { type: 'prediction', prompt: 'As you walk farther from a Wi-Fi router (dropping received SNR), why does your laptop speed step down from 1024-QAM → 64-QAM → QPSK → BPSK?', options: ['Router gets tired', 'Adaptive Modulation & Coding lowers constellation density so shrinking noise margin doesn’t corrupt packets', 'Battery saves heat', 'Frequency shifts'], correctIndex: 1, explanation: 'Smaller constellations survive larger Gaussian noise clouds with low BER.', wrongExplanations: ['Intentional rate adaptation.', 'Noise-driven reliability.', 'Channel frequency stays fixed.'] },
        { type: 'multiple_choice', prompt: 'On an ASK carrier modulated by bit "0" vs bit "1", what signal parameter changes?', options: ['Carrier frequency', 'Carrier amplitude (envelope height)', 'Carrier phase only', 'Wavelength'], correctIndex: 1, explanation: 'Amplitude Shift Keying toggles or scales carrier height (On-Off Keying in simple ASK).', wrongExplanations: ['Frequency changes in FSK.', 'Phase changes in PSK.', 'Speed/freq unchanged.'] },
        { type: 'scenario', prompt: 'By Shannon’s Channel Capacity C = B log₂(1 + SNR), doubling BOTH bandwidth B (Hz) and linear SNR power ratio increases theoretical throughput ceiling primarily via:', options: ['Linear gain in B and logarithmic diminishing gain in SNR', 'Linear gain in SNR only', 'Zero change', 'Infinite capacity'], correctIndex: 0, explanation: 'Bandwidth multiplies capacity linearly, while power/SNR scales only logarithmically!', wrongExplanations: ['Doubling SNR gives only small log increment when SNR >> 1.', 'Both raise C.', 'Always finite for finite power and bandwidth.'] }
      ]
    },
    {
      id: 'en-14', simId: 'en-14-fk', code: 'EN-14',
      title: 'Robotic Forward Kinematics',
      topicName: '2-Link / 3-Link Joint Angles to End-Effector (x, y)',
      shortDescription: 'Rotate 2-DOF/3-DOF manipulator joint angles θ₁, θ₂, θ₃ in 3D/2D watching coordinate frames, workspace reach ring, and live tip pose (x, y, φ).',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '2D Planar Robot Forward Kinematics Lab', is3D: false, motif: 'robotics',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['forward kinematics', 'robotics', 'homogeneous matrix', 'end effector', 'workspace', 'dof'],
      edu: {
        intro: 'Forward Kinematics maps internal robot motor joint angles (θ₁, θ₂, θ₃) deterministically into the exact physical 3D/2D spatial pose (x, y, orientation) of the gripper end-effector.',
        objectives: [
          'Compute planar 2-link / 3-link coordinates by summing sequential link projections.',
          'Trace the robot’s reachable annular workspace [|L₁ − L₂|, L₁ + L₂].',
          'Compose homogeneous transformation matrices T₁ · T₂ · T₃ across moving frames.'
        ],
        concept: 'Each joint rotates all downstream links attached to it: Link 2 sits at absolute world angle (θ₁ + θ₂), NOT just θ₂! Forward kinematics always yields ONE unique exact gripper coordinate from any joint angle vector.',
        definitions: [
          { term: 'Forward Kinematics (FK)', def: 'Unique analytical mapping θ_joints ↦ End-Effector Pose (x, y, φ).' },
          { term: 'Reachable Workspace', def: 'Set of all spatial points the gripper can reach without hitting joint limits.' },
          { term: 'Degrees of Freedom (DOF)', def: 'Independent controllable joint actuators (e.g. 3 planar joints → x, y, orientation).' }
        ],
        formula: 'x = L₁ cos θ₁ + L₂ cos(θ₁+θ₂) + L₃ cos(θ₁+θ₂+θ₃)   |   y = L₁ sin θ₁ + L₂ sin(θ₁+θ₂) + L₃ sin(θ₁+θ₂+θ₃)',
        variables: [
          { symbol: 'θ₁, θ₂, θ₃', name: 'Joint Angles', unit: '-180° to +180°', meaning: 'Shoulder, Elbow, Wrist angles' },
          { symbol: 'L₁, L₂', name: 'Link Lengths', unit: 'm / units', meaning: 'Arm segment lengths' }
        ],
        units: 'Degrees (°), Meters/Units (x, y), Reach radius r',
        workedExample: {
          problem: 'A 2-link arm has L₁ = 2.0 m, L₂ = 1.5 m at θ₁ = 30°, θ₂ = 60°. Find end-effector (x, y).',
          steps: [
            'Joint 2 world angle = 30° + 60° = 90°!',
            'x = 2.0 cos(30°) + 1.5 cos(90°) = 1.732 + 0 = 1.732 m.',
            'y = 2.0 sin(30°) + 1.5 sin(90°) = 1.000 + 1.500 = 2.500 m.'
          ],
          answer: 'End-effector at (1.732 m, 2.500 m), Tip pitch = 90°'
        },
        realWorld: ['Factory automotive welding and pick-and-place robot arms', 'Surgical da Vinci robotic teleoperation manipulators', 'Humanoid skeletal animation rigs in 3D games/CGI'],
        mistakes: ['Using cos(θ₂) instead of cumulative global angle cos(θ₁ + θ₂) for Link 2 — joint motors rotate relative to their parent link!', 'Forgetting the hollow dead-zone inside radius |L₁ − L₂| when L₁ ≠ L₂!'],
        levels: {
          beginner: 'Turn shoulder, elbow, and wrist dials watching the 3D/2D arm swing smoothly around its dashed reach circle!',
          intermediate: 'Verify global tip orientation equals θ₁ + θ₂ + θ₃ cleanly.',
          advanced: 'Inspect dead-zone inner boundary |L₁ − L₂| by making L₁ ≠ L₂ and folding θ₂ = 180°.'
        },
        guidedExperiment: {
          goal: 'Map outer & inner workspace limits and verify cumulative joint angles.',
          steps: [
            'Set L₁ = 2.0, L₂ = 1.2, L₃ = 0.6; straighten θ₂ = 0°, θ₃ = 0° to reach maximum outer radius 3.80.',
            'Set θ₁ = 45°, θ₂ = 45°, θ₃ = 0° and verify wrist link points straight vertical (45°+45° = 90°).',
            'Fold θ₂ = 180° observing minimum inner dead-zone boundary.'
          ],
          observe: 'Forward kinematics always produces exactly one deterministic pose for any joint angles.'
        },
        challenge: {
          title: 'Position Gripper at High Vertical Reach',
          description: 'Move the 3-DOF robotic end-effector into target coordinate zone x ∈ [1.8, 2.3], y ∈ [2.2, 2.7] using joint sliders.',
          checkHint: 'With L₁=2.0, L₂=1.5, L₃=0.5, aim shoulder θ₁ near 35°–55° and adjust elbow θ₂ to place tip near (2.0, 2.4).',
          targetSummary: 'Position gripper inside x ∈ [1.8, 2.3], y ∈ [2.2, 2.7]'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A planar 2-link arm has L₁ = 3 m, L₂ = 2 m with shoulder θ₁ = 0° and elbow θ₂ = 90°. Tip coordinates (x, y) are:', options: ['(5, 0)', '(3, 2)', '(2, 3)', '(3, 0)'], correctIndex: 1, explanation: 'Link 1 ends at (3, 0); Link 2 points at 0°+90°=90° straight up 2 m → (3, 2).', wrongExplanations: ['(5, 0) requires θ₂ = 0°.', '(2, 3) swaps links.', '(3, 0) ignores Link 2.'] },
        { type: 'conceptual', prompt: 'What is the fundamental mathematical contrast between Forward Kinematics and Inverse Kinematics?', options: ['FK has infinite answers', 'FK always gives ONE unique end-effector pose; IK often has multiple solutions (elbow-up/down) or zero solutions outside reach', 'IK is easier', 'FK ignores angles'], correctIndex: 1, explanation: 'Forward evaluation of trig sums is single-valued; inverting back to angles is multi-valued nonlinear.', wrongExplanations: ['FK is strictly unique.', 'IK is typically far harder!', 'FK maps angles directly.'] },
        { type: 'prediction', prompt: 'A 2-link arm has L₁ = 4 m and L₂ = 1 m (no joint limits). What points in the XY plane lie OUTSIDE its reachable workspace?', options: ['Radius > 5 m only', 'BOTH radius > 5 m (too far) AND radius < 3 m (donut hole inside |L₁ − L₂|!)', 'None', 'y < 0'], correctIndex: 1, explanation: 'Even folded completely back at θ₂ = 180°, tip stays at distance 4 − 1 = 3 m from base!', wrongExplanations: ['L₁ ≠ L₂ leaves an unreachable inner core!', 'Annulus [3 m, 5 m] only.', 'Full 360° reach.'] },
        { type: 'multiple_choice', prompt: 'How many independent joint DOF are minimally needed for a planar robot arm to place its gripper at arbitrary (x, y) AND arbitrary orientation angle φ?', options: ['2 DOF', '3 DOF', '6 DOF', '1 DOF'], correctIndex: 1, explanation: '3 independent target variables (x, y, φ) require at least 3 planar joints.', wrongExplanations: ['2 DOF fixes (x, y) but locks orientation φ!', '6 DOF is full 3D space (x,y,z,roll,pitch,yaw).', '1 DOF moves only along an arc.'] },
        { type: 'scenario', prompt: 'Why must 6-axis factory robot controllers carefully track matrix multiplication order T₁ · T₂ · T₃ (not reversed T₃ · T₂ · T₁)?', options: ['Saves GPU heat', '3D rotations and translations do NOT commute: rotating base before moving arm differs totally from moving arm then rotating', 'Matrix sizes differ', 'Angles become negative'], correctIndex: 1, explanation: 'All homogeneous 4×4 transforms are square yet non-commutative (AB ≠ BA).', wrongExplanations: ['Geometric kinematics ordering.', 'All are 4×4 matrices.', 'Angles stay valid.'] }
      ]
    },
    {
      id: 'en-15', simId: 'en-15-ik', code: 'EN-15',
      title: 'Robotic Inverse Kinematics',
      topicName: 'Analytic Law of Cosines, Elbow-Up/Down & Singularities',
      shortDescription: 'Click or drag target coordinates (x, y) directly on the workspace to solve exact Elbow-Up & Elbow-Down IK angles while exposing boundary singularities.',
      academicLevel: 'Engineering', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 7, learningLevel: 4.9,
      simulationType: 'Interactive 2-DOF IK Solver Lab', is3D: false, motif: 'robotics',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['inverse kinematics', 'elbow up', 'elbow down', 'singularity', 'law of cosines', 'jacobian', 'robotics'],
      edu: {
        intro: 'Inverse Kinematics solves the core robotics task: given a desired target pickup coordinate (x, y) in the room, what exact motor angles (θ₁, θ₂) put the gripper there?',
        objectives: [
          'Solve planar 2-link IK analytically using the Law of Cosines: cos θ₂ = (x²+y²−L₁²−L₂²) / (2 L₁ L₂).',
          'Visualize both valid solutions simultaneously: Elbow-Up (θ₂ < 0) vs Elbow-Down (θ₂ > 0).',
          'Identify unreachable targets (|cos θ₂| > 1) and Jacobian boundary Singularities where full-extension locks motion.'
        ],
        concept: 'Unlike Forward Kinematics, Inverse Kinematics splits into dual Elbow-Up / Elbow-Down branches for interior points, snaps down to one straight-arm configuration right at outer/inner boundary rings (Singularities where det(J) = L₁L₂ sin θ₂ = 0!), and fails cleanly outside reach.',
        definitions: [
          { term: 'Elbow-Up vs Elbow-Down', def: 'Two mirror symmetric joint angle pairs (±θ₂) reaching the exact same (x, y) tip coordinate.' },
          { term: 'Kinematic Singularity', def: 'Arm pose (θ₂ = 0° or 180°) where Jacobian determinant vanishes and the arm loses radial mobility.' },
          { term: 'Unreachable Target', def: 'Point outside annular reach [|L₁−L₂|, L₁+L₂] clamped cleanly to nearest boundary.' }
        ],
        formula: 'r² = x² + y²   |   cos θ₂ = (r² − L₁² − L₂²)/(2L₁L₂)   |   θ₁ = atan2(y,x) − atan2(L₂ sin θ₂, L₁ + L₂ cos θ₂)',
        variables: [
          { symbol: 'Target (x, y)', name: 'Click / Drag Goal', unit: 'meters', meaning: 'Click anywhere in canvas or slide (x, y)!' },
          { symbol: 'Branch', name: 'Elbow Mode', unit: 'Elbow-Down / Elbow-Up', meaning: 'Flip between mirrored IK branches' }
        ],
        units: 'Angles (θ₁, θ₂ in °), Target Distance r, Jacobian |det J|',
        workedExample: {
          problem: 'Solve both IK branches for L₁ = 2.0, L₂ = 2.0 reaching target (x, y) = (2.0, 2.0).',
          steps: [
            'r² = 2² + 2² = 8.',
            'cos θ₂ = (8 − 4 − 4) / (2×2×2) = 0 → θ₂ = +90° (Elbow-Down) or −90° (Elbow-Up)!',
            'Since atan2(2, 2) = 45°: Elbow-Down gives θ₁ = 0°, θ₂ = +90°; Elbow-Up gives θ₁ = 90°, θ₂ = −90°.'
          ],
          answer: '(0°, +90°) Elbow-Down OR (90°, −90°) Elbow-Up'
        },
        realWorld: ['Pick-and-place factory assembly & semiconductor wafer robots', 'Boston Dynamics Spot quadruped leg footstep IK', 'VR avatar hand/arm & character foot-planting IK in Unreal/Unity'],
        mistakes: ['Using single-argument `atan(y/x)` instead of `atan2(y, x)` — breaks badly in Quadrants II and III and divides by zero at x = 0!', 'Driving an arm smoothly straight through a Singularity (θ₂ → 0°) — required joint speed θ̇ = J⁻¹ v spikes violently toward infinity!'],
        levels: {
          beginner: 'Click or drag anywhere on the canvas and watch both robot arms (solid active + ghost opposite elbow) snap cleanly onto your cursor!',
          intermediate: 'Toggle Elbow-Up vs Elbow-Down watching the physical joint flip sides while keeping the gripper locked on the same dot.',
          advanced: 'Drag target right onto the outer reach circle watching |det(J)| drop to 0.00 (Singularity!).'
        },
        guidedExperiment: {
          goal: 'Compare dual IK branches and approach a boundary singularity.',
          steps: [
            'Click target inside reachable zone e.g. (2.2, 1.4) and see BOTH active arm and dashed ghost branch converge on the exact tip!',
            'Flip Branch toggle between Elbow-Up and Elbow-Down confirming identical tip (x, y).',
            'Drag target outward onto the boundary circle r = L₁ + L₂ noticing both branches merge and Jacobian |det J| collapse to 0!'
          ],
          observe: 'At boundary singularities (θ₂ = 0° or 180°), the robot loses one Cartesian degree of freedom radially.'
        },
        challenge: {
          title: 'Solve Both IK Branches at Orthogonal Reach',
          description: 'Place target at exact (x, y) where |θ₂| ≈ 90° (± 4°) and toggle/observe the symmetric Elbow-Up & Elbow-Down solution.',
          checkHint: 'With L₁ = 2.0, L₂ = 1.5, Pythagoras gives r = √(2² + 1.5²) = 2.5 (e.g. target x=2.0, y=1.5)!',
          targetSummary: 'Solve orthogonal 90°-elbow target (x=2.0, y=1.5)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A 2-link arm has L₁ = 3, L₂ = 4. Using Law of Cosines, what elbow angle |θ₂| reaches target (x, y) = (5, 0) at distance r = 5?', options: ['0°', '45°', '90° (since 3² + 4² = 5²!)', '180°'], correctIndex: 2, explanation: 'cos θ₂ = (25 − 9 − 16)/(2×3×4) = 0 → θ₂ = ±90°.', wrongExplanations: ['0° reaches r = 7.', '45° reaches longer r.', '180° reaches r = 1.'] },
        { type: 'conceptual', prompt: 'What happens physically and mathematically at a Kinematic Singularity (e.g., elbow fully straight θ₂ = 0°)?', options: ['Power cuts off', 'Jacobian determinant vanishes (L₁L₂ sin θ₂ = 0); arm cannot instantaneously move radially outward and IK velocity explodes near it', 'Arm doubles length', 'Gravity flips'], correctIndex: 1, explanation: 'Links become collinear, collapsing the rank of velocity Jacobian J.', wrongExplanations: ['Motors stay powered; geometric mobility collapses.', 'Link lengths stay rigid.', 'Unrelated.'] },
        { type: 'prediction', prompt: 'If target distance r = √(x² + y²) gives Law-of-Cosines ratio (r² − L₁² − L₂²)/(2L₁L₂) = +1.15 (> 1), what does that tell the robot controller?', options: ['Use Elbow-Up', 'Target lies OUTSIDE maximum physical reach (r > L₁ + L₂) and is unreachable!', 'Target is inside origin', 'Spin 360°'], correctIndex: 1, explanation: 'Real arccos requires argument inside [−1, +1]; > +1 means beyond outer reach.', wrongExplanations: ['Neither branch can stretch past L₁ + L₂.', 'Inside inner hole gives ratio < −1.', 'Rotation cannot extend link length.'] },
        { type: 'multiple_choice', prompt: 'How many distinct exact IK joint angle configurations typically solve an interior 2-link planar target (ignoring joint limits)?', options: ['1', '2 (Elbow-Up and Elbow-Down)', '4', 'Infinite'], correctIndex: 1, explanation: '±θ₂ symmetry gives two exact analytical poses (unless on boundary singularity where they merge, or redundant 3+ DOF!).', wrongExplanations: ['Only boundary has 1.', '2 branches for 2-DOF planar.', 'Infinite happens only when DOF > task space (e.g. 3-DOF reaching 2D (x,y)).'] },
        { type: 'scenario', prompt: 'Why must roboticists use `atan2(y, x)` instead of `atan(y / x)` when coding Inverse Kinematics?', options: ['Faster float math', '`atan2` handles all 4 quadrants (−180°..+180°) cleanly and safely avoids division by zero at x = 0', 'Gives radians only', 'Solves 3D automatically'], correctIndex: 1, explanation: 'Standard atan(y/x) collapses Q2/Q4 and Q1/Q3 together and crashes at x = 0.', wrongExplanations: ['Quad-safety and zero-division safety.', 'Both return radians.', '2D plane angle.'] }
      ]
    },
    {
      id: 'en-16', simId: 'en-16-solar-pv', code: 'EN-16',
      title: 'Solar PV and Battery Simulation',
      topicName: 'Solar I-V/P-V MPPT Curves & 24-Hour Microgrid Dispatch',
      shortDescription: 'Simulate a Solar Array + Li-Ion Battery microgrid over 24 hours adjusting Irradiance, Temperature, Load, and MPPT curve tracking State-of-Charge.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'PV MPPT & 24h Battery Microgrid Lab', is3D: false, motif: 'calculus',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['solar pv', 'mppt', 'battery', 'soc', 'iv curve', 'microgrid', 'renewable energy'],
      edu: {
        intro: 'Photovoltaic solar panels exhibit nonlinear I-V curves whose Peak Power (MPP) shifts constantly with sunlight irradiance and cell temperature — pairing with battery energy storage to bridge daytime surplus across night.',
        objectives: [
          'Read PV I-V and Power-Voltage (P-V) curves identifying I_sc, V_oc, and Maximum Power Point (V_mpp, I_mpp).',
          'Predict how cloud shade slashes I_sc linearly while hot summer panel temperatures actually LOWER open-circuit voltage V_oc!',
          'Balance a 24-hour Solar + Battery + Load energy budget keeping Battery SoC safely above 20% through dawn.'
        ],
        concept: 'Solar current scales directly with irradiance (W/m²), whereas hotter silicon bandgaps drop voltage ~−0.35%/°C (making crisp sunny winter noon produce MORE peak power than scorching heat!). Over 24 hours, battery charge rises when P_pv > P_load and discharges after sunset.',
        definitions: [
          { term: 'MPPT (Maximum Power Point Tracking)', def: 'DC-DC converter tracking peak P = V·I knee continuously as sun & temperature shift.' },
          { term: 'Fill Factor (FF)', def: 'Ratio (V_mpp · I_mpp)/(V_oc · I_sc) measuring I-V squareness (~0.75–0.82).' },
          { term: 'State of Charge (SoC %)', def: 'Remaining usable battery energy divided by rated capacity (kWh).' }
        ],
        formula: 'P_pv = V · I   |   ΔSoC = [ (P_pv − P_load) · η · Δt ] / Capacity_kWh   |   V_oc drops ~2 mV/°C/cell',
        variables: [
          { symbol: 'Solar kW', name: 'Array Size', unit: '2–12 kW_p', meaning: 'Peak rooftop solar rating' },
          { symbol: 'Battery', name: 'Storage Cap', unit: '5–30 kWh', meaning: 'Li-Ion battery bank' },
          { symbol: 'Load', name: 'Avg House Load', unit: '0.5–4.0 kW', meaning: '24-hour demand profile' },
          { symbol: 'Temp / Cloud', name: 'Weather', unit: '°C & Cloud %', meaning: 'Observe thermal voltage sag & shading' }
        ],
        units: 'kW, kWh, Volts (V_oc), Amps (I_sc), SoC %',
        workedExample: {
          problem: 'A 6.0 kW rooftop solar array generates 26 kWh over a sunny day while a home consumes 18 kWh (0.75 kW avg, ~10 kWh overnight). Can a 13.5 kWh battery (90% efficiency, 10% reserve) make it off-grid?',
          steps: [
            'Daytime surplus into battery: ~26 − 8 (day use) = 18 kWh available → fills 13.5 kWh battery completely to 100%!',
            'Overnight drain: 10 kWh / 0.90 ≈ 11.1 kWh drawn from 13.5 kWh → ends night around ~18% SoC (> 10% reserve) → 100% solar self-sufficient!'
          ],
          answer: 'Yes — reaches dawn at ~18% SoC (0 grid import)'
        },
        realWorld: ['Residential solar + Powerwall home microgrids & EV V2H backup', 'Utility-scale PV + LFP gigawatt storage smoothing duck-curve sunset ramps', 'Satellite orbital solar-array MPPT tracking across eclipse transitions'],
        mistakes: ['Thinking hotter summer weather boosts solar panel efficiency — higher silicon temperature drops V_oc and cuts peak solar Watts!', 'Sizing solar kW without enough battery kWh — excess noon solar gets curtailed/wasted while the home still pulls grid power at 9 PM!'],
        levels: {
          beginner: 'Watch sun arc across 24 hours: daytime fills the green battery bar so the house lights stay powered all night without grid backup!',
          intermediate: 'Compare P-V MPPT power curves at 15 °C crisp sun vs 55 °C hot roof.',
          advanced: 'Optimize Array kW and Battery kWh jointly achieving 100% Off-Grid Self-Consumption with zero blackouts.'
        },
        guidedExperiment: {
          goal: 'Observe solar thermal voltage drop and size an autonomous 24-hour off-grid microgrid.',
          steps: [
            'Test Solar Array = 4 kW, Battery = 5 kWh, Load = 1.5 kW → observe battery hitting 0% after sunset (grid import needed!).',
            'Inspect upper P-V MPPT graph while raising Panel Temp from 20 °C to 60 °C noting V_oc and peak power shrink.',
            'Size Array ≥ 8 kW and Battery ≥ 20 kWh achieving full 24h cycle survival without hitting grid import.'
          ],
          observe: 'Matching solar peak generation with adequate kWh storage bridges the nocturnal demand gap cleanly.'
        },
        challenge: {
          title: 'Achieve 100% Off-Grid 24h Autonomy',
          description: 'Size the Solar Array and Battery under Avg Load ≥ 1.2 kW (and Clear/Partly Cloudy weather) achieving 100% Self-Powered Autonomy (0.0 kWh Grid Import, final SoC ≥ 20%).',
          checkHint: 'With 1.2 kW avg load (28.8 kWh/day), size Array ≥ 8 kW and Battery ≥ 18 kWh.',
          targetSummary: 'Achieve 0.0 kWh Grid Import with Load ≥ 1.2 kW & Dawn SoC ≥ 20%'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'Under constant bright 1000 W/m² sunlight, if a solar panel heats up from 25 °C to 65 °C on a hot roof, what happens to its Open-Circuit Voltage V_oc and Max Power?', options: ['Both jump higher', 'V_oc and Max Power DECREASE significantly (~0.4%/°C loss)', 'Stays identical', 'Current doubles'], correctIndex: 1, explanation: 'Rising temperature narrows silicon bandgap, reducing V_oc faster than tiny thermal I_sc rise.', wrongExplanations: ['Cold bright days yield highest solar power!', 'Thermal coefficient is distinctly negative.', 'Current changes minimally with T.'] },
        { type: 'conceptual', prompt: 'What is the exact job of an MPPT (Maximum Power Point Tracker) charge controller between a solar panel and battery?', options: ['Rotates panel physically', 'Continuously adjusts DC operating voltage/current load right onto the peak knee (V_mpp, I_mpp) of the P-V curve', 'Converts AC to solar light', 'Drains battery at night'], correctIndex: 1, explanation: 'Connecting a 36 V_mpp panel straight to a 12 V battery wastes ~2/3 of power; MPPT steps voltage down efficiently!', wrongExplanations: ['Electrical tracking, not mechanical sun-tracker.', 'DC-DC impedance matching.', 'Blocks reverse night leakage.'] },
        { type: 'formula', prompt: 'A solar array outputs I_mpp = 8.0 A at V_mpp = 38.0 V (I_sc = 8.6 A, V_oc = 46.0 V). Peak power and Fill Factor are:', options: ['304 W, FF = 0.77', '396 W, FF = 1.00', '304 W, FF = 0.30', '460 W, FF = 0.85'], correctIndex: 0, explanation: 'P_mpp = 38 × 8 = 304 W; FF = 304 / (46 × 8.6) = 304 / 395.6 = 0.768 ≈ 0.77.', wrongExplanations: ['396 W is theoretical V_oc × I_sc product.', 'FF > 0.7 for good silicon cells.', 'Miscomputed power.'] },
        { type: 'multiple_choice', prompt: 'If passing clouds cut solar irradiance in half (1000 → 500 W/m²) at constant temperature, which PV parameter drops proportionally by ~50%?', options: ['Open-circuit voltage V_oc', 'Short-circuit current I_sc (photon flux drives electron-hole current linearly)', 'Silicon bandgap', 'Battery capacity'], correctIndex: 1, explanation: 'Photogenerated current scales linearly with incoming photon intensity while V_oc drops only slightly logarithmically.', wrongExplanations: ['V_oc drops logarithmically (only ~3–5%).', 'Material property.', 'Independent of weather.'] },
        { type: 'scenario', prompt: 'A remote cabin needs 12 kWh every 12-hour night (1.0 kW load) from 24 V LiFePO₄ batteries kept safely above 20% minimum reserve (80% usable depth of discharge, 90% inverter eff). Minimum nominal battery bank needed is roughly:', options: ['12.0 kWh', '16.7 kWh', '6.0 kWh', '50.0 kWh'], correctIndex: 1, explanation: 'Needed DC = 12 / 0.90 = 13.33 kWh; accounting for 80% usable DoD: 13.33 / 0.80 = 16.67 kWh.', wrongExplanations: ['12 kWh leaves zero inverter/reserve margin.', '6 kWh runs dry halfway through the night.', 'Over-sized by 3×.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'engineering',
    subjectName: 'Engineering',
    category: 'Engineering',
    author: `Engineering · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 112 + i
  }));
});
