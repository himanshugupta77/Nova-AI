(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NOVA_ANNOTATIONS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const PALETTE = ['#FF8A24', '#00E5FF', '#B45CFF', '#39FF88', '#FF3DAB', '#FFE45C', '#3685FF'];

  const SUBJECT_CATEGORIES = {
    'Physics': 'Physical System Component',
    'Chemistry': 'Molecular / Chemical Structure',
    'Biology': 'Biological Structure & Organelle',
    'Mathematics': 'Geometric / Analytical Element',
    'Computer Science': 'Data Structure / Algorithm Node',
    'AI & Machine Learning': 'Neural / Learning Component',
    'Electronics': 'Circuit / Signal Element',
    'Engineering': 'Structural / Control Subsystem'
  };

  function safeColor(hex) {
    if (!hex) return '#00E5FF';
    const low = hex.toLowerCase();
    if (low === '#141414' || low === '#3b3a36') return '#00E5FF';
    return hex;
  }

  const CURATED = {
    'phy-02-newton': [
      { id: 'net-force', name: 'Net Force (F_net)', category: 'Resultant Force', color: '#FF8A24', nx: 0.28, ny: 0.50,
        function: 'Vector sum of the applied force and opposing friction acting on the crate.',
        importance: 'Its direction determines the crate’s acceleration through F_net = m a.',
        howItWorks: 'Compare the rightward applied-force arrow with leftward friction; the remaining vector is the net force.',
        formula: 'F_net = F_app - f_k' },
      { id: 'normal', name: 'Normal Force (N)', category: 'Contact Force', color: '#00E5FF', nx: 0.14, ny: 0.43,
        function: 'Upward support force exerted by the horizontal surface on the crate.',
        importance: 'On a level surface with no vertical acceleration, N balances the crate’s weight.',
        howItWorks: 'The vertical arrow from the crate represents the contact force perpendicular to the surface.',
        formula: 'N = m g' },
      { id: 'friction', name: 'Kinetic Friction (f_k)', category: 'Resistive Contact Force', color: '#B45CFF', nx: 0.05, ny: 0.57,
        function: 'Friction force opposing the crate’s direction of motion along the surface.',
        importance: 'It reduces the net horizontal force and changes the resulting acceleration.',
        howItWorks: 'The leftward arrow shows friction opposing rightward motion; its magnitude depends on μ_k and N.',
        formula: 'f_k = μ_k N' },
      { id: 'mass', name: 'Crate Mass (m)', category: 'Moving Body', color: '#FF3DAB', nx: 0.13, ny: 0.56,
        function: 'Mass of the crate receiving the applied, normal, and friction forces.',
        importance: 'For a fixed net force, greater mass produces smaller acceleration.',
        howItWorks: 'The highlighted block is the body in the free-body diagram; adjust its mass to see a = F_net / m.',
        formula: 'a = F_net / m' }
    ],
    'bio-01-cell': [
      { id: 'nucleus', name: 'Nucleus', category: 'Genetic Control Center', color: '#B45CFF', nx: 0.48, ny: 0.48,
        overview: 'Double-membrane-bound central organelle containing chromatin DNA and the nucleolus.',
        function: 'Stores chromosomal DNA and coordinates gene transcription into mRNA.',
        importance: 'Acts as the genetic control center directing all cellular growth, protein expression, and division.',
        howItWorks: 'Nuclear pore complexes selectively import transcription factors and export spliced mRNA transcripts to cytoplasmic ribosomes while the nucleolus assembles ribosomal subunits.',
        formula: 'DNA -> mRNA (Transcription) -> Protein (Translation)',
        relatedConcepts: ['Chromatin', 'Nuclear Envelope', 'Nucleolus', 'Gene Regulation'] },
      { id: 'membrane', name: 'Cell Membrane', category: 'Selective Barrier & Boundary', color: '#00E5FF', nx: 0.20, ny: 0.56,
        overview: 'Semi-permeable amphipathic phospholipid bilayer studded with transmembrane channels (surrounded by a rigid cellulose wall in plant cells).',
        function: 'Selectively permeable phospholipid bilayer controlling solute transport and electrical potential.',
        importance: 'Regulates nutrient uptake, waste export, ion gradients, and cell-to-cell signaling.',
        howItWorks: 'Hydrophobic fatty-acid tails block polar solutes by default while carrier proteins, ion pumps, and aquaporins mediate passive diffusion and ATP-driven active transport.',
        formula: 'Osmotic / Electro-chemical flux J = -D (dC/dx)',
        relatedConcepts: ['Phospholipid Bilayer', 'Osmosis', 'Active Transport', 'Turgor Pressure'] },
      { id: 'cytoplasm', name: 'Cytoplasm', category: 'Metabolic Matrix', color: '#3685FF', nx: 0.52, ny: 0.68,
        overview: 'Aqueous colloidal cytosol plus cytoskeleton filaments filling the interior volume between membrane and organelles.',
        function: 'Gel-like cytosol suspending organelles and dissolved metabolic substrates.',
        importance: 'Site of glycolysis and the physical medium enabling intracellular transport.',
        howItWorks: 'Creates an aqueous enzymatic milieu where glucose undergoes anaerobic glycolysis and motor proteins walk cargoes along microtubule tracks.',
        formula: 'Glucose -> 2 Pyruvate + 2 ATP (net)',
        relatedConcepts: ['Glycolysis', 'Cytoskeleton', 'Cytosol Diffusion'] },
      { id: 'mito', name: 'Mitochondria', category: 'Cellular Bioenergetics', color: '#FF8A24', nx: 0.72, ny: 0.62,
        overview: 'Bean-shaped double-membrane organelle featuring deeply folded inner cristae and its own circular mtDNA.',
        function: 'Produces most of the usable cellular energy (ATP) through oxidative phosphorylation.',
        importance: 'Helps the cell perform active transport, biosynthesis, motility, and division.',
        howItWorks: 'Complexes I–IV in the inner membrane cristae pump protons into the intermembrane space; H⁺ flow back through ATP synthase rotary motors phosphorylates ADP into ATP.',
        formula: 'C₆H₁₂O₆ + 6 O₂ -> 6 CO₂ + 6 H₂O + ~32 ATP',
        relatedConcepts: ['Krebs Cycle', 'Electron Transport Chain', 'ATP Synthase', 'Cristae'] },
      { id: 'ribosomes', name: 'Ribosomes', category: 'Protein Synthesis Machinery', color: '#39FF88', nx: 0.34, ny: 0.35,
        overview: 'Compact two-subunit ribonucleoprotein factories floating freely in cytosol or bound to Rough ER.',
        function: 'Translates mRNA three-base codons sequentially into specific polypeptide amino acid chains.',
        importance: 'Synthesizes all enzymes, structural filaments, and membrane channels required for life.',
        howItWorks: 'The small subunit reads mRNA codons and pairs complementary tRNA anticodons while the large subunit catalyzes peptide bonds at 15–20 amino acids per second.',
        formula: '3 RNA bases (1 codon) -> 1 Amino Acid',
        relatedConcepts: ['mRNA Translation', 'tRNA Anticodon', 'Polypeptide Folding'] },
      { id: 'rer', name: 'Endoplasmic Reticulum', category: 'Folding & Lipid Network', color: '#FFE45C', nx: 0.31, ny: 0.48,
        overview: 'Interconnected folded cisternae continuous with the outer nuclear envelope.',
        function: 'Folds nascent transmembrane/secretory proteins (Rough ER) and synthesizes membrane lipids (Smooth ER).',
        importance: 'Correctly folds nascent secretory/membrane proteins and sequesters calcium ions.',
        howItWorks: 'Docking signal peptides guide ribosomes onto Rough ER translocons; chaperones assist disulfide bridging before pinching off COPII transport vesicles.',
        relatedConcepts: ['Rough ER', 'Smooth ER', 'Chaperone Folding', 'Secretory Pathway'] },
      { id: 'golgi', name: 'Golgi Apparatus', category: 'Sorting & Secretion Hub', color: '#FF3DAB', nx: 0.68, ny: 0.36,
        overview: 'Stacked flat membrane sacs (cisternae) polarized from cis entry face to trans exit face.',
        function: 'Modifies, glycosylates, sorts, and packages proteins into secretory vesicles.',
        importance: 'Directs cellular cargo precisely to lysosomes, the plasma membrane, or extracellular export.',
        howItWorks: 'Cargo vesicles fuse at the cis-Golgi, receive carbohydrate tags across medial stacks, and bud off clathrin/secretory vesicles at the trans-Golgi network.',
        relatedConcepts: ['Glycosylation', 'Vesicle Trafficking', 'Exocytosis'] },
      { id: 'chloro', name: 'Chloroplast', category: 'Photosynthetic Plastid', color: '#22c55e', nx: 0.76, ny: 0.25, plantOnly: true,
        overview: 'Green lens-shaped plastid exclusive to plants and algae containing stacked thylakoid grana.',
        function: 'Captures solar photons in thylakoid chlorophyll to convert CO₂ and water into sugar.',
        importance: 'Powers autotrophic plant metabolism and produces atmospheric oxygen.',
        howItWorks: 'Photosystems I & II excite electrons using red/blue sunlight to split H₂O, driving the Calvin cycle in the surrounding stroma to fix carbon into glucose.',
        formula: '6 CO₂ + 6 H₂O + hν -> C₆H₁₂O₆ + 6 O₂',
        relatedConcepts: ['Chlorophyll', 'Thylakoid Grana', 'Calvin Cycle'] },
      { id: 'vacuole', name: 'Central Vacuole', category: 'Turgor & Storage Compartment', color: '#2dd4bf', nx: 0.44, ny: 0.72, plantOnly: true,
        overview: 'Large tonoplast-bound aqueous reservoir occupying up to 80% of mature plant cell volume.',
        function: 'Stores water, mineral ions, anthocyanin pigments, and metabolic reserves.',
        importance: 'Maintains internal hydrostatic turgor pressure keeping plant tissues rigid and upright.',
        howItWorks: 'Active proton pumps acidify the vacuole to draw solutes inward, causing osmotic water inflow that presses outward uniformly against the cellulose cell wall.',
        relatedConcepts: ['Tonoplast Membrane', 'Turgor Pressure', 'Plasmolysis'] }
    ],

    'bio-03-mitosis': [
      { id: 'spindle', name: 'Mitotic Spindle & Centrosomes', category: 'Cytoskeletal Machine', color: '#facc15', nx: 0.22, ny: 0.46,
        overview: 'Bipolar array of microtubules radiating from opposing centrosome poles.',
        function: 'Generates mechanical pulling and pushing forces to align and separate sister chromatids.',
        importance: 'Ensures each daughter cell receives an exact, complete copy of every chromosome.',
        howItWorks: 'Kinetochore microtubules attach to centromeres during prometaphase and shorten during anaphase via depolymerization and dynein/kinesin motor stepping.',
        formula: '2n parent -> 2 × 2n diploid daughters',
        relatedConcepts: ['Centrosome', 'Kinetochore', 'Anaphase Segregation'] },
      { id: 'chromosomes', name: 'Condensed Chromosomes', category: 'Replicated Genome', color: '#38bdf8', nx: 0.50, ny: 0.46,
        overview: 'Tightly packaged sister chromatids joined at centromeres by cohesin rings.',
        function: 'Protects fragile DNA strands from tangling or shearing during segregation.',
        importance: 'Compresses meters of DNA >10,000× so chromosomes resolve visibly along the metaphase plate.',
        howItWorks: 'Condensin protein complexes supercoil DNA around histones in prophase; APC/C activates separase at the metaphase-to-anaphase transition to cleave cohesin.',
        relatedConcepts: ['Sister Chromatids', 'Metaphase Plate', 'Cohesin Cleavage'] },
      { id: 'cleavage', name: 'Cleavage Furrow / Membrane', category: 'Cytokinesis Contractile Ring', color: '#f472b6', nx: 0.50, ny: 0.74,
        overview: 'Actin-myosin contractile ring pinches the equatorial plasma membrane inward.',
        function: 'Physically partitions the cytoplasm and segregated nuclei into two independent daughter cells.',
        importance: 'Completes the cell cycle so tissues can grow, heal, and regenerate.',
        howItWorks: 'During telophase and cytokinesis, non-muscle myosin II walks along cortical actin filaments, constricting the equator proportionally until abscission.',
        relatedConcepts: ['Cytokinesis', 'Actomyosin Ring', 'Daughter Cells'] }
    ],

    'bio-04-meiosis': [
      { id: 'homologs', name: 'Homologous Pairs & Crossing Over', category: 'Genetic Recombination', color: '#a855f7', nx: 0.36, ny: 0.46,
        overview: 'Maternal and paternal chromosomes paired side-by-side into tetrads during Prophase I.',
        function: 'Exchanges homologous DNA segments via chiasmata before segregating independently.',
        importance: 'Produces unique allele combinations driving genetic variation across populations.',
        howItWorks: 'Double-strand breaks catalyze synapsis and crossover recombination in Meiosis I before homologs separate into distinct haploid poles.',
        formula: '2n (diploid) -> 4 × n (haploid gametes)',
        relatedConcepts: ['Synapsis', 'Chiasmata', 'Independent Assortment'] },
      { id: 'spindle_meiosis', name: 'Reductive Spindle Poles', category: 'Two-Stage Segregation', color: '#fb923c', nx: 0.66, ny: 0.34,
        overview: 'Successive bipolar spindle assemblies governing Meiosis I (reductional) and Meiosis II (equational).',
        function: 'Separates homologous tetrads in Division I and sister chromatids in Division II.',
        importance: 'Halves chromosome ploidy without intermediate S-phase DNA replication.',
        howItWorks: 'Fused sister kinetochores orient toward the same pole during Anaphase I; separate kinetochores split sister chromatids at Anaphase II.',
        relatedConcepts: ['Meiosis I', 'Meiosis II', 'Ploidy Reduction'] },
      { id: 'gametes', name: 'Four Haploid Gametes (n)', category: 'Reproductive Output', color: '#4ade80', nx: 0.50, ny: 0.72,
        overview: 'Four genetically distinct haploid daughter cells emerging after Meiosis II cytokinesis.',
        function: 'Carry a single set (n) of recombined chromosomes ready for fertilization.',
        importance: 'Restores diploid count 2n upon zygote fusion rather than doubling genome size each generation.',
        relatedConcepts: ['Haploid Cell', 'Fertilization', 'Zygote'] }
    ],

    'bio-05-dna-rep': [
      { id: 'helicase', name: 'DNA Helicase Fork', color: '#d97706', nx: 0.50, ny: 0.50, function: 'Unwinds the double-stranded helix by breaking hydrogen bonds between complementary bases.', importance: 'Creates single-stranded templates essential before DNA polymerases can copy genetic code.' },
      { id: 'leading', name: 'Leading Strand (5′→3′)', color: '#1b6e42', nx: 0.30, ny: 0.26, function: 'Synthesized continuously into the advancing replication fork.', importance: 'Allows uninterrupted rapid copying where strand polarity matches 5′→3′ polymerization.', formula: 'A=T (2 H-bonds), G≡C (3 H-bonds)' },
      { id: 'lagging', name: 'Lagging Strand (Okazaki)', color: '#1d4fd6', nx: 0.30, ny: 0.74, function: 'Synthesized discontinuously as short Okazaki fragments opposite fork movement.', importance: 'Solves the anti-parallel strand dilemma so both DNA strands copy simultaneously.' },
      { id: 'backbone', name: 'Sugar-Phosphate Backbone', color: '#5c4b99', nx: 0.78, ny: 0.44, function: 'Covalent deoxyribose-phosphate strands carrying base pairs.', importance: 'Provides structural chemical stability and defines 3′→5′ / 5′→3′ strand polarity.' }
    ],

    'bio-15-heart': [
      { id: 'ra', name: 'Right Atrium & RV', color: '#1d4fd6', nx: 0.39, ny: 0.52, function: 'Receives oxygen-poor systemic blood and pumps it via the pulmonary circuit to the lungs.', importance: 'Maintains gas-exchange perfusion across alveolar capillaries.', formula: 'CO = HR × SV' },
      { id: 'la', name: 'Left Atrium & LV', color: '#b42318', nx: 0.61, ny: 0.52, function: 'Generates high systemic pressure to eject oxygenated blood through the aorta to the body.', importance: 'Thick left ventricular myocardium sustains systemic arterial pressure (~120/80 mmHg).' },
      { id: 'valves', name: 'AV & Semilunar Valves', color: '#1b6e42', nx: 0.50, ny: 0.47, function: 'One-way fibrous flaps preventing retrograde blood regurgitation during systole/diastole.', importance: 'Guarantees strictly forward unidirectional cardiac circulation.' },
      { id: 'aorta', name: 'Aortic Arch & Pulmonary Trunk', color: '#f26b1d', nx: 0.52, ny: 0.24, function: 'Major elastic arteries carrying ventricular output away from the heart.', importance: 'Elastic recoil smooths pulsatile ventricular ejection into continuous organ perfusion.' }
    ],

    'bio-16-neuron': [
      { id: 'soma', name: 'Soma & Dendrites', color: '#5c4b99', nx: 0.16, ny: 0.36, function: 'Receives synaptic inputs and sums graded excitatory/inhibitory potentials at the axon hillock.', importance: 'Decides all-or-nothing firing when depolarization crosses the −55 mV threshold.', formula: 'Threshold V_th ≈ −55 mV (Rest −70 mV)' },
      { id: 'myelin', name: 'Myelin Sheath', color: '#d97706', nx: 0.46, ny: 0.30, function: 'Lipid insulating wraps formed by Schwann cells / oligodendrocytes.', importance: 'Reduces membrane capacitance and leak conductance, raising conduction speed >40×.' },
      { id: 'nodes', name: 'Nodes of Ranvier', color: '#1b6e42', nx: 0.62, ny: 0.36, function: 'Unmyelinated axon gaps densely packed with voltage-gated Na⁺ and K⁺ channels.', importance: 'Regenerates the action potential saltatorily from node to node without signal decay.' },
      { id: 'spike', name: 'Traveling Action Potential', color: '#b42318', nx: 0.78, ny: 0.28, function: 'Rapid Na⁺ influx (+35 mV depolarization) followed by K⁺ efflux repolarization.', importance: 'Transmits digital frequency-encoded neural signals down long axons.', formula: 'V_m(t): −70 mV -> +35 mV -> −80 mV -> −70 mV' }
    ],

    'che-01-atomic': [
      { id: 'nucleus', name: 'Atomic Nucleus (Z, N)', color: '#b42318', nx: 0.50, ny: 0.50, function: 'Dense positive core housing Z protons and N neutrons bound by the strong nuclear force.', importance: 'Defines atomic number (element identity), mass number (A = Z + N), and electrostatic attraction.', formula: 'A = Z + N, Charge q = Z − e⁻' },
      { id: 'inner_shell', name: 'Core Electron Shells', color: '#1d4fd6', nx: 0.63, ny: 0.44, function: 'Innermost quantized shells (n=1 max 2e⁻, n=2 max 8e⁻) shielding nuclear charge.', importance: 'Determines effective nuclear attraction Z_eff felt by outer electrons.' },
      { id: 'valence', name: 'Valence Electrons', color: '#f26b1d', nx: 0.76, ny: 0.36, function: 'Outermost occupied electron orbital governing bond formation and ionization energy.', importance: 'Dictates chemical reactivity, valency, and periodic table group behavior.', formula: 'E_n = −13.6 eV · Z_eff² / n²' }
    ],

    'che-04-vsepr': [
      { id: 'central', name: 'Central Atom', color: '#141414', nx: 0.50, ny: 0.50, function: 'Central hub sharing σ/π bonding pairs and any non-bonding lone pairs.', importance: 'Its total steric number (Bonds + Lone Pairs) fixes hybridization (sp, sp², sp³, sp³d, sp³d²).' },
      { id: 'bonds', name: 'Bonding Ligand Pairs', color: '#1d4fd6', nx: 0.68, ny: 0.38, function: 'Shared electron pairs repelling mutually to maximize angular separation.', importance: 'Sets molecular shape, bond angles (180°, 120°, 109.5°, 90°), and steric hindrance.' },
      { id: 'lones', name: 'Lone Electron Pairs', color: '#d97706', nx: 0.36, ny: 0.28, function: 'Non-bonding valence electron clouds localized closer to the central nucleus.', importance: 'Exert stronger electrostatic repulsion than bonding pairs, compressing bond angles & creating polarity.' }
    ],

    'che-11-gas-laws': [
      { id: 'piston', name: 'Movable Piston', color: '#5c4b99', nx: 0.68, ny: 0.36, function: 'Confines the gas volume V inside the chamber.', importance: 'Compressing V raises wall collision frequency per unit area, directly increasing pressure P.', formula: 'P·V = n·R·T' },
      { id: 'molecules', name: 'Thermal Gas Molecules', color: '#f26b1d', nx: 0.42, ny: 0.55, function: 'Elastic particles colliding with chamber walls with kinetic speed proportional to √T.', importance: 'Translational kinetic energy of molecules produces macroscopic gas pressure and temperature.', formula: 'v_rms = √(3RT / M)' },
      { id: 'chamber', name: 'Containment Vessel Walls', color: '#1d4fd6', nx: 0.22, ny: 0.30, function: 'Rigid thermalized cylinder boundaries experiencing elastic momentum impulse Δp = 2mv.', importance: 'Net force per wall area equals the measurable gas pressure P.' }
    ],

    'che-16-organic': [
      { id: 'backbone', name: 'Hydrocarbon Backbone', color: '#141414', nx: 0.36, ny: 0.54, function: 'C–C sp³ tetrahedral chain (or planar C=C sp² bond in alkenes).', importance: 'Controls hydrophobic London dispersion forces and molar mass scaling.' },
      { id: 'funcgroup', name: 'Functional Group (O / N)', color: '#b42318', nx: 0.68, ny: 0.40, function: 'Reactive heteroatom motif (–OH, –CHO, –COOH, –NH₂) conferring chemical reactivity.', importance: 'Governs polarity, hydrogen bonding, acidity/basicity, and boiling point.' },
      { id: 'bonds', name: 'Covalent Single / Double Bonds', color: '#1d4fd6', nx: 0.52, ny: 0.35, function: 'Shared electron pairs connecting carbon backbone and functional substituents.', importance: 'Double bonds (C=O, C=C) restrict free rotation and create electrophilic/nucleophilic sites.' }
    ],

    'phy-01-projectile': [
      { id: 'projectile', name: 'Launched Projectile', color: '#FF873D', nx: 0.22, ny: 0.72, function: 'Mass experiencing constant horizontal inertia (a_x = 0 without drag) and gravity downward.', importance: 'Demonstrates full vector independence between x(t) and y(t).', formula: 'x = (v₀ cos θ)t,  y = h₀ + (v₀ sin θ)t − ½gt²' },
      { id: 'velocity', name: 'Velocity Vector v(t)', color: '#00E5FF', nx: 0.30, ny: 0.48, function: 'Tangent vector showing instantaneous speed and flight direction.', importance: 'Vertical component v_y crosses zero at apex while v_x persists unless slowed by air drag.' },
      { id: 'parabola', name: 'Parabolic Trajectory', color: '#FFB45E', nx: 0.50, ny: 0.28, function: 'Curved locus traced across flight time from launch height h₀ to ground impact.', importance: 'Reveals symmetry without drag vs steepened terminal drop with quadratic drag.' },
      { id: 'target', name: 'Target Zone (60 m)', color: '#39FF88', nx: 0.78, ny: 0.76, function: 'Precision landing range benchmark on horizontal elevation y = 0.', importance: 'Tests analytical range prediction R = v₀² sin(2θ) / g.', formula: 'R = v₀² sin(2θ) / g' }
    ],

    'phy-04-pendulum': [
      { id: 'pivot', name: 'Suspension Pivot', color: '#141414', nx: 0.50, ny: 0.16, function: 'Low-friction fixed axis supporting pendulum rod tension T.', importance: 'Supplies radial centripetal constraint without doing tangential work.' },
      { id: 'rod', name: 'Inextensible Rod (Length L)', color: '#1d4fd6', nx: 0.54, ny: 0.42, function: 'Maintains fixed radial distance L from pivot to center of mass.', importance: 'Longer length L increases period as T = 2π √(L/g) — mass m cancels out.', formula: 'T ≈ 2π √(L / g)' },
      { id: 'bob', name: 'Oscillating Bob & Restoring Force', color: '#1b6e42', nx: 0.60, ny: 0.66, function: 'Oscillating mass pulled toward θ = 0 by gravity component −mg sin θ.', importance: 'Converts potential energy mgh into kinetic energy ½mv² at the bottom equilibrium.' }
    ],

    'phy-07-circular': [
      { id: 'center', name: 'Pivot Axis', color: '#141414', nx: 0.50, ny: 0.50, function: 'Fixed center of rotation anchoring centripetal tension.', importance: 'Maintains circular orbit geometry at radius r.' },
      { id: 'mass', name: 'Revolving Mass m', color: '#1d4fd6', nx: 0.74, ny: 0.44, function: 'Object orbiting at speed v and angular velocity ω = v/r.', importance: 'Continually accelerates radially inward while linear speed stays constant.' },
      { id: 'centripetal', name: 'Centripetal Force (F_c)', color: '#b42318', nx: 0.62, ny: 0.50, function: 'Inward tension force F_c = mv²/r bending inertia onto a circle.', importance: 'Without this inward pull, inertia forces immediate straight-line escape.', formula: 'a_c = v²/r,  F_c = mv²/r' },
      { id: 'tangent', name: 'Tangential Velocity v', color: '#f26b1d', nx: 0.78, ny: 0.26, function: 'Instantaneous velocity perpendicular to the radius vector.', importance: 'Shows the exact straight-line path taken if the tether snaps (Newton 1st Law).' }
    ],

    'phy-08-torque': [
      { id: 'disk', name: 'Rotating Rigid Body (Inertia I)', color: '#f26b1d', nx: 0.50, ny: 0.50, function: 'Extended mass distribution resisting angular acceleration proportional to moment of inertia I.', importance: 'Rotational analog of mass: hollow rings (I=MR²) resist spin twice as much as solid disks (I=½MR²).', formula: 'τ = I·α,   L = I·ω' },
      { id: 'spoke', name: 'Lever Arm Radius R', color: '#141414', nx: 0.62, ny: 0.50, function: 'Radial moment arm connecting pivot axis to the point of applied rim force.', importance: 'Torque scales linearly with radius r and sin(φ).' },
      { id: 'forcevec', name: 'Applied Rim Force F', color: '#1b6e42', nx: 0.72, ny: 0.66, function: 'External tangential/angled force generating twisting torque τ = r × F.', importance: 'Maximum angular acceleration occurs when applied perpendicularly (φ = 90°).' }
    ],

    'phy-09-gravitation': [
      { id: 'star', name: 'Central Star Mass M', color: '#d97706', nx: 0.50, ny: 0.50, function: 'Exerts inverse-square Newtonian gravitational attraction F = GMm/r².', importance: 'Governs orbital speed v_c = √(GM/r) and Kepler ellipse focal symmetry.', formula: 'ε = ½v² − GM/r' },
      { id: 'planet', name: 'Orbiting Body', color: '#1d4fd6', nx: 0.72, ny: 0.45, function: 'Body sweeping equal areas in equal times under central gravity.', importance: 'Total specific mechanical energy ε determines bound ellipse (ε<0) vs escape (ε≥0).' },
      { id: 'orbitpath', name: 'Keplerian Trajectory', color: '#f26b1d', nx: 0.34, ny: 0.32, function: 'Closed elliptical conic section (e < 1) or open hyperbolic escape arc.', importance: 'Demonstrates conservation of angular momentum L = r × mv across periapsis and apoapsis.' }
    ],

    'phy-12-waves': [
      { id: 'sources', name: 'Coherent Point Emitters S₁ & S₂', category: 'Wave Interference Sources', color: '#facc15', nx: 0.26, ny: 0.48,
        overview: 'Pair of synchronized oscillating sources separated by baseline distance d emitting circular ripples.',
        function: 'Launch spherical/cylindrical harmonic waves of wavelength λ and relative phase shift Δφ.',
        importance: 'Superposition amplitude depends directly on path length difference Δr = |r₁ − r₂| relative to λ.',
        howItWorks: 'Whenever Δr = mλ (zero phase offset), crests meet crests for constructive maxima; when Δr = (m+½)λ, crests cancel troughs along dark nodal hyperbolas.',
        formula: 'Δr = d sin θ = mλ (constructive),  (m + ½)λ (destructive)',
        relatedConcepts: ['Superposition', 'Nodal Lines', 'Double-Slit Diffraction'] },
      { id: 'wavefield', name: '3D Interference Surface z(x,y,t)', category: 'Wave Amplitude Field', color: '#38bdf8', nx: 0.56, ny: 0.50,
        overview: 'Dynamic 3D displacement mesh summing outward traveling wave height fields from both emitters.',
        function: 'Visualizes high-amplitude antinodal ridges vs quiet stationary nodal valleys in 3D space.',
        importance: 'Reveals how interference converts uniform single-source wave energy into spatially modulated intensity bands.',
        howItWorks: 'Every mesh vertex computes z = A₁ sin(kr₁ − ωt) + A₂ sin(kr₂ − ωt + Δφ) in real time.',
        relatedConcepts: ['Wavefront Phase', 'Wavelength λ', 'Phase Difference'] },
      { id: 'screen', name: 'Detector Screen Intensity I(y)', category: 'Fringe Profile Sensor', color: '#fb923c', nx: 0.80, ny: 0.46,
        overview: 'Far-field detection plane measuring time-averaged wave energy proportional to amplitude squared.',
        function: 'Captures the classic alternating bright and dark interference fringe distribution.',
        importance: 'Mirrors Young’s Double-Slit optical fringes, acoustic arrays, and phased-array antennas.',
        formula: 'I ∝ 4 I₀ cos²((π d sin θ)/λ + Δφ/2)',
        relatedConcepts: ['Fringe Spacing', 'Phased Arrays', 'Acoustic Interference'] }
    ],

    'bio-07-translation': [
      { id: 'largeSubunit', name: 'Large Ribosomal Subunit', color: '#FF873D', nx: 0.51, ny: 0.49, function: 'Positions the peptidyl-transferase center above the mRNA decoding channel.', importance: 'Catalyzes peptide-bond formation between the P-site and A-site amino acids.', relatedConcepts: ['Peptidyl Transferase', 'P Site', 'A Site'] },
      { id: 'smallSubunit', name: 'Small Ribosomal Subunit', color: '#00E5FF', nx: 0.51, ny: 0.63, function: 'Binds and reads the mRNA codon sequence.', importance: 'Ensures codon–anticodon matching before elongation.', relatedConcepts: ['mRNA', 'Codon', 'Anticodon'] },
      { id: 'mrna', name: 'mRNA Codons (5′→3′)', color: '#3685FF', nx: 0.50, ny: 0.70, function: 'Carries triplet codons through the ribosome decoding channel.', importance: 'Each codon specifies an amino acid or translation termination.', formula: '3 RNA bases = 1 codon', relatedConcepts: ['Start Codon AUG', 'Stop Codon', 'Genetic Code'] },
      { id: 'trna', name: 'tRNA Anticodon', color: '#B45CFF', nx: 0.48, ny: 0.48, function: 'Pairs its anticodon with the mRNA codon and delivers the attached amino acid.', importance: 'Molecular adaptor translates nucleotide sequence into amino-acid sequence.', relatedConcepts: ['Aminoacyl-tRNA', 'Codon Recognition'] },
      { id: 'aminoAcid', name: 'Amino Acid', color: '#39FF88', nx: 0.68, ny: 0.32, function: 'Monomer delivered by a matched aminoacyl-tRNA to the ribosome.', importance: 'Becomes part of the growing peptide after transfer to the P-site chain.', relatedConcepts: ['Peptide Bond', 'Polypeptide'] },
      { id: 'polypeptide', name: 'Growing Polypeptide', color: '#FF3DAB', nx: 0.65, ny: 0.24, function: 'Emerges from the large subunit as amino acids are joined in sequence.', importance: 'Its primary sequence is determined by the decoded mRNA.', relatedConcepts: ['Elongation', 'Protein Folding'] }
    ],

    'bio-12-photosynthesis': [
      { id: 'outerMembrane', name: 'Chloroplast Outer Membrane', color: '#39FF88', nx: 0.50, ny: 0.50, function: 'Forms the outer boundary of the chloroplast envelope.', importance: 'Separates the plastid from the cytosol while permitting exchange through envelope transport proteins.', relatedConcepts: ['Chloroplast Envelope', 'Inner Membrane'] },
      { id: 'innerMembrane', name: 'Inner Envelope Membrane', color: '#00E5FF', nx: 0.50, ny: 0.50, function: 'Defines the stroma compartment inside the chloroplast envelope.', importance: 'Maintains the chemical environment for carbon fixation and plastid metabolism.', relatedConcepts: ['Stroma', 'Chloroplast Envelope'] },
      { id: 'stroma', name: 'Stroma', color: '#3685FF', nx: 0.50, ny: 0.50, function: 'Aqueous chloroplast compartment surrounding the thylakoid membranes.', importance: 'Contains the Calvin-cycle enzymes that fix CO₂ into carbohydrate.', relatedConcepts: ['Calvin Cycle', 'Rubisco', 'Carbon Fixation'] },
      { id: 'grana', name: 'Grana (Stacked Thylakoids)', color: '#39FF88', nx: 0.38, ny: 0.50, function: 'Stacks of thylakoid discs that provide membrane surface for light reactions.', importance: 'House chlorophyll, photosystems, electron carriers, and ATP synthase.', relatedConcepts: ['Thylakoid', 'Chlorophyll', 'Light Reactions'] },
      { id: 'photosystemII', name: 'Photosystem II (P680)', color: '#FFB45E', nx: 0.31, ny: 0.38, function: 'Absorbs light and replaces excited electrons by oxidizing water.', importance: 'Water oxidation releases electrons, protons, and molecular oxygen.', formula: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', relatedConcepts: ['Photolysis', 'Oxygen Evolution'] },
      { id: 'electronChain', name: 'Thylakoid Electron Transport', color: '#FF873D', nx: 0.49, ny: 0.38, function: 'Transfers energized electrons from PSII through plastoquinone, cytochrome b₆f, and plastocyanin to PSI.', importance: 'Couples electron flow to proton movement into the thylakoid lumen.', relatedConcepts: ['Cytochrome b₆f', 'Proton Gradient', 'Photosystem I'] },
      { id: 'atpSynthase', name: 'ATP Synthase', color: '#B45CFF', nx: 0.65, ny: 0.61, function: 'Uses proton flow from the thylakoid lumen into the stroma to phosphorylate ADP.', importance: 'Converts the proton motive force into ATP for carbon fixation.', formula: 'ADP + Pᵢ → ATP', relatedConcepts: ['Chemiosmosis', 'Proton Motive Force'] },
      { id: 'calvinCycle', name: 'Calvin Cycle', color: '#39FF88', nx: 0.72, ny: 0.50, function: 'Uses ATP and NADPH in the stroma to reduce fixed carbon into triose phosphate.', importance: 'Builds carbohydrate from atmospheric CO₂.', relatedConcepts: ['Rubisco', 'Carbon Fixation', 'G3P'] }
    ],

    'bio-13-respiration': [
      { id: 'glycolysis', name: 'Glycolysis (Cytosol)', color: '#FFB45E', nx: 0.16, ny: 0.55, function: 'Splits glucose into pyruvate in the cytosol.', importance: 'Supplies net ATP and NADH without directly requiring oxygen.', formula: 'Glucose → 2 pyruvate + 2 ATP + 2 NADH', relatedConcepts: ['Pyruvate', 'Substrate-Level Phosphorylation'] },
      { id: 'outerMembrane', name: 'Outer Mitochondrial Membrane', color: '#FF873D', nx: 0.58, ny: 0.52, function: 'Encloses the mitochondrion and bounds the intermembrane space.', importance: 'Separates mitochondrial contents from the cytosol.', relatedConcepts: ['Intermembrane Space', 'Mitochondrion'] },
      { id: 'innerMembrane', name: 'Inner Membrane & Cristae', color: '#FF3DAB', nx: 0.60, ny: 0.52, function: 'Folded membrane carrying the respiratory complexes and ATP synthase.', importance: 'Cristae expand the membrane area available for oxidative phosphorylation.', relatedConcepts: ['Cristae', 'Electron Transport Chain'] },
      { id: 'matrix', name: 'Mitochondrial Matrix', color: '#3685FF', nx: 0.58, ny: 0.52, function: 'Compartment containing pyruvate dehydrogenase and citric-acid-cycle enzymes.', importance: 'Oxidizes acetyl-CoA and produces NADH and FADH₂ for the electron transport chain.', relatedConcepts: ['Pyruvate Processing', 'Citric Acid Cycle'] },
      { id: 'citricCycle', name: 'Citric Acid Cycle', color: '#39FF88', nx: 0.65, ny: 0.40, function: 'Oxidizes acetyl-CoA in the matrix and reduces NAD⁺ and FAD.', importance: 'Transfers most glucose-derived energy into NADH and FADH₂.', relatedConcepts: ['Acetyl-CoA', 'NADH', 'FADH₂'] },
      { id: 'etc', name: 'Respiratory Electron Transport Chain', color: '#FF873D', nx: 0.48, ny: 0.37, function: 'Passes electrons through complexes I–IV in the inner mitochondrial membrane.', importance: 'Uses electron-transfer energy to pump protons into the intermembrane space.', relatedConcepts: ['Complex I–IV', 'Oxygen', 'Proton Gradient'] },
      { id: 'protonGradient', name: 'Intermembrane Proton Gradient', color: '#00E5FF', nx: 0.48, ny: 0.25, function: 'Stores electrochemical potential as protons accumulate outside the matrix.', importance: 'Drives ATP synthesis when protons return through ATP synthase.', relatedConcepts: ['Chemiosmosis', 'Proton Motive Force'] },
      { id: 'atpSynthase', name: 'ATP Synthase', color: '#B45CFF', nx: 0.72, ny: 0.61, function: 'Channels protons back into the matrix while catalyzing ADP phosphorylation.', importance: 'Produces most ATP during aerobic cellular respiration.', formula: 'ADP + Pᵢ → ATP', relatedConcepts: ['Oxidative Phosphorylation', 'Chemiosmosis'] }
    ],

    'bio-14-enzyme': [
      { id: 'enzyme', name: 'Enzyme', color: '#00E5FF', nx: 0.43, ny: 0.52, function: 'Protein catalyst with a shaped active site that lowers activation energy.', importance: 'Accelerates reaction rate without being consumed.', relatedConcepts: ['Catalysis', 'Activation Energy'] },
      { id: 'activeSite', name: 'Active Site', color: '#B45CFF', nx: 0.50, ny: 0.49, function: 'Binding pocket whose shape and chemistry complement the substrate.', importance: 'Determines substrate recognition and catalytic specificity.', relatedConcepts: ['Induced Fit', 'Specificity'] },
      { id: 'substrate', name: 'Substrate', color: '#FFB45E', nx: 0.24, ny: 0.52, function: 'Reactant that diffuses toward and binds to the enzyme active site.', importance: 'Its concentration [S] controls occupancy and reaction velocity.', relatedConcepts: ['Enzyme–Substrate Complex', 'Michaelis–Menten'] },
      { id: 'complex', name: 'Enzyme–Substrate Complex', color: '#FF873D', nx: 0.49, ny: 0.51, function: 'Transient bound state in which substrate is positioned for the reaction.', importance: 'The catalytic step converts bound substrate into product.', relatedConcepts: ['ES Complex', 'Transition State'] },
      { id: 'product', name: 'Product Release', color: '#39FF88', nx: 0.74, ny: 0.48, function: 'Product leaves the active site after catalysis, freeing enzyme for another cycle.', importance: 'Repeated binding and release produce the measured reaction rate.', relatedConcepts: ['Turnover Number', 'Vmax', 'Km'] }
    ],

    'en-05-torsion': [
      { id: 'shaft', name: 'Circular Shaft', color: '#3685FF', nx: 0.50, ny: 0.50, function: 'Transmits torque along its axis through elastic shear deformation.', importance: 'The polar moment of area controls torsional stiffness.', formula: 'τ = Tr/J', relatedConcepts: ['Shear Stress', 'Polar Moment J'] },
      { id: 'crossSection', name: 'Annular Cross-Section', color: '#00E5FF', nx: 0.31, ny: 0.52, function: 'Shows the outer radius and optional hollow bore of the shaft.', importance: 'Removing core material reduces mass while retaining much of the torsional strength.', formula: 'J = π/2 (rₒ⁴ − rᵢ⁴)', relatedConcepts: ['Hollow Shaft', 'Mass Savings'] },
      { id: 'torque', name: 'Applied End Torque', color: '#39FF88', nx: 0.78, ny: 0.48, function: 'Opposing end moments create a twisting moment through the shaft.', importance: 'Increasing torque raises both maximum shear stress and twist angle.', formula: 'T = torque (N·m)', relatedConcepts: ['Load', 'Equilibrium'] },
      { id: 'twist', name: 'Angular Twist φ', color: '#FF3DAB', nx: 0.53, ny: 0.40, function: 'Relative rotation between the loaded ends of the shaft.', importance: 'Twist scales with torque and length and inversely with shear modulus and J.', formula: 'φ = TL/(GJ)', relatedConcepts: ['Shear Modulus G', 'Torsional Stiffness'] }
    ],

    'mat-04-unitcircle': [
      { id: 'circle', name: 'Unit Circle (r = 1)', category: 'Trigonometric Reference Locus', color: '#f472b6', nx: 0.34, ny: 0.28,
        overview: 'Standard circle of radius 1 centered at origin (0, 0) in Cartesian coordinates.',
        function: 'Encodes all possible angles θ ∈ [0, 2π] on a constant-radius geometric loop.',
        importance: 'Links Euclidean circle geometry directly to periodic trigonometry via x² + y² = cos²θ + sin²θ = 1.',
        howItWorks: 'Rotating a unit vector at angular rate ω maps vertical projection to sin θ and horizontal projection to cos θ simultaneously.',
        formula: 'cos²θ + sin²θ = 1',
        relatedConcepts: ['Radian Measure', 'Pythagorean Identity', 'Quadrant Signs'] },
      { id: 'point', name: 'Moving Point P(cos θ, sin θ)', color: '#a855f7', nx: 0.62, ny: 0.36, function: 'Rotating point at angle θ along the unit circumference.', importance: 'Sweeps through all 4 quadrants to generate periodic sine and cosine values.' },
      { id: 'radius', name: 'Radius Vector (r = 1)', color: '#e2e8f0', nx: 0.54, ny: 0.45, function: 'Unit hypotenuse rotating counter-clockwise from +x axis at angle θ.', importance: 'Always holds length 1 regardless of quadrant.' },
      { id: 'cos', name: 'Cosine Projection (cos θ)', category: 'Horizontal Wave Projection', color: '#38bdf8', nx: 0.55, ny: 0.55, function: 'Horizontal x-axis projection of the moving point on the unit circle.', importance: 'Measures adjacent side / horizontal displacement; starts at +1 when θ = 0.', formula: 'x = cos(θ)' },
      { id: 'sin', name: 'Sine Projection (sin θ)', category: 'Vertical Wave Projection', color: '#fb923c', nx: 0.68, ny: 0.44, function: 'Vertical height component of the moving point above/below the x-axis.', importance: 'Starts at 0 when θ = 0 and reaches ±1 peaks at 90° and 270°.', formula: 'y = sin(θ)' },
      { id: 'angle', name: 'Central Angle θ', color: '#4ade80', nx: 0.46, ny: 0.52, function: 'Angular rotation measured in radians (2π = 360°) or degrees.', importance: 'Directly sets horizontal position on synchronized sine and cosine graphs.' }
    ],

    'mat-05-waves': [
      { id: 'sinecurve', name: 'Sine Curve y = A sin(Bx + φ) + D', category: 'Harmonic Waveform', color: '#fb923c', nx: 0.44, ny: 0.35,
        overview: 'Primary 3D harmonic wave traced progressively from x = 0 toward 2π (and 4π) when playback starts.',
        function: 'Plots periodic oscillation amplitude scaled by A, angular wavenumber B, phase shift φ, and vertical midline D.',
        importance: 'Forms the fundamental basis of Fourier analysis, AC electricity, sound waves, and quantum states.',
        howItWorks: 'Starts hidden at x = 0 before clicking Play; each frame appends sample vertices along x so students watch periodicity emerge smoothly.',
        formula: 'y = A sin(Bx + φ) + D,  T = 2π/B',
        relatedConcepts: ['Amplitude |A|', 'Period T = 2π/B', 'Phase Shift φ'] },
      { id: 'cosinecurve', name: 'Cosine / Reference Wave', category: 'Orthogonal Phase Curve', color: '#38bdf8', nx: 0.44, ny: 0.65,
        overview: 'Synchronized cosine curve A cos(Bx + φ) + D evolving left-to-right alongside the sine wave.',
        function: 'Contrasts phase lead of π/2 radians (90°) relative to sine using a bright complementary curve.',
        importance: 'Makes phase orthogonality and orthogonal Fourier basis pairs immediately clear in 3D.',
        formula: 'cos(θ) = sin(θ + π/2)' },
      { id: 'playhead', name: 'Active Playhead x', category: 'Real-Time Coordinate Scanner', color: '#4ade80', nx: 0.62, ny: 0.50,
        overview: 'Glowing 3D vertical scanning rod locked to the live playback horizontal coordinate x.',
        function: 'Connects current domain coordinate x directly to instantaneous sine and cosine points in 3D space.',
        importance: 'Shows exact real-time correspondence between advancing angle x and instantaneous wave elevation.' }
    ],

    'mat-06-vectors': [
      { id: 'vecu', name: 'Vector u', color: '#1d4fd6', nx: 0.64, ny: 0.36, function: 'First basis displacement/force vector (u_x, u_y, u_z).', importance: 'Combines linearly with v to define span and projection.' },
      { id: 'vecv', name: 'Vector v', color: '#f26b1d', nx: 0.38, ny: 0.36, function: 'Second vector forming an angle θ with u.', importance: 'Dot product u·v = |u||v|cos θ vanishes strictly when perpendicular (90°).', formula: 'u · v = u_x v_x + u_y v_y' },
      { id: 'sum', name: 'Resultant Sum u + v', color: '#1b6e42', nx: 0.56, ny: 0.24, function: 'Diagonal of the spanned parallelogram adding component-wise displacements.', importance: 'Models net force or resultant velocity in 2D/3D space.' },
      { id: 'cross', name: 'Cross Normal u × v', color: '#5c4b99', nx: 0.50, ny: 0.64, function: 'Vector perpendicular to the u-v plane whose magnitude equals spanned area.', importance: 'Essential for 3D torque (r × F) and computer graphics surface normals.' }
    ],

    'mat-08-3dgeo': [
      { id: 'plane', name: 'Plane Surface ax+by+cz=d', color: '#1d4fd6', nx: 0.44, ny: 0.48, function: 'Flat 2D subspace tilted in 3D Euclidean space according to its normal coefficients.', importance: 'Every point (x, y, z) on the plane lies perpendicular to normal vector n.' },
      { id: 'normal', name: 'Normal Vector n = (a, b, c)', color: '#b42318', nx: 0.62, ny: 0.32, function: 'Arrow strictly orthogonal to the plane pointing away from the origin.', importance: 'Governs plane orientation, shortest point-to-plane distance, and lighting angles.', formula: 'n · (r − r₀) = 0' },
      { id: 'axes', name: '3D Coordinate Axes (X, Y, Z)', color: '#1b6e42', nx: 0.30, ny: 0.72, function: 'Mutually orthogonal reference basis spanned by unit vectors i, j, k.', importance: 'Anchors spatial orientation when orbiting, zooming, and switching camera projections.' }
    ],

    'ai-09-nn-forward': [
      { id: 'inputLayer', name: 'Input Features (x₁, x₂)', color: '#1d4fd6', nx: 0.16, ny: 0.50, function: 'Raw numeric input vector entering the network.', importance: 'Provides unlearned coordinate representation requiring nonlinear separation for XOR.' },
      { id: 'hiddenLayer', name: 'Hidden Activation Neurons', color: '#1b6e42', nx: 0.42, ny: 0.46, function: 'Applies nonlinear activation σ(Wx + b) to warp input space into linearly separable features.', importance: 'Without hidden layers and nonlinearity, neural nets cannot solve XOR.', formula: 'h = σ(W₁x + b₁)' },
      { id: 'outputLayer', name: 'Output Prediction ŷ', color: '#f26b1d', nx: 0.66, ny: 0.50, function: 'Linearly combines hidden representations via weighted sum and output activation.', importance: 'Produces final class probability or regression prediction for loss evaluation.' }
    ],

    'en-14-fk': [
      { id: 'base', name: 'Base Joint θ₁', color: '#141414', nx: 0.34, ny: 0.74, function: 'Revolute shoulder actuator rotating Link L₁ by angle θ₁.', importance: 'Establishes primary workspace orientation of the planar manipulator.' },
      { id: 'elbow', name: 'Elbow Joint θ₂', color: '#f26b1d', nx: 0.48, ny: 0.54, function: 'Articulates forearm Link L₂ relative to upper link axis.', importance: 'Changes radial extension r = √(L₁² + L₂² + 2L₁L₂ cos θ₂).' },
      { id: 'endeffector', name: 'End-Effector Tool (x, y)', color: '#1b6e42', nx: 0.64, ny: 0.34, function: 'Final gripper coordinate computed from forward trigonometric sum.', importance: 'Target point for precision assembly, welding, and pick-and-place tasks.', formula: 'x = L₁cos(θ₁) + L₂cos(θ₁+θ₂)' }
    ],

    'en-15-ik': [
      { id: 'base', name: 'Shoulder Base Joint θ₁', color: '#141414', nx: 0.34, ny: 0.72, function: 'Base revolute joint solved from target direction atan2(y,x) minus arm offset.', importance: 'Positions Link L₁ so Link L₂ can close smoothly onto the workspace target.' },
      { id: 'elbow', name: 'Elbow Configuration Branch', color: '#f26b1d', nx: 0.48, ny: 0.52, function: 'Symmetric Elbow-Up vs Elbow-Down solution satisfying identical target coordinates.', importance: 'Critical for collision avoidance around obstacles in robotics.' },
      { id: 'target', name: 'Target Coordinate (tx, ty)', color: '#1b6e42', nx: 0.68, ny: 0.42, function: 'Desired Cartesian gripper pose solved backward via Law of Cosines.', importance: 'Translates task-space goals directly into motor joint commands.', formula: 'cos θ₂ = (x²+y² − L₁² − L₂²) / (2L₁L₂)' }
    ]
  };

  function enrichAnnotation(item, book, siblingList) {
    const out = { ...item };
    out.color = safeColor(out.color);
    const subj = book?.subject || 'Science';
    if (!out.category) {
      out.category = SUBJECT_CATEGORIES[subj] || `${subj} Element`;
    }
    if (!out.overview) {
      out.overview = out.function || `${out.name} within ${book?.title || 'this simulation'}.`;
    }
    if (!out.howItWorks) {
      out.howItWorks = out.importance
        ? `${out.function} ${out.importance}`
        : `Adjust simulation parameters and observe how ${out.name} responds dynamically in the 3D scene.`;
    }
    if (!out.relatedConcepts || !out.relatedConcepts.length) {
      const peers = (siblingList || [])
        .filter(x => x.id !== out.id)
        .slice(0, 3)
        .map(x => x.name);
      out.relatedConcepts = peers.length ? peers : [book?.subject || 'Simulation Dynamics'];
    }
    return out;
  }

  function synthesizeTopicAnnotations(book) {
    if (!book) return [];
    const e = book.edu || {};
    const list = [];
    const defs = Array.isArray(e.definitions) ? e.definitions : [];
    const vars = Array.isArray(e.variables) ? e.variables : [];
    const anchors = [
      [0.24, 0.28], [0.76, 0.26], [0.22, 0.70], [0.76, 0.70], [0.50, 0.20]
    ];

    defs.slice(0, 3).forEach((d, idx) => {
      const [nx, ny] = anchors[idx % anchors.length];
      list.push({
        id: `def-${idx}`,
        name: d.term,
        category: `${book.subject || 'Scientific'} Concept`,
        color: PALETTE[idx % PALETTE.length],
        nx, ny,
        overview: `${d.term} — key interactive principle rendered inside ${book.title}.`,
        function: d.def,
        importance: e.concept ? `${e.concept.split('.')[0]}.` : `Core mechanism inside ${book.title}.`,
        howItWorks: `${d.def} Watch how changes in ${vars[0]?.symbol || 'parameters'} directly reshape this 3D component.`,
        formula: e.formula || '',
        variables: vars.slice(0, 3).map(v => `${v.symbol} (${v.name}, ${v.unit})`).join(' · ')
      });
    });

    if (vars.length) {
      const v0 = vars[0];
      const [nx, ny] = anchors[list.length % anchors.length];
      list.push({
        id: 'var-primary',
        name: `Parameter ${v0.symbol} (${v0.name})`,
        category: 'Adjustable Control Parameter',
        color: PALETTE[(list.length + 1) % PALETTE.length],
        nx, ny,
        overview: `Primary experimental input controlling system state (${v0.unit || 'dimensionless'}).`,
        function: v0.meaning || `Primary adjustable variable (${v0.unit}).`,
        importance: `Changing ${v0.symbol} directly shifts the mathematical output governed by ${book.title}.`,
        howItWorks: `Vary ${v0.symbol} using the right-side slider while orbiting the 3D scene to observe causal mechanical/system coupling.`,
        formula: e.formula || '',
        variables: vars.map(v => `${v.symbol}: ${v.unit}`).join(', ')
      });
    }

    if (e.challenge && list.length < 4) {
      const [nx, ny] = anchors[list.length % anchors.length];
      list.push({
        id: 'challenge-target',
        name: e.challenge.title || 'Experiment Goal',
        category: 'Experiment Benchmark',
        color: '#4ade80',
        nx, ny,
        overview: `Quantitative target condition calibrating accuracy for ${book.title}.`,
        function: e.challenge.description || '',
        importance: e.challenge.checkHint || 'Verifies mastery of this topic via live quantitative simulation.',
        howItWorks: 'Adjust the simulation parameters and advance playback until live telemetry satisfies the verification criteria.',
        formula: e.formula || ''
      });
    }
    return list;
  }

  function getAnnotationsForBook(book, activeType) {
    if (!book) return [];
    const preset = CURATED[book.simId];
    const raw = preset
      ? preset.filter(a => !(a.plantOnly && activeType === 'animal'))
      : synthesizeTopicAnnotations(book);
    return raw.map(a => enrichAnnotation(a, book, raw));
  }

  return { CURATED, getAnnotationsForBook };
});
