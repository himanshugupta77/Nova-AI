(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.physics = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'phy-01', simId: 'phy-01-projectile', code: 'PHY-01',
      title: 'Projectile Motion',
      topicName: '2D Kinematics & Ballistics',
      shortDescription: 'Launch bodies in a gravitational field and decompose independent horizontal inertia and vertical free-fall trajectories.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Trajectory Lab', is3D: true, motif: 'trajectory',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['parabola', 'range', 'launch angle', 'gravity', 'kinematics', 'drag', 'ballistics'],
      edu: {
        intro: 'Projectile motion describes any object thrown into space where gravity is the primary force acting after release. Its path forms a parabola resulting from constant horizontal velocity combined with uniform downward acceleration.',
        objectives: [
          'Resolve initial velocity into orthogonal horizontal and vertical components.',
          'Predict time of flight, maximum height, and horizontal range from launch parameters.',
          'Analyze how air resistance breaks parabolic symmetry and lowers optimal launch angle.'
        ],
        concept: 'Horizontal motion experiences zero net force (ignoring drag), so vx = v0 cos(θ) remains constant. Simultaneously, vertical motion obeys uniform acceleration a_y = -g, causing vy to decrease linearly to zero at the apex before reversing downward.',
        definitions: [
          { term: 'Time of Flight (T)', def: 'Total duration from launch until the projectile returns to impact elevation.' },
          { term: 'Horizontal Range (R)', def: 'Total horizontal displacement covered before landing.' },
          { term: 'Apex', def: 'Highest point of the trajectory where vertical velocity vy momentarily equals zero.' }
        ],
        formula: 'x(t) = (v₀ cos θ)t   |   y(t) = h₀ + (v₀ sin θ)t - ½gt²   |   R = (v₀² sin 2θ)/g (when h₀=0)',
        variables: [
          { symbol: 'v₀', name: 'Initial speed', unit: 'm/s', meaning: 'Magnitude of velocity at launch' },
          { symbol: 'θ', name: 'Launch angle', unit: 'deg (°)', meaning: 'Elevation angle above horizontal' },
          { symbol: 'g', name: 'Gravitational acceleration', unit: 'm/s²', meaning: 'Downward field strength (9.81 on Earth)' },
          { symbol: 'h₀', name: 'Initial height', unit: 'm', meaning: 'Vertical elevation at t = 0' }
        ],
        units: 'SI: meters (m), seconds (s), m/s, m/s²',
        workedExample: {
          problem: 'A ball is launched at v₀ = 20 m/s at θ = 30° from ground level (g = 9.81 m/s²). Find maximum height H and range R.',
          steps: [
            'Resolve components: vx = 20 cos(30°) = 17.32 m/s, vy0 = 20 sin(30°) = 10.00 m/s.',
            'Time to apex: t_peak = vy0 / g = 10.00 / 9.81 = 1.019 s.',
            'Max height: H = vy0² / (2g) = 100 / 19.62 = 5.10 m.',
            'Total flight time T = 2 × 1.019 = 2.039 s; Range R = vx × T = 17.32 × 2.039 = 35.31 m.'
          ],
          answer: 'H = 5.10 m, R = 35.31 m'
        },
        realWorld: [
          'Sports biomechanics (long jump, basketball arc, soccer free kicks)',
          'Firefighting water jet trajectory aiming and orbital launch staging',
          'Precision agricultural droplet dispersal modeling'
        ],
        mistakes: [
          'Assuming velocity is zero at the apex — only vertical velocity vy is zero; vx remains v₀ cos θ.',
          'Using R = v₀² sin(2θ)/g when launching from an elevated cliff (h₀ > 0).'
        ],
        levels: {
          beginner: 'Think of horizontal and vertical motion as two separate timers running together: sideways speed stays steady while gravity pulls downward.',
          intermediate: 'Apply quadratic roots to y(t) = 0 when h₀ ≠ 0 and check complementary angles (θ and 90°−θ) yielding equal level-ground range.',
          advanced: 'Include quadratic aerodynamic drag F_d = -½ρ C_d A |v|v integrated numerically via 4th-order Runge-Kutta.'
        },
        guidedExperiment: {
          goal: 'Verify complementary launch angles and measure how air drag shifts the peak.',
          steps: [
            'Set v₀ = 28 m/s, h₀ = 0 m, Drag = Off, and run θ = 30° then θ = 60°; compare Range.',
            'Set θ = 45° and note the landing distance, then switch Drag = On and re-run.',
            'Test θ = 38° with Drag = On to verify optimal angle shifts below 45°.'
          ],
          observe: 'Without drag, 30° and 60° land at identical range while 45° maximizes distance. With drag, the descent steepens and optimal angle drops.'
        },
        challenge: {
          title: 'Precision Target Strike',
          description: 'Hit the target zone at R = 60 m (± 2.0 m) with h₀ = 0 m and g = 9.81 m/s².',
          checkHint: 'Try balancing v₀ around 25–30 m/s and angle near 35°–55° with Drag Off.',
          targetSummary: 'Land projectile within 2.0 m of x = 60.0 m'
        }
      },
      quiz: [
        {
          type: 'conceptual', prompt: 'At the highest point of an ideal projectile’s path (launched at 45°), what is true about its velocity and acceleration?',
          options: ['Velocity is zero, acceleration is 9.81 m/s² down', 'Horizontal velocity is nonzero, vertical velocity is zero, acceleration is 9.81 m/s² down', 'Both velocity and acceleration are zero', 'Vertical velocity is maximum, acceleration is zero'],
          correctIndex: 1,
          explanation: 'Gravity acts continuously downward at g = 9.81 m/s² throughout the flight, while vx = v₀ cos θ stays constant even when vy momentarily crosses zero.',
          wrongExplanations: ['Total velocity is only zero if θ = 90°.', 'If acceleration were zero at the apex, the object would hover horizontally forever.', 'Vertical velocity is zero at the apex, not maximum.']
        },
        {
          type: 'formula', prompt: 'If you double the initial launch speed v₀ while keeping launch angle θ and h₀ = 0 constant (no drag), the horizontal range R becomes:',
          options: ['2× larger', '√2× larger', '4× larger', 'Unchanged'],
          correctIndex: 2,
          explanation: 'Because R = (v₀² sin 2θ)/g, range scales with the square of initial speed: (2v₀)² = 4v₀².',
          wrongExplanations: ['Time of flight doubles AND horizontal speed doubles, multiplying together to 4×.', 'Square root applies to height-time relations, not range vs speed.', 'Speed directly boosts both airtime and horizontal travel.']
        },
        {
          type: 'prediction', prompt: 'From ground level (no drag), which pair of launch angles at the same speed produces the exact same horizontal range?',
          options: ['20° and 40°', '25° and 65°', '30° and 45°', '15° and 60°'],
          correctIndex: 1,
          explanation: 'sin(2×25°) = sin(50°) equals sin(2×65°) = sin(130°), so complementary angles (θ + φ = 90°) yield equal range.',
          wrongExplanations: ['20° + 40° = 60° ≠ 90°.', '30° + 45° = 75° ≠ 90°.', '15° + 60° = 75° ≠ 90°.']
        },
        {
          type: 'multiple_choice', prompt: 'When launching from a 25 m high cliff with zero air drag, what angle maximizes horizontal landing range?',
          options: ['Exactly 45°', 'Greater than 45°', 'Less than 45°', '0° (horizontal)'],
          correctIndex: 2,
          explanation: 'Because the projectile falls an extra 25 m below launch height, sacrificing a bit of apex height for higher horizontal speed (θ < 45°) maximizes total range.',
          wrongExplanations: ['45° is only optimal when landing elevation equals launch elevation.', 'Going above 45° reduces horizontal speed too steeply.', '0° hits the ground too quickly compared to a modest upward tilt.']
        },
        {
          type: 'scenario', prompt: 'A drone drops a relief parcel while flying horizontally at 15 m/s at 45 m altitude. Neglecting drag, where does the parcel land relative to the drone?',
          options: ['Far behind the drone', 'Directly beneath the drone', 'Ahead of the drone', 'Directly below the release point'],
          correctIndex: 1,
          explanation: 'The parcel inherits the drone’s 15 m/s horizontal velocity; both travel the same horizontal distance during the fall.',
          wrongExplanations: ['Without air drag, nothing slows the parcel horizontally.', 'No forward force accelerates the parcel faster than the drone.', 'Inertia keeps it moving forward horizontally after release.']
        }
      ]
    },
    {
      id: 'phy-02', simId: 'phy-02-newton', code: 'PHY-02',
      title: "Newton's Laws of Motion",
      topicName: 'Classical Dynamics & Force Vectors',
      shortDescription: 'Inspect free-body diagrams, net force balance, kinetic friction, and real-time inertial acceleration.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: '2D Force & Dynamics Lab', is3D: false, motif: 'bars',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#d62b20',
      keywords: ['newton', 'inertia', 'force', 'mass', 'acceleration', 'friction', 'free body diagram'],
      edu: {
        intro: 'Newton’s three laws form the foundation of classical mechanics, connecting how net external forces alter an object’s momentum and velocity over time.',
        objectives: [
          'Distinguish static/kinetic friction from applied driving force on a free-body diagram.',
          'Compute net force and resulting linear acceleration using F_net = m a.',
          'Verify constant-velocity inertial motion when net force equals zero.'
        ],
        concept: 'An object maintains constant velocity unless acted upon by an unbalanced net force (First Law). When F_net ≠ 0, acceleration is directly proportional to net force and inversely proportional to mass (Second Law), while all contact interactions occur in equal, opposite pairs (Third Law).',
        definitions: [
          { term: 'Net Force (F_net)', def: 'Vector sum of all external forces acting on a chosen body.' },
          { term: 'Normal Force (N)', def: 'Perpendicular contact force exerted by a supporting surface.' },
          { term: 'Kinetic Friction (f_k)', def: 'Opposing force proportional to normal force: f_k = μ_k N during sliding.' }
        ],
        formula: 'F_net = F_app - μ_k m g   |   a = F_net / m   |   v(t) = v₀ + a t',
        variables: [
          { symbol: 'm', name: 'Mass', unit: 'kg', meaning: 'Inertial resistance to acceleration' },
          { symbol: 'F_app', name: 'Applied Force', unit: 'N', meaning: 'External horizontal push or pull' },
          { symbol: 'μ_k', name: 'Friction Coefficient', unit: 'dimensionless', meaning: 'Surface roughness ratio' },
          { symbol: 'a', name: 'Acceleration', unit: 'm/s²', meaning: 'Rate of change of velocity' }
        ],
        units: 'SI: Newton (N = kg·m/s²), kg, m/s²',
        workedExample: {
          problem: 'A 10 kg crate is pushed with 50 N across a floor with μ_k = 0.2 (g = 9.81 m/s²). Find acceleration.',
          steps: [
            'Normal force on flat floor: N = m g = 10 × 9.81 = 98.1 N.',
            'Kinetic friction opposing motion: f_k = μ_k N = 0.2 × 98.1 = 19.62 N.',
            'Net force: F_net = 50 - 19.62 = 30.38 N.',
            'Acceleration: a = F_net / m = 30.38 / 10 = 3.04 m/s².'
          ],
          answer: 'a = 3.04 m/s²'
        },
        realWorld: ['Vehicle braking distances and ABS traction control', 'Rocket thrust-to-weight staging at liftoff', 'Industrial conveyor belt load sizing'],
        mistakes: [
          'Setting applied force equal to m·a while forgetting to subtract opposing friction.',
          'Confusing action-reaction pairs as acting on the same object (they always act on two different bodies).'
        ],
        levels: {
          beginner: 'Push harder for faster speedup; heavier blocks resist acceleration more; friction steals part of your push.',
          intermediate: 'Evaluate force balance both below and above static threshold f_s,max = μ_s N.',
          advanced: 'Analyze impulse-momentum J = ∫ F_net dt and state-space velocity-position phase evolution.'
        },
        guidedExperiment: {
          goal: 'Achieve dynamic equilibrium (constant speed) and test mass sensitivity.',
          steps: [
            'Set Mass = 10 kg, μ = 0.25, Applied Force = 60 N and press Run to observe accelerating v(t).',
            'Lower Applied Force to exactly balance friction (≈ 24.5 N) while moving.',
            'Double Mass to 20 kg at 60 N push and inspect the drop in acceleration.'
          ],
          observe: 'When F_app = f_k, acceleration hits 0 m/s² and the crate glides smoothly at constant velocity.'
        },
        challenge: {
          title: 'Target Acceleration Calibration',
          description: 'Produce an exact acceleration of a = 2.50 m/s² (± 0.15) for a 12 kg block.',
          checkHint: 'Remember F_net = 12 × 2.5 = 30 N, so F_app must exceed μ m g by 30 N.',
          targetSummary: 'Reach a ≈ 2.50 m/s² with m = 12 kg'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'A puck slides across frictionless ice at 8 m/s. What net horizontal force is required to keep it moving at 8 m/s?', options: ['8 N', '9.81 N', '0 N', 'Depends on its mass'], correctIndex: 2, explanation: 'By Newton’s First Law, zero net force maintains constant velocity.', wrongExplanations: ['Any nonzero net force would accelerate it.', 'Gravity acts vertically, balanced by normal force.', 'Mass only matters when changing velocity.'] },
        { type: 'formula', prompt: 'If net force on a cart triples and its mass is halved, how does acceleration change?', options: ['1.5×', '3×', '6×', '2/3×'], correctIndex: 2, explanation: 'a = F/m → (3F)/(0.5m) = 6(F/m).', wrongExplanations: ['You divided instead of multiplying by 1/0.5.', 'Halving mass also doubles acceleration.', 'Acceleration increases when mass drops.'] },
        { type: 'prediction', prompt: 'A 5 kg box is pushed with 20 N against 20 N of friction while moving at 4 m/s. After 3 seconds, its speed is:', options: ['0 m/s', '4 m/s', '16 m/s', '12 m/s'], correctIndex: 1, explanation: 'Net force is 20 - 20 = 0 N, so acceleration is zero and velocity stays 4 m/s.', wrongExplanations: ['Zero net force does not stop a moving body.', 'Speed only rises if F_app > f_k.', '4 m/s × 3 s gives displacement, not velocity.'] },
        { type: 'multiple_choice', prompt: 'A person pushes a heavy wall with 100 N and the wall does not move. The force the wall exerts back on the person’s hands is:', options: ['0 N', '50 N', '100 N in the opposite direction', 'Depends on wall mass'], correctIndex: 2, explanation: 'Newton’s Third Law guarantees equal and opposite interaction forces at the contact interface.', wrongExplanations: ['If 0 N, hands would pass straight through the wall.', 'Action-reaction magnitudes are always identical.', 'Contact reaction matches the applied push regardless of wall weight.'] },
        { type: 'scenario', prompt: 'When an elevator accelerates upward at 2 m/s², a 60 kg passenger’s apparent weight (normal force) is approximately:', options: ['468 N', '589 N', '709 N', '120 N'], correctIndex: 2, explanation: 'N = m(g + a) = 60 × (9.81 + 2) = 708.6 N.', wrongExplanations: ['468 N corresponds to downward acceleration.', '589 N is stationary weight.', '120 N is only the net force m·a.'] }
      ]
    },
    {
      id: 'phy-03', simId: 'phy-03-incline', code: 'PHY-03',
      title: 'Inclined Plane and Friction',
      topicName: 'Statics & Sliding on Ramps',
      shortDescription: 'Decompose weight parallel and perpendicular to slopes, locate the slip angle, and compute ramp acceleration.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: '2D Ramp & Force Lab', is3D: false, motif: 'truss',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['incline', 'ramp', 'normal force', 'static friction', 'kinetic friction', 'angle of repose'],
      edu: {
        intro: 'Tilting a surface rotates the coordinate frame so gravity splits into a downhill driving component m g sin θ and a surface-pressing component m g cos θ.',
        objectives: [
          'Rotate axes parallel and perpendicular to an inclined plane.',
          'Determine the critical angle of repose θ_c = arctan(μ_s) where sliding begins.',
          'Compare gravitational potential drop against work lost to friction.'
        ],
        concept: 'Normal force decreases with steepness as N = m g cos θ, reducing maximum static friction μ_s N while downhill pull m g sin θ grows. Sliding starts the instant tan θ exceeds μ_s.',
        definitions: [
          { term: 'Angle of Repose', def: 'Steepest ramp angle at which an object remains stationary without slipping.' },
          { term: 'Parallel Weight', def: 'Component m g sin θ pulling the body down the slope.' },
          { term: 'Normal Reaction', def: 'Perpendicular support force N = m g cos θ.' }
        ],
        formula: 'N = mg cos θ   |   F_parallel = mg sin θ   |   a = g(sin θ - μ_k cos θ)',
        variables: [
          { symbol: 'θ', name: 'Ramp angle', unit: 'deg (°)', meaning: 'Slope above horizontal' },
          { symbol: 'μ_s', name: 'Static friction', unit: 'unitless', meaning: 'Threshold against starting motion' },
          { symbol: 'μ_k', name: 'Kinetic friction', unit: 'unitless', meaning: 'Opposes motion while sliding' }
        ],
        units: 'SI: N, m/s², degrees',
        workedExample: {
          problem: 'A 4 kg block sits on a 35° ramp with μ_k = 0.25 (g = 9.81 m/s²). Find downhill acceleration.',
          steps: [
            'Compute sin(35°) = 0.5736 and cos(35°) = 0.8192.',
            'a = 9.81 × (0.5736 - 0.25 × 0.8192) = 9.81 × (0.5736 - 0.2048).',
            'a = 9.81 × 0.3688 = 3.62 m/s².'
          ],
          answer: 'a = 3.62 m/s²'
        },
        realWorld: ['Highway runaway truck ramps and roof snow-slide design', 'Grain silo hopper angle engineering', 'Wheelchair ramp ADA slope standards'],
        mistakes: ['Using N = mg instead of mg cos θ on an inclined slope.', 'Swapping sin θ and cos θ between normal and parallel components.'],
        levels: {
          beginner: 'Steeper ramps push harder downhill and press less into the ramp, making sliding easier.',
          intermediate: 'Verify mass m cancels out of both the slip condition tan θ > μ_s and free-sliding acceleration.',
          advanced: 'Account for work-energy balance ΔK = mgh - μ_k m g L cos θ.'
        },
        guidedExperiment: {
          goal: 'Measure the exact angle of repose for μ_s = 0.40.',
          steps: [
            'Set μ_s = 0.40, μ_k = 0.30 and start at θ = 15°.',
            'Increase ramp angle slowly degree by degree until the block breaks loose.',
            'Compare the slip angle against arctan(0.40) ≈ 21.8°.'
          ],
          observe: 'The block holds completely still below 21.8° and abruptly accelerates once μ_s is overcome because μ_k < μ_s.'
        },
        challenge: {
          title: 'Find the Slip Threshold',
          description: 'With μ_s = 0.50, set the lowest ramp angle where the block starts sliding cleanly.',
          checkHint: 'Compute arctan(0.50) ≈ 26.6°.',
          targetSummary: 'Trigger sliding just above θ = 26.6° with μ_s = 0.50'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the normal force on a 10 kg crate resting on a 30° incline (g = 9.81 m/s²)?', options: ['98.1 N', '49.1 N', '85.0 N', '0 N'], correctIndex: 2, explanation: 'N = mg cos 30° = 98.1 × 0.866 = 85.0 N.', wrongExplanations: ['98.1 N applies to flat ground.', '49.1 N is mg sin 30° (downhill pull).', 'Normal force is only zero at 90°.'] },
        { type: 'conceptual', prompt: 'If you double the mass of a block on a ramp without changing μ_s, its critical slip angle:', options: ['Doubles', 'Halves', 'Stays identical', 'Increases by √2'], correctIndex: 2, explanation: 'Both mg sin θ and μ_s mg cos θ scale linearly with m, so mass cancels out: tan θ_c = μ_s.', wrongExplanations: ['Heavier blocks increase friction AND downhill pull proportionally.', 'Mass cancels out completely.', 'There is no square-root dependence on mass.'] },
        { type: 'prediction', prompt: 'A block slides smoothly down a 40° ramp with μ_k = 0.3. As θ increases toward 90°, normal force:', options: ['Increases toward mg', 'Decreases toward 0', 'Stays constant', 'Becomes negative'], correctIndex: 1, explanation: 'cos θ approaches 0 as θ approaches 90°.', wrongExplanations: ['cos θ decreases from 0° to 90°.', 'Normal reaction varies with cos θ.', 'Surfaces can only push outward (N ≥ 0).'] },
        { type: 'multiple_choice', prompt: 'Static friction on a block sitting stationary on a 15° ramp (before slipping) equals:', options: ['Always μ_s mg cos θ', 'mg sin θ', 'μ_k mg cos θ', 'mg cos θ'], correctIndex: 1, explanation: 'Static friction matches whatever force is needed to prevent motion (mg sin θ) up to the limit μ_s N.', wrongExplanations: ['μ_s N is only the maximum possible static friction.', 'Kinetic friction applies only when moving.', 'mg cos θ is the normal force.'] },
        { type: 'scenario', prompt: 'A roof slope has μ_s = 0.577 for wet snow. At what minimum pitch angle will snow begin sliding?', options: ['15°', '30°', '45°', '60°'], correctIndex: 1, explanation: 'tan(30°) = 1/√3 ≈ 0.577.', wrongExplanations: ['tan(15°) ≈ 0.268.', 'tan(45°) = 1.0.', 'tan(60°) ≈ 1.732.'] }
      ]
    },
    {
      id: 'phy-04', simId: 'phy-04-pendulum', code: 'PHY-04',
      title: 'Simple Pendulum',
      topicName: 'Oscillations & Period Dynamics',
      shortDescription: 'Swing a suspended bob under gravity, inspect phase-space loops, and compare small-angle vs nonlinear periods.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Interactive Pendulum Lab', is3D: true, motif: 'circle',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#efe6d4',
      keywords: ['pendulum', 'period', 'oscillation', 'gravity', 'phase space', 'harmonic', 'clock'],
      edu: {
        intro: 'A simple pendulum consists of a point mass suspended on a light inextensible rod swinging under gravity, serving for centuries as physics’ cleanest precision timekeeper.',
        objectives: [
          'Verify that small-angle period depends only on length L and gravity g, not bob mass.',
          'Observe energy exchange between gravitational potential U and kinetic energy K.',
          'Compare linear small-angle period against exact nonlinear integration at large angles.'
        ],
        concept: 'Restoring torque τ = -mgL sin θ drives angular acceleration α = -(g/L) sin θ. For small angles (θ < 15°), sin θ ≈ θ yields simple harmonic motion with period T = 2π√(L/g).',
        definitions: [
          { term: 'Period (T)', def: 'Seconds required to complete one full back-and-forth swing.' },
          { term: 'Isochronism', def: 'Property where small-angle swing period stays independent of amplitude.' },
          { term: 'Phase Portrait', def: 'Plot of angular velocity ω against angle θ forming closed energy loops.' }
        ],
        formula: 'd²θ/dt² = -(g/L) sin θ - b ω   |   T₀ = 2π √(L/g)',
        variables: [
          { symbol: 'L', name: 'Rod length', unit: 'm', meaning: 'Pivot to bob center distance' },
          { symbol: 'g', name: 'Gravity', unit: 'm/s²', meaning: 'Gravitational field (Earth 9.81, Moon 1.62)' },
          { symbol: 'θ₀', name: 'Release angle', unit: 'deg (°)', meaning: 'Initial angular displacement' }
        ],
        units: 'SI: m, s, rad, rad/s',
        workedExample: {
          problem: 'Find the length L of a seconds pendulum (half-swing = 1 s, so full period T = 2.00 s) on Earth (g = 9.81 m/s²).',
          steps: [
            'Square T = 2π√(L/g) → L = g T² / (4π²).',
            'Substitute T = 2.00 s: L = 9.81 × 4 / 39.478.',
            'L = 0.994 m (nearly 1 meter).'
          ],
          answer: 'L = 0.994 m'
        },
        realWorld: ['Grandfather clock escapements and seismic tilt sensors', 'Skyscraper tuned mass dampers (Taipei 101)', 'Foucault pendulums demonstrating Earth rotation'],
        mistakes: ['Expecting a heavier pendulum bob to swing faster — mass cancels out in gravity.', 'Using T = 2π√(L/g) without correction at large swings like 70°.'],
        levels: {
          beginner: 'Longer strings swing slower; heavier bobs do not change the timing.',
          intermediate: 'Inspect the first nonlinear correction T ≈ T₀(1 + θ₀²/16) as amplitude climbs.',
          advanced: 'Trace damped spiral convergence in (θ, ω) phase space under viscous drag.'
        },
        guidedExperiment: {
          goal: 'Verify length scaling (4× length → 2× period) and mass independence.',
          steps: [
            'Set L = 1.0 m, θ₀ = 12°, Mass = 1 kg and measure Period T (≈ 2.01 s).',
            'Change Mass to 5 kg; observe Period remains unchanged.',
            'Increase Length to 4.0 m and confirm Period doubles to ≈ 4.01 s.'
          ],
          observe: 'Period tracks √L and √(1/g) cleanly while ignoring bob mass.'
        },
        challenge: {
          title: 'Precision Seconds Clock',
          description: 'Tune pendulum length on Earth (g = 9.81 m/s²) so measured period equals T = 2.00 s (± 0.03 s).',
          checkHint: 'Solve L = g·T²/(4π²) ≈ 0.99 m.',
          targetSummary: 'Achieve T ≈ 2.00 s on Earth'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'If you replace a 1 kg brass pendulum bob with a 4 kg lead bob of identical length, the period:', options: ['Halves', 'Doubles', 'Remains unchanged', 'Quadruples'], correctIndex: 2, explanation: 'Gravitational pull and inertia both scale with mass m, canceling from the equation of motion.', wrongExplanations: ['Mass does not appear in T = 2π√(L/g).', 'Heavier bobs fall at the same acceleration.', 'Quadrupling applies to length, not mass.'] },
        { type: 'formula', prompt: 'To double the period of a simple pendulum on Earth, its length must be:', options: ['Doubled', 'Halved', 'Quadrupled', 'Multiplied by √2'], correctIndex: 2, explanation: 'Since T ∝ √L, multiplying L by 4 yields √4 = 2× period.', wrongExplanations: ['2L gives √2 ≈ 1.41× period.', 'Halving shortens the period.', '√2 L increases period by ~19%.'] },
        { type: 'prediction', prompt: 'Taking a 1-meter pendulum from Earth (9.81 m/s²) to the Moon (1.62 m/s²) causes its period to:', options: ['Decrease substantially', 'Increase by ~2.46×', 'Stay 2.0 s', 'Stop swinging'], correctIndex: 1, explanation: 'T_moon/T_earth = √(9.81/1.62) ≈ 2.46.', wrongExplanations: ['Weaker gravity yields slower restoring acceleration, longer period.', 'g is in the denominator of √(L/g).', 'Moon still has gravity!'] },
        { type: 'multiple_choice', prompt: 'Where is tension in the pendulum string greatest during a swing?', options: ['At the highest turning points', 'At the lowest bottom point', 'Halfway down', 'Constant everywhere'], correctIndex: 1, explanation: 'At the bottom, speed v is maximum so tension T = mg + mv²/L peaks.', wrongExplanations: ['At turning points v = 0 and T = mg cos θ < mg.', 'Speed is smaller halfway down.', 'Both cos θ and centripetal mv²/L vary continuously.'] },
        { type: 'scenario', prompt: 'A pendulum clock runs slightly slow in summer because its brass rod expanded in heat. How do you fix it?', options: ['Increase bob mass', 'Raise the bob slightly to shorten effective length', 'Lower the bob', 'Lubricate air drag'], correctIndex: 1, explanation: 'Shorter L lowers T = 2π√(L/g), speeding the clock back up.', wrongExplanations: ['Mass leaves T unchanged.', 'Lowering lengthens L, making it even slower.', 'Drag alters amplitude, not small-angle frequency.'] }
      ]
    },
    {
      id: 'phy-05', simId: 'phy-05-shm', code: 'PHY-05',
      title: 'Simple Harmonic Motion',
      topicName: 'Mass-Spring Oscillators & Resonance',
      shortDescription: 'Couple spring stiffness, mass, and damping to analyze sinusoidal motion, phase lag, and energy conservation.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Mass-Spring Oscillator Lab', is3D: false, motif: 'wave',
      cover: '#c9b8ee', spine: '#a995d8', endpaper: '#141414',
      keywords: ['hooke law', 'spring', 'shm', 'frequency', 'damping', 'amplitude', 'resonance'],
      edu: {
        intro: 'Simple Harmonic Motion arises whenever a restoring force is directly proportional to displacement from equilibrium, generating pure sinusoidal oscillations.',
        objectives: [
          'Relate spring constant k and mass m to angular frequency ω = √(k/m).',
          'Track total mechanical energy E = ½kA² oscillating between kinetic and elastic potential forms.',
          'Observe underdamped, critically damped, and overdamped regimes.'
        ],
        concept: 'Hooke’s law F = -kx produces a = -(k/m)x. Solutions take the form x(t) = A cos(ωt + φ), with maximum velocity v_max = ωA at equilibrium and maximum acceleration a_max = ω²A at the extremes.',
        definitions: [
          { term: 'Spring Constant (k)', def: 'Stiffness measuring restoring Newtons per meter of stretch.' },
          { term: 'Angular Frequency (ω)', def: '2πf = √(k/m) in radians per second.' },
          { term: 'Critical Damping', def: 'Minimal damping coefficient c = 2√(km) returning system to rest fastest without overshoot.' }
        ],
        formula: 'm x″ + c x′ + k x = 0   |   ω₀ = √(k/m)   |   E = ½kx² + ½mv²',
        variables: [
          { symbol: 'k', name: 'Spring stiffness', unit: 'N/m', meaning: 'Restoring force per unit stretch' },
          { symbol: 'm', name: 'Oscillating mass', unit: 'kg', meaning: 'Inertial load on spring' },
          { symbol: 'c', name: 'Damping coefficient', unit: 'N·s/m', meaning: 'Viscous energy dissipation' },
          { symbol: 'A', name: 'Initial displacement', unit: 'm', meaning: 'Starting amplitude' }
        ],
        units: 'SI: N/m, kg, Hz, J',
        workedExample: {
          problem: 'A 2 kg block on a 50 N/m spring is pulled 0.30 m and released (no damping). Find ω₀, frequency f, and max speed.',
          steps: [
            'ω₀ = √(50 / 2) = √25 = 5.0 rad/s.',
            'f = ω₀ / (2π) = 5.0 / 6.283 = 0.796 Hz (Period T = 1.257 s).',
            'v_max = ω₀ A = 5.0 × 0.30 = 1.50 m/s.'
          ],
          answer: 'ω₀ = 5.0 rad/s, f = 0.796 Hz, v_max = 1.50 m/s'
        },
        realWorld: ['Automotive coil-spring and shock absorber suspension', 'MEMS smartphone gyroscopes and quartz crystal oscillators', 'Atomic bond vibration modeling (quantum harmonic oscillator)'],
        mistakes: ['Thinking frequency changes when you pull the spring farther — amplitude does not change ω₀ in linear SHM.', 'Forgetting velocity peaks at x = 0 while acceleration is zero there.'],
        levels: {
          beginner: 'Stiffer springs bounce faster; heavier masses bounce slower; damping drains energy smoothly.',
          intermediate: 'Compare damping ratio ζ = c / (2√(km)) across underdamped (ζ<1), critical (ζ=1), and overdamped (ζ>1).',
          advanced: 'Inspect phase lag between x(t), v(t), and a(t) in real-time quadrature plots.'
        },
        guidedExperiment: {
          goal: 'Compare underdamped vs critically damped suspension recovery.',
          steps: [
            'Set k = 40 N/m, m = 1 kg, A = 0.8 m, c = 0.4 and observe sustained rings.',
            'Calculate critical damping c_crit = 2√(40×1) ≈ 12.65 N·s/m.',
            'Set c = 12.65 and reset to see fastest settling with zero bounce.'
          ],
          observe: 'At critical damping, the mass settles to equilibrium faster than overdamping without crossing zero.'
        },
        challenge: {
          title: 'Tune Suspension to 1.0 Hz',
          description: 'With mass m = 2.5 kg, set spring stiffness k so natural frequency f = 1.00 Hz (± 0.04 Hz).',
          checkHint: 'k = m (2πf)² = 2.5 × 39.48 ≈ 98.7 N/m.',
          targetSummary: 'Reach f ≈ 1.00 Hz at m = 2.5 kg'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'In ideal SHM, doubling the amplitude A changes total mechanical energy E by:', options: ['2×', '4×', '√2×', 'No change'], correctIndex: 1, explanation: 'E = ½kA², so doubling A quadruples stored elastic energy.', wrongExplanations: ['Energy scales quadratically with amplitude.', '√2 does not apply to ½kA².', 'Larger stretch clearly requires more work.'] },
        { type: 'conceptual', prompt: 'At x = 0 (equilibrium) during undamped SHM, which quantities are at maximum magnitude?', options: ['Acceleration and Potential Energy', 'Velocity and Kinetic Energy', 'Restoring Force and Displacement', 'None of them'], correctIndex: 1, explanation: 'All stored potential energy has converted to kinetic energy at x = 0, maximizing speed while F = -kx = 0.', wrongExplanations: ['At x = 0, F = 0 and U = 0.', 'Displacement is zero at equilibrium.', 'Kinetic energy peaks at the center.'] },
        { type: 'prediction', prompt: 'If spring constant k increases 4× and mass m stays fixed, frequency f becomes:', options: ['4×', '2×', '0.5×', '16×'], correctIndex: 1, explanation: 'f = (1/2π)√(k/m), so √4 = 2×.', wrongExplanations: ['Frequency scales with √k, not k.', 'Stiffer springs oscillate faster, not slower.', '16× is k²!'] },
        { type: 'multiple_choice', prompt: 'Which damping condition returns a displaced car suspension to equilibrium in minimum time without oscillating?', options: ['Zero damping', 'Underdamped (ζ < 1)', 'Critically damped (ζ = 1)', 'Overdamped (ζ >> 1)'], correctIndex: 2, explanation: 'Critical damping sits right at the boundary of oscillation, eliminating overshoot in minimum time.', wrongExplanations: ['Zero damping bounces forever.', 'Underdamped overshoots and rings.', 'Overdamped returns sluggishly.'] },
        { type: 'scenario', prompt: 'Two identical springs each of stiffness k are placed side-by-side (parallel) holding mass m. Effective stiffness becomes:', options: ['k/2', 'k', '2k', '4k'], correctIndex: 2, explanation: 'Both springs stretch together by x, exerting F = -kx - kx = -2kx.', wrongExplanations: ['k/2 is series connection.', 'Two springs resist twice as strongly.', 'Forces add linearly, not quadratically.'] }
      ]
    },
    {
      id: 'phy-06', simId: 'phy-06-collisions', code: 'PHY-06',
      title: 'Elastic and Inelastic Collisions',
      topicName: 'Momentum & Impulse Conservation',
      shortDescription: 'Collide spheres with tunable restitution e from perfectly elastic rebounds to completely inelastic sticking impacts.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: '1D/2D Collision Momentum Lab', is3D: false, motif: 'bars',
      cover: '#f0491f', spine: '#c23612', endpaper: '#141414',
      keywords: ['momentum', 'elastic', 'inelastic', 'restitution', 'kinetic energy', 'impulse'],
      edu: {
        intro: 'Collisions conserve total system linear momentum whenever external net forces are zero, regardless of whether kinetic energy transforms into heat or deformation.',
        objectives: [
          'Distinguish conservation of momentum (always valid for isolated systems) from conservation of kinetic energy (e = 1 only).',
          'Predict post-collision velocities across mass ratios and restitution coefficients e ∈ [0, 1].',
          'Measure impulse Δp = m(v_f − v_i) experienced by each body.'
        ],
        concept: 'Total momentum P = m₁v₁ + m₂v₂ stays constant across impact. Coefficient of restitution e = -(v₂′ − v₁′)/(v₂ − v₁) characterizes elasticity: e = 1 preserves 100% kinetic energy; e = 0 locks bodies together at maximum allowed energy loss.',
        definitions: [
          { term: 'Linear Momentum (p)', def: 'Product m v of mass and velocity (kg·m/s).' },
          { term: 'Coefficient of Restitution (e)', def: 'Ratio of relative separation speed to relative approach speed.' },
          { term: 'Perfectly Inelastic (e = 0)', def: 'Impact where bodies coalesce and move with a common final velocity.' }
        ],
        formula: 'v₁′ = [m₁v₁ + m₂v₂ + m₂e(v₂−v₁)] / (m₁+m₂)   |   ΔK = K_after − K_before ≤ 0',
        variables: [
          { symbol: 'm₁, m₂', name: 'Masses', unit: 'kg', meaning: 'Mass of colliding carts' },
          { symbol: 'v₁, v₂', name: 'Initial velocities', unit: 'm/s', meaning: 'Signed velocities before impact' },
          { symbol: 'e', name: 'Restitution', unit: '0 to 1', meaning: '1 = elastic, 0 = perfectly inelastic' }
        ],
        units: 'SI: kg·m/s, J, m/s',
        workedExample: {
          problem: 'A 2 kg cart at +6 m/s hits a stationary 4 kg cart with e = 0 (sticking). Find final velocity and kinetic energy lost.',
          steps: [
            'Momentum before: P = 2(6) + 4(0) = 12 kg·m/s.',
            'Common final speed: v_f = 12 / (2 + 4) = 2.0 m/s.',
            'K_before = ½(2)(36) = 36 J; K_after = ½(6)(4) = 12 J.',
            'Energy dissipated = 36 - 12 = 24 J (66.7% converted to heat/sound).'
          ],
          answer: 'v_f = 2.0 m/s, ΔK = −24 J'
        },
        realWorld: ['Automotive crumple zones extending impact duration to reduce peak force', 'Billiard ball break dynamics and Newton’s cradle', 'Particle accelerator scattering kinematics'],
        mistakes: ['Assuming kinetic energy is conserved in inelastic collisions.', 'Forgetting velocity signs when two objects move toward each other.'],
        levels: {
          beginner: 'Momentum before impact always equals momentum after impact; bouncy collisions save kinetic energy while sticky ones lose it.',
          intermediate: 'Explore equal-mass velocity exchange at e = 1 and wall-like heavy target rebound.',
          advanced: 'Derive center-of-mass frame speed V_cm and exact kinetic loss ΔK = −½ μ (1 − e²) v_rel².'
        },
        guidedExperiment: {
          goal: 'Compare equal-mass velocity swap vs perfectly inelastic coalescence.',
          steps: [
            'Set m₁ = 3 kg, v₁ = +4 m/s, m₂ = 3 kg, v₂ = 0 m/s, e = 1.0 and collide.',
            'Reset and switch e = 0.0; verify both carts move together at +2.0 m/s with 50% KE lost.',
            'Set m₂ = 20 kg, e = 1.0 and see the lighter cart bounce backward.'
          ],
          observe: 'Total momentum stays constant at 12.0 kg·m/s in every run, while kinetic energy drops only when e < 1.'
        },
        challenge: {
          title: 'Total Kinetic Stopper',
          description: 'Bring Ball 1 completely to rest (|v₁′| < 0.05 m/s) after hitting a stationary Ball 2 (v₂ = 0, e = 1).',
          checkHint: 'Set equal masses m₁ = m₂ with e = 1.0.',
          targetSummary: 'Achieve v₁′ ≈ 0 m/s after elastic collision'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'In an isolated two-car collision where bumpers lock together (e = 0), which quantity is conserved?', options: ['Kinetic energy only', 'Total linear momentum only', 'Both momentum and kinetic energy', 'Neither'], correctIndex: 1, explanation: 'Internal collision forces cancel by Newton’s 3rd law so total momentum is always conserved, while deformation dissipates kinetic energy.', wrongExplanations: ['Kinetic energy decreases into heat and bending.', 'Inelastic impacts lose kinetic energy.', 'Momentum cannot disappear without external impulse.'] },
        { type: 'formula', prompt: 'A 1 kg ball at +4 m/s elastically (e=1) hits an identical 1 kg stationary ball head-on. Final speeds are:', options: ['Both +2 m/s', 'v₁′ = 0, v₂′ = +4 m/s', 'v₁′ = −2, v₂′ = +6', 'v₁′ = −4, v₂′ = 0'], correctIndex: 1, explanation: 'Identical masses in an elastic head-on collision exchange velocities cleanly.', wrongExplanations: ['+2 m/s each would mean sticking (e=0).', 'Conservation fails for −2 and +6.', 'Rebounding at −4 would violate momentum conservation.'] },
        { type: 'prediction', prompt: 'A ping-pong ball hits a stationary bowling ball elastically (e = 1). Approximately what happens?', options: ['Both move together slowly', 'Ping-pong bounces back at nearly its incoming speed; bowling ball barely moves', 'Ping-pong stops dead', 'Bowling ball shoots off faster than ping-pong'], correctIndex: 1, explanation: 'When m₁ << m₂, v₁′ ≈ −v₁ and v₂′ ≈ 2(m₁/m₂)v₁.', wrongExplanations: ['e = 1 forbids sticking.', 'Stopping dead happens only for equal masses.', 'Heavy object accelerates minimally.'] },
        { type: 'multiple_choice', prompt: 'A ball dropped onto steel rebounds to 64% of its drop height. What is its restitution coefficient e?', options: ['0.64', '0.80', '0.32', '0.41'], correctIndex: 1, explanation: 'Speed scales as √h, so e = v_up/v_down = √(0.64) = 0.80.', wrongExplanations: ['0.64 is the height/energy ratio (e²).', '0.32 halves the ratio.', '0.41 is 0.64².'] },
        { type: 'scenario', prompt: 'Why do car airbags decrease injury severity during a crash?', options: ['They reduce total Δp required to stop', 'They increase impact duration Δt, lowering average force F = Δp/Δt', 'They conserve kinetic energy', 'They double car momentum'], correctIndex: 1, explanation: 'Stopping from speed v to 0 fixes Δp; stretching collision time Δt drastically lowers peak force.', wrongExplanations: ['Total impulse Δp = −mv is unchanged.', 'Bouncing elastically would double impulse and worsen injury.', 'Momentum stays m v before crash.'] }
      ]
    },
    {
      id: 'phy-07', simId: 'phy-07-circular', code: 'PHY-07',
      title: 'Circular Motion',
      topicName: 'Centripetal Acceleration & Banked Curves',
      shortDescription: 'Visualize inward centripetal force, tangential velocity vectors, and critical skidding speeds on curves.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D Circular Vector Lab', is3D: true, motif: 'orbit',
      cover: '#b9b7b2', spine: '#8f8d88', endpaper: '#1d4fd6',
      keywords: ['centripetal', 'radial acceleration', 'angular speed', 'tangential velocity', 'banked turn'],
      edu: {
        intro: 'Even at constant speed, turning along a circle continually rotates the velocity vector toward the center, requiring a steady inward centripetal force.',
        objectives: [
          'Observe that tangential velocity and centripetal acceleration stay perpendicular (90°).',
          'Calculate centripetal force Fc = m v² / r = m ω² r.',
          'Determine maximum safe cornering speed before exceeding static friction.'
        ],
        concept: 'Velocity always points tangent to the circle, while acceleration a_c = v²/r points strictly radially inward. If the tether breaks or road friction runs out, the body flies straight along the tangent line — never radially outward.',
        definitions: [
          { term: 'Centripetal Acceleration (a_c)', def: 'Inward acceleration v²/r responsible solely for changing velocity direction.' },
          { term: 'Angular Velocity (ω)', def: 'Rate of angle sweep v/r in rad/s.' },
          { term: 'Skid Limit', def: 'Speed v_max = √(μ g r) where required Fc exceeds available static friction.' }
        ],
        formula: 'v = ω r   |   a_c = v² / r = ω² r   |   F_c = m v² / r',
        variables: [
          { symbol: 'r', name: 'Radius', unit: 'm', meaning: 'Distance from rotation center' },
          { symbol: 'v', name: 'Orbital speed', unit: 'm/s', meaning: 'Tangential speed' },
          { symbol: 'm', name: 'Mass', unit: 'kg', meaning: 'Object mass' },
          { symbol: 'μ', name: 'Track friction', unit: 'unitless', meaning: 'Max lateral grip' }
        ],
        units: 'SI: m, m/s, rad/s, N',
        workedExample: {
          problem: 'A 1200 kg car rounds a flat curve of radius r = 50 m at v = 20 m/s. Find required centripetal force and minimum μ.',
          steps: [
            'a_c = v² / r = 400 / 50 = 8.0 m/s².',
            'F_c = m a_c = 1200 × 8.0 = 9600 N.',
            'Minimum friction: μ ≥ a_c / g = 8.0 / 9.81 = 0.816.'
          ],
          answer: 'F_c = 9600 N, μ_min = 0.816'
        },
        realWorld: ['Banked highway exit ramps and Velodrome cycling tracks', 'Centrifuges separating blood plasma by density', 'Rotating space station artificial gravity'],
        mistakes: ['Thinking an outward "centrifugal force" pushes objects out — inertia simply wants straight tangent travel.', 'Forgetting Fc quadruples when speed doubles.'],
        levels: {
          beginner: 'Turning sharp or going fast demands much stronger inward pull; release the tether and it shoots straight off.',
          intermediate: 'Compare flat friction turns against banked angle θ = arctan(v²/(rg)).',
          advanced: 'Analyze non-uniform circular motion combining radial a_c and tangential α·r.'
        },
        guidedExperiment: {
          goal: 'Observe tangential release and push past the friction skid limit.',
          steps: [
            'Set r = 4 m, v = 6 m/s, μ = 0.8 and observe steady circular orbit and perpendicular vectors.',
            'Click "Release Tether" to verify straight tangential motion rather than radial fly-out.',
            'Increase speed v until F_c exceeds μmg to witness skidding.'
          ],
          observe: 'Upon release, velocity stays frozen at the instantaneous tangent angle.'
        },
        challenge: {
          title: 'Safe High-Speed Corner',
          description: 'Produce a centripetal acceleration of exactly 1g (9.81 ± 0.4 m/s²) at radius r = 10 m.',
          checkHint: 'v = √(9.81 × 10) ≈ 9.9 m/s.',
          targetSummary: 'Reach a_c ≈ 9.81 m/s² at r = 10 m'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'A ball whirled horizontally on a string snaps at the top of its circle (moving leftward). Which way does it travel immediately after?', options: ['Straight upward away from center', 'Straight leftward along the tangent', 'Straight inward', 'In a tighter circle'], correctIndex: 1, explanation: 'Without inward force, Newton’s 1st law carries it straight along its instantaneous tangential velocity.', wrongExplanations: ['No real outward force exists.', 'Nothing pulls it inward once snapped.', 'Curved travel needs centripetal force.'] },
        { type: 'formula', prompt: 'If you double speed v while halving radius r, required centripetal force Fc changes by:', options: ['2×', '4×', '8×', 'Unchanged'], correctIndex: 2, explanation: 'Fc = m(2v)² / (r/2) = 8 mv²/r.', wrongExplanations: ['Both numerator (×4) and denominator (÷0.5) boost Fc.', 'Halving r doubles Fc again.', 'Speed and radius both strongly govern Fc.'] },
        { type: 'conceptual', prompt: 'In uniform circular motion, how much work does centripetal force do on the orbiting mass?', options: ['Positive work every turn', 'Negative work', 'Zero work', 'Depends on radius'], correctIndex: 2, explanation: 'Force points radially inward while displacement points tangentially (90° apart), so W = F·d cos 90° = 0.', wrongExplanations: ['Speed and kinetic energy stay constant.', 'No energy is removed.', 'Orthogonality holds at every radius.'] },
        { type: 'multiple_choice', prompt: 'Maximum safe cornering speed on a flat road of radius r with tire friction μ is:', options: ['μ g r', '√(μ g r)', '√(g r / μ)', 'μ / (g r)'], correctIndex: 1, explanation: 'mv²/r = μmg → v = √(μgr).', wrongExplanations: ['Units of μgr are m²/s², not m/s.', 'More friction must raise, not lower, max speed.', 'Units mismatch.'] },
        { type: 'scenario', prompt: 'A centrifuge spins at radius 0.15 m and ω = 200 rad/s. How many g’s of acceleration do samples experience?', options: ['61 g', '612 g', '306 g', '3.0 g'], correctIndex: 1, explanation: 'a_c = ω² r = 40000 × 0.15 = 6000 m/s²; 6000/9.81 ≈ 612 g.', wrongExplanations: ['Check squaring ω: 200² = 40,000.', 'Do not halve r.', '200 rad/s is ~1910 rpm, producing hundreds of g’s.'] }
      ]
    },
    {
      id: 'phy-08', simId: 'phy-08-torque', code: 'PHY-08',
      title: 'Rotational Dynamics and Torque',
      topicName: 'Moment of Inertia & Angular Acceleration',
      shortDescription: 'Apply off-center torques to solid disks, rings, and rods to compare rotational inertia and angular momentum.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: '3D/2D Rotational Inertia Lab', is3D: true, motif: 'circle',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['torque', 'moment of inertia', 'angular acceleration', 'angular momentum', 'lever arm'],
      edu: {
        intro: 'Rotational dynamics generalizes Newton’s laws to spinning bodies: torque replaces force, moment of inertia replaces mass, and mass distribution governs how hard an object resists spinning up.',
        objectives: [
          'Compute torque τ = r F sin φ and understand lever-arm effectiveness.',
          'Compare moment of inertia I across solid disk (½MR²), thin hoop (MR²), and solid sphere (⅖MR²).',
          'Observe conservation of angular momentum L = Iω when radius contracts.'
        ],
        concept: 'Two objects with identical mass accelerate differently if one packs mass far from the spin axis. Angular acceleration α = τ_net / I increases when force hits perpendicularly at large radius or when mass moves inward.',
        definitions: [
          { term: 'Torque (τ)', def: 'Rotational twist τ = r × F = r F sin φ in N·m.' },
          { term: 'Moment of Inertia (I)', def: 'Rotational inertia Σ m_i r_i² in kg·m².' },
          { term: 'Angular Momentum (L)', def: 'Conserved spin quantity L = Iω when external torque is zero.' }
        ],
        formula: 'τ = r F sin φ   |   τ_net = I α   |   K_rot = ½ I ω²   |   L = I ω',
        variables: [
          { symbol: 'F', name: 'Applied Force', unit: 'N', meaning: 'Tangential push magnitude' },
          { symbol: 'r', name: 'Lever Arm', unit: 'm', meaning: 'Distance from axis to point of application' },
          { symbol: 'φ', name: 'Force Angle', unit: 'deg (°)', meaning: 'Angle between r and F' },
          { symbol: 'I', name: 'Shape Factor', unit: 'kg·m²', meaning: 'Hoop MR², Disk ½MR², Sphere ⅖MR²' }
        ],
        units: 'SI: N·m, kg·m², rad/s², kg·m²/s',
        workedExample: {
          problem: 'A 40 N tangential force pushes the rim of a 5 kg solid disk (R = 0.6 m). Find torque τ and angular acceleration α.',
          steps: [
            'Moment of inertia for disk: I = ½ M R² = 0.5 × 5 × 0.36 = 0.90 kg·m².',
            'Torque: τ = r F sin 90° = 0.6 × 40 = 24 N·m.',
            'α = τ / I = 24 / 0.90 = 26.67 rad/s².'
          ],
          answer: 'τ = 24 N·m, α = 26.67 rad/s²'
        },
        realWorld: ['Flywheel hybrid energy recovery and wind turbine blades', 'Figure skater spin speed-up by pulling arms inward', 'Wrench leverage and automotive torque ratings'],
        mistakes: ['Using force alone without multiplying by perpendicular lever arm r sin φ.', 'Assuming equal-mass hoops and disks roll down a hill at the same speed (disks always win!).'],
        levels: {
          beginner: 'Pushing near the rim at 90° twists much harder than pushing near the hub; rings are harder to spin than solid disks.',
          intermediate: 'Test how pulling mass inward shrinks I and boosts ω proportionally so L = Iω stays constant.',
          advanced: 'Compare rolling race acceleration a = g sin θ / (1 + I/(MR²)) across geometries.'
        },
        guidedExperiment: {
          goal: 'Compare acceleration of Hoop vs Solid Disk vs Sphere under equal torque.',
          steps: [
            'Set Mass = 4 kg, R = 0.8 m, Force = 15 N at φ = 90° with Shape = Thin Hoop.',
            'Record α after 3 seconds, then switch Shape to Solid Disk and Solid Sphere.',
            'Also verify φ = 0° (pushing straight toward the axle) yields zero rotation.'
          ],
          observe: 'Sphere accelerates fastest (I = 0.4MR²), Disk next (0.5MR²), and Hoop slowest (1.0MR²).'
        },
        challenge: {
          title: 'Calibrate Angular Momentum',
          description: 'Spin a Solid Disk (M=4 kg, R=1.0 m) up to angular momentum L ≥ 40 kg·m²/s.',
          checkHint: 'With I = 2.0 kg·m², you need ω ≥ 20 rad/s.',
          targetSummary: 'Spin disk up to L ≥ 40 kg·m²/s'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'A solid sphere, solid disk, and thin hoop of equal mass and radius roll from rest down the same incline. Who arrives at the bottom first?', options: ['Thin hoop', 'Solid disk', 'Solid sphere', 'All tie'], correctIndex: 2, explanation: 'Smaller shape factor c = I/(MR²) leaves more energy for linear speed: sphere (2/5) < disk (1/2) < hoop (1).', wrongExplanations: ['Hoop puts half its energy into spin, arriving last.', 'Disk beats hoop but loses to sphere.', 'Mass cancels, geometry does not.'] },
        { type: 'formula', prompt: 'An ice skater pulls her arms inward, cutting her moment of inertia to 1/3 of its initial value. Her spin rate ω becomes:', options: ['1/3×', 'Same', '3×', '9×'], correctIndex: 2, explanation: 'With zero external torque, L = I₁ω₁ = I₂ω₂ → ω₂ = 3ω₁.', wrongExplanations: ['Spin increases when inertia shrinks.', 'ω must rise to conserve L.', 'L is linear in ω; kinetic energy triples too, not 9×.'] },
        { type: 'multiple_choice', prompt: 'To maximize torque when loosening a stuck bolt with a wrench, you should pull:', options: ['Close to the bolt at 45°', 'At the far end of the handle at 90°', 'Parallel along the handle', 'At 30° from the handle'], correctIndex: 1, explanation: 'sin(90°) = 1 and maximum lever arm r maximize τ = r F sin φ.', wrongExplanations: ['Short r and <90° reduce torque.', 'Parallel pull gives sin 0° = 0 torque.', 'sin 30° wastes half the force.'] },
        { type: 'conceptual', prompt: 'Which quantity has units of N·m and also changes rotational kinetic energy when integrated over angle dθ?', options: ['Impulse', 'Torque', 'Momentum', 'Power'], correctIndex: 1, explanation: 'Rotational work W = ∫ τ dθ = Δ(½ I ω²).', wrongExplanations: ['Impulse is N·s.', 'Momentum is kg·m/s.', 'Power is J/s (Watts).'] },
        { type: 'scenario', prompt: 'Two forces of 10 N push on opposite rims of a 0.5 m radius wheel in the same clockwise sense. Net torque is:', options: ['0 N·m', '5 N·m', '10 N·m', '20 N·m'], correctIndex: 2, explanation: 'Both create clockwise torque: 0.5×10 + 0.5×10 = 10 N·m.', wrongExplanations: ['Forces cancel linearly (couple), torques add!', '5 N·m counts only one side.', 'Diameter is 1.0 m, radius is 0.5 m.'] }
      ]
    },
    {
      id: 'phy-09', simId: 'phy-09-gravitation', code: 'PHY-09',
      title: 'Gravitation and Orbital Mechanics',
      topicName: 'Kepler Orbits & Escape Velocity',
      shortDescription: 'Simulate Newton’s inverse-square gravity in 3D/2D to launch circular, elliptical, and escape trajectories.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 25, modulesCount: 7, learningLevel: 4.9,
      simulationType: '3D Orbital Gravity Lab', is3D: true, motif: 'orbit',
      cover: '#121212', spine: '#000000', endpaper: '#f5e72d',
      keywords: ['kepler', 'gravity', 'orbit', 'ellipse', 'escape velocity', 'periapsis', 'satellite'],
      edu: {
        intro: 'Universal gravitation binds planets, moons, and spacecraft along conic-section trajectories governed by inverse-square attraction and orbital angular momentum.',
        objectives: [
          'Distinguish circular velocity v_c = √(GM/r) from escape velocity v_esc = √(2GM/r).',
          'Verify Kepler’s Second Law (equal areas swept in equal times: faster at periapsis) and Third Law (T² ∝ a³).',
          'Predict how tangential delta-v burns reshape circular orbits into ellipses.'
        ],
        concept: 'Every bound orbit keeps total mechanical energy E = ½mv² − GMm/r < 0. Raising tangential speed at periapsis lifts apoapsis on the opposite side; reaching E ≥ 0 opens a parabolic or hyperbolic escape path.',
        definitions: [
          { term: 'Circular Velocity (v_c)', def: 'Exact tangential speed √(GM/r) balancing gravity into a circle.' },
          { term: 'Escape Velocity (v_esc)', def: 'Minimum speed √2 · v_c needed to reach infinite distance with zero leftover speed.' },
          { term: 'Eccentricity (e)', def: 'Shape parameter: e=0 circle, 0<e<1 ellipse, e≥1 unbound escape.' }
        ],
        formula: 'F = G M m / r²   |   v_c = √(GM/r)   |   v_esc = √(2GM/r)   |   T² = (4π²/GM) a³',
        variables: [
          { symbol: 'M', name: 'Central Mass', unit: 'Earth/Solar scale', meaning: 'Gravitational attractors mass' },
          { symbol: 'r₀', name: 'Initial altitude', unit: 'AU / R', meaning: 'Starting orbital radius' },
          { symbol: 'v₀', name: 'Tangential speed', unit: '× v_c', meaning: 'Launch speed fraction of circular speed' }
        ],
        units: 'Normalized orbital units & SI (m, s, kg)',
        workedExample: {
          problem: 'At an orbital radius where circular speed is 7.8 km/s (LEO), compute exact escape velocity from that altitude.',
          steps: [
            'Use v_esc = √2 × v_c.',
            'v_esc = 1.4142 × 7.8 = 11.03 km/s.'
          ],
          answer: 'v_esc = 11.03 km/s'
        },
        realWorld: ['GPS satellite constellations and geostationary orbit placement', 'Hohmann transfer orbits to Mars', 'Exoplanet detection via Kepler orbital periods'],
        mistakes: ['Thinking astronauts float in orbit because gravity is zero — Earth gravity at ISS height is still ~89% of surface g! They are in continuous free-fall around Earth.', 'Applying a prograde burn hoping to move directly inward (speeding up actually raises the far-side altitude).'],
        levels: {
          beginner: 'Orbits are continuous falling that keeps missing the planet sideways.',
          intermediate: 'Tune v₀ between 0.7 v_c and 1.45 v_c to watch ellipses stretch and break free at √2 v_c.',
          advanced: 'Inspect specific orbital energy ε = v²/2 − μ/r and Laplace-Runge-Lenz eccentricity.'
        },
        guidedExperiment: {
          goal: 'Sweep tangential speed from sub-orbital crash to hyperbolic escape.',
          steps: [
            'Run at v/v_c = 1.00 to verify circular orbit with constant orbital speed.',
            'Change v/v_c = 1.22 and watch speed surge at closest approach (periapsis) and slow at apoapsis.',
            'Test v/v_c = 1.42 (> √2) to observe unbound escape.'
          ],
          observe: 'Specific energy E flips from negative (closed loop) to positive (open curve) right at √2 ≈ 1.414.'
        },
        challenge: {
          title: 'Elliptical Transfer Orbit',
          description: 'Launch a stable bound elliptical orbit with eccentricity e between 0.35 and 0.65 (without crashing or escaping).',
          checkHint: 'Try tangential speed around 1.15–1.28 × v_c.',
          targetSummary: 'Maintain bound ellipse with 0.35 ≤ e ≤ 0.65'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'If a planet orbits a star at 4 AU (Earth = 1 AU, T = 1 year), its orbital period by Kepler’s 3rd Law is:', options: ['2 years', '4 years', '8 years', '16 years'], correctIndex: 2, explanation: 'T = a^(3/2) = 4^(3/2) = 8 years.', wrongExplanations: ['√4 = 2.', 'Period scales faster than linear distance.', '4² = 16 forgets the cube root / square relation.'] },
        { type: 'conceptual', prompt: 'Where in an elliptical orbit does a comet possess its greatest kinetic energy?', options: ['At apoapsis (farthest point)', 'At periapsis (closest point)', 'Midway between focus and vertex', 'Kinetic energy is constant'], correctIndex: 1, explanation: 'As r drops, potential energy −GMm/r becomes more negative, boosting kinetic energy to peak at periapsis.', wrongExplanations: ['At apoapsis speed is slowest.', 'Speed changes smoothly all around an ellipse.', 'Only circular orbits keep kinetic energy constant.'] },
        { type: 'prediction', prompt: 'At circular velocity v_c, what multiplicative boost is required to escape the gravitational well completely?', options: ['1.2×', '√2 ≈ 1.414×', '2.0×', 'π×'], correctIndex: 1, explanation: 'v_esc = √(2GM/r) = √2 · v_c.', wrongExplanations: ['1.2× produces a closed ellipse.', '2.0× gives extra hyperbolic excess speed.', 'π has no role here.'] },
        { type: 'multiple_choice', prompt: 'If Earth’s orbital radius doubled while keeping Sun mass fixed, gravitational pull on Earth would become:', options: ['1/2', '1/4', '1/8', '2×'], correctIndex: 1, explanation: 'Inverse-square law: (1/2)² = 1/4.', wrongExplanations: ['Gravity scales with 1/r², not 1/r.', '1/8 is inverse-cube.', 'Farther distance weakens gravity.'] },
        { type: 'scenario', prompt: 'Why are astronauts aboard the International Space Station weightless?', options: ['There is zero gravity 400 km up', 'Earth’s gravity pulls them and the station into identical continuous free-fall', 'Solar wind balances Earth’s pull', 'Magnetic shielding'], correctIndex: 1, explanation: 'Orbital free-fall means normal contact force between astronaut and floor drops to zero.', wrongExplanations: ['Gravity at 400 km is ~8.7 m/s².', 'Solar wind force is minuscule.', 'Gravity is not magnetic.'] }
      ]
    },
    {
      id: 'phy-10', simId: 'phy-10-buoyancy', code: 'PHY-10',
      title: "Buoyancy and Archimedes' Principle",
      topicName: 'Hydrostatics & Flotation',
      shortDescription: 'Submerge objects of tunable density into fluids to measure displaced volume, buoyant lift, and float fraction.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 16, modulesCount: 5, learningLevel: 4.7,
      simulationType: 'Hydrostatic Tank Lab', is3D: false, motif: 'flask',
      cover: '#efe6d4', spine: '#1f4fd6', endpaper: '#1d4fd6',
      keywords: ['archimedes', 'buoyancy', 'density', 'displacement', 'float', 'fluid'],
      edu: {
        intro: 'Any object immersed in a fluid experiences an upward buoyant force equal to the weight of the fluid it displaces.',
        objectives: [
          'Predict sinking, neutral buoyancy, or floating by comparing object vs fluid density.',
          'Compute submerged volume fraction V_sub/V = ρ_obj / ρ_fluid for floating bodies.',
          'Observe how displaced fluid level rises in proportion to submerged volume.'
        ],
        concept: 'Hydrostatic pressure grows linearly with depth (P = P₀ + ρgh), exerting greater upward pressure on the bottom of an object than downward pressure on its top. That net upward lift equals F_b = ρ_f V_sub g.',
        definitions: [
          { term: 'Buoyant Force (F_b)', def: 'Upward net fluid pressure force equal to weight of displaced fluid.' },
          { term: 'Specific Gravity', def: 'Ratio ρ_obj / ρ_water.' },
          { term: 'Submerged Fraction', def: 'Percentage of floating body beneath the surface.' }
        ],
        formula: 'F_b = ρ_f V_sub g   |   W_apparent = W − F_b   |   V_sub / V = ρ_obj / ρ_f (floating)',
        variables: [
          { symbol: 'ρ_obj', name: 'Block Density', unit: 'kg/m³', meaning: 'Material mass per unit volume' },
          { symbol: 'ρ_f', name: 'Fluid Density', unit: 'kg/m³', meaning: 'Water = 1000, Oil = 800, Mercury = 13600' },
          { symbol: 'V', name: 'Object Volume', unit: 'L (0.001 m³)', meaning: 'Total geometric volume' }
        ],
        units: 'SI: kg/m³, N, m³ (1 m³ = 1000 L)',
        workedExample: {
          problem: 'An iceberg (ρ = 917 kg/m³) floats in seawater (ρ_f = 1025 kg/m³). What fraction sits underwater?',
          steps: [
            'Apply floating balance: V_sub / V = ρ_ice / ρ_sea.',
            '917 / 1025 = 0.895 → 89.5% submerged (only 10.5% visible above water).'
          ],
          answer: '89.5% submerged'
        },
        realWorld: ['Naval ship hull stability and Plimsoll waterline marks', 'Submarine ballast tank buoyancy control', 'Hot air balloons and hydrometers'],
        mistakes: ['Thinking heavier objects always sink — a 50,000-ton steel ship floats because its hollow hull averages far below 1000 kg/m³.', 'Believing buoyancy depends on the depth of a completely submerged incompressible block.'],
        levels: {
          beginner: 'Less dense than liquid floats; denser sinks.',
          intermediate: 'Measure exact apparent weight drop when lowering blocks into different liquids.',
          advanced: 'Track damped hydrodynamic drag oscillation until float equilibrium settles.'
        },
        guidedExperiment: {
          goal: 'Observe ice floating in freshwater vs saltwater and measure apparent weight.',
          steps: [
            'Set Object Density = 900 kg/m³ (ice/wax) in Water (1000 kg/m³); inspect 90% submerged.',
            'Switch Fluid to Saltwater/Brine (1150 kg/m³); observe block ride higher (~78% submerged).',
            'Set Object Density = 2700 kg/m³ (aluminum) and observe sinking with reduced apparent weight.'
          ],
          observe: 'Submerged depth continuously adjusts until displaced fluid weight matches object weight.'
        },
        challenge: {
          title: 'Neutral Submarine Trim',
          description: 'Achieve neutral buoyancy where net vertical force is zero mid-tank without touching bottom or breaking surface.',
          checkHint: 'Match ρ_obj equal to ρ_fluid.',
          targetSummary: 'Match ρ_obj = ρ_fluid for mid-water hover'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'A 10 cm cube of wood (ρ = 600 kg/m³) floats in water (1000 kg/m³). How much of its height is below water?', options: ['4 cm', '5 cm', '6 cm', '10 cm'], correctIndex: 2, explanation: 'Submerged fraction = 600/1000 = 60% of 10 cm = 6 cm.', wrongExplanations: ['4 cm is the part above water.', '5 cm corresponds to 500 kg/m³.', 'Wood floats since 600 < 1000.'] },
        { type: 'conceptual', prompt: 'As a solid iron anchor sinks deeper from 10 m to 100 m in uniform-density water, the buoyant force on it:', options: ['Increases 10×', 'Decreases', 'Remains essentially constant', 'Drops to zero'], correctIndex: 2, explanation: 'Displaced volume and fluid density stay constant, so ρ_f V g stays constant even as ambient pressure grows.', wrongExplanations: ['Top and bottom pressures rise equally, leaving their difference unchanged.', 'Pressure difference stays fixed.', 'Buoyancy never vanishes underwater.'] },
        { type: 'formula', prompt: 'A 5 kg metal block (V = 0.002 m³) is suspended underwater (ρ_w = 1000). Apparent weight on a scale is (g = 9.81):', options: ['49.1 N', '29.4 N', '19.6 N', '0 N'], correctIndex: 1, explanation: 'W = 49.05 N; F_b = 1000×0.002×9.81 = 19.62 N; W_app = 49.05 − 19.62 = 29.43 N.', wrongExplanations: ['49.1 N is dry weight.', '19.6 N is the buoyant lift itself.', 'Block sinks because ρ = 2500 > 1000.'] },
        { type: 'multiple_choice', prompt: 'A floating boat carries an iron anchor. If the sailor drops the anchor overboard into the small pond, the pond’s water level:', options: ['Rises', 'Falls slightly', 'Stays exact', 'Doubles'], correctIndex: 1, explanation: 'Inside the boat, the anchor displaced its full weight of water (large volume). On the pond floor, it displaces only its small metal volume, so water drops.', wrongExplanations: ['Metal displaces far less volume than water of equal weight.', 'Density mismatch changes total displaced volume.', 'Water volume is tiny compared to doubling.'] },
        { type: 'scenario', prompt: 'Why is floating easier in the Dead Sea (~1240 kg/m³) than a freshwater pool (1000 kg/m³)?', options: ['Higher density liquid requires less submerged volume to equal your weight', 'Water temperature is colder', 'Gravity is weaker there', 'Surface tension holds people up'], correctIndex: 0, explanation: 'F_b = ρ_f V_sub g means larger ρ_f matches body weight with smaller submerged fraction.', wrongExplanations: ['Temperature effects are tiny compared to salinity density.', 'Gravity is normal.', 'Surface tension is negligible for human mass.'] }
      ]
    },
    {
      id: 'phy-11', simId: 'phy-11-bernoulli', code: 'PHY-11',
      title: "Bernoulli's Principle",
      topicName: 'Fluid Continuity & Venturi Pressure',
      shortDescription: 'Narrow a pipe throat to accelerate streamlines and observe real-time Venturi static pressure drop.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Venturi Streamline Lab', is3D: false, motif: 'wave',
      cover: '#f4f0e6', spine: '#d8d2c3', endpaper: '#1d4fd6',
      keywords: ['bernoulli', 'continuity', 'venturi', 'pressure', 'streamline', 'fluid flow'],
      edu: {
        intro: 'Bernoulli’s principle expresses energy conservation along steady incompressible streamlines: where fluid speeds up through a constriction, static pressure drops.',
        objectives: [
          'Apply the continuity equation A₁ v₁ = A₂ v₂ across varying pipe diameters.',
          'Observe inverse pressure-speed coupling P + ½ρv² + ρgh = constant.',
          'Read piezometer column heights across wide and narrow Venturi sections.'
        ],
        concept: 'Because incompressible fluid cannot accumulate inside a constriction, narrowing cross-sectional area A₂ forces speed v₂ up. Accelerating fluid parcels requires a higher upstream pressure pushing into lower downstream throat pressure.',
        definitions: [
          { term: 'Volume Flow Rate (Q)', def: 'Volume passing per second: Q = A v in m³/s.' },
          { term: 'Static Pressure (P)', def: 'Isotropic pressure felt perpendicular to flow walls.' },
          { term: 'Dynamic Pressure (½ρv²)', def: 'Kinetic energy per unit fluid volume.' }
        ],
        formula: 'A₁ v₁ = A₂ v₂   |   P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂',
        variables: [
          { symbol: 'D₁', name: 'Inlet diameter', unit: 'cm', meaning: 'Wide pipe diameter' },
          { symbol: 'D₂', name: 'Throat diameter', unit: 'cm', meaning: 'Narrow constriction diameter' },
          { symbol: 'v₁', name: 'Inlet speed', unit: 'm/s', meaning: 'Upstream velocity' },
          { symbol: 'ρ', name: 'Fluid density', unit: 'kg/m³', meaning: 'Water 1000, Air 1.225' }
        ],
        units: 'SI: Pa (N/m²), m/s, m³/s',
        workedExample: {
          problem: 'Water flows at v₁ = 2 m/s inside a pipe whose diameter halves at a horizontal throat (D₁ = 2 D₂). Find v₂ and ΔP.',
          steps: [
            'Area ratio A₁/A₂ = (D₁/D₂)² = 4, so v₂ = 4 × 2 = 8 m/s.',
            'ΔP = ½ ρ (v₂² − v₁²) = 0.5 × 1000 × (64 − 4) = 30,000 Pa = 30 kPa drop.'
          ],
          answer: 'v₂ = 8 m/s, ΔP = −30 kPa'
        },
        realWorld: ['Venturi flow meters and fuel carburetors', 'Aircraft wing pressure distribution and lift', 'Storm wind suction lifting unanchored roofs'],
        mistakes: ['Thinking narrower pipes have HIGHER static pressure — speed rises, so static pressure DROPS.', 'Using diameter ratio instead of diameter-squared (area) ratio!'],
        levels: {
          beginner: 'Squeeze a flow path narrower and fluid races faster while pushing sideways less.',
          intermediate: 'Verify diameter halving quadruples velocity and drives pressure drop via v₂².',
          advanced: 'Inspect cavitation threshold when throat static pressure dips near vapor pressure.'
        },
        guidedExperiment: {
          goal: 'Observe quadratic pressure drop as throat diameter shrinks.',
          steps: [
            'Set D₁ = 10 cm, D₂ = 10 cm, v₁ = 2 m/s (uniform pipe, ΔP = 0).',
            'Shrink throat D₂ to 5 cm and observe speed rise 4× to 8 m/s while piezometer level plunges.',
            'Watch animated tracer particles accelerate through the neck.'
          ],
          observe: 'Halving diameter cuts area 4×, multiplies speed 4×, and amplifies dynamic pressure 16×!'
        },
        challenge: {
          title: 'Venturi Flow Calibration',
          description: 'Produce a throat velocity of exactly v₂ = 8.0 m/s (± 0.4 m/s) while keeping inlet speed v₁ = 2.0 m/s.',
          checkHint: 'Set throat diameter D₂ = D₁ / 2.',
          targetSummary: 'Reach v₂ ≈ 8.0 m/s with v₁ = 2.0 m/s'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Water flows at 1.5 m/s in a 6 cm pipe entering a 3 cm nozzle. Nozzle exit speed is:', options: ['3.0 m/s', '6.0 m/s', '0.75 m/s', '9.0 m/s'], correctIndex: 1, explanation: 'Area scales with diameter squared: (6/3)² = 4, so v₂ = 4 × 1.5 = 6.0 m/s.', wrongExplanations: ['3.0 m/s forgets squaring diameter.', 'Narrower exit speeds flow up.', '9.0 m/s uses incorrect factor.'] },
        { type: 'prediction', prompt: 'Inside the narrowest throat of a horizontal Venturi tube, fluid speed is ____ and static pressure is ____.', options: ['Minimum, Maximum', 'Maximum, Minimum', 'Maximum, Maximum', 'Minimum, Minimum'], correctIndex: 1, explanation: 'Continuity maximizes speed; Bernoulli’s sum forces static pressure down to compensate.', wrongExplanations: ['Narrowest section always moves fastest.', 'Total energy cannot raise both P and ½ρv² simultaneously.', 'Incompressible flow must speed up in tight throats.'] },
        { type: 'conceptual', prompt: 'Two parallel sheets of paper hang close together. Blowing air briskly between them causes the sheets to:', options: ['Spread apart', 'Move inward toward each other', 'Stay vertical', 'Lift upward'], correctIndex: 1, explanation: 'Faster moving air between sheets lowers pressure below outside atmospheric pressure, pushing sheets together.', wrongExplanations: ['Static air outside stays at higher pressure.', 'Pressure imbalance pulls them inward.', 'Horizontal suction dominates.'] },
        { type: 'multiple_choice', prompt: 'Bernoulli’s equation P + ½ρv² + ρgh = const fundamentally represents conservation of:', options: ['Mass', 'Momentum', 'Mechanical energy per unit volume', 'Charge'], correctIndex: 2, explanation: 'Each term has units of Pa = N/m² = J/m³ (work/energy per cubic meter).', wrongExplanations: ['Continuity Av = const expresses mass conservation.', 'Momentum is governed by Navier-Stokes/Euler vector form.', 'Fluid dynamics here is uncharged.'] },
        { type: 'scenario', prompt: 'In a horizontal pipe, pressure drops by 8000 Pa from wide inlet (v₁ ≈ 0) to a narrow throat in water (ρ = 1000). Throat speed is:', options: ['2 m/s', '4 m/s', '8 m/s', '16 m/s'], correctIndex: 1, explanation: '8000 = 0.5 × 1000 × v₂² → v₂² = 16 → v₂ = 4 m/s.', wrongExplanations: ['2 m/s yields only 2000 Pa.', '8 m/s yields 32,000 Pa.', '16 is v₂², take the square root!'] }
      ]
    },
    {
      id: 'phy-12', simId: 'phy-12-waves', code: 'PHY-12',
      title: 'Wave Interference and Superposition',
      topicName: 'Two-Source Interference & Standing Waves',
      shortDescription: 'Superpose dual coherent wave sources in real time to map constructive nodes, antinodes, and interference fringes.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: '3D Ripple Tank & Wave Lab', is3D: true, motif: 'wave',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#ffe066',
      keywords: ['superposition', 'interference', 'constructive', 'destructive', 'wavelength', 'double slit', 'standing wave'],
      edu: {
        intro: 'Linear waves pass right through one another, adding displacement point-by-point via superposition to create vibrant patterns of constructive peaks and silent destructive nodes.',
        objectives: [
          'Distinguish constructive interference (path difference Δr = mλ) from destructive cancellation (Δr = (m + ½)λ).',
          'Visualize 2D coherent ripple-tank interference fringes as source separation and wavelength change.',
          'Observe standing waves created by oppositely traveling waves.'
        ],
        concept: 'At every point (x, y), total wave amplitude equals ψ_total = ψ₁ + ψ₂. Points equidistant from in-phase sources always reinforce, while points half a wavelength out of step cancel along smooth nodal hyperbolas.',
        definitions: [
          { term: 'Superposition Principle', def: 'Total wave field equals algebraic sum of individual wave displacements.' },
          { term: 'Path Difference (Δr)', def: '|r₁ − r₂|, distance difference from two sources to observer.' },
          { term: 'Nodal Line', def: 'Curve along which opposing crests and troughs continually cancel to zero.' }
        ],
        formula: 'ψ(x,y,t) = A sin(kr₁ − ωt) + A sin(kr₂ − ωt + Δφ)   |   Constructive: Δr = mλ',
        variables: [
          { symbol: 'λ', name: 'Wavelength', unit: 'px / m', meaning: 'Peak-to-peak spatial period' },
          { symbol: 'd', name: 'Source Separation', unit: 'm', meaning: 'Distance between the two emitters' },
          { symbol: 'Δφ', name: 'Phase Offset', unit: 'deg (°)', meaning: 'Relative firing phase between sources' }
        ],
        units: 'SI: m, Hz, rad',
        workedExample: {
          problem: 'Two in-phase speakers emit λ = 0.80 m sound. A listener stands 6.0 m from Speaker A and 7.2 m from Speaker B. What interference occurs?',
          steps: [
            'Path difference Δr = |7.2 − 6.0| = 1.2 m.',
            'Divide by wavelength: Δr / λ = 1.2 / 0.80 = 1.5.',
            'Since 1.5 is a half-integer (m + ½), waves arrive 180° out of phase → destructive interference!'
          ],
          answer: 'Destructive interference (quiet node)'
        },
        realWorld: ['Active noise-canceling headphones', 'Laser Young’s double-slit metrology and gravitational-wave interferometry (LIGO)', 'Phased-array Wi-Fi and 5G beamforming'],
        mistakes: ['Assuming waves bounce off each other — they pass straight through unaltered after interfering.', 'Checking distance from one source instead of path difference Δr = |r₁ − r₂|.'],
        levels: {
          beginner: 'Crest + crest = giant crest; crest + trough = flat calm.',
          intermediate: 'Count how narrowing source spacing d reduces the number of bright antinodal beams.',
          advanced: 'Test Δφ = 180° anti-phase sources and watch the central line turn from bright maximum into a dark node.'
        },
        guidedExperiment: {
          goal: 'Invert the central interference fringe using phase offset.',
          steps: [
            'Run two coherent sources at d = 120, λ = 36, Δφ = 0° and trace the bright vertical center line.',
            'Drag Phase Offset Δφ to 180°.',
            'Observe the central axis flip into a dark calm nodal line.'
          ],
          observe: 'Shifting relative phase shifts every nodal and antinodal hyperbola smoothly across space.'
        },
        challenge: {
          title: 'Central Cancellation',
          description: 'Turn the central symmetry axis (r₁ = r₂) into a pure destructive node.',
          checkHint: 'Set relative Phase Offset Δφ = 180°.',
          targetSummary: 'Produce central destructive node via Δφ = 180°'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Two coherent in-phase sources emit λ = 2 m waves. Path difference Δr = 5 m yields:', options: ['Constructive interference', 'Destructive interference', 'Standing wave resonance', 'Refraction'], correctIndex: 1, explanation: '5 / 2 = 2.5 wavelengths (half-integer) → destructive.', wrongExplanations: ['Constructive requires integer multiples (4 m or 6 m).', 'Standing waves occur between opposing directions.', 'Refraction needs media change.'] },
        { type: 'prediction', prompt: 'Decreasing source wavelength λ (raising frequency) while keeping separation d fixed causes interference fringes to:', options: ['Disappear', 'Pack closer together (more fringes)', 'Spread wider apart', 'Reverse speed'], correctIndex: 1, explanation: 'Fringe angular spacing θ ≈ λ/d shrinks as λ shrinks, fitting more fringes.', wrongExplanations: ['Smaller λ still interferes cleanly.', 'Larger λ spreads fringes wider.', 'Frequency alone does not reverse direction.'] },
        { type: 'conceptual', prompt: 'After two opposite wave pulses on a rope pass through an overlap where they temporarily cancel, what happens next?', options: ['Both vanish permanently', 'Both bounce backward', 'Both continue onward with original shape and velocity', 'Energy turns to heat'], correctIndex: 2, explanation: 'Linear superposition leaves each wave unaffected after passing; energy was briefly stored kinetically.', wrongExplanations: ['Energy cannot vanish.', 'Linear waves pass through without reflecting off each other.', 'Ideal strings conserve wave energy.'] },
        { type: 'multiple_choice', prompt: 'In a standing wave on a string, the distance between two adjacent nodes is:', options: ['λ/4', 'λ/2', 'λ', '2λ'], correctIndex: 1, explanation: 'Each half-wavelength loop spans from one node to the next.', wrongExplanations: ['λ/4 separates node to antinode.', 'λ spans three nodes (two loops).', '2λ is four loops.'] },
        { type: 'scenario', prompt: 'Noise-canceling earbuds record ambient cabin drone and play an inverted copy. What principle produces silence?', options: ['Doppler shift', 'Destructive interference (180° out of phase)', 'Resonance', 'Diffraction'], correctIndex: 1, explanation: 'Adding wave + inverted wave (Δφ = π) sums pressure fluctuations close to zero.', wrongExplanations: ['No relative motion shift is involved.', 'Resonance would amplify noise!', 'Diffraction bends around obstacles.'] }
      ]
    },
    {
      id: 'phy-13', simId: 'phy-13-doppler', code: 'PHY-13',
      title: 'Sound Waves and Doppler Effect',
      topicName: 'Acoustics & Moving Wavefronts',
      shortDescription: 'Move sound emitters up through Mach 1 to watch wavefront compression, pitch shifts, and Mach sonic cones.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 18, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Wavefront & Mach Cone Lab', is3D: false, motif: 'wave',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['doppler', 'sound', 'frequency', 'mach', 'sonic boom', 'shockwave', 'redshift'],
      edu: {
        intro: 'When a sound source moves through air, emitted wavefronts crowd together ahead of it (raising observed pitch) and stretch apart behind it (lowering pitch).',
        objectives: [
          'Calculate apparent frequency shift for moving sources and observers.',
          'Observe concentric wavefront compression as source speed approaches Mach 1.',
          'Measure Mach cone half-angle sin α = c / v_s for supersonic motion.'
        ],
        concept: 'Each circular sound crest expands at wave speed c from where it was emitted. When source speed v_s approaches c, crests stack onto a dense pressure wall; exceeding c produces a V-shaped supersonic Mach shock cone.',
        definitions: [
          { term: 'Doppler Shift', def: 'Change in observed frequency due to relative motion between emitter and listener.' },
          { term: 'Mach Number (M)', def: 'Ratio v_s / c of source speed to local speed of sound (~343 m/s).' },
          { term: 'Mach Cone', def: 'Shock envelope trailing a supersonic source with half-angle arcsin(1/M).' }
        ],
        formula: 'f_obs = f₀ [ (c ± v_obs) / (c ∓ v_s) ]   |   sin α = c / v_s (Mach > 1)',
        variables: [
          { symbol: 'f₀', name: 'Source frequency', unit: 'Hz', meaning: 'Rest emission pitch' },
          { symbol: 'v_s', name: 'Source speed', unit: 'Mach', meaning: 'Emitter speed relative to medium' },
          { symbol: 'c', name: 'Sound speed', unit: 'm/s', meaning: '343 m/s in 20 °C air' }
        ],
        units: 'SI: Hz, m/s, Mach',
        workedExample: {
          problem: 'An ambulance siren (f₀ = 700 Hz) approaches a stationary listener at 34.3 m/s (Mach 0.10, c = 343 m/s). Find observed frequency.',
          steps: [
            'Use approaching source sign (− in denominator): f_obs = 700 × [343 / (343 − 34.3)].',
            'f_obs = 700 / 0.90 = 777.8 Hz.'
          ],
          answer: 'f_obs = 777.8 Hz (+11.1% higher)'
        },
        realWorld: ['Police Doppler radar and weather storm rotation tracking', 'Medical Doppler ultrasound measuring blood flow speed', 'Astronomical redshift measuring cosmic expansion'],
        mistakes: ['Believing loudness change IS the Doppler effect — Doppler changes FREQUENCY/pitch, while distance changes loudness.', 'Thinking a sonic boom occurs only at the moment a jet crosses Mach 1 — the shock cone drags continuously behind it!'],
        levels: {
          beginner: 'Wavefronts bunch up in front of a moving siren, squeezing wavelength shorter and pitch higher.',
          intermediate: 'Compare approaching vs receding frequency asymmetry around Mach 0.5.',
          advanced: 'Inspect shock envelope tangent line geometry sin α = 1/M.'
        },
        guidedExperiment: {
          goal: 'Cross the sound barrier from subsonic to supersonic Mach 1.5.',
          steps: [
            'Run emitter at Mach 0.4 and inspect compressed front wavelength vs stretched wake.',
            'Raise speed to Mach 1.0 to see leading crests pile into a vertical wall.',
            'Increase to Mach 1.5 and observe the conical Mach shockwave angle.'
          ],
          observe: 'At Mach 1.5, crests trail behind inside a sharp V-cone with half-angle arcsin(1/1.5) ≈ 41.8°.'
        },
        challenge: {
          title: 'Form a 30° Shock Cone',
          description: 'Adjust emitter Mach speed so the supersonic Mach cone half-angle equals 30° (± 2°).',
          checkHint: 'sin 30° = 0.5, so Mach M = 1 / 0.5 = 2.0.',
          targetSummary: 'Reach supersonic Mach 2.0 (30° shock half-angle)'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'An ambulance races past you at constant speed with siren blazing. Right as it passes and begins moving away, the pitch you hear:', options: ['Drops continuously higher', 'Drops abruptly from higher-than-f₀ to lower-than-f₀', 'Stays constant', 'Becomes ultrasonic'], correctIndex: 1, explanation: 'Approaching yields f > f₀; receding switches denominator sign so f < f₀.', wrongExplanations: ['Pitch drops, never rises, as it moves away.', 'Sign flip happens right at closest pass.', 'Ambulances cannot hit ultrasonic Doppler shifts.'] },
        { type: 'formula', prompt: 'A jet flies at Mach 2.0. What is the half-angle α of its trailing Mach cone?', options: ['15°', '30°', '45°', '60°'], correctIndex: 1, explanation: 'sin α = 1 / M = 1/2 → α = 30°.', wrongExplanations: ['sin 15° ≈ 0.259 (Mach 3.86).', 'sin 45° ≈ 0.707 (Mach 1.41).', 'sin 60° ≈ 0.866 (Mach 1.15).'] },
        { type: 'conceptual', prompt: 'When a star moves rapidly away from Earth, its spectral emission lines shift toward:', options: ['Shorter wavelength (blueshift)', 'Longer wavelength (redshift)', 'Zero frequency', 'Higher speed c'], correctIndex: 1, explanation: 'Receding stretches light crests, increasing wavelength into the red end.', wrongExplanations: ['Blueshift occurs when approaching.', 'Frequency lowers, not zero.', 'Speed of light c remains invariant.'] },
        { type: 'multiple_choice', prompt: 'If a source moves directly away at 0.2 c_sound, observed wavelength λ_obs compared to rest λ₀ is:', options: ['0.8 λ₀', '1.0 λ₀', '1.2 λ₀', '1.25 λ₀'], correctIndex: 2, explanation: 'Each period T₀, source moves back 0.2 c T₀ = 0.2 λ₀, stretching λ_obs = 1.2 λ₀.', wrongExplanations: ['0.8 λ₀ is approaching.', 'Motion stretches wavelength.', '1.25 is 1/0.8 for moving observer.'] },
        { type: 'scenario', prompt: 'A bat emits a 40 kHz chirp while flying toward a stationary moth. The echo returning to the bat has frequency:', options: ['Equal to 40 kHz', 'Shifted twice (both emitter and receiver motion contribute)', 'Lower than 40 kHz', 'Unmeasurable'], correctIndex: 1, explanation: 'Moving emitter raises frequency hitting the moth, and moving receiver raises it a second time!', wrongExplanations: ['Relative motion always shifts echo.', 'Closing distance always raises frequency.', 'Bats resolve kHz Doppler shifts precisely.'] }
      ]
    },
    {
      id: 'phy-14', simId: 'phy-14-optics', code: 'PHY-14',
      title: 'Geometrical Optics',
      topicName: 'Thin Lenses, Ray Tracing & Snell’s Law',
      shortDescription: 'Trace principal optical rays through converging and diverging lenses to inspect real, virtual, and inverted images.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Optical Ray Bench Lab', is3D: false, motif: 'optics',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['lens', 'focal length', 'snell', 'ray tracing', 'magnification', 'real image', 'virtual image'],
      edu: {
        intro: 'Geometrical optics models light propagation as straight rays bending at refractive interfaces to form crisp real or virtual images through lenses and mirrors.',
        objectives: [
          'Draw the three principal rays (parallel-to-focus, central undeviated, focus-to-parallel).',
          'Compute image position and magnification via the thin-lens equation 1/f = 1/d_o + 1/d_i.',
          'Contrast converging (f > 0) vs diverging (f < 0) lenses and virtual magnifiers (d_o < f).'
        ],
        concept: 'Refraction follows Snell’s law n₁ sin θ₁ = n₂ sin θ₂. For thin lenses, rays entering parallel bend through the far focal point F, allowing exact prediction of image distance d_i and magnification m = −d_i/d_o.',
        definitions: [
          { term: 'Focal Length (f)', def: 'Distance from lens center where parallel rays converge (or appear to diverge).' },
          { term: 'Real Image', def: 'Image formed by actual intersecting rays (d_i > 0, can hit a screen).' },
          { term: 'Virtual Image', def: 'Upright image formed behind traced ray extensions (d_i < 0).' }
        ],
        formula: '1/f = 1/d_o + 1/d_i   |   m = h_i / h_o = −d_i / d_o   |   n₁ sin θ₁ = n₂ sin θ₂',
        variables: [
          { symbol: 'f', name: 'Focal length', unit: 'cm', meaning: '+ converging, − diverging' },
          { symbol: 'd_o', name: 'Object distance', unit: 'cm', meaning: 'Distance in front of lens' },
          { symbol: 'h_o', name: 'Object height', unit: 'cm', meaning: 'Arrow object height' }
        ],
        units: 'cm, diopters (D = 1/f_m)',
        workedExample: {
          problem: 'An object sits d_o = 30 cm before a converging lens of f = +10 cm. Find d_i and magnification m.',
          steps: [
            '1/d_i = 1/f − 1/d_o = 1/10 − 1/30 = 2/30 = 1/15.',
            'd_i = +15 cm (real image on right side).',
            'm = −d_i / d_o = −15 / 30 = −0.5 (inverted, half height).'
          ],
          answer: 'd_i = +15 cm, m = −0.5'
        },
        realWorld: ['Camera prime lenses and DSLR focus mechanics', 'Corrective eyeglasses (myopia diverging vs hyperopia converging)', 'Microscopes and refracting telescopes'],
        mistakes: ['Forgetting sign conventions: converging f > 0, diverging f < 0, virtual d_i < 0.', 'Thinking blocking half the lens erases half the image — all lens surface rays still form the full image, just dimmer!'],
        levels: {
          beginner: 'Watch three bright rays cross at the image tip; slide the candle closer than F to flip it into an upright magnifier.',
          intermediate: 'Verify 2F symmetry where d_o = 2f forms an equal-size inverted image at d_i = 2f.',
          advanced: 'Inspect lensmaker power P = 1/f in diopters and chromatic dispersion index.'
        },
        guidedExperiment: {
          goal: 'Transition across all three regimes of a converging lens.',
          steps: [
            'Set f = +12 cm, d_o = 30 cm (> 2f) → observe diminished inverted real image.',
            'Slide d_o to 18 cm (between f and 2f) → observe magnified inverted real image.',
            'Slide d_o to 7 cm (< f) → watch rays diverge into a large upright virtual image.'
          ],
          observe: 'Crossing d_o = f flips rays from converging on the right to diverging backward into a magnifying glass.'
        },
        challenge: {
          title: '1:1 Optical Relay',
          description: 'Form an inverted real image of exact magnification m = −1.00 (± 0.05) using f = +12 cm.',
          checkHint: 'Place object at d_o = 2f = 24 cm.',
          targetSummary: 'Reach m ≈ −1.00 real image with f = 12 cm'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An object is 20 cm in front of a +10 cm converging lens. Where is the image?', options: ['10 cm, virtual', '20 cm, real and inverted', '20 cm, virtual', 'At infinity'], correctIndex: 1, explanation: '1/d_i = 1/10 − 1/20 = 1/20 → d_i = +20 cm (2F symmetry).', wrongExplanations: ['Parallel rays focus at 10 cm, not d_o=20.', 'd_i > 0 means real and inverted.', 'Infinity occurs when d_o = f = 10 cm.'] },
        { type: 'prediction', prompt: 'If you place an object inside the focal length (d_o < f) of a converging magnifying glass, the image is:', options: ['Real and inverted', 'Virtual, upright, and magnified', 'Virtual and smaller', 'No rays pass'], correctIndex: 1, explanation: '1/d_i = 1/f − 1/d_o < 0 gives d_i < 0 and m > +1.', wrongExplanations: ['Real inverted requires d_o > f.', 'Virtual diminished comes from diverging lenses.', 'Rays pass cleanly through the lens.'] },
        { type: 'conceptual', prompt: 'A student covers the top half of a camera lens with black tape while photographing a tree. What happens to the image?', options: ['Top half of tree vanishes', 'Bottom half of tree vanishes', 'Full tree remains, at 50% brightness', 'Image goes completely black'], correctIndex: 2, explanation: 'Every point on the tree sends rays through the bottom half of the lens too, forming a full dimmer image.', wrongExplanations: ['Blocking part of aperture reduces light flux, not field cropping.', 'Rays from top of tree also cross the lower lens.', 'Light still traverses the open bottom half.'] },
        { type: 'multiple_choice', prompt: 'A diverging lens (f < 0) viewing any real object always produces an image that is:', options: ['Real and inverted', 'Virtual, upright, and reduced', 'Real and upright', 'Virtual and enlarged'], correctIndex: 1, explanation: 'With f < 0 and d_o > 0, 1/d_i is always negative and |d_i| < d_o.', wrongExplanations: ['Diverging lenses never intersect real rays for real objects.', 'Real upright never forms from a single thin lens.', 'Enlarged upright requires a converging lens.'] },
        { type: 'scenario', prompt: 'Which lens power in diopters corrects nearsightedness requiring f = −0.50 m?', options: ['+2.0 D', '−2.0 D', '−0.5 D', '+0.5 D'], correctIndex: 1, explanation: 'Power P = 1 / f(meters) = 1 / (−0.50) = −2.0 D.', wrongExplanations: ['Positive diopters fix farsightedness.', 'Must invert focal length: 1/−0.5 = −2.', 'Check sign and reciprocal.'] }
      ]
    },
    {
      id: 'phy-15', simId: 'phy-15-kirchhoff', code: 'PHY-15',
      title: "Electricity and Kirchhoff's Laws",
      topicName: 'DC Networks, KVL & KCL',
      shortDescription: 'Solve multi-loop DC circuits with dual voltage sources, branch currents, node potentials, and Ohm’s power.',
      academicLevel: 'Class 11-12', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Interactive Multi-Loop Circuit Lab', is3D: false, motif: 'circuit',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['kirchhoff', 'kvl', 'kcl', 'ohm law', 'circuit', 'resistor', 'current'],
      edu: {
        intro: 'Kirchhoff’s two circuit laws let us analyze arbitrary multi-loop resistor networks where simple series/parallel reduction fails.',
        objectives: [
          'Enforce Kirchhoff’s Current Law (KCL: Σ I_in = Σ I_out) at every circuit node.',
          'Enforce Kirchhoff’s Voltage Law (KVL: Σ ΔV = 0) around every closed loop.',
          'Compute branch currents, node voltage V_A, and power dissipated P = I²R.'
        ],
        concept: 'Charge cannot pile up at a wire junction (KCL), and electrostatic potential is single-valued so walking around any closed loop returns total voltage drop to zero (KVL). Solving the linear system yields exact branch currents.',
        definitions: [
          { term: 'KCL (Junction Rule)', def: 'Conservation of electric charge: algebraic sum of currents at a node is zero.' },
          { term: 'KVL (Loop Rule)', def: 'Conservation of energy: directed sum of potential rises and drops around any loop is zero.' },
          { term: 'Power Dissipation (P)', def: 'Rate of Joule heating I²R in each resistor.' }
        ],
        formula: 'Σ I_node = 0   |   Σ ΔV_loop = 0   |   V_A = (V₁/R₁ + V₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃)',
        variables: [
          { symbol: 'V₁, V₂', name: 'Loop EMFs', unit: 'V', meaning: 'Left and right DC battery voltages' },
          { symbol: 'R₁, R₂, R₃', name: 'Branch resistors', unit: 'Ω', meaning: 'Left, right, and center load resistances' }
        ],
        units: 'SI: Volt (V), Ampere (A), Ohm (Ω), Watt (W)',
        workedExample: {
          problem: 'In a two-loop circuit with common center resistor R₃ = 6 Ω, left V₁ = 12 V (R₁ = 3 Ω), and right V₂ = 6 V (R₂ = 6 Ω), find center node voltage V_A.',
          steps: [
            'Write KCL at top center node (bottom = 0 V): (V_A−12)/3 + (V_A−6)/6 + V_A/6 = 0.',
            'Multiply by 6: 2(V_A−12) + (V_A−6) + V_A = 0 → 4 V_A = 30.',
            'V_A = 7.5 V; center branch current I₃ = 7.5 / 6 = 1.25 A.'
          ],
          answer: 'V_A = 7.5 V, I₃ = 1.25 A'
        },
        realWorld: ['Power grid load-flow distribution across substations', 'PCB power rail debugging and battery balancing', 'Wheatstone bridge strain gauge instrumentation'],
        mistakes: ['Getting battery polarity signs backward when walking around a KVL loop.', 'Worrying about guessing current direction wrong — a negative answer simply means current flows the opposite way!'],
        levels: {
          beginner: 'Current splits and rejoins like water in pipes; voltage rises across batteries and drops across resistors.',
          intermediate: 'Write nodal equations at shared junction V_A to solve two-source bridges in seconds.',
          advanced: 'Verify power conservation: Σ V_source·I_source = Σ I_k² R_k across all branches.'
        },
        guidedExperiment: {
          goal: 'Null out current through a branch by balancing opposing potentials.',
          steps: [
            'Set V₁ = 12 V, R₁ = 4 Ω, R₃ = 6 Ω, R₂ = 4 Ω, V₂ = 12 V and observe center current I₃.',
            'Lower V₂ to 0 V and observe branch currents redistribute.',
            'Adjust V₂ until left loop current I₁ reverses sign.'
          ],
          observe: 'Sum of currents entering top junction always matches leaving currents to machine precision.'
        },
        challenge: {
          title: 'Zero-Current Balance',
          description: 'Make center branch current I₃ = 0 A? Wait: adjust V₁, V₂, R₁, R₂ so node voltage V_A equals exactly 6.00 V (± 0.1 V) with R₃ = 6 Ω (giving I₃ = 1.00 A).',
          checkHint: 'With V₁=12V, R₁=6Ω and R₂=6Ω, set V₂ = 6V → (12/6+6/6)/(1/6+1/6+1/6)=6V.',
          targetSummary: 'Reach center current I₃ ≈ 1.00 A (V_A = 6.0 V)'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Kirchhoff’s Current Law (KCL) is a direct consequence of conservation of:', options: ['Energy', 'Momentum', 'Electric charge', 'Magnetic flux'], correctIndex: 2, explanation: 'Charge cannot appear or vanish at a wire junction.', wrongExplanations: ['Energy conservation produces KVL.', 'Momentum governs collisions.', 'Flux links to Faraday’s law.'] },
        { type: 'formula', prompt: 'Around any closed circuit loop containing batteries and resistors, the algebraic sum of voltage changes equals:', options: ['Battery EMF', 'Total current × resistance', 'Zero', 'Infinite'], correctIndex: 2, explanation: 'KVL: potential is conservative, so returning to the starting node gives ΔV = 0.', wrongExplanations: ['Battery rises are canceled by resistor drops.', 'I×R equals V, leaving V−IR = 0.', 'Potential remains finite.'] },
        { type: 'prediction', prompt: 'At a junction, 4 A enters on Wire A and 1.5 A leaves on Wire B. Current on the third Wire C must be:', options: ['5.5 A entering', '2.5 A leaving', '2.5 A entering', '5.5 A leaving'], correctIndex: 1, explanation: '4.0 in = 1.5 out + I_C out → I_C = 2.5 A leaving.', wrongExplanations: ['5.5 A entering would create 9.5 A total!', 'Entering would make 6.5 A in vs 1.5 A out.', 'Too much current leaving.'] },
        { type: 'multiple_choice', prompt: 'A 10 Ω resistor carries 2 A of current. Power dissipated as heat is:', options: ['5 W', '20 W', '40 W', '100 W'], correctIndex: 2, explanation: 'P = I² R = 2² × 10 = 40 W.', wrongExplanations: ['20 is I×R (Voltage = 20 V).', '5 divides R by I.', '100 squares R instead of I.'] },
        { type: 'scenario', prompt: 'If you solve a KVL loop and obtain I = −0.75 A, what does the minus sign mean?', options: ['A math error occurred', 'Actual current magnitude is 0.75 A flowing opposite your assumed arrow', 'Resistor acts as a battery', 'Circuit is open'], correctIndex: 1, explanation: 'Negative branch current simply reverses the arbitrarily chosen reference direction.', wrongExplanations: ['Negative solutions are completely valid.', 'Passive resistors still dissipate heat I²R > 0.', 'Open circuits have I = 0.'] }
      ]
    },
    {
      id: 'phy-16', simId: 'phy-16-thermo', code: 'PHY-16',
      title: 'Thermodynamics and PV Diagrams',
      topicName: 'Ideal Gas Cycles & Carnot Work',
      shortDescription: 'Drive an interactive piston across isothermal, adiabatic, isobaric, and Carnot cycles on a live P-V diagram.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 25, modulesCount: 7, learningLevel: 4.9,
      simulationType: 'P-V Piston & Cycle Lab', is3D: false, motif: 'flask',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f26b1d',
      keywords: ['thermodynamics', 'pv diagram', 'isothermal', 'adiabatic', 'carnot', 'entropy', 'first law'],
      edu: {
        intro: 'Thermodynamics connects macroscopic heat, work, and internal energy through state diagrams where enclosed P-V loops represent net mechanical work extracted.',
        objectives: [
          'Distinguish isothermal (ΔT=0), isobaric (ΔP=0), isochoric (ΔV=0), and adiabatic (Q=0) processes.',
          'Compute work W = ∫ P dV as the signed area under the P-V curve.',
          'Evaluate First Law energy balance ΔU = Q − W and Carnot efficiency η = 1 − T_C/T_H.'
        ],
        concept: 'For an ideal monatomic gas (γ = 5/3, C_v = 1.5 R), internal energy depends purely on temperature U = 1.5 nRT. Expanding at high temperature and compressing cold creates clockwise area = positive engine work.',
        definitions: [
          { term: 'Isothermal', def: 'Constant-temperature process where PV = const and Q = W.' },
          { term: 'Adiabatic', def: 'Zero heat exchange (Q=0); obeys P V^γ = const.' },
          { term: 'Carnot Efficiency', def: 'Theoretical ceiling η = 1 − T_cold / T_hot between two reservoirs.' }
        ],
        formula: 'PV = nRT   |   ΔU = Q − W   |   W = ∫ P dV   |   η_Carnot = 1 − T_C/T_H',
        variables: [
          { symbol: 'T_H', name: 'Hot reservoir', unit: 'K', meaning: 'Expansion temperature' },
          { symbol: 'T_C', name: 'Cold reservoir', unit: 'K', meaning: 'Compression temperature' },
          { symbol: 'r_v', name: 'Compression ratio', unit: 'V_max / V_min', meaning: 'Volume expansion ratio' },
          { symbol: 'γ', name: 'Heat capacity ratio', unit: '5/3 or 7/5', meaning: 'Monatomic vs diatomic gas' }
        ],
        units: 'SI: Pa, m³, Kelvin (K), Joule (J)',
        workedExample: {
          problem: 'A Carnot heat engine operates between T_H = 600 K and T_C = 300 K while absorbing Q_H = 1000 J. Find efficiency and work output.',
          steps: [
            'η = 1 − T_C / T_H = 1 − 300/600 = 0.50 (50%).',
            'Work W = η Q_H = 0.50 × 1000 = 500 J; heat rejected Q_C = 500 J.'
          ],
          answer: 'η = 50%, W = 500 J'
        },
        realWorld: ['Internal combustion Otto/Diesel engines and jet turbines', 'Steam power plant Rankine cycles', 'Cryogenic refrigerators and heat pumps'],
        mistakes: ['Using Celsius instead of absolute Kelvin in PV = nRT and η = 1 − T_C/T_H.', 'Thinking adiabatic expansion keeps temperature constant — doing expansion work without heat cools the gas down!'],
        levels: {
          beginner: 'Area under the curve shows piston work; clockwise loops act as engines.',
          intermediate: 'Compare steepness of adiabatic (P ∝ V^-γ) vs isothermal (P ∝ V^-1) curves.',
          advanced: 'Trace full 4-stroke Carnot loop computing Q, W, ΔU, and ΔS along each branch.'
        },
        guidedExperiment: {
          goal: 'Maximize Carnot efficiency and verify enclosed loop work.',
          steps: [
            'Select Process = Carnot Cycle with T_H = 600 K, T_C = 300 K and inspect 50% efficiency.',
            'Raise T_H to 900 K (keeping T_C = 300 K) and watch enclosed P-V loop area and η climb to 66.7%.',
            'Switch to Isochoric (constant volume) to verify W = 0 so ΔU = Q.'
          ],
          observe: 'Adiabatic legs cut steeper than isotherms, closing a clear work loop between hot and cold temperatures.'
        },
        challenge: {
          title: '60% Carnot Engine',
          description: 'Configure a Carnot cycle reaching efficiency η ≥ 60% with T_C ≥ 250 K.',
          checkHint: 'With T_C = 300 K, set T_H ≥ 750 K since 1 − 300/750 = 0.60.',
          targetSummary: 'Reach Carnot efficiency η ≥ 60% (T_C ≥ 250 K)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the maximum possible efficiency of a heat engine operating between 27 °C and 327 °C?', options: ['91.7%', '50.0%', '40.0%', '8.3%'], correctIndex: 1, explanation: 'Convert to Kelvin: T_C = 300 K, T_H = 600 K → η = 1 − 300/600 = 50.0%.', wrongExplanations: ['91.7% forgot to convert °C to Kelvin!', '40% is miscalculated.', '8.3% is 27/327.'] },
        { type: 'conceptual', prompt: 'During an isothermal expansion of an ideal gas, internal energy change ΔU is zero. What happens to absorbed heat Q?', options: ['Q = 0', 'Q equals work W done by the gas', 'Q cools the gas', 'Pressure increases'], correctIndex: 1, explanation: 'ΔU = Q − W = 0 → Q = W.', wrongExplanations: ['Isothermal needs heat inflow to stay at constant T.', 'Gas cools only in adiabatic expansion.', 'P drops as V grows at constant T.'] },
        { type: 'prediction', prompt: 'If an ideal gas expands adiabatically (Q = 0) pushing a piston outward, its temperature:', options: ['Increases', 'Stays constant', 'Decreases', 'Turns infinite'], correctIndex: 2, explanation: 'Work W > 0 comes directly from internal energy: ΔU = −W < 0, dropping T.', wrongExplanations: ['Compression heats gas, expansion cools it.', 'Isothermal keeps T constant.', 'Energy drops as piston moves out.'] },
        { type: 'multiple_choice', prompt: 'Which process produces zero mechanical work regardless of pressure change?', options: ['Isobaric', 'Isothermal', 'Isochoric (constant volume)', 'Adiabatic'], correctIndex: 2, explanation: 'When ΔV = 0, W = ∫ P dV = 0.', wrongExplanations: ['Volume changes in the other three processes.', 'Isothermal changes V.', 'Adiabatic expands/compresses V.'] },
        { type: 'scenario', prompt: 'On a P-V diagram, a gas traverses a counterclockwise closed cycle. Net work done BY the gas is:', options: ['Positive (heat engine)', 'Negative (work input like refrigerator/heat pump)', 'Zero', 'Undefined'], correctIndex: 1, explanation: 'More work is spent compressing at higher pressure than recovered expanding at lower pressure.', wrongExplanations: ['Clockwise loops produce positive engine work.', 'Enclosed area is nonzero.', 'Loop area is strictly well-defined.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'physics',
    subjectName: 'Physics',
    category: 'Physics',
    author: `Physics · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: i
  }));
});
