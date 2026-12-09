(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.aiml = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'ai-01', simId: 'ai-01-linreg', code: 'AI-01',
      title: 'Linear Regression',
      topicName: 'Ordinary Least Squares & Gradient Descent',
      shortDescription: 'Click to place 2D points and watch Gradient Descent slide weight w and bias b down the MSE parabola while plotting live residuals.',
      academicLevel: 'Undergraduate', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Gradient Descent & MSE Line Lab', is3D: false, motif: 'calculus',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['linear regression', 'gradient descent', 'mse', 'residuals', 'slope', 'bias', 'learning rate'],
      edu: {
        intro: 'Linear regression fits the best continuous line ŷ = w x + b predicting numeric targets by minimizing Mean Squared Error across training points.',
        objectives: [
          'Minimize MSE = (1/n) Σ(ŷ_i − y_i)² via iterative Gradient Descent updates.',
          'Observe learning-rate α regimes: sluggish convergence vs smooth descent vs exploding divergence.',
          'Compare interactive manual slope tuning against exact closed-form Normal Equation fit.'
        ],
        concept: 'Each data point pulls the fitted line vertically like a spring proportional to squared residual error. Because MSE is strictly convex in (w, b), any small enough learning rate α slides cleanly to the single unique global minimum.',
        definitions: [
          { term: 'Mean Squared Error (MSE)', def: 'Average squared vertical gap (1/n) Σ(w x_i + b − y_i)².' },
          { term: 'Gradient Descent', def: 'Iterative stepping w ← w − α ∂MSE/∂w opposite the uphill slope.' },
          { term: 'R² Coefficient', def: 'Fraction of target variance explained by the linear model (1.0 = perfect fit).' }
        ],
        formula: 'ŷ = w x + b   |   ∂L/∂w = (2/n) Σ (ŷ_i − y_i) x_i   |   w ← w − α ∂L/∂w',
        variables: [
          { symbol: 'α', name: 'Learning Rate', unit: '0.005–0.35', meaning: 'Gradient descent step size' },
          { symbol: 'Points', name: 'Dataset', unit: 'Click canvas to add!', meaning: 'Add custom points or presets' }
        ],
        units: 'MSE loss, R² [0..1], iterations',
        workedExample: {
          problem: 'Points (1, 2), (2, 4), (3, 6). At current guess w = 1.5, b = 0, compute MSE and ∂MSE/∂w.',
          steps: [
            'Predictions: 1.5, 3.0, 4.5 → Errors (ŷ−y): −0.5, −1.0, −1.5.',
            'MSE = (0.25 + 1.00 + 2.25)/3 = 1.167.',
            '∂MSE/∂w = (2/3)[(−0.5)(1) + (−1.0)(2) + (−1.5)(3)] = (2/3)(−7) = −4.67 → negative slope tells GD to INCREASE w toward 2.0!'
          ],
          answer: 'MSE = 1.167, gradient −4.67 pushes w upward toward 2.0'
        },
        realWorld: ['Housing price estimation from square footage', 'Retail demand & energy load forecasting', 'Sensor linear calibration curves'],
        mistakes: ['Setting learning rate α too large — steps overshoot the valley and bounce explosively to Infinity!', 'Leaving unscaled features (e.g. house sq ft 2000 vs bedrooms 3) which stretches MSE contours into skinny needles slowing GD!'],
        levels: {
          beginner: 'Think of residuals as rubber bands pulling the line until all pulls cancel evenly.',
          intermediate: 'Click points onto the chart and watch gradient descent automatically snap the line onto the best fit.',
          advanced: 'Test high learning rate α ≥ 0.30 to observe step overshoot oscillation vs clean α = 0.08 convergence.'
        },
        guidedExperiment: {
          goal: 'Observe smooth convergence vs high-learning-rate overshoot.',
          steps: [
            'Reset points, set Learning Rate α = 0.08, and press Run observing smooth loss curve decay toward R² ≈ 0.95+.',
            'Click Reset Weights and raise α = 0.32 to witness oscillatory overshoot.',
            'Click canvas to add an outlier far off the line and watch squared error pull the fit strongly.'
          ],
          observe: 'Squaring errors makes MSE far more sensitive to single distant outliers than Mean Absolute Error.'
        },
        challenge: {
          title: 'Converge Fit to R² ≥ 0.92',
          description: 'Train Linear Regression via Gradient Descent on a correlated dataset until R² ≥ 0.92 without divergence.',
          checkHint: 'Use moderate learning rate α ≈ 0.05–0.12 and run ≥ 40 gradient steps.',
          targetSummary: 'Converge GD achieving R² ≥ 0.92'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'If you set learning rate α vastly too large during Gradient Descent on a quadratic MSE bowl, what happens to the loss?', options: ['Reaches 0 faster', 'Overshoots the valley and oscillates / diverges exponentially upward', 'Freezes at initial weights', 'Becomes negative'], correctIndex: 1, explanation: 'Large steps jump higher up the opposite wall each iteration.', wrongExplanations: ['Too-large α overshoots optimal step.', 'Zero α freezes.', 'Squared loss is always ≥ 0.'] },
        { type: 'conceptual', prompt: 'Why is Linear Regression’s MSE loss surface guaranteed to have zero trapped local minima?', options: ['Data is always linear', 'MSE is strictly convex (bowl-shaped) with respect to weights w and b', 'Learning rate shrinks automatically', 'Bias cancels error'], correctIndex: 1, explanation: 'Linear predictions yield a quadratic positive-semidefinite Hessian, creating one global bowl.', wrongExplanations: ['Convexity holds even on noisy non-linear clouds.', 'Convexity is geometric.', 'Convexity governs w and b together.'] },
        { type: 'formula', prompt: 'At exact optimum (w*, b*), what does the gradient vector (∂MSE/∂w, ∂MSE/∂b) equal?', options: ['(1, 1)', '(0, 0)', '(w*, b*)', '∞'], correctIndex: 1, explanation: 'At the bottom of the smooth convex bowl, slope vanishes in every parameter direction.', wrongExplanations: ['Nonzero gradient means still descending.', 'Gradient vanishes at minimum.', 'Smooth polynomial bowl.'] },
        { type: 'multiple_choice', prompt: 'Compared to Mean Absolute Error (MAE), Mean Squared Error (MSE) reacts to a single extreme outlier point by:', options: ['Ignoring it', 'Penalizing it much more heavily because error is squared (10² = 100 vs 10)', 'Dividing by zero', 'Removing it'], correctIndex: 1, explanation: 'Squaring amplifies large residual gaps quadratically.', wrongExplanations: ['MSE pulls sharply toward outliers.', 'Well-defined.', 'Never deletes data automatically.'] },
        { type: 'scenario', prompt: 'Feature 1 ranges [0, 1] while Feature 2 ranges [0, 100,000]. Why does standardizing both to mean 0, std 1 speed up Gradient Descent dramatically?', options: ['Deletes Feature 2', 'Turns elongated canyon contours into nearly circular bowls so gradient points straight toward the minimum', 'Reduces dataset size', 'Eliminates bias b'], correctIndex: 1, explanation: 'Feature scaling conditions the Hessian so one unified learning rate steps fast in every dimension.', wrongExplanations: ['Both features remain informative.', 'Same sample count.', 'Bias still shifts intercepts.'] }
      ]
    },
    {
      id: 'ai-02', simId: 'ai-02-logreg', code: 'AI-02',
      title: 'Logistic Regression',
      topicName: 'Sigmoid Probabilities & Binary Cross-Entropy',
      shortDescription: 'Place two-class points and adjust weights/decision threshold to bend the S-shaped sigmoid probability surface and binary boundary.',
      academicLevel: 'Undergraduate', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Sigmoid & Decision Boundary Lab', is3D: false, motif: 'neural',
      cover: '#ec3d8c', spine: '#bf2a6c', endpaper: '#ffe066',
      keywords: ['logistic regression', 'sigmoid', 'cross entropy', 'classification', 'decision boundary', 'probability'],
      edu: {
        intro: 'Despite its name, Logistic Regression is a linear binary classifier that squashes raw scores z = w·x + b through the smooth Sigmoid function σ(z) ∈ (0, 1) to predict class probabilities.',
        objectives: [
          'Interpret Sigmoid σ(z) = 1/(1 + e^{−z}) mapping (−∞, +∞) cleanly into (0, 1) probability.',
          'Observe why Binary Cross-Entropy loss penalizes confident wrong predictions severely while keeping gradients strong.',
          'Plot the linear 50% decision boundary w₁x₁ + w₂x₂ + b = 0 and inspect precision-recall threshold tuning.'
        ],
        concept: 'Fitting straight linear regression to 0/1 labels outputs absurd predictions like −0.4 or +1.8 and fails under outliers. Sigmoid compresses extreme scores asymptotically near 0 and 1, while log-loss trains a clean separating hyperplane.',
        definitions: [
          { term: 'Sigmoid σ(z)', def: 'Logistic curve 1 / (1 + e^{−z}); equals 0.50 at z = 0.' },
          { term: 'Binary Cross-Entropy', def: 'Log-loss −[y log(p) + (1−y) log(1−p)] convexly driving calibrated probabilities.' },
          { term: 'Decision Boundary', def: 'Hyperplane w·x + b = 0 (or threshold τ) partitioning predicted classes.' }
        ],
        formula: 'p = σ(w₁x₁ + w₂x₂ + b) = 1 / (1 + e^{−z})   |   L = −[y ln p + (1−y) ln(1−p)]',
        variables: [
          { symbol: 'w₁, w₂, b', name: 'Weights / Train', unit: 'auto / manual', meaning: 'Run log-loss training or tune directly' },
          { symbol: 'Threshold τ', name: 'Cutoff prob', unit: '0.1–0.9', meaning: 'Predict 1 when p ≥ τ' }
        ],
        units: 'Probability [0, 1], Cross-Entropy Loss, Accuracy %',
        workedExample: {
          problem: 'A spam filter computes logit z = 2.0 for an email that is actually NOT spam (y = 0). Find predicted probability p and log-loss.',
          steps: [
            'p = 1 / (1 + e^{−2}) = 1 / (1 + 0.1353) = 0.8808 (88.1% confidence it’s spam!).',
            'Loss = −ln(1 − 0.8808) = −ln(0.1192) = 2.127 (heavy penalty for confident error!).'
          ],
          answer: 'p = 0.881, Binary Cross-Entropy = 2.13'
        },
        realWorld: ['Medical disease risk scoring & credit default probability', 'Click-through-rate (CTR) ad ranking calibration', 'Final output neuron of every binary neural classifier'],
        mistakes: ['Using MSE loss on sigmoid outputs — MSE creates flat saturated non-convex plateaus stalling gradients, whereas Cross-Entropy stays strictly convex!', 'Always leaving decision cutoff fixed at 0.50 on imbalanced problems like cancer screening or fraud!'],
        levels: {
          beginner: 'Watch red and blue points separate cleanly across the crisp 50% probability line.',
          intermediate: 'Train Logistic Regression via gradient descent watching Binary Cross-Entropy drop smoothly.',
          advanced: 'Adjust cutoff threshold τ from 0.5 to 0.2 or 0.8 inspecting Precision vs Recall trade-offs.'
        },
        guidedExperiment: {
          goal: 'Train a crisp separator and observe confidence gradient coloring.',
          steps: [
            'Click to add extra Class A (left) and Class B (right) points, then press Train Classifier.',
            'Watch the decision line rotate cleanly between classes while heatmap shades p ∈ (0, 1).',
            'Slide Cutoff Threshold τ toward 0.80 and observe the high-confidence decision boundary shift.'
          ],
          observe: 'Points far perpendicular to the hyperplane approach 0% or 100% probability exponentially.'
        },
        challenge: {
          title: 'Separate Classes to ≥ 95% Accuracy',
          description: 'Train the logistic classifier until classification accuracy reaches ≥ 95% and Binary Cross-Entropy drops below 0.25.',
          checkHint: 'Press Train Classifier on the 2-class cloud and let gradient steps converge.',
          targetSummary: 'Reach ≥ 95% accuracy with BCE loss < 0.25'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is σ(0), the Sigmoid output right on the decision boundary w·x + b = 0?', options: ['0', '0.5', '1', 'e'], correctIndex: 1, explanation: '1 / (1 + e⁰) = 1 / (1 + 1) = 0.50.', wrongExplanations: ['Occurs as z → −∞.', 'Occurs as z → +∞.', 'e ≈ 2.718 exceeds 1.'] },
        { type: 'conceptual', prompt: 'Why is Binary Cross-Entropy strongly preferred over MSE when training Sigmoid logistic regression?', options: ['Cross-Entropy stays convex and produces strong gradients proportional to (p − y) even when confident and wrong', 'MSE cannot handle binary labels', 'Cross-Entropy is faster to type', 'MSE turns probabilities negative'], correctIndex: 0, explanation: 'Derivative of log-loss with sigmoid simplifies cleanly to (σ(z) − y)x without vanishing sigmoid-derivative flat spots!', wrongExplanations: ['MSE runs mathematically but creates non-convex vanishing plateaus.', 'Simpler gradient cancellation.', 'Squared error stays ≥ 0.'] },
        { type: 'prediction', prompt: 'A single Logistic Regression model can perfectly separate which dataset?', options: ['Concentric bullseye rings', 'XOR checkerboard', 'Any linearly separable 2-class dataset', 'Spiral arms'], correctIndex: 2, explanation: 'w·x + b = 0 draws a single straight hyperplane, solving linearly separable problems cleanly.', wrongExplanations: ['Circles need nonlinear/kernel features.', 'XOR requires hidden layers or interaction terms.', 'Spirals need nonlinear boundaries.'] },
        { type: 'multiple_choice', prompt: 'Increasing positive weight magnitude ||w|| (e.g., multiplying w and b by 5) without changing direction does what to the decision boundary?', options: ['Moves line away from origin', 'Keeps the 50% boundary line at the EXACT same position while making transition much steeper/sharper', 'Rotates line 90°', 'Destroys accuracy'], correctIndex: 1, explanation: '5(w·x + b) = 0 has the exact same zero-crossing line, only steeper logits!', wrongExplanations: ['Ratio −b/||w|| stays constant.', 'Direction w/||w|| unchanged.', 'Sharper logits raise confidence.'] },
        { type: 'scenario', prompt: 'A fraud detector outputs calibrated probabilities p. To catch 99% of dangerous fraud cases (high Recall) even if more benign alerts fire, how adjust cutoff τ?', options: ['Raise τ from 0.5 to 0.9', 'Lower τ from 0.5 to 0.15', 'Set τ = 1.0', 'Delete negative weights'], correctIndex: 1, explanation: 'Lowering threshold flags even moderately suspicious transactions (boosting Recall at lower Precision).', wrongExplanations: ['0.9 misses borderline fraud!', '1.0 catches nothing.', 'Ruins model calibration.'] }
      ]
    },
    {
      id: 'ai-03', simId: 'ai-03-knn', code: 'AI-03',
      title: 'K-Nearest Neighbors',
      topicName: 'Non-Parametric Voronoi Voting & Bias-Variance',
      shortDescription: 'Click anywhere on a 2D multi-class field to draw the K-nearest circle, watch distance neighbors vote, and render live K-NN regions.',
      academicLevel: 'Undergraduate', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Interactive Voronoi & K-NN Lab', is3D: false, motif: 'matrix',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#d7ff3a',
      keywords: ['knn', 'nearest neighbors', 'euclidean', 'manhattan', 'bias variance', 'voronoi', 'classification'],
      edu: {
        intro: 'K-Nearest Neighbors (K-NN) is a lazy non-parametric learner that stores training samples directly and classifies any new query point by majority vote among its K closest neighbors.',
        objectives: [
          'Observe how K = 1 creates jagged overfitting islands around noise while large K smooths boundaries (Bias–Variance trade-off).',
          'Compare Euclidean L2 vs Manhattan L1 distance metrics on decision boundary shapes.',
          'Understand why K-NN requires zero training phase yet scales linearly O(n·d) at inference without spatial trees.'
        ],
        concept: 'Small K (like K=1) achieves 100% training accuracy by memorizing every stray outlier, yet generalizes poorly. Raising K smooths boundary curves via neighborhood consensus — until too large a K underfits into global majority dominance.',
        definitions: [
          { term: 'Non-Parametric', def: 'Makes no rigid linear or parametric assumptions about boundary shape.' },
          { term: 'Euclidean vs Manhattan', def: 'L2 straight-line √(Δx²+Δy²) vs L1 grid distance |Δx|+|Δy|.' },
          { term: 'Bias–Variance Trade-off', def: 'Low K = high variance (overfit); high K = high bias (over-smooth).' }
        ],
        formula: 'd_L2(x, q) = √ Σ (x_i − q_i)²   |   ŷ(q) = mode( y_j : j ∈ N_K(q) )',
        variables: [
          { symbol: 'K', name: 'Neighbors', unit: '1–15 (odd)', meaning: 'Number of voting neighbors' },
          { symbol: 'Metric', name: 'Distance', unit: 'Euclidean / Manhattan', meaning: 'L2 vs L1 geometry' },
          { symbol: 'Query', name: 'Hover / Click', unit: '2D probe', meaning: 'Move probe dot across field!' }
        ],
        units: 'Distance, Vote fraction, Accuracy %',
        workedExample: {
          problem: 'Query Q=(3, 4) checks 3 nearest neighbors: A(3, 3) Red, B(4, 4) Blue, C(3, 6) Red. Predict class with K=3.',
          steps: [
            'Distances: d(Q, A) = 1.0 (Red), d(Q, B) = 1.0 (Blue), d(Q, C) = 2.0 (Red).',
            'Vote among top 3: Red = 2, Blue = 1 → Predicted class: Red (66.7% confidence).'
          ],
          answer: 'Red (2 vs 1 vote)'
        },
        realWorld: ['Content-based item similarity & collaborative filtering recommendations', 'Vector similarity RAG retrieval (approximate nearest neighbors / HNSW)', 'Anomaly detection via distance to K-th neighbor'],
        mistakes: ['Running K-NN on unnormalized features — one wide scale (Salary $100k vs Age 30) completely hijacks distance!', 'Using even K on binary tasks creating frequent 50-50 tie votes!'],
        levels: {
          beginner: 'Hover anywhere to draw the glowing radar circle catching K closest colored dots to vote!',
          intermediate: 'Toggle K = 1 vs K = 9 on noisy nonlinear spirals/moons to watch islands smooth away.',
          advanced: 'Switch Euclidean L2 vs Manhattan L1 noticing sharp 45° diamond facets appear in L1 regions.'
        },
        guidedExperiment: {
          goal: 'Observe Bias–Variance smoothing from K=1 to K=11 and L1 vs L2 metrics.',
          steps: [
            'Set K = 1 on noisy Two-Moons data and inspect isolated overfitting pockets.',
            'Raise K to 5 then 11 watching decision regions smooth into clean nonlinear arcs.',
            'Switch Distance Metric to Manhattan (L1) and inspect diamond-angled regional borders.'
          ],
          observe: 'K acts as a spatial smoothing knob directly controlling model complexity.'
        },
        challenge: {
          title: 'Smooth Out Noisy Overfitting',
          description: 'On the noisy dataset, eliminate isolated single-point pockets by selecting an odd K ≥ 5 achieving smooth boundary consensus.',
          checkHint: 'Set K = 5 or 7 (odd) and probe near noisy overlap points.',
          targetSummary: 'Inspect smooth K ≥ 5 odd neighborhood decision map'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'What happens to training-set accuracy vs noisy test generalization when you choose K = 1 in K-NN?', options: ['0% train accuracy', '100% train accuracy (every point is its own nearest neighbor!), yet sensitive to noisy outliers (high variance)', 'High bias underfit', 'Linear boundary'], correctIndex: 1, explanation: 'K=1 memorizes every training point including noise labels.', wrongExplanations: ['A point is distance 0 from itself, giving 100% train score.', 'Low K has low bias, high variance.', 'K-NN with K=1 forms polygonal Voronoi cells.'] },
        { type: 'conceptual', prompt: 'Why is feature scaling (standardization) mandatory before computing K-NN Euclidean distances?', options: ['To prevent negative coordinates', 'Otherwise unscaled large-range features (e.g. meters vs kilometers) dominate distance and ignore informative small-scale features', 'To reduce K to 1', 'K-NN fails on floats'], correctIndex: 1, explanation: 'Unnormalized units arbitrarily skew Euclidean radii.', wrongExplanations: ['Negatives square safely.', 'K stays chosen separately.', 'Floats work natively.'] },
        { type: 'multiple_choice', prompt: 'Using an EVEN value like K = 4 in binary K-NN classification introduces what minor nuisance?', options: ['Infinite loop', 'Frequent 2-vs-2 vote ties requiring tie-breaking rules', 'Distance becomes negative', 'Slower sorting'], correctIndex: 1, explanation: 'Odd K prevents exact 50/50 split ties in binary classes.', wrongExplanations: ['Always terminates.', 'Distances ≥ 0.', 'Same complexity.'] },
        { type: 'formula', prompt: 'What is the brute-force prediction time complexity per query point over N training points in D dimensions?', options: ['O(1)', 'O(log N)', 'O(N · D)', 'O(N²)'], correctIndex: 2, explanation: 'Must measure D-dimensional distance to all N stored training vectors unless indexed by KD-Tree/HNSW.', wrongExplanations: ['No learned summary weights exist.', 'Brute force scans N items.', 'No pairwise N² needed at query.'] },
        { type: 'scenario', prompt: 'What happens to K-NN in 1,000+ high dimensions ("Curse of Dimensionality")?', options: ['K-NN speeds up exponentially', 'Data grows ultra-sparse and distances between nearest and farthest neighbors concentrate to nearly equal values, degrading accuracy', 'All points collapse to origin', 'K becomes infinite'], correctIndex: 1, explanation: 'High-dimensional volume spreads samples so far apart that "nearest" loses local meaning without dimensionality reduction.', wrongExplanations: ['Inference slows with D.', 'Distance concentration cripples raw Euclidean nearest-neighbor intuition.', 'Finite K.'] }
      ]
    },
    {
      id: 'ai-04', simId: 'ai-04-kmeans', code: 'AI-04',
      title: 'K-Means Clustering',
      topicName: 'Unsupervised Centroids, Lloyd’s Steps & Inertia',
      shortDescription: 'Step through Assignment and Centroid Update iterations of Lloyd’s algorithm, tracking Voronoi cells and SSE inertia decay.',
      academicLevel: 'Undergraduate', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Lloyd Centroid & Inertia Lab', is3D: false, motif: 'orbit',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['kmeans', 'clustering', 'unsupervised learning', 'centroid', 'voronoi', 'elbow method', 'inertia'],
      edu: {
        intro: 'K-Means is a foundational unsupervised clustering algorithm partitioning unlabeled data into K compact groups by alternating point-to-centroid assignment and mean updates.',
        objectives: [
          'Trace Lloyd’s two alternating steps: Assign points to nearest centroid; Recompute centroid as cluster mean.',
          'Monitor monotone Within-Cluster Sum of Squares (WCSS / Inertia) decrease until convergence.',
          'Diagnose bad random centroid local minima vs K-Means++ smart initialization and Elbow K-selection.'
        ],
        concept: 'Unlike supervised classifiers, K-Means sees ZERO labels. Each update strictly lowers (or leaves unchanged) total squared distance to centroids, guaranteeing convergence in finite steps — though non-spherical moons or poor initial seeds can trap suboptimal splits.',
        definitions: [
          { term: 'Centroid (μ_k)', def: 'Arithmetic mean vector of all points assigned to cluster k.' },
          { term: 'Inertia (WCSS)', def: 'Sum of squared distances Σ ||x_i − μ_{c(i)}||² measuring cluster compactness.' },
          { term: 'Elbow Method', def: 'Plotting Inertia vs K to locate the bend where extra clusters stop adding steep gains.' }
        ],
        formula: 'c_i = argmin_k ||x_i − μ_k||²   |   μ_k = (1/|C_k|) Σ_{x ∈ C_k} x',
        variables: [
          { symbol: 'K', name: 'Clusters', unit: '2–6', meaning: 'Number of centroids' },
          { symbol: 'Dataset', name: 'Geometry', unit: 'Blobs / Ring / Anisotropic', meaning: 'Compare spherical vs non-convex shapes' },
          { symbol: 'Step / Run', name: 'Lloyd Step', unit: 'controls', meaning: 'Watch Assign & Update alternately' }
        ],
        units: 'Inertia (SSE), Iterations',
        workedExample: {
          problem: 'Cluster 1D points {2, 4, 10, 12} with K = 2 starting at μ₁ = 3, μ₂ = 11.',
          steps: [
            'Assign: {2, 4} closer to 3; {10, 12} closer to 11.',
            'Update means: μ₁ = (2+4)/2 = 3; μ₂ = (10+12)/2 = 11 (converged!).',
            'Inertia = (2−3)² + (4−3)² + (10−11)² + (12−11)² = 4.'
          ],
          answer: 'Clusters {2,4} and {10,12}, Inertia = 4'
        },
        realWorld: ['Image color palette quantization (compressing millions of RGB colors to K=16)', 'Customer behavioral segmentation in marketing analytics', 'Anchor-box clustering in object detection'],
        mistakes: ['Applying K-Means blindly to concentric rings or crescent moons — Euclidean spherical Voronoi borders split rings right down the middle!', 'Forgetting Inertia ALWAYS drops as K increases (hits 0 at K = N!), so never minimize raw Inertia alone to pick K!'],
        levels: {
          beginner: 'Watch colorful star centroids walk step-by-step into the center of each dot cloud.',
          intermediate: 'Step manually Assign → Update → Assign watching Voronoi polygons shift smoothly until Inertia freezes.',
          advanced: 'Switch Dataset to Concentric Rings to witness K-Means geometric limitation vs spectral/DBSCAN.'
        },
        guidedExperiment: {
          goal: 'Observe guaranteed Inertia drop and test K-Means failure on concentric rings.',
          steps: [
            'Set Blobs preset, K = 4, and click Step repeatedly watching Assign then Update phases until converged.',
            'Switch Dataset to Concentric Rings and observe K-Means slice rings radially instead of separating inner vs outer!',
            'Try K = 2 vs K = 4 vs K = 6 on 4 Blobs observing the Elbow drop in Inertia.'
          ],
          observe: 'Inertia shrinks monotonically on every iteration until zero points change cluster.'
        },
        challenge: {
          title: 'Converge 4 Gaussian Blobs Cleanly',
          description: 'Run K-Means with K = 4 on the 4-Blob cloud until centroids stabilize (0 reassignments) at low inertia.',
          checkHint: 'Select 4 Blobs, K = 4, and click Run/Step until Converged.',
          targetSummary: 'Converge K=4 centroids on 4-Blob dataset'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'In Lloyd’s K-Means algorithm, what happens immediately after assigning every point to its nearest centroid?', options: ['Points move toward centroids', 'Each centroid moves to the arithmetic mean position of all points assigned to it', 'K increases by 1', 'Outliers are deleted'], correctIndex: 1, explanation: 'The mean vector minimizes sum of squared Euclidean deviations within each cluster.', wrongExplanations: ['Data stays fixed; centroids update.', 'K is fixed hyperparameter.', 'K-Means keeps all points.'] },
        { type: 'prediction', prompt: 'If you run K-Means on the SAME 100 points setting K = 100 instead of K = 4, what happens to total WCSS Inertia?', options: ['Explodes to infinity', 'Drops all the way to 0 (every point becomes its own centroid!)', 'Stays identical', 'Becomes negative'], correctIndex: 1, explanation: 'More clusters always shrink within-cluster distance, reaching 0 at K=N (which is why we use Elbow/Silhouette!).', wrongExplanations: ['Inertia drops monotonically with K.', 'Drops sharply.', 'Sum of squares is ≥ 0.'] },
        { type: 'multiple_choice', prompt: 'How does K-Means++ improve over naive uniformly random centroid initialization?', options: ['Picks centroids sequentially with probability proportional to D(x)² (spread well apart)', 'Uses K=1 always', 'Sorts points first', 'Skips assignment step'], correctIndex: 0, explanation: 'Spreading initial seeds far apart dramatically cuts bad local minima and iterations.', wrongExplanations: ['Respects chosen K.', 'Independent of order.', 'Uses normal Lloyd steps after init.'] },
        { type: 'scenario', prompt: 'You want to cluster two tightly interleaved crescent-moon shapes or concentric bullseye circles. Why does K-Means struggle?', options: ['Cannot handle > 10 points', 'K-Means enforces convex linear Voronoi hyperplanes assuming roughly round equal-variance blobs', 'Only works on text', 'Always crashes'], correctIndex: 1, explanation: 'Voronoi cells around Euclidean centroids cannot wrap around non-convex rings (use DBSCAN or Spectral clustering!).', wrongExplanations: ['K-Means scales to millions of points easily.', 'Works on any numeric features.', 'Terminates cleanly, just partitions poorly.'] },
        { type: 'formula', prompt: 'Is K-Means guaranteed to converge to the GLOBAL minimum Inertia from any single random seed?', options: ['Yes, always globally optimal', 'No — it converges monotonically to a LOCAL minimum depending on initialization (run multiple restarts!)', 'Never converges', 'Only for K=2'], correctIndex: 1, explanation: 'Non-convex combinatorial assignment has multiple local equilibria; `n_init=10` restarts keeps the best.', wrongExplanations: ['NP-hard to find global optimum in general.', 'Always halts in finite steps.', 'Even K=2 can hit local minima on symmetric layouts.'] }
      ]
    },
    {
      id: 'ai-05', simId: 'ai-05-trees', code: 'AI-05',
      title: 'Decision Trees',
      topicName: 'Gini Impurity, Entropy & Axis-Aligned Splits',
      shortDescription: 'Grow a live Decision Tree across depth 1–5 watching recursive axis-aligned box splits, Gini impurity drops, and the live tree diagram.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'CART Split & Tree Builder Lab', is3D: false, motif: 'tree',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['decision tree', 'gini impurity', 'entropy', 'information gain', 'cart', 'overfitting', 'max depth'],
      edu: {
        intro: 'Decision Trees classify data via crisp, human-readable if-else threshold rules splitting feature space into pure orthogonal rectangles guided by Gini impurity or Information Gain.',
        objectives: [
          'Compute Gini Impurity G = 1 − Σ p_i² and Shannon Entropy H = −Σ p_i log₂ p_i.',
          'Observe how CART picks the exact feature + threshold maximizing impurity reduction.',
          'Diagnose shallow underfitting (depth 1 decision stump) vs deep overfitting (memorizing single noisy dots).'
        ],
        concept: 'A pure node containing 100% one class has Gini = 0 (and Entropy = 0); a 50/50 binary split maximizes impurity (Gini = 0.5, Entropy = 1.0 bit). Each tree depth adds horizontal or vertical partition cuts across the 2D plane.',
        definitions: [
          { term: 'Gini Impurity', def: 'Probability 1 − Σ p_c² of misclassifying a randomly labeled item inside a leaf.' },
          { term: 'Information Gain', def: 'Parent entropy minus weighted average child entropy after a split.' },
          { term: 'Max Depth Pruning', def: 'Capping tree depth to prevent memorizing isolated training noise.' }
        ],
        formula: 'Gini = 1 − Σ p_c²   |   Entropy H = −Σ p_c log₂ p_c   |   ΔG = G_parent − (n_L/n)G_L − (n_R/n)G_R',
        variables: [
          { symbol: 'Max Depth', name: 'Tree Depth', unit: '1–6', meaning: 'Control decision complexity' },
          { symbol: 'Criterion', name: 'Split Rule', unit: 'Gini / Entropy', meaning: 'Impurity function' }
        ],
        units: 'Impurity [0..0.5], Nodes, Train/Val Accuracy %',
        workedExample: {
          problem: 'A node has 6 Red and 4 Blue samples. Split it into Left (5 Red, 0 Blue) and Right (1 Red, 4 Blue). Compute Gini reduction.',
          steps: [
            'Parent Gini = 1 − (0.6² + 0.4²) = 1 − 0.52 = 0.48.',
            'Left Gini = 1 − (1² + 0²) = 0.00 (pure!); Right Gini = 1 − (0.2² + 0.8²) = 0.32.',
            'Weighted Child = 0.5(0) + 0.5(0.32) = 0.16 → Gain = 0.48 − 0.16 = 0.32!'
          ],
          answer: 'Parent 0.48 → Children 0.16 (Gini Gain = 0.32)'
        },
        realWorld: ['Medical triage protocols & banking loan interpretability rules', 'Tabular data champions (XGBoost, LightGBM, Random Forests)', 'Rule extraction for compliance-audited AI decisions'],
        mistakes: ['Growing an unpruned tree until every leaf has 1 sample — gets 100% training score yet memorizes noise completely!', 'Expecting a single axis-aligned Decision Tree to capture a clean 45° diagonal boundary smoothly — it builds a jagged staircase!'],
        levels: {
          beginner: 'Watch horizontal and vertical fences chop the playground into pure red and blue boxes.',
          intermediate: 'Slide Max Depth from 1 (decision stump) up to 6 watching both 2D cuts and tree nodes expand.',
          advanced: 'Inspect train accuracy rising monotonically while held-out validation accuracy peaks around optimal depth 3.'
        },
        guidedExperiment: {
          goal: 'Observe decision stump underfitting, optimal depth 3, and deep overfitting.',
          steps: [
            'Set Max Depth = 1 (single split) on diagonal/spiral data and note high training error.',
            'Increase Max Depth to 3 — observe stair-step approximation capturing the main boundary.',
            'Push Max Depth to 6 and watch tiny isolated razor slices box in individual outliers.'
          ],
          observe: 'Decision trees draw strictly horizontal/vertical splits, requiring staircases for diagonal boundaries.'
        },
        challenge: {
          title: 'Prune for Optimal Validation Accuracy',
          description: 'Find the sweet-spot Max Depth (between 2 and 4) achieving ≥ 88% validation accuracy without carving single-point outlier boxes.',
          checkHint: 'Sweep Max Depth 1→6 comparing Train vs Validation readout.',
          targetSummary: 'Locate validation-optimal Max Depth ∈ [2, 4]'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the Gini Impurity of a node containing 10 Class-A and 10 Class-B samples?', options: ['0.0', '0.25', '0.50', '1.00'], correctIndex: 2, explanation: '1 − (0.5² + 0.5²) = 1 − 0.5 = 0.50 (maximum binary Gini impurity).', wrongExplanations: ['0.0 is completely pure.', '0.25 miscomputed.', '1.00 is binary Entropy, whereas binary Gini caps at 0.50.'] },
        { type: 'conceptual', prompt: 'Why do standard CART decision trees struggle slightly on clean 45° diagonal linear separations compared to Logistic Regression?', options: ['CART uses axis-aligned splits (x_i ≤ t), forcing a jagged staircase approximation', 'CART cannot handle continuous floats', 'Trees cannot make > 2 leaves', 'Gini fails on diagonals'], correctIndex: 0, explanation: 'Orthogonal splits slice perpendicular to single coordinate axes one feature at a time.', wrongExplanations: ['Thresholds handle floats cleanly.', 'Trees grow arbitrary leaves.', 'Gini works fine, just axis-aligned.'] },
        { type: 'prediction', prompt: 'If you allow a Decision Tree unlimited depth and min_samples_leaf = 1 on noisy data, what usually happens?', options: ['Generalizes better', 'Train accuracy hits ~100% while test accuracy drops sharply (overfitting)', 'Gini increases', 'Tree stays depth 1'], correctIndex: 1, explanation: 'Memorizing noisy labels fits variance rather than underlying signal.', wrongExplanations: ['Unpruned deep trees overfit badly.', 'Leaf Gini reaches 0.', 'Splits until pure.'] },
        { type: 'multiple_choice', prompt: 'Is standard feature scaling (z-score normalization) required for a Decision Tree?', options: ['Yes, mandatory', 'No — threshold comparisons x_i ≤ t are strictly invariant to monotonic feature scaling', 'Only for Gini', 'Only for depth > 3'], correctIndex: 1, explanation: 'Multiplying a column by 1,000 leaves rank order and split purity unchanged!', wrongExplanations: ['Unlike K-NN/SVM/GD, trees ignore feature units.', 'Invariant for both Gini and Entropy.', 'Holds at all depths.'] },
        { type: 'scenario', prompt: 'A credit team must explain every single loan rejection to regulators in clear English rules. Why pick a shallow Decision Tree over a deep neural net?', options: ['Trees run slower', 'Each root-to-leaf path translates directly into transparent if-then threshold rules', 'Trees have higher capacity', 'Neural nets cannot classify binary'], correctIndex: 1, explanation: 'White-box rule interpretability makes shallow trees gold-standard in regulated finance/healthcare.', wrongExplanations: ['Trees run in microseconds.', 'Deep nets have higher raw capacity, lower interpretability.', 'Both classify binary.'] }
      ]
    },
    {
      id: 'ai-06', simId: 'ai-06-rf', code: 'AI-06',
      title: 'Random Forest',
      topicName: 'Bagging Ensembles & Variance Reduction',
      shortDescription: 'Aggregate 1 to 25 bootstrapped trees with feature randomness and watch jagged decision staircases average into smooth ensembles.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Bootstrap Ensemble Voting Lab', is3D: false, motif: 'tree',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#d7ff3a',
      keywords: ['random forest', 'bagging', 'bootstrap', 'ensemble', 'oob', 'variance reduction'],
      edu: {
        intro: 'Random Forest turns high-variance individual Decision Trees into a rock-solid, noise-resistant ensemble by averaging many trees trained on random bootstrap resamples and random feature subsets.',
        objectives: [
          'Understand Bootstrap Aggregating (Bagging): sampling N items with replacement leaves ~36.8% Out-of-Bag (OOB) validation data per tree.',
          'Explain why sampling √d candidate features per split decorrelates trees so errors cancel out.',
          'Observe variance smoothing as ensemble tree count M rises from 1 → 25.'
        ],
        concept: 'A single deep tree zigzags wildly around stray points. Averaging M diverse, uncorrelated deep trees shrinks variance by ~1/M without inflating bias — replacing harsh rectangular corners with smooth probability contours.',
        definitions: [
          { term: 'Bootstrap Sample', def: 'Drawing N samples WITH replacement; ~63.2% unique rows appear, ~36.8% become Out-of-Bag.' },
          { term: 'Feature Subsampling', def: 'Restricting each split to a random subset (√d) so dominant features don’t clone identical trees.' },
          { term: 'Bagging', def: 'Bootstrap Aggregating — majority vote / mean probability across parallel trees.' }
        ],
        formula: 'Var(mean of M trees) = ρ σ² + ((1 − ρ)/M) σ²   (decorrelating lowers ρ!)',
        variables: [
          { symbol: 'Trees M', name: 'Forest Size', unit: '1–25', meaning: 'Number of ensemble trees' },
          { symbol: 'Max Depth', name: 'Tree Depth', unit: '2–6', meaning: 'Individual tree flexibility' }
        ],
        units: 'OOB / Val Accuracy %, Variance, Trees',
        workedExample: {
          problem: 'If 5 independent classifiers each have 80% accuracy (20% error), find the probability their majority vote (≥3 right) succeeds.',
          steps: [
            'Binomial P(≥3 of 5 right) = C(5,3)(0.8)³(0.2)² + C(5,4)(0.8)⁴(0.2) + (0.8)⁵.',
            '= 10(0.512)(0.04) + 5(0.4096)(0.2) + 0.3277 = 0.2048 + 0.4096 + 0.3277 = 94.2%!'
          ],
          answer: 'Single 80% accuracy leaps to 94.2% ensemble accuracy!'
        },
        realWorld: ['Fraud detection & tabular medical prognosis baselines', 'Remote-sensing satellite land-cover classification', 'Built-in feature importance ranking across messy real tables'],
        mistakes: ['Thinking adding 10,000 trees to a Random Forest eventually causes overfitting — bagging ONLY reduces variance, so generalization error plateaus safely instead of blowing up!', 'Omitting random feature selection (`max_features`) — if one super-strong feature always wins the root split, every bagged tree looks identical (high ρ correlation)!'],
        levels: {
          beginner: 'Wisdom of the crowd: one weird tree makes noisy guesses, while 20 diverse trees vote smoothly together.',
          intermediate: 'Compare single tree (M=1) jagged overfitting vs M=20 smooth confidence probability map.',
          advanced: 'Inspect Out-of-Bag (~36.8%) free internal validation accuracy climbing as M grows.'
        },
        guidedExperiment: {
          goal: 'Compare 1 jagged overfitted tree against a 20-tree Random Forest ensemble.',
          steps: [
            'Set Trees M = 1, Depth = 5 and observe jagged overfitting cutouts around noisy dots.',
            'Step Trees up to M = 15 and watch crisp probability contours smooth out outliers cleanly.',
            'Inspect Val / OOB Accuracy climb smoothly above any individual tree.'
          ],
          observe: 'Bagging multiple trees never hurts generalization via overfitting — it strictly stabilizes boundaries.'
        },
        challenge: {
          title: 'Beat Single-Tree Accuracy via Ensemble',
          description: 'Grow a Random Forest (M ≥ 12 trees) exceeding single-tree (M = 1) validation accuracy cleanly.',
          checkHint: 'Inspect M = 1 score first, then raise Trees M ≥ 12.',
          targetSummary: 'Train M ≥ 12 forest beating M=1 validation accuracy'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'In a large dataset of size N, drawing a bootstrap sample of size N WITH replacement skips roughly what percentage of original rows (Out-of-Bag)?', options: ['0%', '36.8% (1/e)', '50%', '63.2%'], correctIndex: 1, explanation: 'lim_{N→∞} (1 − 1/N)^N = 1/e ≈ 36.8% untouched rows form a free validation set!', wrongExplanations: ['Replacement creates duplicates, leaving rows out.', '50% is half.', '63.2% are INCLUDED (1 − 1/e).'] },
        { type: 'conceptual', prompt: 'Why does Random Forest restrict each split to a random √d subset of features instead of checking all d features?', options: ['To save memory only', 'To decorrelate trees so strong features don’t make every tree look identical', 'To increase bias deliberately', 'To sort strings'], correctIndex: 1, explanation: 'Lower inter-tree correlation ρ makes variance averaging far more effective.', wrongExplanations: ['Key purpose is statistical decorrelation.', 'Slight tree bias is tiny trade for massive variance drop.', 'Unrelated.'] },
        { type: 'prediction', prompt: 'Unlike adding boosting rounds in Gradient Boosting, increasing the number of trees M in a Random Forest from 100 to 5,000:', options: ['Severely overfits test data', 'Does NOT overfit; test error stabilizes asymptotically', 'Turns trees linear', 'Makes accuracy 0%'], correctIndex: 1, explanation: 'Breiman’s theorem: bagging averages identically distributed draws, converging smoothly by LLN without overfitting.', wrongExplanations: ['Boosting can overfit if over-iterated; bagging does not.', 'Remains ensemble of trees.', 'Improves or stabilizes.'] },
        { type: 'multiple_choice', prompt: 'Random Forest lowers prediction error primarily by reducing:', options: ['Irreducible noise', 'Variance of deep individual trees', 'Dataset size', 'Number of classes'], correctIndex: 1, explanation: 'Each deep tree already has low bias and high variance; averaging cuts variance cleanly.', wrongExplanations: ['Bayes irreducible noise cannot be beaten.', 'Keeps data size.', 'Preserves classes.'] },
        { type: 'scenario', prompt: 'A single tree gets 76% validation accuracy; an ensemble of 25 diverse trees reaches 89%. What enabled the 13% jump?', options: ['Memorizing test labels', 'Canceling uncorrelated individual mistakes through majority voting', 'Dropping half the dataset', 'Using deeper roots'], correctIndex: 1, explanation: 'Independent error fluctuations cancel under averaging.', wrongExplanations: ['OOB/test stay unseen.', 'Bootstrap keeps N draws.', 'Averaging wins even at same depth.'] }
      ]
    },
    {
      id: 'ai-07', simId: 'ai-07-naivebayes', code: 'AI-07',
      title: 'Naive Bayes',
      topicName: 'Bayes Theorem, Word Likelihoods & Laplace Smoothing',
      shortDescription: 'Inspect Gaussian class contours and test an interactive Spam/Ham Naive Bayes token classifier updating log-posterior odds per word.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Bayesian Posterior & Spam Lab', is3D: false, motif: 'matrix',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['naive bayes', 'bayes theorem', 'posterior', 'prior', 'laplace smoothing', 'spam filter'],
      edu: {
        intro: 'Naive Bayes applies Bayes’ Theorem with the bold simplifying assumption that features are conditionally independent given the class — yielding ultra-fast probabilistic classification.',
        objectives: [
          'Calculate posterior odds P(C|X) ∝ P(C) ∏ P(x_i|C) using log-probabilities to avoid underflow.',
          'Observe why Laplace (+1) smoothing rescues zero-count unseen tokens.',
          'Watch each added token shift posterior Spam vs Ham confidence live.'
        ],
        concept: 'Even though words like "free" and "offer" aren’t truly independent in real English, multiplying per-word likelihoods in log space separates spam from normal mail accurately with tiny datasets and millisecond latency.',
        definitions: [
          { term: 'Prior P(C)', def: 'Baseline probability of a class before observing any features.' },
          { term: 'Likelihood P(x_i|C)', def: 'Probability of seeing token/feature x_i inside documents of class C.' },
          { term: 'Laplace Smoothing (+α)', def: 'Adding pseudo-count α=1 so unseen words never zero-out the entire product.' }
        ],
        formula: 'P(C|x₁…x_n) ∝ P(C) ∏ P(x_i|C)   |   P_smooth(w|C) = (count(w,C) + 1) / (N_C + |V|)',
        variables: [
          { symbol: 'Message', name: 'Text Input', unit: 'editable tokens', meaning: 'Type email words or test presets' },
          { symbol: 'α', name: 'Laplace α', unit: '0 or 1', meaning: 'Toggle +1 smoothing to see unseen-word effect' }
        ],
        units: 'Posterior Probability %, Log-Likelihoods',
        workedExample: {
          problem: 'Spam prior = 0.4, Ham prior = 0.6. Word "prize" appears in 25% of Spam vs 1% of Ham; "meeting" in 2% of Spam vs 30% of Ham. Classify "meeting prize".',
          steps: [
            'Score(Spam) ∝ 0.4 × 0.02 × 0.25 = 0.0020.',
            'Score(Ham) ∝ 0.6 × 0.30 × 0.01 = 0.0018.',
            'Normalize: P(Spam) = 0.0020 / 0.0038 = 52.6% (barely Spam!).'
          ],
          answer: 'P(Spam) = 52.6%, P(Ham) = 47.4%'
        },
        realWorld: ['Classic email spam filtering & sentiment analysis baselines', 'Fast real-time document topic routing', 'Medical Bayesian symptom triage models'],
        mistakes: ['Multiplying 500 tiny probabilities directly in floating-point instead of summing log P(x_i|C) — raw products underflow to exact 0.0!', 'Omitting Laplace smoothing (α=0) — one single typo or unseen word multiplies the entire class likelihood by 0!'],
        levels: {
          beginner: 'Watch each word push the live probability scale toward Spam or Normal Email.',
          intermediate: 'Test toggling Laplace α = 0 vs α = 1 with an unknown rare word like "quantum" to witness zero-probability collapse.',
          advanced: 'Inspect additive log-odds contribution log P(w|Spam) − log P(w|Ham) per token.'
        },
        guidedExperiment: {
          goal: 'Observe per-word log-odds updates and test Laplace smoothing rescue.',
          steps: [
            'Type "urgent free invoice prize" and watch per-token Spam log-odds push posterior > 95%.',
            'Append "meeting schedule project report" watching Ham tokens pull odds back.',
            'Insert an unseen word with Smoothing α = 0 vs α = 1 to verify Laplace protection.'
          ],
          observe: 'Summing log-probabilities prevents floating-point underflow while revealing exactly which word swayed the decision.'
        },
        challenge: {
          title: 'Craft a High-Confidence Spam & Flip via Ham Evidence',
          description: 'Compose a token sequence reaching > 90% Spam posterior, and verify Laplace smoothing α = 1 keeps an unseen word nonzero.',
          checkHint: 'Include strong spam tokens like "free", "prize", "urgent", "win" with α = 1.',
          targetSummary: 'Reach > 90% Spam with Laplace smoothing active'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What specifically makes Naive Bayes "naive"?', options: ['Cannot classify > 2 labels', 'Assumes all input features are conditionally independent given the class label', 'Uses zero priors', 'Ignores counts'], correctIndex: 1, explanation: 'Conditional independence lets joint P(x₁…x_d|C) factor neatly into ∏ P(x_i|C).', wrongExplanations: ['Handles arbitrary multiclass seamlessly.', 'Includes class priors P(C).', 'Counts tokens/stats directly.'] },
        { type: 'prediction', prompt: 'Without Laplace smoothing (α=0), what happens if a new test email contains ONE word never seen in Spam training data?', options: ['Ignores the word', 'P(unseen|Spam) = 0 wipes out the entire Spam product to 0 regardless of 10 other spam words!', 'Gives 50%', 'Doubles Ham score'], correctIndex: 1, explanation: 'Multiplying anything by zero equals zero, completely breaking classification.', wrongExplanations: ['Only Laplace prevents zero wipeout.', 'Becomes 0/0 if unseen in both classes!', 'No doubling.'] },
        { type: 'multiple_choice', prompt: 'Why do real Naive Bayes implementations compute log P(C) + Σ log P(x_i|C) instead of raw products?', options: ['Faster addition AND prevents floating-point underflow on long documents', 'Changes winning class', 'Removes priors', 'Avoids negative numbers'], correctIndex: 0, explanation: 'Multiplying hundreds of 0.001 probabilities underflows IEEE-754 floats to 0.0; log sums stay cleanly finite.', wrongExplanations: ['Log is strictly monotonic so argmax stays identical.', 'Keeps log P(C).', 'Logs of probabilities are negative!'] },
        { type: 'formula', prompt: 'Given P(C)=0.2, P(w|C)=0.5, P(w|¬C)=0.1, what is exact posterior P(C|w)?', options: ['0.50', '0.556', '0.20', '0.80'], correctIndex: 1, explanation: '(0.2×0.5) / [0.2×0.5 + 0.8×0.1] = 0.10 / 0.18 = 5/9 ≈ 0.556.', wrongExplanations: ['Missed unequal priors 0.2 vs 0.8.', 'Prior alone is 0.2.', '0.80 overestimates.'] },
        { type: 'scenario', prompt: 'Suppose P(x|Spam) is identical to P(x|Ham) for word "the". Including "the" changes the posterior ratio P(Spam|doc)/P(Ham|doc) by:', options: ['Zero change (ratio factor = 1)', '10×', 'Flips sign', 'Halves'], correctIndex: 0, explanation: 'Equal likelihoods cancel in Bayes normalization.', wrongExplanations: ['P(the|Spam)/P(the|Ham) = 1.', 'Positive probabilities never flip.', 'Unchanged.'] }
      ]
    },
    {
      id: 'ai-08', simId: 'ai-08-svm', code: 'AI-08',
      title: 'Support Vector Machines',
      topicName: 'Maximum Margin, Support Vectors & RBF Kernel Trick',
      shortDescription: 'Maximize separating margin width 2/||w|| with highlighted Support Vectors, slack C, and nonlinear RBF Gaussian kernel boundaries.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Maximum Margin & RBF Kernel Lab', is3D: false, motif: 'circle',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['svm', 'support vector machine', 'margin', 'kernel trick', 'rbf', 'slack c', 'hyperplane'],
      edu: {
        intro: 'Support Vector Machines find the widest possible street (maximum margin) separating classes — relying purely on the critical boundary points called Support Vectors and bending cleanly around curved data via the Kernel Trick.',
        objectives: [
          'Visualize why maximizing margin 2/||w|| boosts generalization over arbitrary separating lines.',
          'Verify that moving non-support-vector interior points leaves the SVM boundary completely unchanged!',
          'Toggle Linear vs RBF Gaussian Kernel (γ) and Soft-Margin penalty C across nonlinear datasets.'
        ],
        concept: 'Instead of averaging every point, SVM anchors its hyperplane solely on the closest opposing boundary points (Support Vectors). With an RBF kernel exp(−γ||x−x′||²), data projects implicitly into infinite dimensions to wrap concentric rings cleanly without computing explicit high-D coordinates.',
        definitions: [
          { term: 'Margin Width', def: 'Perpendicular street distance 2 / ||w|| between +1 and −1 gutter hyperplanes.' },
          { term: 'Support Vectors', def: 'The subset of training points sitting on or inside the margin gutters (α_i > 0).' },
          { term: 'Kernel Trick', def: 'Computing dot products K(x, z) in higher space implicitly, e.g. RBF K(x,z) = exp(−γ||x−z||²).' }
        ],
        formula: 'min ½||w||² + C Σ ξ_i   |   Margin = 2 / ||w||   |   RBF: K(x, z) = exp(−γ||x − z||²)',
        variables: [
          { symbol: 'Kernel', name: 'Kernel Mode', unit: 'Linear / RBF', meaning: 'Switch straight hyperplane vs RBF curve' },
          { symbol: 'C', name: 'Soft Margin C', unit: '0.2–20', meaning: 'High C = narrow rigid margin; Low C = wide forgiving margin' },
          { symbol: 'γ', name: 'RBF Gamma', unit: '0.3–5.0', meaning: 'Sharp local islands vs smooth RBF hills' }
        ],
        units: 'Margin Width, Support Vector Count',
        workedExample: {
          problem: 'Hyperplanes are 3x₁ + 4x₂ − 5 = ±1. Find exact street margin width.',
          steps: [
            '||w|| = √(3² + 4²) = 5.',
            'Margin = 2 / ||w|| = 2 / 5 = 0.40 units.'
          ],
          answer: 'Margin width = 0.40 units'
        },
        realWorld: ['Bioinformatics gene-expression & protein classification (high-D small-N)', 'Handwritten digit & early pedestrian HOG-SVM vision', 'Text categorization in high-dimensional sparse TF-IDF spaces'],
        mistakes: ['Setting both C and γ massive in RBF SVM — creates tiny pinpoint circles memorizing every single outlier!', 'Thinking ALL training points affect the linear SVM line — deleting points strictly outside the gutter moves the decision boundary by 0.00!'],
        levels: {
          beginner: 'Imagine parking the widest possible two-lane road between red and blue houses — only houses touching the curb count!',
          intermediate: 'Adjust soft-margin C on overlapping clouds watching margin width widen vs narrow.',
          advanced: 'Switch to Rings/Moons dataset with RBF Kernel and vary γ to watch islands merge smoothly.'
        },
        guidedExperiment: {
          goal: 'Compare Linear vs RBF Kernel on concentric rings and tune C/γ.',
          steps: [
            'Load Linearly Separable blobs in Linear mode; inspect highlighted Support Vectors along dashed ±1 gutters.',
            'Switch Dataset to Concentric Rings in Linear mode (stuck near 50%!).',
            'Switch Kernel to RBF (γ = 1.5, C = 5) and watch closed circular boundary wrap cleanly around the inner core.'
          ],
          observe: 'The RBF kernel solves circular non-linear separation effortlessly with just a few boundary support vectors.'
        },
        challenge: {
          title: 'Solve Non-Linear Rings via RBF Kernel',
          description: 'Classify the Concentric Rings dataset to ≥ 94% accuracy using the RBF Kernel.',
          checkHint: 'Switch Dataset = Rings, Kernel = RBF, and tune γ ≈ 1.0–2.5, C ≥ 2.',
          targetSummary: 'Reach ≥ 94% accuracy on Rings using RBF Kernel'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'In a hard-margin Linear SVM, if you delete a training point that lies far outside the dashed margin gutters, the decision hyperplane:', options: ['Shifts noticeably away', 'Remains 100% unchanged', 'Collapses to zero', 'Turns curved'], correctIndex: 1, explanation: 'Only Support Vectors (with nonzero dual weights α_i > 0) determine w and b.', wrongExplanations: ['Non-support interior points have α_i = 0.', 'Support vectors still lock the street.', 'Linear kernel stays flat.'] },
        { type: 'formula', prompt: 'Given separating hyperplane weight vector w = (6, 8) and bias b = −2, what is the full margin width 2 / ||w||?', options: ['0.10', '0.20', '2.00', '10.0'], correctIndex: 1, explanation: '||w|| = √(6² + 8²) = 10 → Margin = 2 / 10 = 0.20.', wrongExplanations: ['0.10 is half-margin 1/||w||.', 'Forgot norm division.', '10 is ||w||.'] },
        { type: 'prediction', prompt: 'Raising soft-margin penalty C from 0.1 to 1,000 on noisy overlapping data causes the SVM to:', options: ['Widen the margin ignoring outliers', 'Shrink the margin fighting hard to classify every noisy training point (risking overfitting)', 'Switch to K-Means', 'Drop support vectors to zero'], correctIndex: 1, explanation: 'Large C heavily penalizes slack errors ξ_i, forcing a tight, low-margin fit.', wrongExplanations: ['Small C widens the margin.', 'Still SVM.', 'Needs support vectors.'] },
        { type: 'multiple_choice', prompt: 'In an RBF kernel K(x, z) = exp(−γ ||x − z||²), setting γ extremely large causes each support vector’s influence radius to:', options: ['Cover the whole plane smoothly', 'Shrink into tiny spiky overfitting islands around individual points', 'Turn strictly linear', 'Vanish to 0'], correctIndex: 1, explanation: 'Large γ makes exp(−γ d²) drop rapidly to zero right next to each training point.', wrongExplanations: ['Small γ gives broad smooth hills.', 'Large γ is super non-linear!', 'At x=z, kernel stays 1.'] },
        { type: 'scenario', prompt: 'Why is the "Kernel Trick" computationally valuable when mapping 2D data into infinite-dimensional RBF space?', options: ['Stores infinite arrays in RAM', 'Evaluates inner products ⟨φ(x), φ(z)⟩ directly via a fast scalar formula K(x, z) without ever forming φ(x)', 'Deletes dimensions', 'Runs in O(1) per dataset'], correctIndex: 1, explanation: 'Dual SVM optimization only needs pairwise similarities K(x_i, x_j).', wrongExplanations: ['Infinite coordinates cannot be materialized directly.', 'Implicitly works in higher space.', 'Still O(n²–n³) in sample count.'] }
      ]
    },
    {
      id: 'ai-09', simId: 'ai-09-nn-forward', code: 'AI-09',
      title: 'Neural Network Forward Propagation',
      topicName: 'Layers, Weights, Biases & Activation Functions',
      shortDescription: 'Edit layer weights, biases, and activations (ReLU/Sigmoid/Tanh) live watching 2→3→1 signals propagate forward across XOR & nonlinear planes.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Interactive MLP Forward Pass Lab', is3D: false, motif: 'neural',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['neural network', 'forward propagation', 'relu', 'sigmoid', 'tanh', 'xor', 'hidden layer'],
      edu: {
        intro: 'Multi-layer perceptrons compose affine linear transforms W x + b with nonlinear activation functions to carve complex curved decision boundaries that single lines (like XOR) can never solve.',
        objectives: [
          'Trace exact matrix-vector forward math a^(l) = g(W^(l) a^(l−1) + b^(l)) across every neuron.',
          'Understand why removing nonlinear activations collapses ANY 100-layer network into a single linear hyperplane!',
          'Solve classic XOR by combining two hidden hyperplanes inside Layer 1 and merging them in Output.'
        ],
        concept: 'Each hidden neuron draws its own soft half-plane; the output neuron combines hidden activations via AND/OR-like linear weighting — explaining Universal Approximation even with just one hidden layer.',
        definitions: [
          { term: 'Pre-activation (z)', def: 'Weighted sum plus bias: Σ w_ij a_j + b_i.' },
          { term: 'ReLU Activation', def: 'Rectified Linear Unit max(0, z) preventing vanishing positive gradients.' },
          { term: 'Hidden Representation', def: 'Transformed feature coordinates warping nonlinear input space into linearly separable space.' }
        ],
        formula: 'z = W x + b   |   ReLU(z) = max(0, z)   |   σ(z) = 1/(1+e^{−z})   |   tanh(z)',
        variables: [
          { symbol: 'Activation', name: 'Nonlinearity', unit: 'ReLU / Sigmoid / Tanh / Linear', meaning: 'Compare linear collapse vs nonlinear' },
          { symbol: 'Preset', name: 'Solved Task', unit: 'XOR / Circle / Custom', meaning: 'Load pre-solved weights or tweak individual edge weights!' }
        ],
        units: 'Neuron activations, Output prob [0, 1], XOR loss',
        workedExample: {
          problem: 'Verify how a 2→2→1 network solves XOR(x₁, x₂) using hidden neurons h₁ = ReLU(x₁ + x₂ − 0.5) and h₂ = ReLU(x₁ + x₂ − 1.5), y = σ(4(h₁ − 2h₂) − 2).',
          steps: [
            '(0, 0): h₁=0, h₂=0 → z_out = −2 → σ = 0.12 (Class 0).',
            '(1, 0) or (0, 1): h₁=0.5, h₂=0 → z_out = 4(0.5)−2 = 0 (boost weight 8→ +2, σ=0.88 Class 1!).',
            '(1, 1): h₁=1.5, h₂=0.5 → h₁ − 2h₂ = 0.5 → with proper bias, (1,1) drops back to Class 0!'
          ],
          answer: 'Hidden ReLUs fold the plane so (0,1)/(1,0) lift above (0,0) and (1,1)'
        },
        realWorld: ['Image recognition ResNets & Vision Transformers', 'Voice wake-word edge tinyML inference', 'Tabular credit & medical risk deep networks'],
        mistakes: ['Thinking stacking 10 Linear layers (without ReLU/Sigmoid/Tanh) adds expressive power — W₂(W₁x) = (W₂W₁)x is STILL strictly one single straight line!', 'Forgetting bias terms b which anchor hyperplanes away from (0,0).'],
        levels: {
          beginner: 'Watch glowing numbers travel along colored thicker/thinner wires through the middle brain layer.',
          intermediate: 'Toggle Activation = Linear on XOR to witness the curved two-line band collapse instantly into a helpless straight line!',
          advanced: 'Adjust individual weights w_ij and biases interactively watching the live 2D heatmap warp in real time.'
        },
        guidedExperiment: {
          goal: 'Verify Universal Approximation and witness linear-layer collapse on XOR.',
          steps: [
            'Load Solved XOR preset (ReLU/Tanh) and inspect the diagonal band cleanly classifying all 4 XOR corners.',
            'Switch Activation = Linear and watch the multi-layer boundary collapse into one powerless line failing XOR.',
            'Restore Tanh/ReLU and adjust input probe (x₁, x₂) tracing every neuron’s exact arithmetic.'
          ],
          observe: 'Nonlinearity between matrix layers is what unlocks curved and XOR decision surfaces!'
        },
        challenge: {
          title: 'Solve Non-Linear XOR Forward Net',
          description: 'Configure/tune the 2→3→1 network (using nonlinear activation) achieving ≥ 98% accuracy (100% on all 4 XOR quadrants).',
          checkHint: 'Use XOR problem with ReLU/Tanh and either load or adjust hidden weights so (0,1)&(1,0) output > 0.6 while (0,0)&(1,1) output < 0.4.',
          targetSummary: 'Achieve 100% XOR classification accuracy with nonlinear hidden layer'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'If you build a 50-layer neural network using ONLY matrix multiplications W·x + b and ZERO nonlinear activation functions, its decision boundary is equivalent to:', options: ['A 50th-degree polynomial', 'A single-layer linear hyperplane!', 'An RBF kernel', 'A decision tree'], correctIndex: 1, explanation: 'Composition of affine linear maps remains strictly affine linear.', wrongExplanations: ['Requires polynomial/nonlinear activation.', 'Infinite linear layers collapse mathematically.', 'No non-linear decision splits.'] },
        { type: 'prediction', prompt: 'Why did single-layer Perceptrons famously fail on the 2-bit XOR gate?', options: ['Too few inputs', 'XOR corners (0,0), (1,1) vs (0,1), (1,0) are NOT linearly separable by one straight line', 'Perceptrons lack biases', 'XOR uses 3 values'], correctIndex: 1, explanation: 'No straight line can separate diagonal corners of a square.', wrongExplanations: ['2 inputs suffice once a hidden layer exists.', 'Even with bias, 1 line cannot solve XOR.', 'Boolean 0/1.'] },
        { type: 'formula', prompt: 'Compute ReLU(−3.5) and ReLU(+2.4):', options: ['−3.5 and 2.4', '0 and 2.4', '0 and 1', '0.03 and 0.92'], correctIndex: 1, explanation: 'ReLU(z) = max(0, z) clamps negative values to 0 and passes positive values unchanged.', wrongExplanations: ['Negative values clip to 0.', 'Unbounded above zero.', '0.03/0.92 look like sigmoid.'] },
        { type: 'multiple_choice', prompt: 'In a fully connected layer mapping 4 inputs to 5 output neurons (with biases), how many learnable parameters exist?', options: ['9', '20', '25', '24'], correctIndex: 2, explanation: '4 × 5 = 20 weights + 5 biases = 25 parameters.', wrongExplanations: ['9 adds 4+5.', '20 omits biases.', 'Check 4×5 + 5.'] },
        { type: 'scenario', prompt: 'A neuron using ReLU gets pushed by a huge negative gradient so its pre-activation z < 0 for every single training example. What happens next?', options: ['Recovers quickly', '"Dying ReLU": slope is exact 0 for z < 0, so zero gradient ever updates its weights again!', 'Explodes to +∞', 'Turns into sigmoid'], correctIndex: 1, explanation: 'Dead ReLUs never receive updates unless LeakyReLU/GELU allows small negative gradients.', wrongExplanations: ['Zero gradient freezes weights forever.', 'Gradient is 0, not ∞.', 'Activation stays fixed.'] }
      ]
    },
    {
      id: 'ai-10', simId: 'ai-10-backprop', code: 'AI-10',
      title: 'Neural Network Backpropagation',
      topicName: 'Chain Rule Gradients, Vanishing & Live Training',
      shortDescription: 'Train a real 2→4→1 neural network live on Circle, Spiral, or XOR shapes watching decision heatmaps morph, gradients flow backward, and loss drop.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 25, modulesCount: 7, learningLevel: 4.9,
      simulationType: 'Live Backprop Training & Loss Lab', is3D: false, motif: 'neural',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['backpropagation', 'chain rule', 'gradient', 'vanishing gradient', 'loss curve', 'sgd'],
      edu: {
        intro: 'Backpropagation applies the multivariable Calculus Chain Rule backward from the output error to compute exact gradients ∂L/∂w for millions of weights in a single efficient reverse sweep.',
        objectives: [
          'Decompose backpropagation into Forward Pass (save activations) → Loss → Backward Error δ propagation → Weight Update.',
          'Watch a 2→4→1 (or 2→6→1) network carve circular/XOR/spiral decision boundaries live across epochs.',
          'Compare Tanh/ReLU gradient flow vs Sigmoid vanishing gradients.'
        ],
        concept: 'Rather than nudging one weight at a time (O(W²) slow!), backprop reuses intermediate upstream error δ^(l) = ((W^(l+1))^T δ^(l+1)) ⊙ g′(z^(l)), costing only ~2× a forward pass regardless of parameter count.',
        definitions: [
          { term: 'Chain Rule', def: '∂L/∂w = (∂L/∂a) · (∂a/∂z) · (∂z/∂w) propagating error sensitivity backward.' },
          { term: 'Vanishing Gradient', def: 'Shrinking error signal when multiplying many flat sigmoid derivatives (< 0.25) across deep layers.' },
          { term: 'Epoch', def: 'One complete pass through all training examples updating weights.' }
        ],
        formula: 'δ^(L) = ∇_a L ⊙ g′(z^(L))   |   δ^(l) = ((W^(l+1))^T δ^(l+1)) ⊙ g′(z^(l))   |   ∂L/∂W^(l) = δ^(l) (a^(l−1))^T',
        variables: [
          { symbol: 'Dataset', name: 'Shape', unit: 'Circle / XOR / Two-Clusters', meaning: 'Live training target' },
          { symbol: 'LR α', name: 'Learning Rate', unit: '0.02–0.8', meaning: 'Step size' },
          { symbol: 'Activation', name: 'Hidden Act', unit: 'Tanh / ReLU / Sigmoid', meaning: 'Compare training speed & vanishing' }
        ],
        units: 'Epochs, Cross-Entropy Loss, Accuracy %',
        workedExample: {
          problem: 'At output neuron a = σ(z), Cross-Entropy L = −y ln a − (1−y) ln(1−a). Simplify ∂L/∂z cleanly.',
          steps: [
            '∂L/∂a = −y/a + (1−y)/(1−a) = (a − y) / [a(1 − a)].',
            'Multiply by sigmoid derivative da/dz = a(1 − a): factors cancel identically!',
            'Result: δ_out = ∂L/∂z = a − y (simply prediction minus ground truth!).'
          ],
          answer: 'δ_out = a − y (clean, strong gradient)'
        },
        realWorld: ['Automatic differentiation engines (PyTorch autograd, JAX grad)', 'Large Language Model pretraining over billions of weights', 'Self-driving perception networks trained end-to-end'],
        mistakes: ['Initializing all weights to 0 — every hidden neuron computes identical symmetry and learns identical gradients forever (must break symmetry randomly)!', 'Calling Backpropagation the optimizer itself — Backprop ONLY computes gradients; SGD/Adam actually updates weights using those gradients!'],
        levels: {
          beginner: 'Hit Train and watch messy random shading bend and fold into a clean circle or checkerboard!',
          intermediate: 'Compare Tanh vs Sigmoid training speed over 150 epochs on the Circle problem.',
          advanced: 'Inspect animated backward gradient magnitudes flowing right-to-left across edges.'
        },
        guidedExperiment: {
          goal: 'Train a nonlinear circular boundary live from scratch and inspect activation speed.',
          steps: [
            'Select Circle dataset with Activation = Tanh, LR = 0.25 and press Train.',
            'Watch the loss curve plunge while 4 hidden linear walls bend into a closed polygon/circle.',
            'Reset Weights and re-train with Sigmoid noting slower early plateau vs Tanh.'
          ],
          observe: 'Zero-centered Tanh converges noticeably faster on small MLPs than positive-only Sigmoid.'
        },
        challenge: {
          title: 'Converge Circular Net < 0.15 Loss',
          description: 'Train the Circle or XOR neural network from scratch until Loss drops below 0.15 and Accuracy reaches ≥ 95%.',
          checkHint: 'Choose Tanh, LR ≈ 0.2–0.3, and run ~200+ epochs.',
          targetSummary: 'Train live neural net to Loss < 0.15 & Acc ≥ 95%'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What happens if you initialize EVERY weight in a 3-layer MLP to exact 0.0 before starting Backpropagation?', options: ['Trains fastest', 'Symmetry Trap: every neuron in a layer receives identical gradients and stays identical clones forever', 'Loss explodes immediately', 'ReLU overflows'], correctIndex: 1, explanation: 'Random weight initialization (Xavier/He) is strictly necessary to break symmetry across hidden neurons.', wrongExplanations: ['Zeros prevent specialization completely.', 'Loss stays stagnant, not exploding.', 'ReLU outputs 0 cleanly.'] },
        { type: 'formula', prompt: 'What is the maximum value of the Sigmoid derivative σ′(z) = σ(z)(1 − σ(z))?', options: ['1.0', '0.5', '0.25 (at z = 0)', '0.1'], correctIndex: 2, explanation: '0.5 × 0.5 = 0.25! Multiplying 10 layers shrinks signals by at least (0.25)¹⁰ < 10⁻⁶ (vanishing gradient).', wrongExplanations: ['1.0 is Tanh′(0) and ReLU′(z>0).', 'Peaks at 0.25.', 'Lower than 0.25 away from 0.'] },
        { type: 'multiple_choice', prompt: 'Specifically, what does the Backpropagation algorithm compute?', options: ['Optimal test accuracy', 'Exact gradients ∂L/∂w for every weight via the chain rule in one backward pass', 'The new dataset', 'Decision tree splits'], correctIndex: 1, explanation: 'Backprop computes gradients efficiently; optimizers (SGD, Adam) step weights using them.', wrongExplanations: ['Computes parameter derivatives.', 'Does not edit data.', 'Gradient-based, not trees.'] },
        { type: 'prediction', prompt: 'During training, why must the Forward Pass cache intermediate activations a^(l) in GPU/RAM memory?', options: ['To display to the user', 'Because ∂L/∂W^(l) = δ^(l) · (a^(l−1))^T requires knowing the forward activations during the reverse sweep', 'To prevent negative weights', 'For testing accuracy'], correctIndex: 1, explanation: 'That activation memory (not model weights!) dominates GPU VRAM during LLM training.', wrongExplanations: ['Required mathematically by chain rule!', 'Weights can freely turn negative.', 'Needed on every training step.'] },
        { type: 'scenario', prompt: 'A 40-layer network suffers exploding gradients where weights turn NaN after 5 steps. Which standard fix caps gradient magnitude safely without changing direction?', options: ['Setting LR = 10', 'Gradient Clipping (rescaling g if ||g|| > threshold) + Residual skip connections', 'Zeroing weights', 'Removing biases'], correctIndex: 1, explanation: 'Norm clipping prevents massive backward spikes from blowing up parameters.', wrongExplanations: ['Higher LR worsens explosion.', 'Zeros break learning.', 'Biases aren’t the explosion culprit.'] }
      ]
    },
    {
      id: 'ai-11', simId: 'ai-11-cnn', code: 'AI-11',
      title: 'CNN and Image Processing',
      topicName: '2D Convolution Kernels, Edge Filters & Pooling',
      shortDescription: 'Slide editable 3×3 convolution kernels (Sobel X/Y, Sharpen, Blur, Custom) over an interactive pixel canvas computing live feature maps and 2×2 Max Pooling.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: '2D Convolution & Pooling Lab', is3D: false, motif: 'matrix',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['cnn', 'convolution', 'kernel', 'sobel', 'edge detection', 'max pooling', 'feature map'],
      edu: {
        intro: 'Convolutional Neural Networks (CNNs) extract spatial hierarchies — edges, textures, and object parts — by sliding small shared 3×3 filter kernels across images with translation equivariance.',
        objectives: [
          'Compute 2D cross-correlation/convolution dot products sliding a 3×3 kernel pixel-by-pixel.',
          'Observe how Vertical Edge, Horizontal Edge, Laplacian, Blur, and Sharpen kernels transform images.',
          'Compress spatial dimensions cleanly using 2×2 Max Pooling while preserving dominant edge responses.'
        ],
        concept: 'Instead of wiring separate weights to every single pixel (millions of parameters!), a 3×3 CNN filter uses only 9 shared weights replicated across the entire canvas — firing brightly wherever local pixel patterns match the filter.',
        definitions: [
          { term: 'Convolution Kernel', def: 'Small learnable weight grid (e.g. 3×3) computing local weighted pixel sums.' },
          { term: 'Feature Map', def: '2D output activation grid showing where a kernel detected its pattern.' },
          { term: 'Max Pooling (2×2)', def: 'Downsampling by keeping only the maximum activation inside each 2×2 patch.' }
        ],
        formula: 'O[i, j] = Σ_u Σ_v I[i+u, j+v] · K[u, v]   |   Out Size = ⌊(W − K + 2P)/S⌋ + 1',
        variables: [
          { symbol: 'Kernel', name: '3×3 Filter Preset', unit: '6 filters', meaning: 'Vertical Edge, Horizontal Edge, Laplacian, Sharpen, Box Blur, Identity' },
          { symbol: 'Image', name: 'Test Input', unit: '4 sprites', meaning: 'Geometric Shapes, Digit, Checkerboard, Portrait Grid' }
        ],
        units: 'Pixels, Feature Map values, Output shape',
        workedExample: {
          problem: 'A 32×32 image passes through a 3×3 convolution with padding P=0, stride S=1, then 2×2 Max Pool (stride 2). Find output dimensions.',
          steps: [
            'After 3×3 conv (P=0, S=1): (32 − 3 + 0)/1 + 1 = 30×30.',
            'After 2×2 Max Pool (S=2): 30 / 2 = 15×15 feature map.'
          ],
          answer: '30×30 → 15×15'
        },
        realWorld: ['Medical MRI/CT tumor segmentation (U-Net)', 'Autonomous vehicle lane and pedestrian vision', 'Smartphone computational photography sharpening & denoising'],
        mistakes: ['Forgetting that a single 3×3 convolution with padding=0 shrinks image width/height by 2 pixels!', 'Assuming CNN weights are hand-coded forever — early layers resemble Sobel edges automatically AFTER backpropagation learns them from raw labels!'],
        levels: {
          beginner: 'Watch the 3×3 scanner window highlight borders cleanly while blurring away flat patches.',
          intermediate: 'Compare Vertical Sobel (lights up vertical edges, dark on horizontals) vs Horizontal Sobel.',
          advanced: 'Inspect 2×2 Max Pooling compression retaining sharp edge signals at quarter pixel count.'
        },
        guidedExperiment: {
          goal: 'Compare directional edge detectors and inspect spatial downsampling.',
          steps: [
            'Choose Geometric Shapes sprite and apply Vertical Edge kernel [−1,0,+1; −2,0,+2; −1,0,+1] — note vertical bars glow bright while flat horizontal edges disappear.',
            'Switch to Horizontal Edge kernel and watch glowing edges rotate 90°!',
            'Enable 2×2 Max Pooling panel to confirm spatial halving retains crisp edge silhouettes.'
          ],
          observe: 'Weights summing to 0 respond strongly to sudden intensity jumps (edges) and output 0 on uniform backgrounds.'
        },
        challenge: {
          title: 'Isolate Pure Edges With Zero Flat Background',
          description: 'Select an edge-detection kernel whose sum equals 0 (Vertical, Horizontal, or Laplacian) and inspect both the Feature Map and 2×2 Max Pooled output.',
          checkHint: 'Choose Vertical Edge, Horizontal Edge, or Laplacian and verify uniform regions read ~0.',
          targetSummary: 'Apply zero-sum edge kernel + inspect 2×2 Max Pool output'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An input feature map of size 28×28 goes through a 5×5 convolution with stride 1 and zero padding (P=0). Output size is:', options: ['28×28', '24×24', '23×23', '26×26'], correctIndex: 1, explanation: '(28 − 5)/1 + 1 = 24×24.', wrongExplanations: ['28×28 needs padding P=2.', 'Forgot +1.', '26×26 is for 3×3 kernel.'] },
        { type: 'conceptual', prompt: 'Why do CNNs use orders of magnitude fewer parameters than dense MLPs on high-resolution images?', options: ['Weight sharing: the exact same small 3×3 kernel slides across every image location + local receptive fields', 'CNNs ignore RGB channels', 'CNNs convert images to 1D text', 'Pooling deletes weights'], correctIndex: 0, explanation: '3×3 over 3 RGB channels needs only 27 weights regardless of whether image is 64×64 or 4K!', wrongExplanations: ['Processes all RGB channels.', 'Preserves 2D spatial layout.', 'Max Pool has 0 learnable parameters.'] },
        { type: 'prediction', prompt: 'Applying kernel [1/9, 1/9, 1/9; 1/9, 1/9, 1/9; 1/9, 1/9, 1/9] to a noisy photograph performs:', options: ['Edge sharpening', 'Box average blurring (smoothing)', 'Color inversion', 'Vertical edge detection'], correctIndex: 1, explanation: 'Uniformly averaging all 9 neighbors smooths out high-frequency pixel spikes.', wrongExplanations: ['Sharpen has negative neighbors and >1 center.', 'Weights positive.', 'Edge filters sum to 0.'] },
        { type: 'multiple_choice', prompt: 'How many learnable weight parameters does a standard 2×2 Max Pooling layer contain?', options: ['4', '1', '0', '16'], correctIndex: 2, explanation: 'Max Pooling simply takes `Math.max()` over 4 numbers — zero weights!', wrongExplanations: ['Fixed non-parametric operation.', 'Zero weights.', 'Does not learn values.'] },
        { type: 'scenario', prompt: 'If every entry of a 3×3 kernel sums cleanly to 0 (e.g. [0,1,0; 1,−4,1; 0,1,0]), what does it output across a completely uniform white wall?', options: ['255 (bright white)', '0 (completely dark)', 'Random noise', 'Negative infinity'], correctIndex: 1, explanation: 'c × (sum of weights) = c × 0 = 0 on any constant patch!', wrongExplanations: ['Constant intensities cancel to zero.', 'Deterministic.', 'Finite 0.'] }
      ]
    },
    {
      id: 'ai-12', simId: 'ai-12-rnn', code: 'AI-12',
      title: 'Recurrent Neural Networks',
      topicName: 'Hidden State Memory, BPTT & Vanishing Context',
      shortDescription: 'Unroll a sequence step-by-step watching hidden state h_t evolve across tokens while comparing vanilla RNN decay vs LSTM gated memory retention.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Unrolled RNN & LSTM Gate Lab', is3D: false, motif: 'wave',
      cover: '#c9b8ee', spine: '#a995d8', endpaper: '#141414',
      keywords: ['rnn', 'lstm', 'hidden state', 'bptt', 'vanishing gradient', 'sequence modeling'],
      edu: {
        intro: 'Recurrent Neural Networks process sequential data token by token, feeding an internal hidden-state memory vector h_t forward through time — yet face exponential vanishing memory over long gaps without LSTM gates.',
        objectives: [
          'Unroll an RNN across time steps t = 1..T sharing the exact same weights W_hh, W_xh.',
          'Trace exponential hidden-state and BPTT gradient decay (W_hh)^T across long sequences.',
          'Observe how an LSTM Forget/Input gated Cell State preserves early clues across 15+ distracting tokens.'
        ],
        concept: 'In a vanilla RNN, multiplying hidden state through repeated tanh(W_hh h_{t−1}) attenuates old memories exponentially when |λ| < 1. Adding an additive LSTM highway c_t = f_t ⊙ c_{t−1} + i_t ⊙ c̃_t lets early memories pass unchanged whenever the forget gate holds near 1.0.',
        definitions: [
          { term: 'Hidden State (h_t)', def: 'Summary memory vector updated sequentially at every time step t.' },
          { term: 'BPTT', def: 'Backpropagation Through Time — unfolding recurrent steps like deep layers.' },
          { term: 'LSTM Cell State (c_t)', def: 'Additive gated conveyor belt carrying long-range context without squashing.' }
        ],
        formula: 'h_t = tanh(W_hh h_{t−1} + W_xh x_t + b)   |   LSTM: c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t',
        variables: [
          { symbol: 'Cell', name: 'Architecture', unit: 'Vanilla RNN / LSTM', meaning: 'Compare decaying vs gated memory' },
          { symbol: 'Seq Len', name: 'Distractor Gap', unit: '4–20 steps', meaning: 'Distance between clue token and query' }
        ],
        units: 'Memory Retention %, Gradient Flow ||∂h_T/∂h_1||',
        workedExample: {
          problem: 'If a recurrent step shrinks gradient magnitude by 0.6× per token, what fraction of gradient survives backward across a 12-word gap?',
          steps: [
            'Survival factor = (0.6)¹² = 0.00218 (0.22%!).',
            'Nearly 99.8% of the learning signal vanished across just 12 words!'
          ],
          answer: '0.22% remaining (vanishing gradient across 12 steps)'
        },
        realWorld: ['Real-time speech streaming & low-power wearable time-series sensors', 'Historical machine translation before Attention/Transformers', 'Electrocardiogram anomaly sequence monitoring'],
        mistakes: ['Thinking LSTM eliminates ALL sequence limits — sequential O(T) dependence still blocks parallel training across GPU tokens, which is why Transformers took over!', 'Confusing shared recurrent weights W_hh (same across all t) with separate layer weights per word.'],
        levels: {
          beginner: 'Watch a clue signal fade quickly in Vanilla RNN vs ride cleanly down the LSTM conveyor belt.',
          intermediate: 'Lengthen the sentence gap from 4 to 18 tokens and compare memory retention.',
          advanced: 'Inspect BPTT backward gradient norms decaying exponentially vs surviving along LSTM forget gate f_t ≈ 1.'
        },
        guidedExperiment: {
          goal: 'Demonstrate Vanilla RNN memory loss over long gaps vs LSTM survival.',
          steps: [
            'Run Vanilla RNN with Gap = 14 distracting words and watch initial clue memory decay near 0%.',
            'Keep Gap = 14, switch Architecture to LSTM (Forget Gate f ≈ 0.96), and watch clue signal survive cleanly to step 14.',
            'Inspect gradient norm bar confirming BPTT reaches t=1 in LSTM.'
          ],
          observe: 'Additive cell updates replace repeated multiplication with near-identity preservation when f_t → 1.'
        },
        challenge: {
          title: 'Preserve Memory Across 15+ Steps',
          description: 'Propagate an initial token clue across a sequence gap of ≥ 15 tokens while retaining ≥ 50% final memory strength.',
          checkHint: 'Switch from Vanilla RNN to LSTM with Gap ≥ 15.',
          targetSummary: 'Retain ≥ 50% clue signal across ≥ 15 tokens via LSTM'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What causes the "Vanishing Gradient" problem in Vanilla RNNs across long sentences?', options: ['Too many output classes', 'Backpropagation through time repeatedly multiplies by the same W_hh and tanh′ factors (<1), shrinking gradients exponentially with sequence length', 'Hidden states run out of RAM', 'Bias grows negative'], correctIndex: 1, explanation: 'Repeated multiplication across T steps sends λ^T → 0 whenever |λ| < 1.', wrongExplanations: ['Happens even with binary classification.', 'Occurs regardless of RAM.', 'Not bias sign.'] },
        { type: 'prediction', prompt: 'How does an LSTM cell state c_t preserve memories far better than a Vanilla RNN?', options: ['Uses 100× larger learning rate', 'Updates c_t ADDITIVELY via c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t, acting like a clean gradient highway when forget gate f_t ≈ 1', 'Processes all words backwards only', 'Deletes hidden weights'], correctIndex: 1, explanation: 'Additive linear recurrence avoids repeated tanh squashing on the cell highway.', wrongExplanations: ['Architectural gating, not LR.', 'Standard LSTMs run forward (or bidirectional).', 'Retains learnable weights.'] },
        { type: 'multiple_choice', prompt: 'If an RNN runs across 25 tokens using hidden dimension H = 64, how many copies of matrix W_hh (64×64) exist in the model parameters?', options: ['25 separate matrices', '1 single shared matrix W_hh reused at every time step', '64 matrices', '25²'], correctIndex: 1, explanation: 'Parameter sharing across time lets RNNs handle arbitrary sequence lengths with fixed parameter count.', wrongExplanations: ['Sharing across t is the essence of recurrence!', 'One weight matrix.', 'Fixed parameter size.'] },
        { type: 'formula', prompt: 'Why did Transformers largely replace RNNs/LSTMs for training massive Foundation LLMs?', options: ['RNNs cannot take text', 'RNN step t must wait sequentially for step t−1, blocking GPU parallelization across sequence tokens, whereas Attention processes all tokens in parallel', 'LSTMs need 10× more weights than Transformers', 'RNNs use infinite memory'], correctIndex: 1, explanation: 'O(T) sequential dependency bottlenecks GPU utilization on multi-thousand-token contexts.', wrongExplanations: ['RNNs handled text well historically.', 'Transformers often have MORE weights, just parallelizable.', 'Memory is O(1) hidden state at inference!'] },
        { type: 'scenario', prompt: 'In an LSTM, setting Forget Gate f_t = 0.0 and Input Gate i_t = 1.0 at step t causes the cell state to:', options: ['Keep old memory forever', 'Completely wipe previous memory c_{t−1} and store the fresh candidate g_t', 'Freeze permanently', 'Divide by zero'], correctIndex: 1, explanation: '0 · c_{t−1} + 1 · g_t = g_t resets context cleanly (e.g., at a new paragraph).', wrongExplanations: ['Keep requires f_t = 1, i_t = 0.', 'Updates cleanly to g_t.', 'No division involved.'] }
      ]
    },
    {
      id: 'ai-13', simId: 'ai-13-attention', code: 'AI-13',
      title: 'Attention Mechanism',
      topicName: 'Scaled Dot-Product Q·K^T / √d_k & Softmax Heatmaps',
      shortDescription: 'Inspect a live interactive Q-K-V self-attention matrix across sentences, compare Temperature/√d_k scaling, and inspect causal masking.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Self-Attention Matrix & Token Lab', is3D: false, motif: 'matrix',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['attention', 'self attention', 'query key value', 'softmax', 'causal mask', 'heatmap', 'scaled dot product'],
      edu: {
        intro: 'Self-Attention lets every token directly look up and blend information from any other relevant token in O(1) path length regardless of word distance.',
        objectives: [
          'Trace Query (what I seek), Key (what I advertise), and Value (what I carry) vector roles.',
          'Compute Attention(Q, K, V) = softmax(Q K^T / √d_k) V and verify each row sums to 1.00.',
          'Compare bidirectional Encoder attention against lower-triangular Causal Decoder masking.'
        ],
        concept: 'Dividing dot products by √d_k keeps variance near 1 before Softmax so gradients never saturate in large dimensions. Hovering or clicking any token row shows exact attention weights pulling pronoun antecedents ("it" → "trophy" vs "suitcase") directly across long sentences.',
        definitions: [
          { term: 'Query / Key / Value', def: 'Linear projections matching token relevance (Q·K^T) to aggregate weighted features (V).' },
          { term: '√d_k Scaling', def: 'Prevents huge dot-product magnitudes from pushing Softmax into near-zero gradients.' },
          { term: 'Causal Masking', def: 'Setting future upper-triangle scores to −∞ so autoregressive GPT models cannot peek ahead.' }
        ],
        formula: 'Attention(Q, K, V) = softmax( (Q K^T) / √d_k + Mask ) V',
        variables: [
          { symbol: 'Sentence', name: 'Token Preset', unit: '3 Winograd/Code prompts', meaning: 'Compare pronoun coreference & code brackets' },
          { symbol: 'Mask', name: 'Causal Mask', unit: 'Off / Causal (−∞)', meaning: 'Encoder bidirectional vs Decoder autoregressive' },
          { symbol: 'Temp / d_k', name: 'Scaling', unit: '0.3–3.0', meaning: 'Sharp winner-take-all vs diffuse blend' }
        ],
        units: 'Attention Weights [0, 1], Entropy (bits)',
        workedExample: {
          problem: 'Query q=[2, 0] compares against Key k₁=[2, 0] (v₁=10) and Key k₂=[0, 2] (v₂=0) with d_k = 4.',
          steps: [
            'Raw dots: q·k₁ = 4, q·k₂ = 0; divide by √4 = 2 → scaled scores [2.0, 0.0].',
            'Softmax: e²/(e² + 1) = 7.389/8.389 = 0.881 and 0.119.',
            'Output blend = 0.881(10) + 0.119(0) = 8.81.'
          ],
          answer: 'Weights [0.881, 0.119], Output = 8.81'
        },
        realWorld: ['ChatGPT / Gemini coreference ("The trophy didn’t fit in the suitcase because IT was too big")', 'Vision Transformers attending across image patches', 'AlphaFold protein amino-acid contact prediction'],
        mistakes: ['Thinking Attention runs in O(n) memory like RNNs — full N×N pairwise attention matrix scales O(N²) in sequence length!', 'Applying Softmax BEFORE adding the −∞ causal mask — masking must happen BEFORE Softmax so masked weights become e^{-∞} = 0 while remaining weights still sum to 1.00!'],
        levels: {
          beginner: 'Click any word in the sentence to see bright ribbons showing which earlier words it pays attention to.',
          intermediate: 'Toggle Causal Mask ON/OFF watching future upper-right weights turn black (0.00).',
          advanced: 'Adjust √d_k scaling temperature to see Softmax sharpen from uniform mixing toward crisp argmax lookup.'
        },
        guidedExperiment: {
          goal: 'Inspect coreference resolution and verify causal autoregressive masking.',
          steps: [
            'Select "The animal didn’t cross the street because it was tired" and click token "it" — inspect peak attention onto "animal".',
            'Toggle Causal Mask = On and verify upper-triangle cells (attending to future tokens) turn strictly 0.00.',
            'Lower Temperature / √d_k scale to sharpen attention focus cleanly.'
          ],
          observe: 'Every unmasked row still sums strictly to 1.000 after masking −∞ pre-softmax!'
        },
        challenge: {
          title: 'Enforce Autoregressive Causal Decoding',
          description: 'Enable Causal Masking on a sequence and inspect a token row confirming 0.00 future attention and row sum = 1.00.',
          checkHint: 'Turn Causal Mask = On and click any middle token to inspect past-only nonzero weights.',
          targetSummary: 'Verify zero future leakage & row sum = 1.00 under Causal Mask'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Why does Scaled Dot-Product Attention divide Q K^T by √d_k before Softmax?', options: ['To double output size', 'Large d_k raises dot-product variance proportionally to d_k, pushing Softmax into saturated regions with tiny gradients', 'To remove Keys', 'To enforce causality'], correctIndex: 1, explanation: 'If q, k entries have variance 1, q·k has variance d_k (std √d_k); dividing restores unit variance.', wrongExplanations: ['Shrinks raw magnitude.', 'Keys remain essential.', 'Causal mask enforces causality.'] },
        { type: 'prediction', prompt: 'When masking future tokens in a GPT Decoder, why must −∞ be added BEFORE Softmax rather than zeroing weights AFTER Softmax?', options: ['Zeroing after Softmax leaves past weights summing to < 1.0 (not a valid probability distribution); e^(−∞)=0 inside Softmax renormalizes past weights cleanly to 1.0', 'Faster multiplication', 'Avoids negative numbers', 'Saves 1 bit'], correctIndex: 0, explanation: 'Pre-softmax −∞ cleanly redistributes full 100% attention budget across valid past tokens.', wrongExplanations: ['Mathematical normalization requirement.', '−∞ IS negative!', 'Correctness, not storage.'] },
        { type: 'formula', prompt: 'How do memory and compute scale with context sequence length N in standard full self-attention?', options: ['O(N)', 'O(N log N)', 'O(N²)', 'O(1)'], correctIndex: 2, explanation: 'Every one of N queries scores against all N keys, forming an N × N matrix.', wrongExplanations: ['Linear attention uses approximations.', 'Full attention computes all pairs.', 'Depends on N².'] },
        { type: 'multiple_choice', prompt: 'In multi-head attention with model width d_model = 512 and h = 8 heads, what is each head’s key dimension d_k?', options: ['512', '64', '8', '4096'], correctIndex: 1, explanation: '512 / 8 = 64 dimensions per head, keeping total FLOPs comparable to single full-width attention.', wrongExplanations: ['Split across heads.', '8 is head count.', 'Multiplied instead of divided.'] },
        { type: 'scenario', prompt: 'Why do Transformers require explicit Positional Encodings (sinusoids or RoPE) whereas RNNs did not?', options: ['Transformers only read numbers', 'Self-Attention is completely permutation-equivariant (bag-of-tokens) without position tags', 'Positional encodings replace Softmax', 'RNNs ignore word order'], correctIndex: 1, explanation: 'Without position signals, "Dog bites man" and "Man bites dog" would yield identical unmasked attention sums!', wrongExplanations: ['Both read token embeddings.', 'Softmax stays unchanged.', 'RNNs encode order sequentially through h_t.'] }
      ]
    },
    {
      id: 'ai-14', simId: 'ai-14-transformer', code: 'AI-14',
      title: 'Transformer Architecture',
      topicName: 'Positional Encoding, Multi-Head Attention & FFN Blocks',
      shortDescription: 'Step packets interactively through Token Embeddings + Positional Sinusoids → Multi-Head Attention → Residual Add&Norm → FFN → Logits.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 25, modulesCount: 7, learningLevel: 4.9,
      simulationType: 'Interactive Transformer Block Pipeline', is3D: false, motif: 'neural',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['transformer', 'multi head attention', 'positional encoding', 'residual', 'layer norm', 'ffn', 'llm'],
      edu: {
        intro: 'The Transformer ("Attention Is All You Need", 2017) combines parallel Multi-Head Self-Attention with Residual Skip Connections, LayerNorm, and Position-wise Feed-Forward Networks — powering modern LLMs.',
        objectives: [
          'Trace exact tensor shapes [B, T, d_model] through Embedding + Positional Encoding → MHA → Add&Norm → FFN → Output Softmax.',
          'Visualize sinusoidal Positional Encoding wavelengths across token positions and embedding dimensions.',
          'Observe why Residual Skip Connections (x + Sublayer(x)) and LayerNorm enable stacking 100+ layers.'
        ],
        concept: 'Multi-Head Attention mixes information BETWEEN different tokens ("syntactic head", "coreference head"), while the MLP/FFN mixes features WITHIN each token independently (acting as key-value factual memory!). Residual highways preserve gradient norms smoothly from top logits back to token embeddings.',
        definitions: [
          { term: 'Multi-Head Attention', def: 'Running h parallel smaller Q/K/V subspaces simultaneously to track distinct relationships at once.' },
          { term: 'Residual + LayerNorm', def: 'x + Sublayer(LN(x)) preventing vanishing gradients and stabilizing activation scales.' },
          { term: 'FFN (4× Expand)', def: 'Position-wise two-layer MLP expanding d_model → 4·d_model → d_model per token.' }
        ],
        formula: 'PE(pos, 2i) = sin(pos / 10000^{2i/d})   |   y = x + MHA(LN(x));  z = y + FFN(LN(y))',
        variables: [
          { symbol: 'Stage', name: 'Pipeline Step', unit: '1–6', meaning: 'Animate token tensor through every Transformer block' },
          { symbol: 'Heads h', name: 'Attention Heads', unit: '2 / 4 / 8', meaning: 'Parallel attention specialization' }
        ],
        units: 'Tensor [T, d_model], Parameter breakdown, Next-token probs',
        workedExample: {
          problem: 'Calculate total parameters inside ONE Transformer FFN block when d_model = 768 and expansion ratio is 4× (d_ff = 3072).',
          steps: [
            'Up-projection W₁ (768 × 3072) = 2,359,296 weights.',
            'Down-projection W₂ (3072 × 768) = 2,359,296 weights.',
            'Total ≈ 4.72M parameters (about 2/3 of the entire Transformer block!).'
          ],
          answer: '~4.72M weights inside FFN alone (more than MHA!)'
        },
        realWorld: ['GPT, Gemini, Claude, LLaMA decoder-only Foundation Models', 'Vision Transformers (ViT) splitting images into 16×16 patches', 'Whisper & multimodal audio-video-text architectures'],
        mistakes: ['Thinking Attention holds ALL the parameters — the 4×-wide FFN actually holds ~2/3 of every Transformer layer’s weights!', 'Thinking FFN mixes different sequence positions together — FFN runs independently on each token vector in parallel!'],
        levels: {
          beginner: 'Watch word blocks combine with position ripples, trade notes across attention heads, and predict the next word.',
          intermediate: 'Step through all 6 stages inspecting live sinusoidal positional heatmap and multi-head outputs.',
          advanced: 'Inspect parameter distribution (~2/3 FFN vs ~1/3 MHA) and KV-Cache token reuse at autoregressive generation.'
        },
        guidedExperiment: {
          goal: 'Trace tensor transformations across every Transformer sub-block.',
          steps: [
            'Step through Stage 1 (Token + Sinusoidal PE) inspecting the alternating binary-like frequency heatmap.',
            'Advance to Stage 2–3 (Multi-Head Attention + Residual Add&Norm) with h = 4 heads.',
            'Finish at Stage 5–6 (4× FFN + LM Head Softmax) observing next-token probability distribution.'
          ],
          observe: 'Residual bypass arrows ensure original token identity is never overwritten while attention/FFN add refinements.'
        },
        challenge: {
          title: 'Complete Full Transformer Forward Trace',
          description: 'Execute all 6 Transformer pipeline stages end-to-end with ≥ 4 Multi-Head Attention heads to generate next-token logits.',
          checkHint: 'Set Heads h ≥ 4 and step/run through Stage 6 (Output Softmax).',
          targetSummary: 'Complete Stage 1→6 trace with h ≥ 4 heads'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'In a standard Transformer block, which sublayer performs communication BETWEEN different tokens in the sequence?', options: ['Position-wise FFN', 'LayerNorm', 'Multi-Head Self-Attention', 'Embedding lookup'], correctIndex: 2, explanation: 'MHA mixes Value vectors across positions; FFN, LayerNorm, and Embedding operate strictly per-token.', wrongExplanations: ['FFN processes each token independently.', 'LayerNorm normalizes across a single token’s d_model vector.', 'Lookup maps token ID independently.'] },
        { type: 'formula', prompt: 'In a Transformer with d_model = 1024 and standard FFN width 4·d_model = 4096, roughly what fraction of block parameters sits in the FFN vs Attention (4 × d²)?', options: ['FFN ~10%, Attn ~90%', 'FFN 8d² vs Attn 4d² → FFN holds 2/3 (~67%) of parameters', '50% / 50%', 'FFN has 0 weights'], correctIndex: 1, explanation: 'Two linear layers d→4d→d total 8d², double MHA’s four d→d projections (Q,K,V,O = 4d²).', wrongExplanations: ['FFN dominates parameter count.', 'Ratio is 2:1.', 'FFN holds millions of weights.'] },
        { type: 'conceptual', prompt: 'Why are Residual Skip Connections (x + Sublayer(x)) essential when stacking 64+ Transformer layers?', options: ['They reduce RAM usage', 'They provide an unobstructed gradient highway during backprop and preserve earlier representations', 'They replace Softmax', 'They double sequence length'], correctIndex: 1, explanation: '∂(x + F(x))/∂x = I + ∂F/∂x preserves gradient flow cleanly down deep stacks.', wrongExplanations: ['Still cache activations.', 'Softmax stays inside attention.', 'Sequence length T stays unchanged.'] },
        { type: 'prediction', prompt: 'What happens if you remove Positional Encodings completely from a bidirectional Transformer Encoder?', options: ['Runs 10× slower', 'The model treats input identically under any word permutation (cannot tell "cat chased dog" from "dog chased cat")', 'Loss drops to 0', 'Attention turns causal'], correctIndex: 1, explanation: 'Self-attention over an unordered set is permutation-equivariant.', wrongExplanations: ['Same runtime.', 'Severe syntax failure.', 'Causal mask breaks permutation only partially via index order.'] },
        { type: 'scenario', prompt: 'During autoregressive LLM chat generation (one new word at a time), how does KV Caching turn O(T²) per-token work into O(T)?', options: ['Deletes past words', 'Saves already-computed Key & Value vectors of previous tokens so only the single newest token computes new Q, K, V', 'Freezes weights', 'Uses RNN instead'], correctIndex: 1, explanation: 'Because causal attention prevents past tokens from changing when new tokens arrive, cached K/V tensors stay valid!', wrongExplanations: ['Retains full context history in K/V cache.', 'Weights stay frozen during inference anyway.', 'Remains pure Transformer.'] }
      ]
    },
    {
      id: 'ai-15', simId: 'ai-15-overfit', code: 'AI-15',
      title: 'Overfitting and Regularization',
      topicName: 'Polynomial Degree, L2 Ridge Weight Decay & Validation Curves',
      shortDescription: 'Fit degree 1–12 polynomials to noisy sine data while tuning L2 Ridge penalty λ to watch test error U-curve dip and wild degree-12 wiggles tame cleanly.',
      academicLevel: 'Undergraduate', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Bias-Variance & Ridge Regularization Lab', is3D: false, motif: 'calculus',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['overfitting', 'underfitting', 'regularization', 'l2 ridge', 'bias variance', 'cross validation'],
      edu: {
        intro: 'Every ML model walks a tightrope between Underfitting (high bias: too simple to capture signal) and Overfitting (high variance: memorizing random training noise) — tamed systematically via Regularization.',
        objectives: [
          'Diagnose Underfitting (both Train & Val error high) vs Overfitting (Train error ≈ 0, Val error exploding).',
          'Apply L2 Ridge penalty + λ ||w||² to shrink extreme high-degree weights smoothly without reducing polynomial flexibility prematurely.',
          'Read classic U-shaped Validation Error curves across complexity and λ.'
        ],
        concept: 'Fitting a degree-11 polynomial through 14 noisy points weaves wildly between samples with million-scale alternating weights (+4000x⁹ − 8000x¹⁰). Adding λ Σ w_j² forces weights tiny, smoothly damping wild oscillations right onto the true underlying curve.',
        definitions: [
          { term: 'Underfitting (High Bias)', def: 'Model lacks capacity (e.g. straight line on curved data); fails on BOTH train and test.' },
          { term: 'Overfitting (High Variance)', def: 'Excess capacity memorizes noise; low train error yet catastrophic validation error.' },
          { term: 'L2 Regularization (Ridge)', def: 'Loss + λ Σ w_j² penalizing large weights smoothly (weight decay).' }
        ],
        formula: 'J(w) = MSE(w) + λ Σ_{j≥1} w_j²   |   w_ridge = (X^T X + λ I)^{−1} X^T y',
        variables: [
          { symbol: 'Degree d', name: 'Poly Degree', unit: '1–11', meaning: 'Model flexibility' },
          { symbol: 'λ (Ridge)', name: 'L2 Penalty', unit: '0 – 2.0', meaning: 'Damp huge weights smoothly' },
          { symbol: 'Noise σ', name: 'Data Noise', unit: '0.05–0.45', meaning: 'Sample noise level' }
        ],
        units: 'Train RMSE, Validation RMSE, Weight Norm ||w||',
        workedExample: {
          problem: 'Degree-9 polynomial gets Train RMSE = 0.02 and Val RMSE = 2.85 with ||w|| = 420. Raising λ = 0.1 gives Train = 0.16, Val = 0.19, ||w|| = 2.4. Explain.',
          steps: [
            'At λ = 0, extreme weights canceled locally on training points while exploding between points (Val RMSE 2.85!).',
            'At λ = 0.1, weight shrinkage eliminated noise oscillations, cutting Val RMSE 15×!'
          ],
          answer: 'L2 λ=0.1 trades tiny training error for 15× better validation!'
        },
        realWorld: ['Weight decay (`AdamW`) in modern LLM training', 'Dropout random sub-network regularization in deep vision nets', 'Early stopping before validation loss turns upward'],
        mistakes: ['Regularizing the intercept/bias term w₀ — biases shift baseline mean and should NOT be shrunk toward zero!', 'Tuning hyperparameters like Degree or λ directly on the final Test set — always tune on Validation and test ONCE at the end!'],
        levels: {
          beginner: 'Watch a stiff line miss the curve (underfit), a wiggly roller-coaster hit every dot wildly (overfit), and L2 penalty calm it down!',
          intermediate: 'Compare Train RMSE vs Validation RMSE bar charts as Degree climbs 1 → 11.',
          advanced: 'Take a wild Degree-10 overfitted curve (λ=0) and raise Ridge λ until Validation RMSE reaches optimal minimum.'
        },
        guidedExperiment: {
          goal: 'Observe the Bias–Variance U-curve and tame a degree-10 overfit via Ridge λ.',
          steps: [
            'Set Degree = 1, λ = 0: inspect high Train & Val RMSE (Underfit).',
            'Set Degree = 10, λ = 0: watch Train RMSE drop near 0 while curve whips wildly between dots (Val RMSE spikes!).',
            'Keep Degree = 10 and raise L2 Ridge λ to ~0.08–0.20 watching wild loops flatten smoothly onto the true sine wave!'
          ],
          observe: 'Regularization lets high-capacity models retain smooth true structure without memorizing random noise.'
        },
        challenge: {
          title: 'Tame a Degree-10 Polynomial',
          description: 'With Degree ≥ 9 active, tune L2 Ridge λ so Validation RMSE stays strictly ≤ 0.25 (below unregularized wild loops).',
          checkHint: 'Set Degree = 9 or 10 and adjust λ gently (around 0.05–0.30) minimizing Val RMSE.',
          targetSummary: 'Tame Degree ≥ 9 model to Val RMSE ≤ 0.25 using Ridge λ'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'A model gets Train Accuracy = 99.8% and Validation Accuracy = 58.0%. What is the primary diagnosis?', options: ['Severe Underfitting (High Bias)', 'Severe Overfitting (High Variance)', 'Perfect generalization', 'Data leakage'], correctIndex: 1, explanation: 'Massive gap between near-perfect training and poor unseen validation signals overfitting.', wrongExplanations: ['Underfitting gets low accuracy on BOTH.', '58% validation fails badly.', 'Leakage inflates validation too!'] },
        { type: 'conceptual', prompt: 'Adding L2 penalty λ Σ w_j² to the loss function primarily affects model weights by:', options: ['Setting exactly half to NaN', 'Shrinking large extreme weights smoothly toward zero (weight decay)', 'Multiplying weights by λ', 'Making bias infinite'], correctIndex: 1, explanation: 'Large squared weights incur steep quadratic gradient penalty 2λw_j pulling them smaller.', wrongExplanations: ['Smoothly stabilizes training.', 'Divides/damps weights.', 'Bias w₀ is typically excluded from penalty.'] },
        { type: 'multiple_choice', prompt: 'Which regularization method forces unnecessary small weights all the way to EXACT ZERO (automatic feature selection)?', options: ['L2 Ridge (||w||₂²)', 'L1 Lasso (||w||₁)', 'Early stopping', 'Data augmentation'], correctIndex: 1, explanation: 'L1 diamond geometry has sharp corners on coordinate axes, creating sparse zero-weight solutions.', wrongExplanations: ['L2 shrinks toward zero asymptotically without exact zeros.', 'Early stopping acts similarly to L2.', 'Augmentation adds training variety.'] },
        { type: 'formula', prompt: 'If BOTH Train Error (35%) and Validation Error (37%) are terribly high, which fix helps MOST?', options: ['Increase L2 penalty λ 100×', 'Increase model capacity / add richer features (reduce Bias)', 'Collect fewer training samples', 'Add Dropout 0.8'], correctIndex: 1, explanation: 'Both errors being high means Underfitting (High Bias) — stronger regularization would make it even worse!', wrongExplanations: ['Stronger regularization increases bias further!', 'Fewer samples won’t help underfitting.', 'Dropout lowers effective capacity.'] },
        { type: 'scenario', prompt: 'Why do you keep a separate Validation split distinct from the final locked Test set when picking Ridge λ?', options: ['Validation is faster', 'Repeatedly picking λ that scores best on Test leaks Test info into model selection, giving over-optimistic final metrics', 'Test sets cannot compute MSE', 'SQL requires it'], correctIndex: 1, explanation: 'Test set must stay strictly untouched until final reporting after all hyperparameter tuning finishes.', wrongExplanations: ['Same computation speed.', 'Pure statistical rigor against selection bias.', 'Both compute identical metrics.'] }
      ]
    },
    {
      id: 'ai-16', simId: 'ai-16-pca', code: 'AI-16',
      title: 'PCA and Dimensionality Reduction',
      topicName: 'Covariance Eigenvectors, Orthogonal Projections & Variance',
      shortDescription: 'Rotate a manual projection line across tilted 2D data clouds to hunt maximum variance and watch exact PCA eigenvectors snap onto PC1 and PC2.',
      academicLevel: 'Undergraduate', difficulty: 'Advanced', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Covariance & Principal Axis Lab', is3D: false, motif: 'orbit',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['pca', 'dimensionality reduction', 'eigenvalue', 'eigenvector', 'covariance', 'variance explained'],
      edu: {
        intro: 'Principal Component Analysis (PCA) finds new orthogonal coordinate axes (PC1, PC2, …) pointing along directions of maximum data spread, letting us compress high-dimensional data while discarding minimal variance.',
        objectives: [
          'Observe that maximizing projected variance along unit vector u equals minimizing orthogonal reconstruction error!',
          'Relate PC1 and PC2 directions directly to eigenvectors of the Covariance Matrix Σ = (1/n) X^T X.',
          'Calculate Variance Explained Ratio λ₁ / (λ₁ + λ₂) when compressing 2D → 1D.'
        ],
        concept: 'Rotating a 1D ruler through a tilted ellipse of points, one exact angle captures 95%+ of the total spread (PC1) while minimizing perpendicular residual shadows simultaneously — and the second principal axis (PC2) always sits strictly at 90° to PC1.',
        definitions: [
          { term: 'Principal Component 1 (PC1)', def: 'Unit eigenvector of covariance matrix capturing the single largest variance λ₁.' },
          { term: 'Reconstruction Error', def: 'Mean squared perpendicular distance lost when projecting onto top k PCs.' },
          { term: 'Explained Variance Ratio', def: 'Fraction λ_k / Σ λ_i of total information retained by component k.' }
        ],
        formula: 'Σ = (1/n) X_c^T X_c   |   Σ u_i = λ_i u_i   |   Var(proj_u) = u^T Σ u',
        variables: [
          { symbol: 'Angle θ', name: 'Projection Line', unit: '0°–180°', meaning: 'Rotate manual axis hunting peak variance!' },
          { symbol: 'Tilt / Spread', name: 'Cloud Angle & Ratio', unit: 'sliders', meaning: 'Generate tilted correlated data' },
          { symbol: 'Snap PC1', name: 'Auto PCA Solve', unit: 'button', meaning: 'Snap straight onto exact Covariance Eigenvector' }
        ],
        units: 'Projected Variance, Reconstruction MSE, % Variance Retained',
        workedExample: {
          problem: 'A centered 2D dataset has Covariance eigenvalues λ₁ = 9.2 and λ₂ = 0.8. Compress 2D → 1D using PC1. How much variance is retained?',
          steps: [
            'Total variance = λ₁ + λ₂ = 9.2 + 0.8 = 10.0.',
            'Retained fraction = 9.2 / 10.0 = 92.0%; Reconstruction MSE lost = λ₂ = 0.8 (8.0%).'
          ],
          answer: '92.0% variance retained (only 0.8 MSE lost!)'
        },
        realWorld: ['Eigenfaces facial compression & genomics ancestry PCA plots', 'Decorrelating noisy sensor inputs before linear models', 'Visualizing 768-D embeddings by reducing PCA(50) → UMAP/t-SNE'],
        mistakes: ['Forgetting to mean-center data (subtract μ) before PCA — without centering, PC1 points straight at the offset mean instead of variance spread!', 'Running PCA on unscaled features with wildly different units (meters vs millimeters) — standardize first unless units match!'],
        levels: {
          beginner: 'Spin the dashed ruler around the tilted oval cloud until the purple projection shadow stretches as wide as possible!',
          intermediate: 'Watch green perpendicular drop lines (reconstruction error) hit their exact minimum at the exact same angle where variance hits maximum!',
          advanced: 'Inspect 2×2 Covariance matrix eigenvalues λ₁, λ₂ and orthogonal PC2 at 90°.'
        },
        guidedExperiment: {
          goal: 'Verify Equivalence of Max Variance and Min Reconstruction Error.',
          steps: [
            'Set Cloud Tilt = 35° with strong correlation, and rotate Projection Line Angle θ slowly from 0° to 180°.',
            'Watch Projected Variance climb and Orthogonal Reconstruction MSE fall simultaneously.',
            'Click "Snap to Exact PC1" and verify θ locks onto ~35° capturing > 90% variance!'
          ],
          observe: 'By Pythagoras: Total Variance = Projected Variance + Reconstruction Error — maximizing one strictly minimizes the other!'
        },
        challenge: {
          title: 'Locate Maximum Variance Axis Within 2°',
          description: 'Rotate the projection line manually (or align) on a tilted dataset to capture ≥ 98% of the exact PC1 theoretical variance.',
          checkHint: 'Rotate θ until Reconstruction Error bottoms out and Variance Retained approaches theoretical PC1% (or use Snap PC1 to verify).',
          targetSummary: 'Align projection axis capturing ≥ 98% of optimal PC1 variance'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'By Pythagoras on centered data, maximizing variance of projections onto line u is mathematically identical to:', options: ['Maximizing cluster count', 'Minimizing sum of squared perpendicular reconstruction errors to line u', 'Zeroing mean', 'Sorting labels'], correctIndex: 1, explanation: '||x_i||² = ||proj_u(x_i)||² + ||perp_err_i||² → total squared norm is fixed!', wrongExplanations: ['PCA is continuous linear projection, not clustering.', 'Data is already centered.', 'PCA is unsupervised (ignores labels).'] },
        { type: 'formula', prompt: 'A 3D dataset has covariance eigenvalues λ₁ = 6.0, λ₂ = 3.0, λ₃ = 1.0. Projecting down to 2D (PC1 + PC2) preserves what percentage of total variance?', options: ['60%', '70%', '90%', '30%'], correctIndex: 2, explanation: '(6 + 3) / (6 + 3 + 1) = 9 / 10 = 90%.', wrongExplanations: ['60% uses PC1 alone.', '70% adds PC1+PC3.', '30% is PC2 alone.'] },
        { type: 'prediction', prompt: 'Why must you ALWAYS subtract the column mean (center data) before computing X^T X for PCA?', options: ['Prevents overflow', 'Otherwise the first principal vector aims toward the mean offset from origin rather than internal cloud spread', 'Required for logs', 'Makes covariance zero'], correctIndex: 1, explanation: 'Un-centered second moment measures distance from (0,0), biasing PC1 toward the centroid.', wrongExplanations: ['Geometric requirement of covariance.', 'No logs in PCA.', 'Makes centered sample mean zero.'] },
        { type: 'multiple_choice', prompt: 'In PCA, what angle ALWAYS separates Principal Component 1 (PC1) and Principal Component 2 (PC2)?', options: ['45°', '90° (strictly orthogonal)', '180°', 'Depends on data'], correctIndex: 1, explanation: 'Symmetric covariance matrices always yield mutually orthogonal eigenvectors (so PC1 and PC2 features are uncorrelated!).', wrongExplanations: ['Always perpendicular.', '180° is collinear.', 'Symmetry guarantees 90°.'] },
        { type: 'scenario', prompt: 'You run PCA on housing data with RoomCount [1..5] and Price_USD [100,000..900,000] without standardizing. What does PC1 equal?', options: ['Balanced mix of rooms and price', 'Nearly 100% aligned along Price_USD alone because its raw dollar variance dwarfs room counts', 'Room count only', 'Zeros'], correctIndex: 1, explanation: 'Dollar units squared (~10¹⁰) drown out room counts (~1); dividing by σ puts variables on equal footing.', wrongExplanations: ['Scale bias destroys balance.', 'Opposite occurs.', 'Variance stays huge.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'aiml',
    subjectName: 'AI & Machine Learning',
    category: 'AI & ML',
    author: `AI & ML · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 80 + i
  }));
});
