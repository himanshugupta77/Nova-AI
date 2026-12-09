(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.chemistry = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'che-01', simId: 'che-01-atomic', code: 'CHE-01',
      title: 'Atomic Structure and Electron Orbitals',
      topicName: 'Quantum Shells & Subatomic Particles',
      shortDescription: 'Construct elements Z=1–18 in 3D, populate 1s/2s/2p/3s/3p shells, and inspect mass number and net charge.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Bohr & Orbital Atom Lab', is3D: true, motif: 'atom',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['atom', 'proton', 'neutron', 'electron', 'isotope', 'ion', 'orbital', 'bohr'],
      edu: {
        intro: 'Every atom consists of a dense positively charged nucleus of protons and neutrons surrounded by quantized electron shells that govern chemical reactivity.',
        objectives: [
          'Identify element identity strictly from atomic number Z (proton count).',
          'Calculate mass number A = Z + N and net electric charge = Z − e⁻.',
          'Observe quantized shell capacities (2, 8, 8) and valence stability.'
        ],
        concept: 'Protons define which element an atom is, neutrons stabilize the nucleus (forming isotopes), and outer valence electrons drive bonding. Moving electrons between discrete energy levels absorbs or emits quantized photons.',
        definitions: [
          { term: 'Atomic Number (Z)', def: 'Number of protons in the nucleus, uniquely defining the element.' },
          { term: 'Mass Number (A)', def: 'Total protons plus neutrons (Z + N).' },
          { term: 'Isotope', def: 'Atoms of the same Z with differing neutron counts N.' }
        ],
        formula: 'A = Z + N   |   Charge = Z − e⁻   |   E_n = −13.6 Z² / n² eV (hydrogenic)',
        variables: [
          { symbol: 'Z', name: 'Protons', unit: 'count', meaning: 'Nuclear positive charge (1–18)' },
          { symbol: 'N', name: 'Neutrons', unit: 'count', meaning: 'Nuclear mass stabilizer' },
          { symbol: 'e⁻', name: 'Electrons', unit: 'count', meaning: 'Orbital shell occupants' }
        ],
        units: 'amu (unified atomic mass), elementary charge (e), eV',
        workedExample: {
          problem: 'Determine the symbol, mass number, and charge of an atom with 11 protons, 12 neutrons, and 10 electrons.',
          steps: [
            'Z = 11 corresponds to Sodium (Na).',
            'Mass number A = 11 + 12 = 23 → ²³Na.',
            'Net charge = 11 − 10 = +1 → Na⁺ cation.'
          ],
          answer: '²³Na⁺ (Sodium-23 cation)'
        },
        realWorld: ['Radiocarbon-14 dating in archaeology', 'Lithium-ion battery charge transport', 'PET medical isotope imaging'],
        mistakes: ['Changing proton count when making an ion — ions only gain or lose electrons.', 'Thinking electrons orbit like rigid planets instead of quantum probability clouds.'],
        levels: {
          beginner: 'Protons name the element, neutrons add weight, and outer electrons form bonds.',
          intermediate: 'Build stable octet ions and verify Carbon-12 vs Carbon-14 isotopes.',
          advanced: 'Inspect principal shell radial energies and effective nuclear screening.'
        },
        guidedExperiment: {
          goal: 'Construct a neutral Carbon-12 atom, convert it to Carbon-14, then build an Oxide anion O²⁻.',
          steps: [
            'Set Protons = 6, Neutrons = 6, Electrons = 6 (Neutral ¹²C).',
            'Add 2 Neutrons (N = 8) to form radioactive isotope ¹⁴C.',
            'Set Z = 8, N = 8, e⁻ = 10 to construct a stable octet Oxide ion (O²⁻).'
          ],
          observe: 'Inner shell holds 2 electrons while the second shell fills up to 8 for noble-gas stability.'
        },
        challenge: {
          title: 'Build a Fluorine Octet Ion',
          description: 'Construct a Fluoride anion (¹⁹F⁻) with atomic mass 19 and full 8-electron valence shell.',
          checkHint: 'Fluorine has Z = 9 protons; mass 19 needs N = 10 neutrons; −1 charge needs e⁻ = 10.',
          targetSummary: 'Construct ¹⁹F⁻ (Z=9, N=10, e⁻=10)'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which subatomic particle uniquely determines which element an atom belongs to?', options: ['Neutron', 'Electron', 'Proton', 'Positron'], correctIndex: 2, explanation: 'Atomic number Z (proton count) defines chemical identity.', wrongExplanations: ['Neutrons vary across isotopes of the same element.', 'Electrons vary in ions.', 'Positrons are antimatter.'] },
        { type: 'formula', prompt: 'An Aluminum ion (Z = 13) has 14 neutrons and 10 electrons. Its notation is:', options: ['²⁷Al³⁻', '²⁷Al³⁺', '²⁴Al³⁺', '²⁷Si³⁺'], correctIndex: 1, explanation: 'A = 13 + 14 = 27; charge = 13 − 10 = +3; Z=13 is Aluminum.', wrongExplanations: ['Fewer electrons than protons makes charge positive.', '13+14 = 27, not 24.', 'Z=14 is Silicon.'] },
        { type: 'conceptual', prompt: 'Isotopes of Chlorine (³⁵Cl and ³⁷Cl) have nearly identical chemical reactivity because:', options: ['They have the same neutron count', 'They have identical proton and electron configurations', 'Their nuclei are identical', 'They share the same atomic mass'], correctIndex: 1, explanation: 'Chemical reactions depend on electron configuration, governed by Z.', wrongExplanations: ['Isotopes differ specifically in neutron count.', 'Nuclei differ by 2 neutrons.', 'Mass differs by 2 amu.'] },
        { type: 'prediction', prompt: 'Maximum electron capacity of the n = 3 principal shell (3s, 3p, 3d) given by 2n² is:', options: ['8', '10', '18', '32'], correctIndex: 2, explanation: '2 × 3² = 2 × 9 = 18 electrons.', wrongExplanations: ['8 is n = 2 capacity.', '10 holds only 3d.', '32 is n = 4 capacity.'] },
        { type: 'scenario', prompt: 'When a Calcium atom (Z=20) becomes a Ca²⁺ ion in bone mineral, how many electrons remain?', options: ['22', '20', '18', '2'], correctIndex: 2, explanation: 'Losing 2 electrons leaves 20 − 2 = 18 electrons (Argon core).', wrongExplanations: ['22 would be a 2− anion.', '20 is neutral Ca.', '2 were the valence electrons lost.'] }
      ]
    },
    {
      id: 'che-02', simId: 'che-02-econfig', code: 'CHE-02',
      title: 'Electron Configuration',
      topicName: 'Aufbau, Pauli & Hund Orbital Filling',
      shortDescription: 'Populate s, p, d, f orbital boxes with spin-up/down electrons obeying Aufbau order, Pauli exclusion, and Hund’s rule.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Orbital Box & Madelung Lab', is3D: false, motif: 'atom',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['aufbau', 'hund', 'pauli', 'electron configuration', 'subshell', 'spin', 'paramagnetic'],
      edu: {
        intro: 'Electron configuration maps how electrons occupy quantized subshells (1s, 2s, 2p, 3s, 3p, 4s, 3d…), explaining periodicity and magnetism.',
        objectives: [
          'Apply the Madelung (n + l) Aufbau filling sequence including 4s before 3d.',
          'Observe Hund’s rule maximizing unpaired parallel spins across degenerate p and d orbitals.',
          'Identify paramagnetic vs diamagnetic elements and Cr/Cu half-filled anomalies.'
        ],
        concept: 'Subshells fill in increasing (n + l) order. No two electrons can share identical quantum numbers (Pauli: max 2 opposite spins per orbital), and degenerate orbitals take one parallel electron each before pairing (Hund).',
        definitions: [
          { term: 'Aufbau Principle', def: 'Fill lowest-energy orbitals first according to increasing n + l.' },
          { term: 'Hund’s Rule', def: 'Maximize parallel unpaired spins in orbitals of equal energy.' },
          { term: 'Paramagnetism', def: 'Weak magnetic attraction caused by one or more unpaired electrons.' }
        ],
        formula: 'Order: 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p   |   Max in l: 2(2l + 1)',
        variables: [
          { symbol: 'Z', name: 'Atomic Number', unit: '1–36', meaning: 'Electron count in neutral atom' },
          { symbol: 'n', name: 'Principal quantum #', unit: '1..4', meaning: 'Shell level' },
          { symbol: 'l', name: 'Azimuthal #', unit: 's=0,p=1,d=2', meaning: 'Subshell angular shape' }
        ],
        units: 'Quantum numbers (n, l, m_l, m_s)',
        workedExample: {
          problem: 'Write the ground-state electron configuration and count unpaired electrons for Nitrogen (Z = 7) and Iron (Z = 26).',
          steps: [
            'N (Z=7): 1s² 2s² 2p³. Three 2p orbitals each take 1 ↑ electron → 3 unpaired.',
            'Fe (Z=26): [Ar] 4s² 3d⁶. Five 3d orbitals take 5 ↑ first, then 1 ↓ pairs → 4 unpaired electrons.'
          ],
          answer: 'N: 3 unpaired; Fe: 4 unpaired (strongly paramagnetic)'
        },
        realWorld: ['MRI contrast agents (Gadolinium with 7 unpaired f-electrons)', 'Transition metal pigment colors and catalysis', 'Neon signage gas excitation spectra'],
        mistakes: ['Pairing 2p electrons before all three 2p boxes have one electron.', 'Forgetting Chromium (Z=24) adopts [Ar] 4s¹ 3d⁵ rather than 4s² 3d⁴ for half-shell stability.'],
        levels: {
          beginner: 'Fill seats one-by-one inside each room (p or d) before sharing pairs.',
          intermediate: 'Inspect 4s/3d crossover at Z=21–30 and spot Chromium/Copper exceptions.',
          advanced: 'Calculate total spin S = ½ n_unpaired and spin-only magnetic moment √(n(n+2)) μ_B.'
        },
        guidedExperiment: {
          goal: 'Verify Hund’s rule in Oxygen and the half-filled exception at Chromium.',
          steps: [
            'Step Z from 5 (B) to 8 (O) watching the 2p arrows distribute.',
            'Advance to Z = 24 (Cr) and Z = 29 (Cu) to inspect promoted 4s→3d stability.',
            'Check Z = 30 (Zn) where 0 unpaired electrons gives diamagnetism.'
          ],
          observe: 'Unpaired spin count peaks at 6 in Chromium (4s¹ 3d⁵) before falling to 0 at Zinc.'
        },
        challenge: {
          title: 'Maximum Unpaired Spin',
          description: 'Select the element in Z = 1..30 with the largest number of unpaired electrons.',
          checkHint: 'Inspect Chromium (Z=24): 4s¹ 3d⁵ gives 6 unpaired electrons!',
          targetSummary: 'Select element with peak 6 unpaired electrons (Z=24 Cr)'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'How many unpaired electrons are in a ground-state Nitrogen atom (1s² 2s² 2p³)?', options: ['0', '1', '2', '3'], correctIndex: 3, explanation: 'Hund’s rule places one electron with parallel spin into each of the three 2p orbitals.', wrongExplanations: ['2p³ cannot pair to zero.', 'That ignores the other two 2p boxes.', '2 would violate Hund’s rule by pairing prematurely.'] },
        { type: 'conceptual', prompt: 'Which principle forbids two electrons in the same orbital from having identical spin?', options: ['Aufbau Principle', 'Pauli Exclusion Principle', 'Heisenberg Uncertainty', 'Dalton’s Law'], correctIndex: 1, explanation: 'No two fermions in one atom can share all four quantum numbers (n, l, m_l, m_s).', wrongExplanations: ['Aufbau governs energy order.', 'Heisenberg limits ΔxΔp.', 'Dalton treats partial pressures.'] },
        { type: 'prediction', prompt: 'After filling 3p⁶ (Argon, Z=18), which subshell receives the 19th electron in Potassium?', options: ['3d', '4s', '4p', '3f'], correctIndex: 1, explanation: '4s has n+l = 4+0 = 4, lower than 3d (3+2 = 5).', wrongExplanations: ['3d fills after 4s.', '4p has n+l = 5.', '3f does not exist (l < n).'] },
        { type: 'formula', prompt: 'How many orbitals exist inside any d subshell (l = 2)?', options: ['1', '3', '5', '7'], correctIndex: 2, explanation: 'm_l runs −l..+l: −2, −1, 0, +1, +2 → 5 orbitals (10 electrons max).', wrongExplanations: ['1 is s.', '3 is p.', '7 is f.'] },
        { type: 'scenario', prompt: 'What is the actual ground-state configuration of Chromium (Z = 24)?', options: ['[Ar] 4s² 3d⁴', '[Ar] 4s¹ 3d⁵', '[Ar] 3d⁶', '[Ar] 4s² 3d³ 4p¹'], correctIndex: 1, explanation: 'Half-filled 3d⁵ + 4s¹ lowers electron repulsion and gains exchange energy.', wrongExplanations: ['Naive Aufbau fails for Cr and Cu.', '4s is too close in energy to vacate completely.', '4p lies much higher.'] }
      ]
    },
    {
      id: 'che-03', simId: 'che-03-periodic', code: 'CHE-03',
      title: 'Interactive Periodic Table',
      topicName: 'Periodic Trends & Elemental Properties',
      shortDescription: 'Explore all 118 elements by family, electronegativity, atomic radius, and ionization energy with live group trends.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '118-Element Trend Matrix', is3D: false, motif: 'matrix',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1f4a3a',
      keywords: ['periodic table', 'electronegativity', 'ionization energy', 'atomic radius', 'alkali', 'halogen', 'noble gas'],
      edu: {
        intro: 'Mendeleev’s periodic table organizes elements by atomic number and recurring valence shells so properties vary predictably across periods and down groups.',
        objectives: [
          'Compare atomic radius, first ionization energy, and Pauling electronegativity trends.',
          'Classify alkali metals, alkaline earths, transition metals, metalloids, halogens, and noble gases.',
          'Explain why atomic size shrinks across a period despite adding electrons.'
        ],
        concept: 'Moving left-to-right across a period adds protons into the same shell, pulling electrons tighter (radius drops, ionization & electronegativity rise). Moving down a group adds new shells (radius grows, ionization drops).',
        definitions: [
          { term: 'Electronegativity', def: 'Tendency of an atom in a bond to attract shared electrons (peaks at Fluorine 3.98).' },
          { term: 'First Ionization Energy', def: 'Energy needed to remove the outermost electron from a gaseous atom.' },
          { term: 'Effective Nuclear Charge (Z_eff)', def: 'Net nuclear pull felt after inner-shell electron shielding.' }
        ],
        formula: 'Z_eff ≈ Z − σ (shielding)   |   Trend: Across → r ↓, IE ↑, EN ↑   |   Down ↓ r ↑, IE ↓, EN ↓',
        variables: [
          { symbol: 'Color Mode', name: 'Trend overlay', unit: 'Property', meaning: 'Family / Electronegativity / Radius / Ionization' },
          { symbol: 'Selected Z', name: 'Element', unit: '1–118', meaning: 'Inspect full atomic dossier' }
        ],
        units: 'pm (picometers radius), kJ/mol (IE), Pauling scale (EN)',
        workedExample: {
          problem: 'Rank Na (Z=11), Mg (Z=12), P (Z=15), and K (Z=19) in order of increasing atomic radius.',
          steps: [
            'Across Period 3: P (Z=15) < Mg (Z=12) < Na (Z=11) because higher Z_eff pulls shell n=3 tighter.',
            'Down Group 1: K (n=4 shell) > Na (n=3 shell).',
            'Order: P < Mg < Na < K.'
          ],
          answer: 'P < Mg < Na < K'
        },
        realWorld: ['Semiconductor doping (Group 13 Ga / Group 15 As in GaAs)', 'Battery electrode selection (Li vs Na)', 'Catalyst design across d-block metals'],
        mistakes: ['Thinking adding electrons across a row makes atoms wider — adding protons in the SAME shell shrinks radius!', 'Confusing electron affinity with electronegativity.'],
        levels: {
          beginner: 'Columns share chemical personality; top-right holds tightest (except inert noble gases), bottom-left gives electrons easily.',
          intermediate: 'Toggle color heatmaps between radius, ionization energy, and electronegativity.',
          advanced: 'Inspect subshell pairing dips (e.g. N→O ionization drop) across Period 2 and 3.'
        },
        guidedExperiment: {
          goal: 'Map opposite diagonal extremes on the Periodic Table.',
          steps: [
            'Switch Trend Mode to Atomic Radius and spot the largest vs smallest elements.',
            'Switch to Electronegativity and click Fluorine (F) vs Francium/Cesium (Cs).',
            'Switch to Ionization Energy and inspect Helium (He) at 2372 kJ/mol.'
          ],
          observe: 'Radius swells toward bottom-left while ionization energy and electronegativity peak at top-right.'
        },
        challenge: {
          title: 'Locate the Most Electronegative Element',
          description: 'Switch heatmap to Electronegativity and select the highest Pauling electronegativity element.',
          checkHint: 'Top right of Period 2, Group 17 (Fluorine, EN = 3.98).',
          targetSummary: 'Inspect Fluorine (F, Z=9) under Electronegativity mode'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Moving from Lithium (Z=3) to Fluorine (Z=9) across Period 2, atomic radius:', options: ['Increases steadily', 'Decreases steadily', 'Stays constant', 'Peaks at Carbon'], correctIndex: 1, explanation: 'Increasing nuclear charge pulls the n=2 shell inward.', wrongExplanations: ['Radius increases going DOWN a group, not across.', 'Z_eff climbs across the row.', 'No peak occurs at Carbon.'] },
        { type: 'conceptual', prompt: 'Which element has the highest Pauling electronegativity?', options: ['Helium', 'Oxygen', 'Fluorine', 'Chlorine'], correctIndex: 2, explanation: 'Fluorine (3.98) has strong Z_eff in a tiny n=2 shell; Helium forms no normal bonds.', wrongExplanations: ['Noble gases have full octets and generally lack Pauling bond EN.', 'Oxygen is 3.44.', 'Chlorine’s larger n=3 shell lowers it to 3.16.'] },
        { type: 'prediction', prompt: 'Which group reacts most violently with water by losing one s¹ electron?', options: ['Halogens (Group 17)', 'Alkali metals (Group 1)', 'Noble gases (Group 18)', 'Chalcogens (Group 16)'], correctIndex: 1, explanation: 'Group 1 elements have tiny first ionization energy and immediately oxidize to +1 ions.', wrongExplanations: ['Halogens gain electrons.', 'Noble gases are inert.', 'Chalcogens gain 2 electrons.'] },
        { type: 'formula', prompt: 'First ionization energy generally ____ across a period and ____ down a group.', options: ['decreases, increases', 'increases, decreases', 'increases, increases', 'decreases, decreases'], correctIndex: 1, explanation: 'Tighter shells across a row raise IE; larger shielded shells down a column lower IE.', wrongExplanations: ['Check Z_eff vs shell distance.', 'Going down puts valence electrons farther from the nucleus.', 'Moving right binds valence electrons more tightly.'] },
        { type: 'scenario', prompt: 'Silicon (Group 14) is doped with a tiny trace of Phosphorus (Group 15) to make n-type computer chips because Phosphorus brings:', options: ['One fewer valence electron', 'One extra mobile valence electron', 'Magnetic iron ions', 'Zero conductivity'], correctIndex: 1, explanation: 'Group 15 has 5 valence electrons vs Silicon’s 4, donating free conduction electrons.', wrongExplanations: ['Group 13 (Boron) provides 1 fewer (p-type).', 'P is nonmagnetic.', 'Doping boosts conductivity dramatically.'] }
      ]
    },
    {
      id: 'che-04', simId: 'che-04-vsepr', code: 'CHE-04',
      title: 'Lewis Structures and Molecular Geometry',
      topicName: 'VSEPR 3D Shapes & Hybridization',
      shortDescription: 'Rotate 3D VSEPR molecules by electron domains and lone pairs to measure bond angles, polarity, and hybridization.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D VSEPR Geometry Viewer', is3D: true, motif: 'molecule',
      cover: '#c9b8ee', spine: '#a995d8', endpaper: '#141414',
      keywords: ['vsepr', 'lewis structure', 'bond angle', 'lone pair', 'hybridization', 'tetrahedral', 'polarity'],
      edu: {
        intro: 'Valence Shell Electron Pair Repulsion (VSEPR) predicts exact 3D molecular shapes because electron pairs around a central atom arrange as far apart in space as possible.',
        objectives: [
          'Distinguish electron-domain geometry from molecular geometry when lone pairs exist.',
          'Predict bond angle compression caused by lone-pair repulsion (109.5° → 107° → 104.5°).',
          'Assign sp, sp², sp³, sp³d, and sp³d² hybridization and net molecular polarity.'
        ],
        concept: 'Lone pairs occupy larger angular volume than bonding pairs, squeezing adjacent bond angles slightly tighter. Even polar bonds cancel out in symmetric shapes like CO₂ (linear) or CH₄ (tetrahedral), while bent H₂O stays strongly polar.',
        definitions: [
          { term: 'Steric Number', def: 'Sum of attached atoms plus lone pairs on the central atom.' },
          { term: 'Lone Pair Repulsion', def: 'LP–LP > LP–BP > BP–BP angular spread.' },
          { term: 'Dipole Moment', def: 'Vector sum of bond polarities; zero in symmetric nonpolar shapes.' }
        ],
        formula: 'SN = (# σ-bonds) + (# lone pairs)   |   SN 2→180°, 3→120°, 4→109.5°',
        variables: [
          { symbol: 'Bonds', name: 'Bonding pairs', unit: '2–6', meaning: 'Sigma-bonded terminal ligands' },
          { symbol: 'Lone Pairs', name: 'Nonbonding pairs', unit: '0–3', meaning: 'Central lone electron pairs' }
        ],
        units: 'Bond angles in degrees (°), dipole in Debye (D)',
        workedExample: {
          problem: 'Determine shape, hybridization, and approximate angle for Ammonia (NH₃) and Water (H₂O).',
          steps: [
            'Both have 4 total electron domains (sp³, tetrahedral domain geometry).',
            'NH₃ (3 bonds + 1 lone pair) → Trigonal Pyramidal, ~107°.',
            'H₂O (2 bonds + 2 lone pairs) → Bent, ~104.5° due to two lone pairs compressing H–O–H.'
          ],
          answer: 'NH₃: Trigonal Pyramidal (107°); H₂O: Bent (104.5°)'
        },
        realWorld: ['Why water expands as ice and dissolves ionic salts', 'Drug receptor chiral lock-and-key binding', 'Greenhouse gas IR vibrational dipoles (CO₂ vs O₂)'],
        mistakes: ['Calling H₂O linear just because its formula has 3 atoms — two lone pairs on oxygen bend it to 104.5°.', 'Assuming polar bonds always make a polar molecule (CCl₄ and BF₃ are nonpolar).'],
        levels: {
          beginner: 'Electron groups push apart like balloons tied at a center; hidden lone pairs still push!',
          intermediate: 'Compare AX₄ (CH₄), AX₃E (NH₃), and AX₂E₂ (H₂O) in 3D.',
          advanced: 'Inspect trigonal bipyramidal axial vs equatorial lone-pair placement (SF₄ seesaw, XeF₂ linear).'
        },
        guidedExperiment: {
          goal: 'Measure lone-pair bond compression across steric number 4.',
          steps: [
            'Set Bonding = 4, Lone Pairs = 0 (CH₄) and note 109.5° tetrahedral symmetry.',
            'Change to Bonding = 3, Lone Pairs = 1 (NH₃) → angle compresses to 107°.',
            'Change to Bonding = 2, Lone Pairs = 2 (H₂O) → bent 104.5° with strong dipole.'
          ],
          observe: 'Molecular shape changes dramatically even though the 4 electron domains keep sp³ geometry.'
        },
        challenge: {
          title: 'Construct Bent Polar Water Geometry',
          description: 'Configure the exact bonding and lone-pair count for H₂O (steric number 4, bent, ~104.5°).',
          checkHint: '2 bonding pairs + 2 lone pairs on central Oxygen.',
          targetSummary: 'Configure 2 bonds + 2 lone pairs (Bent ~104.5°)'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'What is the molecular geometry and approximate bond angle of Methane (CH₄)?', options: ['Square planar, 90°', 'Tetrahedral, 109.5°', 'Trigonal planar, 120°', 'Pyramidal, 107°'], correctIndex: 1, explanation: 'Four equivalent C–H bonds maximize separation in 3D at 109.5°.', wrongExplanations: ['Flat 90° ignores 3D space.', '120° holds only 3 groups.', '107° belongs to NH₃ with 1 lone pair.'] },
        { type: 'conceptual', prompt: 'Why is the H–O–H angle in water (104.5°) smaller than 109.5°?', options: ['Hydrogen is too heavy', 'Two lone pairs on Oxygen exert stronger repulsion than bonding pairs', 'Oxygen is sp hybridized', 'Ionic attraction pulls H atoms together'], correctIndex: 1, explanation: 'Lone pairs sit closer to the nucleus and flare wider, squeezing bonding pairs inward.', wrongExplanations: ['Hydrogen is the lightest element.', 'Oxygen in water is sp³.', 'O–H bonds are polar covalent.'] },
        { type: 'prediction', prompt: 'Which molecule is nonpolar despite containing polar covalent bonds?', options: ['H₂O', 'NH₃', 'CO₂', 'HCl'], correctIndex: 2, explanation: 'Linear O=C=O places two equal bond dipoles 180° opposite so they cancel to zero.', wrongExplanations: ['Bent H₂O has net dipole.', 'Pyramidal NH₃ has net dipole.', 'Diatomic HCl is polar.'] },
        { type: 'formula', prompt: 'A central atom with 3 bonding pairs and 0 lone pairs (e.g., BF₃) has steric number and hybridization:', options: ['4, sp³', '3, sp²', '2, sp', '5, sp³d'], correctIndex: 1, explanation: 'Three domains arrange trigonal planar at 120° using sp² hybrid orbitals.', wrongExplanations: ['4 requires 4 domains.', '2 is linear.', '5 is trigonal bipyramidal.'] },
        { type: 'scenario', prompt: 'In SF₄ (4 bonds + 1 lone pair, steric number 5), where does the lone pair sit to minimize 90° repulsions?', options: ['Axial position', 'Equatorial position (forming Seesaw shape)', 'Outside the valence shell', 'In a π bond'], correctIndex: 1, explanation: 'Equatorial site suffers only two 90° neighbors instead of three at an axial site.', wrongExplanations: ['Axial suffers three 90° repulsions.', 'It remains a central valence pair.', 'SF₄ uses σ domains.'] }
      ]
    },
    {
      id: 'che-05', simId: 'che-05-bonding', code: 'CHE-05',
      title: 'Ionic and Covalent Bonding',
      topicName: 'Electronegativity & Electron Sharing',
      shortDescription: 'Pair any two atoms to visualize electron-cloud polarization, ΔEN classification, and electrostatic lattice vs covalent sharing.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.7,
      simulationType: 'Bond Polarity & Lattice Lab', is3D: false, motif: 'molecule',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#efe6d4',
      keywords: ['ionic', 'covalent', 'polar covalent', 'electronegativity', 'dipole', 'octet'],
      edu: {
        intro: 'Chemical bonds span a continuous spectrum from equal electron sharing (nonpolar covalent) through asymmetric sharing (polar covalent) to full electron transfer (ionic).',
        objectives: [
          'Compute ΔEN = |EN_A − EN_B| to classify nonpolar (<0.4), polar covalent (0.4–1.7), and ionic (>1.7) bonds.',
          'Observe electron cloud density shifting toward the more electronegative atom.',
          'Understand Coulomb crystal lattice energy in ionic solids vs discrete molecular orbitals.'
        ],
        concept: 'Rather than a rigid binary wall, bonding reflects tug-of-war over shared valence electrons. When ΔEN is small, electrons linger symmetrically between nuclei; when ΔEN exceeds ~1.7, the electronegative nonmetal strips electrons cleanly into opposing ions.',
        definitions: [
          { term: 'Nonpolar Covalent', def: 'Equal or near-equal electron sharing (ΔEN < 0.4, e.g., Cl₂, C–H).' },
          { term: 'Polar Covalent', def: 'Unequal sharing producing partial δ⁺ and δ⁻ poles (0.4 ≤ ΔEN ≤ 1.7).' },
          { term: 'Ionic Bond', def: 'Electrostatic attraction between oppositely charged ions formed by electron transfer (ΔEN > 1.7).' }
        ],
        formula: 'ΔEN = |χ_A − χ_B|   |   F_elec ∝ (q₁ q₂) / r²',
        variables: [
          { symbol: 'Atom A', name: 'Element 1', unit: 'EN (0.7–4.0)', meaning: 'Left partner electronegativity' },
          { symbol: 'Atom B', name: 'Element 2', unit: 'EN (0.7–4.0)', meaning: 'Right partner electronegativity' }
        ],
        units: 'Pauling ΔEN, kJ/mol bond energy',
        workedExample: {
          problem: 'Classify bonds in Cl₂ (3.16–3.16), HCl (2.20–3.16), and NaCl (0.93–3.16).',
          steps: [
            'Cl₂: ΔEN = 0.00 → Nonpolar covalent.',
            'HCl: ΔEN = 0.96 → Polar covalent (δ⁺H—Clδ⁻).',
            'NaCl: ΔEN = 2.23 → Ionic (Na⁺ Cl⁻ lattice).'
          ],
          answer: 'Cl₂ Nonpolar, HCl Polar Covalent, NaCl Ionic'
        },
        realWorld: ['Why table salt shatters brittle crystals and conducts when dissolved', 'Why oil (nonpolar C–H) refuses to mix with polar water', 'High-strength covalent diamond vs metallic alloys'],
        mistakes: ['Assuming ionic compounds form tiny isolated gas molecules like NaCl pairs — solid salts form massive 3D crystal lattices.', 'Treating covalent/ionic as unrelated instead of a continuous polarity gradient.'],
        levels: {
          beginner: 'Equal tug-of-war shares evenly; lopsided tug-of-war pulls electrons onto one side; total domination transfers electrons.',
          intermediate: 'Compare partial charge δ± arrow length across C–O, H–F, and K–Br.',
          advanced: 'Inspect percent ionic character formula %IC = 100(1 − e^(-0.25 ΔEN²)).'
        },
        guidedExperiment: {
          goal: 'Sweep ΔEN across all three bonding regimes.',
          steps: [
            'Select Cl + Cl (ΔEN = 0) and inspect symmetric shared cloud.',
            'Select H + F (ΔEN = 1.78 / Polar covalent boundary) and observe heavy δ⁻ shift.',
            'Select Na + Cl (ΔEN = 2.23) to trigger electron transfer and Na⁺Cl⁻ lattice view.'
          ],
          observe: 'Percent ionic character rises smoothly from 0% toward ~71% as electronegativity gap widens.'
        },
        challenge: {
          title: 'Build a Polar Covalent Bond',
          description: 'Pair two different elements whose ΔEN lies strictly between 0.8 and 1.5.',
          checkHint: 'Try H (2.20) + O (3.44) → ΔEN = 1.24, or H + Cl → 0.96.',
          targetSummary: 'Pair atoms with 0.8 ≤ ΔEN ≤ 1.5'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Given EN(C)=2.55 and EN(O)=3.44, a C–O bond is classified as:', options: ['Ionic', 'Polar covalent', 'Nonpolar covalent', 'Metallic'], correctIndex: 1, explanation: 'ΔEN = 0.89 sits squarely inside polar covalent (0.4–1.7).', wrongExplanations: ['Ionic typically exceeds ~1.7.', 'ΔEN > 0.4 makes it distinctly polar.', 'Both C and O are nonmetals.'] },
        { type: 'conceptual', prompt: 'Why does molten or dissolved NaCl conduct electricity while solid crystalline NaCl does not?', options: ['Solid NaCl contains no ions', 'Ions are locked in the crystal lattice and only become mobile when melted or dissolved', 'Electrons become free metals in water', 'Water splits Cl into protons'], correctIndex: 1, explanation: 'Conduction requires mobile charge carriers; melting/dissolving frees Na⁺ and Cl⁻ ions.', wrongExplanations: ['Solid NaCl is 100% ionic.', 'Ionic solutions conduct via ions, not metallic electrons.', 'Cl⁻ stays intact.'] },
        { type: 'prediction', prompt: 'Between K (0.82) and F (3.98), what happens to the valence electron cloud?', options: ['Shared equally', 'Transferred cleanly from K to F forming K⁺ F⁻', 'Transferred from F to K', 'No bond forms'], correctIndex: 1, explanation: 'ΔEN = 3.16 is overwhelmingly ionic, transferring Potassium’s 4s¹ electron to Fluorine.', wrongExplanations: ['Huge ΔEN prevents equal sharing.', 'Fluorine never donates electrons to an alkali metal.', 'Alkali + halogen reacts vigorously.'] },
        { type: 'multiple_choice', prompt: 'Which pair exhibits a pure nonpolar covalent bond?', options: ['N₂', 'CO', 'H₂O', 'MgO'], correctIndex: 0, explanation: 'Identical atoms have ΔEN = 0.', wrongExplanations: ['CO has ΔEN = 0.89.', 'O–H has ΔEN = 1.24.', 'MgO is ionic.'] },
        { type: 'scenario', prompt: 'Why do ionic crystals shatter when struck sharply by a hammer?', options: ['Covalent bonds evaporate', 'Shifting a plane aligns like charges (+ next to +), causing sudden repulsion', 'Magnetic domains flip', 'Nuclei fuse'], correctIndex: 1, explanation: 'Displacing crystal rows by half a unit puts positive ions opposite positive ions, cleaving the crystal.', wrongExplanations: ['Ionic lattices lack directional covalent networks.', 'Not magnetic.', 'Chemical impacts do not trigger nuclear fusion.'] }
      ]
    },
    {
      id: 'che-06', simId: 'che-06-balancing', code: 'CHE-06',
      title: 'Chemical Equation Balancing',
      topicName: 'Atom Conservation & Stoichiometric Coefficients',
      shortDescription: 'Adjust integer coefficients across combustion, synthesis, and redox equations while live molecular scales verify atom balance.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Molecular Atom Balance Lab', is3D: false, motif: 'bars',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['balancing equations', 'lavoisier', 'conservation of mass', 'stoichiometry', 'reactants', 'products'],
      edu: {
        intro: 'Lavoisier’s Law of Conservation of Mass requires that every single atom entering a chemical reaction must reappear on the product side — rearranged, never created or destroyed.',
        objectives: [
          'Count atoms of each element across reactants and products multiplying coefficients × subscripts.',
          'Balance chemical equations by adjusting leading coefficients without altering chemical subscripts.',
          'Verify visual balance scales reach exact equality for every element.'
        ],
        concept: 'Changing a subscript (turning H₂O into H₂O₂) changes the substance itself! Only whole-number stoichiometric coefficients in front of molecules may change until Left Count = Right Count for every element.',
        definitions: [
          { term: 'Coefficient', def: 'Multiplier in front of a formula indicating mole/molecule count.' },
          { term: 'Subscript', def: 'Fixed atom count within one molecule — never edit when balancing!' },
          { term: 'Conservation of Mass', def: 'Total reactant mass equals total product mass in closed reactions.' }
        ],
        formula: 'a A + b B → c C + d D   where   Σ_reactant atoms(X) = Σ_product atoms(X)  ∀ X',
        variables: [
          { symbol: 'Reaction', name: 'Equation Preset', unit: '6 reactions', meaning: 'Combustion, Haber, Thermite, etc.' },
          { symbol: 'a, b, c, d', name: 'Coefficients', unit: '1..10', meaning: 'Integer molecule multipliers' }
        ],
        units: 'Molecules / Moles (mol)',
        workedExample: {
          problem: 'Balance Propane combustion: __C₃H₈ + __O₂ → __CO₂ + __H₂O.',
          steps: [
            'Balance Carbon (3 on left): set CO₂ = 3.',
            'Balance Hydrogen (8 on left): set H₂O = 4 (4×2 = 8 H).',
            'Count right Oxygen: 3×2 + 4×1 = 10 O atoms → set O₂ = 5.'
          ],
          answer: '1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'
        },
        realWorld: ['Rocket fuel oxidizer-to-fuel mass ratios', 'Industrial Haber-Bosch ammonia fertilizer synthesis', 'Catalytic converter exhaust neutralization'],
        mistakes: ['Changing O₂ to O₃ or H₂O to H₂O₂ just to force numbers to match.', 'Forgetting polyatomic parentheses distribute subscripts (e.g., Ca(NO₃)₂ has 6 O atoms).'],
        levels: {
          beginner: 'Keep left and right atom trays equal by turning molecule multipliers up or down.',
          intermediate: 'Balance odd-even O₂ combustion splits cleanly by doubling the hydrocarbon if needed.',
          advanced: 'Solve simultaneous linear atom-conservation matrix systems.'
        },
        guidedExperiment: {
          goal: 'Balance Iron Rusting (Fe + O₂ → Fe₂O₃) and Propane Combustion.',
          steps: [
            'Select Fe + O₂ → Fe₂O₃; inspect the odd-even oxygen mismatch (2 vs 3).',
            'Set Fe₂O₃ = 2 and O₂ = 3 so both sides hold 6 Oxygen atoms, then set Fe = 4.',
            'Switch to Methane/Propane combustion and verify all scales turn green.'
          ],
          observe: 'Least common multiple (2 × 3 = 6) resolves odd-even diatomic splits cleanly.'
        },
        challenge: {
          title: 'Balance Propane Combustion',
          description: 'Balance C₃H₈ + O₂ → CO₂ + H₂O with minimal whole-number coefficients.',
          checkHint: '3 C → 3 CO₂; 8 H → 4 H₂O; total 10 O → 5 O₂.',
          targetSummary: 'Achieve 1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'When balancing Al + O₂ → Al₂O₃, what are the smallest whole-number coefficients?', options: ['2, 3, 1', '4, 3, 2', '2, 2, 1', '1, 3, 2'], correctIndex: 1, explanation: '4 Al + 3 O₂ → 2 Al₂O₃ gives 4 Al and 6 O on both sides.', wrongExplanations: ['2,3,1 gives 6 O vs 3 O.', '2,2,1 leaves 4 O vs 3 O.', '1,3,2 miscounts Al.'] },
        { type: 'conceptual', prompt: 'Why are you never allowed to change chemical subscripts when balancing an equation?', options: ['Subscripts are hard to read', 'Changing subscripts changes the identity of the chemical compound itself', 'It violates energy conservation', 'Coefficients multiply subscripts anyway'], correctIndex: 1, explanation: 'H₂O (water) and H₂O₂ (peroxide) are completely different molecules.', wrongExplanations: ['Readability is not the reason.', 'It changes chemical reality.', 'Changing the formula creates a different reaction.'] },
        { type: 'formula', prompt: 'How many total Oxygen atoms are represented by 3 Ca(NO₃)₂?', options: ['6', '9', '12', '18'], correctIndex: 3, explanation: 'Each NO₃ has 3 O; (NO₃)₂ has 6 O; 3 formula units give 3 × 6 = 18 O.', wrongExplanations: ['6 is per 1 unit.', '9 forgot the ×2.', '12 miscounted nitrate oxygens.'] },
        { type: 'prediction', prompt: 'In balanced C₂H₆ + O₂ → CO₂ + H₂O, what is the integer coefficient for O₂?', options: ['3', '5', '7', '4'], correctIndex: 2, explanation: '2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O (14 O atoms each side).', wrongExplanations: ['3.5 would be fractional, requiring doubling to 7.', '5 balances propane C₃H₈.', '4 leaves too few oxygens.'] },
        { type: 'scenario', prompt: 'If 12 g of carbon reacts completely with 32 g of oxygen in a sealed flask, total mass of CO₂ formed is:', options: ['20 g', '32 g', '44 g', '12 g'], correctIndex: 2, explanation: 'Conservation of mass: 12 g + 32 g = 44 g.', wrongExplanations: ['Mass cannot vanish.', 'Both reactants enter the product.', 'Total mass sums all reactants.'] }
      ]
    },
    {
      id: 'che-07', simId: 'che-07-stoich', code: 'CHE-07',
      title: 'Stoichiometry and Limiting Reagents',
      topicName: 'Mole Ratios & Reaction Yield',
      shortDescription: 'Mix arbitrary mole quantities of two reactants to identify the limiting reagent, leftover excess, and percent yield.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Mole Ratio & Yield Lab', is3D: false, motif: 'bars',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['stoichiometry', 'limiting reagent', 'excess', 'theoretical yield', 'percent yield', 'mole ratio'],
      edu: {
        intro: 'Because chemical reactants combine in fixed molar ratios, the first ingredient to run out — the limiting reagent — caps how much product can form.',
        objectives: [
          'Identify the limiting reagent by comparing available moles divided by stoichiometric coefficient.',
          'Calculate theoretical product yield and exact moles of unreacted excess remaining.',
          'Compute percent yield = (actual / theoretical) × 100%.'
        ],
        concept: 'Think of assembling bicycles: 10 frames and 16 wheels can only build 8 bikes (wheels limit!), leaving 2 extra frames behind. Similarly, in 2 H₂ + O₂ → 2 H₂O, comparing n_H2/2 against n_O2/1 immediately reveals the bottleneck.',
        definitions: [
          { term: 'Limiting Reagent', def: 'Reactant consumed completely first, halting the reaction.' },
          { term: 'Excess Reagent', def: 'Reactant partially left over after the limiting species finishes.' },
          { term: 'Theoretical Yield', def: 'Maximum product predicted by stoichiometry from the limiting reagent.' }
        ],
        formula: 'ξ = min(n_A / ν_A, n_B / ν_B)   |   n_prod = ν_prod · ξ   |   % Yield = (Actual / Theoretical) × 100',
        variables: [
          { symbol: 'n_A, n_B', name: 'Initial moles', unit: 'mol', meaning: 'Starting reactant moles' },
          { symbol: 'Reaction', name: 'Stoichiometry', unit: 'preset', meaning: 'e.g. N₂ + 3H₂ → 2NH₃ or 2H₂ + O₂ → 2H₂O' }
        ],
        units: 'mol, grams (g), % yield',
        workedExample: {
          problem: 'React 5.0 mol H₂ with 4.0 mol O₂ via 2 H₂ + O₂ → 2 H₂O. Find limiting reagent, water formed, and excess O₂.',
          steps: [
            'Reaction extent check: H₂ allows 5.0/2 = 2.5 extents; O₂ allows 4.0/1 = 4.0 extents.',
            'H₂ is smaller (2.5 < 4.0) → H₂ is limiting!',
            'Water formed: 2 × 2.5 = 5.0 mol H₂O.',
            'O₂ consumed: 1 × 2.5 = 2.5 mol → Excess O₂ left = 4.0 − 2.5 = 1.5 mol.'
          ],
          answer: 'Limiting: H₂; Yield: 5.0 mol H₂O; Excess: 1.5 mol O₂'
        },
        realWorld: ['Pharmaceutical synthesis yield optimization', 'Airbag sodium azide gas generation sizing', 'Fuel-air stoichiometric combustion tuning (λ = 1)'],
        mistakes: ['Assuming the reactant with FEWER starting grams or moles is automatically limiting — always divide by stoichiometric coefficient ν!', 'Subtracting product moles directly from reactant moles instead of using molar ratios.'],
        levels: {
          beginner: 'The ingredient that runs out first controls total product and leaves the other waiting.',
          intermediate: 'Test 3:1 Haber ammonia synthesis and track leftover N₂ or H₂.',
          advanced: 'Include non-ideal actual yield % and mass-to-mole conversions.'
        },
        guidedExperiment: {
          goal: 'Switch which reagent limits ammonia production (N₂ + 3 H₂ → 2 NH₃).',
          steps: [
            'Select N₂ + 3H₂ → 2NH₃ with 2 mol N₂ and 4 mol H₂ (H₂ limits!).',
            'Raise H₂ from 4 mol to 6 mol for exact stoichiometric balance (0 excess).',
            'Raise H₂ to 9 mol so N₂ becomes the limiting reagent.'
          ],
          observe: 'At exact ratio 1:3, both reactants fall cleanly to 0.00 mol leftover.'
        },
        challenge: {
          title: 'Zero-Waste Stoichiometry',
          description: 'Produce exactly 6.0 mol NH₃ in N₂ + 3 H₂ → 2 NH₃ with 0.00 mol excess of either reactant.',
          checkHint: '3.0 mol N₂ + 9.0 mol H₂ → 6.0 mol NH₃.',
          targetSummary: 'Produce 6.0 mol NH₃ with 0 excess'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'In 2 H₂ + O₂ → 2 H₂O, mixing 6 mol H₂ with 2 mol O₂ yields how much H₂O?', options: ['6 mol', '4 mol', '2 mol', '8 mol'], correctIndex: 1, explanation: 'O₂ extent = 2/1 = 2; H₂ extent = 6/2 = 3. O₂ limits → 2×2 = 4 mol H₂O.', wrongExplanations: ['6 mol assumes H₂ is limiting.', '2 mol forgot the coefficient 2 on H₂O.', '8 mol adds starting moles.'] },
        { type: 'conceptual', prompt: 'The limiting reagent in a reaction is ALWAYS the reactant with:', options: ['The smallest mass in grams', 'The smallest starting mole count', 'The smallest (available moles ÷ stoichiometric coefficient) ratio', 'The lowest molar mass'], correctIndex: 2, explanation: 'Reaction extent ξ = min(n_i / ν_i) accounts for both moles and stoichiometry.', wrongExplanations: ['Molar mass differs widely between compounds.', 'A 1:3 reaction can make the MORE abundant mole species limiting!', 'Molar mass alone says nothing about quantity.'] },
        { type: 'prediction', prompt: 'A synthesis theoretically yields 40.0 g aspirin, but purification recovers 34.0 g. Percent yield is:', options: ['117%', '85.0%', '68.0%', '34.0%'], correctIndex: 1, explanation: '(34.0 / 40.0) × 100% = 85.0%.', wrongExplanations: ['Actual cannot exceed 100% cleanly.', '68% misdivided.', '34 g is mass, not percentage.'] },
        { type: 'multiple_choice', prompt: 'For N₂ + 3 H₂ → 2 NH₃, mixing 3 mol N₂ and 6 mol H₂ leaves how much excess?', options: ['0 mol excess', '1 mol N₂ left', '3 mol H₂ left', '2 mol N₂ left'], correctIndex: 1, explanation: '6 mol H₂ consumes 2 mol N₂, leaving 3 − 2 = 1 mol N₂.', wrongExplanations: ['Ratio is 3:6 ≠ 1:3.', 'H₂ is limiting, so none remains.', 'Only 2 mol N₂ reacts, leaving 1 mol.'] },
        { type: 'scenario', prompt: 'Why do industrial chemists sometimes add a cheap reactant in slight excess?', options: ['To violate conservation of mass', 'To force expensive limiting reagent toward complete conversion', 'To double molar mass', 'To lower temperature'], correctIndex: 1, explanation: 'Excess cheap reagent ensures none of the costly reagent goes unreacted and shifts equilibrium forward.', wrongExplanations: ['Mass stays conserved.', 'Molar mass is constant.', 'Excess helps yield, not cooling.'] }
      ]
    },
    {
      id: 'che-08', simId: 'che-08-molarity', code: 'CHE-08',
      title: 'Molarity and Solution Dilution',
      topicName: 'Concentrations, Beers Law & Serial Dilution',
      shortDescription: 'Dissolve solute and add solvent to measure molarity M = n/V, absorbance color intensity, and C₁V₁ = C₂V₂ dilutions.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 16, modulesCount: 5, learningLevel: 4.7,
      simulationType: 'Solution & Dilution Flask Lab', is3D: false, motif: 'flask',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#ffe066',
      keywords: ['molarity', 'dilution', 'concentration', 'beer lambert', 'solute', 'solvent'],
      edu: {
        intro: 'Solution chemistry measures concentration in moles per liter (Molarity). Diluting with pure solvent preserves total dissolved solute moles while lowering concentration proportionally.',
        objectives: [
          'Calculate molarity M = moles_solute / Volume_liters.',
          'Apply dilution conservation M₁ V₁ = M₂ V₂ to prepare exact target concentrations.',
          'Relate concentration to optical color absorbance via Beer-Lambert law A = ε b C.'
        ],
        concept: 'Adding water never deletes dissolved solute molecules — it only spreads the same number of solute particles across a larger total volume, lightening solution color proportionally.',
        definitions: [
          { term: 'Molarity (M)', def: 'Moles of dissolved solute per liter of total solution (mol/L).' },
          { term: 'Dilution Law', def: 'M₁ V₁ = M₂ V₂ stating solute moles remain unchanged when solvent is added.' },
          { term: 'Saturation', def: 'Maximum dissolved concentration possible at a given temperature.' }
        ],
        formula: 'M = n / V   |   M₁ V₁ = M₂ V₂   |   A = ε b M (Beer–Lambert)',
        variables: [
          { symbol: 'n', name: 'Solute moles', unit: 'mol', meaning: 'Dissolved substance amount' },
          { symbol: 'V', name: 'Solution volume', unit: 'L', meaning: 'Total liquid volume' }
        ],
        units: 'mol/L (M), mL, L',
        workedExample: {
          problem: 'How much 6.0 M HCl stock solution is needed to prepare 0.50 L of 1.2 M HCl?',
          steps: [
            'M₁ V₁ = M₂ V₂ → 6.0 × V₁ = 1.2 × 0.50 = 0.60 mol.',
            'V₁ = 0.60 / 6.0 = 0.10 L (100 mL), then top up with water to 500 mL.'
          ],
          answer: '100 mL of 6.0 M stock'
        },
        realWorld: ['IV saline electrolyte dosing in hospitals', 'Spectrophotometric blood glucose and water nitrate testing', 'Semiconductor acid etch bath calibration'],
        mistakes: ['Adding 500 mL water to 100 mL stock and thinking final volume is 500 mL — always dilute TO total final mark V₂!', 'Forgetting to convert mL to Liters before dividing n / V.'],
        levels: {
          beginner: 'More solute darkens the flask; more water lightens it while keeping solute count steady.',
          intermediate: 'Solve stock aliquot V₁ needed for precision lab dilutions.',
          advanced: 'Inspect Beer-Lambert optical transmittance T = 10^(-A).'
        },
        guidedExperiment: {
          goal: 'Halve concentration cleanly by doubling flask volume.',
          steps: [
            'Set Solute = 0.80 mol, Volume = 0.40 L → note M = 2.00 M.',
            'Double Volume to 0.80 L and verify Molarity drops exactly in half to 1.00 M.',
            'Compare solute mole counter (stays 0.80 mol) and optical absorbance.'
          ],
          observe: 'Flask color lightens smoothly while total dissolved particles stay constant.'
        },
        challenge: {
          title: 'Prepare 0.50 M Calibration Standard',
          description: 'Prepare a solution with exact molarity M = 0.50 M (± 0.02 M) at Volume ≥ 0.80 L.',
          checkHint: 'For V = 1.00 L, add n = 0.50 mol solute.',
          targetSummary: 'Reach M = 0.50 M at V ≥ 0.80 L'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Dissolving 0.40 mol NaCl into a final solution volume of 200 mL produces molarity:', options: ['0.002 M', '0.50 M', '2.00 M', '80.0 M'], correctIndex: 2, explanation: '200 mL = 0.20 L; M = 0.40 / 0.20 = 2.00 M.', wrongExplanations: ['Forgot mL → L conversion.', 'Inverted fraction.', 'Multiplied instead of dividing.'] },
        { type: 'prediction', prompt: 'You add 300 mL of pure water to 100 mL of 4.0 M CuSO₄. Final concentration is:', options: ['1.33 M', '1.00 M', '3.00 M', '16.0 M'], correctIndex: 1, explanation: 'V₂ = 100 + 300 = 400 mL; M₂ = 4.0 × (100/400) = 1.00 M.', wrongExplanations: ['Forgot to add initial 100 mL to total V₂.', 'Incorrect ratio.', 'Diluting lowers molarity.'] },
        { type: 'conceptual', prompt: 'During dilution with pure solvent, which quantity stays strictly constant?', options: ['Molarity', 'Solution volume', 'Total moles of dissolved solute', 'Density'], correctIndex: 2, explanation: 'Adding pure water adds zero solute, so n_solute = M₁V₁ = M₂V₂ stays conserved.', wrongExplanations: ['Molarity decreases.', 'Volume increases.', 'Density shifts toward pure solvent.'] },
        { type: 'multiple_choice', prompt: 'By Beer–Lambert Law (A = ε b C), doubling concentration in the same cuvette causes optical absorbance A to:', options: ['Halve', 'Double', 'Quadruple', 'Stay same'], correctIndex: 1, explanation: 'Absorbance scales linearly with concentration C.', wrongExplanations: ['Transmittance drops, absorbance rises.', 'Linear relation, not quadratic.', 'More absorber increases absorbance.'] },
        { type: 'scenario', prompt: 'When diluting concentrated sulfuric acid, why must you ALWAYS add acid slowly to water (never water to acid)?', options: ['Water freezes on acid', 'Heat of hydration is strongly exothermic; adding water onto dense acid can flash-boil and splash acid', 'Acid evaporates faster', 'Glass dissolves'], correctIndex: 1, explanation: 'High heat capacity of bulk water absorbs dilution heat safely without splattering concentrated acid.', wrongExplanations: ['Acid dilution releases immense heat.', 'Acid boils much higher than water.', 'Borosilicate glass resists H₂SO₄.'] }
      ]
    },
    {
      id: 'che-09', simId: 'che-09-ph', code: 'CHE-09',
      title: 'Acid-Base pH Simulator',
      topicName: 'Hydronium Equilibria & Weak/Strong Dissociation',
      shortDescription: 'Test strong/weak acids, bases, and concentrations to compute exact pH, pOH, [H⁺], [OH⁻], and universal indicator color.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Logarithmic pH & Ion Meter Lab', is3D: false, motif: 'flask',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#ffe066',
      keywords: ['ph', 'poh', 'hydronium', 'acid', 'base', 'ka', 'indicator', 'logarithmic'],
      edu: {
        intro: 'The pH scale condenses enormous swings in hydrogen-ion concentration across 14 orders of magnitude into a convenient 0–14 logarithmic scale.',
        objectives: [
          'Convert effortlessly between [H⁺], [OH⁻], pH, and pOH at 25 °C.',
          'Contrast complete dissociation of strong acids (HCl) with partial ionization of weak acids (CH₃COOH, Ka).',
          'Recognize that every 1-unit pH drop equals a 10× jump in acidity.'
        ],
        concept: 'Water auto-ionizes so [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ (pH + pOH = 14). Strong acids dissociate 100%, whereas weak acids establish equilibrium [H⁺] ≈ √(Ka · C) with much milder pH at the same molarity.',
        definitions: [
          { term: 'pH', def: '−log₁₀[H₃O⁺]; acidic < 7, neutral = 7, basic > 7 at 25 °C.' },
          { term: 'pOH', def: '−log₁₀[OH⁻] = 14 − pH.' },
          { term: 'Acid Dissociation Constant (Ka)', def: 'Equilibrium ratio [H⁺][A⁻]/[HA] measuring intrinsic acid strength.' }
        ],
        formula: 'pH = −log₁₀[H⁺]   |   [H⁺][OH⁻] = 10⁻¹⁴   |   Weak acid: [H⁺]² + Ka[H⁺] − Ka C = 0',
        variables: [
          { symbol: 'Species', name: 'Acid / Base', unit: '6 presets', meaning: 'HCl, Acetic Acid, Water, NH₃, NaOH, etc.' },
          { symbol: 'C', name: 'Concentration', unit: 'M', meaning: '0.0001 M to 1.0 M' }
        ],
        units: 'pH units, mol/L (M)',
        workedExample: {
          problem: 'Compare the pH of 0.10 M HCl (strong) vs 0.10 M Acetic Acid (Ka = 1.8 × 10⁻⁵).',
          steps: [
            'Strong HCl: [H⁺] = 0.10 M → pH = −log₁₀(0.10) = 1.00.',
            'Weak CH₃COOH: [H⁺] ≈ √(1.8×10⁻⁵ × 0.10) = 1.34 × 10⁻³ M.',
            'pH = −log₁₀(1.34×10⁻³) = 2.87 (nearly 100× fewer H⁺ ions!).'
          ],
          answer: '0.1 M HCl: pH 1.00; 0.1 M Acetic Acid: pH 2.87'
        },
        realWorld: ['Blood plasma bicarbonate buffer (strictly 7.35–7.45)', 'Soil pH crop management and ocean acidification', 'Aquaculture and swimming pool sanitation'],
        mistakes: ['Thinking diluting an acid below 10⁻⁷ M raises pH above 7 — water’s own 10⁻⁷ M auto-ionization keeps ultra-dilute HCl slightly below 7.0!', 'Confusing "concentrated" (high M) with "strong" (high Ka).'],
        levels: {
          beginner: 'Red/orange = acidic (<7), green = neutral (7), blue/violet = basic (>7).',
          intermediate: 'Compare dilution curves of strong vs weak acids across 4 decades of molarity.',
          advanced: 'Inspect exact quadratic solution including water auto-ionization Kw = 10⁻¹⁴.'
        },
        guidedExperiment: {
          goal: 'Verify logarithmic 10× dilution steps and weak-vs-strong contrast.',
          steps: [
            'Select Strong Acid (HCl) at 0.10 M → pH 1.00; dilute to 0.01 M → pH 2.00.',
            'Switch to Weak Acid (Acetic Acid) at 0.10 M → observe pH ≈ 2.87.',
            'Dilute strong HCl down to 10⁻⁸ M and see water keep pH ≈ 6.98 (< 7).'
          ],
          observe: 'Each 10× dilution shifts strong-acid pH by +1.0, whereas weak acids shift only by +0.5 because percent dissociation rises!'
        },
        challenge: {
          title: 'Target Physiological pH',
          description: 'Prepare an ammonia/weak-base solution or concentration yielding pH between 10.5 and 11.2.',
          checkHint: 'Select Weak Base (NH₃) and adjust concentration near 0.05–0.2 M.',
          targetSummary: 'Reach solution pH inside [10.5, 11.2]'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'If solution pH drops from 5.0 to 3.0, hydronium ion concentration [H⁺] has increased by:', options: ['2×', '20×', '100×', '1000×'], correctIndex: 2, explanation: 'Two pH units represent 10² = 100× higher [H⁺].', wrongExplanations: ['pH is base-10 logarithmic, not linear.', 'Each unit is ×10, so two units multiply 10×10.', '1000× is a 3-unit shift.'] },
        { type: 'multiple_choice', prompt: 'What is the pH of a 0.010 M NaOH (strong base) solution at 25 °C?', options: ['2.0', '7.0', '12.0', '10.0'], correctIndex: 2, explanation: '[OH⁻] = 10⁻² → pOH = 2.0 → pH = 14 − 2 = 12.0.', wrongExplanations: ['2.0 is the pOH (and pH of 0.01 M HCl).', 'NaOH is strongly basic.', '10.0 corresponds to 10⁻⁴ M base.'] },
        { type: 'prediction', prompt: 'Adding pure water to 10⁻⁷ M HCl until its concentration is 10⁻⁹ M yields a pH of approximately:', options: ['9.0', '7.0 (just under 7)', '5.0', '1.0'], correctIndex: 1, explanation: 'An acid cannot make water alkaline; water’s own 10⁻⁷ M H⁺ dominates, giving ~6.998.', wrongExplanations: ['pH 9 is alkaline.', 'Diluting cannot drop pH.', '1.0 is concentrated acid.'] },
        { type: 'conceptual', prompt: 'Why is 0.1 M vinegar (acetic acid) safe in salad dressing while 0.1 M HCl burns tissue?', options: ['Vinegar has lower concentration', 'Acetic acid only partially ionizes (~1.3%), leaving far lower [H⁺]', 'HCl is non-aqueous', 'Vinegar is basic'], correctIndex: 1, explanation: 'Small Ka = 1.8×10⁻⁵ leaves most molecules intact rather than freeing H⁺.', wrongExplanations: ['Both are 0.1 M.', 'Both are aqueous solutions.', 'Vinegar has pH ~2.9 (acidic).'] },
        { type: 'scenario', prompt: 'A lake drops from pH 6.5 to 5.5 due to acid rain. Its acidity rose by:', options: ['15%', '2×', '10×', '100×'], correctIndex: 2, explanation: 'A 1.0 pH drop multiplies [H⁺] by 10¹ = 10×.', wrongExplanations: ['Do not compare 5.5/6.5 linearly.', 'Logarithm base is 10, not 2.', '100× requires a 2.0 drop.'] }
      ]
    },
    {
      id: 'che-10', simId: 'che-10-titration', code: 'CHE-10',
      title: 'Acid-Base Titration',
      topicName: 'Equivalence Points & Buffer Regions',
      shortDescription: 'Dispense titrant drop-by-drop from a live burette to plot full S-shaped titration curves and spot indicator color shifts.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Burette & S-Curve Lab', is3D: false, motif: 'flask',
      cover: '#f4f0e6', spine: '#d8d2c3', endpaper: '#ec3d8c',
      keywords: ['titration', 'equivalence point', 'buffer', 'henderson hasselbalch', 'phenolphthalein', 'burette'],
      edu: {
        intro: 'Titration determines unknown solution concentration accurately by adding a calibrated strong titrant until stoichiometric neutralization hits the steep equivalence inflection.',
        objectives: [
          'Distinguish equivalence point (moles acid = moles base) from half-equivalence (pH = pKa).',
          'Compare Strong-Strong (equivalence pH 7.0) vs Weak-Strong (equivalence pH > 7.0) buffer regions.',
          'Select indicators whose transition range matches the steep vertical jump.'
        ],
        concept: 'Before equivalence in a weak-acid titration, conjugate base A⁻ and remaining HA form an analytical buffer obeying Henderson–Hasselbalch. At equivalence, conjugate base hydrolysis sets pH slightly above 7.',
        definitions: [
          { term: 'Equivalence Point', def: 'Exact added volume V_eq where moles titrant = initial analyte moles.' },
          { term: 'Half-Equivalence', def: 'Point V = ½ V_eq where [HA] = [A⁻] and pH equals pKa directly.' },
          { term: 'Endpoint', def: 'Observed indicator color transition signaling completion.' }
        ],
        formula: 'V_eq = (M_a V_a) / M_b   |   pH = pKa + log([A⁻]/[HA])',
        variables: [
          { symbol: 'Analyte', name: 'Flask acid', unit: 'HCl / Acetic', meaning: 'Strong or weak analyte' },
          { symbol: 'M_a', name: 'Analyte Molarity', unit: 'M', meaning: 'Flask concentration' },
          { symbol: 'V_b', name: 'Added NaOH', unit: 'mL', meaning: 'Burette dispensed volume' }
        ],
        units: 'mL, pH, Molarity (M)',
        workedExample: {
          problem: '25.0 mL of 0.10 M Acetic Acid (pKa 4.74) is titrated with 0.10 M NaOH. Find equivalence volume and pH at 12.5 mL.',
          steps: [
            'Moles acid = 0.025 × 0.10 = 0.0025 mol → V_eq = 25.0 mL.',
            'At 12.5 mL (exact half-equivalence), [A⁻] = [HA] → log(1) = 0 → pH = pKa = 4.74.'
          ],
          answer: 'V_eq = 25.0 mL; Half-eq pH = 4.74'
        },
        realWorld: ['Wine acidity & olive oil quality control', 'Pharmaceutical active-ingredient purity assays', 'Municipal wastewater alkalinity testing'],
        mistakes: ['Assuming equivalence ALWAYS occurs at pH = 7.00 — weak acid + strong base finishes alkaline (~8.7)!', 'Overshooting past the vertical cliff because 1 single drop jumps several pH units near V_eq.'],
        levels: {
          beginner: 'Watch the flask abruptly turn pink/magenta right as the steep S-curve passes pH 8.2.',
          intermediate: 'Locate the flat buffer plateau around V_eq / 2 for weak acid vs absent plateau for HCl.',
          advanced: 'Verify exact charge-balance curve [Na⁺] + [H⁺] = [OH⁻] + [A⁻].'
        },
        guidedExperiment: {
          goal: 'Compare HCl vs Acetic Acid titration curves and locate pKa visually.',
          steps: [
            'Select Acetic Acid (25 mL, 0.10 M) with 0.10 M NaOH and run burette from 0 to 40 mL.',
            'Pause near 12.5 mL and confirm pH ≈ 4.74 (buffer zone).',
            'Advance across 25.0 mL and observe phenolphthalein turn bright magenta around pH 8.7.'
          ],
          observe: 'Weak acid starts higher, resists pH change in the buffer plateau, and hits equivalence above pH 7.'
        },
        challenge: {
          title: 'Pinpoint Equivalence Drop',
          description: 'Titrate 25 mL of 0.12 M HCl with 0.10 M NaOH right to within ± 0.5 mL of exact equivalence.',
          checkHint: 'V_eq = (25 × 0.12) / 0.10 = 30.0 mL.',
          targetSummary: 'Stop burette within ± 0.5 mL of V_eq = 30.0 mL'
        }
      },
      quiz: [
        { type: 'formula', prompt: '20 mL of 0.15 M HCl is titrated with 0.10 M NaOH. Volume of NaOH required to reach equivalence is:', options: ['13.3 mL', '20.0 mL', '30.0 mL', '40.0 mL'], correctIndex: 2, explanation: 'M_a V_a = M_b V_b → (0.15 × 20)/0.10 = 30.0 mL.', wrongExplanations: ['Inverted ratio.', 'Only equal if molarities match.', 'Too high.'] },
        { type: 'conceptual', prompt: 'Titrating weak acetic acid with strong NaOH produces an equivalence point pH that is:', options: ['Below 7', 'Exactly 7.00', 'Above 7 (alkaline)', '0'], correctIndex: 2, explanation: 'At equivalence only weak conjugate base CH₃COO⁻ remains, hydrolyzing water to create OH⁻.', wrongExplanations: ['Below 7 occurs for weak base + strong acid.', '7.00 occurs only for strong + strong.', 'Strongly acidic would be before titration.'] },
        { type: 'prediction', prompt: 'Halfway to the equivalence point of a weak acid HA titration, pH equals:', options: ['7.00', 'pKa of HA', '14 − pKa', '0'], correctIndex: 1, explanation: '[HA] = [A⁻] makes log([A⁻]/[HA]) = 0 in Henderson–Hasselbalch.', wrongExplanations: ['Neutral 7 is unrelated to pKa.', '14 − pKa is pKb-related.', 'Never 0 unless pKa=0.'] },
        { type: 'multiple_choice', prompt: 'Why is phenolphthalein (transitions pH 8.2–10.0) preferred over methyl orange (3.1–4.4) for weak acid + strong base?', options: ['It smells better', 'Its transition sits inside the steep equivalence jump around pH 8.7', 'Methyl orange freezes', 'Phenolphthalein measures temperature'], correctIndex: 1, explanation: 'Methyl orange would change color right inside the early buffer zone long before equivalence!', wrongExplanations: ['Selection depends strictly on pH transition overlap.', 'Indicators operate normally in aqueous acid.', 'It is a pH indicator.'] },
        { type: 'scenario', prompt: 'At 0 mL added base vs V_eq/2 in weak acid titration, where is pH least sensitive to adding one extra drop of acid or base?', options: ['At V = 0', 'At V = V_eq/2 (maximum buffer capacity)', 'At V = V_eq', 'At 2 V_eq'], correctIndex: 1, explanation: 'Equal conjugate acid and base concentrations maximize buffer resistance.', wrongExplanations: ['Pure acid shifts quickly on initial addition.', 'Equivalence has minimal resistance (steepest slope!).', 'Excess base simply dilutes.'] }
      ]
    },
    {
      id: 'che-11', simId: 'che-11-gas-laws', code: 'CHE-11',
      title: 'Gas Laws',
      topicName: 'Kinetic Molecular Theory & PV=nRT',
      shortDescription: 'Compress pistons, heat particles, and count wall collisions to test Boyle’s, Charles’s, Gay-Lussac’s, and Ideal Gas Laws.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Kinetic Gas Particle Box Lab', is3D: true, motif: 'flask',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['boyle', 'charles', 'ideal gas', 'pressure', 'kelvin', 'kinetic molecular theory'],
      edu: {
        intro: 'Gases consist of rapidly colliding molecules whose average kinetic energy tracks absolute Kelvin temperature and whose wall impacts create macroscopic pressure.',
        objectives: [
          'Verify Boyle’s inverse law (P ∝ 1/V at const T) and Charles’s direct law (V ∝ T at const P).',
          'Measure RMS molecular speed v_rms = √(3RT/M) across temperature and gas molar mass.',
          'Calculate pressure using PV = nRT with Kelvin temperatures.'
        ],
        concept: 'Halving container volume doubles collision frequency against walls, doubling pressure (Boyle). Heating increases average particle speed, forcing either higher pressure (rigid tank) or expanded volume (free piston).',
        definitions: [
          { term: 'Ideal Gas Law', def: 'PV = nRT linking pressure, volume, moles, and Kelvin temperature.' },
          { term: 'Absolute Zero (0 K)', def: '−273.15 °C where ideal kinetic translational motion ceases.' },
          { term: 'RMS Speed', def: 'Root-mean-square molecular speed √(3RT/M).' }
        ],
        formula: 'P V = n R T   |   (P₁ V₁)/T₁ = (P₂ V₂)/T₂   |   v_rms = √(3RT/M)',
        variables: [
          { symbol: 'V', name: 'Volume', unit: 'L', meaning: 'Chamber volume (1–10 L)' },
          { symbol: 'T', name: 'Temperature', unit: 'K', meaning: 'Absolute temperature (150–600 K)' },
          { symbol: 'n', name: 'Gas moles', unit: 'mol', meaning: 'Particle quantity' }
        ],
        units: 'atm, L, Kelvin (K), R = 0.08206 L·atm/(mol·K)',
        workedExample: {
          problem: '2.0 mol of gas occupies 10.0 L at 300 K. Find pressure P, then compress to 5.0 L at 300 K.',
          steps: [
            'P₁ = nRT/V = 2.0 × 0.08206 × 300 / 10.0 = 4.92 atm.',
            'Halving volume at constant T doubles pressure: P₂ = 9.85 atm.'
          ],
          answer: 'P₁ = 4.92 atm → P₂ = 9.85 atm'
        },
        realWorld: ['Scuba diving tank decompression & Boyle’s lung safety', 'Weather balloons expanding in thin upper atmosphere', 'Internal combustion tire pressure changes in winter'],
        mistakes: ['Plugging degrees Celsius directly into PV = nRT — always convert T(K) = °C + 273.15!', 'Thinking lighter gas molecules move at the same speed as heavy ones at the same T — He races ~2.8× faster than O₂!'],
        levels: {
          beginner: 'Squeeze smaller → higher pressure; heat hotter → faster particle bounce.',
          intermediate: 'Trace hyperbola P vs V curves as moles or Kelvin temperature scale.',
          advanced: 'Compare light (He, 4 g/mol) vs heavy (CO₂, 44 g/mol) collision velocities at equal kinetic energy.'
        },
        guidedExperiment: {
          goal: 'Verify Boyle’s inverse law and kinetic energy dependence on T.',
          steps: [
            'Set n = 1.5 mol, T = 300 K, V = 6.0 L and record P (≈ 6.15 atm).',
            'Cut Volume to 3.0 L and confirm pressure doubles to 12.31 atm.',
            'Double Temperature from 300 K to 600 K at V = 3.0 L and observe pressure double again to 24.62 atm.'
          ],
          observe: 'Wall hit counter and P·V product stay invariant along constant temperature.'
        },
        challenge: {
          title: 'Hit Exact Pressure 10.0 atm',
          description: 'With n = 2.0 mol and V = 5.0 L, adjust Kelvin temperature T to reach P = 10.0 atm (± 0.3 atm).',
          checkHint: 'T = PV/(nR) = 50 / (2 × 0.08206) ≈ 305 K.',
          targetSummary: 'Reach P ≈ 10.0 atm at n=2.0 mol, V=5.0 L'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'If temperature of a sealed rigid aerosol can rises from 27 °C (300 K) to 327 °C (600 K), pressure:', options: ['Rises by ~12×', 'Doubles', 'Halves', 'Stays constant'], correctIndex: 1, explanation: 'P ∝ T(K) at constant volume, so doubling Kelvin doubles pressure.', wrongExplanations: ['Do NOT divide 327/27 in Celsius!', 'Heating increases wall impact momentum.', 'Constant volume forces pressure up.'] },
        { type: 'formula', prompt: 'Compressing a balloon isothermally from 6.0 L at 1.0 atm down to 2.0 L produces pressure:', options: ['0.33 atm', '2.0 atm', '3.0 atm', '12.0 atm'], correctIndex: 2, explanation: 'P₂ = P₁ V₁ / V₂ = 1.0 × 6.0 / 2.0 = 3.0 atm.', wrongExplanations: ['Compressing increases pressure.', 'Volume shrank by 3×, not 2×.', 'Check division vs multiplication.'] },
        { type: 'conceptual', prompt: 'At 300 K, Helium (4 g/mol) and Nitrogen (28 g/mol) in the same room have equal:', options: ['Average molecular speed', 'Average translational kinetic energy', 'Density', 'Effusion rate'], correctIndex: 1, explanation: 'K_avg = (3/2) k_B T depends ONLY on Kelvin temperature!', wrongExplanations: ['Lighter He moves √7 ≈ 2.65× faster.', 'N₂ is 7× denser.', 'He escapes holes 2.65× faster.'] },
        { type: 'multiple_choice', prompt: '1.00 mol of any ideal gas at STP (273.15 K, 1.00 atm) occupies:', options: ['11.2 L', '22.4 L', '24.5 L', '1.00 L'], correctIndex: 1, explanation: 'V = (1)(0.08206)(273.15)/1 = 22.4 L.', wrongExplanations: ['11.2 L is 0.5 mol.', '24.5 L is at 298 K (25 °C).', '1 L is far too small.'] },
        { type: 'scenario', prompt: 'Why do car tires show lower PSI on a cold freezing morning without any air leak?', options: ['Rubber absorbs nitrogen', 'Lower Kelvin T drops molecular speed and wall pressure inside fixed volume', 'Gravity squeezes the tire', 'Oxygen condenses to solid'], correctIndex: 1, explanation: 'Gay-Lussac’s law P ∝ T lowers pressure roughly 3% per 10 °C drop.', wrongExplanations: ['Air moles stay inside.', 'Air cannot solidify at morning temperatures.', 'Gravity didn’t change.'] }
      ]
    },
    {
      id: 'che-12', simId: 'che-12-calorimetry', code: 'CHE-12',
      title: 'Calorimetry and Enthalpy',
      topicName: 'Specific Heat, Thermal Equilibrium & ΔH',
      shortDescription: 'Drop heated metals or exothermic salts into an insulated calorimeter to trace T(t) equilibrium and compute ΔH.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Insulated Calorimeter Lab', is3D: false, motif: 'flask',
      cover: '#f0491f', spine: '#c23612', endpaper: '#141414',
      keywords: ['calorimetry', 'enthalpy', 'specific heat', 'exothermic', 'endothermic', 'q=mcat'],
      edu: {
        intro: 'Calorimetry quantifies heat flow during physical mixing or chemical reactions inside an insulated vessel by tracking temperature shifts of known water mass.',
        objectives: [
          'Calculate sensible heat transfer q = m c ΔT across metals and water.',
          'Find final thermal equilibrium temperature from q_lost + q_gained = 0.',
          'Compute molar reaction enthalpy ΔH = −q_soln / n_reactant for exo- and endothermic salts.'
        ],
        concept: 'Water possesses an exceptionally high specific heat capacity (4.184 J/g·°C), absorbing enormous heat with modest warming. When a reaction releases heat (ΔH < 0), the surrounding solution warms up.',
        definitions: [
          { term: 'Specific Heat (c)', def: 'Joules needed to raise 1 gram of substance by 1 °C.' },
          { term: 'Exothermic (ΔH < 0)', def: 'Process releasing heat energy into the solution (T_water rises).' },
          { term: 'Endothermic (ΔH > 0)', def: 'Process absorbing heat from the solution (T_water cools).' }
        ],
        formula: 'q = m c ΔT   |   m₁ c₁ (T_f − T₁) + m₂ c₂ (T_f − T₂) = 0   |   ΔH = −q_cal / n',
        variables: [
          { symbol: 'Sample', name: 'Hot metal / Salt', unit: 'type', meaning: 'Cu, Fe, Al, CaCl₂ (exo), NH₄NO₃ (endo)' },
          { symbol: 'm_s', name: 'Sample mass', unit: 'g', meaning: 'Added mass' },
          { symbol: 'T_s', name: 'Initial sample T', unit: '°C', meaning: 'Starting metal temperature' },
          { symbol: 'm_w', name: 'Water mass', unit: 'g', meaning: 'Calorimeter bath volume' }
        ],
        units: 'Joule (J), kJ/mol, °C, J/(g·°C)',
        workedExample: {
          problem: 'A 100 g block of Copper (c = 0.385 J/g°C) at 95 °C drops into 200 g water (c = 4.184) at 20 °C. Find final T_f.',
          steps: [
            'Heat balance: 100(0.385)(T_f − 95) + 200(4.184)(T_f − 20) = 0.',
            '38.5 T_f − 3657.5 + 836.8 T_f − 16736 = 0 → 875.3 T_f = 20393.5.',
            'T_f = 23.30 °C.'
          ],
          answer: 'T_f = 23.30 °C (water absorbs large heat with small ΔT)'
        },
        realWorld: ['Instant cold packs (NH₄NO₃) and hot packs (CaCl₂)', 'Bomb calorimetry determining food Calorie nutrition labels', 'Thermal battery cooling design'],
        mistakes: ['Thinking final equilibrium temperature is halfway between T_metal and T_water — water’s high c keeps T_f near water’s start!', 'Getting the sign of ΔH backward: when thermometer rises, q_soln > 0 so ΔH_rxn is NEGATIVE!'],
        levels: {
          beginner: 'Hot objects cool down while water warms gently until both settle at the same temperature.',
          intermediate: 'Compare Aluminum (c=0.897) vs Copper (c=0.385) heating power on water.',
          advanced: 'Switch to chemical dissolution salts to compute kJ/mol enthalpy ΔH directly from ΔT.'
        },
        guidedExperiment: {
          goal: 'Compare high-c Aluminum vs low-c Copper and test endothermic cooling.',
          steps: [
            'Drop 80 g Copper (95 °C) into 150 g water (22 °C) and record T_f.',
            'Switch to 80 g Aluminum (95 °C, c=0.897) and observe significantly higher T_f.',
            'Switch Sample to NH₄NO₃ (cold pack salt) and watch water temperature drop sharply.'
          ],
          observe: 'Aluminum carries over twice the thermal energy per gram per degree as Copper.'
        },
        challenge: {
          title: 'Design a 10 °C Instant Cold Pack',
          description: 'Dissolve enough Ammonium Nitrate (NH₄NO₃) into 100 g of 22 °C water to cool it to ≤ 12.0 °C.',
          checkHint: 'With ΔH_soln = +25.7 kJ/mol (80 g/mol), ~14–16 g drops 100 g water by > 10 °C.',
          targetSummary: 'Cool 100 g water from 22 °C to ≤ 12.0 °C using NH₄NO₃'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'Equal 50 g cubes of Iron (c=0.45) and Aluminum (c=0.90) both at 100 °C drop into separate identical 20 °C water cups. Which cup finishes warmer?', options: ['Iron cup', 'Aluminum cup', 'Exact tie', 'Both freeze'], correctIndex: 1, explanation: 'Aluminum holds twice the specific heat capacity per gram, releasing more Joules per degree cooled.', wrongExplanations: ['Iron holds less heat energy per degree.', 'Higher c transfers more energy.', 'Hot metals heat water.'] },
        { type: 'conceptual', prompt: 'In an insulated coffee-cup calorimeter, dissolving salt X causes water temperature to drop by 6 °C. Reaction ΔH is:', options: ['Negative (exothermic)', 'Positive (endothermic)', 'Zero', 'Infinite'], correctIndex: 1, explanation: 'The reaction absorbed thermal energy from the water, so ΔH_rxn > 0.', wrongExplanations: ['Exothermic reactions warm the water.', 'Temperature changed, so heat transferred.', 'Finite energy change.'] },
        { type: 'formula', prompt: 'How much heat is required to warm 250 g of water (c = 4.184 J/g°C) from 20 °C to 60 °C?', options: ['41.8 kJ', '10.5 kJ', '62.8 kJ', '418 J'], correctIndex: 0, explanation: 'q = 250 × 4.184 × (60−20) = 41,840 J ≈ 41.8 kJ.', wrongExplanations: ['Forgot ΔT=40 factor.', 'Used T=60 instead of ΔT=40.', 'Forgot factor of 1000.'] },
        { type: 'multiple_choice', prompt: 'A student mixes 100 g water at 80 °C with 100 g water at 20 °C. Ignoring cup heat, final temperature is:', options: ['35 °C', '50 °C', '60 °C', '65 °C'], correctIndex: 1, explanation: 'Equal mass and identical specific heat average cleanly: (80+20)/2 = 50 °C.', wrongExplanations: ['Masses are equal.', 'No heat is biased either way.', 'Simple mean applies when mc matches.'] },
        { type: 'scenario', prompt: 'Why do coastal cities have milder summer/winter swings than inland deserts?', options: ['Sand reflects sunlight completely', 'Ocean water’s massive specific heat stores and buffers enormous thermal energy', 'Salt absorbs wind', 'Altitude differences'], correctIndex: 1, explanation: 'Water (4.184 J/g°C) takes ~5× more energy per gram to heat up or cool down than rock/sand (~0.8).', wrongExplanations: ['Sand actually heats up very rapidly.', 'Salinity minimally lowers c compared to water itself.', 'Same coastal altitude.'] }
      ]
    },
    {
      id: 'che-13', simId: 'che-13-kinetics', code: 'CHE-13',
      title: 'Chemical Reaction Kinetics',
      topicName: 'Collision Theory, Arrhenius & Activation Energy',
      shortDescription: 'Adjust temperature, activation barrier E_a, and catalyst pathways to watch collision rates and concentration decay curves.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Collision & Arrhenius Kinetics Lab', is3D: false, motif: 'calculus',
      cover: '#b9b7b2', spine: '#8f8d88', endpaper: '#f0491f',
      keywords: ['kinetics', 'arrhenius', 'activation energy', 'catalyst', 'rate constant', 'half life'],
      edu: {
        intro: 'Chemical kinetics explains how fast reactions proceed — governed not by thermodynamic ΔH, but by the activation energy barrier E_a and molecular collision frequency.',
        objectives: [
          'Read activation barrier E_a and enthalpy ΔH from reaction coordinate diagrams.',
          'Quantify exponential rate boost from temperature and catalyst lowering of E_a via Arrhenius law.',
          'Track reactant [A](t) decay across zero-, first-, and second-order rate profiles.'
        ],
        concept: 'Molecules must collide with sufficient kinetic energy (E ≥ E_a) and proper orientation to react. Raising temperature exponentially swells the Maxwell-Boltzmann tail exceeding E_a, while catalysts open an alternate lower-E_a route without changing overall ΔH.',
        definitions: [
          { term: 'Activation Energy (E_a)', def: 'Minimum energy barrier required for reactants to reach the transition state.' },
          { term: 'Catalyst', def: 'Agent accelerating reaction by lowering E_a while remaining unconsumed.' },
          { term: 'Rate Constant (k)', def: 'Temperature-sensitive proportionality factor k = A e^(−E_a/RT).' }
        ],
        formula: 'k = A exp(−E_a / RT)   |   1st-order: [A](t) = [A]₀ e^(−kt),  t_½ = ln(2)/k',
        variables: [
          { symbol: 'T', name: 'Temperature', unit: 'K', meaning: '250–600 K' },
          { symbol: 'E_a', name: 'Activation Energy', unit: 'kJ/mol', meaning: 'Transition barrier height' },
          { symbol: 'Catalyst', name: 'Catalyst toggle', unit: 'on/off', meaning: 'Lowers barrier by ~18 kJ/mol' }
        ],
        units: 'kJ/mol, K, s⁻¹, mol/(L·s)',
        workedExample: {
          problem: 'A first-order decay has k = 0.035 s⁻¹ at 300 K. Find half-life t_½ and time for 75% decay.',
          steps: [
            't_½ = ln(2) / 0.035 = 0.693 / 0.035 = 19.8 s.',
            '75% decayed leaves 25% = (½)², which takes exactly two half-lives = 2 × 19.8 = 39.6 s.'
          ],
          answer: 't_½ = 19.8 s; 75% decay = 39.6 s'
        },
        realWorld: ['Platinum/rhodium catalytic converters oxidizing CO', 'Refrigerating food to slow microbial enzyme kinetics', 'Industrial ammonia catalysis (Fe catalyst at 450 °C)'],
        mistakes: ['Thinking a catalyst alters equilibrium yield or overall ΔH — it lowers BOTH forward and reverse barriers equally, reaching the same equilibrium faster!', 'Confusing rate constant k with reaction rate r = k[A].'],
        levels: {
          beginner: 'Heating makes molecules slam harder; catalysts carve a lower tunnel through the mountain.',
          intermediate: 'Compare catalyzed vs uncatalyzed Arrhenius rate factors at 300 K.',
          advanced: 'Inspect ln(k) vs 1/T Arrhenius slope −E_a/R and first-order exponential decay.'
        },
        guidedExperiment: {
          goal: 'Compare raising temperature vs adding a catalyst.',
          steps: [
            'Run at T = 300 K, E_a = 55 kJ/mol, Catalyst = Off and record reaction half-time.',
            'Toggle Catalyst = On (lowering E_a) and watch rate skyrocket at constant 300 K.',
            'Toggle Catalyst Off and raise T to 420 K to achieve comparable speed.'
          ],
          observe: 'Both lowering E_a and raising T increase the fraction e^(−E_a/RT) of reactive collisions exponentially.'
        },
        challenge: {
          title: 'Sub-10s Catalytic Conversion',
          description: 'Bring first-order half-life t_½ below 8.0 seconds while keeping temperature ≤ 330 K.',
          checkHint: 'Turn Catalyst ON and lower E_a or nudge T toward 330 K.',
          targetSummary: 'Achieve t_½ < 8.0 s at T ≤ 330 K'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Adding a catalyst to a reversible reaction changes:', options: ['Overall reaction ΔH', 'Equilibrium constant K_eq', 'Forward AND reverse activation energies E_a downward equally', 'Only the forward barrier'], correctIndex: 2, explanation: 'Catalysts stabilize the transition state, lowering both forward and reverse barriers by the same ΔE.', wrongExplanations: ['Reactant and product energies stay identical.', 'K_eq = k_f/k_r remains invariant.', 'Must affect both directions identically by microscopic reversibility.'] },
        { type: 'formula', prompt: 'A first-order reaction has half-life 12 minutes. After 36 minutes, what fraction of initial reactant remains?', options: ['1/3', '1/4', '1/8', '0'], correctIndex: 2, explanation: '36 / 12 = 3 half-lives → (1/2)³ = 1/8.', wrongExplanations: ['Exponential decay halves repeatedly, not 1/n.', '1/4 is 24 minutes.', 'First-order decay approaches zero asymptotically.'] },
        { type: 'prediction', prompt: 'Why does a 10 °C temperature jump from 298 K to 308 K often roughly double reaction speed even though average molecular speed rises less than 2%?', options: ['Molecules grow bigger', 'The high-energy exponential tail exceeding E_a grows drastically', 'Catalysts appear naturally', 'Gravity increases'], correctIndex: 1, explanation: 'k ∝ exp(−E_a/RT) magnifies tiny T changes in the Boltzmann tail above the barrier.', wrongExplanations: ['Size stays fixed.', 'No new species appears.', 'Gravity plays no role.'] },
        { type: 'multiple_choice', prompt: 'On an Arrhenius plot of ln(k) versus 1/T, the slope of the line equals:', options: ['E_a', '−E_a / R', 'R / E_a', 'ln(A)'], correctIndex: 1, explanation: 'ln k = ln A − (E_a/R)(1/T), linear slope = −E_a/R.', wrongExplanations: ['Missing −1/R.', 'Inverted.', 'ln A is the y-intercept.'] },
        { type: 'scenario', prompt: 'Diamond is thermodynamically less stable than graphite at room pressure, yet diamonds do not turn into pencil lead over a human lifetime because:', options: ['ΔH is infinite', 'Activation energy E_a for carbon lattice rearrangement is enormous at 298 K', 'Diamonds lack entropy', 'Graphite is denser'], correctIndex: 1, explanation: 'Kinetics controls rate! Immense E_a traps diamond kinetically.', wrongExplanations: ['ΔG is slightly negative.', 'Graphite has normal entropy.', 'Diamond is denser (3.5 vs 2.2 g/cm³).'] }
      ]
    },
    {
      id: 'che-14', simId: 'che-14-equilibrium', code: 'CHE-14',
      title: 'Chemical Equilibrium',
      topicName: 'Le Chatelier Principle & Q vs K',
      shortDescription: 'Perturb reversible N₂O₄ ⇌ 2 NO₂ and Haber ammonia equilibria with pressure, temperature, and concentration shocks.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Reversible Equilibrium Shift Lab', is3D: false, motif: 'calculus',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['equilibrium', 'le chatelier', 'reaction quotient', 'haber', 'no2', 'reversible'],
      edu: {
        intro: 'Dynamic equilibrium occurs when forward and reverse reaction rates equalize, holding concentrations steady until an external stress triggers a Le Chatelier counter-shift.',
        objectives: [
          'Compare reaction quotient Q against equilibrium constant K to predict shift direction.',
          'Predict Le Chatelier responses to added species, volume compression, and heating.',
          'Recognize that ONLY temperature changes the numerical value of K.'
        ],
        concept: 'Equilibrium is NOT static — forward and reverse molecules continually react at identical rates (r_f = r_r). If pressure increases by shrinking volume, the system shifts toward fewer gas moles; if heated, endothermic direction is favored.',
        definitions: [
          { term: 'Equilibrium Constant (K)', def: 'Ratio of product activities to reactant activities at equilibrium.' },
          { term: 'Reaction Quotient (Q)', def: 'Current instantaneous concentration ratio; Q < K shifts right, Q > K shifts left.' },
          { term: 'Le Chatelier’s Principle', def: 'A perturbed equilibrium shifts partially to oppose the imposed change.' }
        ],
        formula: 'Q = [NO₂]² / [N₂O₄]   |   ΔG° = −RT ln K   |   N₂O₄ (colorless) + 57 kJ ⇌ 2 NO₂ (brown)',
        variables: [
          { symbol: 'T', name: 'Temperature', unit: 'K', meaning: '260–420 K (changes K!)' },
          { symbol: 'V', name: 'Container volume', unit: 'L', meaning: '0.5–4.0 L (pressure stress)' },
          { symbol: 'Inject', name: 'Species shock', unit: 'button', meaning: 'Pulse reactant or product' }
        ],
        units: 'mol/L (M), atm, K',
        workedExample: {
          problem: 'In N₂O₄(g) + heat ⇌ 2 NO₂(g), what happens if you compress container volume by half AND raise temperature?',
          steps: [
            'Shrinking volume raises pressure → favors side with FEWER gas moles (left: 1 mol N₂O₄ vs 2 mol NO₂).',
            'Raising T supplies heat → favors endothermic side (right: brown NO₂).',
            'Net result depends on magnitude, demonstrating competing thermodynamic vs pressure stresses.'
          ],
          answer: 'Compression shifts left; heating shifts right & increases K'
        },
        realWorld: ['Industrial Haber process maximizing NH₃ yield at 200 atm', 'Hemoglobin O₂ binding in lungs vs releasing in muscles', 'Carbonated soda CO₂ fizz when opening bottle pressure'],
        mistakes: ['Thinking adding a solid reactant (e.g. CaCO₃) shifts gas equilibrium — pure solids have activity = 1!', 'Believing pressure changes alter K_c — only Temperature alters K!'],
        levels: {
          beginner: 'Heat pushes toward heat-absorbing side; squeezing pushes toward fewer gas molecules.',
          intermediate: 'Watch brown NO₂ gas darken on heating and pale when compressed.',
          advanced: 'Track Q(t) relaxing exponentially back onto temperature-shifted K(T) via van ’t Hoff equation.'
        },
        guidedExperiment: {
          goal: 'Observe color and Q-vs-K relaxation under pressure and thermal stress.',
          steps: [
            'Run N₂O₄ ⇌ 2 NO₂ at 300 K until Q = K.',
            'Raise Temperature to 380 K and watch colorless N₂O₄ convert into deep amber NO₂ as K climbs.',
            'Cut Volume in half to force gas back toward N₂O₄ (fewer gas moles) while K stays unchanged.'
          ],
          observe: 'Volume compression spikes Q > K momentarily, driving reverse reaction until Q returns to the exact same K.'
        },
        challenge: {
          title: 'Maximize Brown NO₂ Fraction',
          description: 'Shift equilibrium so NO₂ accounts for ≥ 75% of equilibrium moles.',
          checkHint: 'Raise temperature high and expand container volume large.',
          targetSummary: 'Shift N₂O₄ ⇌ 2 NO₂ to ≥ 75% NO₂ fraction'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'In the exothermic Haber process N₂ + 3 H₂ ⇌ 2 NH₃ + heat, which combination increases equilibrium yield of NH₃?', options: ['Low pressure, high temperature', 'High pressure, lower temperature', 'Adding Helium gas at constant volume', 'Adding a strong catalyst'], correctIndex: 1, explanation: 'High P favors 2 gas moles over 4; lower T shifts toward the exothermic side.', wrongExplanations: ['Low P and high T shift backward to reactants.', 'Inert gas at fixed V leaves partial pressures untouched.', 'Catalysts speed arrival without shifting K.'] },
        { type: 'conceptual', prompt: 'At dynamic equilibrium, which statement is ALWAYS true?', options: ['[Reactants] = [Products]', 'Forward rate equals reverse rate', 'All molecular collisions stop', 'ΔG° = 0'], correctIndex: 1, explanation: 'Dynamic equilibrium balances forward and reverse rates (r_f = r_r), NOT equal concentrations.', wrongExplanations: ['K can be 10⁵ or 10⁻⁵.', 'Reactions continue vigorously in both directions.', 'Instantaneous ΔG = 0, not standard ΔG°.'] },
        { type: 'formula', prompt: 'If Q = 4.5 and K = 12.0 at current conditions, which way does the reaction proceed spontaneously?', options: ['Reverse (toward reactants)', 'Forward (toward products)', 'No net shift', 'Stops permanently'], correctIndex: 1, explanation: 'Q < K means too few products exist relative to equilibrium, so forward reaction dominates.', wrongExplanations: ['Reverse occurs when Q > K.', 'No shift only when Q = K.', 'Systems relax toward K.'] },
        { type: 'multiple_choice', prompt: 'Which single variable is capable of changing the numerical value of equilibrium constant K?', options: ['Pressure', 'Volume', 'Catalyst', 'Temperature'], correctIndex: 3, explanation: 'Van ’t Hoff relation links K directly to ΔH° and T; concentration/pressure/catalysts leave K unchanged.', wrongExplanations: ['Pressure changes Q momentarily, not K.', 'Volume changes Q, not K.', 'Catalysts alter k_f and k_r equally.'] },
        { type: 'scenario', prompt: 'Opening a warm soda bottle triggers rapid fizzing (CO₂(aq) ⇌ CO₂(g)) mainly because:', options: ['Dropping pressure above liquid releases dissolved CO₂', 'Bottle plastic attracts CO₂', 'Sugar converts to CO₂', 'Light breaks CO₂'], correctIndex: 0, explanation: 'Henry’s Law / Le Chatelier responds to sharp CO₂ partial-pressure drop by escaping to gas.', wrongExplanations: ['Gas solubility depends on pressure and temperature.', 'No chemical reaction makes new gas.', 'Purely physical phase equilibrium.'] }
      ]
    },
    {
      id: 'che-15', simId: 'che-15-redox', code: 'CHE-15',
      title: 'Redox Reactions and Electrochemistry',
      topicName: 'Galvanic Cells, Electron Flow & Nernst Equation',
      shortDescription: 'Wire half-cells of Zn, Cu, Fe, Ag, and Mg with a salt bridge to measure cell voltage E_cell, anode loss, and cathode plating.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Galvanic Cell & Voltmeter Lab', is3D: false, motif: 'circuit',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['redox', 'galvanic cell', 'anode', 'cathode', 'nernst', 'salt bridge', 'reduction potential'],
      edu: {
        intro: 'Galvanic cells harvest spontaneous oxidation-reduction electron transfer through an external wire, turning chemical energy directly into electrical voltage.',
        objectives: [
          'Identify Anode (oxidation, mass loss) and Cathode (reduction, metal plating) using E° tables.',
          'Compute standard cell potential E°_cell = E°_cathode − E°_anode.',
          'Predict concentration effects on voltage using the Nernst equation.'
        ],
        concept: 'Electrons always flow through the wire from the more reactive metal (lower reduction potential E°, Anode) to the stronger oxidizer (higher E°, Cathode), while salt-bridge ions migrate internally to prevent charge buildup.',
        definitions: [
          { term: 'Anode (Oxidation)', def: 'Electrode losing electrons (An Ox); mass slowly dissolves as cations.' },
          { term: 'Cathode (Reduction)', def: 'Electrode gaining electrons (Red Cat); aqueous cations plate onto it.' },
          { term: 'Salt Bridge', def: 'Ion-conducting tube (KNO₃) balancing charge between half-cells.' }
        ],
        formula: 'E°_cell = E°_red(cathode) − E°_red(anode)   |   E_cell = E°_cell − (0.0592/n) log₁₀ Q',
        variables: [
          { symbol: 'Left Half-Cell', name: 'Metal A / Ion', unit: 'E° (V)', meaning: 'Mg (-2.37), Zn (-0.76), Fe (-0.44), Cu (+0.34), Ag (+0.80)' },
          { symbol: 'Right Half-Cell', name: 'Metal B / Ion', unit: 'E° (V)', meaning: 'Second half-cell' },
          { symbol: '[Ion L/R]', name: 'Molarities', unit: 'M', meaning: '0.01–2.0 M Nernst tuning' }
        ],
        units: 'Volts (V), Faradays (96,485 C/mol), kJ/mol',
        workedExample: {
          problem: 'Calculate E°_cell for the Daniell cell: Zn(s) | Zn²⁺(1M) || Cu²⁺(1M) | Cu(s). (E°_Cu = +0.34 V, E°_Zn = −0.76 V)',
          steps: [
            'Cu²⁺ has higher E° (+0.34 > −0.76) → Cu is Cathode (reduced).',
            'Zn is Anode (oxidized).',
            'E°_cell = +0.34 − (−0.76) = +1.10 V.'
          ],
          answer: '+1.10 V (electrons flow Zn → Cu)'
        },
        realWorld: ['Lithium-ion & lead-acid rechargeable batteries', 'Sacrificial Zinc anodes protecting ship hulls from rust', 'Breathalyzer ethanol fuel cells & pH electrodes'],
        mistakes: ['Multiplying E° by stoichiometric coefficients — voltage is an INTENSIVE potential per Coulomb and is NEVER multiplied!', 'Thinking electrons swim through the salt bridge — electrons flow ONLY through the external metal wire while spectator ions cross the bridge!'],
        levels: {
          beginner: 'An Ox / Red Cat: electrons leave the anode and plate fresh metal onto the cathode.',
          intermediate: 'Build high-voltage Mg–Ag cells (> 3 V) and inspect dead-battery equilibrium as ions shift.',
          advanced: 'Calculate ΔG° = −n F E°_cell and observe Nernst voltage gain when raising cathode ion molarity.'
        },
        guidedExperiment: {
          goal: 'Compare Daniell cell voltage against a high-voltage Magnesium–Silver battery and test salt bridge removal.',
          steps: [
            'Pair Zn (left) with Cu (right) at 1.0 M each and confirm +1.10 V.',
            'Switch to Mg (−2.37 V) and Ag (+0.80 V) to measure +3.17 V.',
            'Remove the Salt Bridge toggle and watch current and voltage drop to 0 V immediately.'
          ],
          observe: 'Without the salt bridge neutralizing half-cell charges, electron flow instantly stalls.'
        },
        challenge: {
          title: 'Build a > 2.50 V Battery',
          description: 'Select two compatible half-cells and concentrations generating E_cell ≥ 2.50 V.',
          checkHint: 'Pair Mg (−2.37 V) with Cu (+0.34 V) or Ag (+0.80 V).',
          targetSummary: 'Assemble galvanic cell producing E_cell ≥ 2.50 V'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Given E°(Ag⁺/Ag) = +0.80 V and E°(Fe²⁺/Fe) = −0.44 V, standard galvanic cell voltage is:', options: ['+0.36 V', '+1.24 V', '−1.24 V', '+2.04 V'], correctIndex: 1, explanation: 'E°_cell = +0.80 − (−0.44) = +1.24 V.', wrongExplanations: ['You added instead of subtracting anode E°.', 'Spontaneous galvanic cells have E_cell > 0.', 'Never double E° for 2 Ag⁺ stoichiometry!'] },
        { type: 'conceptual', prompt: 'In a running Zn/Cu galvanic battery, what physically crosses the salt bridge?', options: ['Free electrons', 'Metallic zinc atoms', 'Inert electrolyte cations and anions (e.g. K⁺ and NO₃⁻)', 'Protons only'], correctIndex: 2, explanation: 'Ions migrate through the wet bridge to keep both beakers electrically neutral while electrons travel through the wire.', wrongExplanations: ['Electrons cannot travel through aqueous solution.', 'Solid electrodes stay in their beakers.', 'Salt bridge uses dissolved salt ions.'] },
        { type: 'prediction', prompt: 'As a Zn/Cu Daniell cell discharges for several hours, the Copper cathode mass:', options: ['Decreases as it dissolves', 'Increases as Cu²⁺ plates onto it', 'Remains strictly constant', 'Turns into Zinc'], correctIndex: 1, explanation: 'Reduction Cu²⁺ + 2e⁻ → Cu(s) deposits solid copper onto the cathode.', wrongExplanations: ['The anode (Zn) dissolves and loses mass.', 'Plating adds copper atoms.', 'Elements do not transmute.'] },
        { type: 'multiple_choice', prompt: 'Doubling the coefficients of a half-reaction causes its standard reduction potential E° to:', options: ['Double', 'Halve', 'Square', 'Remain completely unchanged'], correctIndex: 3, explanation: 'Electric potential (J/C) is an intensive property independent of sample scale.', wrongExplanations: ['ΔG° doubles, E° does not.', 'Potential stays constant.', 'Never square E°.'] },
        { type: 'scenario', prompt: 'Why do ship engineers bolt blocks of Magnesium or Zinc onto steel ship hulls?', options: ['To strengthen armor plating', 'Lower E° sacrificial anodes oxidize preferentially, protecting iron steel from rust', 'To attract fish', 'For hydrodynamic lift'], correctIndex: 1, explanation: 'Cathodic protection turns the steel hull into a protected cathode while Zinc corrodes first.', wrongExplanations: ['Zinc bolts are too sparse for structural strength.', 'Corrosion electrochemistry.', 'Zero lift role.'] }
      ]
    },
    {
      id: 'che-16', simId: 'che-16-organic', code: 'CHE-16',
      title: 'Organic Chemistry and Functional Groups',
      topicName: 'Functional Groups, IUPAC & Isomers',
      shortDescription: 'Assemble and rotate 3D organic molecules across alcohols, aldehydes, ketones, carboxylic acids, esters, and amines.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Organic Functional Explorer', is3D: true, motif: 'molecule',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#efe6d4',
      keywords: ['organic chemistry', 'functional group', 'alkane', 'alcohol', 'carboxylic acid', 'ester', 'isomer', 'iupac'],
      edu: {
        intro: 'Carbon’s tetravalent versatility lets organic skeletons carry specific reactive motifs — functional groups — that predict reactivity, boiling point, and biological function.',
        objectives: [
          'Identify hydroxyl, carbonyl, carboxyl, ester, amide, amine, and phenyl groups in 3D.',
          'Trace carbon hybridization (sp³ tetrahedral, sp² planar, sp linear) inside real molecules.',
          'Predict hydrogen bonding and boiling-point rankings across functional families.'
        ],
        concept: 'Carbon always forms 4 bonds in neutral organic molecules. Swapping just one functional group on a 2-carbon chain flips non-polar ethane gas (−89 °C BP) into hydrogen-bonded ethanol liquid (+78 °C) or sour acetic acid (+118 °C).',
        definitions: [
          { term: 'Hydroxyl (–OH)', def: 'Alcohol group capable of hydrogen bonding.' },
          { term: 'Carbonyl (C=O)', def: 'Polar sp² carbon-oxygen double bond central to aldehydes and ketones.' },
          { term: 'Carboxyl (–COOH)', def: 'Weakly acidic group combining carbonyl + hydroxyl.' }
        ],
        formula: 'DBE = C + 1 − (H + X − N)/2   (Degrees of Unsaturation / Rings + π)',
        variables: [
          { symbol: 'Family', name: 'Functional Group', unit: '8 families', meaning: 'Alkane, Alkene, Alcohol, Aldehyde, Ketone, Acid, Ester, Amine' },
          { symbol: 'Chain', name: 'Carbon count', unit: '1–5 C', meaning: 'Backbone carbon length' }
        ],
        units: 'Bond lengths (Å), BP (°C), IUPAC naming',
        workedExample: {
          problem: 'Rank Propane (C₃H₈), Propanal (C₃H₆O), and Propan-1-ol (C₃H₈O) by boiling point.',
          steps: [
            'Propane has only weak London dispersion → lowest BP (−42 °C).',
            'Propanal has polar C=O dipole–dipole attraction → middle BP (+49 °C).',
            'Propan-1-ol forms strong O–H···O hydrogen bonds → highest BP (+97 °C).'
          ],
          answer: 'Propane < Propanal < Propan-1-ol'
        },
        realWorld: ['Aspirin (acetylsalicylic acid ester) & Ibuprofen pharmacology', 'Fruit aroma esters (isoamyl acetate = banana scent)', 'Nylon polyamide and PET polyester materials'],
        mistakes: ['Confusing an internal Ketone (R–CO–R′) with a terminal Aldehyde (R–CHO).', 'Drawing a 5-bonded pentavalent "Texas carbon" — carbon strictly caps at 4 bonds!'],
        levels: {
          beginner: 'Spot the colored heteroatoms (red O, blue N) controlling molecule smell, acidity, and boiling point.',
          intermediate: 'Compare 3D planar sp² carbonyl corners (120°) against tetrahedral sp³ alkane kinks (109.5°).',
          advanced: 'Compute Degrees of Unsaturation (DBE) and inspect constitutional isomer pairs.'
        },
        guidedExperiment: {
          goal: 'Compare 3D geometry and intermolecular forces across Carbon-3 derivatives.',
          steps: [
            'Select Functional Group = Alkane (Chain 3 → Propane) and inspect tetrahedral sp³ geometry.',
            'Switch to Alcohol (Propan-1-ol) and Carboxylic Acid (Propanoic acid) noting boiling point surge.',
            'Switch to Ester / Benzene ring to inspect planar conjugated sp² geometry.'
          ],
          observe: 'Hydrogen-bond donors (–OH, –COOH) boost boiling points by >100 °C over matching alkanes.'
        },
        challenge: {
          title: 'Construct an Aromatic or Carboxylic Motif',
          description: 'Build an organic molecule containing a Carboxylic Acid (–COOH) group with 3 carbons (Propanoic acid).',
          checkHint: 'Select Carboxylic Acid family and Chain length 3.',
          targetSummary: 'Inspect 3-carbon Carboxylic Acid (Propanoic acid)'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which functional group contains a Carbonyl (C=O) bonded directly to a Hydroxyl (–OH)?', options: ['Ester', 'Ketone', 'Carboxylic Acid', 'Ether'], correctIndex: 2, explanation: '–C(=O)–OH defines carboxylic acids.', wrongExplanations: ['Esters have –C(=O)–O–R.', 'Ketones have R–C(=O)–R.', 'Ethers have R–O–R without C=O.'] },
        { type: 'prediction', prompt: 'Among CH₃CH₂OH (ethanol) and CH₃OCH₃ (dimethyl ether), both C₂H₆O isomers, which boils much higher?', options: ['Dimethyl ether', 'Ethanol (due to O–H hydrogen bonding)', 'Exact tie (same molar mass)', 'Both are gases at room temperature'], correctIndex: 1, explanation: 'Ethanol’s O–H groups hydrogen-bond strongly (+78 °C BP vs −24 °C for dimethyl ether).', wrongExplanations: ['Ethers lack O–H donors.', 'Functional connectivity radically shifts forces.', 'Ethanol is liquid up to 78 °C.'] },
        { type: 'formula', prompt: 'What are the Degrees of Unsaturation (rings + π bonds) for Benzene C₆H₆?', options: ['1', '2', '3', '4'], correctIndex: 3, explanation: 'DBE = 6 + 1 − 6/2 = 4 (1 ring + 3 double bonds).', wrongExplanations: ['Count both the ring and the three π bonds.', '2 would be a diene.', '3 misses the cyclic ring closure.'] },
        { type: 'conceptual', prompt: 'The carbonyl carbon (C=O) in acetone has which hybridization and geometry?', options: ['sp³, tetrahedral', 'sp², trigonal planar (120°)', 'sp, linear (180°)', 'sp³d, octahedral'], correctIndex: 1, explanation: 'Three sigma domains around C=O yield sp² trigonal planar 120° angles.', wrongExplanations: ['Four single bonds give sp³.', 'Triple bonds give sp.', 'Carbon cannot expand octet to d orbitals.'] },
        { type: 'scenario', prompt: 'Aspirin, banana flavoring (isoamyl acetate), and biodiesel all share which sweet-smelling condensation functional group?', options: ['Amine', 'Ester (–COO–)', 'Thiol', 'Alkyne'], correctIndex: 1, explanation: 'Alcohol + carboxylic acid condensation forms fragrant esters.', wrongExplanations: ['Amines typically smell fishy.', 'Thiols smell skunky (garlic/gas odorant).', 'Alkynes are reactive hydrocarbons.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'chemistry',
    subjectName: 'Chemistry',
    category: 'Chemistry',
    author: `Chemistry · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 16 + i
  }));
});
