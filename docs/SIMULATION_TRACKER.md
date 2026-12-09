# NOVA AI — 128 Simulation Books Verification Tracker

## Verification Scope
- **Total Registered Simulation Books:** 128 (8 subjects × 16 topics)
- **Automated Node Verification (`node tests/verify.js`):** All 128 catalog schemas, SVG covers, 640 quiz items, simulation factories (`tick`, `step`, `render`, interactive control callbacks, `getSnapshot` finite non-NaN metrics, `reset`, `destroy`), SQLite catalog seeding, and Express APIs passed.
- **Browser / Visual 3D WebGL Status:** Headless Node suite exercises Canvas 2D simulation paths and HTTP routes cleanly; desktop Chrome DevTools visual check depends on active browser session.

| # | ID | Sim ID | Subject | Topic Title | Level / Difficulty | Implementation | Automated Check |
|---|---|---|---|---|---|---|---|
| 1 | `phy-01` | `phy-01-projectile` | Physics | Projectile Motion | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 2 | `phy-02` | `phy-02-newton` | Physics | Newton's Laws of Motion | School / Beginner | Implemented | Verified (`verify.js`) |
| 3 | `phy-03` | `phy-03-incline` | Physics | Inclined Plane and Friction | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 4 | `phy-04` | `phy-04-pendulum` | Physics | Simple Pendulum | School / Beginner | Implemented | Verified (`verify.js`) |
| 5 | `phy-05` | `phy-05-shm` | Physics | Simple Harmonic Motion | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 6 | `phy-06` | `phy-06-collisions` | Physics | Elastic and Inelastic Collisions | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 7 | `phy-07` | `phy-07-circular` | Physics | Circular Motion | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 8 | `phy-08` | `phy-08-torque` | Physics | Rotational Dynamics and Torque | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 9 | `phy-09` | `phy-09-gravitation` | Physics | Gravitation and Orbital Mechanics | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 10 | `phy-10` | `phy-10-buoyancy` | Physics | Buoyancy and Archimedes' Principle | School / Beginner | Implemented | Verified (`verify.js`) |
| 11 | `phy-11` | `phy-11-bernoulli` | Physics | Bernoulli's Principle | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 12 | `phy-12` | `phy-12-waves` | Physics | Wave Interference and Superposition | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 13 | `phy-13` | `phy-13-doppler` | Physics | Sound Waves and Doppler Effect | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 14 | `phy-14` | `phy-14-optics` | Physics | Geometrical Optics | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 15 | `phy-15` | `phy-15-kirchhoff` | Physics | Electricity and Kirchhoff's Laws | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 16 | `phy-16` | `phy-16-thermo` | Physics | Thermodynamics and PV Diagrams | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 17 | `che-01` | `che-01-atomic` | Chemistry | Atomic Structure and Electron Orbitals | School / Beginner | Implemented | Verified (`verify.js`) |
| 18 | `che-02` | `che-02-econfig` | Chemistry | Electron Configuration | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 19 | `che-03` | `che-03-periodic` | Chemistry | Interactive Periodic Table | School / Beginner | Implemented | Verified (`verify.js`) |
| 20 | `che-04` | `che-04-vsepr` | Chemistry | Lewis Structures and Molecular Geometry | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 21 | `che-05` | `che-05-bonding` | Chemistry | Ionic and Covalent Bonding | School / Beginner | Implemented | Verified (`verify.js`) |
| 22 | `che-06` | `che-06-balancing` | Chemistry | Chemical Equation Balancing | School / Beginner | Implemented | Verified (`verify.js`) |
| 23 | `che-07` | `che-07-stoich` | Chemistry | Stoichiometry and Limiting Reagents | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 24 | `che-08` | `che-08-molarity` | Chemistry | Molarity and Solution Dilution | School / Beginner | Implemented | Verified (`verify.js`) |
| 25 | `che-09` | `che-09-ph` | Chemistry | Acid-Base pH Simulator | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 26 | `che-10` | `che-10-titration` | Chemistry | Acid-Base Titration | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 27 | `che-11` | `che-11-gas-laws` | Chemistry | Gas Laws | School / Beginner | Implemented | Verified (`verify.js`) |
| 28 | `che-12` | `che-12-calorimetry` | Chemistry | Calorimetry and Enthalpy | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 29 | `che-13` | `che-13-kinetics` | Chemistry | Chemical Reaction Kinetics | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 30 | `che-14` | `che-14-equilibrium` | Chemistry | Chemical Equilibrium | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 31 | `che-15` | `che-15-redox` | Chemistry | Redox Reactions and Electrochemistry | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 32 | `che-16` | `che-16-organic` | Chemistry | Organic Chemistry and Functional Groups | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 33 | `bio-01` | `bio-01-cell` | Biology | Cell Structure and Organelles | School / Beginner | Implemented | Verified (`verify.js`) |
| 34 | `bio-02` | `bio-02-osmosis` | Biology | Diffusion and Osmosis | School / Beginner | Implemented | Verified (`verify.js`) |
| 35 | `bio-03` | `bio-03-mitosis` | Biology | Mitosis and Cell Division | School / Beginner | Implemented | Verified (`verify.js`) |
| 36 | `bio-04` | `bio-04-meiosis` | Biology | Meiosis and Genetic Variation | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 37 | `bio-05` | `bio-05-dna-rep` | Biology | DNA Replication | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 38 | `bio-06` | `bio-06-transcription` | Biology | Transcription and RNA | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 39 | `bio-07` | `bio-07-translation` | Biology | Translation and Protein Synthesis | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 40 | `bio-08` | `bio-08-mendel` | Biology | Mendelian Genetics | School / Beginner | Implemented | Verified (`verify.js`) |
| 41 | `bio-09` | `bio-09-mutations` | Biology | Gene Expression and Mutations | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 42 | `bio-10` | `bio-10-evolution` | Biology | Natural Selection and Evolution | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 43 | `bio-11` | `bio-11-ecosystems` | Biology | Ecosystems and Food Webs | School / Beginner | Implemented | Verified (`verify.js`) |
| 44 | `bio-12` | `bio-12-photosynthesis` | Biology | Photosynthesis | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 45 | `bio-13` | `bio-13-respiration` | Biology | Cellular Respiration | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 46 | `bio-14` | `bio-14-enzyme` | Biology | Enzyme Kinetics | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 47 | `bio-15` | `bio-15-heart` | Biology | Human Heart and Blood Circulation | School / Intermediate | Implemented | Verified (`verify.js`) |
| 48 | `bio-16` | `bio-16-neuron` | Biology | Neuron and Action Potential | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 49 | `mat-01` | `mat-01-transforms` | Mathematics | Function Transformations | School / Beginner | Implemented | Verified (`verify.js`) |
| 50 | `mat-02` | `mat-02-quadratics` | Mathematics | Linear and Quadratic Equations | School / Beginner | Implemented | Verified (`verify.js`) |
| 51 | `mat-03` | `mat-03-poly` | Mathematics | Polynomial Graphs and Roots | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 52 | `mat-04` | `mat-04-unitcircle` | Mathematics | Trigonometric Unit Circle | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 53 | `mat-05` | `mat-05-waves` | Mathematics | Sine and Cosine Wave Explorer | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 54 | `mat-06` | `mat-06-vectors` | Mathematics | Vector Operations | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 55 | `mat-07` | `mat-07-matrices` | Mathematics | Matrices and Transformations | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 56 | `mat-08` | `mat-08-3dgeo` | Mathematics | 3D Analytic Geometry | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 57 | `mat-09` | `mat-09-limits` | Mathematics | Limits and Continuity | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 58 | `mat-10` | `mat-10-derivatives` | Mathematics | Differentiation and Tangent Lines | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 59 | `mat-11` | `mat-11-optimization` | Mathematics | Derivatives and Optimization | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 60 | `mat-12` | `mat-12-integral` | Mathematics | Integral Visualizer | Class 11-12 / Intermediate | Implemented | Verified (`verify.js`) |
| 61 | `mat-13` | `mat-13-diffeq` | Mathematics | Differential Equations | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 62 | `mat-14` | `mat-14-probability` | Mathematics | Probability Simulator | School / Beginner | Implemented | Verified (`verify.js`) |
| 63 | `mat-15` | `mat-15-stats` | Mathematics | Statistics and Distributions | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 64 | `mat-16` | `mat-16-complex` | Mathematics | Complex Numbers and Argand Plane | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 65 | `cs-01` | `cs-01-sorting` | Computer Science & DSA | Sorting Algorithms | Computer Science / Beginner | Implemented | Verified (`verify.js`) |
| 66 | `cs-02` | `cs-02-bsearch` | Computer Science & DSA | Binary Search | Computer Science / Beginner | Implemented | Verified (`verify.js`) |
| 67 | `cs-03` | `cs-03-recursion` | Computer Science & DSA | Recursion and Call Stack | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 68 | `cs-04` | `cs-04-stack` | Computer Science & DSA | Stack Operations | Computer Science / Beginner | Implemented | Verified (`verify.js`) |
| 69 | `cs-05` | `cs-05-queue` | Computer Science & DSA | Queue and Circular Queue | Computer Science / Beginner | Implemented | Verified (`verify.js`) |
| 70 | `cs-06` | `cs-06-linkedlist` | Computer Science & DSA | Linked List | Computer Science / Beginner | Implemented | Verified (`verify.js`) |
| 71 | `cs-07` | `cs-07-bst` | Computer Science & DSA | Binary Search Tree | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 72 | `cs-08` | `cs-08-avl` | Computer Science & DSA | AVL Tree | Computer Science / Advanced | Implemented | Verified (`verify.js`) |
| 73 | `cs-09` | `cs-09-hashing` | Computer Science & DSA | Hashing and Collision Resolution | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 74 | `cs-10` | `cs-10-bfs-dfs` | Computer Science & DSA | BFS and DFS | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 75 | `cs-11` | `cs-11-dijkstra` | Computer Science & DSA | Dijkstra and A* Algorithms | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 76 | `cs-12` | `cs-12-scheduling` | Computer Science & DSA | CPU Scheduling | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 77 | `cs-13` | `cs-13-deadlock` | Computer Science & DSA | Operating System Deadlocks | Computer Science / Advanced | Implemented | Verified (`verify.js`) |
| 78 | `cs-14` | `cs-14-vmem` | Computer Science & DSA | Virtual Memory and Page Replacement | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 79 | `cs-15` | `cs-15-db-norm` | Computer Science & DSA | Database Normalization and Transactions | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 80 | `cs-16` | `cs-16-sql-index` | Computer Science & DSA | SQL Query Execution and Indexing | Computer Science / Intermediate | Implemented | Verified (`verify.js`) |
| 81 | `ai-01` | `ai-01-linreg` | AI & Machine Learning | Linear Regression | Undergraduate / Beginner | Implemented | Verified (`verify.js`) |
| 82 | `ai-02` | `ai-02-logreg` | AI & Machine Learning | Logistic Regression | Undergraduate / Beginner | Implemented | Verified (`verify.js`) |
| 83 | `ai-03` | `ai-03-knn` | AI & Machine Learning | K-Nearest Neighbors | Undergraduate / Beginner | Implemented | Verified (`verify.js`) |
| 84 | `ai-04` | `ai-04-kmeans` | AI & Machine Learning | K-Means Clustering | Undergraduate / Beginner | Implemented | Verified (`verify.js`) |
| 85 | `ai-05` | `ai-05-trees` | AI & Machine Learning | Decision Trees | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 86 | `ai-06` | `ai-06-rf` | AI & Machine Learning | Random Forest | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 87 | `ai-07` | `ai-07-naivebayes` | AI & Machine Learning | Naive Bayes | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 88 | `ai-08` | `ai-08-svm` | AI & Machine Learning | Support Vector Machines | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 89 | `ai-09` | `ai-09-nn-forward` | AI & Machine Learning | Neural Network Forward Propagation | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 90 | `ai-10` | `ai-10-backprop` | AI & Machine Learning | Neural Network Backpropagation | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 91 | `ai-11` | `ai-11-cnn` | AI & Machine Learning | CNN and Image Processing | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 92 | `ai-12` | `ai-12-rnn` | AI & Machine Learning | Recurrent Neural Networks | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 93 | `ai-13` | `ai-13-attention` | AI & Machine Learning | Attention Mechanism | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 94 | `ai-14` | `ai-14-transformer` | AI & Machine Learning | Transformer Architecture | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 95 | `ai-15` | `ai-15-overfit` | AI & Machine Learning | Overfitting and Regularization | Undergraduate / Intermediate | Implemented | Verified (`verify.js`) |
| 96 | `ai-16` | `ai-16-pca` | AI & Machine Learning | PCA and Dimensionality Reduction | Undergraduate / Advanced | Implemented | Verified (`verify.js`) |
| 97 | `el-01` | `el-01-gates` | Electronics | Digital Logic Gates | School / Beginner | Implemented | Verified (`verify.js`) |
| 98 | `el-02` | `el-02-boolean` | Electronics | Boolean Algebra | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 99 | `el-03` | `el-03-half-adder` | Electronics | Half Adder | School / Beginner | Implemented | Verified (`verify.js`) |
| 100 | `el-04` | `el-04-full-adder` | Electronics | Full Adder | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 101 | `el-05` | `el-05-mux` | Electronics | Multiplexer and Demultiplexer | Engineering / Beginner | Implemented | Verified (`verify.js`) |
| 102 | `el-06` | `el-06-flipflops` | Electronics | Flip-Flops | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 103 | `el-07` | `el-07-counters` | Electronics | Counters and Registers | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 104 | `el-08` | `el-08-diode` | Electronics | Semiconductor Diodes | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 105 | `el-09` | `el-09-rectifier` | Electronics | Half-Wave and Full-Wave Rectifiers | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 106 | `el-10` | `el-10-bjt-switch` | Electronics | Transistor as a Switch | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 107 | `el-11` | `el-11-bjt-amp` | Electronics | Transistor Amplifier | Engineering / Advanced | Implemented | Verified (`verify.js`) |
| 108 | `el-12` | `el-12-opamp` | Electronics | Operational Amplifier | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 109 | `el-13` | `el-13-rc` | Electronics | RC Charging and Discharging | Class 11-12 / Beginner | Implemented | Verified (`verify.js`) |
| 110 | `el-14` | `el-14-rlc` | Electronics | RLC Circuits | Engineering / Advanced | Implemented | Verified (`verify.js`) |
| 111 | `el-15` | `el-15-phasors` | Electronics | AC Circuits and Phasors | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 112 | `el-16` | `el-16-adc` | Electronics | Analog-to-Digital Conversion | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 113 | `en-01` | `en-01-statics` | Engineering | Engineering Statics | Engineering / Beginner | Implemented | Verified (`verify.js`) |
| 114 | `en-02` | `en-02-truss` | Engineering | Truss Analysis | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 115 | `en-03` | `en-03-beam` | Engineering | Beam Loading and Bending Moments | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 116 | `en-04` | `en-04-stress` | Engineering | Stress-Strain Curves | Engineering / Beginner | Implemented | Verified (`verify.js`) |
| 117 | `en-05` | `en-05-torsion` | Engineering | Torsion in Circular Shafts | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 118 | `en-06` | `en-06-fluid-pressure` | Engineering | Fluid Pressure and Continuity | Engineering / Beginner | Implemented | Verified (`verify.js`) |
| 119 | `en-07` | `en-07-pipe-flow` | Engineering | Pipe Flow and Head Loss | Engineering / Advanced | Implemented | Verified (`verify.js`) |
| 120 | `en-08` | `en-08-conduction` | Engineering | Heat Conduction | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 121 | `en-09` | `en-09-heat-exchanger` | Engineering | Convection and Heat Exchangers | Engineering / Advanced | Implemented | Verified (`verify.js`) |
| 122 | `en-10` | `en-10-refrigeration` | Engineering | Refrigeration Cycle | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 123 | `en-11` | `en-11-pid` | Engineering | PID Control System | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 124 | `en-12` | `en-12-aliasing` | Engineering | Signal Sampling and Aliasing | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 125 | `en-13` | `en-13-modulation` | Engineering | Digital Communication and Modulation | Engineering / Advanced | Implemented | Verified (`verify.js`) |
| 126 | `en-14` | `en-14-fk` | Engineering | Robotic Forward Kinematics | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
| 127 | `en-15` | `en-15-ik` | Engineering | Robotic Inverse Kinematics | Engineering / Advanced | Implemented | Verified (`verify.js`) |
| 128 | `en-16` | `en-16-solar-pv` | Engineering | Solar PV and Battery Simulation | Engineering / Intermediate | Implemented | Verified (`verify.js`) |
