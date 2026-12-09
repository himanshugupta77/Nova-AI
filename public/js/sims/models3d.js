(function (root) {
  // These simulations already contain carefully authored native Three.js
  // models. The remaining topics receive a dimension-appropriate companion
  // model built from their own chapter and component definitions.
  const THREE_D_IDS = new Set([
    'phy-01-projectile', 'phy-04-pendulum', 'phy-07-circular', 'phy-08-torque', 'phy-09-gravitation', 'phy-12-waves',
    'che-01-atomic', 'che-04-vsepr', 'che-11-gas-laws', 'che-16-organic',
    'bio-01-cell', 'bio-03-mitosis', 'bio-04-meiosis', 'bio-05-dna-rep', 'bio-07-translation',
    'bio-12-photosynthesis', 'bio-13-respiration', 'bio-15-heart', 'bio-16-neuron', 'en-05-torsion'
  ]);
  const HYBRID_IDS = new Set(['bio-14-enzyme']);
  const COLORS = [0xFF873D, 0x00E5FF, 0xB45CFF, 0x39FF88, 0xFF3DAB, 0xFFB45E, 0x3685FF];

  function getId(bookOrId) { return typeof bookOrId === 'string' ? bookOrId : bookOrId?.simId; }
  function isRegistered(bookOrId) { const id=getId(bookOrId);return !!(id&&(root.NOVA_CATALOG?.getById?.(id)||THREE_D_IDS.has(id)||HYBRID_IDS.has(id))); }
  function getMode(bookOrId) { return isRegistered(bookOrId) ? 'hybrid' : '2d'; }
  function getPreferredMode(bookOrId) { return THREE_D_IDS.has(getId(bookOrId)) || HYBRID_IDS.has(getId(bookOrId)) ? '3d' : '2d'; }
  function is3DSupported(bookOrId) { return isRegistered(bookOrId); }
  function pickArchetype(bookOrId) { return isRegistered(bookOrId) ? 'hybrid_3d_2d' : '2d_canvas'; }

  function sceneKind(book) {
    const id = book.simId || '';
    const title = `${book.title || ''} ${book.topicName || ''}`.toLowerCase();
    if (id.startsWith('phy-')) {
      if (/incline|ramp/.test(title)) return 'ramp';
      if (/newton|force/.test(title)) return 'force';
      if (/harmonic|spring/.test(title)) return 'spring';
      if (/collision|momentum/.test(title)) return 'collision';
      if (/buoyancy|archimedes/.test(title)) return 'buoyancy';
      if (/bernoulli|venturi|fluid/.test(title)) return 'venturi';
      if (/doppler|sound/.test(title)) return 'doppler';
      if (/optics|lens|ray/.test(title)) return 'optics';
      if (/kirchhoff|electricity|circuit/.test(title)) return 'circuit';
      if (/thermodynamic|pv diagram/.test(title)) return 'piston';
      return 'mechanism';
    }
    if (id.startsWith('che-')) {
      if (/configuration/.test(title)) return 'electron-config';
      if (/periodic table/.test(title)) return 'periodic';
      if (/bonding/.test(title)) return 'bonding';
      if (/balancing|stoichiometry|limiting reagent/.test(title)) return 'reaction';
      if (/molarity|dilution/.test(title)) return 'solution';
      if (/titration|ph simulator|acid-base/.test(title)) return 'titration';
      if (/calorimetry|enthalpy/.test(title)) return 'calorimetry';
      if (/kinetics|activation energy/.test(title)) return 'reaction-coordinate';
      if (/equilibrium/.test(title)) return 'equilibrium';
      if (/redox|electrochemistry/.test(title)) return 'electrochemistry';
      return 'molecule';
    }
    if (id.startsWith('bio-')) {
      if (/osmosis|diffusion/.test(title)) return 'osmosis';
      if (/transcription|rna/.test(title)) return 'transcription';
      if (/mendelian|genetics/.test(title)) return 'punnett';
      if (/mutation|gene expression/.test(title)) return 'mutation';
      if (/evolution|selection/.test(title)) return 'phylogeny';
      if (/ecosystem|food web/.test(title)) return 'ecosystem';
      return 'cell-process';
    }
    if (id.startsWith('mat-')) {
      if (/function transformations/.test(title)) return 'function-transform';
      if (/linear and quadratic/.test(title)) return 'quadratic';
      if (/polynomial graphs/.test(title)) return 'polynomial';
      if (/unit circle/.test(title)) return 'unit-circle';
      if (/sine and cosine/.test(title)) return 'sine-wave';
      if (/vector/.test(title)) return 'vectors';
      if (/matrix/.test(title)) return 'matrix';
      if (/3d analytic|surfaces/.test(title)) return 'surface';
      if (/limits and continuity/.test(title)) return 'limits';
      if (/differentiation and tangent/.test(title)) return 'derivative';
      if (/optimization/.test(title)) return 'optimization';
      if (/integral/.test(title)) return 'integral';
      if (/differential equation/.test(title)) return 'slope-field';
      if (/probability/.test(title)) return 'probability';
      if (/statistics|distribution/.test(title)) return 'distribution';
      if (/complex/.test(title)) return 'complex-plane';
      return 'function-graph';
    }
    if (id.startsWith('cs-')) {
      if (/sorting/.test(title)) return 'sort-bars';
      if (/binary search/.test(title)) return 'search-array';
      if (/recursion|call stack|stack operations/.test(title)) return 'stack';
      if (/queue/.test(title)) return 'queue';
      if (/linked list/.test(title)) return 'linked-list';
      if (/tree|bst|avl/.test(title)) return 'tree';
      if (/hash/.test(title)) return 'hash-table';
      if (/bfs|dfs|dijkstra|a\*/.test(title)) return 'graph';
      if (/scheduling/.test(title)) return 'scheduler';
      if (/deadlock/.test(title)) return 'resource-graph';
      if (/virtual memory|page replacement/.test(title)) return 'memory';
      if (/database|sql/.test(title)) return 'database';
      return 'data-structure';
    }
    if (id.startsWith('ai-')) {
      if (/linear regression|logistic regression/.test(title)) return 'regression';
      if (/nearest neighbors|k-means|clustering/.test(title)) return 'clusters';
      if (/decision tree|random forest/.test(title)) return 'decision-tree';
      if (/naive bayes/.test(title)) return 'bayes';
      if (/support vector/.test(title)) return 'svm';
      if (/cnn|image processing/.test(title)) return 'cnn';
      if (/recurrent|rnn/.test(title)) return 'rnn';
      if (/attention|transformer/.test(title)) return 'attention';
      if (/overfitting|regularization/.test(title)) return 'learning-curves';
      if (/pca|dimensionality/.test(title)) return 'pca';
      return 'neural-network';
    }
    if (id.startsWith('el-')) {
      if (/logic gates|boolean/.test(title)) return 'logic';
      if (/adder/.test(title)) return 'adder';
      if (/multiplexer/.test(title)) return 'mux';
      if (/flip-flop|counter|register/.test(title)) return 'sequential';
      if (/diode|rectifier/.test(title)) return 'diode';
      if (/transistor|bjt/.test(title)) return 'transistor';
      if (/opamp|operational amplifier/.test(title)) return 'opamp';
      if (/rc charging|rlc|phasor|ac circuit/.test(title)) return 'ac-circuit';
      if (/analog-to-digital/.test(title)) return 'adc';
      return 'circuit';
    }
    if (id.startsWith('en-')) {
      if (/statics|truss/.test(title)) return 'truss';
      if (/beam|bending/.test(title)) return 'beam';
      if (/stress-strain/.test(title)) return 'stress';
      if (/fluid|pipe/.test(title)) return 'pipe';
      if (/heat|conduction|convection/.test(title)) return 'thermal';
      if (/refrigeration/.test(title)) return 'refrigeration';
      if (/pid control/.test(title)) return 'control';
      if (/sampling|aliasing|modulation|communication/.test(title)) return 'signal';
      if (/kinematics|robotic/.test(title)) return 'robot-arm';
      if (/solar/.test(title)) return 'solar-array';
      return 'mechanism';
    }
    return 'topic-model';
  }

  function makeScene(THREE, scene, kit, book, annotations) {
    const id = book.simId;
    const kind = sceneKind(book);
    const group = new THREE.Group();
    group.name = `${id} topic-specific 3D model`;
    scene.add(group);
    const targets = new Map();
    const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({
      color, emissive: color, emissiveIntensity: 0.28, metalness: 0.28, roughness: 0.36, ...extra
    });
    const add = (obj, annotationId, pos = [0, 0, 0]) => {
      obj.position.set(...pos);
      if (annotationId) { obj.userData.annotationId = annotationId; targets.set(annotationId, obj); }
      group.add(obj); return obj;
    };
    const box = (name, pos, size, color, ann) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat(color, { emissiveIntensity: 0.38 }));
      mesh.name = name; return add(mesh, ann, pos);
    };
    const orb = (name, pos, radius, color, ann) => {
      const mesh = kit.createGlowOrb(THREE, { radius, color, emissive: color, emissiveIntensity: 0.75, softGlow: true, haloScale: 3.2, haloOpacity: 0.42 });
      mesh.name = name; return add(mesh, ann, pos);
    };
    const line = (name, points, color, ann, radius = 0.025) => {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(20, points.length * 6), radius, 8, false), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 }));
      mesh.name = name; return add(mesh, ann);
    };
    const ground = (y = -1.25, width = 12, depth = 8) => {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), new THREE.MeshBasicMaterial({ color: 0x08090C, transparent: true, opacity: 0.94, side: THREE.DoubleSide }));
      plane.rotation.x = -Math.PI / 2; plane.position.y = y; group.add(plane);
      kit.addPerspectiveGrid(THREE, scene, { y: y + 0.01, size: 18, divisions: 28, opacity: 0.38 });
    };
    const arrow = (a, b, color, ann) => {
      const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b), dir = end.clone().sub(start);
      const obj = new THREE.ArrowHelper(dir.clone().normalize(), start, dir.length(), color, 0.22, 0.12);
      obj.userData.annotationId = ann || ''; if (ann) targets.set(ann, obj); group.add(obj); return obj;
    };
    const annId = (re, idx = 0) => annotations.find(a => re.test(`${a.id} ${a.name} ${a.category}`.toLowerCase()))?.id || annotations[idx]?.id || null;
    const a0 = annId(/(main|object|body|cell|molecule|system|substrate|component)/, 0);
    const a1 = annId(/(path|force|bond|membrane|active|signal|electron|input)/, 1);
    const a2 = annId(/(product|output|result|target|proton|node|data|cycle)/, 2);

    if (['ramp', 'force', 'spring', 'collision', 'buoyancy', 'venturi', 'doppler', 'optics', 'circuit', 'piston', 'mechanism'].includes(kind)) {
      ground();
      if (kind === 'ramp') {
        const ramp = box('Inclined plane', [0, -0.55, 0], [5.8, 0.18, 1.25], 0xFF873D, a1); ramp.rotation.z = -0.28;
        const block = box('Sliding block', [-0.5, 0.33, 0], [0.9, 0.78, 0.7], 0x00E5FF, a0); block.rotation.z = -0.28;
        arrow([-1.2, 0.6, 0.5], [-0.2, 0.6, 0.5], 0xFFB45E, a2);
      } else if (kind === 'force') {
        box('Force diagram body', [0, -0.25, 0], [1.35, 1.15, 0.9], 0xFF873D, a0);
        arrow([0, 0.2, 0.52], [2, 0.2, 0.52], 0x00E5FF, a1);
        arrow([0, 0.2, 0.52], [-1.25, 0.2, 0.52], 0xFF4E42, a2);
        arrow([0, 0.28, 0.52], [0, 1.5, 0.52], 0x39FF88, annId(/normal|support/, 3));
      } else if (kind === 'spring') {
        const pts = []; for (let i = 0; i <= 64; i++) pts.push([-2.5 + i * 0.045, 0.2 + (i % 8 < 4 ? 0.22 : -0.22), 0]);
        line('Helical spring', pts, 0x00E5FF, a1, 0.04);
        box('Oscillating mass', [1.2, 0.2, 0], [0.9, 0.9, 0.9], 0xFF873D, a0);
        box('Spring support', [-2.7, 0.2, 0], [0.25, 1.8, 1.1], 0xB45CFF, a2);
      } else if (kind === 'collision') {
        box('Collision track', [0, -0.67, 0], [6, 0.12, 1.2], 0x3685FF, a1);
        orb('Body A', [-1.5, -0.1, 0], 0.42, 0xFF873D, a0);
        orb('Body B', [1.35, -0.1, 0], 0.56, 0x00E5FF, a2);
        arrow([-1.1, 0.55, 0], [0.35, 0.55, 0], 0xFFB45E, a1);
      } else if (kind === 'buoyancy') {
        const tank = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.1, 2.2), new THREE.MeshStandardMaterial({ color: 0x3685FF, transparent: true, opacity: 0.12, side: THREE.DoubleSide, metalness: 0.15, roughness: 0.2 }));
        tank.position.y = 0.05; tank.name = 'Hydrostatic water tank'; add(tank, a1);
        box('Floating test body', [0.35, 0.75, 0], [1, 0.78, 0.8], 0xFFB45E, a0);
        arrow([0.35, 0.28, 0.5], [0.35, 1.55, 0.5], 0x39FF88, a2);
      } else if (kind === 'venturi') {
        const tube = [[-3,-0.1,0],[-1.2,-0.1,0],[-0.45,-0.55,0],[0.45,-0.55,0],[1.2,-0.1,0],[3,-0.1,0]];
        line('Venturi flow channel', tube, 0x00E5FF, a1, 0.28);
        for (let i = 0; i < 5; i++) arrow([-2.5 + i, 0.34 - (i > 1 && i < 4 ? 0.25 : 0), 0.05], [-1.9 + i, 0.34 - (i > 1 && i < 4 ? 0.25 : 0), 0.05], 0x39FF88, i === 2 ? a2 : null);
      } else if (kind === 'doppler') {
        orb('Moving sound source', [-1, 0, 0], 0.36, 0xFF873D, a0);
        for (let r = 1; r <= 3; r++) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.62, 0.018, 8, 64), mat(0x00E5FF, { transparent: true, opacity: 0.58 }));
          ring.position.set(-1 + r * 0.25, 0, 0); ring.userData.annotationId = r === 1 ? a1 : ''; group.add(ring);
        }
        arrow([-0.4, 0.75, 0], [1.7, 0.75, 0], 0xFFB45E, a2);
      } else if (kind === 'optics') {
        const lens = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0x00E5FF, emissive: 0x004155, emissiveIntensity: 0.4, transmission: 0.45, transparent: true, opacity: 0.58, roughness: 0.12 }));
        lens.scale.set(0.48, 1.45, 0.6); lens.position.x = 0.1; add(lens, a1);
        box('Object', [-2.2, 0.15, 0], [0.22, 1.0, 0.32], 0xFF873D, a0);
        box('Image plane', [2.5, -0.1, 0], [0.12, 1.6, 0.45], 0xB45CFF, a2);
        line('Incident and refracted rays', [[-2,0.15,0.2],[0.05,0.15,0.2],[2.5,-0.1,0.2]], 0xFFB45E, a2, 0.025);
      } else if (kind === 'circuit') {
        const path = [[-2,-0.35,0],[0,-0.35,0],[0,0.9,0],[2,0.9,0],[2,-0.35,0],[-2,-0.35,0]];
        line('Kirchhoff circuit loop', path, 0x39FF88, a1, 0.035);
        box('Voltage source', [-2,0.1,0], [0.34,0.9,0.65], 0xFF873D, a0);
        box('Resistor', [0,0.9,0], [0.9,0.32,0.45], 0xB45CFF, a2);
        for (let i = 0; i < 4; i++) orb('Current carrier', [-1.3 + i * 0.75, -0.3, 0.1], 0.07, 0x00E5FF, null);
      } else if (kind === 'piston') {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 2.2, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x3685FF, emissive: 0x00183F, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.22, side: THREE.DoubleSide }));
        cyl.position.set(0,-0.2,0); add(cyl, a1);
        box('Piston head', [0,1.0,0], [2.1,0.18,2.1], 0xFF873D, a0);
        for (let i = 0; i < 10; i++) orb('Gas particle', [Math.sin(i*4.2)*0.72, -0.8 + (i%4)*0.35, Math.cos(i*3.4)*0.72], 0.08, COLORS[i%COLORS.length], null);
        arrow([0,1.6,0],[0,2.35,0],0xFFB45E,a2);
      } else {
        const disk = new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,0.22,48), mat(0xB45CFF)); disk.rotation.x=Math.PI/2; add(disk,a0);
        const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,2.8,20), mat(0x00E5FF)); axle.rotation.x=Math.PI/2; add(axle,a1);
        arrow([-1.7,0.8,0],[0,1.65,0],0xFF873D,a2);
      }
    } else if (['electron-config','periodic','bonding','reaction','solution','titration','calorimetry','reaction-coordinate','equilibrium','electrochemistry','molecule'].includes(kind)) {
      if (kind === 'electron-config') {
        orb('Atomic nucleus', [0,0,0], 0.38, 0xFF4E42, a0);
        [1,1.7,2.4].forEach((r, si) => {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(r,0.018,8,84),new THREE.MeshBasicMaterial({color:COLORS[si+1],transparent:true,opacity:.8}));
          ring.rotation.x = si===1?0.7:0; ring.rotation.y=si===2?0.55:0; ring.userData.annotationId=si===0?a1:''; group.add(ring);
          for(let e=0;e<(si===0?2:si===1?6:8);e++){const t=e/(si===0?2:si===1?6:8)*Math.PI*2;orb('Electron',[r*Math.cos(t),r*Math.sin(t),si===1?Math.sin(t)*.45:0],.07,0x00E5FF,si===0&&e===0?a2:null);}
        });
      } else if (kind === 'periodic') {
        for(let i=0;i<48;i++){
          const x=(i%8)-3.5,z=Math.floor(i/8)-2.5;
          const tile=box(`Element tile ${i+1}`,[x*0.74,0,z*0.74],[0.62,0.26,0.62],COLORS[(i+Math.floor(i/8))%COLORS.length],i===7?a0:null);
          tile.position.y=0.12+(i%5)*0.06;
        }
      } else if (kind === 'bonding' || kind === 'molecule') {
        const atoms = kind === 'bonding' ? [[-1,0,0],[1,0,0]] : [[0,0,0],[1,0.15,0],[-0.45,0.9,0],[0.05,-0.9,0]];
        atoms.forEach((p,i)=>orb(i===0?'Central atom':'Bonded atom',p,i===0?.36:.24,COLORS[i],i===0?a0:i===1?a2:null));
        atoms.slice(1).forEach((p,i)=>line('Covalent bond',[atoms[0],[(atoms[0][0]+p[0])/2,(atoms[0][1]+p[1])/2,(atoms[0][2]+p[2])/2],p],0x00E5FF,i===0?a1:null,.065));
        if(kind==='bonding'){
          const shell=new THREE.Mesh(new THREE.TorusGeometry(.62,.018,8,56),new THREE.MeshBasicMaterial({color:0xFFB45E}));shell.position.x=-1;group.add(shell);
          arrow([-.45,.45,.35],[.45,.45,.35],0xFF3DAB,a1);
        }
      } else if (kind === 'reaction-coordinate') {
        const pts=[];for(let i=0;i<=60;i++){const x=-3+i*.1;const y=-.4+1.35*Math.exp(-Math.pow((x+0.25)/.68,2))-0.45*Math.max(0,x-1.2);pts.push([x,y,0]);}
        line('Activation-energy profile',pts,0xFF873D,a1,.035);
        box('Reactant vessel',[-2,-.82,0],[1,.35,.7],0x00E5FF,a0);box('Product vessel',[2,-.82,0],[1,.35,.7],0x39FF88,a2);
      } else if (kind === 'electrochemistry') {
        const beaker=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.15,2.3,48,1,true),new THREE.MeshStandardMaterial({color:0x3685FF,transparent:true,opacity:.18,side:THREE.DoubleSide}));beaker.position.y=-.1;add(beaker,a1);
        box('Anode',[-.6,.45,0],[.22,1.6,.62],0xFF4E42,a0);box('Cathode',[.65,.45,0],[.22,1.6,.62],0x00E5FF,a2);
        line('External electron circuit',[[-.6,1.3,0],[-.6,2,0],[.65,2,0],[.65,1.3,0]],0x39FF88,a1,.035);
        for(let i=0;i<8;i++)orb('Solution ion',[-.8+(i%4)*.52,-.55+Math.floor(i/4)*.65,0],.09,COLORS[i%COLORS.length],null);
      } else {
        const shape = new THREE.Mesh(new THREE.CylinderGeometry(.8,1.1,2.2,42,1,true),new THREE.MeshStandardMaterial({color:kind==='calorimetry'?0xFF873D:0x00E5FF,emissive:kind==='calorimetry'?0x441405:0x002533,emissiveIntensity:.45,transparent:true,opacity:.3,side:THREE.DoubleSide}));shape.position.y=-.15;add(shape,a0);
        for(let i=0;i<14;i++)orb('Dissolved particle',[-.55+(i%5)*.27,-.8+Math.floor(i/5)*.47,Math.sin(i*2)*.34],.07,COLORS[i%COLORS.length],i===0?a2:null);
        if(kind==='titration'||kind==='calorimetry'){
          const rod=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.6,10),mat(0xFFB45E));rod.position.set(.65,.5,0);rod.rotation.z=-.2;add(rod,a1);
          orb(kind==='titration'?'Indicator drop':'Temperature sensor',[.63,-.62,.12],.12,0xFF3DAB,a2);
        }
        if(kind==='equilibrium'){
          arrow([-1.2,1.25,0],[1.15,1.25,0],0xFF873D,a1);arrow([1.15,.95,0],[-1.2,.95,0],0x00E5FF,a2);
        }
      }
    } else if (['osmosis','transcription','punnett','mutation','phylogeny','ecosystem','cell-process'].includes(kind)) {
      if (kind === 'osmosis') {
        const membrane=box('Semipermeable membrane',[0,0,0],[.18,3.7,2.4],0xFF3DAB,a1);
        for(let i=0;i<14;i++){
          const x=i<7?-1.45:1.45,y=-1.3+(i%7)*.42;
          orb(i<7?'Solute particle':'Water molecule',[x,y,.15],i<7?.13:.09,i<7?0xFFB45E:0x00E5FF,i===0?a0:i===7?a2:null);
        }
        arrow([-1.1,-1.8,.15],[1.1,-1.8,.15],0x39FF88,a2);
        membrane.material.transparent=true;membrane.material.opacity=.36;
      } else if (kind === 'transcription' || kind === 'mutation') {
        const pointsA=[],pointsB=[];for(let i=0;i<=50;i++){const y=-2.3+i*.092,a=i*.43;pointsA.push([Math.cos(a)*.52,y,Math.sin(a)*.52]);pointsB.push([Math.cos(a+Math.PI)*.52,y,Math.sin(a+Math.PI)*.52]);}
        line('DNA template strand',pointsA,0x00E5FF,a0,.055);line('DNA coding strand',pointsB,0xB45CFF,a1,.055);
        for(let i=0;i<11;i++){const y=-2.1+i*.42,a=i*.43;line('Base pair',[[Math.cos(a)*.52,y,Math.sin(a)*.52],[Math.cos(a+Math.PI)*.52,y,Math.sin(a+Math.PI)*.52]],i===5&&kind==='mutation'?0xFF4E42:0xFFB45E,i===5?a2:null,.025);}
        if(kind==='transcription')line('Emerging RNA transcript',[[-1.2,1.1,0],[-1.65,.5,.25],[-1.1,-.1,.45],[-1.5,-.75,.1]],0x39FF88,a2,.045);
      } else if (kind === 'punnett') {
        for(let r=0;r<2;r++)for(let c=0;c<2;c++)box(`Punnett square genotype ${r*2+c+1}`,[(c-.5)*1.35,(.5-r)*1.35,0],[1.15,1.15,.18],COLORS[r*2+c],r===0&&c===0?a0:r===1&&c===1?a2:null);
        line('Allele inheritance path',[[-2,1.6,0],[-1.2,.8,0],[0,0,0],[1.2,-.8,0],[2,-1.6,0]],0x00E5FF,a1,.035);
      } else if (kind === 'phylogeny') {
        const levels=[[[-2.4,-1.3,0],[2.4,-1.3,0]],[[-1.4,0,0],[1.4,0,0]],[[0,1.4,0]]];
        line('Evolutionary branch',[[-2.5,-1.4,0],[-1.5,-.1,0],[0,1.2,0]],0x39FF88,a1,.035);line('Evolutionary branch',[[2.5,-1.4,0],[1.5,-.1,0],[0,1.2,0]],0xFF873D,a2,.035);
        levels.flat().forEach((p,i)=>orb(i===4?'Ancestral population':'Species lineage',p,.2,COLORS[i],i===4?a0:null));
      } else if (kind === 'ecosystem') {
        for(let level=0;level<4;level++){
          const width=4-level*.78,y=-1.25+level*.72;
          const tier=new THREE.Mesh(new THREE.CylinderGeometry(width*.55,width*.64,.45,4),mat(COLORS[level]));tier.rotation.y=Math.PI/4;tier.position.y=y;tier.userData.annotationId=level===0?a0:level===3?a2:'';group.add(tier);
          for(let i=0;i<5-level;i++)orb(level===0?'Primary producer':'Consumer trophic level',[((i-(4-level)/2)*.48),y+.28,((i%2)-.5)*.35],.09,COLORS[(level+i)%COLORS.length],null);
        }
        arrow([2.5,-.7,0],[2.5,1.45,0],0xFFB45E,a1);
      } else {
        const membrane = new THREE.Mesh(new THREE.SphereGeometry(2.15,48,36),new THREE.MeshPhysicalMaterial({color:0x00E5FF,emissive:0x002B40,emissiveIntensity:.35,transparent:true,opacity:.13,side:THREE.DoubleSide,roughness:.28}));add(membrane,a1);
        const nucleus=new THREE.Mesh(new THREE.SphereGeometry(.76,32,24),mat(0xB45CFF));add(nucleus,a0,[0,.12,.05]);
        const organelleNames=annotations.length?annotations.slice(0,Math.min(8,annotations.length)):[];
        organelleNames.forEach((a,i)=>{
          if(a.id===a0||a.id===a1) return;
          const t=i*2.39996,r=1.15+(i%2)*.35,p=[Math.cos(t)*r,Math.sin(t)*.85,Math.sin(t)*r*.35];
          let mesh;
          if(/mitochond|chloroplast/i.test(`${a.id} ${a.name}`)){
            mesh=new THREE.Mesh(new THREE.SphereGeometry(.38,28,20),mat(/mitochond/i.test(a.name)?0xFF873D:0x39FF88));mesh.scale.set(1.5,.62,.72);
            const ridges=new THREE.Mesh(new THREE.TorusGeometry(.3,.018,8,28),new THREE.MeshBasicMaterial({color:0xFFB45E}));ridges.scale.set(1.5,.7,1);mesh.add(ridges);
          } else if(/ribosome|vesicle|lysosome/i.test(a.name)) mesh=kit.createGlowOrb(THREE,{radius:.2,color:parseInt(String(a.color||'#00e5ff').slice(1),16),emissive:0x00E5FF,softGlow:true});
          else {mesh=new THREE.Mesh(new THREE.TorusGeometry(.3,.06,10,34),mat(parseInt(String(a.color||'#3685ff').slice(1),16)));mesh.rotation.set(t,t*.5,0);}
          mesh.name=a.name;add(mesh,a.id,p);
        });
      }
    } else if (id.startsWith('mat-')) {
      const axes=new THREE.AxesHelper(4);axes.material.transparent=true;axes.material.opacity=.7;group.add(axes);
      if(kind==='unit-circle'){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(1.5,.025,10,96),new THREE.MeshBasicMaterial({color:0x00E5FF}));ring.userData.annotationId=a0;group.add(ring);
        arrow([0,0,0],[1.08,1.05,0],0xFF873D,a1);orb('Moving point',[1.06,1.06,0],.12,0xFFB45E,a2);
      } else if(kind==='function-transform'){
        for(const [name,fn,color,ann] of [['Parent function',x=>.3*x,0x00E5FF,a0],['Transformed function',x=>.55*(x-0.7)+.55,0xFF873D,a2]]){
          const pts=[];for(let i=0;i<=80;i++){const x=-2.7+i*.0675;pts.push([x,fn(x),0]);}line(name,pts,color,ann,.04);
        }
        arrow([-.7,-.55,.1],[.7,-.55,.1],0xB45CFF,a1);
      } else if(kind==='quadratic'||kind==='optimization'){
        const pts=[];for(let i=0;i<=100;i++){const x=-2.5+i*.05,y=kind==='optimization'?1.2-.28*x*x:.42*(x-.35)*(x-.35)-1.05;pts.push([x,y,0]);}
        line(kind==='optimization'?'Objective function':'Quadratic parabola',pts,0xFF873D,a0,.045);
        orb(kind==='optimization'?'Optimum':'Vertex',[kind==='optimization'?0:.35,kind==='optimization'?1.2:-1.05,0],.14,0x39FF88,a2);
        line('Symmetry or search guide',[kind==='optimization'?[0,-1.3,0]:[.35,-2,0],kind==='optimization'?[0,1.3,0]:[.35,1.5,0]],0x00E5FF,a1,.022);
      } else if(kind==='polynomial'){
        const pts=[];for(let i=0;i<=120;i++){const x=-2.7+i*.045,y=.16*(x+1.75)*(x+.5)*(x-.75)*(x-1.8);pts.push([x,y,0]);}line('Polynomial with real roots',pts,0xB45CFF,a0,.04);
        [-1.75,-.5,.75,1.8].forEach((x,i)=>orb('Polynomial root',[x,0,.04],.09,COLORS[i],i===0?a2:null));
      } else if(kind==='sine-wave'){
        for(const [name,fn,color,ann] of [['Sine wave',x=>Math.sin(x),0xFF873D,a0],['Cosine wave',x=>Math.cos(x),0x00E5FF,a2]]){const pts=[];for(let i=0;i<=120;i++){const x=-3.1+i*.052;pts.push([x,fn(x),0]);}line(name,pts,color,ann,.04);}
        orb('Phase-tracking point',[0,0,.08],.12,0xFFB45E,a1);
      } else if(kind==='limits'){
        line('Left-hand limit',[[-2,-1,0],[-1,-.45,0],[-.2,.25,0],[0,.55,0]],0x00E5FF,a0,.04);
        line('Right-hand limit',[[0,1.25,0],[.45,.7,0],[1.2,.35,0],[2.5,.35,0]],0xB45CFF,a1,.04);
        orb('Limit point',[0,.55,.06],.13,0xFF873D,a2);
      } else if(kind==='derivative'){
        const pts=[];for(let i=0;i<=100;i++){const x=-2.5+i*.05;pts.push([x,.19*x*x-.65,0]);}line('Function curve',pts,0x00E5FF,a0,.04);
        line('Tangent line',[[.2,-.95,.1],[1.8,.1,.1]],0xFF873D,a1,.04);orb('Point of tangency',[1,-.46,.12],.13,0xFFB45E,a2);
      } else if(kind==='vectors'){
        arrow([0,0,0],[2.6,1.25,.5],0xFF873D,a0);arrow([0,0,0],[.9,2.1,1.4],0x00E5FF,a1);arrow([2.6,1.25,.5],[3.5,3.35,1.9],0x39FF88,a2);
      } else if(kind==='matrix'){
        const plane=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4,8,8),new THREE.MeshBasicMaterial({color:0xB45CFF,wireframe:true,transparent:true,opacity:.8}));plane.position.x=-1;plane.userData.annotationId=a0;group.add(plane);
        const mapped=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4,8,8),new THREE.MeshBasicMaterial({color:0x00E5FF,wireframe:true,transparent:true,opacity:.9}));mapped.position.set(1.2,.7,.5);mapped.rotation.z=.55;mapped.scale.set(1.25,.72,1);mapped.userData.annotationId=a2;group.add(mapped);
      } else if(kind==='surface'||kind==='integral'||kind==='slope-field'){
        const geom=new THREE.PlaneGeometry(4,4,32,32);const verts=geom.attributes.position;
        for(let i=0;i<verts.count;i++){const x=verts.getX(i),z=verts.getY(i),y=kind==='surface'?Math.sin(x)*Math.cos(z)*.6:kind==='integral'?Math.max(0,Math.sin(x))*.75:Math.sin(x+z)*.35;verts.setXYZ(i,x,y,z);}
        verts.needsUpdate=true;geom.computeVertexNormals();
        const mesh=new THREE.Mesh(geom,new THREE.MeshStandardMaterial({color:0x3685FF,emissive:0x062454,emissiveIntensity:.48,wireframe:true,side:THREE.DoubleSide}));mesh.userData.annotationId=a0;group.add(mesh);
        if(kind==='integral'){
          for(let i=0;i<10;i++){const x=-1.8+i*.4,y=Math.max(0,Math.sin(x))*.36;const bar=box('Riemann slice',[x,y-.06,0],[.36,y+.12,1],0xFF873D,i===4?a2:null);}
        }
      } else if(kind==='probability'||kind==='distribution'){
        for(let i=0;i<24;i++){const x=-2.4+i*.2,y=(kind==='distribution'?Math.exp(-x*x*.7):Math.max(0,1-Math.abs(x)/2.5))*(.9+((i*17)%7)*.035);const b=box('Distribution bin',[x,y/2,0],[.14,y,.28],i>10?0x00E5FF:0xB45CFF,i===12?a0:null);}
        orb('Sample point',[.5,.8,.1],.12,0xFF873D,a2);
      } else if(kind==='complex-plane'){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(1.8,.025,10,96),new THREE.MeshBasicMaterial({color:0xB45CFF}));ring.userData.annotationId=a1;group.add(ring);
        arrow([0,0,0],[1.35,1.1,0],0x00E5FF,a0);orb('Complex number',[1.35,1.1,0],.12,0xFF873D,a2);
      } else {
        const points=[];for(let i=0;i<=160;i++){const x=-3.2+i*.04,y=kind==='function-graph'?Math.sin(x)*.7+Math.cos(2*x)*.22:((x*x)/5)-.8;points.push([x,y,Math.sin(x*.65)*.22]);}
        line('Topic function curve',points,0xFF873D,a0,.035);orb('Tracked function point',[0,0,0],.12,0x00E5FF,a2);
      }
    } else if (id.startsWith('cs-')) {
      if(kind==='sort-bars'||kind==='search-array'||kind==='memory'){
        for(let i=0;i<12;i++){const h=.5+((i*7+3)%11)*.19;const m=box(kind==='memory'?'Memory page':kind==='search-array'?'Search value':'Sortable value',[(i-5.5)*.48,h/2-.8,0],[.34,h,.55],i===5?0xFF873D:COLORS[i%COLORS.length],i===5?a0:i===10?a2:null);m.userData.index=i;}
        line('Algorithm scan path',[[-2.65,-.55,.35],[2.65,-.55,.35]],0x00E5FF,a1,.025);
      } else if(kind==='stack'||kind==='queue'){
        for(let i=0;i<6;i++)box(kind==='stack'?'Stack frame':'Queue item',kind==='stack'?[0,-1.05+i*.47,0]:[-1.2+i*.48,0,0],[kind==='stack'?1.5:.42,.38,.7],COLORS[i%COLORS.length],i===0?a0:i===5?a2:null);
        arrow(kind==='stack'?[1.25,1.45,0]:[-2,-.65,0],kind==='stack'?[1.25,.55,0]:[2,-.65,0],0x00E5FF,a1);
      } else if(kind==='linked-list'){
        for(let i=0;i<6;i++){box('Linked-list data node',[(i-2.5)*1.05,0,0],[.76,.82,.62],COLORS[i%COLORS.length],i===0?a0:i===5?a2:null);if(i<5)arrow([(i-2.5)*1.05+.4,0,.05],[(i-1.5)*1.05-.42,0,.05],0x00E5FF,a1);}
      } else if(kind==='tree'){
        const coords=[[0,1.55,0],[-1.45,.35,0],[1.45,.35,0],[-2.1,-.9,0],[-.8,-.9,0],[.8,-.9,0],[2.1,-.9,0]];
        [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].forEach((e,i)=>line('Tree edge',[coords[e[0]],coords[e[1]]],0x3685FF,i===0?a1:null,.035));
        coords.forEach((p,i)=>box(i===0?'Root node':'Branch node',p,[.62,.45,.42],COLORS[i%COLORS.length],i===0?a0:i===6?a2:null));
      } else if(kind==='graph'||kind==='resource-graph'){
        const pts=[[-2,0,0],[-.7,1,0],[.9,.55,0],[2,1.35,0],[1.55,-1,0],[-.5,-1.1,0]];
        [[0,1],[1,2],[2,3],[2,4],[4,5],[5,0],[1,5]].forEach((e,i)=>line('Graph edge',[pts[e[0]],pts[e[1]]],0x00E5FF,i===0?a1:null,.035));
        pts.forEach((p,i)=>box('Graph vertex',p,[.46,.46,.38],COLORS[i%COLORS.length],i===0?a0:i===3?a2:null));
      } else if(kind==='scheduler'){
        for(let i=0;i<5;i++){const b=box(`Scheduled process P${i+1}`,[-2+i*1.05,.1+(i%2)*.45,0],[.78,.45,.56],COLORS[i%COLORS.length],i===0?a0:i===4?a2:null);}
        line('CPU time axis',[[-2.6,-.8,0],[2.6,-.8,0]],0x00E5FF,a1,.035);
      } else if(kind==='database'){
        for(let i=0;i<4;i++)box('Index page',[(i-1.5)*1.15,.85,0],[.9,.6,.56],0xB45CFF,i===0?a0:null);
        for(let i=0;i<8;i++)box('Database record',[(i-3.5)*.62,-.45,0],[.5,.36,.52],i===3?0xFF873D:0x3685FF,i===3?a2:null);
        line('B-tree index route',[[0,.55,0],[0,.12,0],[-1.55,-.22,0]],0x39FF88,a1,.035);
      } else if(kind==='hash-table'){
        for(let i=0;i<7;i++){box(`Hash bucket ${i}`,[-1.7+i*.56,0,0],[.48,.45,.55],i===3?0xFF873D:0x3685FF,i===3?a0:null);if(i===3){box('Collision chain entry',[.15,-.72,0],[.72,.4,.5],0xB45CFF,a2);line('Bucket chain',[[-.02,-.1,0],[.15,-.5,0]],0x00E5FF,a1,.025);}}
      } else {
        for(let i=0;i<6;i++)box('Data element',[(i-2.5)*.85,0,0],[.6,.6,.6],COLORS[i%COLORS.length],i===0?a0:i===5?a2:null);
      }
    } else if (id.startsWith('ai-')) {
      if(kind==='regression'||kind==='clusters'||kind==='svm'||kind==='pca'||kind==='bayes'||kind==='learning-curves'){
        const pts=[];for(let i=0;i<40;i++){const x=-2.4+(i%10)*.52,y=-1.3+Math.floor(i/10)*.72+Math.sin(i*2.4)*.2,z=Math.cos(i*1.7)*.24;orb(kind==='clusters'?'Training sample':'Observed sample',[x,y,z],.065,COLORS[Math.floor(i/10)],i===1?a0:null);}
        if(kind==='regression')line('Least-squares fit',[[-2.5,-1.2,0],[-1.2,-.55,0],[0,.1,0],[1.2,.72,0],[2.5,1.35,0]],0xFFB45E,a1,.04);
        if(kind==='svm'){
          const plane=new THREE.Mesh(new THREE.PlaneGeometry(4.8,3.4),new THREE.MeshBasicMaterial({color:0x00E5FF,transparent:true,opacity:.12,side:THREE.DoubleSide}));plane.rotation.y=.35;plane.position.z=.25;add(plane,a1);
          line('Margin boundary',[[-2.2,.8,.45],[2.2,.8,.45]],0xFF873D,a2,.035);
        }
        if(kind==='clusters')for(let c=0;c<3;c++)orb('Cluster centroid',[-1.6+c*1.6,-.25+(c%2)*.4,0],.18,COLORS[c],c===0?a1:null);
        if(kind==='pca')arrow([0,0,0],[2,1.25,.25],0x39FF88,a2);
        if(kind==='learning-curves'){
          line('Training loss',[[-2,-.9,.5],[-1.3,-.35,.5],[-.5,.05,.5],[.4,.25,.5],[2,.3,.5]],0xFF873D,a1,.035);
          line('Validation loss',[[-2,-.65,.55],[-1.1,-.1,.55],[-.3,.18,.55],[.8,.6,.55],[2,1.15,.55]],0x00E5FF,a2,.035);
        }
      } else if(kind==='decision-tree'){
        const pts=[[0,1.6,0],[-1.5,.35,0],[1.5,.35,0],[-2,-.9,0],[-.65,-.9,0],[.65,-.9,0],[2,-.9,0]];
        [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].forEach((e,i)=>line('Decision branch',[pts[e[0]],pts[e[1]]],0x00E5FF,i===0?a1:null,.035));
        pts.forEach((p,i)=>box(i<3?'Decision split':'Prediction leaf',p,i<3?[.75,.42,.38]:[.52,.52,.38],i<3?0xB45CFF:COLORS[i%COLORS.length],i===0?a0:i===6?a2:null));
      } else if(kind==='cnn'){
        for(let layer=0;layer<4;layer++){
          const step=layer===1?2:1;
          for(let r=0;r<4;r+=step)for(let c=0;c<4;c+=step){const cube=box(layer===0?'Input pixel':layer===1?'Convolution feature':layer===2?'Pooled activation':'Classifier output',[layer*1.25-2,((r-1.5)*.36),((c-1.5)*.36)],[.48,.24,.24],COLORS[layer],layer===0&&r===0&&c===0?a0:layer===3&&r===0&&c===0?a2:null);}
        }
        box('Convolution kernel',[-.55,0,0],[.7,.75,.7],0xFF873D,a1);
      } else if(kind==='rnn'){
        for(let t=0;t<5;t++){
          const x=-2+t;
          orb('Recurrent hidden state',[x,0,0],.29,COLORS[t%COLORS.length],t===0?a0:t===4?a2:null);
          if(t<4)line('Temporal state connection',[[x+.3,0,0],[x+.68,.35,0],[x+1,.0,0]],0x00E5FF,a1,.035);
        }
        const loop=new THREE.Mesh(new THREE.TorusGeometry(.52,.028,8,48,Math.PI*1.55),new THREE.MeshBasicMaterial({color:0xFFB45E}));loop.position.x=1.85;loop.rotation.z=.4;add(loop,a1);
      } else if(kind==='attention'){
        const n=5;for(let r=0;r<n;r++)for(let c=0;c<n;c++){const q=box('Attention weight cell',[(c-2)*.62,(2-r)*.62,0],[.55,.55,.15],COLORS[(r*3+c*2)%COLORS.length],r===2&&c===2?a0:null);q.material.emissiveIntensity=.18+((r+c*2)%5)*.12;}
        arrow([-2,-2,0],[2,-2,0],0x00E5FF,a1);box('Feed-forward block',[0,-2.8,0],[2,.42,.38],0xB45CFF,a2);
      } else {
        const nodes=[];for(let layer=0;layer<4;layer++){nodes[layer]=[];const count=[3,4,4,2][layer];for(let j=0;j<count;j++){const p=[layer*1.55-2.35,(j-(count-1)/2)*.75,0];nodes[layer].push(p);orb(`Layer ${layer+1} neuron`,p,.17,COLORS[layer],layer===0&&j===0?a0:layer===3&&j===0?a2:null);}}
        for(let l=0;l<3;l++)for(const p of nodes[l])for(const q of nodes[l+1])line('Weighted signal connection',[p,q],0x3685FF,l===0&&p===nodes[0][0]?a1:null,.012);
      }
    } else if (id.startsWith('el-')) {
      ground(-1.05,10,6);
      if(kind==='logic'||kind==='adder'||kind==='mux'){
        const body=box(kind==='logic'?'Logic gate':'Combinational logic block',[0,0,0],[1.45,1.18,.62],kind==='logic'?0xB45CFF:0xFF873D,a0);
        for(let i=0;i<3;i++)line('Signal conductor',[[-3,-.65+i*.62,.15],[-.72,-.65+i*.62,.15]],0x00E5FF,i===0?a1:null,.035);
        for(let i=0;i<2;i++)line('Output conductor',[[.72,-.25+i*.5,.15],[3,-.25+i*.5,.15]],0x39FF88,i===0?a2:null,.035);
        for(let i=0;i<4;i++)orb(`Logic state ${i%2?'high':'low'}`,[-2.65,-.65+(i%3)*.62,.2],.075,i%2?0x39FF88:0xFF4E42,null);
      } else if(kind==='sequential'){
        box('Clocked storage element',[0,0,0],[1.3,1.15,.62],0xB45CFF,a0);
        line('Clock signal',[[-3,-.85,.1],[-2.5,-.85,.1],[-2.5,-.35,.1],[-2,-.35,.1],[-2,.15,.1],[-1.5,.15,.1]],0xFFB45E,a1,.04);
        line('Q output',[ [.7,.25,.1],[2.8,.25,.1] ],0x39FF88,a2,.04);
        line('Q-bar output',[[.7,-.3,.1],[2.8,-.3,.1]],0x00E5FF,null,.035);
      } else if(kind==='diode'){
        line('Diode circuit',[[-2,0,0],[-.55,0,0],[.55,0,0],[2,0,0]],0x00E5FF,a1,.04);
        const tri=new THREE.Mesh(new THREE.ConeGeometry(.52,.8,3),mat(0xFF873D));tri.rotation.z=-Math.PI/2;add(tri,a0,[-.1,0,.08]);
        box('PN junction',[.62,0,0],[.14,1.1,.42],0xB45CFF,a2);
      } else if(kind==='transistor'||kind==='opamp'){
        const form=kind==='opamp'?new THREE.ConeGeometry(1.25,1.8,3):new THREE.CylinderGeometry(.62,.62,.3,32);
        const mesh=new THREE.Mesh(form,mat(0xB45CFF));mesh.rotation.z=-Math.PI/2;add(mesh,a0,[0,0,0]);
        const pts=kind==='opamp'?[[[-3,.6,0],[-1.1,.6,0]], [[-3,-.6,0],[-1.1,-.6,0]],[[1.1,0,0],[3,0,0]]]:[[[-2,1.3,0],[0,.55,0]], [[0,-.55,0],[0,-1.4,0]],[[.55,0,0],[2,0,0]]];
        pts.forEach((p,i)=>line('Device terminal',p,COLORS[i],i===0?a1:i===2?a2:null,.04));
      } else if(kind==='adc'){
        for(let i=0;i<8;i++){const h=.4+((i*5)%7)*.22;box('Quantization level',[i*.5-1.75,h/2-.7,0],[.36,h,.5],i===4?0xFF873D:0x00E5FF,i===0?a0:i===7?a2:null);}
        line('Sampled analog signal',[[-2.1,-.4,.5],[-1.4,.3,.5],[-.7,.75,.5],[0,.2,.5],[.7,-.15,.5],[1.4,.45,.5],[2.1,.9,.5]],0xB45CFF,a1,.035);
      } else {
        const points=[[-2,-.65,0],[-.6,-.65,0],[-.6,.7,0],[.8,.7,0],[.8,-.65,0],[2.2,-.65,0]];line('Circuit trace',points,0x00E5FF,a1,.045);
        box('Circuit component A',[-.6,.7,0],[.72,.4,.5],0xFF873D,a0);box('Circuit component B',[.8,.7,0],[.72,.4,.5],0xB45CFF,a2);
        for(let i=0;i<5;i++)orb('Signal carrier',[-1.7+i*.8,-.58,.1],.07,0x39FF88,null);
      }
    } else if (id.startsWith('en-')) {
      ground();
      if(kind==='truss'){
        const pts=[[-2,-.7,0],[-1,.65,0],[0,-.7,0],[1,.65,0],[2,-.7,0]];
        [[0,1],[1,2],[2,3],[3,4],[0,2],[2,4],[1,3]].forEach((e,i)=>line(i%2?'Compression member':'Tension member',[pts[e[0]],pts[e[1]]],i%2?0x00E5FF:0xFF873D,i===0?a1:null,.035));
        pts.forEach((p,i)=>orb(i===2?'Loaded joint':'Truss joint',p,.14,COLORS[i%COLORS.length],i===0?a0:i===4?a2:null));arrow([0,1.45,0],[0,.8,0],0xFF4E42,a2);
      } else if(kind==='beam'){
        box('Structural beam',[0,0,0],[5.6,.3,.58],0x00E5FF,a0);
        for(let i=0;i<7;i++)arrow([-2.4+i*.8,1.2,.35],[-2.4+i*.8,.25,.35],0xFF4E42,i===3?a1:null);
        line('Bending moment diagram',[[-2.7,-1.1,.4],[-1.7,-.65,.4],[0,-1.3,.4],[1.5,-.62,.4],[2.7,-1.1,.4]],0xB45CFF,a2,.035);
      } else if(kind==='stress'){
        const pts=[];for(let i=0;i<=60;i++){const x=-2.5+i*.08,y=x<.3?.55*x:x<1.6?.16+.8*Math.sin((x-.3)*.9):1.1-(x-1.6)*.45;pts.push([x,y,0]);}
        line('Stress-strain response',pts,0xFF873D,a1,.04);
        box('Tensile specimen',[0,-1.1,0],[.48,1.35,.48],0x00E5FF,a0);arrow([0,-.35,.4],[0,.3,.4],0xFFB45E,a2);
      } else if(kind==='pipe'){
        const pipe=line('Pipe flow path',[[-3,-.35,0],[-1,-.35,0],[0,-.35,0],[1,-.35,0],[3,-.35,0]],0x3685FF,a0,.34);
        for(let i=0;i<7;i++)arrow([-2.6+i*.8,.25,.15],[-2.15+i*.8,.25,.15],0x39FF88,i===3?a1:null);
        const p1=box('Pressure tap',[ -1,.6,0],[.18,.95,.18],0xFF873D,a2);const p2=box('Pressure tap',[1,.6,0],[.18,.95,.18],0xB45CFF,null);
      } else if(kind==='thermal'){
        box('Hot boundary',[ -2,0,0],[.28,3,.8],0xFF4E42,a0);box('Composite thermal wall',[0,0,0],[3.7,2.5,.8],0xB45CFF,a1);box('Cool boundary',[2,0,0],[.28,3,.8],0x00E5FF,a2);
        for(let i=0;i<6;i++)arrow([-1.6,-1.1+i*.42,.5],[1.55,-1.1+i*.42,.5],0xFFB45E,null);
      } else if(kind==='refrigeration'){
        line('Vapor-compression cycle',[[-1.8,-.9,0],[1.55,-.9,0],[1.55,1,0],[-1.8,1,0],[-1.8,-.9,0]],0x00E5FF,a1,.06);
        box('Compressor',[ -1.8,-.9,0],[.75,.75,.68],0xFF873D,a0);box('Condenser',[0,1,0],[2.1,.3,.55],0xFF4E42,a2);box('Expansion valve',[1.55,0,0],[.28,.65,.5],0xB45CFF,null);box('Evaporator',[0,-.9,0],[2.1,.3,.55],0x3685FF,null);
      } else if(kind==='control'){
        const blocks=[[-2.2,'Controller',0xB45CFF],[-.3,'Plant',0x3685FF],[1.8,'Output',0x39FF88]];
        blocks.forEach(([x,n,c],i)=>box(n,[x,0,0],[1.15,.85,.58],c,i===0?a0:i===2?a2:null));
        line('Feedback signal',[ [2.35,-.48,0],[2.35,-1.2,0],[-2.2,-1.2,0],[-2.2,-.48,0] ],0xFFB45E,a1,.035);
        arrow([-1.62,0,0],[-.88,0,0],0x00E5FF,a1);arrow([.28,0,0],[1.22,0,0],0x00E5FF,null);
      } else if(kind==='signal'){
        if(/modulation|communication/.test((book.title||'').toLowerCase())){
          for(let i=0;i<16;i++)orb('Constellation symbol',[((i%4)-1.5)*.8,(Math.floor(i/4)-1.5)*.8,0],.09,COLORS[i%COLORS.length],i===5?a0:null);
          line('Carrier vector',[ [0,0,0],[1.25,1.25,0] ],0xFFB45E,a1,.035);
        } else {
          const pts=[];for(let i=0;i<=120;i++){const x=-3+i*.05;pts.push([x,Math.sin(x*2)*.8,0]);}
          line('Sampled signal',pts,0x00E5FF,a0,.04);for(let i=0;i<12;i++){const x=-2.75+i*.5,y=Math.sin(x*2)*.8;box('Sample value',[x,y,0],[.12,.5,.12],0xFF873D,i===4?a2:null);}
          arrow([-2.5,-1.45,0],[2.5,-1.45,0],0xB45CFF,a1);
        }
      } else if(kind==='robot-arm'){
        const joints=[[0,-.8,0],[.9,.2,0],[2,1,0],[2.8,.15,.25]];
        line('Robot link 1',[joints[0],joints[1]],0xFF873D,a0,.18);line('Robot link 2',[joints[1],joints[2]],0x00E5FF,a1,.15);line('End effector',[joints[2],joints[3]],0x39FF88,a2,.1);
        joints.forEach((p,i)=>orb(i===3?'End effector':'Rotary joint',p,.22,COLORS[i],i===0?a0:i===3?a2:null));
      } else if(kind==='solar-array'){
        for(let i=0;i<3;i++){const panel=box('Photovoltaic module',[i*1.15-1.15,.1,0],[1,.12,1.6],0x3685FF,i===0?a0:null);panel.rotation.x=-.22;for(let r=0;r<3;r++)line('PV cell grid',[[i*1.15-1.5,-.05,(r-1)*.42],[i*1.15-.8,-.05,(r-1)*.42]],0x00E5FF,null,.012);}
        orb('Sunlight source',[0,2.4,1.2],.28,0xFFB45E,a1);arrow([0,2,1],[0,.65,.25],0xFFB45E,a1);box('Battery storage',[2.3,-.6,0],[.9,1.1,.75],0x39FF88,a2);
      } else {
        const turn=new THREE.Mesh(new THREE.TorusGeometry(1.3,.08,10,72),mat(0x00E5FF));turn.position.y=.4;add(turn,a1);
        box('Engineering mechanism',[0,-.55,0],[1.1,.85,.7],0xFF873D,a0);arrow([-1.1,1.8,0],[1.1,1.8,0],0x39FF88,a2);
      }
    } else {
      annotations.slice(0,6).forEach((a,i)=>{
        const x=(i-2.5)*.82;
        const base=new THREE.Mesh(new THREE.CylinderGeometry(.26,.42,.6+(i%3)*.25,6),mat(COLORS[i%COLORS.length]));
        base.name=a.name;add(base,a.id,[x,-.65,0]);
      });
    }

    // Give every chapter component its own visible, selectable geometry. These
    // are placed on the chapter model's plane and use shapes appropriate to
    // their discipline instead of invisible, detached label anchors.
    annotations.forEach((a,i)=>{
      if (targets.has(a.id)) return;
      const x = Math.max(-3.5, Math.min(3.5, (Number(a.nx)||.5)*7-3.5));
      const y = Math.max(-1.8, Math.min(2.1, (0.68-(Number(a.ny)||.5))*4));
      const label = `${a.id} ${a.name} ${a.category}`.toLowerCase();
      const color = Number.parseInt(String(a.color || '#00E5FF').replace('#','').slice(0,6),16) || COLORS[i%COLORS.length];
      let marker;
      if (id.startsWith('bio-') && /membrane|crista|organelle/.test(label)) {
        marker=new THREE.Mesh(new THREE.TorusGeometry(.34,.055,10,36),mat(color));
      } else if (id.startsWith('bio-') && /dna|chromosome|chromatid|rna/.test(label)) {
        const pts=[];for(let j=0;j<20;j++)pts.push([Math.cos(j*.68)*.18,-.45+j*.045,Math.sin(j*.68)*.18]);
        const strand=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
        marker=new THREE.Mesh(new THREE.TubeGeometry(strand,32,.045,8,false),mat(color));
      } else if (id.startsWith('che-') && /bond|molecule|atom|ion|substrate/.test(label)) {
        marker=new THREE.Mesh(new THREE.IcosahedronGeometry(.28,1),mat(color));
      } else if ((id.startsWith('cs-') || id.startsWith('ai-')) && /node|frame|page|process|neuron|centroid|sample/.test(label)) {
        marker=new THREE.Mesh(new THREE.BoxGeometry(.48,.38,.34),mat(color));
      } else if (id.startsWith('el-') && /gate|resistor|transistor|diode|output|input|flip/.test(label)) {
        marker=new THREE.Mesh(new THREE.BoxGeometry(.56,.42,.3),mat(color));
      } else if (id.startsWith('en-') && /beam|joint|link|member|shaft|panel|pipe|wall/.test(label)) {
        marker=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.64,12),mat(color));
      } else if (id.startsWith('mat-')) {
        marker=kit.createGlowOrb(THREE,{radius:.1,color,emissive:color,emissiveIntensity:.65,softGlow:true,haloScale:2.5,haloOpacity:.3});
      } else {
        marker=new THREE.Mesh(new THREE.OctahedronGeometry(.26,1),mat(color));
      }
      marker.name=a.name;add(marker,a.id,[x,y,.18]);targets.set(a.id,marker);
    });
    targets.forEach((target,aid)=>target.userData.annotationId=aid);
    return { group, targets, kind };
  }

  async function mountForSimulation(stage, book) {
    if (!stage || !book || THREE_D_IDS.has(book.simId) || HYBRID_IDS.has(book.simId)) return null;
    const kit = root.SimKit;
    if (!kit?.mountThreeScene) return null;
    const annotations = root.NOVA_ANNOTATIONS?.getAnnotationsForBook?.(book) || [];
    let model = null;
    const ctrl = await kit.mountThreeScene(stage, (THREE, scene) => {
      model = makeScene(THREE, scene, kit, book, annotations);
      return model;
    }, { yaw: 0.28, pitch: 0.28, radius: 8.2, fog: false });
    if (!ctrl) return null;
    const kind = model.kind;
    model.targets.forEach((target,id)=>ctrl.registerAnnotationTarget(id,target));
    // A number of chapter scenes are intentionally mostly static (force
    // diagrams, structures, graphs, etc.). Keep playback visibly connected
    // to the actual chapter components by moving a gentle focus pulse across
    // their selectable objects while the simulation clock is running.
    const playbackTargets = [...new Set(model.targets.values())]
      .filter(target => target?.scale && typeof target.scale.set === 'function')
      .map(target => ({ target, baseScale: target.scale.clone(), id: target.userData?.annotationId || target.name || '' }));
    ctrl.playbackTargets = playbackTargets;
    ctrl.sync = (snapshot, dt = 0) => {
      const rawProgress = Number(snapshot?.timeline?.progress ?? snapshot?.progress);
      if (dt > 0) ctrl.scene.userData.novaTime = (ctrl.scene.userData.novaTime || 0) + dt;
      const t = ctrl.scene.userData.novaTime || 0;
      const progress = Math.max(0, Math.min(1, Number.isFinite(rawProgress) ? rawProgress : (t % 5) / 5));
      const find = (name) => { let hit=null;model.group.traverse(obj=>{if(!hit&&obj.name===name)hit=obj;});return hit; };
      const movingMass=find('Oscillating mass');
      if(movingMass) movingMass.position.x=1.2+Math.sin(progress*Math.PI*4)*.72;
      const rampBlock=find('Sliding block');
      if(rampBlock) rampBlock.position.x=-.5+progress*1.7;
      const bodyA=find('Body A'),bodyB=find('Body B');
      if(bodyA)bodyA.position.x=-1.5+progress*1.55;
      if(bodyB)bodyB.position.x=1.35-progress*1.2;
      const floating=find('Floating test body');
      if(floating)floating.position.y=.75+.2*Math.sin(progress*Math.PI*2);
      const source=find('Moving sound source');
      if(source)source.position.x=-1+progress*2;
      const water= model.group.children.filter(obj=>obj.name==='Water molecule');
      water.forEach((obj,i)=>{obj.position.x=-1.45+Math.max(0,Math.min(1,progress*1.7+i*.08))*2.9;});
      const circlePoint=find('Moving point');
      if(circlePoint){const angle=progress*Math.PI*2;circlePoint.position.set(1.5*Math.cos(angle),1.5*Math.sin(angle),.08);}
      const graphPoint=find('Tracked function point');
      if(graphPoint){const x=-3+progress*6;graphPoint.position.set(x,Math.sin(x)*.7+Math.cos(2*x)*.22,.2);}
      const phasePoint=find('Phase-tracking point');
      if(phasePoint){const x=-3.1+progress*6.2;phasePoint.position.set(x,Math.sin(x),.08);}
      const carriers=[];model.group.traverse(obj=>{if(/^(Signal carrier|Current carrier)$/.test(obj.name))carriers.push(obj);});
      carriers.forEach((obj,i)=>{obj.position.x=-2.5+((progress*4.8+i*.62)%5);});
      if(kind==='sort-bars'||kind==='search-array'||kind==='memory'){
        const index=Math.min(11,Math.floor(progress*12));
        model.group.children.filter(obj=>/^(Sortable value|Search value|Memory page)$/.test(obj.name)).forEach(obj=>{
          const active=obj.userData.index===index;
          const material=obj.material;
          if(material?.emissiveIntensity!=null) material.emissiveIntensity = active ? 0.95 : 0.28;
        });
      }
      if(kind==='neural-network'||kind==='rnn'||kind==='attention'){
        model.group.traverse(obj=>{if(obj.name.includes('neuron')||obj.name.includes('hidden state')||obj.name.includes('Attention weight')){const material=obj.material||obj.userData?.core?.material;if(material?.emissiveIntensity!=null)material.emissiveIntensity=.22+.5*(.5+.5*Math.sin(t*3+obj.position.x));}});
      }
      if (playbackTargets.length) {
        const focusIndex = Math.min(playbackTargets.length - 1, Math.floor(progress * playbackTargets.length));
        const pulse = 1 + 0.14 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        playbackTargets.forEach(({ target, baseScale }, i) => {
          const factor = i === focusIndex ? pulse : 1;
          target.scale.set(baseScale.x * factor, baseScale.y * factor, baseScale.z * factor);
        });
        ctrl.playbackFocusId = playbackTargets[focusIndex].id;
      }
      ctrl.modelProgress = progress;
    };
    ctrl.renderFrame = () => { ctrl.updateCamera(); ctrl.renderer.render(ctrl.scene,ctrl.camera); };
    ctrl.reset = () => { ctrl.scene.userData.novaTime=0;ctrl.modelProgress=0;ctrl.sync(null,0);ctrl.renderFrame(); };
    ctrl.topicSceneKind=model.kind;
    return ctrl;
  }

  root.NOVA_3D_MODELS = {
    THREE_D_IDS, HYBRID_IDS, getMode, getPreferredMode, is3DSupported, pickArchetype,
    getSceneKind: sceneKind, mountForSimulation
  };
})(typeof window !== 'undefined' ? window : globalThis);
