(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.biology = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'bio-01', simId: 'bio-01-cell', code: 'BIO-01',
      title: 'Cell Structure and Organelles',
      topicName: 'Eukaryotic Organelles & Compartmentation',
      shortDescription: 'Explore an interactive 3D/2D animal and plant cell, click organelles to inspect functions, and simulate ATP and protein export.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Interactive Cell Explorer', is3D: true, motif: 'cell',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#d7ff3a',
      keywords: ['cell', 'organelle', 'nucleus', 'mitochondria', 'ribosome', 'golgi', 'chloroplast', 'eukaryote'],
      edu: {
        intro: 'Eukaryotic cells divide labor among specialized membrane-bound organelles so incompatible biochemical reactions run cleanly side-by-side.',
        objectives: [
          'Distinguish structures present in Animal vs Plant cells (cell wall, chloroplasts, large central vacuole).',
          'Trace protein synthesis and secretion through Nucleus → Rough ER → Golgi → Exocytic Vesicle.',
          'Relate mitochondrial cristae folding to cellular ATP generation.'
        ],
        concept: 'DNA inside the nucleus transcribes mRNA that ribosomes translate onto the Rough ER; transport vesicles shuttle proteins to the Golgi apparatus for sorting, powered throughout by mitochondrial ATP synthesis.',
        definitions: [
          { term: 'Mitochondrion', def: 'Double-membrane ATP powerhouse converting glucose/pyruvate via oxidative phosphorylation.' },
          { term: 'Golgi Apparatus', def: 'Stacked cisternae modifying, sorting, and packaging proteins into vesicles.' },
          { term: 'Chloroplast', def: 'Plant photosynthetic organelle capturing sunlight into sugars.' }
        ],
        formula: 'Secretory Path: DNA → mRNA → Ribosome/RER → Golgi → Plasma Membrane',
        variables: [
          { symbol: 'Cell Type', name: 'Animal / Plant', unit: 'toggle', meaning: 'Compare animal vs plant structures' },
          { symbol: 'Activity', name: 'Metabolic rate', unit: '0.2–2.0×', meaning: 'Drives vesicle traffic and ATP synthesis' }
        ],
        units: 'Micrometers (μm, typical animal cell 10–30 μm)',
        workedExample: {
          problem: 'Trace the journey of insulin hormone (a secreted protein) from gene to bloodstream exit.',
          steps: [
            '1. Insulin gene transcribed into mRNA inside the Nucleus.',
            '2. Ribosomes docked on Rough ER translate preproinsulin into the ER lumen.',
            '3. Transport vesicle ferries insulin to the Golgi apparatus for folding and packaging.',
            '4. Secretory vesicle fuses with plasma membrane (exocytosis).'
          ],
          answer: 'Nucleus → Rough ER → Golgi → Secretory Vesicle → Membrane'
        },
        realWorld: ['Mitochondrial metabolic disorders & aging research', 'Antibiotic targeting of 70S bacterial ribosomes vs 80S human ribosomes', 'Bioreactor engineered CHO cells secreting therapeutic antibodies'],
        mistakes: ['Saying plant cells lack mitochondria — plant cells need BOTH chloroplasts (make sugars) AND mitochondria (burn sugars for ATP at night and in roots)!', 'Confusing cell membrane (all cells) with cell wall (plants/fungi/bacteria).'],
        levels: {
          beginner: 'Click any glowing organelle inside the cell to learn its exact job.',
          intermediate: 'Toggle between Animal and Plant cells to identify Chloroplasts, Cell Wall, and Central Vacuole.',
          advanced: 'Inspect active protein-secretion vesicle flow and cristae surface-area ATP output.'
        },
        guidedExperiment: {
          goal: 'Compare Animal vs Plant cells and inspect ATP & secretory organelles.',
          steps: [
            'Start in Animal Cell mode and click Nucleus, Mitochondrion, Rough ER, and Golgi.',
            'Switch to Plant Cell mode and click Chloroplast, Cell Wall, and Central Vacuole.',
            'Raise Metabolic Activity to observe accelerated vesicle transport and ATP rate.'
          ],
          observe: 'Plant cells retain mitochondria alongside chloroplasts while swapping centrioles/lysosomes for cell wall & large central vacuole.'
        },
        challenge: {
          title: 'Inspect the ATP & Secretion Hub',
          description: 'Switch to Plant Cell mode, inspect at least 4 organelles including Mitochondrion and Chloroplast, and raise Metabolic Rate ≥ 1.5×.',
          checkHint: 'Click 4 distinct organelles in Plant Cell mode and boost activity slider.',
          targetSummary: 'Inspect 4 organelles in Plant mode at ≥ 1.5× activity'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which organelle modifies, sorts, and packages ER proteins into secretory vesicles?', options: ['Lysosome', 'Golgi apparatus', 'Peroxisome', 'Centriole'], correctIndex: 1, explanation: 'The Golgi acts as the cellular post office receiving cis-face ER vesicles and shipping trans-face cargo.', wrongExplanations: ['Lysosomes digest waste.', 'Peroxisomes oxidize fatty acids.', 'Centrioles organize mitotic spindles.'] },
        { type: 'conceptual', prompt: 'Do healthy leaf cells inside a green oak tree contain mitochondria?', options: ['No, chloroplasts replace them completely', 'Yes — mitochondria generate ATP using sugars made by chloroplasts', 'Only in winter', 'Only dead bark cells have mitochondria'], correctIndex: 1, explanation: 'Chloroplasts make glucose; mitochondria oxidize glucose to supply cytosolic ATP across all eukaryotic plant tissues.', wrongExplanations: ['Plant roots and dark respiration depend vitally on mitochondria.', 'Both coexist year-round.', 'Living parenchyma/mesophyll hold abundant mitochondria.'] },
        { type: 'prediction', prompt: 'A muscle cell working intensely during a sprint requires exceptionally high densities of which organelle?', options: ['Golgi apparatus', 'Mitochondria', 'Smooth ER', 'Vacuoles'], correctIndex: 1, explanation: 'Contracting myosin-actin fibers demand huge continuous ATP supply from mitochondria.', wrongExplanations: ['Muscle cells are not primarily secretory glands.', 'Smooth ER stores Ca²⁺ (sarcoplasmic reticulum) but mitochondria supply ATP energy.', 'Vacuoles are small in animal cells.'] },
        { type: 'multiple_choice', prompt: 'Which pair of structures is found in typical Plant cells but NOT Animal cells?', options: ['Nucleus and Ribosomes', 'Cell Wall and Chloroplasts', 'Plasma membrane and Mitochondria', 'Rough ER and Cytoskeleton'], correctIndex: 1, explanation: 'Cellulose cell walls and photosynthetic chloroplasts distinguish plant cells.', wrongExplanations: ['All eukaryotes carry nuclei and ribosomes.', 'Both animal and plant cells share plasma membranes and mitochondria.', 'Both possess ER and cytoskeletons.'] },
        { type: 'scenario', prompt: 'A toxin disables cellular lysosomes. Which cellular process immediately fails?', options: ['ATP phosphorylation', 'Breakdown of worn-out organelles and engulfed debris', 'DNA replication', 'Osmosis'], correctIndex: 1, explanation: 'Lysosomes house acidic hydrolytic enzymes for autophagy and waste digestion.', wrongExplanations: ['ATP synthesis runs in mitochondria/cytosol.', 'DNA replication happens in nucleus.', 'Osmosis is passive membrane transport.'] }
      ]
    },
    {
      id: 'bio-02', simId: 'bio-02-osmosis', code: 'BIO-02',
      title: 'Diffusion and Osmosis',
      topicName: 'Semipermeable Membranes & Tonicity',
      shortDescription: 'Watch solutes and water molecules cross a semipermeable barrier across hypotonic, isotonic, and hypertonic cell states.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Membrane Diffusion & Tonicity Lab', is3D: false, motif: 'cell',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['diffusion', 'osmosis', 'hypotonic', 'hypertonic', 'isotonic', 'turgor', 'plasmolysis'],
      edu: {
        intro: 'Molecules constantly jitter via thermal motion, spontaneously spreading down concentration gradients until equilibrium — driving nutrient uptake and water balance across living cell membranes.',
        objectives: [
          'Distinguish solute diffusion across permeable pores from water osmosis across semipermeable membranes.',
          'Predict red blood cell swelling (lysis), stability (isotonic), and crenation in varying salt baths.',
          'Contrast turgor pressure in plant cells against bursting risk in animal cells.'
        ],
        concept: 'When a semipermeable membrane blocks large solute ions while letting water pass, water moves net toward the HIGHER solute (lower free-water) side until osmotic pressure π = iMRT balances hydrostatic resistance.',
        definitions: [
          { term: 'Osmosis', def: 'Net passive diffusion of water across a selectively permeable membrane toward higher solute concentration.' },
          { term: 'Hypotonic Bath', def: 'External solution with lower solute than cytosol — water enters cell.' },
          { term: 'Hypertonic Bath', def: 'External solution with higher solute than cytosol — water exits cell.' }
        ],
        formula: 'J = −D (dC/dx) (Fick’s Law)   |   Π = i M R T (Osmotic Pressure)',
        variables: [
          { symbol: '[Solute]_out', name: 'Outside salt %', unit: 'mM', meaning: '0–500 mM bath concentration' },
          { symbol: '[Solute]_in', name: 'Intracellular', unit: 'mM', meaning: 'Typical 300 mM physiological osmolarity' }
        ],
        units: 'mM (millimolar), kPa osmotic pressure',
        workedExample: {
          problem: 'Normal human red blood cells have internal osmolarity ~300 mOsm. What happens in 100 mOsm vs 500 mOsm saline?',
          steps: [
            'In 100 mOsm (hypotonic): water rushes into cells → swelling and risk of hemolysis (bursting).',
            'In 500 mOsm (hypertonic): water leaves cells → shriveling (crenation).'
          ],
          answer: '100 mOsm: swell/lyse; 500 mOsm: shrink/crenate'
        },
        realWorld: ['Isotonic 0.9% NaCl medical IV saline bags preventing hemolysis', 'Reverse osmosis seawater desalination plants', 'Plant wilting in salty soil vs crisp lettuce soaked in pure water'],
        mistakes: ['Saying "water moves from high solute to low solute" — water moves FROM low solute (high water potential) TO high solute!', 'Forgetting osmosis requires NO cellular ATP energy (pure passive transport).'],
        levels: {
          beginner: 'Water chases solute across a fence that blocks salt; too much water swells cells, too much salt shrinks them.',
          intermediate: 'Compare animal RBC vs walled Plant cells across hypotonic and hypertonic extremes.',
          advanced: 'Calculate van ’t Hoff osmotic pressure Π = iMRT and water potential Ψ = Ψ_s + Ψ_p.'
        },
        guidedExperiment: {
          goal: 'Observe isotonic balance, hypotonic swelling, and hypertonic shrinkage.',
          steps: [
            'Set Outside = 300 mM matching Inside = 300 mM (Isotonic): observe equal bidirectional water crossing.',
            'Drop Outside to 50 mM (Hypotonic): observe net inward water flux and cell expansion.',
            'Raise Outside to 550 mM (Hypertonic): watch water drain outward and cell shrivel.'
          ],
          observe: 'Even at isotonic equilibrium, individual water molecules keep crossing in both directions at equal rates!'
        },
        challenge: {
          title: 'Calibrate Medical IV Saline',
          description: 'Set external bath osmolarity so net osmotic water flux stays balanced (|Δflux| ≈ 0, Isotonic) at cell internal = 300 mM.',
          checkHint: 'Match external osmolarity to 300 mM.',
          targetSummary: 'Reach Isotonic equilibrium at 300 mM'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'Freshwater protists placed in salty ocean water will rapidly:', options: ['Burst open', 'Lose water to the salty surroundings and shrink', 'Pump salt in passively', 'Turn photosynthetic'], correctIndex: 1, explanation: 'Seawater is strongly hypertonic (~1000 mOsm), drawing cytosolic water outward.', wrongExplanations: ['Bursting happens in pure hypotonic water.', 'Passive flow moves down gradient.', 'Organism nutrition stays unchanged.'] },
        { type: 'conceptual', prompt: 'Why are hospital IV drips formulated at 0.9% NaCl (~300 mOsm) instead of pure distilled water?', options: ['Salt feeds neurons directly', 'Pure water is hypotonic and would burst red blood cells via osmotic lysis', 'Salt sterilizes blood', 'Pure water freezes in veins'], correctIndex: 1, explanation: 'Isotonic saline avoids osmotic volume shifts in RBCs.', wrongExplanations: ['Sodium maintains osmotic balance.', 'Sterility uses autoclaving/filtration.', 'Freezing point is 0 °C.'] },
        { type: 'multiple_choice', prompt: 'Why does a plant cell placed in distilled water NOT burst like an animal cell?', options: ['Plant membranes block water completely', 'Rigid cellulose cell wall builds positive turgor back-pressure halting net inflow', 'Chloroplasts absorb excess salt', 'Plants use active pumps to freeze water'], correctIndex: 1, explanation: 'Turgor pressure pushes outward against the strong cell wall until water potential equilibrates.', wrongExplanations: ['Aquaporins pass water freely.', 'Sugars do not stop osmosis.', 'No freezing occurs.'] },
        { type: 'formula', prompt: 'Increasing temperature T of a solution while keeping molarity M fixed changes osmotic pressure Π = iMRT:', options: ['Decreases Π', 'Increases Π linearly with Kelvin T', 'No effect', 'Halves Π'], correctIndex: 1, explanation: 'Thermal agitation raises Π proportionally to absolute temperature T.', wrongExplanations: ['Higher T boosts osmotic pressure.', 'T enters Π directly.', 'Check linear proportionality.'] },
        { type: 'scenario', prompt: 'At exact isotonic equilibrium across a membrane, what are water molecules doing?', options: ['Frozen motionless on both sides', 'Moving continuously in BOTH directions at equal rates', 'Only entering the cell', 'Only exiting'], correctIndex: 1, explanation: 'Thermal equilibrium is dynamic: forward and reverse flux cancel to zero net change.', wrongExplanations: ['Brownian motion never stops above 0 K.', 'Unbalanced flux would shift volume.', 'Net flux = 0 means equal rates.'] }
      ]
    },
    {
      id: 'bio-03', simId: 'bio-03-mitosis', code: 'BIO-03',
      title: 'Mitosis and Cell Division',
      topicName: 'Chromosome Segregation & Cell Cycle',
      shortDescription: 'Step smoothly through Interphase, Prophase, Metaphase, Anaphase, Telophase, and Cytokinesis with dynamic spindle fibers.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Cell Cycle & Spindle Stage Lab', is3D: true, motif: 'cell',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#f4f1ea',
      keywords: ['mitosis', 'prophase', 'metaphase', 'anaphase', 'telophase', 'cytokinesis', 'chromatid'],
      edu: {
        intro: 'Mitosis partitions duplicated sister chromatids accurately into two genetically identical diploid daughter cells for tissue growth, repair, and renewal.',
        objectives: [
          'Sequence PMAT stages (Prophase, Metaphase, Anaphase, Telophase) and Cytokinesis.',
          'Track chromosome vs DNA chromatid counts from G1 → S → G2 → M → daughter cells.',
          'Observe the spindle assembly checkpoint ensuring every kinetochore attaches before Anaphase.'
        ],
        concept: 'During S phase, DNA doubles so each chromosome has two sister chromatids joined at a centromere. Metaphase aligns them cleanly on the equator before cohesin cleavage splits sister chromatids apart to opposite poles during Anaphase.',
        definitions: [
          { term: 'Sister Chromatids', def: 'Identical replicated DNA copies joined at a shared centromere.' },
          { term: 'Metaphase Plate', def: 'Equatorial plane where chromosomes line up prior to segregation.' },
          { term: 'Cytokinesis', def: 'Physical cleavage (animal contractile ring / plant cell plate) dividing cytoplasm.' }
        ],
        formula: 'Diploid 2n: G1 (2n, 2C DNA) → S/G2 (2n, 4C DNA) → Mitosis → Two (2n, 2C) daughters',
        variables: [
          { symbol: 'Stage', name: 'Cycle phase', unit: 'Interphase–Cytokinesis', meaning: 'Step manually or animate continuously' },
          { symbol: '2n', name: 'Diploid pairs', unit: '4 or 6', meaning: 'Visible chromosome count' }
        ],
        units: 'Chromosomes (n), Chromatids (C)',
        workedExample: {
          problem: 'A human somatic cell has 2n = 46 chromosomes in G1. How many chromosomes and chromatids exist at Metaphase?',
          steps: [
            'During S phase DNA replicates, forming 46 duplicated chromosomes made of 92 sister chromatids.',
            'After Anaphase splits them, each of the 2 daughter cells gets 46 single-chromatid chromosomes.'
          ],
          answer: 'Metaphase: 46 chromosomes, 92 chromatids → Daughters: 46 each'
        },
        realWorld: ['Wound healing skin stem-cell proliferation', 'Chemotherapy taxanes freezing microtubule spindles to halt tumor mitosis', 'Plant root-tip meristem growth'],
        mistakes: ['Counting sister chromatids as separate chromosomes while still joined — centromere count = chromosome count!', 'Saying Interphase is part of Mitosis — Interphase (G1/S/G2) precedes M phase.'],
        levels: {
          beginner: 'Remember PMAT: Prepare (Prophase), Middle (Metaphase), Apart (Anaphase), Two nuclei (Telophase).',
          intermediate: 'Track DNA mass (2C → 4C → 2C) alongside centromere counts across every checkpoint.',
          advanced: 'Inspect kinetochore microtubule tension and cohesin cleavage triggering Anaphase.'
        },
        guidedExperiment: {
          goal: 'Follow sister chromatids from equatorial alignment to polar separation.',
          steps: [
            'Step from Interphase (2C→4C replication) into Prophase (nuclear envelope breakdown, spindle assembly).',
            'Pause at Metaphase and verify every chromosome centers along the vertical plate.',
            'Step through Anaphase and Telophase/Cytokinesis verifying two identical 2n nuclei.'
          ],
          observe: 'Sister chromatids only separate AFTER all kinetochores lock cleanly onto opposing spindle poles.'
        },
        challenge: {
          title: 'Halt at Metaphase Checkpoint',
          description: 'Advance the dividing cell cleanly to Metaphase (equatorial alignment) with 2n = 6 chromosomes.',
          checkHint: 'Set chromosome count 2n = 6 and step/pause right at Metaphase.',
          targetSummary: 'Inspect Metaphase plate alignment with 2n = 6'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'During which mitotic stage do chromosomes line up along the cell’s equator?', options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], correctIndex: 1, explanation: 'Metaphase aligns all sister chromatid pairs along the metaphase plate.', wrongExplanations: ['Prophase condenses chromatin.', 'Anaphase pulls chromatids apart.', 'Telophase reforms nuclei.'] },
        { type: 'formula', prompt: 'A diploid cell with 2n = 8 chromosomes finishes S phase and enters Prophase. It contains how many chromatids?', options: ['4', '8', '16', '32'], correctIndex: 2, explanation: 'Each of the 8 chromosomes consists of 2 replicated sister chromatids = 16 chromatids.', wrongExplanations: ['4 is haploid n.', '8 is chromosome count, not replicated chromatids.', '32 over-doubles.'] },
        { type: 'conceptual', prompt: 'What happens if a drug prevents spindle checkpoint separation of just ONE chromosome during Anaphase?', options: ['Both cells get extra energy', 'Aneuploidy: one daughter gains an extra chromosome and the other loses one', 'Cells turn prokaryotic', 'DNA vanishes'], correctIndex: 1, explanation: 'Nondisjunction produces unequal chromosome numbers in daughter cells.', wrongExplanations: ['Segregation errors harm viability.', 'Eukaryotes remain eukaryotic.', 'DNA stays intact but misallocated.'] },
        { type: 'prediction', prompt: 'Plant cell cytokinesis differs from animal cell cytokinesis because plants:', options: ['Pinch with a myosin contractile ring', 'Build a rigid cell plate down the center from Golgi vesicles', 'Never divide cytoplasm', 'Dissolve their cell wall'], correctIndex: 1, explanation: 'Rigid cell walls prevent inward pinching, so plants construct a new wall outward from the center.', wrongExplanations: ['Animal cells use cleavage furrows/contractile rings.', 'Cytokinesis completes in both.', 'Cell wall stays intact.'] },
        { type: 'scenario', prompt: 'Mitosis turns one parent somatic cell into:', options: ['Four haploid gametes', 'Two genetically identical diploid cells', 'Two genetically distinct haploid cells', 'One polyploid cell'], correctIndex: 1, explanation: 'Mitosis preserves exact chromosome count and genetic sequence (barring rare replication errors).', wrongExplanations: ['Four haploid gametes result from Meiosis.', 'Diploid 2n is preserved.', 'Unless cytokinesis fails, two cells result.'] }
      ]
    },
    {
      id: 'bio-04', simId: 'bio-04-meiosis', code: 'BIO-04',
      title: 'Meiosis and Genetic Variation',
      topicName: 'Crossing Over, Reduction Division & Gametes',
      shortDescription: 'Trace Meiosis I & II across Prophase I chiasmata crossing-over and independent assortment into 4 unique haploid gametes.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Meiotic Recombination Lab', is3D: true, motif: 'helix',
      cover: '#c9b8ee', spine: '#a995d8', endpaper: '#141414',
      keywords: ['meiosis', 'crossing over', 'haploid', 'gamete', 'independent assortment', 'homologous'],
      edu: {
        intro: 'Meiosis performs one DNA replication followed by two consecutive divisions, cutting ploidy in half (2n → n) while shuffling maternal and paternal alleles into diverse gametes.',
        objectives: [
          'Contrast Meiosis I (separates homologous pairs: reductional) with Meiosis II (separates sister chromatids: equational).',
          'Observe Prophase I crossing-over exchanging segments between non-sister chromatids.',
          'Calculate 2^n possible chromosomal combinations from Metaphase I independent assortment.'
        ],
        concept: 'Two engines power genetic diversity before fertilization even occurs: chiasmata exchange DNA between homologous chromosomes in Prophase I, and random orientation at Metaphase I mixes maternal/paternal chromosomes into 2^n combinations (over 8.3 million in humans!).',
        definitions: [
          { term: 'Homologous Pair', def: 'Matching maternal and paternal chromosomes carrying the same genes (possibly different alleles).' },
          { term: 'Crossing Over', def: 'Physical DNA exchange between homologous non-sister chromatids in Prophase I.' },
          { term: 'Independent Assortment', def: 'Random left/right pole orientation of each bivalent at Metaphase I.' }
        ],
        formula: 'Combinations without crossover = 2^n   |   2n (4C) → Meiosis I: 2 × n (2C) → Meiosis II: 4 × n (1C)',
        variables: [
          { symbol: 'Stage', name: 'Meiosis step', unit: 'PI–TII', meaning: 'Step through Meiosis I and II' },
          { symbol: 'Crossover', name: 'Recombination', unit: 'on/off', meaning: 'Toggle Prophase I chiasma swap' }
        ],
        units: 'Ploidy (2n diploid, n haploid)',
        workedExample: {
          problem: 'An organism has 2n = 6 chromosomes (n = 3 homologous pairs). How many unique gametes arise purely from independent assortment?',
          steps: [
            'Each of the n = 3 pairs aligns independently in 2 orientations.',
            'Total unique gametes = 2³ = 8 distinct chromosome assortments (even before crossing over!).'
          ],
          answer: 'n = 3 haploid chromosomes per gamete; 2³ = 8 combinations'
        },
        realWorld: ['Why biological siblings differ despite identical parents', 'Genetic linkage mapping in agriculture and human disease genetics', 'Trisomy 21 (Down syndrome) caused by meiotic nondisjunction'],
        mistakes: ['Thinking Meiosis I separates sister chromatids — Meiosis I separates HOMOLOGOUS chromosomes; sister chromatids wait until Meiosis II!', 'Saying DNA replicates again between Meiosis I and II — no S-phase occurs between divisions!'],
        levels: {
          beginner: 'Watch two rounds of division halve chromosomes while trading colored patches between mom & dad chromosomes.',
          intermediate: 'Compare gamete genetic uniqueness with Crossing Over ON vs OFF.',
          advanced: 'Track recombination frequency and distinguish Meiosis I vs II nondisjunction outcomes.'
        },
        guidedExperiment: {
          goal: 'Verify homologous crossing-over produces 4 genetically distinct haploid gametes.',
          steps: [
            'Turn Crossover = On and advance to Prophase I to watch recombinant chiasmata swap segments.',
            'Advance through Anaphase I (homologs separate, halving 2n → n) into Meiosis II.',
            'Inspect all 4 resulting gametes: verify each carries haploid n chromosomes and unique allele patches.'
          ],
          observe: 'Without crossing over only 2 parental types appear per pair; with crossing over all 4 chromatids become unique.'
        },
        challenge: {
          title: 'Generate 4 Recombinant Gametes',
          description: 'Complete full Meiosis I & II with Crossing Over active to yield 4 distinct haploid gametes.',
          checkHint: 'Enable Crossover and advance to Telophase II / Gametes.',
          targetSummary: 'Complete Meiosis II with Crossover ON yielding 4 unique gametes'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What specifically separates during Anaphase I of Meiosis?', options: ['Sister chromatids', 'Homologous chromosome pairs', 'Nuclear pores', 'Mitochondria'], correctIndex: 1, explanation: 'Meiosis I is the reduction division separating homologous maternal and paternal chromosomes.', wrongExplanations: ['Sister chromatids separate in Anaphase II (and Mitosis).', 'Nuclear envelope breaks down earlier.', 'Organelles partition randomly.'] },
        { type: 'prediction', prompt: 'During which exact stage does crossing over (chiasma DNA exchange) happen?', options: ['Interphase S', 'Prophase I', 'Metaphase II', 'Anaphase I'], correctIndex: 1, explanation: 'Synapsis pairs homologous chromosomes into tetrads during Prophase I.', wrongExplanations: ['S phase only copies sister chromatids.', 'Homologs already separated before Meiosis II.', 'Anaphase pulls homologs apart.'] },
        { type: 'formula', prompt: 'A fruit fly has diploid 2n = 8 chromosomes (n = 4). How many unique gametes arise from independent assortment alone?', options: ['4', '8', '16', '64'], correctIndex: 2, explanation: '2^n = 2⁴ = 16.', wrongExplanations: ['4 is haploid n.', '8 is diploid 2n.', '64 is 2⁶.'] },
        { type: 'multiple_choice', prompt: 'If a diploid cell enters Meiosis with 12 picograms of DNA in G2, how much DNA is in each of the 4 final gametes?', options: ['12 pg', '6 pg', '3 pg', '24 pg'], correctIndex: 2, explanation: 'G2 (4C = 12 pg) halves twice without extra replication: Meiosis I → 6 pg, Meiosis II → 3 pg (1C).', wrongExplanations: ['12 pg is duplicated G2.', '6 pg is after Meiosis I (or G1).', '24 pg is double.'] },
        { type: 'scenario', prompt: 'Does DNA replicate between Meiosis I and Meiosis II?', options: ['Yes, full S phase', 'No — avoiding second replication halves chromosome count to haploid n', 'Only mitochondrial DNA doubles', 'Only in males'], correctIndex: 1, explanation: 'Skipping S phase between divisions is essential to drop 2n → n.', wrongExplanations: ['Replicating again would keep cells diploid/tetraploid.', 'Not true for nuclear halving.', 'Both sexes skip S between MI and MII.'] }
      ]
    },
    {
      id: 'bio-05', simId: 'bio-05-dna-rep', code: 'BIO-05',
      title: 'DNA Replication',
      topicName: 'Semi-Conservative Fork & Polymerase Synthesis',
      shortDescription: 'Unzip the double helix with Helicase and synthesize leading 5′→3′ and lagging Okazaki fragments in real time.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Replication Fork & Pairing Lab', is3D: true, motif: 'helix',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['dna replication', 'helicase', 'polymerase', 'okazaki', 'leading strand', 'lagging strand', 'semiconservative'],
      edu: {
        intro: 'Before any cell divides, it copies its entire genome semi-conservatively: each daughter helix retains one original parent strand paired with one newly synthesized strand.',
        objectives: [
          'Enforce Chargaff complementary base pairing (A=T with 2 H-bonds, G≡C with 3 H-bonds).',
          'Explain why antiparallel templates force continuous Leading synthesis vs discontinuous Lagging Okazaki fragments.',
          'Assign roles of Helicase, Primase, DNA Polymerase III, and DNA Ligase.'
        ],
        concept: 'DNA Polymerases can ONLY add new nucleotides onto a free 3′-OH end (synthesizing strictly 5′→3′). Because the two parent strands run antiparallel, one copies smoothly toward the fork while the opposite must loop backward in short Okazaki fragments stitched by Ligase.',
        definitions: [
          { term: 'DNA Helicase', def: 'Unwinds parent double helix breaking hydrogen bonds at the replication fork.' },
          { term: 'DNA Polymerase III', def: 'Synthesizes complementary DNA strictly in the 5′ → 3′ direction.' },
          { term: 'Okazaki Fragments', def: 'Short discontinuous DNA segments formed on the lagging template.' }
        ],
        formula: 'A ↔ T (2 H-bonds)   |   G ↔ C (3 H-bonds)   |   Synthesis: 5′ → 3′ strictly',
        variables: [
          { symbol: 'Template', name: '5′–3′ sequence', unit: 'bases', meaning: 'Editable or preset DNA strand' },
          { symbol: 'Fork Progress', name: 'Helicase advance', unit: '0–100%', meaning: 'Animate leading & lagging forks' }
        ],
        units: 'Base pairs (bp), nucleotides/sec',
        workedExample: {
          problem: 'Given template strand 3′-A T G C C A-5′, write the complementary newly synthesized strand with polarity.',
          steps: [
            'Antiparallel pairing starts 5′ on the left matching 3′ template.',
            'Pair A→T, T→A, G→C, C→G, C→G, A→T.',
            'Complementary strand: 5′-T A C G G T-3′.'
          ],
          answer: '5′-T A C G G T-3′'
        },
        realWorld: ['PCR (Polymerase Chain Reaction) exponential DNA amplification', 'Meselson-Stahl N-15 heavy isotope proof of semi-conservative copying', 'Antiviral nucleoside analog chain-terminators (e.g., AZT, remdesivir)'],
        mistakes: ['Writing new strands in the 3′→5′ direction — synthesis ALWAYS adds onto 3′-OH, running 5′→3′!', 'Using Uracil (U) in DNA replication — U belongs to RNA; DNA uses Thymine (T).'],
        levels: {
          beginner: 'Match A with T and G with C as Helicase unzips the DNA zipper.',
          intermediate: 'Compare smooth Leading strand growth against segmented Lagging Okazaki fragments.',
          advanced: 'Inspect RNA primer placement by Primase and nick sealing by DNA Ligase.'
        },
        guidedExperiment: {
          goal: 'Complete replication of an 8-bp fork and verify Chargaff ratios.',
          steps: [
            'Inspect parent template 3′-T A C G G T A C-5′ and advance Helicase to unzip.',
            'Observe Leading strand grow continuously 5′→3′ toward the fork.',
            'Observe Lagging strand form RNA primer + Okazaki fragment + Ligase seal.'
          ],
          observe: 'Both daughter duplexes end up 100% identical in sequence, each carrying one old strand and one new strand.'
        },
        challenge: {
          title: 'Pair the Complement Without Error',
          description: 'Advance replication fork to 100% completion and match the correct complementary strand for 3′-A G T C-5′.',
          checkHint: '3′-A G T C-5′ pairs to 5′-T C A G-3′.',
          targetSummary: 'Complete 100% replication and verify 5′-T C A G-3′'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'In which direction do ALL DNA polymerases synthesize a new DNA strand?', options: ['3′ → 5′', '5′ → 3′', 'Randomly both ways', 'Center outward'], correctIndex: 1, explanation: 'Incoming dNTPs attach their 5′-phosphate exclusively to the exposed 3′-OH end.', wrongExplanations: ['Polymerase READS template 3′→5′ so it WRITES 5′→3′.', 'Chain chemistry forbids 3′→5′ growth.', 'Requires 3′-OH primer.'] },
        { type: 'formula', prompt: 'If double-stranded DNA contains 22% Cytosine (C), what percentage of Adenine (A) does it contain?', options: ['22%', '28%', '44%', '56%'], correctIndex: 1, explanation: 'Chargaff’s rules: C=G=22% (44% total), leaving 56% split evenly between A and T → 28% A.', wrongExplanations: ['22% is Guanine.', '44% is G+C.', '56% is A+T combined.'] },
        { type: 'conceptual', prompt: 'Why is the lagging strand synthesized discontinuously as Okazaki fragments?', options: ['Lagging strand uses RNA instead of DNA', 'Template polarity runs opposite the unwinding fork while polymerase still only writes 5′→3′', 'Helicase works only on one strand', 'Ligase stops working'], correctIndex: 1, explanation: 'Antiparallel strands force reverse-direction copying away from the advancing fork.', wrongExplanations: ['Final lagging strand is pure DNA.', 'Helicase unwinds both strands.', 'Ligase joins finished fragments.'] },
        { type: 'prediction', prompt: 'What happens if a cell suffers a loss-of-function mutation in DNA Ligase?', options: ['Helix stays zipped forever', 'Okazaki fragments remain unjoined with nicks along the lagging backbone', 'Base pairs switch to A-G', 'Polymerase writes 3′→5′'], correctIndex: 1, explanation: 'Ligase seals phosphodiester breaks between adjacent Okazaki fragments after primer replacement.', wrongExplanations: ['Helicase unzips DNA.', 'Pairing rules remain geometric.', 'Polymerase polarity never flips.'] },
        { type: 'scenario', prompt: 'A 3′-G A T C C A-5′ DNA template yields which newly synthesized complementary strand?', options: ['3′-C T A G G T-5′', '5′-C T A G G T-3′', '5′-C U A G G U-3′', '5′-G A T C C A-3′'], correctIndex: 1, explanation: 'Antiparallel 5′→3′ with T matching A and G matching C.', wrongExplanations: ['3′-to-5′ is parallel, not antiparallel.', 'U is RNA.', 'Same sequence isn’t complementary.'] }
      ]
    },
    {
      id: 'bio-06', simId: 'bio-06-transcription', code: 'BIO-06',
      title: 'Transcription and RNA',
      topicName: 'RNA Polymerase, Promoter & Splicing',
      shortDescription: 'Bind RNA Polymerase to a TATA promoter, transcribe template DNA into pre-mRNA (with Uracil), and splice out introns.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Transcription & mRNA Splicing Lab', is3D: false, motif: 'helix',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['transcription', 'rna polymerase', 'mrna', 'uracil', 'intron', 'exon', 'splicing', 'promoter'],
      edu: {
        intro: 'Transcription converts stored DNA instructions into mobile single-stranded messenger RNA inside the nucleus, followed by eukaryotic capping, poly-A tailing, and intron splicing.',
        objectives: [
          'Transcribe a 3′→5′ DNA template into 5′→3′ mRNA substituting Uracil (U) for Thymine (T).',
          'Distinguish template (antisense) strand from coding (sense) strand.',
          'Observe spliceosome excision of non-coding introns joining coding exons.'
        ],
        concept: 'RNA Polymerase unwinds a small transcription bubble around the promoter without needing a primer, assembling ribonucleotides A, U, G, C. Eukaryotic pre-mRNA then trims intervening introns before nuclear export.',
        definitions: [
          { term: 'Promoter', def: 'DNA regulatory sequence (e.g. TATA box) recruiting transcription factors and RNA Polymerase.' },
          { term: 'Exon vs Intron', def: 'Exons are expressed coding segments retained in mature mRNA; introns are spliced out.' },
          { term: 'Alternative Splicing', def: 'Joining different exon subsets to produce multiple protein isoforms from one gene.' }
        ],
        formula: 'DNA Template 3′-T A C G A T-5′ → mRNA 5′-A U G C U A-3′ (A→U, T→A, C↔G)',
        variables: [
          { symbol: 'Gene', name: 'Exon/Intron preset', unit: '3 genes', meaning: 'Sample genomic loci' },
          { symbol: 'Splice Mode', name: 'Exon skip', unit: 'All / Alt', meaning: 'Compare canonical vs alternative splicing' }
        ],
        units: 'Nucleotides (nt), codons (3 nt)',
        workedExample: {
          problem: 'Transcribe DNA template 3′-T A C G G A A C T-5′ into mRNA and determine codons.',
          steps: [
            'Match T→A, A→U, C→G, G→C.',
            'mRNA: 5′-A U G C C U U G A-3′.',
            'Codons: AUG (Start/Met) · CCU (Pro) · UGA (Stop).'
          ],
          answer: '5′-A U G C C U U G A-3′'
        },
        realWorld: ['mRNA vaccines (encoding stabilized viral spike mRNA directly)', 'Alternative splicing creating tissue-specific brain vs muscle proteins', 'CRISPR-dCas9 transcriptional gene activation/repression'],
        mistakes: ['Forgetting RNA uses Uracil (U) opposite Adenine (A) instead of Thymine!', 'Thinking DNA Polymerase and RNA Polymerase both require RNA primers — RNA Polymerase initiates synthesis de novo without a primer!'],
        levels: {
          beginner: 'Copy a single gene recipe into mRNA paper tape (using U instead of T) and snip out filler introns.',
          intermediate: 'Test alternative exon splicing to see one gene encode two distinct polypeptides.',
          advanced: 'Trace 5′ methyl-G cap, poly-A tail protection, and U-rich splice-site consensus.'
        },
        guidedExperiment: {
          goal: 'Transcribe a split gene and compare canonical vs alternative exon splicing.',
          steps: [
            'Advance RNA Polymerase across Exon 1, Intron 1, Exon 2, Intron 2, Exon 3.',
            'Trigger Spliceosome processing to watch introns loop out as lariats.',
            'Toggle Alternative Splicing (skip Exon 2) and inspect the shortened mature mRNA.'
          ],
          observe: 'Same genomic DNA produces distinct mature mRNAs depending on which exons are retained.'
        },
        challenge: {
          title: 'Produce Mature Transcribed mRNA',
          description: 'Complete transcription of the template gene and splice out all introns to export mature mRNA.',
          checkHint: 'Run transcription to 100%, then click Splice Introns.',
          targetSummary: 'Complete transcription + splicing to export mature mRNA'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which RNA base pairs with Adenine (A) on the DNA template strand during transcription?', options: ['Thymine (T)', 'Uracil (U)', 'Cytosine (C)', 'Guanine (G)'], correctIndex: 1, explanation: 'RNA substitutes Uracil for Thymine.', wrongExplanations: ['T is used in DNA synthesis.', 'C pairs with G.', 'G pairs with C.'] },
        { type: 'formula', prompt: 'DNA template 3′-G T A C A T-5′ transcribes to which mRNA sequence?', options: ['5′-C A U G U A-3′', '5′-C A T G T A-3′', '3′-C A U G U A-5′', '5′-G U A C A U-3′'], correctIndex: 0, explanation: 'Antiparallel 5′→3′ replacing T with U: G→C, T→A, A→U, C→G, A→U, T→A.', wrongExplanations: ['Contains T instead of U.', 'Wrong polarity.', 'Copied coding strand without matching template.'] },
        { type: 'conceptual', prompt: 'Why can human genomes (~20,000 protein-coding genes) produce well over 100,000 distinct proteins?', options: ['Humans steal bacterial genes daily', 'Alternative splicing combines different exons from the same pre-mRNA', 'RNA polymerase reverses direction', 'Mitochondria make all 100,000'], correctIndex: 1, explanation: 'Exon shuffling multiplies protein isoforms from single genes.', wrongExplanations: ['Horizontal transfer is rare in mammals.', 'Always 5′→3′.', 'Mitochondria carry only 13 protein genes.'] },
        { type: 'prediction', prompt: 'What happens to a eukaryotic mRNA if its 5′ cap and 3′ poly-A tail are removed in the cytoplasm?', options: ['Translation speeds up', 'Exonucleases rapidly degrade it and ribosome initiation fails', 'It turns back into DNA', 'It duplicates'], correctIndex: 1, explanation: 'Cap & tail shield mRNA from RNases and recruit translation initiation factors.', wrongExplanations: ['Degradation halts translation.', 'Requires reverse transcriptase.', 'mRNA does not self-replicate.'] },
        { type: 'scenario', prompt: 'Unlike DNA Polymerase, RNA Polymerase does NOT need a pre-existing:', options: ['DNA template', 'Ribonucleotide triphosphates', 'Primer with a free 3′-OH', 'Promoter recognition'], correctIndex: 2, explanation: 'RNA Polymerase initiates chains from scratch directly at promoters.', wrongExplanations: ['Requires DNA template.', 'Uses ATP, UTP, GTP, CTP.', 'Needs promoter recruitment.'] }
      ]
    },
    {
      id: 'bio-07', simId: 'bio-07-translation', code: 'BIO-07',
      title: 'Translation and Protein Synthesis',
      topicName: 'Ribosomes, Genetic Code & tRNA Anticodons',
      shortDescription: 'Decode mRNA codons 5′→3′ across A, P, E ribosomal sites matching tRNA anticodons into growing amino-acid chains.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Ribosome Codon Decoder Lab', is3D: true, motif: 'helix',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['translation', 'ribosome', 'codon', 'anticodon', 'trna', 'amino acid', 'genetic code'],
      edu: {
        intro: 'Translation turns nucleotide triplets (codons) along mRNA into folded polypeptide chains of amino acids at the ribosome.',
        objectives: [
          'Use the standard universal genetic code to translate AUG start through stop codons (UAA, UAG, UGA).',
          'Match complementary antiparallel tRNA anticodons across ribosomal A, P, and E sites.',
          'Observe code degeneracy (multiple codons mapping to one amino acid) and wobble tolerance.'
        ],
        concept: 'Each 3-base codon encodes 1 of 20 amino acids or a termination stop signal (4³ = 64 codons). Charged tRNAs enter the A site, form a peptide bond in the P site, and exit empty from the E site.',
        definitions: [
          { term: 'Codon', def: 'Three-nucleotide mRNA triplet specifying one amino acid or stop signal.' },
          { term: 'Anticodon', def: 'Three complementary tRNA bases recognizing the mRNA codon.' },
          { term: 'Start Codon (AUG)', def: 'Universal initiation codon encoding Methionine and setting the reading frame.' }
        ],
        formula: '64 codons = 61 sense (20 amino acids) + 3 stop (UAA, UAG, UGA)',
        variables: [
          { symbol: 'mRNA', name: 'Codon sequence', unit: '5′–3′ triplets', meaning: 'Edit codons or choose presets' },
          { symbol: 'Speed', name: 'Ribosome pace', unit: 'codons/s', meaning: 'Step or auto-translate' }
        ],
        units: 'Codons (3 nt), Polypeptide length (aa)',
        workedExample: {
          problem: 'Translate mRNA 5′-G C A U G G U U U G C U A A-3′ starting from the AUG start codon.',
          steps: [
            'Locate first AUG reading frame: AUG · GGU · UUG · CUA (wait: shift frame at AUG!).',
            'Reading from AUG: AUG (Met) · GUU (Val) · UGC (Cys) · UAA (Stop).',
            'Polypeptide length: 3 amino acids (Met–Val–Cys).'
          ],
          answer: 'Met – Val – Cys (terminates at UAA)'
        },
        realWorld: ['Macrolide & tetracycline antibiotics targeting bacterial ribosomes', 'Insulin recombinant protein manufacturing', 'Nonsense-mediated stop-codon genetic therapies'],
        mistakes: ['Starting translation at nucleotide #1 instead of scanning for the first AUG start codon!', 'Treating the stop codon as an amino acid — UAA/UAG/UGA recruit Release Factor, adding ZERO amino acid!'],
        levels: {
          beginner: 'Read 3 letters at a time from AUG until hitting STOP.',
          intermediate: 'Track tRNA entry at A-site, peptide shift at P-site, and exit at E-site.',
          advanced: 'Mutate a single base at the 3rd wobble position vs 1st position to see silent vs missense outcomes.'
        },
        guidedExperiment: {
          goal: 'Translate a full peptide and test silent vs nonsense codon edits.',
          steps: [
            'Load 5′-A U G U U U G G C U A A-3′ and step through A→P→E cycles (Met–Phe–Gly).',
            'Change UUU to UUC (3rd base wobble) and verify it still encodes Phe (silent!).',
            'Change UUC to UAA early and observe premature polypeptide truncation.'
          ],
          observe: 'Genetic code redundancy buffers many 3rd-position mutations cleanly, while early stop codons severely truncate proteins.'
        },
        challenge: {
          title: 'Synthesize Met–Lys–Phe Peptide',
          description: 'Program an mRNA codon sequence that translates strictly to Met–Lys–Phe before stopping.',
          checkHint: 'Use AUG (Met), AAA or AAG (Lys), UUU or UUC (Phe), followed by UAA/UAG/UGA.',
          targetSummary: 'Translate exact polypeptide Met–Lys–Phe'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'If an mRNA codon is 5′-G C A-3′, what is the complementary tRNA anticodon?', options: ['5′-G C A-3′', '3′-C G U-5′', '3′-C G T-5′', '5′-C G U-3′'], correctIndex: 1, explanation: 'Codon and anticodon pair antiparallel with RNA bases: G↔C, C↔G, A↔U → 3′-C G U-5′.', wrongExplanations: ['Identical sequence won’t pair.', 'T does not exist in tRNA.', 'Must stay antiparallel 3′→5′ relative to 5′→3′ mRNA.'] },
        { type: 'conceptual', prompt: 'What binds the ribosomal A site when the ribosome reaches a UGA stop codon?', options: ['Methionine tRNA', 'A Stop amino acid', 'A protein Release Factor hydrolyzing the polypeptide', 'DNA helicase'], correctIndex: 2, explanation: 'No normal tRNA matches stop codons; Release Factors trigger chain termination and subunit disassembly.', wrongExplanations: ['Met matches AUG.', 'Stop codons encode no amino acid.', 'Helicase works on DNA.'] },
        { type: 'prediction', prompt: 'Why is a 1-base insertion near the start of a coding sequence far more devastating than a 3-base insertion?', options: ['1 base adds radioactive charge', '1 base shifts the triplet reading frame for EVERY downstream codon (frameshift)', '3 bases delete ribosomes', 'Polymerase skips 1-base errors'], correctIndex: 1, explanation: 'Inserting 1 or 2 bases scrambles all following 3-letter words; inserting 3 preserves the downstream reading frame.', wrongExplanations: ['Purely informational reading frame effect.', 'Ribosomes continue smoothly.', 'Frame errors destroy protein sequence.'] },
        { type: 'formula', prompt: 'An uninterrupted coding mRNA of 300 nucleotides (including start and stop codons) produces a polypeptide of how many amino acids?', options: ['300', '100', '99', '98'], correctIndex: 2, explanation: '300 / 3 = 100 codons total; 1 is the Stop codon (no amino acid), leaving 99 amino acids.', wrongExplanations: ['Each amino acid needs 3 nt.', 'Stop codon adds zero amino acid.', 'Start AUG DOES code Methionine (counted in the 99).'] },
        { type: 'scenario', prompt: 'Changing mRNA codon GGU to GGC leaves Glycine unchanged. This illustrates what genetic-code property?', options: ['Ambiguity', 'Degeneracy / Redundancy (wobble protection)', 'Overlapping frames', 'Reverse translation'], correctIndex: 1, explanation: 'Multiple codons specify the same amino acid, buffering 3rd-position point mutations.', wrongExplanations: ['Code is unambiguous (1 codon → 1 specific aa).', 'Code is non-overlapping.', 'Information flows DNA→RNA→Protein.'] }
      ]
    },
    {
      id: 'bio-08', simId: 'bio-08-mendel', code: 'BIO-08',
      title: 'Mendelian Genetics',
      topicName: 'Punnett Squares & Dihybrid Crosses',
      shortDescription: 'Cross parental genotypes across monohybrid and dihybrid Punnett grids to simulate offspring probabilities and ratios.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Punnett Grid & Pedigree Lab', is3D: false, motif: 'matrix',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#efe6d4',
      keywords: ['mendel', 'punnett square', 'dominant', 'recessive', 'genotype', 'phenotype', 'dihybrid'],
      edu: {
        intro: 'Gregor Mendel uncovered discrete heritable factors (alleles) segregating cleanly during gamete formation, letting us predict offspring genotype and phenotype odds mathematically.',
        objectives: [
          'Distinguish homozygous dominant, heterozygous, and homozygous recessive genotypes.',
          'Construct 2×2 monohybrid (3:1 phenotype, 1:2:1 genotype) and 4×4 dihybrid (9:3:3:1) Punnett grids.',
          'Compare theoretical Mendelian expectations against finite random sampling (10 vs 1,000 offspring).'
        ],
        concept: 'Gametes receive one allele per gene independently (Segregation & Independent Assortment). Combining parent gametes across a Punnett grid gives exact probability distributions realized over large sample sizes.',
        definitions: [
          { term: 'Genotype vs Phenotype', def: 'Underlying allele pair (Aa) vs observable trait expression (Purple).' },
          { term: 'Dominant Allele (A)', def: 'Masks recessive partner in heterozygotes (under complete dominance).' },
          { term: 'Test Cross', def: 'Crossing an unknown dominant phenotype with homozygous recessive (aa) to reveal genotype.' }
        ],
        formula: 'Aa × Aa → ¼ AA : ½ Aa : ¼ aa (3:1 phenotype)   |   AaBb × AaBb → 9:3:3:1',
        variables: [
          { symbol: 'Parent 1 / 2', name: 'Genotypes', unit: 'AA / Aa / aa', meaning: 'Monohybrid or Dihybrid AaBb cross' },
          { symbol: 'Sample N', name: 'Offspring count', unit: '10–500', meaning: 'Monte Carlo stochastic brood size' }
        ],
        units: 'Probability fraction / %, ratio',
        workedExample: {
          problem: 'Cross two heterozygous tall purple plants (TtPp × TtPp). What fraction of offspring are Tall AND White (T_ pp)?',
          steps: [
            'Break into independent monohybrids: P(Tall T_) = 3/4; P(White pp) = 1/4.',
            'Multiply independent probabilities: 3/4 × 1/4 = 3/16 (18.75%).'
          ],
          answer: '3/16 (18.75%)'
        },
        realWorld: ['Genetic carrier screening (cystic fibrosis / sickle cell)', 'Selective crop breeding for drought & blight resistance', 'Animal coat color & pedigree inheritance'],
        mistakes: ['Assuming a 3:1 ratio guarantees exactly 3 tall and 1 short plant in a family of 4 — each fertilization is independent!', 'Building a huge 16-box grid when multiplying independent 2×2 fractions solves multi-gene crosses instantly.'],
        levels: {
          beginner: 'Flip parent allele coins into a 2×2 Punnett grid to predict traits.',
          intermediate: 'Toggle Incomplete Dominance (1:2:1 pink snapdragons) and Dihybrid 9:3:3:1 crosses.',
          advanced: 'Test χ² goodness-of-fit divergence as simulated sample N climbs from 16 to 400.'
        },
        guidedExperiment: {
          goal: 'Compare theoretical ratios against small vs large offspring trials.',
          steps: [
            'Cross Aa × Aa and inspect 1:2:1 genotype / 3:1 phenotype Punnett grid.',
            'Sample N = 16 offspring repeatedly and notice random variance around 75%/25%.',
            'Raise N = 400 and switch to Dihybrid AaBb × AaBb to watch empirical counts converge on 9:3:3:1.'
          ],
          observe: 'Small broods fluctuate significantly, whereas large N obeys Mendel’s laws closely.'
        },
        challenge: {
          title: 'Design a 50/50 Test Cross',
          description: 'Select two parental genotypes yielding an exact 1:1 (50% dominant : 50% recessive) offspring ratio.',
          checkHint: 'Cross a heterozygote (Aa) with a homozygous recessive (aa).',
          targetSummary: 'Configure Aa × aa yielding 50% dominant : 50% recessive'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Crossing two heterozygous pea plants (Yy × Yy) yields what probability of homozygous recessive (yy) seeds?', options: ['0%', '25%', '50%', '75%'], correctIndex: 1, explanation: '1/2 chance of y from each parent → 1/2 × 1/2 = 1/4 (25%).', wrongExplanations: ['Both carry y.', '50% is heterozygote Yy.', '75% is yellow phenotype (YY + Yy).'] },
        { type: 'prediction', prompt: 'In a dihybrid cross AaBb × AaBb (independent assortment), what fraction shows BOTH recessive traits (aabb)?', options: ['1/4', '3/16', '1/16', '9/16'], correctIndex: 2, explanation: 'P(aa) × P(bb) = 1/4 × 1/4 = 1/16.', wrongExplanations: ['1/4 is one trait only.', '3/16 shows one dominant, one recessive.', '9/16 shows both dominant traits.'] },
        { type: 'conceptual', prompt: 'How do geneticists determine if a purple-flowered plant is homozygous PP or heterozygous Pp?', options: ['Cross with PP', 'Test cross with white pp (any white offspring proves Pp)', 'Self-pollinate with sunlight', 'Measure petal mass'], correctIndex: 1, explanation: 'Crossing with pp exposes hidden p alleles directly in the F1 generation (50% white if Pp, 0% if PP).', wrongExplanations: ['Crossing with PP gives 100% purple either way.', 'Environment doesn’t reveal carrier status.', 'Mass unrelated.'] },
        { type: 'multiple_choice', prompt: 'When red snapdragons (CRCR) cross with white (CWCW) yielding 100% pink (CRCW), this inheritance pattern is:', options: ['Complete dominance', 'Incomplete dominance', 'Sex-linked', 'Epistasis'], correctIndex: 1, explanation: 'Heterozygotes display an intermediate blended phenotype.', wrongExplanations: ['Complete dominance hides recessive completely.', 'Snapdragon flower color is autosomal.', 'Single locus, not two-gene epistasis.'] },
        { type: 'scenario', prompt: 'Three children of two carrier parents (Aa × Aa) all inherited the dominant trait. What is the chance their 4th child is recessive (aa)?', options: ['100% (due for recessive)', '25% (independent event)', '0%', '75%'], correctIndex: 1, explanation: 'Meiosis and fertilization have no memory; each pregnancy remains 1/4 = 25%.', wrongExplanations: ['Avoid gambler’s fallacy!', 'Every conception stays 25%.', '75% is dominant odds.'] }
      ]
    },
    {
      id: 'bio-09', simId: 'bio-09-mutations', code: 'BIO-09',
      title: 'Gene Expression and Mutations',
      topicName: 'Point Mutations, Frameshifts & Lac Operon',
      shortDescription: 'Introduce silent, missense, nonsense, and frameshift mutations into DNA and toggle Lac Operon lactose/glucose regulation.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Mutation Impact & Operon Lab', is3D: false, motif: 'helix',
      cover: '#f0491f', spine: '#c23612', endpaper: '#141414',
      keywords: ['mutation', 'missense', 'nonsense', 'frameshift', 'silent', 'lac operon', 'gene expression'],
      edu: {
        intro: 'Cells regulate which genes are switched on in response to environment while single DNA edits can range from completely harmless to devastating protein truncations.',
        objectives: [
          'Classify substitution point mutations as Silent, Missense, or Nonsense.',
          'Contrast point substitutions against catastrophic 1- or 2-nucleotide Frameshift indels.',
          'Simulate prokaryotic transcriptional control via the E. coli lac operon (Repressor + CAP).'
        ],
        concept: 'In the lac operon, lactose inactivates the repressor while low glucose triggers cAMP-CAP activation — maximizing transcription ONLY when lactose is present AND glucose is absent. Meanwhile, DNA mutations alter mRNA codons downstream.',
        definitions: [
          { term: 'Missense Mutation', def: 'Single-base change swapping one amino acid for a different one (e.g., sickle cell Glu→Val).' },
          { term: 'Nonsense Mutation', def: 'Point change converting a sense codon into an early STOP codon.' },
          { term: 'Indel Frameshift', def: 'Insertion/deletion not divisible by 3 that scrambles every following codon.' }
        ],
        formula: 'Lac Transcription = High iff (Lactose Present) AND (Glucose Absent)',
        variables: [
          { symbol: 'Mutation', name: 'DNA Edit Type', unit: 'None/Silent/Missense/Nonsense/Frameshift', meaning: 'Apply directly to coding sequence' },
          { symbol: 'Glucose / Lactose', name: 'Nutrient switches', unit: 'on/off', meaning: 'Control lac operon expression rate' }
        ],
        units: 'Transcripts/min, codon position',
        workedExample: {
          problem: 'A hemoglobin codon mutates from GAG (Glu) to GUG (Val). Classify the mutation and explain why protein folds differently.',
          steps: [
            'One amino acid replaced another → Missense mutation.',
            'Polar negatively charged Glutamate became hydrophobic Valine, causing hemoglobin molecules to polymerize into sickle shapes under low O₂.'
          ],
          answer: 'Missense mutation (sickle-cell trait)'
        },
        realWorld: ['Sickle-cell anemia single-nucleotide Glu6Val missense', 'CRISPR base-editing reversing pathogenic point mutations', 'Bacterial inducible metabolic engineering in biotech fermentation'],
        mistakes: ['Saying ALL mutations are harmful — silent mutations leave protein untouched, and rare beneficial mutations fuel adaptation!', 'Assuming adding lactose WITHOUT removing glucose turns the lac operon to 100% max (glucose represses cAMP-CAP, keeping expression low!).'],
        levels: {
          beginner: 'See how swapping one letter vs inserting one letter affects an English-like 3-letter sentence.',
          intermediate: 'Toggle Glucose and Lactose switches to test both positive (CAP) and negative (LacI) operon control.',
          advanced: 'Inspect conservative vs non-conservative amino acid side-chain polarity shifts.'
        },
        guidedExperiment: {
          goal: 'Compare frameshift severity vs silent substitution and optimize lac operon output.',
          steps: [
            'Apply Silent Mutation on 3rd codon position and observe identical polypeptide output.',
            'Apply Frameshift (+1 nt insertion) and watch every subsequent amino acid scramble.',
            'Test all 4 Glucose × Lactose states to find maximum lacZ transcription.'
          ],
          observe: 'Only (Glucose OFF, Lactose ON) removes the repressor AND engages CAP activator for peak gene expression.'
        },
        challenge: {
          title: 'Trigger Peak Operon Expression',
          description: 'Configure bacterial nutrient media to drive Lac Operon transcription above 90% maximal output.',
          checkHint: 'Set Lactose = Present and Glucose = Absent.',
          targetSummary: 'Achieve ≥ 90% Lac Operon transcription'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'A mutation converts codon UAC (Tyrosine) into UAA (Stop). What type of mutation is this?', options: ['Silent', 'Missense', 'Nonsense', 'Frameshift'], correctIndex: 2, explanation: 'Converting a sense codon into an early termination codon is a nonsense mutation.', wrongExplanations: ['Silent keeps the same amino acid.', 'Missense swaps to another amino acid.', 'Substitutions keep reading frame intact.'] },
        { type: 'prediction', prompt: 'In E. coli, what happens to the lac operon when BOTH Glucose and Lactose are high in the growth medium?', options: ['Maximal transcription', 'Very low basal transcription (glucose inhibits cAMP/CAP activation)', 'Cell dies', 'Repressor permanently locks DNA'], correctIndex: 1, explanation: 'Bacteria prefer glucose first; high glucose keeps cAMP low so CAP cannot boost RNA Polymerase strongly.', wrongExplanations: ['Max transcription requires glucose absent + lactose present.', 'Glucose is bacteria’s favorite fuel.', 'Lactose still removes LacI repressor, allowing tiny leakiness.'] },
        { type: 'conceptual', prompt: 'Deleting 3 adjacent nucleotides inside a reading frame (one full codon) differs from deleting 1 nucleotide because:', options: ['Deleting 3 removes one amino acid without scrambling downstream codons', 'Deleting 1 has no effect', 'Deleting 3 converts DNA to RNA', 'Deleting 1 duplicates the gene'], correctIndex: 0, explanation: 'Multiples of 3 preserve triplet boundaries downstream (in-frame deletion).', wrongExplanations: ['Deleting 1 causes catastrophic frameshift.', 'DNA remains DNA.', 'Deletions shorten sequences.'] },
        { type: 'scenario', prompt: 'Cystic fibrosis ΔF508 deletes 3 bp removing Phenylalanine-508 from CFTR. This is an example of:', options: ['Nonsense mutation', 'In-frame codon deletion', 'Silent mutation', 'Chromosomal translocation'], correctIndex: 1, explanation: 'Removing 3 bases removes one amino acid cleanly while keeping codons 509+ in frame.', wrongExplanations: ['No stop codon was introduced.', 'Amino acid 508 is missing.', 'Local 3-bp deletion, not inter-chromosomal break.'] },
        { type: 'multiple_choice', prompt: 'Which regulatory protein directly binds allolactose to release the operator DNA?', options: ['CAP activator', 'Lac repressor (LacI)', 'RNA Polymerase', 'DNA Ligase'], correctIndex: 1, explanation: 'Allolactose allosterically reshapes the LacI repressor so it unbinds the operator.', wrongExplanations: ['CAP binds cAMP.', 'Polymerase transcribes genes.', 'Ligase seals DNA nicks.'] }
      ]
    },
    {
      id: 'bio-10', simId: 'bio-10-evolution', code: 'BIO-10',
      title: 'Natural Selection and Evolution',
      topicName: 'Hardy-Weinberg, Fitness & Genetic Drift',
      shortDescription: 'Evolve multi-generation populations across selective pressure, mutation, and bottleneck drift tracking allele frequencies p and q.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Population Genetics & Drift Lab', is3D: false, motif: 'calculus',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['natural selection', 'evolution', 'hardy weinberg', 'genetic drift', 'allele frequency', 'fitness'],
      edu: {
        intro: 'Evolution occurs whenever allele frequencies in a population gene pool shift across generations due to natural selection, genetic drift, mutation, or gene flow.',
        objectives: [
          'Verify Hardy-Weinberg equilibrium p² + 2pq + q² = 1 when no evolutionary forces act.',
          'Observe directional selection raising advantageous allele frequency p across generations.',
          'Contrast predictable selection in large populations against random Genetic Drift fixation in tiny bottlenecks.'
        ],
        concept: 'Individuals do not evolve during their lifetime — populations evolve over generations as differential survival and reproduction (fitness) shift p and q. Small populations lose genetic diversity fast through pure sampling noise (drift).',
        definitions: [
          { term: 'Allele Frequency (p, q)', def: 'Proportion of dominant (A) and recessive (a) alleles in the gene pool (p + q = 1).' },
          { term: 'Relative Fitness (w)', def: 'Survival and reproductive contribution relative to the fittest genotype.' },
          { term: 'Genetic Drift', def: 'Random fluctuations in allele frequencies strongest in small populations.' }
        ],
        formula: 'p + q = 1   |   p² + 2pq + q² = 1   |   Δp = pq [p(w_AA−w_Aa) + q(w_Aa−w_aa)] / w̄',
        variables: [
          { symbol: 'N', name: 'Population size', unit: '20–1000', meaning: 'Controls strength of random drift' },
          { symbol: 's', name: 'Selection advantage', unit: '-0.5 to +0.5', meaning: 'Fitness boost/penalty on aa vs AA' },
          { symbol: 'p₀', name: 'Initial A freq', unit: '0.05–0.95', meaning: 'Starting gene pool proportion' }
        ],
        units: 'Allele frequency (0–1), Generations',
        workedExample: {
          problem: 'In a Hardy-Weinberg population, 16% of individuals show a recessive trait (aa). Find q, p, and carrier frequency 2pq.',
          steps: [
            'q² = 0.16 → q = √0.16 = 0.40.',
            'p = 1 − q = 0.60.',
            'Heterozygous carriers: 2pq = 2(0.60)(0.40) = 0.48 (48%).'
          ],
          answer: 'q = 0.40, p = 0.60, carriers = 48%'
        },
        realWorld: ['Antibiotic-resistant MRSA evolution in hospitals', 'Industrial melanism in peppered moths (Biston betularia)', 'Cheetah genetic bottleneck conservation challenges'],
        mistakes: ['Thinking dominant alleles automatically outcompete recessive alleles to 100% — dominance affects phenotype, NOT equilibrium frequency without selection!', 'Thinking organisms mutate "on purpose" to survive — mutations arise randomly and selection filters afterwards.'],
        levels: {
          beginner: 'Predators eat visible prey more often, slowly shifting future generations toward camouflage.',
          intermediate: 'Compare tiny N=25 drift wandering vs steady selection in N=500.',
          advanced: 'Observe heterozygote advantage (overdominance w_Aa > w_AA, w_aa) stabilizing both alleles permanently!'
        },
        guidedExperiment: {
          goal: 'Compare Hardy-Weinberg stasis, genetic drift, and directional selection.',
          steps: [
            'Set s = 0, N = 800, p₀ = 0.5 and run 50 generations (verify p stays near 0.5).',
            'Drop N = 20 with s = 0 and watch random drift push p violently toward 0 or 1.',
            'Set N = 500, s = +0.25 and observe classic S-curve fixation of the favored allele.'
          ],
          observe: 'Small population bottlenecks cause erratic genetic drift even with zero selection!'
        },
        challenge: {
          title: 'Maintain Balanced Polymorphism',
          description: 'Use Heterozygote Advantage mode (w_Aa = 1.0, w_AA = 0.75, w_aa = 0.75) for 40+ generations keeping p inside [0.40, 0.60].',
          checkHint: 'Select Heterozygote Advantage preset and run 40+ generations.',
          targetSummary: 'Maintain balanced allele equilibrium p ∈ [0.40, 0.60]'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'In a large random-mating population in Hardy-Weinberg equilibrium, 9% have blue eyes (recessive bb). What percentage are heterozygous carriers (Bb)?', options: ['9%', '21%', '42%', '49%'], correctIndex: 2, explanation: 'q² = 0.09 → q = 0.30 → p = 0.70 → 2pq = 2(0.70)(0.30) = 0.42 (42%).', wrongExplanations: ['9% is bb.', '21% forgot the factor of 2 in 2pq.', '49% is homozygous dominant p².'] },
        { type: 'conceptual', prompt: 'Why is sickle-cell allele (HbS) preserved at ~10–15% frequency in malaria-endemic regions despite causing severe illness in homozygotes?', options: ['Genetic drift forces it up', 'Heterozygotes (HbA/HbS) gain malaria resistance (heterozygote advantage)', 'Recessive alleles always spread', 'Lack of mutation'], correctIndex: 1, explanation: 'Balancing selection favors heterozygotes over both homozygous extremes.', wrongExplanations: ['Selection maintains stable frequency independently of drift.', 'Dominance does not determine frequency.', 'Selection maintains the variant actively.'] },
        { type: 'prediction', prompt: 'When a severe storm wipes out 96% of an island beetle colony, surviving alleles shift randomly regardless of fitness. This is called:', options: ['Directional selection', 'Bottleneck genetic drift', 'Gene flow', 'Stabilizing selection'], correctIndex: 1, explanation: 'Drastic population shrinkage causes sampling error (bottleneck effect).', wrongExplanations: ['Storm survival was random, not trait-selected.', 'Gene flow requires immigration.', 'Stabilizing selects intermediate traits.'] },
        { type: 'multiple_choice', prompt: 'Which condition is NOT required for Hardy-Weinberg equilibrium?', options: ['No natural selection', 'Infinitely large population (no drift)', 'Dominant alleles outnumber recessive ones', 'Random mating'], correctIndex: 2, explanation: 'Any p and q stay unchanged in Hardy-Weinberg regardless of which allele is more common.', wrongExplanations: ['Zero selection is required.', 'Large N prevents drift.', 'Random mating prevents genotype distortion.'] },
        { type: 'scenario', prompt: 'Overuse of an antibiotic stops working on bacteria because:', options: ['Bacteria consciously learn how to resist drugs', 'Pre-existing resistant mutants survive treatment and reproduce preferentially', 'The antibiotic turns into sugar', 'Bacteria turn into viruses'], correctIndex: 1, explanation: 'Selection acts on random pre-existing variation inside bacterial colonies.', wrongExplanations: ['Organisms do not invent mutations on demand.', 'Chemistry unchanged.', 'Kingdoms do not swap.'] }
      ]
    },
    {
      id: 'bio-11', simId: 'bio-11-ecosystems', code: 'BIO-11',
      title: 'Ecosystems and Food Webs',
      topicName: 'Trophic Pyramids & Lotka-Volterra Cycles',
      shortDescription: 'Simulate coupled Grass → Prey → Predator Lotka-Volterra population oscillations and the 10% trophic energy pyramid.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Trophic Web & Predator-Prey Lab', is3D: false, motif: 'calculus',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#ffe066',
      keywords: ['ecosystem', 'food web', 'lotka volterra', 'trophic pyramid', 'predator prey', 'carrying capacity'],
      edu: {
        intro: 'Ecosystems sustain life by cycling chemical nutrients endlessly while energy flows one-way from sunlight through producers and consumers with ~90% metabolic loss per trophic step.',
        objectives: [
          'Trace phase-lagged predator-prey Lotka-Volterra oscillations.',
          'Quantify the 10% Rule explaining why top apex predators are scarce compared to plants.',
          'Observe trophic cascades when apex predators or primary producers are perturbed.'
        ],
        concept: 'When rabbits multiply, foxes soon feast and boom — which crashes rabbits, starving foxes until grass and rabbits rebound. Meanwhile, only ~10% of biomass energy transfers up each trophic level.',
        definitions: [
          { term: 'Trophic Level', def: 'Feeding tier: Producers (autotrophs), Primary, Secondary, Tertiary consumers.' },
          { term: '10% Rule', def: 'Roughly 90% of ingested energy is lost as metabolic heat/respiration at each trophic transfer.' },
          { term: 'Trophic Cascade', def: 'Ripple effects propagating up or down a food web when one species shifts.' }
        ],
        formula: 'dR/dt = αR − βRF   |   dF/dt = δRF − γF   |   E_n = E₀ × (0.10)^n',
        variables: [
          { symbol: 'Grass Cap', name: 'Producer growth', unit: 'K', meaning: 'Carrying capacity of plants' },
          { symbol: 'Prey Birth', name: 'Rabbit rate α', unit: 'rate', meaning: 'Herbivore reproduction' },
          { symbol: 'Predation', name: 'Fox attack β', unit: 'rate', meaning: 'Predator capture rate' }
        ],
        units: 'Individuals, kcal / m² / yr',
        workedExample: {
          problem: 'If producers capture 50,000 kcal/m²/yr from sunlight, how much reaches Tertiary Consumers (3 steps up)?',
          steps: [
            'Primary consumers (herbivores): 50,000 × 0.10 = 5,000 kcal.',
            'Secondary consumers: 5,000 × 0.10 = 500 kcal.',
            'Tertiary apex predators: 500 × 0.10 = 50 kcal (0.1% of plant energy!).'
          ],
          answer: '50 kcal/m²/yr (explaining short food chains)'
        },
        realWorld: ['Yellowstone wolf reintroduction restoring river vegetation via deer control', 'Bioaccumulation of mercury/DDT toxins magnifying up marine food chains', 'Sustainable fishery harvest quotas'],
        mistakes: ['Saying energy recycles like carbon — energy flows ONE-WAY from sun to heat, while matter (C, N, P) recycles!', 'Thinking eliminating all predators keeps prey permanently happy — unchecked prey overgrazes producers and crashes into starvation!'],
        levels: {
          beginner: 'Watch rabbit and fox populations chase each other in repeating waves.',
          intermediate: 'Compare 10% energy pyramid bars alongside real-time population time series.',
          advanced: 'Remove apex predators mid-run to observe herbivore boom followed by producer collapse.'
        },
        guidedExperiment: {
          goal: 'Observe stable predator-prey phase lag and trigger a trophic cascade.',
          steps: [
            'Run balanced ecosystem and note that Predator peaks always lag ~quarter-cycle behind Prey peaks.',
            'Click "Remove Predators" and watch Prey surge briefly before stripping Producers.',
            'Reset and adjust carrying capacity to stabilize oscillations.'
          ],
          observe: 'Removing foxes temporarily helps rabbits, then collapses vegetation unless regulated.'
        },
        challenge: {
          title: 'Coexisting Three-Tier Ecosystem',
          description: 'Sustain all three trophic levels (Producers > 20, Prey > 10, Predators > 5) simultaneously past day 120.',
          checkHint: 'Avoid excessive Predation β (> 0.04) and keep Producer growth balanced.',
          targetSummary: 'Sustain all 3 tiers past t = 120 days'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An ecosystem’s plants store 20,000 kJ of energy. Approximately how much reaches secondary consumers (carnivores eating herbivores)?', options: ['2,000 kJ', '200 kJ', '20 kJ', '10,000 kJ'], correctIndex: 1, explanation: 'Two steps (Producers → Primary → Secondary): 20,000 × 0.10 × 0.10 = 200 kJ.', wrongExplanations: ['2,000 kJ is primary herbivores.', '20 kJ is tertiary consumers.', '90% is lost per step.'] },
        { type: 'prediction', prompt: 'In predator-prey cycles, when the prey population reaches its peak, what happens to the predator population immediately afterward?', options: ['Peaks slightly AFTER the prey peak', 'Crashes to zero immediately', 'Peaks before prey', 'Stays flat'], correctIndex: 0, explanation: 'Abundant food fuels predator reproduction so predator numbers lag behind prey peaks.', wrongExplanations: ['Predators thrive while prey is abundant.', 'Predator peaks follow prey peaks.', 'Coupled populations oscillate together.'] },
        { type: 'conceptual', prompt: 'Why do terrestrial food chains rarely exceed 4 or 5 trophic levels?', options: ['Apex animals get bored', 'Only ~10% energy survives each step, leaving insufficient energy above level 4–5', 'Sun stops shining on predators', 'DNA limits chain length'], correctIndex: 1, explanation: 'Exponential 0.1^n energy attenuation leaves too little biomass to sustain viable higher populations.', wrongExplanations: ['Thermodynamic bottleneck governs chains.', 'Energy budget falls below survival threshold.', 'Purely energetic limitation.'] },
        { type: 'multiple_choice', prompt: 'Unlike energy, elements like Carbon and Nitrogen in an ecosystem:', options: ['Flow one-way out into space', 'Cycle continuously between organisms, soil, water, and atmosphere', 'Exist only in predators', 'Are destroyed by decomposers'], correctIndex: 1, explanation: 'Decomposers mineralize organic matter back to plants, closing biochemical cycles.', wrongExplanations: ['Energy dissipates as heat; matter cycles.', 'All tiers share C and N.', 'Decomposers liberate nutrients rather than destroying atoms.'] },
        { type: 'scenario', prompt: 'Sea otters eat sea urchins, and sea urchins graze giant kelp forests. Removing sea otters causes kelp forests to:', options: ['Double in size', 'Collapse into barren urchin reefs (trophic cascade)', 'Turn tropical', 'Eat whales'], correctIndex: 1, explanation: 'Without keystone otter predation, urchin populations explode and clear-cut kelp.', wrongExplanations: ['Unchecked grazers destroy kelp.', 'Classic marine trophic cascade.', 'Unrelated.'] }
      ]
    },
    {
      id: 'bio-12', simId: 'bio-12-photosynthesis', code: 'BIO-12',
      title: 'Photosynthesis',
      topicName: 'Light Reactions, Calvin Cycle & Limiting Factors',
      shortDescription: 'Vary photon intensity, wavelength color, CO₂ ppm, and temperature to track chloroplast O₂ bubbling and glucose output.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Chloroplast Photon & Calvin Lab', is3D: true, motif: 'cell',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#d7ff3a',
      keywords: ['photosynthesis', 'chlorophyll', 'calvin cycle', 'thylakoid', 'rubisco', 'oxygen', 'absorption spectrum'],
      edu: {
        intro: 'Photosynthesis harvests solar photons inside chloroplasts to split water, liberate breathable oxygen, and fix atmospheric CO₂ into carbohydrates via the Calvin cycle.',
        objectives: [
          'Link Light Reactions (thylakoid: H₂O → O₂ + ATP + NADPH) to the Calvin Cycle (stroma: CO₂ → G3P/glucose).',
          'Measure rate-limiting plateaus across light intensity, CO₂ concentration, and temperature.',
          'Explain why green leaves reflect green (~550 nm) while absorbing red (~680 nm) and blue (~450 nm) light.'
        ],
        concept: 'Photosynthetic rate climbs linearly with light until Rubisco enzyme speed or CO₂ availability becomes the bottleneck. Excess heat (>40 °C) denatures Calvin enzymes and slams rate back to zero.',
        definitions: [
          { term: 'Chlorophyll a/b', def: 'Pigments absorbing violet-blue and red photons while reflecting green wavelengths.' },
          { term: 'Light Reactions', def: 'Thylakoid electron transport splitting H₂O to generate ATP, NADPH, and O₂ gas.' },
          { term: 'Calvin Cycle', def: 'Stroma carbon-fixation cycle consuming ATP and NADPH to reduce CO₂ into sugar.' }
        ],
        formula: '6 CO₂ + 6 H₂O + photons → C₆H₁₂O₆ + 6 O₂',
        variables: [
          { symbol: 'Light', name: 'Irradiance', unit: '%', meaning: '0–100% photon flux' },
          { symbol: 'λ Color', name: 'Wavelength', unit: 'nm', meaning: '450 Blue, 550 Green, 660 Red, White' },
          { symbol: 'CO₂', name: 'CO₂ ppm', unit: 'ppm', meaning: '50–1200 ppm' },
          { symbol: 'Temp', name: 'Temperature', unit: '°C', meaning: '5–50 °C enzyme curve' }
        ],
        units: 'μmol O₂ / min, nm, ppm, °C',
        workedExample: {
          problem: 'A plant sits under intense blue light (90%) at 25 °C, yet O₂ production stalls at 200 ppm CO₂. Raising CO₂ to 800 ppm doubles rate. Why?',
          steps: [
            'At 200 ppm, CO₂ substrate was the limiting factor starving the Calvin cycle (and backing up ATP/NADPH).',
            'Raising CO₂ lets Rubisco match the fast light reactions up to the next plateau.'
          ],
          answer: 'CO₂ was the Blackman limiting factor'
        },
        realWorld: ['Greenhouse CO₂ enrichment and purple/red LED vertical farming', 'Global oceanic phytoplankton producing ~50% of Earth’s O₂', 'Artificial photosynthesis solar-fuel catalysts'],
        mistakes: ['Thinking oxygen bubbles come from splitting CO₂ — heavy-isotope O-18 tracing proves ALL released O₂ comes from H₂O water!', 'Thinking green light drives photosynthesis well — chlorophyll reflects green, making green light the least effective visible color!'],
        levels: {
          beginner: 'Watch oxygen bubbles stream out rapidly under Red or Blue light and slow dramatically under Green light.',
          intermediate: 'Identify which factor (Light, CO₂, or Temperature) is currently capping photosynthetic rate.',
          advanced: 'Inspect non-cyclic photophosphorylation ATP/NADPH coupling and high-temperature Rubisco denaturation.'
        },
        guidedExperiment: {
          goal: 'Observe green-light dip and identify Blackman limiting plateaus.',
          steps: [
            'Set White light 80%, CO₂ 450 ppm, Temp 25 °C and note O₂ bubble rate.',
            'Switch Light Color to Green (550 nm) and watch rate plummet; compare against Red (660 nm) and Blue (450 nm).',
            'Raise Temp past 43 °C and observe rapid thermal enzyme denaturation.'
          ],
          observe: 'Plants appear green precisely because chlorophyll rejects green photons and absorbs red & blue energy.'
        },
        challenge: {
          title: 'Peak Leaf Productivity',
          description: 'Optimize wavelength, light intensity, CO₂, and temperature to exceed 85% maximum photosynthetic O₂ output.',
          checkHint: 'Use Red/Blue or White light ≥ 85%, CO₂ ≥ 700 ppm, and optimal enzyme Temp 25–30 °C.',
          targetSummary: 'Reach ≥ 85% peak photosynthetic O₂ rate'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Isotope-labeling experiments (using H₂¹⁸O vs C¹⁸O₂) proved that all O₂ gas released by plants comes from:', options: ['Carbon dioxide', 'Splitting water (H₂O) in Photosystem II', 'Atmospheric nitrogen', 'Chlorophyll breakdown'], correctIndex: 1, explanation: 'Photosystem II splits water (2 H₂O → 4 H⁺ + 4 e⁻ + O₂).', wrongExplanations: ['CO₂ oxygen ends up inside glucose and water.', 'Nitrogen is not involved in light splitting.', 'Chlorophyll acts catalytically.'] },
        { type: 'prediction', prompt: 'Under monochromatic light of equal photon intensity, which color produces the LOWEST photosynthetic rate in green spinach leaves?', options: ['Blue (450 nm)', 'Red (660 nm)', 'Green (540 nm)', 'Violet (410 nm)'], correctIndex: 2, explanation: 'Chlorophyll pigments absorb weakly in the green band and reflect it back.', wrongExplanations: ['Blue drives peak absorption.', 'Red matches chlorophyll a Qy peak.', 'Violet-blue excites strongly.'] },
        { type: 'multiple_choice', prompt: 'Where inside the chloroplast does the Calvin cycle (carbon fixation) occur?', options: ['Thylakoid lumen', 'Stroma fluid', 'Outer cell wall', 'Mitochondrial matrix'], correctIndex: 1, explanation: 'Light reactions run in thylakoid membranes; soluble Rubisco fixes CO₂ in the surrounding stroma.', wrongExplanations: ['Thylakoids hold photosystems and proton gradients.', 'Outside chloroplast.', 'Wrong organelle.'] },
        { type: 'scenario', prompt: 'At 48 °C under bright sunlight and high CO₂, photosynthesis drops precipitously because:', options: ['Water boils inside chloroplasts', 'Heat denatures Rubisco and photosystem proteins, ruining active sites', 'Photons slow down', 'Leaves run out of CO₂'], correctIndex: 1, explanation: 'Thermal agitation unfolds 3D enzyme structures above optimal ~30–35 °C.', wrongExplanations: ['48 °C is far below 100 °C.', 'Speed of light c never slows.', 'CO₂ was high.'] },
        { type: 'formula', prompt: 'How many CO₂ molecules must the Calvin cycle fix to synthesize ONE 6-carbon glucose molecule?', options: ['1', '3', '6', '12'], correctIndex: 2, explanation: '6 CO₂ provide 6 carbon atoms for C₆H₁₂O₆.', wrongExplanations: ['1 CO₂ gives 1 C.', '3 CO₂ makes one net 3-carbon G3P (half a glucose).', '12 would yield two glucoses.'] }
      ]
    },
    {
      id: 'bio-13', simId: 'bio-13-respiration', code: 'BIO-13',
      title: 'Cellular Respiration',
      topicName: 'Glycolysis, Krebs & Electron Transport Chain',
      shortDescription: 'Track glucose oxidation through Glycolysis, Pyruvate Oxidation, Citric Acid Cycle, and Oxidative Phosphorylation with O₂ toggle.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Mitochondrial Respiration & ATP Synthase Lab', is3D: true, motif: 'cell',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#f4f1ea',
      keywords: ['cellular respiration', 'glycolysis', 'krebs cycle', 'electron transport chain', 'atp synthase', 'fermentation'],
      edu: {
        intro: 'Cellular respiration breaks down glucose systematically to capture energy in ~30–32 ATP molecules per glucose, shifting immediately to low-yield fermentation when oxygen runs scarce.',
        objectives: [
          'Compare ATP yields of Glycolysis (2 ATP), Citric Acid Cycle (2 ATP), and Oxidative Phosphorylation (~28 ATP).',
          'Explain Oxygen’s crucial role as the final electron acceptor at Complex IV.',
          'Observe NADH/FADH₂ buildup and lactic-acid fermentation when O₂ drops to zero.'
        ],
        concept: 'Rather than burning glucose in one explosive flash, cells strip high-energy electrons into NADH and FADH₂, pumping H⁺ across the inner mitochondrial membrane so ATP Synthase spins out ATP cleanly — unless missing O₂ clogs the electron chain.',
        definitions: [
          { term: 'Glycolysis', def: 'Cytosolic 10-step split of 6C glucose into two 3C pyruvates, netting 2 ATP and 2 NADH without O₂.' },
          { term: 'Citric Acid (Krebs) Cycle', def: 'Mitochondrial matrix cycle oxidizing acetyl-CoA to CO₂ while loading NADH and FADH₂.' },
          { term: 'ATP Synthase', def: 'Rotary molecular turbine driven by chemiosmotic H⁺ proton flow.' }
        ],
        formula: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~30–32 ATP   |   Anaerobic: 2 ATP + Lactate/Ethanol',
        variables: [
          { symbol: 'O₂ Supply', name: 'Oxygen %', unit: '0–100%', meaning: 'Aerobic vs anaerobic fermentation switch' },
          { symbol: 'Glucose', name: 'Fuel rate', unit: 'mM', meaning: 'Substrate availability' }
        ],
        units: 'ATP / glucose, NADH, CO₂',
        workedExample: {
          problem: 'Compare total ATP produced from 3 glucose molecules under full aerobic O₂ vs anaerobic fermentation.',
          steps: [
            'Aerobic (~32 ATP/glucose): 3 × 32 = 96 ATP.',
            'Anaerobic fermentation (2 ATP/glucose from glycolysis): 3 × 2 = 6 ATP (16× less!).'
          ],
          answer: 'Aerobic: 96 ATP vs Anaerobic: 6 ATP'
        },
        realWorld: ['Muscle lactic-acid burn during anaerobic sprints (VO₂ max)', 'Yeast bread rising & ethanol brewing fermentation', 'Cyanide poisoning blocking Complex IV oxygen acceptance'],
        mistakes: ['Thinking Glycolysis requires oxygen — Glycolysis runs in cytosol with or without O₂!', 'Thinking fermentation makes extra ATP — fermentation ONLY regenerates NAD⁺ so Glycolysis keeps netting 2 ATP!'],
        levels: {
          beginner: 'Oxygen keeps the powerhouse spinning at ~32 ATP per sugar; without oxygen, cells drop to emergency 2 ATP.',
          intermediate: 'Follow NADH and H⁺ proton gradient driving the rotary ATP Synthase turbine.',
          advanced: 'Inspect Complex I–IV redox stall and proton-motive force collapse when O₂ = 0%.'
        },
        guidedExperiment: {
          goal: 'Compare aerobic ~32 ATP yield against anaerobic bottleneck.',
          steps: [
            'Run at 100% O₂ and inspect active Glycolysis → Krebs → ETC → ~32 ATP.',
            'Drag O₂ down to 0% and watch ETC Complex IV stall, Krebs halt, and Lactate fermentation engage at 2 ATP.',
            'Restore O₂ to watch stored proton gradient resume ATP production.'
          ],
          observe: 'Without O₂ accepting terminal electrons, NADH cannot re-oxidize back to NAD⁺ for Krebs, collapsing mitochondrial ATP.'
        },
        challenge: {
          title: 'Trigger Anaerobic Fermentation Switch',
          description: 'Drop oxygen low enough to force the cell into pure 2-ATP Glycolysis + Fermentation mode, then restore full aerobic (> 30 ATP) output.',
          checkHint: 'Slide O₂ down to 0%, observe 2 ATP, then return O₂ ≥ 50%.',
          targetSummary: 'Verify 2-ATP anaerobic drop and restore ≥ 30 ATP aerobic output'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'What is the exact chemical role of the oxygen (O₂) we breathe in cellular respiration?', options: ['Directly breaks glucose in glycolysis', 'Serves as the final electron acceptor at Complex IV forming H₂O', 'Makes CO₂', 'Replaces ATP synthase'], correctIndex: 1, explanation: 'O₂ pulls spent electrons off the ETC and combines with 2H⁺ to form water.', wrongExplanations: ['Glycolysis needs zero O₂.', 'Carbon atoms in CO₂ carry oxygens from glucose/water intermediates, not inhaled O₂ directly.', 'ATP synthase uses H⁺ gradient.'] },
        { type: 'prediction', prompt: 'If yeast switches from aerobic respiration to anaerobic fermentation on the same glucose budget, ATP output per glucose drops from ~32 to:', options: ['16', '8', '2', '0'], correctIndex: 2, explanation: 'Only glycolysis’s substrate-level 2 ATP remain active.', wrongExplanations: ['Krebs and ETC halt without O₂.', 'Pyruvate converts to ethanol without making ATP.', 'Glycolysis still nets 2 ATP.'] },
        { type: 'conceptual', prompt: 'Why must anaerobic cells convert pyruvate into lactate or ethanol instead of just stopping after glycolysis?', options: ['Lactate builds muscle', 'To oxidize NADH back to NAD⁺ so glycolysis does not run out of NAD⁺', 'To generate oxygen', 'To store CO₂'], correctIndex: 1, explanation: 'Without regenerating NAD⁺, step 6 of glycolysis stalls completely.', wrongExplanations: ['Lactate is a metabolic byproduct.', 'Fermentation creates zero O₂.', 'Lactate fermentation releases no CO₂.'] },
        { type: 'formula', prompt: 'Where inside the cell does the Citric Acid (Krebs) cycle take place?', options: ['Cytosol', 'Mitochondrial matrix', 'Inner membrane intermembrane space', 'Nucleolus'], correctIndex: 1, explanation: 'Pyruvate enters the mitochondrial matrix for decarboxylation and Krebs cycling.', wrongExplanations: ['Cytosol runs glycolysis.', 'Intermembrane space accumulates pumped H⁺ protons.', 'Nucleolus builds ribosomes.'] },
        { type: 'scenario', prompt: 'DNP (a classic uncoupler) pokes proton leaks through the inner mitochondrial membrane so H⁺ bypasses ATP Synthase. What happens?', options: ['ATP triples', 'ATP plunges while oxygen consumption and body heat spike dangerously', 'Glycolysis stops', 'Cell freezes'], correctIndex: 1, explanation: 'Proton gradient energy dissipates straight into thermal heat instead of spinning ATP Synthase.', wrongExplanations: ['Uncoupling collapses ATP synthesis.', 'Cells burn fuel frantically trying to rebuild the gradient.', 'Temperatures spike dangerously.'] }
      ]
    },
    {
      id: 'bio-14', simId: 'bio-14-enzyme', code: 'BIO-14',
      title: 'Enzyme Kinetics',
      topicName: 'Michaelis-Menten Curves & Inhibition',
      shortDescription: 'Vary substrate [S], temperature, pH, and competitive/non-competitive inhibitors to plot live Michaelis-Menten V_max and K_m.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Enzyme Binding + 2D Michaelis-Menten Lab', is3D: true, motif: 'calculus',
      cover: '#b9b7b2', spine: '#8f8d88', endpaper: '#ec3d8c',
      keywords: ['enzyme', 'michaelis menten', 'vmax', 'km', 'competitive inhibition', 'allosteric', 'active site'],
      edu: {
        intro: 'Enzymes are protein catalysts accelerating biochemical reactions millions of times by stabilizing transition states, following saturable Michaelis-Menten kinetics.',
        objectives: [
          'Interpret V_max (enzyme saturation ceiling) and K_m (substrate concentration reaching ½ V_max).',
          'Contrast Competitive inhibition (raises apparent K_m, same V_max) vs Non-competitive inhibition (lowers V_max, same K_m).',
          'Predict denaturation cliffs outside optimal pH and temperature.'
        ],
        concept: 'At low [S], rate grows nearly linearly because free active sites abound; at high [S], every enzyme molecule is occupied so velocity flattens at V_max = k_cat [E]_total. Lower K_m signals tighter substrate binding affinity.',
        definitions: [
          { term: 'V_max', def: 'Maximum catalytic rate when 100% of enzyme active sites are saturated.' },
          { term: 'Michaelis Constant (K_m)', def: 'Substrate concentration [S] where reaction rate equals exactly ½ V_max.' },
          { term: 'Competitive Inhibitor', def: 'Active-site mimic that can be outcompeted by flooding high [S].' }
        ],
        formula: 'v₀ = (V_max [S]) / (K_m + [S])   |   Competitive: K_m,app = α K_m   |   Non-comp: V_max,app = V_max / α',
        variables: [
          { symbol: '[S]', name: 'Substrate', unit: 'mM', meaning: '0–100 mM' },
          { symbol: 'Inhibitor', name: 'Inhibition mode', unit: 'None / Comp / Non-Comp', meaning: 'Compare inhibitor curves' },
          { symbol: 'Temp / pH', name: 'Environment', unit: '°C, pH', meaning: 'Denatures outside optimal window' }
        ],
        units: 'μmol/min (v₀), mM (K_m)',
        workedExample: {
          problem: 'An enzyme has V_max = 120 μM/s and K_m = 4.0 mM. Calculate initial rate v₀ at [S] = 12.0 mM.',
          steps: [
            'v₀ = (120 × 12) / (4 + 12) = 1440 / 16 = 90.0 μM/s (75% of V_max).'
          ],
          answer: 'v₀ = 90.0 μM/s'
        },
        realWorld: ['Statins competitively inhibiting HMG-CoA reductase for cholesterol', 'Methanol poisoning treated with high ethanol outcompeting alcohol dehydrogenase', 'Laundry protease/lipase enzymes tuned for cold water'],
        mistakes: ['Saying larger K_m means higher affinity — LARGER K_m means WEAKER affinity (more substrate needed for half-speed)!', 'Thinking adding lots of substrate rescues a non-competitive inhibitor — non-competitive binds an allosteric site, so V_max stays depressed!'],
        levels: {
          beginner: 'Enzymes act like busy checkout clerks: adding more shoppers speeds up sales only until all lanes are busy.',
          intermediate: 'Overlay Competitive vs Non-competitive inhibition curves against uninhibited control.',
          advanced: 'Verify half-maximal velocity crossing [S] = K_m and Lineweaver-Burk 1/v vs 1/[S] intercepts.'
        },
        guidedExperiment: {
          goal: 'Distinguish Competitive vs Non-competitive inhibition kinetically.',
          steps: [
            'Run Uninhibited baseline and record K_m (half-max [S]) and plateau V_max.',
            'Select Competitive Inhibitor: watch curve shift right (higher apparent K_m) yet converge toward the same V_max at high [S].',
            'Switch to Non-competitive Inhibitor: watch ceiling V_max drop cleanly while half-max K_m stays fixed.'
          ],
          observe: 'Flooding substrate overcomes competitive inhibition completely, never non-competitive inhibition.'
        },
        challenge: {
          title: 'Overcome Competitive Inhibition',
          description: 'With Competitive Inhibitor active (K_m,app increased), raise [S] sufficiently to achieve ≥ 80% of uninhibited V_max.',
          checkHint: 'Remember v = V_max [S]/(K_m,app + [S]) → push [S] ≥ 4 × K_m,app.',
          targetSummary: 'Reach ≥ 80% uninhibited V_max despite Competitive Inhibitor'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An enzyme displays V_max = 80 U and K_m = 5 mM. At [S] = 5 mM, reaction velocity v₀ equals:', options: ['20 U', '40 U', '60 U', '80 U'], correctIndex: 1, explanation: 'By definition, at [S] = K_m, v₀ = V_max / 2 = 40 U.', wrongExplanations: ['20 U is V_max/4.', '60 U is 3/4 V_max.', '80 U is infinite-substrate limit.'] },
        { type: 'conceptual', prompt: 'Adding a reversible COMPETITIVE inhibitor changes Michaelis-Menten parameters by:', options: ['Lowering V_max and leaving K_m unchanged', 'Increasing apparent K_m while leaving V_max unchanged', 'Lowering both V_max and K_m', 'Destroying the enzyme permanently'], correctIndex: 1, explanation: 'Excess substrate outcompetes active-site binding so V_max remains reachable, though requiring higher [S].', wrongExplanations: ['Lowering V_max with fixed K_m is non-competitive.', 'Lowering both is uncompetitive.', 'Reversible inhibitors dissociate cleanly.'] },
        { type: 'prediction', prompt: 'Enzyme A has K_m = 0.2 mM and Enzyme B has K_m = 10 mM for the same substrate. Which binds the substrate more tightly?', options: ['Enzyme A (lower K_m)', 'Enzyme B (higher K_m)', 'Equal affinity', 'Depends only on temperature'], correctIndex: 0, explanation: 'Lower K_m means half-saturation happens at much lower substrate concentration.', wrongExplanations: ['High K_m signifies weak binding.', '50× difference in K_m.', 'K_m measures binding directly.'] },
        { type: 'multiple_choice', prompt: 'Why does human pepsin work best at pH 2 while trypsin peaks near pH 8?', options: ['Different substrate masses', 'Amino acid R-groups require specific protonation states to hold active-site shape', 'Pepsin is made of lipids', 'Stomach lacks water'], correctIndex: 1, explanation: 'Extreme pH flips ionizable side-chain charges, unfolding or preserving catalytic geometry.', wrongExplanations: ['Both cleave peptide bonds.', 'Both are proteins.', 'Stomach juice is aqueous.'] },
        { type: 'scenario', prompt: 'How do emergency doctors treat ethylene glycol (antifreeze) poisoning using medical ethanol?', options: ['Ethanol neutralizes acid', 'Ethanol acts as a competitive substrate/inhibitor outcompeting alcohol dehydrogenase', 'Ethanol dissolves kidneys', 'Ethanol freezes blood'], correctIndex: 1, explanation: 'High ethanol hogs the active site until kidneys excrete ethylene glycol harmlessly before toxic oxidation.', wrongExplanations: ['Does not neutralize directly.', 'Protects kidneys from oxalate crystals!', 'Medical infusion maintains safe blood levels.'] }
      ]
    },
    {
      id: 'bio-15', simId: 'bio-15-heart', code: 'BIO-15',
      title: 'Human Heart and Blood Circulation',
      topicName: 'Four-Chamber Cardiac Cycle & ECG',
      shortDescription: 'Animate blood flow through all 4 heart chambers, valves, pulmonary/systemic loops, live Wiggers pressure & ECG trace.',
      academicLevel: 'School', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D 4-Chamber Cardiac & ECG Lab', is3D: true, motif: 'circuit',
      cover: '#f0491f', spine: '#c23612', endpaper: '#141414',
      keywords: ['heart', 'circulation', 'systole', 'diastole', 'ecg', 'valves', 'cardiac output', 'pulmonary'],
      edu: {
        intro: 'The human heart functions as a dual synchronized muscular pump sending deoxygenated blood through the lungs for gas exchange while propelling oxygenated blood throughout the body.',
        objectives: [
          'Trace exact blood order: Vena Cava → RA → Tricuspid → RV → Pulmonary Artery → Lungs → PV → LA → Mitral → LV → Aorta.',
          'Correlate P-QRS-T ECG waves with atrial contraction, ventricular systole, and repolarization.',
          'Compute Cardiac Output CO = Heart Rate × Stroke Volume across rest and exercise.'
        ],
        concept: 'Deoxygenated blue-coded systemic venous blood enters the right side and pumps gently at ~25 mmHg to delicate lungs, whereas the thick muscular left ventricle squeezes oxygenated blood at ~120 mmHg across the entire body.',
        definitions: [
          { term: 'Systole vs Diastole', def: 'Ventricular contraction/ejection phase vs ventricular relaxation/filling phase.' },
          { term: 'Cardiac Output (CO)', def: 'Total blood pumped per minute: CO = HR (bpm) × Stroke Volume (mL).' },
          { term: 'QRS Complex', def: 'Sharp electrical ECG spike triggering rapid ventricular depolarization and systole.' }
        ],
        formula: 'CO = HR × SV   |   MAP ≈ Diastolic + ⅓(Systolic − Diastolic)',
        variables: [
          { symbol: 'HR', name: 'Heart Rate', unit: 'bpm', meaning: '45–180 beats per minute' },
          { symbol: 'SV', name: 'Stroke Volume', unit: 'mL', meaning: '50–120 mL per beat' }
        ],
        units: 'bpm, mL/beat, L/min, mmHg',
        workedExample: {
          problem: 'At rest, HR = 70 bpm and Stroke Volume = 70 mL. During a sprint, HR rises to 160 bpm and SV climbs to 110 mL. Compare Cardiac Output.',
          steps: [
            'Rest: CO = 70 × 70 = 4,900 mL/min = 4.90 L/min.',
            'Sprint: CO = 160 × 110 = 17,600 mL/min = 17.6 L/min (3.6× surge!).'
          ],
          answer: 'Rest 4.90 L/min → Exercise 17.6 L/min'
        },
        realWorld: ['12-lead hospital ECG arrhythmia & ischemia diagnostics', 'Artificial heart valves & left ventricular assist devices', 'Endurance athlete resting bradycardia (large SV = low resting HR)'],
        mistakes: ['Thinking ALL arteries carry oxygenated blood — the Pulmonary Artery carries DEOXYGENATED blood away from the RV to the lungs! (Artery = Away from heart).', 'Thinking valves actively pump blood — valves open and shut strictly passively due to pressure differences!'],
        levels: {
          beginner: 'Follow blood color turning from oxygen-poor blue in the right heart to bright oxygen-rich red returning from the lungs.',
          intermediate: 'Match heart sounds ("lub" AV valve snap / "dub" semilunar snap) to live ECG P-QRS-T waves.',
          advanced: 'Inspect left ventricular vs aortic pressure crossover driving valve opening.'
        },
        guidedExperiment: {
          goal: 'Compare resting cardiac cycle against aerobic exercise demand.',
          steps: [
            'Run at Rest (HR = 72 bpm, SV = 70 mL) noting ~5.0 L/min Cardiac Output and valve timing.',
            'Raise HR = 150 bpm, SV = 105 mL and observe shortened diastolic filling time alongside >15 L/min output.',
            'Inspect live ECG QRS spike immediately preceding ventricular systole.'
          ],
          observe: 'Electrical depolarization (QRS) always slightly precedes mechanical contraction.'
        },
        challenge: {
          title: 'Athletic Cardiac Output Target',
          description: 'Achieve Cardiac Output CO ≥ 15.0 L/min while keeping Heart Rate ≤ 150 bpm.',
          checkHint: 'Boost Stroke Volume ≥ 100 mL at HR = 150 bpm (150 × 100 = 15.0 L/min).',
          targetSummary: 'Reach CO ≥ 15.0 L/min with HR ≤ 150 bpm'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Which blood vessel carries DEOXYGENATED blood AWAY from the heart to the lungs?', options: ['Aorta', 'Pulmonary Vein', 'Pulmonary Artery', 'Carotid Artery'], correctIndex: 2, explanation: 'Arteries carry blood AWAY from the heart; pulmonary artery carries venous RV blood to alveoli.', wrongExplanations: ['Aorta carries oxygenated blood to body.', 'Pulmonary vein returns oxygenated blood from lungs to LA.', 'Carotid supplies brain with oxygenated blood.'] },
        { type: 'formula', prompt: 'An endurance runner has resting HR = 50 bpm and Stroke Volume = 100 mL. Cardiac Output is:', options: ['2.0 L/min', '5.0 L/min', '7.5 L/min', '15.0 L/min'], correctIndex: 1, explanation: '50 × 100 mL = 5,000 mL/min = 5.0 L/min.', wrongExplanations: ['Check multiplication.', '5.0 L/min is normal resting CO.', 'Too high for 50 bpm.'] },
        { type: 'multiple_choice', prompt: 'Which valve separates the Left Atrium from the thick-walled Left Ventricle?', options: ['Tricuspid valve', 'Pulmonary semilunar valve', 'Mitral (bicuspid) valve', 'Aortic valve'], correctIndex: 2, explanation: 'Mitral/bicuspid sits between LA and LV; tricuspid sits on the right side.', wrongExplanations: ['Tricuspid is RA → RV.', 'Pulmonary leaves RV.', 'Aortic leaves LV.'] },
        { type: 'prediction', prompt: 'On an electrocardiogram (ECG), the tall sharp QRS complex represents:', options: ['Atrial contraction', 'Ventricular depolarization right before systole', 'Ventricular relaxation', 'Valve closure sound'], correctIndex: 1, explanation: 'Fast electrical sweep across thick ventricular walls triggers QRS spike.', wrongExplanations: ['P wave is atrial depolarization.', 'T wave is ventricular repolarization.', 'Sounds come from valves, ECG measures electricity.'] },
        { type: 'scenario', prompt: 'Why is the muscular wall of the Left Ventricle roughly 3× thicker than the Right Ventricle?', options: ['LV holds 3× more blood volume', 'LV must pump against high systemic arterial resistance (~120 mmHg vs ~25 mmHg)', 'RV only beats every third pulse', 'LV makes red blood cells'], correctIndex: 1, explanation: 'Both ventricles pump equal stroke volume per beat, but systemic circuit resistance is ~5× higher than pulmonary.', wrongExplanations: ['Equal stroke volumes prevent lung flooding.', 'Both beat synchronously.', 'Bone marrow makes RBCs.'] }
      ]
    },
    {
      id: 'bio-16', simId: 'bio-16-neuron', code: 'BIO-16',
      title: 'Neuron and Action Potential',
      topicName: 'Hodgkin-Huxley Threshold & Ion Channels',
      shortDescription: 'Inject stimulus current into an axon to cross the −55 mV threshold, fire an all-or-none +35 mV spike, and propagate down myelinated nodes.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 7, learningLevel: 4.9,
      simulationType: '3D Axon Ion-Channel & Voltage Lab', is3D: true, motif: 'wave',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['neuron', 'action potential', 'axon', 'sodium', 'potassium', 'threshold', 'myelin', 'saltatory'],
      edu: {
        intro: 'Neurons transmit crisp long-distance digital signals via all-or-none action potentials — rapid voltage reversals powered by voltage-gated Sodium and Potassium channels.',
        objectives: [
          'Explain why resting membrane potential sits near −70 mV (Na⁺/K⁺ pump + K⁺ leak channels).',
          'Trigger threshold (−55 mV) to watch fast Na⁺ depolarization (+35 mV) followed by K⁺ repolarization & hyperpolarization.',
          'Compare continuous unmyelinated propagation against fast saltatory jumping across myelin Nodes of Ranvier.'
        ],
        concept: 'Subthreshold inputs die out locally; crossing −55 mV unleashes positive-feedback opening of voltage-gated Na⁺ channels. Na⁺ inactivation plus delayed K⁺ efflux resets membrane voltage through a brief refractory dip preventing backward echo.',
        definitions: [
          { term: 'Threshold (−55 mV)', def: 'Critical voltage triggering explosive all-or-none Na⁺ channel opening.' },
          { term: 'Refractory Period', def: 'Brief recovery window after a spike enforcing unidirectional axon travel.' },
          { term: 'Saltatory Conduction', def: 'Rapid hopping of action potentials from one Node of Ranvier to the next across myelin insulation.' }
        ],
        formula: 'I_stim > I_th → V_m: −70 mV → −55 mV (th) → +35 mV (Na⁺) → −80 mV (K⁺) → −70 mV',
        variables: [
          { symbol: 'I_stim', name: 'Stimulus Pulse', unit: 'nA', meaning: 'Depolarizing current pulse strength' },
          { symbol: 'Myelin', name: 'Myelination', unit: 'on/off', meaning: 'Compare slow continuous vs fast saltatory axon' }
        ],
        units: 'Millivolts (mV), milliseconds (ms), m/s speed',
        workedExample: {
          problem: 'A neuron at −70 mV receives a 0.4 nA pulse reaching −59 mV, then receives a 1.5 nA pulse reaching −48 mV. Describe both responses.',
          steps: [
            '0.4 nA stops at −59 mV (below −55 mV threshold) → passive graded blip fades back to −70 mV.',
            '1.5 nA crosses −55 mV → fires full +35 mV all-or-none action potential down the axon!'
          ],
          answer: '0.4 nA: no spike; 1.5 nA: full +35 mV action potential'
        },
        realWorld: ['Local anesthetics (lidocaine) blocking voltage-gated Na⁺ channels to stop pain signals', 'Multiple sclerosis (demyelination slowing nerve conduction)', 'Tetrodotoxin (pufferfish toxin) paralyzing Na⁺ pores'],
        mistakes: ['Thinking stronger stimuli produce TALLER action potentials — amplitude stays fixed (+35 mV) while stronger stimuli encode intensity via HIGHER FIRING FREQUENCY!', 'Thinking Na⁺/K⁺ ATP pump directly drives the 1 ms spike — passive downhill diffusion through open channels fires the spike, while the pump maintains ion gradients over hours!'],
        levels: {
          beginner: 'Push stimulus past −55 mV to watch Sodium rush in, Potassium rush out, and the signal race down the axon.',
          intermediate: 'Toggle Myelin ON/OFF to measure dramatic conduction speed boost across Nodes of Ranvier.',
          advanced: 'Inspect Hodgkin-Huxley activation/inactivation gates (m, h, n) across absolute vs relative refractory periods.'
        },
        guidedExperiment: {
          goal: 'Verify all-or-none threshold and myelinated saltatory speed boost.',
          steps: [
            'Inject weak Stimulus = 0.5 nA (subthreshold) and verify failure to reach −55 mV.',
            'Raise Stimulus = 1.6 nA and watch peak hit +35 mV regardless of whether I_stim is 1.6 nA or 3.5 nA.',
            'Toggle Myelin = On and observe rapid saltatory conduction along the axon.'
          ],
          observe: 'Spike peak stays locked at ~+35 mV (all-or-none), while conduction velocity jumps dramatically with myelin.'
        },
        challenge: {
          title: 'Fire Myelinated Saltatory Signal',
          description: 'Trigger an all-or-none action potential (peak ≥ +25 mV) along a Myelinated axon.',
          checkHint: 'Turn Myelin ON and pulse Stimulus ≥ 1.2 nA to exceed −55 mV threshold.',
          targetSummary: 'Fire ≥ +25 mV action potential with Myelin ON'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'The steep upward rising phase (depolarization toward +35 mV) of an action potential is caused by:', options: ['K⁺ ions rushing out', 'Voltage-gated Na⁺ channels opening and Na⁺ rushing INTO the cell', 'Cl⁻ entering', 'The Na⁺/K⁺ pump speeding up'], correctIndex: 1, explanation: 'Massive inward Na⁺ current drives membrane potential toward E_Na (~+55 mV).', wrongExplanations: ['K⁺ efflux drives repolarization downward.', 'Cl⁻ hyperpolarizes.', 'ATP pump maintains baseline gradients slowly.'] },
        { type: 'conceptual', prompt: 'How does the brain tell the difference between a gentle tap and a hard pinch if every action potential has the exact same +35 mV height?', options: ['Pinch spikes reach +100 mV', 'Stronger stimuli fire action potentials at a higher FREQUENCY (spikes/sec) and recruit more neurons', 'Action potentials travel slower', 'Myelin melts'], correctIndex: 1, explanation: 'Rate coding + population coding preserve intensity without altering spike amplitude.', wrongExplanations: ['Amplitude is all-or-none.', 'Conduction speed depends on axon diameter and myelin, not stimulus strength.', 'Myelin stays intact.'] },
        { type: 'prediction', prompt: 'What prevents an action potential from turning around and traveling backward toward the cell body?', options: ['One-way electrical diodes', 'Sodium channel inactivation during the absolute refractory period trailing the spike', 'Potassium blocks the soma', 'Myelin only conducts one way'], correctIndex: 1, explanation: 'Just-fired axon patches sit temporarily inactivated, forcing propagation strictly forward.', wrongExplanations: ['Axons are symmetric cylinders.', 'Potassium helps reset voltage.', 'Myelin insulates bidirectionally if stimulated mid-axon.'] },
        { type: 'scenario', prompt: 'Multiple sclerosis damages CNS myelin sheaths. What happens to affected axons?', options: ['Conduction velocity drops sharply or blocks completely between nodes', 'Action potentials grow taller', 'Resting potential flips to +70 mV', 'Axons turn to bone'], correctIndex: 0, explanation: 'Exposed axonal membrane leaks current across high capacitance, slowing/blocking saltatory jumps.', wrongExplanations: ['Amplitude falls or fails.', 'Ion concentrations keep rest negative.', 'Nerve tissue remains soft.'] },
        { type: 'formula', prompt: 'Normal resting membrane potential in mammalian neurons (~−70 mV) sits closest to the equilibrium potential of which ion?', options: ['Na⁺ (+55 mV)', 'Ca²⁺ (+120 mV)', 'K⁺ (−90 mV)', 'Cl⁻ (0 mV)'], correctIndex: 2, explanation: 'At rest, membrane K⁺ leak permeability dominates over Na⁺ permeability.', wrongExplanations: ['High resting Na⁺ permeability would depolarize the cell.', 'Ca²⁺ leak is negligible at rest.', 'K⁺ dominates baseline resting conductance.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'biology',
    subjectName: 'Biology',
    category: 'Biology',
    author: `Biology · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 32 + i
  }));
});
